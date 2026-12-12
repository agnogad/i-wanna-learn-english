import type {
  ClozePassageExercise,
  DictationExercise,
  ErrorSpotExercise,
  SentenceBuilderExercise,
} from '../types';
import {
  EXTRA_CLOZE_PASSAGE_EXERCISES,
  EXTRA_DICTATION_EXERCISES,
  EXTRA_ERROR_SPOT_EXERCISES,
  EXTRA_SENTENCE_BUILDER_EXERCISES,
} from './exercisesExtra';
import {
  EXPANSION_CLOZE_PASSAGE_EXERCISES,
  EXPANSION_DICTATION_EXERCISES,
  EXPANSION_ERROR_SPOT_EXERCISES,
  EXPANSION_SENTENCE_BUILDER_EXERCISES,
} from './exercisesExpansion';
import {
  MASTER_CLOZE_PASSAGE_EXERCISES,
  MASTER_DICTATION_EXERCISES,
  MASTER_ERROR_SPOT_EXERCISES,
  MASTER_SENTENCE_BUILDER_EXERCISES,
} from './exercisesMaster';
import {
  ELITE_CLOZE_PASSAGE_EXERCISES,
  ELITE_DICTATION_EXERCISES,
  ELITE_ERROR_SPOT_EXERCISES,
  ELITE_SENTENCE_BUILDER_EXERCISES,
} from './exercisesElite';
import {
  SUPREME_CLOZE_PASSAGE_EXERCISES,
  SUPREME_DICTATION_EXERCISES,
  SUPREME_ERROR_SPOT_EXERCISES,
  SUPREME_SENTENCE_BUILDER_EXERCISES,
} from './exercisesSupreme';
import {
  ULTRA_CLOZE_PASSAGE_EXERCISES,
  ULTRA_DICTATION_EXERCISES,
  ULTRA_ERROR_SPOT_EXERCISES,
  ULTRA_SENTENCE_BUILDER_EXERCISES,
} from './exercisesUltra';
import {
  APEX_CLOZE_PASSAGE_EXERCISES,
  APEX_DICTATION_EXERCISES,
  APEX_ERROR_SPOT_EXERCISES,
  APEX_SENTENCE_BUILDER_EXERCISES,
} from './exercisesApex';
import {
  HORIZON_CLOZE_PASSAGE_EXERCISES,
  HORIZON_DICTATION_EXERCISES,
  HORIZON_ERROR_SPOT_EXERCISES,
  HORIZON_SENTENCE_BUILDER_EXERCISES,
} from './exercisesHorizon';
import { ATLAS_SENTENCE_BUILDER_EXERCISES } from './exercisesAtlasBuilder';
import { ATLAS_ERROR_SPOT_EXERCISES } from './exercisesAtlasError';
import { ATLAS_CLOZE_PASSAGE_EXERCISES } from './exercisesAtlasCloze';
import { ATLAS_DICTATION_EXERCISES } from './exercisesAtlasDictation';
import { MERIDIAN_BUILDER_A } from './exercisesMeridianBuilderA';
import { MERIDIAN_BUILDER_B } from './exercisesMeridianBuilderB';
import { MERIDIAN_ERROR_A } from './exercisesMeridianErrorA';
import { MERIDIAN_ERROR_B } from './exercisesMeridianErrorB';
import { MERIDIAN_CLOZE_A } from './exercisesMeridianClozeA';
import { MERIDIAN_CLOZE_B } from './exercisesMeridianClozeB';
import { MERIDIAN_DICTATION_A } from './exercisesMeridianDictationA';
import { MERIDIAN_DICTATION_B } from './exercisesMeridianDictationB';
import { SOLSTICE_BUILDER_A } from './exercisesSolsticeBuilderA';
import { SOLSTICE_BUILDER_B } from './exercisesSolsticeBuilderB';
import { SOLSTICE_ERROR_A } from './exercisesSolsticeErrorA';
import { SOLSTICE_ERROR_B } from './exercisesSolsticeErrorB';
import { SOLSTICE_CLOZE_A } from './exercisesSolsticeClozeA';
import { SOLSTICE_CLOZE_B } from './exercisesSolsticeClozeB';
import { SOLSTICE_CLOZE_C } from './exercisesSolsticeClozeC';
import { SOLSTICE_CLOZE_D } from './exercisesSolsticeClozeD';
import { SOLSTICE_DICTATION_A } from './exercisesSolsticeDictationA';
import { SOLSTICE_DICTATION_B } from './exercisesSolsticeDictationB';

