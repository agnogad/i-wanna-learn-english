import type { Level } from '../types';
import { ATLAS_CONNECTED_SPEECH, ATLAS_TONGUE_TWISTERS } from './phoneticsAtlas';
import { MERIDIAN_CONNECTED_SPEECH, MERIDIAN_TONGUE_TWISTERS } from './phoneticsMeridian';
import { SOLSTICE_CONNECTED_SPEECH, SOLSTICE_TONGUE_TWISTERS } from './phoneticsSolstice';

export type PhonemeGroup = 'monophthong' | 'diphthong' | 'consonant';

export interface BilingualText {
  en: string;
  tr: string;
}

export interface IpaPhoneme {
  id: string;
  symbol: string;
  group: PhonemeGroup;
  voiced?: boolean;
  tag: BilingualText;
  spellings: string[];
  tip: BilingualText;
  examples: { word: string; ipa: string }[];
  sampleSentence: string;
}

export interface ConnectedSpeechItem {
  id: string;
  category: 'linking' | 'reduction' | 'assimilation' | 'elision' | 'weak-form';
  title: BilingualText;
  written: string;
  spoken: string;
  ipa: string;
  explanation: BilingualText;
  sentence: string;
  spokenHint: string;
}

export interface TongueTwisterItem {
  id: string;
  level: Level;
  cefr: string;
  targetSounds: string;
  text: string;
  tip: BilingualText;
}

/**
 * Complete 44-sound Standard English IPA Chart:
 * 12 Monophthongs + 8 Diphthongs + 24 Consonants = 44 phonemes.
 */
