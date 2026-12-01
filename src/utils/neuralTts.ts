/**
 * Offline-First In-Browser Neural TTS Engine (Piper VITS / ONNX Runtime WebAssembly)
 *
 * Models download on-demand from HuggingFace into the browser's Origin Private File System (OPFS)
 * and synthesize natural human-like English speech locally with zero API keys or servers.
 */

import type { VoiceId } from '@mintplex-labs/piper-tts-web';

export interface DownloadProgressInfo {
  voiceId: string;
  percent: number;
  loadedBytes: number;
  totalBytes: number;
}

const OPFS_DIR_NAME = 'piper';
const MAX_CACHED_CLIPS = 45;

// LRU cache: `${voiceId}::${text}` -> blob object URL for instant replay
const clipCache = new Map<string, string>();
let storedVoicesCache: Set<string> | null = null;

// Lazy-loaded module reference so main bundle remains light until needed
let piperModulePromise: Promise<typeof import('@mintplex-labs/piper-tts-web')> | null = null;

async function getPiperModule() {
  if (!piperModulePromise) {
    piperModulePromise = import('@mintplex-labs/piper-tts-web');
  }
  return piperModulePromise;
}

export function isNeuralTtsSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    'storage' in navigator &&
    typeof navigator.storage.getDirectory === 'function' &&
    typeof WebAssembly === 'object'
  );
}

async function getPiperDirectory(create = true): Promise<FileSystemDirectoryHandle> {
  const root = await navigator.storage.getDirectory();
  return root.getDirectoryHandle(OPFS_DIR_NAME, { create });
}

