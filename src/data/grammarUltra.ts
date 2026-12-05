import type { GrammarLesson } from '../types';

export const ULTRA_BEGINNER_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-ult-b1',
    order: 201,
    title: 'Quantifiers: Some, Any, Much, Many, A Few & A Little',
    level: 'beginner',
    cefr: 'A1–A2',
    category: 'Nouns & Determiners',
    summary: 'Express exact and approximate amounts smoothly with countable and uncountable nouns in positive sentences, negatives, and polite offers.',
    formula: 'Countable plural: many / a few / several  |  Uncountable: much / a little  |  Both: some / any / a lot of',
    rules: [
      {
        title: 'Some vs. Any (Statements, Negatives & Polite Offers)',
        explanation: 'Use "some" in affirmative sentences and polite offers or requests where you expect "yes". Use "any" in negative statements and open questions.',
        examples: [
          'We bought some fresh peaches and some sourdough bread.',
          'Would you like some herbal tea while we review?',
          'There aren’t any empty chairs left in the front row.',
        ],
      },
      {
        title: 'Much vs. Many vs. A Lot Of',
        explanation: 'Use "many" with plural countable nouns and "much" with uncountable nouns (especially in questions and negatives). "A lot of / lots of" works naturally with both in positive sentences.',
        examples: [
          'How many podcasts do you listen to each week?',
          'She doesn’t drink much coffee after two o’clock.',
          'There is a lot of natural light in the corner library.',
        ],
      },
      {
        title: 'A Few / A Little vs. Few / Little',
        explanation: '"A few" (countable) and "a little" (uncountable) carry a positive feeling ("some, enough"). Dropping "a" ("few", "little") emphasizes scarcity ("hardly any").',
        examples: [
          'I have a few quiet minutes before the train arrives.',
          'Add just a little olive oil to the warm pan.',
          'Few commuters expected snow in late April.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I have much friends in this neighborhood.',
        right: 'I have a lot of / many friends in this neighborhood.',
        note: '"Friends" is countable plural, so use "many" or "a lot of" rather than "much".',
      },
      {
        wrong: 'Could I have any water, please?',
        right: 'Could I have some water, please?',
        note: 'Polite requests and offers always prefer "some" instead of "any".',
      },
    ],
    questions: [
      { id: 'gub1-1', prompt: 'Would you like ___ lemon in your iced tea?', options: ['some', 'any', 'many', 'a few'], answerIndex: 0, explanation: 'Polite offers take "some" even though they are framed as questions.' },
      { id: 'gub1-2', prompt: 'How ___ luggage are you taking on the weekend ferry?', options: ['many', 'much', 'a few', 'several'], answerIndex: 1, explanation: '"Luggage" is uncountable in English, so ask "How much luggage".' },
      { id: 'gub1-3', prompt: 'We still have ___ apples left, enough for a small pie.', options: ['a little', 'much', 'a few', 'any'], answerIndex: 2, explanation: 'Plural countable "apples" with a positive small quantity takes "a few".' },
      { id: 'gub1-4', prompt: 'There isn’t ___ traffic on the coastal road on Sunday mornings.', options: ['many', 'much', 'a few', 'several'], answerIndex: 1, explanation: 'Negative sentence with uncountable "traffic" uses "much".' },
      { id: 'gub1-5', prompt: 'Do you have ___ spare pens I could borrow for the exam?', options: ['much', 'a little', 'any', 'little'], answerIndex: 2, explanation: 'Open questions about availability use "any".' },
      { id: 'gub1-6', prompt: 'Just add ___ honey if the oats taste too plain.', options: ['a few', 'many', 'a little', 'several'], answerIndex: 2, explanation: 'Uncountable "honey" takes "a little" for a small positive amount.' },
      { id: 'gub1-7', prompt: 'She reads ___ short articles in English every morning.', options: ['a lot of', 'much', 'a little', 'any'], answerIndex: 0, explanation: 'In positive sentences, "a lot of" pairs smoothly with plural countable "articles".' },
      { id: 'gub1-8', prompt: 'How ___ irregular verbs did we practice today?', options: ['much', 'many', 'little', 'some'], answerIndex: 1, explanation: 'Plural countable "irregular verbs" requires "How many".' },
    ],
  },
  {
    id: 'gram-ult-b2',
    order: 202,
    title: 'Object, Possessive & Reflexive Pronouns',
    level: 'beginner',
    cefr: 'A1–A2',
    category: 'Pronouns & Reference',
    summary: 'Replace repeated nouns cleanly using me/him/us, mine/yours/theirs, and myself/herself/ourselves without mixing forms.',
    formula: 'Subject (I) -> Object (me) -> Possessive Adj (my + noun) -> Possessive Pronoun (mine) -> Reflexive (myself)',
    rules: [
      {
        title: 'Object Pronouns After Verbs & Prepositions',
        explanation: 'Use object pronouns (me, you, him, her, it, us, them) directly after action verbs and after all prepositions (to, for, with, between, about).',
        examples: [
          'Please send the updated train schedule to her and me.',
          'Our neighbors invited us over for homemade soup.',
          'Keep this tiny surprise strictly between you and me.',
        ],
      },
      {
        title: 'Possessive Adjectives vs. Independent Possessive Pronouns',
        explanation: 'Possessive adjectives (my, your, his, her, its, our, their) always stand BEFORE a noun. Independent possessive pronouns (mine, yours, his, hers, ours, theirs) stand ALONE—never with an apostrophe.',
        examples: [
          'Is this blue notebook yours or mine?',
          'Their garden is smaller than ours, yet it blooms all summer.',
          'The café opened its patio early for spring.',
        ],
      },
      {
        title: 'Reflexive Pronouns (-self / -selves)',
        explanation: 'Use reflexive pronouns when the subject and object are the same person, or with "by + reflexive" to mean "alone / without help".',
        examples: [
          'She taught herself conversational Italian using audio stories.',
          'We fixed the wobbly bookshelf entirely by ourselves.',
          'Enjoy yourself at the neighborhood jazz festival!',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'That blue umbrella is your’s.',
        right: 'That blue umbrella is yours.',
        note: 'Possessive pronouns (yours, hers, ours, theirs, its) NEVER take an apostrophe.',
      },
      {
        wrong: 'He repaired the bicycle by hisself.',
        right: 'He repaired the bicycle by himself.',
        note: 'The standard English reflexive form is "himself" (and "themselves", never "theirselves").',
      },
    ],
    questions: [
      { id: 'gub2-1', prompt: 'My backpack is gray; the dark green one beside the door is ___.', options: ['her', 'hers', 'she', 'herself'], answerIndex: 1, explanation: 'Standing alone without a following noun requires independent possessive pronoun "hers".' },
      { id: 'gub2-2', prompt: 'Could you share the meeting notes with Daniel and ___?', options: ['I', 'me', 'my', 'mine'], answerIndex: 1, explanation: 'After the preposition "with", always use the object pronoun "me".' },
      { id: 'gub2-3', prompt: 'The cat washed ___ calmly in the patch of afternoon sun.', options: ['it', 'its', 'itself', 'himself'], answerIndex: 2, explanation: 'When subject and object refer to the same animal/thing, use reflexive "itself".' },
      { id: 'gub2-4', prompt: 'Did you bake this whole sourdough loaf all by ___?', options: ['you', 'your', 'yours', 'yourself'], answerIndex: 3, explanation: '"By yourself" means alone or without anyone else’s help.' },
      { id: 'gub2-5', prompt: 'The museum updated ___ audio guide for international visitors.', options: ['it’s', 'its', 'itself', 'their'], answerIndex: 1, explanation: '"Its" without an apostrophe is the possessive adjective for singular "the museum".' },
      { id: 'gub2-6', prompt: 'They built the wooden garden bench entirely by ___.', options: ['theirselves', 'them', 'themselves', 'their'], answerIndex: 2, explanation: 'The correct plural reflexive pronoun is "themselves".' },
      { id: 'gub2-7', prompt: 'Our train leaves at eight; what time does ___ depart?', options: ['your', 'yours', 'yourself', 'you'], answerIndex: 1, explanation: '"Yours" replaces "your train" neatly without repeating the noun.' },
      { id: 'gub2-8', prompt: 'Please remind ___ to bring the library cards tomorrow.', options: ['we', 'our', 'us', 'ours'], answerIndex: 2, explanation: 'Directly after the verb "remind", use object pronoun "us".' },
    ],
  },
  {
    id: 'gram-ult-b3',
    order: 203,
    title: 'Imperatives, Suggestions & Friendly Offers',
    level: 'beginner',
    cefr: 'A1–A2',
    category: 'Functional Grammar',
    summary: 'Give clear directions, make collaborative plans with Let’s / Shall we / Why don’t we / How about, and keep requests warm and natural.',
    formula: 'Base Verb (V1) / Don’t + V1  |  Let’s + V1  |  How about + V-ing?  |  Why don’t we + V1?',
    rules: [
      {
        title: 'Direct & Polite Imperatives',
        explanation: 'Imperatives start directly with the base verb (V1) for instructions, recipes, and directions. Negatives start with "Don’t + V1". Adding "please" or "just" softens the tone.',
        examples: [
          'Turn right at the florist and walk two blocks north.',
          'Don’t forget to save a backup of your study progress.',
          'Please take a seat near the sunny window.',
        ],
      },
      {
        title: 'Making Suggestions with Base Verb vs. -ing',
        explanation: '"Let’s + V1", "Shall we + V1?", and "Why don’t we + V1?" all take the bare infinitive. By contrast, "How about + V-ing?" and "What about + V-ing?" take the gerund.',
        examples: [
          'Let’s review ten flashcards before dinner.',
          'Why don’t we try the new Vietnamese café on Friday?',
          'How about taking the scenic ferry across the bay?',
        ],
      },
      {
        title: 'Polite Offers with Shall I / Would You Like',
        explanation: 'Use "Shall I + V1?" or "Can I + V1?" to offer help warmly, and "Would you like + noun / to V1?" to invite or offer something politely.',
        examples: [
          'Shall I carry that heavy grocery bag upstairs for you?',
          'Would you like to join our Sunday conversation walk?',
          'Let’s not rush—we have plenty of time before boarding.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'How about to go to the botanical garden?',
        right: 'How about going to the botanical garden?',
        note: 'Because "about" is a preposition, follow "How about" with V-ing ("going"), not "to go".',
      },
      {
        wrong: 'Let’s to practice shadowing together.',
        right: 'Let’s practice shadowing together.',
        note: '"Let’s" (Let us) is always followed by the bare infinitive without "to".',
      },
    ],
    questions: [
      { id: 'gub3-1', prompt: '___ take a short break and brew some green tea.', options: ['Let’s', 'How about', 'Shall', 'Why not to'], answerIndex: 0, explanation: '"Let’s" takes the bare infinitive "take" in a statement suggestion.' },
      { id: 'gub3-2', prompt: 'How about ___ the morning train so we arrive before lunch?', options: ['take', 'to take', 'taking', 'took'], answerIndex: 2, explanation: 'After preposition "about" in "How about", use the -ing form ("taking").' },
      { id: 'gub3-3', prompt: '___ open the window? It feels a bit warm in here.', options: ['Shall I', 'Let’s I', 'How about I', 'Don’t I'], answerIndex: 0, explanation: '"Shall I + base verb?" is a classic, polite way to offer help.' },
      { id: 'gub3-4', prompt: 'Why don’t we ___ at the corner bookshop at four?', options: ['meeting', 'to meet', 'meet', 'met'], answerIndex: 2, explanation: '"Why don’t we" is followed by the bare infinitive ("meet").' },
      { id: 'gub3-5', prompt: '___ leave your keys on the counter—you might lock yourself out.', options: ['No', 'Not', 'Don’t', 'Doesn’t'], answerIndex: 2, explanation: 'Negative imperatives always begin with "Don’t + base verb".' },
      { id: 'gub3-6', prompt: 'Would you like ___ a look at the revised travel map?', options: ['have', 'to have', 'having', 'had'], answerIndex: 1, explanation: '"Would you like" takes the full infinitive "to + V1".' },
      { id: 'gub3-7', prompt: 'Let’s ___ stay up too late before tomorrow’s early flight.', options: ['don’t', 'no', 'not', 'doesn’t'], answerIndex: 2, explanation: 'The negative form of "Let’s" is "Let’s not + base verb".' },
      { id: 'gub3-8', prompt: 'What about ___ your pronunciation with the audio lab tonight?', options: ['practice', 'to practice', 'practicing', 'practiced'], answerIndex: 2, explanation: '"What about" follows the same preposition rule and takes V-ing ("practicing").' },
    ],
  },
  {
    id: 'gram-ult-b4',
    order: 204,
    title: 'Too, Too Much / Too Many & Enough',
    level: 'beginner',
    cefr: 'A2',
    category: 'Modifiers & Degree',
    summary: 'Distinguish excess ("too") from sufficiency ("enough") and master the exact word order with adjectives, adverbs, and nouns.',
    formula: 'too + adj/adv  |  too much/many + noun  |  adj/adv + enough  |  enough + noun',
    rules: [
      {
        title: 'Too + Adjective / Adverb (More Than Wanted)',
        explanation: '"Too" always carries a negative sense of excess—more than is comfortable, safe, or possible. Pair it with "for someone + to V1" to explain the result.',
        examples: [
          'This tea is too hot to drink right now.',
          'The speaker spoke too quickly for beginners to catch every phrase.',
          'These hiking boots are too narrow for my feet.',
        ],
      },
      {
        title: 'Too Much (Uncountable) vs. Too Many (Countable)',
        explanation: 'Before a noun, never use bare "too". Use "too much + uncountable noun" (noise, sugar, time) and "too many + plural countable noun" (emails, suitcases, tabs).',
        examples: [
          'There is too much noise near the main highway.',
          'Don’t open too many grammar topics on your very first day.',
          'We spent too much time worrying about minor typos.',
        ],
      },
      {
        title: 'The Two Positions of "Enough"',
        explanation: '"Enough" comes AFTER adjectives and adverbs ("warm enough", "clearly enough"), yet BEFORE nouns ("enough time", "enough chairs").',
        examples: [
          'Is the reading lamp bright enough for your desk?',
          'We have enough flour to bake two loaves of bread.',
          'She practiced slowly enough to hear every final consonant.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'This apartment is enough spacious for two people.',
        right: 'This apartment is spacious enough for two people.',
        note: 'Always place "enough" AFTER an adjective or adverb ("spacious enough", never "enough spacious").',
      },
      {
        wrong: 'We have too much chairs in this tiny dining room.',
        right: 'We have too many chairs in this tiny dining room.',
        note: 'Plural countable "chairs" requires "too many", not "too much".',
      },
    ],
    questions: [
      { id: 'gub4-1', prompt: 'The library is quiet ___ to record clear shadowing clips.', options: ['too', 'enough', 'much', 'very'], answerIndex: 1, explanation: '"Enough" follows the adjective "quiet" to express sufficiency ("quiet enough to...").' },
      { id: 'gub4-2', prompt: 'Do we have ___ chairs for everyone attending the workshop?', options: ['enough', 'too', 'much', 'very'], answerIndex: 0, explanation: 'Before a noun ("chairs"), "enough" comes first: "enough chairs".' },
      { id: 'gub4-3', prompt: 'There was ___ sugar in the iced coffee for my taste.', options: ['too', 'too many', 'too much', 'enough much'], answerIndex: 2, explanation: 'Uncountable "sugar" requires "too much".' },
      { id: 'gub4-4', prompt: 'He packed ___ heavy books in his carry-on bag.', options: ['too much', 'too many', 'enough many', 'too'], answerIndex: 1, explanation: 'Plural countable "heavy books" takes "too many".' },
      { id: 'gub4-5', prompt: 'The river water is still ___ cold to swim in April.', options: ['enough', 'too', 'too much', 'many'], answerIndex: 1, explanation: 'Before an adjective ("cold") expressing excess, use "too".' },
      { id: 'gub4-6', prompt: 'She didn’t speak loudly ___ for the back row to hear.', options: ['too', 'much', 'enough', 'many'], answerIndex: 2, explanation: '"Enough" follows the adverb "loudly": "loudly enough".' },
      { id: 'gub4-7', prompt: 'I’m ___ tired to read another chapter tonight; let’s sleep.', options: ['enough', 'too', 'too much', 'many'], answerIndex: 1, explanation: '"Too + adjective + to V1" shows an excess preventing the action.' },
      { id: 'gub4-8', prompt: 'We left early so we would have ___ time at the station.', options: ['time enough', 'enough', 'too many', 'much enough'], answerIndex: 1, explanation: 'Always place "enough" directly before the noun "time".' },
    ],
  },
];

export const ULTRA_INTERMEDIATE_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-ult-i1',
    order: 205,
    title: 'Used To, Be Used To & Get Used To',
    level: 'intermediate',
    cefr: 'B1–B2',
    category: 'Habits & Adaptation',
    summary: 'Separate discontinued past habits ("used to + V1") from current familiarity ("be used to + V-ing") and gradual adjustment ("get used to + V-ing").',
    formula: 'Past habit: used to + V1  |  Familiar now: be used to + noun / V-ing  |  Adapting: get used to + noun / V-ing',
    rules: [
      {
        title: 'Used To + Base Verb (Past Habits & States Now Gone)',
        explanation: 'Use "used to + V1" for regular habits or states that were true in the past but are no longer true today. Negatives and questions drop the "-d": "didn’t use to", "Did you use to...?".',
        examples: [
          'I used to translate every sentence mentally before speaking.',
          'There used to be a tiny bookshop where that glass café stands.',
          'Did you use to walk to school along the canal?',
        ],
      },
      {
        title: 'Be Used To + Noun / Gerund (Already Familiar)',
        explanation: 'Here "used" is an adjective meaning "accustomed", and "to" is a preposition—so it MUST be followed by a noun or V-ing, NEVER a base verb.',
        examples: [
          'She is used to hearing fast British podcasts on her commute.',
          'We aren’t used to such humid evenings in September.',
          'Are you used to driving on the left side of the road yet?',
        ],
      },
      {
        title: 'Get Used To + Noun / Gerund (Process of Adapting)',
        explanation: 'Use "get used to" in any tense to describe the gradual process of becoming comfortable with something new or initially strange.',
        examples: [
          'It took me two weeks to get used to waking up at six.',
          'You will soon get used to speaking aloud during shadowing drills.',
          'He is slowly getting used to the new keyboard layout.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I am used to wake up early on weekdays.',
        right: 'I am used to waking up early on weekdays.',
        note: 'After "be/get used to", "to" is a preposition and always takes a gerund (-ing) or noun.',
      },
      {
        wrong: 'She didn’t used to drink black coffee.',
        right: 'She didn’t use to drink black coffee.',
        note: 'Once "did / didn’t" carries past tense, revert to base "use to".',
      },
    ],
    questions: [
      { id: 'gui1-1', prompt: 'After living in Bergen for two winters, I am finally used to ___ in the rain.', options: ['cycle', 'cycling', 'cycled', 'be cycle'], answerIndex: 1, explanation: '"Be used to" requires a gerund (-ing) because "to" is a preposition.' },
      { id: 'gui1-2', prompt: 'We ___ spend every July swimming at my grandparents’ coastal cottage.', options: ['used to', 'are used to', 'getting used to', 'use to'], answerIndex: 0, explanation: 'A discontinued past habit takes "used to + base verb (spend)".' },
      { id: 'gui1-3', prompt: 'Did your team ___ hold daily stand-ups before switching to async notes?', options: ['used to', 'use to', 'using to', 'be used to'], answerIndex: 1, explanation: 'With auxiliary "Did", use the bare form "use to".' },
      { id: 'gui1-4', prompt: 'Give yourself a week—you will quickly get used to ___ your own voice.', options: ['hear', 'heard', 'hearing', 'be hearing'], answerIndex: 2, explanation: '"Get used to" describes adaptation and takes a gerund ("hearing").' },
      { id: 'gui1-5', prompt: 'She didn’t ___ enjoy reading non-fiction, yet now she finishes a book a month.', options: ['used to', 'use to', 'getting used to', 'be used to'], answerIndex: 1, explanation: 'After "didn’t", drop the "-d": "didn’t use to enjoy".' },
      { id: 'gui1-6', prompt: 'Are the new interns ___ the fast pace of the newsroom yet?', options: ['used to', 'use to', 'using to', 'get used'], answerIndex: 0, explanation: '"Are ... used to + noun phrase" checks whether they are already accustomed.' },
      { id: 'gui1-7', prompt: 'There ___ be three ferry routes across the bay before the bridge opened.', options: ['was used to', 'used to', 'got used to', 'use to'], answerIndex: 1, explanation: 'A past state that no longer exists uses "There used to be".' },
      { id: 'gui1-8', prompt: 'He is slowly getting used to ___ without consulting a dictionary every line.', options: ['read', 'to read', 'reading', 'reads'], answerIndex: 2, explanation: '"Getting used to" is followed by the gerund "reading".' },
    ],
  },
  {
    id: 'gram-ult-i2',
    order: 206,
    title: 'Wish, If Only & Expressing Regrets',
    level: 'intermediate',
    cefr: 'B1–B2',
    category: 'Unreal Mood & Regrets',
    summary: 'Backshift tenses accurately after "wish" and "if only" to express present wishes, past regrets, and mild frustration about others’ habits.',
    formula: 'Present wish: wish + Past Simple  |  Past regret: wish + had + V3  |  Annoyance/change: wish + would + V1',
    rules: [
      {
        title: 'Present Wishes (Wish / If Only + Past Simple / Were)',
        explanation: 'To wish that a current reality were different right now, shift one tense back into the Past Simple (using "were" in formal/standard style for all subjects, or "could" for ability).',
        examples: [
          'I wish I lived closer to the coastal bike trail.',
          'If only I could speak Japanese as comfortably as you do!',
          'She wishes she had more quiet hours in the morning.',
        ],
      },
      {
        title: 'Past Regrets (Wish / If Only + Past Perfect)',
        explanation: 'To express regret about something that already happened or failed to happen in the past, use "had / hadn’t + past participle (V3)".',
        examples: [
          'I wish I had started shadowing audio clips two years earlier.',
          'If only we hadn’t missed the earlier ferry!',
          'He wishes he had double-checked the attachment before hitting send.',
        ],
      },
      {
        title: 'Wishing for Change or Expressing Annoyance (Wish + Would + V1)',
        explanation: 'Use "wish + someone/something + would + V1" when you want another person’s behavior or the weather to change. Do NOT use "I wish I would..." for yourself.',
        examples: [
          'I wish the rain would stop so we could picnic outside.',
          'She wishes her neighbor wouldn’t practice drums at midnight.',
          'If only the bus would arrive on schedule today!',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I wish I would be taller.',
        right: 'I wish I were taller.',
        note: 'Never use "would" for states or with the same subject ("I wish I would..."). Use Past Simple ("were").',
      },
      {
        wrong: 'I wish I didn’t forget my umbrella yesterday.',
        right: 'I wish I hadn’t forgotten my umbrella yesterday.',
        note: 'Regrets about a finished past event require Past Perfect ("hadn’t forgotten"), not Past Simple.',
      },
    ],
    questions: [
      { id: 'gui2-1', prompt: 'I wish I ___ more time to explore the old quarter today.', options: ['have', 'had', 'would have', 'have had'], answerIndex: 1, explanation: 'A present unreal wish shifts one tense back to Past Simple ("had").' },
      { id: 'gui2-2', prompt: 'If only I ___ my jacket before leaving the hotel this morning—I’m freezing!', options: ['grabbed', 'would grab', 'had grabbed', 'have grabbed'], answerIndex: 2, explanation: 'Regret about a past action uses Past Perfect ("had grabbed").' },
      { id: 'gui2-3', prompt: 'I really wish my laptop ___ updating right in the middle of a call.', options: ['stopped', 'would stop', 'had stopped', 'stops'], answerIndex: 1, explanation: 'Wishing for an annoying ongoing behavior to change uses "would + V1".' },
      { id: 'gui2-4', prompt: 'She wishes she ___ play the cello like her grandmother did.', options: ['can', 'could', 'will', 'had'], answerIndex: 1, explanation: 'Present wish about personal ability uses "could + V1".' },
      { id: 'gui2-5', prompt: 'We wish we ___ so hastily without checking the return policy last week.', options: ['didn’t buy', 'wouldn’t buy', 'hadn’t bought', 'haven’t bought'], answerIndex: 2, explanation: 'A past regret ("last week") requires Past Perfect ("hadn’t bought").' },
      { id: 'gui2-6', prompt: 'If only the harbor ferry ___ running on winter Sundays!', options: ['is', 'were', 'has been', 'will be'], answerIndex: 1, explanation: 'Counterfactual present state takes subjunctive/past "were".' },
      { id: 'gui2-7', prompt: 'I wish I ___ better at remembering people’s names right away.', options: ['am', 'would be', 'were', 'have been'], answerIndex: 2, explanation: 'For your own present trait/state, use Past Simple "were", never "would be".' },
      { id: 'gui2-8', prompt: 'He wishes he ___ more politely during yesterday’s tense negotiation.', options: ['responded', 'responds', 'would respond', 'had responded'], answerIndex: 3, explanation: 'Regret about yesterday’s behavior requires Past Perfect ("had responded").' },
    ],
  },
  {
    id: 'gram-ult-i3',
    order: 207,
    title: 'Causative Structures: Have / Get Done & Make / Let / Help',
    level: 'intermediate',
    cefr: 'B2',
    category: 'Verb Patterns',
    summary: 'Describe services arranged for you ("have/get something done") and distinguish how make, let, get, and help control another person’s action.',
    formula: 'have/get + object + V3  |  make/let + person + V1  |  get + person + to V1  |  have + person + V1',
    rules: [
      {
        title: 'Have / Get Something Done (Arranged Services & Mishaps)',
        explanation: 'Use "have + object + V3" (neutral/formal) or "get + object + V3" (more conversational) when someone else performs a service for you—or when an unfortunate event happens to your belongings.',
        examples: [
          'We had our kitchen cabinets repainted last spring.',
          'I need to get my bicycle brakes tuned before Saturday’s ride.',
          'She had her passport renewed well ahead of the trip.',
        ],
      },
      {
        title: 'Have Someone Do vs. Get Someone To Do',
        explanation: 'When naming the person who performs the action, "have + person + bare V1" expresses delegating or arranging, whereas "get + person + to V1" expresses persuading or motivating.',
        examples: [
          'The editor had an illustrator redraw the timeline diagram.',
          'How did you get your brother to practice English every morning?',
          'We’ll have the front desk print your boarding pass.',
        ],
      },
      {
        title: 'Make, Let & Help',
        explanation: '"Make" (force/cause) and "let" (permit) take a bare infinitive (V1) in active sentences. Note: passive "be made" restores "to" ("was made to wait"). "Help" accepts either V1 or "to V1".',
        examples: [
          'That documentary made me rethink how cities manage rainwater.',
          'Our mentor lets us choose our own reading topics each week.',
          'Recording short clips helped her notice—and fix—rising intonation.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I must have repaired my watch before Friday.',
        right: 'I must have my watch repaired before Friday.',
        note: 'Place the object ("my watch") BETWEEN "have" and the past participle ("repaired").',
      },
      {
        wrong: 'The coach made us to repeat the phrase five times.',
        right: 'The coach made us repeat the phrase five times.',
        note: 'Active "make + person" takes the bare infinitive without "to".',
      },
    ],
    questions: [
      { id: 'gui3-1', prompt: 'We are going to have the balcony floor ___ before summer arrives.', options: ['sanding', 'sanded', 'to sand', 'sand'], answerIndex: 1, explanation: 'Causative passive service structure is "have + object + V3 (sanded)".' },
      { id: 'gui3-2', prompt: 'How did you manage to get the entire team ___ to the earlier schedule?', options: ['agree', 'agreed', 'to agree', 'agreeing'], answerIndex: 2, explanation: '"Get + person" requires the full infinitive "to + V1 (to agree)".' },
      { id: 'gui3-3', prompt: 'Her warm storytelling made everyone in the hall ___ out loud.', options: ['laugh', 'to laugh', 'laughing', 'laughed'], answerIndex: 0, explanation: 'Active "make + person" takes the bare infinitive "laugh".' },
      { id: 'gui3-4', prompt: 'The librarian kindly let us ___ the rare atlas for twenty extra minutes.', options: ['to inspect', 'inspecting', 'inspect', 'inspected'], answerIndex: 2, explanation: '"Let + person" always takes the bare infinitive "inspect".' },
      { id: 'gui3-5', prompt: 'I need to get my winter coat ___ at the corner tailor.', options: ['mend', 'to mend', 'mending', 'mended'], answerIndex: 3, explanation: 'Arranged service uses "get + object + V3 (mended)".' },
      { id: 'gui3-6', prompt: 'Because of the storm delay, passengers were made ___ inside the terminal.', options: ['wait', 'to wait', 'waiting', 'waited'], answerIndex: 1, explanation: 'In the PASSIVE voice ("were made"), English restores "to": "were made to wait".' },
      { id: 'gui3-7', prompt: 'Please have the receptionist ___ a copy of the agenda to all guests.', options: ['to email', 'emailing', 'email', 'emailed'], answerIndex: 2, explanation: '"Have + person" takes the bare infinitive ("email").' },
      { id: 'gui3-8', prompt: 'He accidentally had his umbrella ___ on the crowded commuter train.', options: ['steal', 'stole', 'stolen', 'stealing'], answerIndex: 2, explanation: 'Unfortunate experiences also follow "have + object + V3 (stolen)".' },
    ],
  },
  {
    id: 'gram-ult-i4',
    order: 208,
    title: 'Narrative Tenses: Past Simple, Continuous & Perfect',
    level: 'intermediate',
    cefr: 'B1–B2',
    category: 'Tenses & Storytelling',
    summary: 'Weave background atmosphere, main plot events, and earlier flashbacks together seamlessly when telling stories or recounting incidents.',
    formula: 'Background: was/were + V-ing  |  Main events: V2  |  Earlier flashback: had + V3 / had been + V-ing',
    rules: [
      {
        title: 'Setting the Scene vs. Main Action',
        explanation: 'Use Past Continuous ("was/were + V-ing") for ongoing background actions and atmosphere. Use Past Simple (V2) for completed plot actions that move the story forward or interrupt the background.',
        examples: [
          'Soft rain was tapping against the glass when the ferry horn sounded.',
          'While we were reviewing our notes, the café owner brought warm scones.',
          'She opened the envelope, read the first line, and smiled.',
        ],
      },
      {
        title: 'Jumping Backward with Past Perfect',
        explanation: 'Use Past Perfect ("had + V3") when you step out of chronological order to explain something that had ALREADY happened before the main past event.',
        examples: [
          'When we arrived at platform three, the express train had already left.',
          'He recognized the melody because he had heard it in Lisbon.',
          'By the time the storm cleared, we had finished two chapters.',
        ],
      },
      {
        title: 'Duration Leading Up to a Past Moment (Past Perfect Continuous)',
        explanation: 'Use "had been + V-ing" to highlight how long an activity had been continuing right up to a past turning point—or to explain visible evidence in the past.',
        examples: [
          'Her shoes were muddy because she had been hiking all morning.',
          'They had been waiting at the gate for forty minutes before boarding began.',
          'I had been studying French for a year when I moved to Lyon.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'When I reached the bakery, they already sold the last sourdough loaf.',
        right: 'When I reached the bakery, they had already sold the last sourdough loaf.',
        note: 'To show the selling happened BEFORE you arrived, use Past Perfect ("had already sold").',
      },
      {
        wrong: 'While I walked home, I was spotting an old classmate.',
        right: 'While I was walking home, I spotted an old classmate.',
        note: 'Ongoing background = Past Continuous ("was walking"); sudden completed event = Past Simple ("spotted").',
      },
    ],
    questions: [
      { id: 'gui4-1', prompt: 'By the time the concert began, every seat in the balcony ___.', options: ['filled', 'was filling', 'had filled', 'fills'], answerIndex: 2, explanation: '"By the time + Past Simple" points to a result completed earlier: Past Perfect ("had filled").' },
      { id: 'gui4-2', prompt: 'I ___ through the market square when a sudden shower started.', options: ['strolled', 'was strolling', 'had strolled', 'stroll'], answerIndex: 1, explanation: 'Ongoing background activity interrupted by "started" takes Past Continuous ("was strolling").' },
      { id: 'gui4-3', prompt: 'Her eyes were bright red because she ___ onions for twenty minutes.', options: ['chopped', 'was chopping', 'had been chopping', 'chops'], answerIndex: 2, explanation: 'Visible past effect of a continuous prior activity uses Past Perfect Continuous ("had been chopping").' },
      { id: 'gui4-4', prompt: 'He checked his coat pockets and realized he ___ his transit card at home.', options: ['left', 'was leaving', 'had left', 'leaves'], answerIndex: 2, explanation: 'Leaving the card happened earlier than realizing it, so use Past Perfect ("had left").' },
      { id: 'gui4-5', prompt: 'She unlocked the studio, turned on the kettle, and ___ her notebook.', options: ['opened', 'was opening', 'had opened', 'had been opening'], answerIndex: 0, explanation: 'A sequence of completed events in chronological order uses Past Simple throughout.' },
      { id: 'gui4-6', prompt: 'We ___ for over an hour before the harbor mist finally lifted.', options: ['waited', 'were waiting', 'had been waiting', 'wait'], answerIndex: 2, explanation: 'Duration ("for over an hour") continuing up to a past event ("lifted") uses Past Perfect Continuous.' },
      { id: 'gui4-7', prompt: 'While the guide ___ the frescoes, a swallow flew through the archway.', options: ['explained', 'was explaining', 'had explained', 'explains'], answerIndex: 1, explanation: '"While" introduces the ongoing background action in Past Continuous.' },
      { id: 'gui4-8', prompt: 'I instantly recognized the street even though I ___ there only once before.', options: ['went', 'was going', 'had been', 'have been'], answerIndex: 2, explanation: 'Prior experience before a past moment ("recognized") takes Past Perfect ("had been").' },
    ],
  },
];

export const ULTRA_ADVANCED_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-ult-a1',
    order: 209,
    title: 'Fronting, Extraposition & End-Weight in Formal Prose',
    level: 'advanced',
    cefr: 'C1–C2',
    category: 'Information Structure & Style',
    summary: 'Control sentence rhythm and emphasis like a seasoned essayist by fronting complements, shifting heavy clauses to the end, and balancing information flow.',
    formula: 'Fronted Adj/Participle + Verb + Subject  |  It + Verb + Adj + [heavy that-clause / to-infinitive]',
    rules: [
      {
        title: 'Fronting Complements & Participles for Rhetorical Punch',
        explanation: 'Moving a descriptive adjective, comparative, or participle phrase to the front of a clause—often with subject-verb inversion—creates dramatic focus and seamless cohesion with the preceding sentence.',
        examples: [
          'Equally striking was the speed with which local shops adapted.',
          'Hidden beneath three layers of plaster lay a sixteenth-century mural.',
          'Far more consequential than the budget cut was the loss of institutional memory.',
        ],
      },
      {
        title: 'Extraposition & the Principle of End-Weight',
        explanation: 'English prose feels clumsy when a massive subject clause sits before a tiny verb. Extraposition places dummy "It" up front and shifts the heavy "that-clause" or "to-infinitive" smoothly to the end.',
        examples: [
          'It remains unclear whether the coastal ferry will expand winter service.',
          'We find it essential to verify primary sources before quoting statistics.',
          'It struck the committee as remarkable that turnout doubled overnight.',
        ],
      },
      {
        title: 'As / Though Concessive Fronting',
        explanation: 'Front an adjective, adverb, or bare verb directly before "as" or "though" to craft concise, elevated concession clauses.',
        examples: [
          'Compelling though the prototype appeared, battery life fell short.',
          'Hard as they tried, the negotiators could not bridge the final gap.',
          'Try as he might, he could not suppress a wry smile.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'We consider important that every learner hears authentic rhythm.',
        right: 'We consider it important that every learner hears authentic rhythm.',
        note: 'Verbs like "consider / find / make" require anticipatory object "it" before an adjective + that-clause.',
      },
      {
        wrong: 'Although compelling as the theory was, data contradicted it.',
        right: 'Compelling though / as the theory was, data contradicted it.',
        note: 'Do not combine "Although" with fronted "as/though"—choose one concessive structure.',
      },
    ],
    questions: [
      { id: 'gua1-1', prompt: 'Equally noteworthy ___ the quiet resilience of neighborhood libraries.', options: ['were', 'was', 'has', 'being'], answerIndex: 1, explanation: 'After the fronted complement, the inverted verb agrees with the singular post-verbal subject "resilience" -> "was".' },
      { id: 'gua1-2', prompt: 'The editorial team found ___ crucial to preserve the speaker’s exact cadence.', options: ['that', 'this', 'it', 'what'], answerIndex: 2, explanation: 'Object extraposition after "found" requires anticipatory "it" before "crucial to...".' },
      { id: 'gua1-3', prompt: '___ though the initial draft looked, its core thesis proved remarkably durable.', options: ['Rough', 'Although rough', 'How rough', 'Despite rough'], answerIndex: 0, explanation: 'Concessive fronting places the bare adjective directly before "though": "Rough though...".' },
      { id: 'gua1-4', prompt: 'Standing beside the stone archway ___ two weathered bronze lanterns.', options: ['was', 'were', 'had', 'is'], answerIndex: 1, explanation: 'Fronted participle inversion takes plural "were" to match the plural subject "two weathered bronze lanterns".' },
      { id: 'gua1-5', prompt: 'Try ___ she might, the archivist could not decipher the faded postmark.', options: ['like', 'so', 'as', 'that'], answerIndex: 2, explanation: 'The fixed concessive fronting idiom is "Try as + subject + might".' },
      { id: 'gua1-6', prompt: '___ remains to be seen whether the new rail timetable eases peak congestion.', options: ['There', 'What', 'It', 'That'], answerIndex: 2, explanation: 'Extraposing the heavy "whether..." clause requires dummy subject "It".' },
      { id: 'gua1-7', prompt: 'Far less predictable than the hardware cost ___ the long-term maintenance hours.', options: ['was', 'were', 'has been', 'is'], answerIndex: 1, explanation: 'The inverted verb agrees with plural "hours" -> "were".' },
      { id: 'gua1-8', prompt: 'The audit made ___ unmistakably clear that offline storage protected user privacy.', options: ['this', 'it', 'what', 'which'], answerIndex: 1, explanation: '"Make it + adj + that-clause" uses anticipatory object "it".' },
    ],
  },
  {
    id: 'gram-ult-a2',
    order: 210,
    title: 'Mixed Conditionals & Implied Conditions Without "If"',
    level: 'advanced',
    cefr: 'C1–C2',
    category: 'Conditionals & Modality',
    summary: 'Connect past decisions to present outcomes, link ongoing traits to past events, and express crisp conditions without ever writing "if".',
    formula: 'Past -> Present: If + had V3, would + V1  |  General -> Past: If + V2/were, would have V3  |  Without / But for / Otherwise',
    rules: [
      {
        title: 'Past Cause -> Present Result (Type 3 + Type 2)',
        explanation: 'When an unreal past action has a direct effect right now, pair a Past Perfect if-clause ("had + V3") with a Present Conditional result ("would/could + V1").',
        examples: [
          'If she had accepted the Zurich fellowship, she would be living in the Alps now.',
          'Had we invested in solar insulation years ago, our winter bills would be half as high.',
          'If I hadn’t lost my notebook on the ferry, I would still have those sketches.',
        ],
      },
      {
        title: 'Ongoing State -> Past Result (Type 2 + Type 3)',
        explanation: 'When a permanent personal trait or ongoing reality caused a past outcome, pair a Past Simple if-clause ("were / V2") with a Past Conditional result ("would have + V3").',
        examples: [
          'If he weren’t so meticulous, he would have missed that subtle discrepancy.',
          'If we spoke Portuguese fluently, we wouldn’t have needed a guide in Porto.',
          'Were she less patient, the negotiations would have collapsed on Tuesday.',
        ],
      },
      {
        title: 'Implied Conditions: But For, Without, Otherwise & Suppose',
        explanation: 'Sophisticated prose often replaces "if" completely using "But for + noun" (= if it hadn’t been for), "Without + noun", "Otherwise" (= if not), or "Given / Providing".',
        examples: [
          'But for the librarian’s prompt tip, we would never have located the manuscript.',
          'Leave ten minutes earlier; otherwise, you’ll miss the coastal connection.',
          'Without clear headings, dense technical briefs would quickly exhaust readers.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'If I had studied medicine, I would have been a doctor now.',
        right: 'If I had studied medicine, I would be a doctor now.',
        note: 'Because "now" anchors the result in the present, use "would be" instead of "would have been".',
      },
      {
        wrong: 'But for she helped us, the launch would have stalled.',
        right: 'But for her timely help, the launch would have stalled.',
        note: '"But for" is a preposition and MUST be followed by a noun phrase, not a full clause.',
      },
    ],
    questions: [
      { id: 'gua2-1', prompt: 'If we had taken the earlier ferry, we ___ sipping coffee in the harbor right now.', options: ['would have been', 'would be', 'will be', 'were'], answerIndex: 1, explanation: 'Past condition ("had taken") + present ongoing result ("right now") takes "would be + V-ing".' },
      { id: 'gua2-2', prompt: 'If Maya weren’t such a calm mediator, yesterday’s meeting ___ down completely.', options: ['would break', 'broke', 'would have broken', 'had broken'], answerIndex: 2, explanation: 'Permanent trait ("weren’t") + past event ("yesterday’s meeting") takes "would have + V3".' },
      { id: 'gua2-3', prompt: '___ your careful proofreading, two awkward phrasing errors would have gone to print.', options: ['Unless', 'But for', 'Provided', 'Otherwise'], answerIndex: 1, explanation: '"But for + noun phrase" means "If it hadn’t been for...".' },
      { id: 'gua2-4', prompt: 'Back up your audio library regularly; ___, a sudden disk failure could wipe your notes.', options: ['but for', 'unless', 'otherwise', 'had'], answerIndex: 2, explanation: '"Otherwise" introduces the implied negative condition ("if you do not").' },
      { id: 'gua2-5', prompt: 'Had I known how lively the neighborhood is, I ___ living here today.', options: ['would be', 'would have been', 'am', 'had been'], answerIndex: 0, explanation: 'Inverted past condition ("Had I known") leading to "today" takes present conditional "would be".' },
      { id: 'gua2-6', prompt: '___ they not underestimated the winter wind, the bridge design would have held.', options: ['Were', 'Should', 'Had', 'Did'], answerIndex: 2, explanation: 'Inverted third conditional places "Had" first: "Had they not underestimated...".' },
      { id: 'gua2-7', prompt: 'Without her steady coaching, I doubt I ___ the confidence to keynote last spring.', options: ['would have found', 'will find', 'find', 'had found'], answerIndex: 0, explanation: '"Without + noun" implies a past counterfactual paired with "last spring" -> "would have found".' },
      { id: 'gua2-8', prompt: 'If he didn’t fear heights so strongly, he ___ us on the cable car yesterday.', options: ['would join', 'joined', 'would have joined', 'will have joined'], answerIndex: 2, explanation: 'Ongoing state ("didn’t fear") explaining yesterday’s choice takes "would have joined".' },
    ],
  },
  {
    id: 'gram-ult-a3',
    order: 211,
    title: 'Nominalization & Academic Register Discipline',
    level: 'advanced',
    cefr: 'C1',
    category: 'Academic Writing & Cohesion',
    summary: 'Know when turning verbs and adjectives into nouns sharpens academic synthesis—and when unpacking bloated nominalizations restores vivid executive clarity.',
    formula: 'Clause -> Noun Phrase (The city expanded transit -> The expansion of urban transit...)  |  Balance density with active verbs',
    rules: [
      {
        title: 'Nominalization for Thematic Bridging',
        explanation: 'In academic writing, summarizing a previous verb clause as a crisp noun phrase ("this expansion", "such reluctance", "their implementation") lets the next sentence build smoothly onto established ideas.',
        examples: [
          'Commuters adopted night trains rapidly. This rapid adoption prompted three new routes.',
          'The committee’s reluctance to compromise delayed the regional accord.',
          'Careful calibration of daily goals prevents early learner fatigue.',
        ],
      },
      {
        title: 'Avoiding "Zombie Nouns" & Empty Verbs',
        explanation: 'Over-nominalizing ("conduct an evaluation of", "perform a reduction in") drains prose of energy. Replace weak verb + heavy noun pairs with strong, direct verbs whenever clarity suffers.',
        examples: [
          'Bloated: We conducted an assessment of the draft. -> Crisp: We assessed the draft.',
          'Bloated: They made a recommendation for the removal of fees. -> Crisp: They recommended removing fees.',
          'Use nominalization selectively to link paragraphs, not to inflate simple actions.',
        ],
      },
      {
        title: 'Prepositional Precision After Abstract Nouns',
        explanation: 'Nominalized nouns carry strict dependent prepositions: "an increase IN", "a reliance ON", "compliance WITH", "exposure TO", "a departure FROM".',
        examples: [
          'Long-term exposure to natural spoken cadence accelerates listening fluency.',
          'Strict compliance with privacy principles earned lasting reader trust.',
          'The redesign marked a refreshing departure from cluttered dashboards.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Their reliance of outdated spreadsheets slowed the forecast.',
        right: 'Their reliance on outdated spreadsheets slowed the forecast.',
        note: 'Like its verb "rely on", the nominalization "reliance" strictly takes "on".',
      },
      {
        wrong: 'We must undertake an implementation of a simplification of the form.',
        right: 'We must simplify the form.',
        note: 'Chaining three nominalizations ("undertake an implementation of a simplification") obscures the message.',
      },
    ],
    questions: [
      { id: 'gua3-1', prompt: 'The coastal towns’ growing reliance ___ solar microgrids lowered summer outages.', options: ['of', 'on', 'with', 'to'], answerIndex: 1, explanation: 'The abstract noun "reliance" pairs strictly with the preposition "on".' },
      { id: 'gua3-2', prompt: 'Which revision best eliminates wordy over-nominalization?', options: ['Perform a verification of all citations.', 'Carry out the act of verifying citations.', 'Verify all citations.', 'Make a citation verification attempt.'], answerIndex: 2, explanation: 'Replacing "perform a verification of" with the direct active verb "Verify" restores crisp prose.' },
      { id: 'gua3-3', prompt: 'Early exposure ___ varied English accents builds resilient listening comprehension.', options: ['with', 'for', 'to', 'on'], answerIndex: 2, explanation: '"Exposure" takes the dependent preposition "to".' },
      { id: 'gua3-4', prompt: 'Full compliance ___ accessibility standards benefits every reader, not just a subset.', options: ['with', 'to', 'for', 'on'], answerIndex: 0, explanation: 'Standard academic collocation is "compliance with".' },
      { id: 'gua3-5', prompt: 'The studio’s calm color palette represents a welcome departure ___ neon glare.', options: ['of', 'from', 'with', 'to'], answerIndex: 1, explanation: '"Departure from" expresses moving away from an earlier norm.' },
      { id: 'gua3-6', prompt: 'Residents protested the bridge toll. ___ prompted the council to hold a hearing.', options: ['Because they protested', 'Their protest', 'Protesting loudly', 'That they'], answerIndex: 1, explanation: 'Nominalizing the prior clause as "Their protest" creates a smooth, authoritative subject bridge.' },
      { id: 'gua3-7', prompt: 'There has been a measurable decline ___ single-use packaging since the ordinance passed.', options: ['of', 'in', 'with', 'to'], answerIndex: 1, explanation: 'Use "decline in" before the area or metric that decreased.' },
      { id: 'gua3-8', prompt: 'Which phrasing uses nominalization cleanly without empty padding?', options: ['We reached an agreement to extend the deadline.', 'We made a decision to do an extension of the deadline.', 'We agreed to extend the deadline.', 'Both A and C are clean depending on register.'], answerIndex: 3, explanation: 'Both "agreed to extend" (direct) and "reached an agreement to extend" (formal) are idiomatic, whereas B stacks bloated nouns.' },
    ],
  },
  {
    id: 'gram-ult-a4',
    order: 212,
    title: 'Advanced Modals: Characteristic Will/Would, Shall, Dare & Need',
    level: 'advanced',
    cefr: 'C1–C2',
    category: 'Modals & Nuance',
    summary: 'Unlock subtle C1–C2 modal shades: predictable habits with will/would, legal shall, semi-modal needn’t have vs. didn’t need to, and idiomatic dare.',
    formula: 'Habit: will / would + V1  |  Unnecessary past: needn’t have V3 vs. didn’t need to V1  |  Formal obligation: shall',
    rules: [
      {
        title: 'Characteristic Habits & Refusal (Will / Would)',
        explanation: 'Beyond future tense, "will" describes typical present behavior or stubborn resistance ("The jar won’t open"), while "would" describes nostalgic past routines (action verbs only, never states like "live" or "own").',
        examples: [
          'On quiet Sundays, my grandfather would read the paper from cover to cover.',
          'Old wooden doors will swell slightly after a week of coastal rain.',
          'I tried restarting the printer twice, yet it simply wouldn’t connect.',
        ],
      },
      {
        title: 'Needn’t Have Done vs. Didn’t Need To Do',
        explanation: '"Needn’t have + V3" means you DID the action, and later realized it was unnecessary. "Didn’t need to + V1" simply states it was unnecessary (so you usually didn’t bother doing it).',
        examples: [
          'You needn’t have brought an umbrella—the café lends them to guests!',
          'Because the tickets were digital, we didn’t need to queue at the counter.',
          'She needn’t have worried; her pronunciation was crystal clear.',
        ],
      },
      {
        title: 'Formal "Shall" & Semi-Modal "Dare"',
        explanation: 'In contracts and statutes, third-person "shall" conveys binding legal duty. "Dare" acts as a modal mostly in negatives and questions ("How dare...", "I daren’t say") or idiomatic "I dare say" (= I suppose).',
        examples: [
          'All user notes shall remain stored locally unless explicitly exported.',
          'I dare say consistent daily shadowing beats any cramming shortcut.',
          'He didn’t dare interrupt while the quartet was tuning.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'When I was young, we would live near the harbor.',
        right: 'When I was young, we used to live near the harbor.',
        note: 'Past-habit "would" works ONLY with repeated actions ("would walk"), never with stative verbs ("live", "be", "have").',
      },
      {
        wrong: 'We needn’t to bring printed copies.',
        right: 'We needn’t bring printed copies. / We don’t need to bring printed copies.',
        note: 'Modal "needn’t" takes a bare infinitive without "to", whereas regular "don’t need" takes "to".',
      },
    ],
    questions: [
      { id: 'gua4-1', prompt: 'You ___ all those extra snacks—the host had already prepared a huge dinner!', options: ['didn’t need to buy', 'needn’t have bought', 'needn’t buy', 'mustn’t buy'], answerIndex: 1, explanation: 'You actually bought them, and it turned out to be unnecessary -> "needn’t have bought".' },
      { id: 'gua4-2', prompt: 'Every autumn, our family ___ apples from the hillside orchard before dusk.', options: ['would pick', 'would own', 'used to picking', 'will picked'], answerIndex: 0, explanation: 'Repeated past action verb ("pick") pairs warmly with nostalgic "would pick".' },
      { id: 'gua4-3', prompt: 'The rusted brass latch simply ___ budge no matter how firmly we turned the key.', options: ['shouldn’t', 'wouldn’t', 'mustn’t', 'needn’t'], answerIndex: 1, explanation: 'Past stubborn refusal of an object or person is idiomatically expressed with "wouldn’t".' },
      { id: 'gua4-4', prompt: 'Because the ferry was free on the holiday, commuters ___ buy a return pass.', options: ['needn’t have', 'didn’t need to', 'needn’t to', 'mustn’t have'], answerIndex: 1, explanation: 'Knowing in advance that it was unnecessary (so they didn’t buy one) uses "didn’t need to".' },
      { id: 'gua4-5', prompt: 'Under clause four, the contractor ___ deliver the final blueprint by October 15.', options: ['shall', 'dare', 'would', 'might'], answerIndex: 0, explanation: 'Legal and contractual obligations use third-person "shall".' },
      { id: 'gua4-6', prompt: 'I ___ say the redesigned reading mode feels far easier on the eyes.', options: ['shall', 'dare', 'need', 'would'], answerIndex: 1, explanation: '"I dare say" is a classic C1–C2 hedging idiom meaning "I suppose / I expect".' },
      { id: 'gua4-7', prompt: 'Which sentence uses past-habit "would" INCORRECTLY?', options: ['She would brew mint tea every afternoon.', 'They would walk along the pier at sunset.', 'He would have a bright red bicycle as a boy.', 'We would trade paperbacks on Fridays.'], answerIndex: 2, explanation: 'Stative possession ("have a bicycle") cannot use past-habit "would"—it requires "used to have".' },
      { id: 'gua4-8', prompt: 'You ___ worry about losing progress; everything saves offline automatically.', options: ['needn’t', 'needn’t to', 'don’t need', 'mustn’t to'], answerIndex: 0, explanation: 'Modal "needn’t" takes the bare infinitive "worry" cleanly without "to".' },
    ],
  },
];