export const IPA_PHONEMES: IpaPhoneme[] = [
  // ── 12 MONOPHTHONGS (PURE VOWELS) ───────────────────────────────────────────
  {
    id: 'v-i-long',
    symbol: 'iː',
    group: 'monophthong',
    tag: { en: 'Long front vowel', tr: 'Uzun ön ünlü' },
    spellings: ['ee', 'ea', 'ie', 'e'],
    tip: {
      en: 'Spread your lips into a gentle smile, keep your tongue high and forward, and hold the sound longer than /ɪ/.',
      tr: 'Dudaklarını hafifçe gülümser gibi yana aç, dilini yukarı ve öne al, sesi /ɪ/ sesinden belirgin biçimde uzun tut.',
    },
    examples: [
      { word: 'sheep', ipa: '/ʃiːp/' },
      { word: 'speak', ipa: '/spiːk/' },
      { word: 'believe', ipa: '/bɪˈliːv/' },
    ],
    sampleSentence: 'Please keep three clean green sheets.',
  },
  {
    id: 'v-i-short',
    symbol: 'ɪ',
    group: 'monophthong',
    tag: { en: 'Short relaxed vowel', tr: 'Kısa gevşek ünlü' },
    spellings: ['i', 'y', 'ui', 'e'],
    tip: {
      en: 'Relax your lips and drop your tongue slightly lower than /iː/. Keep it crisp and short—never stretch it.',
      tr: 'Dudaklarını serbest bırak ve dilini /iː/ sesinden biraz daha aşağıda tut. Sesi uzatmadan kısa ve net söyle.',
    },
    examples: [
      { word: 'ship', ipa: '/ʃɪp/' },
      { word: 'live', ipa: '/lɪv/' },
      { word: 'busy', ipa: '/ˈbɪzi/' },
    ],
    sampleSentence: 'Tim will sit in this big pink kitchen.',
  },
  {
    id: 'v-u-short',
    symbol: 'ʊ',
    group: 'monophthong',
    tag: { en: 'Short rounded vowel', tr: 'Kısa yuvarlak ünlü' },
    spellings: ['oo', 'u', 'oul'],
    tip: {
      en: 'Round your lips loosely without pushing them far forward. Keep the vowel short and relaxed.',
      tr: 'Dudaklarını öne çok uzatmadan hafifçe yuvarla. Sesi kısa ve gevşek çıkar.',
    },
    examples: [
      { word: 'book', ipa: '/bʊk/' },
      { word: 'could', ipa: '/kʊd/' },
      { word: 'sugar', ipa: '/ˈʃʊɡər/' },
    ],
    sampleSentence: 'Look at that good cook pulling wood.',
  },
  {
    id: 'v-u-long',
    symbol: 'uː',
    group: 'monophthong',
    tag: { en: 'Long back vowel', tr: 'Uzun arka ünlü' },
    spellings: ['oo', 'ue', 'ew', 'ou'],
    tip: {
      en: 'Round your lips tightly into a small circle, pull the tongue back high, and hold the vowel steadily.',
      tr: 'Dudaklarını küçük bir daire gibi sıkıca yuvarla, dilini geride ve yukarıda tutarak sesi uzat.',
    },
    examples: [
      { word: 'food', ipa: '/fuːd/' },
      { word: 'blue', ipa: '/bluː/' },
      { word: 'group', ipa: '/ɡruːp/' },
    ],
    sampleSentence: 'Soon two blue shoes flew through the room.',
  },
  {
    id: 'v-e',
    symbol: 'e',
    group: 'monophthong',
    tag: { en: 'Short mid-front vowel', tr: 'Kısa orta-ön ünlü' },
    spellings: ['e', 'ea', 'ai'],
    tip: {
      en: 'Open your mouth halfway with relaxed lips. Keep your tongue mid-height—not as wide open as /æ/.',
      tr: 'Ağzını yarı açık, dudaklarını rahat tut. Dilin orta yükseklikte kalsın; /æ/ kadar geniş açma.',
    },
    examples: [
      { word: 'bed', ipa: '/bed/' },
      { word: 'bread', ipa: '/bred/' },
      { word: 'friend', ipa: '/frend/' },
    ],
    sampleSentence: 'Ten red pens rest next to my desk.',
  },
  {
    id: 'v-schwa',
    symbol: 'ə',
    group: 'monophthong',
    tag: { en: 'Schwa (unstressed)', tr: 'Schwa (vurgusuz ünlü)' },
    spellings: ['a', 'e', 'o', 'u', 'er'],
    tip: {
      en: 'The most common sound in English! Completely relax jaw, lips, and tongue for a quick, soft "uh" in unstressed syllables.',
      tr: 'İngilizcedeki en yaygın ses! Çeneni, dudaklarını ve dilini tamamen serbest bırakıp vurgusuz hecede çok kısa, yumuşak bir "ı/ö" arası ses çıkar.',
    },
    examples: [
      { word: 'about', ipa: '/əˈbaʊt/' },
      { word: 'teacher', ipa: '/ˈtiːtʃər/' },
      { word: 'banana', ipa: '/bəˈnɑːnə/' },
    ],
    sampleSentence: 'A photographer ordered a banana around seven.',
  },
  {
    id: 'v-er-long',
    symbol: 'ɜː',
    group: 'monophthong',
    tag: { en: 'Long central vowel', tr: 'Uzun merkez ünlü' },
    spellings: ['ir', 'ur', 'er', 'ear', 'wor'],
    tip: {
      en: 'Keep lips relaxed and slightly parted, raise the middle of the tongue, and hold the sound (in US English, curl the tongue tip slightly back).',
      tr: 'Dudaklarını hafif aralık bırak, dilinin ortasını yukarı kaldır ve sesi uzat (Amerikan aksanında dil ucunu hafif geriye kıvır).',
    },
    examples: [
      { word: 'bird', ipa: '/bɜːrd/' },
      { word: 'work', ipa: '/wɜːrk/' },
      { word: 'learn', ipa: '/lɜːrn/' },
    ],
    sampleSentence: 'Her purple shirt turned out perfect for work.',
  },
  {
    id: 'v-or-long',
    symbol: 'ɔː',
    group: 'monophthong',
    tag: { en: 'Long open-back vowel', tr: 'Uzun yuvarlak arka ünlü' },
    spellings: ['or', 'aw', 'au', 'al', 'ough'],
    tip: {
      en: 'Drop your jaw moderately, round your lips gently, and keep the tongue low and back for a resonant long sound.',
      tr: 'Çeneni orta derecede aç, dudaklarını nazikçe yuvarla ve dilini geride tutarak dolgun, uzun bir "o" çıkar.',
    },
    examples: [
      { word: 'door', ipa: '/dɔːr/' },
      { word: 'thought', ipa: '/θɔːt/' },
      { word: 'walk', ipa: '/wɔːk/' },
    ],
    sampleSentence: 'Paul saw four tall doors along the hall.',
  },
  {
    id: 'v-ae',
    symbol: 'æ',
    group: 'monophthong',
    tag: { en: 'Open front vowel', tr: 'Geniş ön ünlü (a-e arası)' },
    spellings: ['a'],
    tip: {
      en: 'Drop your jaw wide while keeping the front of the tongue low and flat—between "e" and "a".',
      tr: 'Çeneni genişçe açarken dilinin önünü aşağıda ve düz tut; Türkçe "e" ile "a" arasında açık bir ses.',
    },
    examples: [
      { word: 'cat', ipa: '/kæt/' },
      { word: 'plan', ipa: '/plæn/' },
      { word: 'happy', ipa: '/ˈhæpi/' },
    ],
    sampleSentence: 'Sam packed a black hat inside his bag.',
  },
  {
    id: 'v-wedge',
    symbol: 'ʌ',
    group: 'monophthong',
    tag: { en: 'Short central vowel', tr: 'Kısa açık orta ünlü' },
    spellings: ['u', 'o', 'ou', 'oo'],
    tip: {
      en: 'A crisp, stressed "uh" sound. Keep your mouth relaxed and open slightly more than schwa /ə/.',
      tr: 'Vurgulu ve kısa bir "a/ı" arası ses. Ağzını rahat bırak, schwa (/ə/) sesine göre çeneni biraz daha aç.',
    },
    examples: [
      { word: 'cup', ipa: '/kʌp/' },
      { word: 'love', ipa: '/lʌv/' },
      { word: 'enough', ipa: '/ɪˈnʌf/' },
    ],
    sampleSentence: 'My brother runs under the summer sun.',
  },
  {
    id: 'v-a-long',
    symbol: 'ɑː',
    group: 'monophthong',
    tag: { en: 'Long open back vowel', tr: 'Uzun kalın "a"' },
    spellings: ['ar', 'a', 'al', 'au'],
    tip: {
      en: 'Open your mouth wide like saying "ah" at the doctor, keeping your tongue flat and far back.',
      tr: 'Doktorda "aaa" der gibi ağzını geniş aç, dilini düz ve geride tutarak uzun, kalın bir "a" söyle.',
    },
    examples: [
      { word: 'car', ipa: '/kɑːr/' },
      { word: 'father', ipa: '/ˈfɑːðər/' },
      { word: 'calm', ipa: '/kɑːm/' },
    ],
    sampleSentence: 'Mark parked his dark car near the park.',
  },
  {
    id: 'v-o-short',
    symbol: 'ɒ',
    group: 'monophthong',
    tag: { en: 'Short open rounded vowel', tr: 'Kısa açık "o"' },
    spellings: ['o', 'a', 'au'],
    tip: {
      en: 'Open your jaw wide with very light lip rounding (British English "hot"); in US English this merges close to /ɑː/.',
      tr: 'Çeneni geniş aç ve dudaklarını çok hafif yuvarla (İngiliz aksanında "hot"); Amerikan aksanında /ɑː/ sesine yaklaşır.',
    },
    examples: [
      { word: 'hot', ipa: '/hɒt/' },
      { word: 'clock', ipa: '/klɒk/' },
      { word: 'want', ipa: '/wɒnt/' },
    ],
    sampleSentence: 'Tom got a hot coffee from the corner shop.',
  },

  // ── 8 DIPHTHONGS (GLIDING VOWELS) ───────────────────────────────────────────
  {
    id: 'd-ia',
    symbol: 'ɪə',
    group: 'diphthong',
    tag: { en: 'Centering diphthong', tr: 'Kaymalı ünlü (i→ə)' },
    spellings: ['ear', 'eer', 'ere', 'ier'],
    tip: {
      en: 'Start at /ɪ/ and glide smoothly toward relaxed schwa /ə/ (with a light /r/ finish in American English).',
      tr: '/ɪ/ sesiyle başla ve ağzını gevşeterek yumuşakça /ə/ sesine kay (Amerikan aksanında sonda hafif "r" duyulur).',
    },
    examples: [
      { word: 'near', ipa: '/nɪər/' },
      { word: 'idea', ipa: '/aɪˈdɪə/' },
      { word: 'clear', ipa: '/klɪər/' },
    ],
    sampleSentence: 'We can clearly hear the cheer from here.',
  },
  {
    id: 'd-ei',
    symbol: 'eɪ',
    group: 'diphthong',
    tag: { en: 'Closing diphthong', tr: 'Kaymalı ünlü (e→i)' },
    spellings: ['a_e', 'ai', 'ay', 'ey', 'eigh'],
    tip: {
      en: 'Begin with /e/ and glide smoothly up to /ɪ/. Avoid turning it into a flat single "e" sound.',
      tr: '/e/ ile başla ve dilini yukarı kaydırarak /ɪ/ ile bitir. Düz tek bir "e" gibi söylememeye dikkat et.',
    },
    examples: [
      { word: 'day', ipa: '/deɪ/' },
      { word: 'make', ipa: '/meɪk/' },
      { word: 'train', ipa: '/treɪn/' },
    ],
    sampleSentence: 'May came late because the rain delayed the train.',
  },
  {
    id: 'd-ua',
    symbol: 'ʊə',
    group: 'diphthong',
    tag: { en: 'Centering diphthong', tr: 'Kaymalı ünlü (u→ə)' },
    spellings: ['ure', 'our', 'oor'],
    tip: {
      en: 'Start with rounded /ʊ/ and relax your lips into /ə/. Many modern speakers also pronounce some words as /ɔː/.',
      tr: 'Yuvarlak /ʊ/ ile başla ve dudaklarını gevşetip /ə/ sesine kay. Modern konuşmada bazı kelimelerde /ɔː/ gibi de duyulabilir.',
    },
    examples: [
      { word: 'tour', ipa: '/tʊər/' },
      { word: 'pure', ipa: '/pjʊər/' },
      { word: 'sure', ipa: '/ʃʊər/' },
    ],
    sampleSentence: 'Are you sure the tour passes that pure lake?',
  },
  {
    id: 'd-oi',
    symbol: 'ɔɪ',
    group: 'diphthong',
    tag: { en: 'Closing diphthong', tr: 'Kaymalı ünlü (o→i)' },
    spellings: ['oi', 'oy'],
    tip: {
      en: 'Start with rounded lips on /ɔ/ and glide quickly into a spread smile for /ɪ/.',
      tr: 'Yuvarlak dudaklarla /ɔ/ sesinden başla ve hızla gülümser pozisyondaki /ɪ/ sesine geç.',
    },
    examples: [
      { word: 'boy', ipa: '/bɔɪ/' },
      { word: 'voice', ipa: '/vɔɪs/' },
      { word: 'choice', ipa: '/tʃɔɪs/' },
    ],
    sampleSentence: 'The noisy boys enjoyed choosing new toys.',
  },
  {
    id: 'd-ou',
    symbol: 'əʊ',
    group: 'diphthong',
    tag: { en: 'Closing diphthong', tr: 'Kaymalı ünlü (o→u)' },
    spellings: ['o_e', 'oa', 'ow', 'o'],
    tip: {
      en: 'Start relaxed in the middle (/ə/ in UK, /o/ in US) and round your lips firmly into /ʊ/ at the end.',
      tr: 'Ortada rahat başla (UK /ə/, US /o/) ve sonunda dudaklarını belirgin biçimde /ʊ/ için yuvarla.',
    },
    examples: [
      { word: 'go', ipa: '/ɡəʊ/' },
      { word: 'home', ipa: '/həʊm/' },
      { word: 'slow', ipa: '/sləʊ/' },
    ],
    sampleSentence: 'Go slowly home down the cold snowy road.',
  },
  {
    id: 'd-ea',
    symbol: 'eə',
    group: 'diphthong',
    tag: { en: 'Centering diphthong', tr: 'Kaymalı ünlü (e→ə)' },
    spellings: ['air', 'are', 'ear', 'ere'],
    tip: {
      en: 'Open slightly for /e/ and glide smoothly toward the center /ə/ (followed by /r/ in American English).',
      tr: '/e/ için ağzını hafif aç ve merkeze doğru /ə/ sesine kay (Amerikan aksanında sonda "r" eklenir).',
    },
    examples: [
      { word: 'care', ipa: '/keər/' },
      { word: 'chair', ipa: '/tʃeər/' },
      { word: 'where', ipa: '/weər/' },
    ],
    sampleSentence: 'Where is the spare chair near the stairs?',
  },
  {
    id: 'd-ai',
    symbol: 'aɪ',
    group: 'diphthong',
    tag: { en: 'Closing diphthong', tr: 'Kaymalı ünlü (a→i)' },
    spellings: ['i_e', 'igh', 'y', 'ie'],
    tip: {
      en: 'Open your jaw wide for /a/, then raise your tongue briskly up to /ɪ/ in one single syllable.',
      tr: '/a/ için çeneni geniş aç, ardından tek hece içinde dilini hızla /ɪ/ pozisyonuna kaldır.',
    },
    examples: [
      { word: 'time', ipa: '/taɪm/' },
      { word: 'light', ipa: '/laɪt/' },
      { word: 'sky', ipa: '/skaɪ/' },
    ],
    sampleSentence: 'Five bright kites fly high in the sky.',
  },
  {
    id: 'd-au',
    symbol: 'aʊ',
    group: 'diphthong',
    tag: { en: 'Closing diphthong', tr: 'Kaymalı ünlü (a→u)' },
    spellings: ['ou', 'ow'],
    tip: {
      en: 'Drop your jaw wide on /a/, then smoothly close and round your lips into /ʊ/.',
      tr: '/a/ sesinde çeneni geniş aç, ardından dudaklarını yumuşakça kapatıp /ʊ/ şeklinde yuvarla.',
    },
    examples: [
      { word: 'house', ipa: '/haʊs/' },
      { word: 'now', ipa: '/naʊ/' },
      { word: 'sound', ipa: '/saʊnd/' },
    ],
    sampleSentence: 'A loud crowd gathered outside our house downtown.',
  },

  // ── 24 CONSONANTS ───────────────────────────────────────────────────────────
  {
    id: 'c-p',
    symbol: 'p',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless bilabial plosive', tr: 'Ötümsüz çift-dudak patlamalı' },
    spellings: ['p', 'pp'],
    tip: {
      en: 'Press both lips together and release a crisp puff of air at the start of stressed words (aspirated). No vocal-cord vibration.',
      tr: 'İki dudağını birleştir ve vurgulu kelimelerin başında belirgin bir hava üflemesiyle bırak. Ses telleri titreşmez.',
    },
    examples: [
      { word: 'pen', ipa: '/pen/' },
      { word: 'paper', ipa: '/ˈpeɪpər/' },
      { word: 'stop', ipa: '/stɒp/' },
    ],
    sampleSentence: 'Peter packed purple peppers in a paper cup.',
  },
  {
    id: 'c-b',
    symbol: 'b',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced bilabial plosive', tr: 'Ötümlü çift-dudak patlamalı' },
    spellings: ['b', 'bb'],
    tip: {
      en: 'Same lip closure as /p/, but turn your voice on in your throat before releasing your lips.',
      tr: '/p/ ile aynı dudak kapanışı, ancak dudaklarını açmadan önce boğazında ses tellerini titreştir.',
    },
    examples: [
      { word: 'book', ipa: '/bʊk/' },
      { word: 'habit', ipa: '/ˈhæbɪt/' },
      { word: 'job', ipa: '/dʒɒb/' },
    ],
    sampleSentence: 'Bob bought a big blue backpack before work.',
  },
  {
    id: 'c-t',
    symbol: 't',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless alveolar plosive', tr: 'Ötümsüz diş-eti patlamalı' },
    spellings: ['t', 'tt', '-ed'],
    tip: {
      en: 'Tap the tip of your tongue against the bumpy ridge just behind your upper teeth (not on the teeth) and release a clean puff of air.',
      tr: 'Dil ucunu üst dişlerinin hemen arkasındaki kabartıya (dişlere değil) değdirip keskin bir hava akımıyla bırak.',
    },
    examples: [
      { word: 'time', ipa: '/taɪm/' },
      { word: 'better', ipa: '/ˈbetər/' },
      { word: 'worked', ipa: '/wɜːrkt/' },
    ],
    sampleSentence: 'Two tall tourists took the ten-o’clock train.',
  },
  {
    id: 'c-d',
    symbol: 'd',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced alveolar plosive', tr: 'Ötümlü diş-eti patlamalı' },
    spellings: ['d', 'dd', '-ed'],
    tip: {
      en: 'Touch the ridge behind your top teeth with your tongue tip and vibrate your vocal cords.',
      tr: 'Dil ucunu üst dişlerinin arkasındaki kabartıya değdir ve ses tellerini titreştirerek bırak.',
    },
    examples: [
      { word: 'day', ipa: '/deɪ/' },
      { word: 'leader', ipa: '/ˈliːdər/' },
      { word: 'played', ipa: '/pleɪd/' },
    ],
    sampleSentence: 'David decided to drive down a different road.',
  },
  {
    id: 'c-ch',
    symbol: 'tʃ',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless affricate', tr: 'Ötümsüz "ç" sesi' },
    spellings: ['ch', 'tch', 'tu'],
    tip: {
      en: 'Stop the air with your tongue blade like /t/ and release immediately into /ʃ/ with slightly rounded lips.',
      tr: 'Havayı dil önüyle kesip hemen hafif yuvarlatılmış dudaklarla güçlü bir "ç" sesiyle bırak.',
    },
    examples: [
      { word: 'chair', ipa: '/tʃeər/' },
      { word: 'watch', ipa: '/wɒtʃ/' },
      { word: 'future', ipa: '/ˈfjuːtʃər/' },
    ],
    sampleSentence: 'Choose a cheap cheese sandwich for lunch.',
  },
  {
    id: 'c-j',
    symbol: 'dʒ',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced affricate', tr: 'Ötümlü "c" sesi' },
    spellings: ['j', 'g', 'dg', 'du'],
    tip: {
      en: 'The voiced twin of /tʃ/. Keep your throat vibrating while releasing the sound.',
      tr: '/tʃ/ sesinin ötümlü (titreşimli) eşidir. Türkçe "c" gibi, boğaz titreşimiyle çıkar.',
    },
    examples: [
      { word: 'job', ipa: '/dʒɒb/' },
      { word: 'bridge', ipa: '/brɪdʒ/' },
      { word: 'energy', ipa: '/ˈenərdʒi/' },
    ],
    sampleSentence: 'Julia enjoys orange juice and ginger jam.',
  },
  {
    id: 'c-k',
    symbol: 'k',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless velar plosive', tr: 'Ötümsüz damak patlamalı' },
    spellings: ['k', 'c', 'ck', 'ch', 'qu'],
    tip: {
      en: 'Raise the back of your tongue to touch the soft palate and release a burst of voiceless air.',
      tr: 'Dilinin arka kısmını yumuşak damağa değdir ve sessiz bir hava patlamasıyla bırak.',
    },
    examples: [
      { word: 'key', ipa: '/kiː/' },
      { word: 'school', ipa: '/skuːl/' },
      { word: 'quick', ipa: '/kwɪk/' },
    ],
    sampleSentence: 'Kate kept a clean notebook in her backpack.',
  },
  {
    id: 'c-g',
    symbol: 'ɡ',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced velar plosive', tr: 'Ötümlü damak patlamalı' },
    spellings: ['g', 'gg', 'gh', 'gu'],
    tip: {
      en: 'Same back-of-tongue contact as /k/, with vocal-cord vibration.',
      tr: '/k/ ile aynı arka damak teması, ancak ses telleri titreşerek çıkar.',
    },
    examples: [
      { word: 'go', ipa: '/ɡəʊ/' },
      { word: 'green', ipa: '/ɡriːn/' },
      { word: 'ghost', ipa: '/ɡəʊst/' },
    ],
    sampleSentence: 'Greg grew great green grapes in his garden.',
  },
  {
    id: 'c-f',
    symbol: 'f',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless labiodental fricative', tr: 'Ötümsüz diş-dudak sürtünmeli' },
    spellings: ['f', 'ff', 'ph', 'gh'],
    tip: {
      en: 'Rest your upper front teeth lightly on your lower lip and blow steady air through without voice.',
      tr: 'Üst ön dişlerini alt dudağına hafifçe yasla ve ses tellerini titreştirmeden sürekli hava üfle.',
    },
    examples: [
      { word: 'fine', ipa: '/faɪn/' },
      { word: 'phone', ipa: '/fəʊn/' },
      { word: 'laugh', ipa: '/lɑːf/' },
    ],
    sampleSentence: 'Five friendly photographers found fresh fruit.',
  },
  {
    id: 'c-v',
    symbol: 'v',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced labiodental fricative', tr: 'Ötümlü diş-dudak sürtünmeli' },
    spellings: ['v', 'f (of)'],
    tip: {
      en: 'Touch your top teeth firmly to your lower lip and buzz your voice—unlike /w/, your lips do not round.',
      tr: 'Üst dişlerini alt dudağına netçe değdirip titreşimli "v" çıkar. /w/ sesinin aksine dudaklarını yuvarlama!',
    },
    examples: [
      { word: 'very', ipa: '/ˈveri/' },
      { word: 'voice', ipa: '/vɔɪs/' },
      { word: 'of', ipa: '/əv/' },
    ],
    sampleSentence: 'Vera drove a vivid violet van through the valley.',
  },
  {
    id: 'c-th-unvoiced',
    symbol: 'θ',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless dental fricative', tr: 'Ötümsüz peltek "th"' },
    spellings: ['th'],
    tip: {
      en: 'Place the very tip of your tongue gently between your upper and lower teeth and blow soft air. Never replace it with /s/ or /t/.',
      tr: 'Dilinin ucunu üst ve alt ön dişlerinin arasına hafifçe yerleştirip sessizce hava üfle. Asla /s/ veya /t/ ile değiştirme.',
    },
    examples: [
      { word: 'think', ipa: '/θɪŋk/' },
      { word: 'thank', ipa: '/θæŋk/' },
      { word: 'earth', ipa: '/ɜːrθ/' },
    ],
    sampleSentence: 'Three thoughtful athletes ran through the north path.',
  },
  {
    id: 'c-th-voiced',
    symbol: 'ð',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced dental fricative', tr: 'Ötümlü peltek "th"' },
    spellings: ['th'],
    tip: {
      en: 'Exact same tongue-between-teeth position as /θ/, but vibrate your throat so you feel a buzz on your tongue tip.',
      tr: '/θ/ ile aynı diş-arası dil pozisyonu, ancak boğazını titreştir; dil ucunda hafif bir uğultu hissetmelisin.',
    },
    examples: [
      { word: 'this', ipa: '/ðɪs/' },
      { word: 'mother', ipa: '/ˈmʌðər/' },
      { word: 'breathe', ipa: '/briːð/' },
    ],
    sampleSentence: 'Their father and mother gather together in this weather.',
  },
  {
    id: 'c-s',
    symbol: 's',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless alveolar fricative', tr: 'Ötümsüz "s" sürtünmeli' },
    spellings: ['s', 'ss', 'c', 'sc'],
    tip: {
      en: 'Bring your tongue tip close to the ridge behind your upper teeth (leaving a tiny gap) and hiss cleanly without voice.',
      tr: 'Dil ucunu üst diş etine çok yaklaştır (değdirme) ve ses telleri titreşmeden temiz bir "s" çıkar.',
    },
    examples: [
      { word: 'sun', ipa: '/sʌn/' },
      { word: 'city', ipa: '/ˈsɪti/' },
      { word: 'science', ipa: '/ˈsaɪəns/' },
    ],
    sampleSentence: 'Six smart students solved seven simple puzzles.',
  },
  {
    id: 'c-z',
    symbol: 'z',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced alveolar fricative', tr: 'Ötümlü "z" sürtünmeli' },
    spellings: ['z', 'zz', 's', 'se'],
    tip: {
      en: 'Same mouth shape as /s/, but add continuous vocal-cord buzz like a bee. Watch plural "-s" endings that sound like /z/!',
      tr: '/s/ ile aynı ağız konumu, fakat arı vızıltısı gibi sürekli ses teli titreşimi ekle. Birçok "-s" çoğul eki aslında /z/ okunur!',
    },
    examples: [
      { word: 'zoo', ipa: '/zuː/' },
      { word: 'music', ipa: '/ˈmjuːzɪk/' },
      { word: 'days', ipa: '/deɪz/' },
    ],
    sampleSentence: 'Zoe always plays jazz music on lazy Tuesdays.',
  },
  {
    id: 'c-sh',
    symbol: 'ʃ',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Voiceless postalveolar fricative', tr: 'Ötümsüz "ş" sürtünmeli' },
    spellings: ['sh', 'ti', 'ci', 'ss', 'ch'],
    tip: {
      en: 'Round and push your lips slightly forward, pull your tongue slightly back from /s/, and blow steady air.',
      tr: 'Dudaklarını hafifçe öne uzatıp yuvarla, dilini /s/ konumundan biraz geriye çekip yumuşak bir "ş" üfle.',
    },
    examples: [
      { word: 'she', ipa: '/ʃiː/' },
      { word: 'nation', ipa: '/ˈneɪʃən/' },
      { word: 'special', ipa: '/ˈspeʃəl/' },
    ],
    sampleSentence: 'She washed fresh fish at the shore shop.',
  },
  {
    id: 'c-zh',
    symbol: 'ʒ',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Voiced postalveolar fricative', tr: 'Ötümlü "j" sürtünmeli' },
    spellings: ['s (measure)', 'si (vision)', 'ge (beige)'],
    tip: {
      en: 'The voiced partner of /ʃ/ (like French "je" or Turkish "j" in "jilet"). Soft, smooth, never a hard /dʒ/.',
      tr: '/ʃ/ sesinin titreşimli eşidir (Türkçedeki "jilet / garaj" j sesi). Yumuşak ve akıcıdır, sert /dʒ/ değildir.',
    },
    examples: [
      { word: 'vision', ipa: '/ˈvɪʒən/' },
      { word: 'measure', ipa: '/ˈmeʒər/' },
      { word: 'usually', ipa: '/ˈjuːʒuəli/' },
    ],
    sampleSentence: 'Usually it is a pleasure to share a clear vision.',
  },
  {
    id: 'c-m',
    symbol: 'm',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Bilabial nasal', tr: 'Çift-dudak geniz sesi' },
    spellings: ['m', 'mm', 'mb'],
    tip: {
      en: 'Close both lips comfortably and let the voiced hum resonate through your nose.',
      tr: 'İki dudağını rahatça kapat ve titreşimli sesi burnundan rezonansla çıkar.',
    },
    examples: [
      { word: 'make', ipa: '/meɪk/' },
      { word: 'summer', ipa: '/ˈsʌmər/' },
      { word: 'climb', ipa: '/klaɪm/' },
    ],
    sampleSentence: 'Many musicians made warm memories in Miami.',
  },
  {
    id: 'c-n',
    symbol: 'n',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Alveolar nasal', tr: 'Diş-eti geniz sesi' },
    spellings: ['n', 'nn', 'kn', 'gn'],
    tip: {
      en: 'Press the tongue tip against the ridge behind your upper teeth and send the voiced air through your nose.',
      tr: 'Dil ucunu üst diş etine yasla ve titreşimli havayı burnundan geçir.',
    },
    examples: [
      { word: 'name', ipa: '/neɪm/' },
      { word: 'know', ipa: '/nəʊ/' },
      { word: 'sign', ipa: '/saɪn/' },
    ],
    sampleSentence: 'Nina knew nine new neighbors by noon.',
  },
  {
    id: 'c-ng',
    symbol: 'ŋ',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Velar nasal (-ng)', tr: 'Arka damak geniz sesi (-ng)' },
    spellings: ['ng', 'n (before k/g)'],
    tip: {
      en: 'Raise the back of your tongue to the soft palate (like /ɡ/) and hum through your nose—do NOT pronounce a hard /g/ at the end of "-ing"!',
      tr: 'Dilinin arkasını damağa kaldırıp sesi genizden ver; "-ing" sonlarında sert bir "g" harfi ekleme!',
    },
    examples: [
      { word: 'sing', ipa: '/sɪŋ/' },
      { word: 'morning', ipa: '/ˈmɔːrnɪŋ/' },
      { word: 'think', ipa: '/θɪŋk/' },
    ],
    sampleSentence: 'Bringing strong coffee every morning keeps us smiling.',
  },
  {
    id: 'c-h',
    symbol: 'h',
    group: 'consonant',
    voiced: false,
    tag: { en: 'Glottal fricative', tr: 'Gırtlak nefes sesi' },
    spellings: ['h', 'wh (who)'],
    tip: {
      en: 'Just a gentle, open sigh of warm breath from the throat—much softer than a harsh throat scrape.',
      tr: 'Boğazı kazımadan, aynayı buğulandırır gibi sıcak ve yumuşak bir nefes üflemesi.',
    },
    examples: [
      { word: 'hello', ipa: '/həˈləʊ/' },
      { word: 'house', ipa: '/haʊs/' },
      { word: 'whole', ipa: '/həʊl/' },
    ],
    sampleSentence: 'Hannah helped her happy husband carry heavy hats.',
  },
  {
    id: 'c-l',
    symbol: 'l',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Alveolar lateral', tr: 'Yan akıcı "l"' },
    spellings: ['l', 'll'],
    tip: {
      en: 'Touch your tongue tip to the ridge behind your top teeth and let voiced air flow around the sides. Notice "dark L" at the end of words like "feel".',
      tr: 'Dil ucunu üst diş etine değdir ve sesin yanlardan akmasını sağla. "Feel / call" gibi kelime sonlarında daha kalın ("dark L") duyulur.',
    },
    examples: [
      { word: 'light', ipa: '/laɪt/' },
      { word: 'feel', ipa: '/fiːl/' },
      { word: 'hello', ipa: '/həˈləʊ/' },
    ],
    sampleSentence: 'Liam likes listening to lively local legends.',
  },
  {
    id: 'c-r',
    symbol: 'r',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Postalveolar approximant', tr: 'Yuvarlak İngilizce "r"' },
    spellings: ['r', 'rr', 'wr'],
    tip: {
      en: 'Curl or bunch your tongue slightly back WITHOUT touching the roof of your mouth, and round your lips lightly. Never roll or tap it.',
      tr: 'Dil ucunu damağa DEĞDİRMEDEN hafifçe geriye kıvır ve dudaklarını biraz yuvarla. Türkçedeki gibi titretme!',
    },
    examples: [
      { word: 'red', ipa: '/red/' },
      { word: 'write', ipa: '/raɪt/' },
      { word: 'around', ipa: '/əˈraʊnd/' },
    ],
    sampleSentence: 'Rachel wrote really creative reviews right away.',
  },
  {
    id: 'c-w',
    symbol: 'w',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Labio-velar glide', tr: 'Yuvarlak dudak kayması "w"' },
    spellings: ['w', 'wh', 'u (quick)'],
    tip: {
      en: 'Pucker your lips into a tight small "oo" circle first, then quickly glide into the following vowel. Teeth NEVER touch your lower lip!',
      tr: 'Dudaklarını önce dar bir "u" dairesi gibi büz, ardından hızla sonraki ünlüye kay. Dişlerin alt dudağına ASLA değmesin!',
    },
    examples: [
      { word: 'water', ipa: '/ˈwɔːtər/' },
      { word: 'world', ipa: '/wɜːrld/' },
      { word: 'quiet', ipa: '/ˈkwaɪət/' },
    ],
    sampleSentence: 'We walked west toward the warm windy water.',
  },
  {
    id: 'c-j',
    symbol: 'j',
    group: 'consonant',
    voiced: true,
    tag: { en: 'Palatal glide ("y" sound)', tr: 'Ön damak kayması ("y" sesi)' },
    spellings: ['y', 'u (use)', 'ew (new)'],
    tip: {
      en: 'Note that IPA /j/ is always the "y" sound in "yes" (not the letter J). Raise the middle of your tongue close to the hard palate and glide.',
      tr: 'Dikkat: IPA /j/ sembolü her zaman "yes" kelimesindeki "y" sesidir (J harfi değil!). Dil ortasını damağa yaklaştırıp kaydır.',
    },
    examples: [
      { word: 'yes', ipa: '/jes/' },
      { word: 'university', ipa: '/ˌjuːnɪˈvɜːrsəti/' },
      { word: 'music', ipa: '/ˈmjuːzɪk/' },
    ],
    sampleSentence: 'Yesterday a young student yelled yes with joy.',
  },
];