export const SENTENCE_BUILDER_EXERCISES: SentenceBuilderExercise[] = [
  // Beginner (6)
  {
    id: 'sb-b1',
    level: 'beginner',
    topic: 'Present Simple & Frequency',
    hint: 'Place the frequency adverb before the main verb.',
    tokens: ['usually', 'I', 'at', 'seven', 'wake up', 'on weekdays.'],
    correctSentence: 'I usually wake up at seven on weekdays.',
    explanation: 'Frequency adverbs ("usually") go directly before ordinary main verbs ("wake up").',
  },
  {
    id: 'sb-b2',
    level: 'beginner',
    topic: 'Questions with Does',
    hint: 'Start with the Wh- word followed by does + subject + base verb.',
    tokens: ['time', 'What', 'the', 'leave?', 'does', 'express train'],
    correctSentence: 'What time does the express train leave?',
    explanation: 'Form Present Simple questions with What time + does + singular subject + base verb ("leave").',
  },
  {
    id: 'sb-b3',
    level: 'beginner',
    topic: 'Past Simple',
    hint: 'Subject + irregular past verb + object + finished time.',
    tokens: ['wrote', 'a', 'She', 'yesterday.', 'letter', 'thoughtful'],
    correctSentence: 'She wrote a thoughtful letter yesterday.',
    explanation: 'Adjectives ("thoughtful") come before nouns ("letter"), and time markers often finish the sentence.',
  },
  {
    id: 'sb-b4',
    level: 'beginner',
    topic: 'Future Going To',
    hint: 'Subject + am/is/are + going to + base verb.',
    tokens: ['going to', 'We', 'are', 'museum', 'tomorrow.', 'visit the'],
    correctSentence: 'We are going to visit the museum tomorrow.',
    explanation: 'Planned future intentions use "be going to + V1".',
  },
  {
    id: 'sb-b5',
    level: 'beginner',
    topic: 'Prepositions of Place',
    hint: 'Describe where the object rests on a flat surface.',
    tokens: ['on', 'is', 'notebook', 'The', 'wooden desk.', 'the'],
    correctSentence: 'The notebook is on the wooden desk.',
    explanation: 'Flat surfaces take "on"; singular "notebook" takes "is".',
  },
  {
    id: 'sb-b6',
    level: 'beginner',
    topic: 'Basic Modals',
    hint: 'Polite request starting with Could.',
    tokens: ['more', 'Could', 'speak', 'slowly?', 'you', 'a little'],
    correctSentence: 'Could you speak a little more slowly?',
    explanation: 'Pure modal "Could" inverts directly before "you" followed by bare infinitive "speak".',
  },

  // Intermediate (6)
  {
    id: 'sb-i1',
    level: 'intermediate',
    topic: 'Present Perfect',
    hint: 'Connect a past starting point to now using since.',
    tokens: ['lived', 'in Lisbon', 'They', '2021.', 'have', 'since'],
    correctSentence: 'They have lived in Lisbon since 2021.',
    explanation: 'Use "have + V3" with "since + starting year".',
  },
  {
    id: 'sb-i2',
    level: 'intermediate',
    topic: 'Second Conditional',
    hint: 'Hypothetical advice opening with If I were you.',
    tokens: ['would', 'If I', 'were you,', 'I', 'shadow', 'every morning.'],
    correctSentence: 'If I were you, I would shadow every morning.',
    explanation: 'Second Conditional advice pairs "If I were you" with "I would + base verb".',
  },
  {
    id: 'sb-i3',
    level: 'intermediate',
    topic: 'Passive Voice',
    hint: 'Focus on what happens to the progress automatically.',
    tokens: ['saved', 'progress', 'Your', 'locally.', 'is', 'automatically'],
    correctSentence: 'Your progress is automatically saved locally.',
    explanation: 'Present Simple passive places the adverb cleanly between "is" and past participle "saved".',
  },
  {
    id: 'sb-i4',
    level: 'intermediate',
    topic: 'Reported Questions',
    hint: 'Remember: reported questions keep statement word order!',
    tokens: ['asked', 'the station', 'She', 'me', 'was.', 'where'],
    correctSentence: 'She asked me where the station was.',
    explanation: 'Indirect questions place the subject ("the station") BEFORE the verb ("was").',
  },
  {
    id: 'sb-i5',
    level: 'intermediate',
    topic: 'Gerund After Preposition',
    hint: 'Look forward to always takes Verb-ing.',
    tokens: ['to', 'hearing', 'I', 'your', 'look forward', 'feedback.'],
    correctSentence: 'I look forward to hearing your feedback.',
    explanation: '"To" in "look forward to" is a preposition requiring the gerund "hearing".',
  },
  {
    id: 'sb-i6',
    level: 'intermediate',
    topic: 'Past Deduction',
    hint: 'Logical conclusion about a past event.',
    tokens: ['must', 'They', 'have', 'earlier', 'left', 'today.'],
    correctSentence: 'They must have left earlier today.',
    explanation: 'Past logical certainty follows "must + have + V3".',
  },

  // Advanced (6)
  {
    id: 'sb-a1',
    level: 'advanced',
    topic: 'Negative Inversion',
    hint: 'Fronted "Never" requires auxiliary-subject inversion.',
    tokens: ['have I', 'Never', 'such', 'clear', 'heard', 'pronunciation.'],
    correctSentence: 'Never have I heard such clear pronunciation.',
    explanation: 'Fronted negative adverbials flip "I have" into "have I".',
  },
  {
    id: 'sb-a2',
    level: 'advanced',
    topic: 'What-Cleft Emphasis',
    hint: 'Open with What matters most...',
    tokens: ['most', 'What', 'is', 'consistent', 'matters', 'daily practice.'],
    correctSentence: 'What matters most is consistent daily practice.',
    explanation: 'A Wh-cleft puts the entire "What matters most" clause directly before "is".',
  },
  {
    id: 'sb-a3',
    level: 'advanced',
    topic: 'Perfect Participle',
    hint: 'Show an earlier completed action before the main clause.',
    tokens: ['Having', 'the', 'she', 'finished', 'lesson,', 'took the quiz.'],
    correctSentence: 'Having finished the lesson, she took the quiz.',
    explanation: '"Having + V3" cleanly connects a finished prior action to the same subject ("she").',
  },
  {
    id: 'sb-a4',
    level: 'advanced',
    topic: 'Mixed Conditional',
    hint: 'Inverted past condition linking to a present result.',
    tokens: ['started', 'Had', 'sooner,', 'I', 'be fluent now.', 'I would'],
    correctSentence: 'Had I started sooner, I would be fluent now.',
    explanation: 'Formal conditional inversion replaces "If I had started" with "Had I started".',
  },
  {
    id: 'sb-a5',
    level: 'advanced',
    topic: 'Mandative Subjunctive',
    hint: 'Formal recommendation using bare infinitive "be".',
    tokens: ['that', 'insisted', 'The editor', 'every', 'verified.', 'fact be'],
    correctSentence: 'The editor insisted that every fact be verified.',
    explanation: 'After "insist that", the formal subjunctive uses bare "be" regardless of subject.',
  },
  {
    id: 'sb-a6',
    level: 'advanced',
    topic: 'Fronted Concession',
    hint: 'Open with Adjective + though + Subject + Verb.',
    tokens: ['though', 'Challenging', 'it seemed,', 'she', 'every unit.', 'mastered'],
    correctSentence: 'Challenging though it seemed, she mastered every unit.',
    explanation: 'Fronted adjective concession ("Challenging though it seemed") delivers crisp C1/C2 emphasis.',
  },
  ...EXTRA_SENTENCE_BUILDER_EXERCISES,
  ...EXPANSION_SENTENCE_BUILDER_EXERCISES,
  ...MASTER_SENTENCE_BUILDER_EXERCISES,
  ...ELITE_SENTENCE_BUILDER_EXERCISES,
  ...SUPREME_SENTENCE_BUILDER_EXERCISES,
  ...ULTRA_SENTENCE_BUILDER_EXERCISES,
  ...APEX_SENTENCE_BUILDER_EXERCISES,
  ...HORIZON_SENTENCE_BUILDER_EXERCISES,
  ...ATLAS_SENTENCE_BUILDER_EXERCISES,
  ...MERIDIAN_BUILDER_A,
  ...MERIDIAN_BUILDER_B,
  ...SOLSTICE_BUILDER_A,
  ...SOLSTICE_BUILDER_B,
];