async function writeFileToOpfs(fileName: string, blob: Blob): Promise<void> {
  const dir = await getPiperDirectory(true);
  const fileHandle = await dir.getFileHandle(fileName, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(blob);
  await writable.close();
}

async function fetchWithProgress(
  url: string,
  onChunk?: (loaded: number, total: number) => void,
  signal?: AbortSignal
): Promise<Blob> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Model download failed (HTTP ${res.status}). Check your connection and try again.`);
  }
  const contentLength = Number(res.headers.get('Content-Length') ?? 0);
  const reader = res.body?.getReader();
  if (!reader) {
    const blob = await res.blob();
    onChunk?.(blob.size, blob.size);
    return blob;
  }

  const chunks: Uint8Array[] = [];
  let loaded = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      loaded += value.byteLength;
      onChunk?.(loaded, contentLength);
    }
  }
  return new Blob(chunks as BlobPart[], { type: res.headers.get('Content-Type') ?? 'application/octet-stream' });
}

/**
 * List all neural voice IDs currently downloaded in OPFS.
 */
export async function getStoredNeuralVoices(): Promise<string[]> {
  if (!isNeuralTtsSupported()) return [];
  try {
    const { PATH_MAP } = await getPiperModule();
    const dir = await getPiperDirectory(true);
    const found: string[] = [];
    const entries = (dir as unknown as { keys: () => AsyncIterable<string> }).keys();
    const fileNames = new Set<string>();
    for await (const name of entries) {
      fileNames.add(name);
    }
    for (const name of fileNames) {
      if (name.endsWith('.onnx')) {
        const key = name.slice(0, -'.onnx'.length);
        // Ensure matching config JSON is also stored to avoid partial downloads
        if (key in PATH_MAP && fileNames.has(`${key}.onnx.json`)) {
          found.push(key);
        }
      }
    }
    storedVoicesCache = new Set(found);
    return found;
  } catch {
    return [];
  }
}

export function isVoiceKnownStored(voiceId: string): boolean {
  return storedVoicesCache?.has(voiceId) ?? false;
}

/**
 * Download a neural voice model (.onnx + .onnx.json) into browser OPFS with live progress.
 */
export async function downloadNeuralVoice(
  voiceId: string,
  onProgress?: (info: DownloadProgressInfo) => void,
  signal?: AbortSignal
): Promise<void> {
  if (!isNeuralTtsSupported()) {
    throw new Error('This browser does not support offline local model storage (OPFS).');
  }
  const { HF_BASE, PATH_MAP } = await getPiperModule();
  const relPath = PATH_MAP[voiceId as VoiceId];
  if (!relPath) {
    throw new Error(`Unknown neural voice model: ${voiceId}`);
  }

  const onnxUrl = `${HF_BASE}/${relPath}`;
  const jsonUrl = `${HF_BASE}/${relPath}.json`;
  const onnxName = onnxUrl.split('/').at(-1)!;
  const jsonName = jsonUrl.split('/').at(-1)!;

  onProgress?.({ voiceId, percent: 1, loadedBytes: 0, totalBytes: 0 });

  // Download tiny JSON metadata first
  const jsonBlob = await fetchWithProgress(jsonUrl, undefined, signal);
  await writeFileToOpfs(jsonName, jsonBlob);

  // Download neural ONNX weights with streaming progress
  const onnxBlob = await fetchWithProgress(
    onnxUrl,
    (loaded, total) => {
      const percent = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : 50;
      onProgress?.({
        voiceId,
        percent,
        loadedBytes: loaded,
        totalBytes: total,
      });
    },
    signal
  );

  await writeFileToOpfs(onnxName, onnxBlob);
  if (!storedVoicesCache) storedVoicesCache = new Set();
  storedVoicesCache.add(voiceId);
  onProgress?.({
    voiceId,
    percent: 100,
    loadedBytes: onnxBlob.size,
    totalBytes: onnxBlob.size,
  });
}

/**
 * Remove a downloaded neural voice model from OPFS to reclaim storage.
 */
export async function removeNeuralVoice(voiceId: string): Promise<void> {
  if (!isNeuralTtsSupported()) return;
  try {
    const { PATH_MAP, TtsSession } = await getPiperModule();
    const relPath = PATH_MAP[voiceId as VoiceId];
    if (!relPath) return;

    const onnxName = `${relPath}`.split('/').at(-1)!;
    const jsonName = `${onnxName}.json`;
    const dir = await getPiperDirectory(false);

    await Promise.allSettled([
      dir.removeEntry(onnxName),
      dir.removeEntry(jsonName),
    ]);

    if (TtsSession._instance?.voiceId === voiceId) {
      TtsSession._instance = null;
    }

    storedVoicesCache?.delete(voiceId);

    // Evict cached audio clips for this voice
    for (const [k, url] of clipCache.entries()) {
      if (k.startsWith(`${voiceId}::`)) {
        URL.revokeObjectURL(url);
        clipCache.delete(k);
      }
    }
  } catch {
    // Ignore if already absent
  }
}

/**
 * Remove all downloaded neural voice models from OPFS.
 */
export async function clearAllNeuralVoices(): Promise<void> {
  if (!isNeuralTtsSupported()) return;
  try {
    const { TtsSession } = await getPiperModule();
    TtsSession._instance = null;
    const root = await navigator.storage.getDirectory();
    await root.removeEntry(OPFS_DIR_NAME, { recursive: true });
  } catch {
    // Directory may not exist yet
  }
  storedVoicesCache = new Set();
  for (const url of clipCache.values()) {
    URL.revokeObjectURL(url);
  }
  clipCache.clear();
}

/**
 * Synthesize natural speech locally using a cached Piper ONNX voice model.
 * Resets the upstream TtsSession singleton automatically when switching voices.
 */
export async function synthesizeNeuralSpeech(text: string, voiceId: string): Promise<string> {
  const cleanText = text.trim();
  if (!cleanText) {
    throw new Error('Empty text');
  }

  const cacheKey = `${voiceId}::${cleanText}`;
  const cachedUrl = clipCache.get(cacheKey);
  if (cachedUrl) {
    // Refresh LRU order
    clipCache.delete(cacheKey);
    clipCache.set(cacheKey, cachedUrl);
    return cachedUrl;
  }

  if (!storedVoicesCache) {
    await getStoredNeuralVoices();
  }
  if (!storedVoicesCache?.has(voiceId)) {
    throw new Error(`Neural voice model "${voiceId}" is not downloaded yet.`);
  }

  const { TtsSession } = await getPiperModule();

  // Fix upstream singleton bug: force fresh session when switching to a different voiceId
  if (TtsSession._instance && TtsSession._instance.voiceId !== voiceId) {
    TtsSession._instance = null;
  }

  const session = await TtsSession.create({
    voiceId: voiceId as VoiceId,
  });

  const wavBlob = await session.predict(cleanText);
  const objectUrl = URL.createObjectURL(wavBlob);

  // Maintain bounded LRU cache
  if (clipCache.size >= MAX_CACHED_CLIPS) {
    const oldestKey = clipCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = clipCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      clipCache.delete(oldestKey);
    }
  }
  clipCache.set(cacheKey, objectUrl);

  return objectUrl;
}