/**
 * 16 High-Frequency Connected Speech Patterns heard in real native English.
 */
export const CONNECTED_SPEECH_ITEMS: ConnectedSpeechItem[] = [
  {
    id: 'cs-gonna',
    category: 'reduction',
    title: { en: 'going to → gonna', tr: 'going to → gonna (kısaltma)' },
    written: 'I am going to call you later.',
    spoken: "I'm gonna call ya later.",
    ipa: '/aɪm ˈɡʌnə kɔːl jə ˈleɪtər/',
    explanation: {
      en: 'Before a verb (not a place), "going to" naturally reduces to "gonna" in everyday speech. Note: never use "gonna" before a noun place ("I\'m going to London").',
      tr: 'Bir fiilden önce geldiğinde "going to" günlük konuşmada doğal olarak "gonna" olur. Dikkat: yer isminden önce ("going to school") kullanılmaz.',
    },
    sentence: "I'm going to call you as soon as I finish this meeting.",
    spokenHint: 'I’m gonna call-ya az soon-az I finish this meeting.',
  },
  {
    id: 'cs-wanna',
    category: 'reduction',
    title: { en: 'want to → wanna', tr: 'want to → wanna' },
    written: 'Do you want to grab a coffee?',
    spoken: 'D’ya wanna grab a coffee?',
    ipa: '/djə ˈwɒnə ɡræb ə ˈkɒfi/',
    explanation: {
      en: 'The /t/ sounds blend together so "want to" glides smoothly as "wanna". Only used with I/you/we/they (not "wants to").',
      tr: 'İki /t/ sesi birleşerek "want to" akıcı biçimde "wanna" olarak söylenir. Yalnızca I/you/we/they öznelerinde kullanılır ("wants to" için kullanılmaz).',
    },
    sentence: 'Do you want to grab a quick coffee before class?',
    spokenHint: 'D’ya wanna grab-a quick coffee before class?',
  },
  {
    id: 'cs-gotta',
    category: 'reduction',
    title: { en: 'have got to → gotta', tr: 'got to → gotta' },
    written: 'I have got to leave right now.',
    spoken: "I've gotta leave right now.",
    ipa: '/aɪv ˈɡɒtə liːv raɪt naʊ/',
    explanation: {
      en: 'In fast spoken English, "got to" becomes "gotta" with a soft flap /ɾ/ in US English.',
      tr: 'Hızlı konuşmada "got to" ifadesi "gotta" olarak birleşir; Amerikan aksanında ortadaki "t" yumuşak /d/ gibi duyulur.',
    },
    sentence: 'I have got to finish this report before five.',
    spokenHint: 'I gotta finish this report before five.',
  },
  {
    id: 'cs-didja',
    category: 'assimilation',
    title: { en: 'did you → didja', tr: 'did you → didja (benzeşme)' },
    written: 'Did you see that movie?',
    spoken: 'Didja see that movie?',
    ipa: '/ˈdɪdʒə siː ðæt ˈmuːvi/',
    explanation: {
      en: 'When /d/ meets /j/ ("you"), they fuse into /dʒ/ ("didja"). Same happens in "would you → wouldja" and "could you → couldja".',
      tr: '/d/ sesi "you" başındaki /j/ ile birleşince /dʒ/ ("c") sesine dönüşür: didja, wouldja, couldja.',
    },
    sentence: 'Did you get the email I sent you yesterday?',
    spokenHint: 'Didja get the email I sencha yesterday?',
  },
  {
    id: 'cs-dontcha',
    category: 'assimilation',
    title: { en: "don't you → doncha", tr: "don't you → doncha" },
    written: "Don't you think it's warmer today?",
    spoken: "Doncha think it's warmer today?",
    ipa: '/ˈdəʊntʃə θɪŋk ɪts ˈwɔːrmər təˈdeɪ/',
    explanation: {
      en: 'When /t/ meets /j/ ("you"), they merge into /tʃ/ ("ch"). Also heard in "won\'t you → woncha" and "got you → gotcha".',
      tr: '/t/ sesi /j/ ("you") ile buluştuğunda /tʃ/ ("ç") sesine dönüşür: doncha, woncha, gotcha.',
    },
    sentence: "Don't you want to try the new bakery down the street?",
    spokenHint: 'Doncha wanna try the new bakery down the street?',
  },
  {
    id: 'cs-cv-link',
    category: 'linking',
    title: { en: 'Consonant → Vowel Linking', tr: 'Ünsüz → Ünlü Bağlantısı' },
    written: 'Turn off the light and pick it up.',
    spoken: 'Tur-noff the ligh-tand pi-ki-tup.',
    ipa: '/tɜːrˈnɒf ðə ˈlaɪt ænd ˈpɪkɪtʌp/',
    explanation: {
      en: 'English speakers rarely pause between words. A final consonant jumps forward to start the next vowel-initial word.',
      tr: 'Ana dili İngilizce olanlar kelimeler arasında durmaz; kelimenin sonundaki ünsüz bir sonraki ünlüyle başlayan kelimenin başına taşınır.',
    },
    sentence: 'Can you turn off the alarm and pick it up for me?',
    spokenHint: 'Can-ya tur-noff the alarm an pi-ki-tup for me?',
  },
  {
    id: 'cs-flap-t',
    category: 'assimilation',
    title: { en: 'American Flap T (/t/ → /ɾ/)', tr: 'Amerikan Yumuşak T (Flap T)' },
    written: 'A little bit of water is better.',
    spoken: 'A liddle bid-of wader is bedder.',
    ipa: '/ə ˈlɪɾəl bɪɾ əv ˈwɔːɾər ɪz ˈbeɾər/',
    explanation: {
      en: 'Between two vowels (when the second isn\'t stressed), American /t/ turns into a fast tongue tap that sounds like a quick /d/.',
      tr: 'İki ünlü arasında (ikinci hece vurgusuzken) Amerikan İngilizcesindeki /t/ hızlı bir dil dokunuşuyla yumuşak /d/ gibi duyulur.',
    },
    sentence: 'A bottle of cold water would feel much better right now.',
    spokenHint: 'A boddle-ov cold wader would feel much bedder right now.',
  },
  {
    id: 'cs-elision-td',
    category: 'elision',
    title: { en: 'Dropped /t/ and /d/ in Clusters', tr: 'Ünsüz Kümesinde Düşen /t/ ve /d/' },
    written: 'Last night my best friend left.',
    spoken: 'Las’ night my bes’ friend left.',
    ipa: '/lɑːs naɪt maɪ bes frend left/',
    explanation: {
      en: 'When /t/ or /d/ sits squeezed between two other consonants, speakers drop it to keep speech smooth ("next week → nex week", "old man → ol man").',
      tr: '/t/ veya /d/ iki ünsüz arasında sıkıştığında konuşmayı akıcı tutmak için düşürülür ("next week → nex week", "best friend → bes friend").',
    },
    sentence: 'Last week my best friend moved to a brand new apartment.',
    spokenHint: 'Las week my bes friend moved to a bran new apartment.',
  },
  {
    id: 'cs-linking-r',
    category: 'linking',
    title: { en: 'Linking /r/ (UK & US)', tr: 'Bağlayıcı /r/ Sesi' },
    written: 'Far away · Four apples · Better off',
    spoken: 'Fa-raway · Fou-rapples · Bette-roff',
    ipa: '/fɑːr əˈweɪ · fɔːr ˈæpəlz/',
    explanation: {
      en: 'Even in British accents where final "r" is usually silent, it comes alive to bridge directly into a following vowel.',
      tr: 'Kelime sonundaki "r"nin normalde okunmadığı İngiliz aksanında bile, bir sonraki kelime ünlüyle başlıyorsa "r" köprü görevi görerek okunur.',
    },
    sentence: 'Our teacher ordered four apples for us after class.',
    spokenHint: 'Our teache-rordered fou-rapples fo-rus after class.',
  },
  {
    id: 'cs-intrusive-wj',
    category: 'linking',
    title: { en: 'Vowel-to-Vowel Glide (/w/ & /j/)', tr: 'Ünlüden Ünlüye /w/ ve /j/ Köprüsü' },
    written: 'Go out · Do it · See it · Say yes',
    spoken: 'Go-(w)out · Do-(w)it · See-(y)it · Say-(y)es',
    ipa: '/ɡəʊ‿w‿aʊt · siː‿j‿ɪt/',
    explanation: {
      en: 'When one word ends in a rounded vowel (/uː, əʊ, aʊ/) and the next starts with a vowel, a natural /w/ bridge appears. After /iː, eɪ, aɪ/, a light /j/ bridge appears.',
      tr: 'Yuvarlak ünlüden sonra gelen ünlüye geçerken doğal bir /w/ ("go-wout"), ince ünlüden sonra ise hafif bir /y/ ("see-yit") köprüsü oluşur.',
    },
    sentence: 'Let us go out and see if the museum is open.',
    spokenHint: 'Let’s go-wout an see-yif the museum-iz open.',
  },
  {
    id: 'cs-kinda',
    category: 'reduction',
    title: { en: 'kind of / sort of / out of', tr: 'kind of → kinda · out of → outta' },
    written: 'I am kind of tired and out of time.',
    spoken: "I'm kinda tired an’ outta time.",
    ipa: '/aɪm ˈkaɪndə ˈtaɪərd ən ˈaʊɾə taɪm/',
    explanation: {
      en: 'The preposition "of" weakens to a single schwa /ə/, fusing smoothly with the word before it: kinda, sorta, lotta, outta, cuppa.',
      tr: '"of" edatı tek bir vurgusuz /ə/ sesine zayıflayarak önceki kelimeyle birleşir: kinda, sorta, lotta, outta, cuppa.',
    },
    sentence: 'I am kind of tired because we ran out of coffee.',
    spokenHint: 'I’m kinda tired ’cause we ran outta coffee.',
  },
  {
    id: 'cs-shoulda',
    category: 'reduction',
    title: { en: 'should have → shoulda', tr: 'should have → shoulda' },
    written: 'You should have told me earlier.',
    spoken: 'Ya shoulda told me earlier.',
    ipa: '/jə ˈʃʊdə təʊld mi ˈɜːrliər/',
    explanation: {
      en: 'In modal perfects, "have" drops its /h/ and /v/ in fast conversation: shoulda, coulda, woulda, musta.',
      tr: 'Modal perfect yapılarında "have" hızlı konuşmada kısalarak /ə/ olur: shoulda, coulda, woulda, musta.',
    },
    sentence: 'We should have booked the train tickets earlier.',
    spokenHint: 'We shoulda booked the train tickets earlier.',
  },
  {
    id: 'cs-weak-can',
    category: 'weak-form',
    title: { en: 'Weak "can" (/kən/) vs Strong "can\'t"', tr: 'Zayıf "can" (/kən/) vs Güçlü "can\'t"' },
    written: 'I can help you · I can’t help you',
    spoken: 'I k’n help ya · I KÆNT help ya',
    ipa: '/aɪ kən ˈhelp juː · aɪ kænt ˈhelp juː/',
    explanation: {
      en: 'Affirmative "can" is almost always unstressed and reduced to /kən/, while negative "can\'t" carries a strong, clear vowel. Rhythm—not the final /t/—is how natives tell them apart!',
      tr: 'Olumlu "can" neredeyse her zaman vurgusuz /kən/ okunur; olumsuz "can\'t" ise güçlü ve vurgulu okunur. İkisini ayırt etmenin sırrı sondaki "t" değil vurgudur!',
    },
    sentence: 'I can meet you on Monday, but I can’t make it on Tuesday.',
    spokenHint: 'I k’n meet-ya on Monday, but I KÆNT make-it on Tuesday.',
  },
  {
    id: 'cs-weak-for-to',
    category: 'weak-form',
    title: { en: 'Weak "to" (/tə/) & "for" (/fər/)', tr: 'Zayıf "to" (/tə/) ve "for" (/fər/)' },
    written: 'This note is for you to read.',
    spoken: 'This note’s f’r ya t’ read.',
    ipa: '/ðɪs nəʊts fər jə tə riːd/',
    explanation: {
      en: 'Function words like "to", "for", "at", and "from" shrink to schwa /ə/ so content words stand out clearly in English rhythm.',
      tr: '"to, for, at, from" gibi yardımcı kelimeler vurgusuz /ə/ sesine küçülür; böylece anlam taşıyan ana kelimeler öne çıkar.',
    },
    sentence: 'Thanks for waiting for me to get ready.',
    spokenHint: 'Thanks f’r waiting f’r me t’ get ready.',
  },
  {
    id: 'cs-gimme-lemme',
    category: 'reduction',
    title: { en: 'give me → gimme · let me → lemme', tr: 'give me → gimme · let me → lemme' },
    written: 'Let me check, and give me a second.',
    spoken: 'Lemme check, an’ gimme a sec.',
    ipa: '/ˈlemi tʃek ən ˈɡɪmi ə sek/',
    explanation: {
      en: 'The /v/ in "give" and /t/ in "let" assimilate into the /m/ of "me" for effortless conversational flow.',
      tr: '"give" içindeki /v/ ve "let" içindeki /t/ sesi, "me" başındaki /m/ ile birleşerek akıcı konuşma sağlar.',
    },
    sentence: 'Let me check my calendar and give me a minute to reply.',
    spokenHint: 'Lemme check my calendar an’ gimme a minute t’ reply.',
  },
  {
    id: 'cs-h-drop',
    category: 'elision',
    title: { en: 'Unstressed H-Dropping in Pronouns', tr: 'Vurgusuz Zamirlerde Düşen /h/' },
    written: 'Tell him I saw her at his office.',
    spoken: 'Tell-im I saw-er at-iz office.',
    ipa: '/ˈtelɪm aɪ ˈsɔːər ætɪz ˈɒfɪs/',
    explanation: {
      en: 'Mid-sentence pronouns (him, her, his, he) often drop their /h/ when unstressed and link right onto the previous word.',
      tr: 'Cümle ortasındaki vurgusuz "him, her, his" zamirlerinde baştaki /h/ çoğu zaman düşer ve önceki kelimeye bağlanır.',
    },
    sentence: 'Ask him if he told her about his new project.',
    spokenHint: 'Ask-im if-ee told-er about-iz new project.',
  },
  ...ATLAS_CONNECTED_SPEECH,
  ...MERIDIAN_CONNECTED_SPEECH,
  ...SOLSTICE_CONNECTED_SPEECH,
];