export const ERROR_SPOT_EXERCISES: ErrorSpotExercise[] = [
  // Beginner (6)
  {
    id: 'es-b1',
    level: 'beginner',
    topic: 'Present Simple Question',
    segments: ['Does', 'your brother', 'plays', 'the acoustic guitar?'],
    errorIndex: 2,
    correction: 'play',
    explanation: 'After auxiliary "Does", the main verb returns to base form ("play", without -s).',
  },
  {
    id: 'es-b2',
    level: 'beginner',
    topic: 'Uncountable Nouns',
    segments: ['My mentor', 'gave me', 'many advices', 'before the interview.'],
    errorIndex: 2,
    correction: 'a lot of advice (or: some advice)',
    explanation: '"Advice" is uncountable in English—it never takes "many" or a plural "-s".',
  },
  {
    id: 'es-b3',
    level: 'beginner',
    topic: 'Articles (Sound Rule)',
    segments: ['It took', 'a hour', 'to cross the', 'busy bridge.'],
    errorIndex: 1,
    correction: 'an hour',
    explanation: '"Hour" starts with a silent "h" and a vowel sound, so it requires "an".',
  },
  {
    id: 'es-b4',
    level: 'beginner',
    topic: 'Past Simple Negative',
    segments: ['I didn’t', 'went to', 'the library', 'yesterday evening.'],
    errorIndex: 1,
    correction: 'go to',
    explanation: 'After "didn’t", always use the base verb ("go"), not V2 ("went").',
  },
  {
    id: 'es-b5',
    level: 'beginner',
    topic: 'Comparatives',
    segments: ['This morning route', 'is more shorter', 'than the', 'coastal highway.'],
    errorIndex: 1,
    correction: 'is shorter',
    explanation: 'Never combine "more" with an "-er" comparative adjective.',
  },
  {
    id: 'es-b6',
    level: 'beginner',
    topic: 'Prepositions of Time',
    segments: ['Our English club', 'meets together', 'in Thursday', 'afternoons.'],
    errorIndex: 2,
    correction: 'on Thursday',
    explanation: 'Specific days of the week always use "on", not "in".',
  },

  // Intermediate (6)
  {
    id: 'es-i1',
    level: 'intermediate',
    topic: 'Present Perfect vs. Past Simple',
    segments: ['We have', 'visited Kyoto', 'last autumn', 'for two weeks.'],
    errorIndex: 0,
    correction: 'We visited (drop "have")',
    explanation: '"Last autumn" is a finished past time expression, which requires Past Simple.',
  },
  {
    id: 'es-i2',
    level: 'intermediate',
    topic: 'First Conditional',
    segments: ['If it will', 'rain tomorrow,', 'we will study', 'at the café.'],
    errorIndex: 0,
    correction: 'If it rains',
    explanation: 'Never use "will" inside a First Conditional if-clause; use Present Simple.',
  },
  {
    id: 'es-i3',
    level: 'intermediate',
    topic: 'Non-Defining Relative Clause',
    segments: ['My bicycle,', 'that I bought', 'in Amsterdam,', 'still rides smoothly.'],
    errorIndex: 1,
    correction: 'which I bought',
    explanation: 'Non-defining clauses between commas never accept "that"; use "which".',
  },
  {
    id: 'es-i4',
    level: 'intermediate',
    topic: 'Say vs. Tell',
    segments: ['She told', 'that the', 'pronunciation quiz', 'was enjoyable.'],
    errorIndex: 0,
    correction: 'She told me (or: She said)',
    explanation: '"Tell" always requires a personal object ("told me / told us").',
  },
  {
    id: 'es-i5',
    level: 'intermediate',
    topic: 'Gerunds After Prepositions',
    segments: ['I am really', 'looking forward', 'to meet', 'your study group.'],
    errorIndex: 2,
    correction: 'to meeting',
    explanation: 'In "look forward to", "to" is a preposition and must be followed by V-ing.',
  },
  {
    id: 'es-i6',
    level: 'intermediate',
    topic: 'Modals of Deduction',
    segments: ['That mustn’t', 'be Elena’s coat—', 'she wore', 'a green jacket today.'],
    errorIndex: 0,
    correction: 'That can’t',
    explanation: 'Logical impossibility uses "can’t", never "mustn’t" (which means prohibited).',
  },

  // Advanced (6)
  {
    id: 'es-a1',
    level: 'advanced',
    topic: 'Concession (Despite)',
    segments: ['Despite', 'he practiced briefly,', 'his rhythm sounded', 'remarkably calm.'],
    errorIndex: 0,
    correction: 'Although (or: Despite practicing briefly,)',
    explanation: '"Despite" takes a noun phrase or gerund, never a finite subject+verb clause directly.',
  },
  {
    id: 'es-a2',
    level: 'advanced',
    topic: 'Negative Inversion',
    segments: ['No sooner', 'had we arrived', 'when the workshop', 'got underway.'],
    errorIndex: 2,
    correction: 'than the workshop',
    explanation: '"No sooner" always pairs with "than" (whereas "Hardly/Scarcely" pairs with "when").',
  },
  {
    id: 'es-a3',
    level: 'advanced',
    topic: 'Separable Phrasal Verbs',
    segments: ['If a phrase', 'looks unfamiliar,', 'simply look up it', 'in the bank.'],
    errorIndex: 2,
    correction: 'simply look it up',
    explanation: 'Pronoun objects ("it", "them") must sit between the verb and particle in separable phrasal verbs.',
  },
  {
    id: 'es-a4',
    level: 'advanced',
    topic: 'Dangling Participle',
    segments: ['Opening the', 'library door,', 'the scent of old paper', 'greeted me warmly.'],
    errorIndex: 2,
    correction: 'I smelled the scent of old paper',
    explanation: 'The opening participle "Opening" must match the subject right after the comma ("I", not "the scent").',
  },
  {
    id: 'es-a5',
    level: 'advanced',
    topic: 'Unreal Past',
    segments: ['It is', 'high time', 'we upgrade', 'our daily study habits.'],
    errorIndex: 2,
    correction: 'we upgraded',
    explanation: '"It is high time + subject" takes the unreal Past Simple ("upgraded").',
  },
  {
    id: 'es-a6',
    level: 'advanced',
    topic: 'Ellipsis & Substitution',
    segments: ['Will the train', 'be delayed tonight?', '— I really', 'hope no.'],
    errorIndex: 3,
    correction: 'hope not.',
    explanation: 'Negative clause substitution after "hope" is always "not", never "no".',
  },
  ...EXTRA_ERROR_SPOT_EXERCISES,
  ...EXPANSION_ERROR_SPOT_EXERCISES,
  ...MASTER_ERROR_SPOT_EXERCISES,
  ...ELITE_ERROR_SPOT_EXERCISES,
  ...SUPREME_ERROR_SPOT_EXERCISES,
  ...ULTRA_ERROR_SPOT_EXERCISES,
  ...APEX_ERROR_SPOT_EXERCISES,
  ...HORIZON_ERROR_SPOT_EXERCISES,
  ...ATLAS_ERROR_SPOT_EXERCISES,
  ...MERIDIAN_ERROR_A,
  ...MERIDIAN_ERROR_B,
  ...SOLSTICE_ERROR_A,
  ...SOLSTICE_ERROR_B,
];

