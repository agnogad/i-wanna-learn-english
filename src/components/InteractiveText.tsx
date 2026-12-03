import React, { useMemo } from 'react';
import type { VocabItem } from '../types';
import { isWordInOfflineDictionary } from '../utils/offlineDictionary';

interface InteractiveTextProps {
  text: string;
  customVocab?: VocabItem[];
  onSelectWord: (word: string, contextSentence: string) => void;
  className?: string;
}

const TOKEN_SPLIT_RE = /([A-Za-z][A-Za-z'’-]*)/g;

const EMPTY_CUSTOM_VOCAB: VocabItem[] = [];
const WORD_TEST_RE = /^[A-Za-z][A-Za-z'’-]*$/;

export const InteractiveText: React.FC<InteractiveTextProps> = React.memo(({
  text,
  customVocab = EMPTY_CUSTOM_VOCAB,
  onSelectWord,
  className,
}) => {
  const tokens = useMemo(() => {
    const parts = text.split(TOKEN_SPLIT_RE);
    return parts.map((part) => {
      if (!part) return null;
      const isWord = part.length >= 2 && WORD_TEST_RE.test(part);
      return {
        part,
        isWord,
        inBank: isWord ? isWordInOfflineDictionary(part, customVocab) : false,
      };
    });
  }, [text, customVocab]);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (!token.isWord) {
          return <React.Fragment key={idx}>{token.part}</React.Fragment>;
        }

        return (
          <span
            key={idx}
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onSelectWord(token.part, text);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onSelectWord(token.part, text);
              }
            }}
            className={`cursor-pointer rounded-[5px] px-[1px] transition-colors hover:bg-accent-soft hover:text-accent-soft-ink active:bg-accent-soft ${
              token.inBank
                ? 'underline decoration-accent/45 decoration-dotted underline-offset-[4px]'
                : 'hover:underline hover:decoration-rule hover:underline-offset-[4px]'
            }`}
          >
            {token.part}
          </span>
        );
      })}
    </span>
  );
});

InteractiveText.displayName = 'InteractiveText';