/**
 * 12 Graded Tongue Twisters targeting common articulation challenges.
 */
export const TONGUE_TWISTERS: TongueTwisterItem[] = [
  {
    id: 'tt-1',
    level: 'beginner',
    cefr: 'A2',
    targetSounds: '/p/ · /b/',
    text: 'Peter Piper picked a peck of pickled peppers.',
    tip: {
      en: 'Keep every /p/ crisp with a tiny puff of air, and stay steady at 0.7× before speeding up.',
      tr: 'Her /p/ sesini hafif bir nefes üflemesiyle net çıkar; hızlanmadan önce 0.7× hızda ritmi oturt.',
    },
  },
  {
    id: 'tt-2',
    level: 'beginner',
    cefr: 'A2',
    targetSounds: '/ʃ/ vs /s/',
    text: 'She sells seashells by the seashore.',
    tip: {
      en: 'Round your lips for /ʃ/ ("she, shells, shore") and flatten them immediately for /s/ ("sells, sea").',
      tr: '/ʃ/ seslerinde ("she, shells, shore") dudaklarını yuvarla, /s/ seslerinde ("sells, sea") hemen düzleştir.',
    },
  },
  {
    id: 'tt-3',
    level: 'beginner',
    cefr: 'A2',
    targetSounds: '/r/ · /l/',
    text: 'Red lorry, yellow lorry, red lorry, yellow lorry.',
    tip: {
      en: 'For /r/, keep the tongue tip floating without touching the roof; for /l/, tap cleanly behind the top teeth.',
      tr: '/r/ sesinde dil ucunu damağa değdirmeden geriye al; /l/ sesinde üst diş etine netçe dokundur.',
    },
  },
  {
    id: 'tt-4',
    level: 'beginner',
    cefr: 'A2',
    targetSounds: '/ɪ/ vs /iː/',
    text: 'Six sleek swans swam swiftly southwards.',
    tip: {
      en: 'Keep "six" and "swiftly" short (/ɪ/) while stretching "sleek" (/iː/).',
      tr: '"six" ve "swiftly" kelimelerini kısa (/ɪ/), "sleek" kelimesini uzun (/iː/) tut.',
    },
  },
  {
    id: 'tt-5',
    level: 'intermediate',
    cefr: 'B1',
    targetSounds: '/θ/ · /ð/',
    text: 'I thought a thought, but the thought I thought wasn’t the thought I thought I thought.',
    tip: {
      en: 'Gently show your tongue tip between your teeth on every "th". Do not slip into /t/ or /s/.',
      tr: 'Her "th" sesinde dil ucunu dişlerin arasından hafifçe çıkar. /t/ veya /s/ sesine kaymamaya dikkat et.',
    },
  },
  {
    id: 'tt-6',
    level: 'intermediate',
    cefr: 'B1',
    targetSounds: '/w/ vs /v/',
    text: 'Very well, Victor visited Venice with a warm white vest.',
    tip: {
      en: 'Teeth on lower lip for V ("Very, Victor, visited, Venice, vest"); tight rounded lips for W ("well, with, warm, white").',
      tr: 'V harflerinde üst diş alt dudağa değsin; W harflerinde diş değmeden dudakları "u" gibi yuvarla.',
    },
  },
  {
    id: 'tt-7',
    level: 'intermediate',
    cefr: 'B2',
    targetSounds: '/w/ · /tʃ/',
    text: 'How much wood would a woodchuck chuck if a woodchuck could chuck wood?',
    tip: {
      en: 'Use short relaxed /ʊ/ in "wood, would, could" and central /ʌ/ in "much, chuck".',
      tr: '"wood, would, could" kelimelerinde kısa yuvarlak /ʊ/, "much, chuck" kelimelerinde /ʌ/ kullan.',
    },
  },
  {
    id: 'tt-8',
    level: 'intermediate',
    cefr: 'B2',
    targetSounds: '/ð/ · /w/',
    text: 'Whether the weather is fine, or whether the weather is not, we’ll weather the weather together.',
    tip: {
      en: 'Notice "whether" and "weather" are homophones (/ˈweðər/). Keep your voiced /ð/ buzzing softly.',
      tr: '"whether" ve "weather" aynı okunur (/ˈweðər/). Ötümlü /ð/ sesindeki yumuşak titreşimi koru.',
    },
  },
  {
    id: 'tt-9',
    level: 'advanced',
    cefr: 'C1',
    targetSounds: '/θ/ vs /s/ · /z/',
    text: 'Thirty-three thirsty thieves thrilled the throne throughout Thursday.',
    tip: {
      en: 'Watch the rapid switch between voiceless /θ/ and /r/ clusters ("thr-"). Stay relaxed in your jaw.',
      tr: 'Özellikle "thr-" kümelerinde (/θ/ + /r/) çeneni kasmadan dilini akıcı şekilde geriye çek.',
    },
  },
  {
    id: 'tt-10',
    level: 'advanced',
    cefr: 'C1',
    targetSounds: '/k/ · /r/ · /ɪ/',
    text: 'A proper copper coffee pot sits beside crisp cream crackers.',
    tip: {
      en: 'Keep the consonant clusters /pr/, /kr/ crisp without inserting an extra vowel between them.',
      tr: '/pr/ ve /kr/ ünsüz kümelerinin arasına fazladan sesli harf sıkıştırmadan tek hamlede söyle.',
    },
  },
  {
    id: 'tt-11',
    level: 'advanced',
    cefr: 'C1',
    targetSounds: '/b/ · /t/ · /ɪ/',
    text: 'Betty Botter bought some butter, but she said the butter’s bitter.',
    tip: {
      en: 'Contrast /ɒ/ ("Botter"), /ɔː/ ("bought"), /ʌ/ ("butter"), and /ɪ/ ("bitter") cleanly.',
      tr: '"Botter, bought, butter, bitter" kelimelerindeki dört farklı ünlü sesini birbirinden netçe ayır.',
    },
  },
  {
    id: 'tt-12',
    level: 'advanced',
    cefr: 'C2',
    targetSounds: '/ʃ/ · /tʃ/ · /w/',
    text: 'If two witches were watching two watches, which witch would watch which watch?',
    tip: {
      en: 'Keep "witch/which" (/ɪ/) crisp and contrast with open "watch" (/ɒ/ or /ɑː/).',
      tr: '"witch / which" (/ɪ/) ile açık "watch" (/ɒ/ veya /ɑː/) arasındaki ünlü farkını hızlanırken de koru.',
    },
  },
  ...ATLAS_TONGUE_TWISTERS,
  ...MERIDIAN_TONGUE_TWISTERS,
  ...SOLSTICE_TONGUE_TWISTERS,
];