export const CLOZE_PASSAGE_EXERCISES: ClozePassageExercise[] = [
  // Beginner (3)
  {
    id: 'cl-b1',
    level: 'beginner',
    title: 'A Calm Sunday Market',
    topic: 'Daily Life & Quantifiers',
    parts: [
      'Every Sunday morning, Maya ',
      ' to the neighborhood farmers market. She always brings a cloth bag and buys ',
      ' fresh apples and warm sourdough bread. There ',
      ' usually friendly musicians playing acoustic guitar near the fountain, so she stays for ',
      ' hour before heading home.',
    ],
    blanks: [
      { options: ['walk', 'walks', 'walking'], answer: 'walks', explanation: 'Third-person singular routine uses Present Simple + -s ("walks").' },
      { options: ['some', 'any', 'much'], answer: 'some', explanation: 'Positive statements with countable plural nouns ("apples") use "some".' },
      { options: ['is', 'are', 'be'], answer: 'are', explanation: '"Friendly musicians" is plural, requiring "There are".' },
      { options: ['a', 'an', 'the'], answer: 'an', explanation: '"Hour" starts with a silent h (vowel sound), so it takes "an".' },
    ],
  },
  {
    id: 'cl-b2',
    level: 'beginner',
    title: 'Packing for a Coastal Train',
    topic: 'Travel & Future Forms',
    parts: [
      'Liam ',
      ' visit his cousin by the sea next weekend. He already booked his seat ',
      ' Friday evening. Right now, he ',
      ' a light jacket and a paperback novel because the train ride is ',
      ' than driving through city traffic.',
    ],
    blanks: [
      { options: ['is going to', 'going to', 'went'], answer: 'is going to', explanation: 'Prior planned intention uses "am/is/are + going to + V1".' },
      { options: ['in', 'on', 'at'], answer: 'on', explanation: 'Specific days ("Friday evening") always use "on".' },
      { options: ['packs', 'is packing', 'packed'], answer: 'is packing', explanation: '"Right now" signals Present Continuous ("is packing").' },
      { options: ['relaxing', 'more relaxing', 'most relaxing'], answer: 'more relaxing', explanation: 'Multi-syllable comparative before "than" takes "more relaxing".' },
    ],
  },
  {
    id: 'cl-b3',
    level: 'beginner',
    title: 'First Week at the Library',
    topic: 'Past Simple & Modals',
    parts: [
      'Last Tuesday, I ',
      ' a quiet corner desk on the second floor of the public library. I ',
      ' know anyone there yet, yet the librarian was remarkably kind. You ',
      ' pay for a library card in our city—it is completely free—and you ',
      ' borrow up to six books at once.',
    ],
    blanks: [
      { options: ['find', 'found', 'founded'], answer: 'found', explanation: '"Last Tuesday" takes Past Simple; V2 of "find" is "found".' },
      { options: ['wasn’t', 'didn’t', 'don’t'], answer: 'didn’t', explanation: 'Past negative for ordinary verb "know" uses "didn’t".' },
      { options: ['mustn’t', 'don’t have to', 'can’t'], answer: 'don’t have to', explanation: 'Lack of necessity (free entry) uses "don’t have to", not "mustn’t".' },
      { options: ['can', 'can to', 'musts'], answer: 'can', explanation: 'Pure modal "can" expresses permission/ability before a bare verb.' },
    ],
  },

  // Intermediate (3)
  {
    id: 'cl-i1',
    level: 'intermediate',
    title: 'How Shadowing Builds Fluency',
    topic: 'Perfect Tenses & Gerunds',
    parts: [
      'For the past three months, Clara ',
      ' shadowing short English interviews during her morning commute. She avoided ',
      ' every unfamiliar phrase right away; instead, she focused on rhythm first. If she ',
      ' a tricky sentence, she loops it until her cadence matches the speaker. Already, her spoken confidence ',
      ' noticeably.',
    ],
    blanks: [
      { options: ['practices', 'has been practicing', 'practiced'], answer: 'has been practicing', explanation: '"For the past three months" + ongoing activity -> Present Perfect Continuous.' },
      { options: ['to translate', 'translating', 'translate'], answer: 'translating', explanation: '"Avoid" is always followed by a gerund (V-ing).' },
      { options: ['encounters', 'will encounter', 'encountered'], answer: 'encounters', explanation: 'Zero Conditional habit ("If + Present Simple, Present Simple") uses "encounters".' },
      { options: ['has grown', 'grew', 'was growing'], answer: 'has grown', explanation: '"Already" with a present result pairs naturally with Present Perfect ("has grown").' },
    ],
  },
  {
    id: 'cl-i2',
    level: 'intermediate',
    title: 'An Unexpected Storm in Edinburgh',
    topic: 'Narrative Tenses & Modals of Deduction',
    parts: [
      'When we stepped out of the museum, the sky ',
      ' completely dark while we were inside. People ',
      ' quickly down the cobblestone hill with umbrellas tilted against the wind. "It ',
      ' been pouring for at least twenty minutes," David said, pointing at the shiny pavement. We realized we ',
      ' brought our waterproof coats.',
    ],
    blanks: [
      { options: ['has turned', 'had turned', 'was turning'], answer: 'had turned', explanation: 'Past Perfect ("had turned") marks the change that occurred before stepping out.' },
      { options: ['were hurrying', 'hurry', 'had hurried'], answer: 'were hurrying', explanation: 'Background scene in motion uses Past Continuous ("were hurrying").' },
      { options: ['must have', 'can’t have', 'should'], answer: 'must have', explanation: 'Strong logical past deduction from wet streets -> "must have".' },
      { options: ['should have', 'must have', 'would'], answer: 'should have', explanation: 'Past regret over a missed preparation -> "should have + V3".' },
    ],
  },
  {
    id: 'cl-i3',
    level: 'intermediate',
    title: 'Designing Offline-First Tools',
    topic: 'Passive Voice & Relative Clauses',
    parts: [
      'Modern web applications, ',
      ' once depended constantly on fast Wi-Fi, can now run smoothly on flights and trains. Essential assets ',
      ' locally by a service worker on the very first visit. By next year, millions of commuters ',
      ' switched to calmer tools ',
      ' respect privacy and battery life.',
    ],
    blanks: [
      { options: ['that', 'which', 'where'], answer: 'which', explanation: 'Non-defining comma clauses cannot use "that"; use "which".' },
      { options: ['cache', 'are cached', 'have caching'], answer: 'are cached', explanation: 'Present Simple passive ("are cached") describes what happens to assets.' },
      { options: ['will have', 'will be', 'have'], answer: 'will have', explanation: '"By next year" signals completion before a future time -> Future Perfect ("will have switched").' },
      { options: ['who', 'that', 'whose'], answer: 'that', explanation: 'Defining relative clause for things ("tools") uses "that" (or "which").' },
    ],
  },

  // Advanced (3)
  {
    id: 'cl-a1',
    level: 'advanced',
    title: 'The Quiet Craft of Concise Prose',
    topic: 'Inversion, Participles & Concession',
    parts: [
      'Seldom ',
      ' an overly ornate paragraph persuade a skeptical reader. ',
      ' three drafts aloud, the journalist cut nearly a third of her adjectives. ',
      ' the shorter word count, her essay grew markedly sharper—proving that clarity, ',
      ' deceptively simple in appearance, demands disciplined thought.',
    ],
    blanks: [
      { options: ['does', 'is', 'it does'], answer: 'does', explanation: 'Fronted "Seldom" triggers Present Simple inversion ("does ... persuade").' },
      { options: ['Reading', 'Having read', 'Being read'], answer: 'Having read', explanation: 'Perfect participle ("Having read") signals completion prior to cutting adjectives.' },
      { options: ['Although', 'Despite', 'Whereas'], answer: 'Despite', explanation: 'Noun phrase ("the shorter word count") requires "Despite".' },
      { options: ['albeit', 'even though', 'however'], answer: 'albeit', explanation: '"Albeit" introduces a concise non-finite adjectival concession.' },
    ],
  },
  {
    id: 'cl-a2',
    level: 'advanced',
    title: 'Rethinking Adult Language Mastery',
    topic: 'Reporting Passives, Conditionals & Hedging',
    parts: [
      'Adult fluency was once widely thought ',
      ' nearly unattainable without childhood immersion. Yet empirical research ',
      ' that deliberate input and active recall close much of that gap. ',
      ' learners focused less on perfection and more on daily rhythm, far fewer would stall at B1. What matters most ',
      ' sustaining curiosity across seasons.',
    ],
    blanks: [
      { options: ['being', 'to be', 'that it is'], answer: 'to be', explanation: 'Personal reporting passive follows "is/was thought + to V1".' },
      { options: ['suggests', 'proves completely', 'demands'], answer: 'suggests', explanation: 'Scholarly hedging calibrates claims accurately with "suggests".' },
      { options: ['If', 'Unless', 'Should'], answer: 'If', explanation: 'Second Conditional pairs "If + Past Simple (focused)" with "would + V1 (would stall)".' },
      { options: ['it is', 'is', 'are'], answer: 'is', explanation: 'What-clefts place "is" directly after the What-clause without a redundant "it".' },
    ],
  },
  {
    id: 'cl-a3',
    level: 'advanced',
    title: 'Editorial Standards in the Digital Age',
    topic: 'Subjunctive, Ellipsis & Prepositional Verbs',
    parts: [
      'The review board insisted that every citation ',
      ' double-checked before publication. Much of the public’s trust stems ',
      ' consistent accuracy rather than breaking speed. While rival outlets rushed unverified summaries to print, our editors refrained from ',
      '. Indeed, it is ',
      ' unhurried precision that distinguishes enduring journalism.',
    ],
    blanks: [
      { options: ['is', 'be', 'was'], answer: 'be', explanation: 'Mandative subjunctive after "insisted that" requires bare "be".' },
      { options: ['from', 'to', 'by'], answer: 'from', explanation: 'Fixed prepositional verb is "stem from" (originate from).' },
      { options: ['doing it so', 'doing so', 'do so'], answer: 'doing so', explanation: 'After preposition "from", formal verb substitution takes gerund "doing so".' },
      { options: ['precisely', 'what', 'which'], answer: 'precisely', explanation: 'An It-cleft ("It is precisely [focus] that...") sharpens emphasis cleanly.' },
    ],
  },
  ...EXTRA_CLOZE_PASSAGE_EXERCISES,
  ...EXPANSION_CLOZE_PASSAGE_EXERCISES,
  ...MASTER_CLOZE_PASSAGE_EXERCISES,
  ...ELITE_CLOZE_PASSAGE_EXERCISES,
  ...SUPREME_CLOZE_PASSAGE_EXERCISES,
  ...ULTRA_CLOZE_PASSAGE_EXERCISES,
  ...APEX_CLOZE_PASSAGE_EXERCISES,
  ...HORIZON_CLOZE_PASSAGE_EXERCISES,
  ...ATLAS_CLOZE_PASSAGE_EXERCISES,
  ...MERIDIAN_CLOZE_A,
  ...MERIDIAN_CLOZE_B,
  ...SOLSTICE_CLOZE_A,
  ...SOLSTICE_CLOZE_B,
  ...SOLSTICE_CLOZE_C,
  ...SOLSTICE_CLOZE_D,
];

export const DICTATION_EXERCISES: DictationExercise[] = [
  // Beginner (6)
  { id: 'dc-b1', level: 'beginner', topic: 'Daily Routine', sentence: 'I usually drink warm tea before breakfast.', focusNote: 'Listen for the frequency adverb "usually" before "drink".' },
  { id: 'dc-b2', level: 'beginner', topic: 'Travel & Directions', sentence: 'Turn left right after the public library.', focusNote: 'Catch the crisp consonants in "left right after".' },
  { id: 'dc-b3', level: 'beginner', topic: 'Past Simple', sentence: 'She bought three fresh apples at the market.', focusNote: 'Notice irregular past verb "bought" spelling.' },
  { id: 'dc-b4', level: 'beginner', topic: 'Articles', sentence: 'The train takes half an hour to arrive.', focusNote: 'Silent "h" in "hour" pairs with "an".' },
  { id: 'dc-b5', level: 'beginner', topic: 'Modals', sentence: 'Could you speak a little more slowly please?', focusNote: 'Polite request phrasing with "Could you".' },
  { id: 'dc-b6', level: 'beginner', topic: 'Future Intentions', sentence: 'We are going to visit the museum tomorrow.', focusNote: 'Listen for full "are going to" despite smooth connected speech.' },

  // Intermediate (6)
  { id: 'dc-i1', level: 'intermediate', topic: 'Present Perfect', sentence: 'They have lived in Lisbon for nearly six years.', focusNote: 'Present Perfect with duration preposition "for".' },
  { id: 'dc-i2', level: 'intermediate', topic: 'Conditionals', sentence: 'If you practice every morning, your rhythm will improve quickly.', focusNote: 'First Conditional clause boundary and comma.' },
  { id: 'dc-i3', level: 'intermediate', topic: 'Gerunds', sentence: 'I look forward to hearing your thoughtful feedback soon.', focusNote: 'Notice "-ing" after "look forward to".' },
  { id: 'dc-i4', level: 'intermediate', topic: 'Passive Voice', sentence: 'All your progress is saved locally on your device.', focusNote: 'Present passive "is saved" + adverb "locally".' },
  { id: 'dc-i5', level: 'intermediate', topic: 'Past Deduction', sentence: 'The streets are soaked so it must have rained overnight.', focusNote: 'Unstressed "have" after "must" often sounds light—spell it "have", not "of".' },
  { id: 'dc-i6', level: 'intermediate', topic: 'Relative Clauses', sentence: 'That is the quiet bookstore where we met last autumn.', focusNote: 'Spelling check on silent "n" in "autumn".' },

  // Advanced (6)
  { id: 'dc-a1', level: 'advanced', topic: 'Inversion', sentence: 'Never have I encountered such a lucid explanation.', focusNote: 'Inverted auxiliary "have I" + spelling of "encountered" and "lucid".' },
  { id: 'dc-a2', level: 'advanced', topic: 'Concession', sentence: 'Despite feeling exhausted, she completed her daily review.', focusNote: 'Gerund "feeling" after "Despite" + spelling of "exhausted".' },
  { id: 'dc-a3', level: 'advanced', topic: 'Hedging', sentence: 'Empirical studies suggest that spaced retrieval strengthens memory.', focusNote: 'Academic spelling: "empirical", "retrieval", "strengthens".' },
  { id: 'dc-a4', level: 'advanced', topic: 'Subjunctive', sentence: 'The editor insisted that every figure be thoroughly verified.', focusNote: 'Mandative subjunctive "be" + spelling of "thoroughly".' },
  { id: 'dc-a5', level: 'advanced', topic: 'Participles', sentence: 'Having mastered the foundations, he moved swiftly into rhetoric.', focusNote: 'Perfect participle + silent "h" in "rhetoric".' },
  { id: 'dc-a6', level: 'advanced', topic: 'Discourse', sentence: 'Progress felt gradual, albeit unmistakably steady across the season.', focusNote: 'Check spelling of "albeit" and "unmistakably".' },
  ...EXTRA_DICTATION_EXERCISES,
  ...EXPANSION_DICTATION_EXERCISES,
  ...MASTER_DICTATION_EXERCISES,
  ...ELITE_DICTATION_EXERCISES,
  ...SUPREME_DICTATION_EXERCISES,
  ...ULTRA_DICTATION_EXERCISES,
  ...APEX_DICTATION_EXERCISES,
  ...HORIZON_DICTATION_EXERCISES,
  ...ATLAS_DICTATION_EXERCISES,
  ...MERIDIAN_DICTATION_A,
  ...MERIDIAN_DICTATION_B,
  ...SOLSTICE_DICTATION_A,
  ...SOLSTICE_DICTATION_B,
];
