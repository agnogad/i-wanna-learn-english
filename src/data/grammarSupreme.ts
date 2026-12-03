import type { GrammarLesson } from '../types';

export const SUPREME_BEGINNER_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-sup-b1',
    order: 90,
    title: 'There Is / There Are & Dummy Subject "It"',
    level: 'beginner',
    cefr: 'A1–A2',
    category: 'Clause Structure',
    summary: 'Introduce people, places, and facts naturally with "there is/are", and describe time, weather, distance, and opinions with dummy "it".',
    formula: 'There is + singular / uncountable  |  There are + plural  |  It is + weather / time / distance / adj + to V1',
    rules: [
      {
        title: 'There Is vs. There Are (Existence & Location)',
        explanation: 'Use "there is" (there’s) before singular countable nouns and all uncountable nouns (water, information, traffic). Use "there are" before plural countable nouns. In lists, the verb matches the first item.',
        examples: [
          'There is a quiet bakery just across the street.',
          'There is plenty of fresh coffee in the pot.',
          'There are three wooden benches under the oak tree.',
        ],
      },
      {
        title: 'There Was / There Were & Questions',
        explanation: 'In the past, use "there was" (singular/uncountable) and "there were" (plural). Invert to form questions: "Is there...?", "Are there...?", "Was there...?".',
        examples: [
          'There was heavy rain along the coast last night.',
          'Were there many cyclists on the river trail this morning?',
          'There hasn’t been any delay on platform two today.',
        ],
      },
      {
        title: 'Dummy Subject "It" (Weather, Time, Distance & Opinions)',
        explanation: 'English sentences require a grammatical subject even when no person acts. Use "It" for clock time, dates, weather, distance, and "It is + adjective + to + verb" structures.',
        examples: [
          'It is nearly quarter past eight—we should leave now.',
          'It takes twenty minutes to walk from the station to the harbor.',
          'It is helpful to read new phrases aloud twice.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Have many parks in my neighborhood.',
        right: 'There are many parks in my neighborhood.',
        note: 'Never start a sentence with bare "Have" to say something exists; use "There is / There are".',
      },
      {
        wrong: 'There is very windy outside today.',
        right: 'It is very windy outside today.',
        note: 'Weather adjectives ("windy", "cold", "sunny") take dummy subject "It", not "There".',
      },
    ],
    questions: [
      { id: 'gsb1-1', prompt: '___ a small bookshop next to the central post office.', options: ['There is', 'There are', 'It has', 'Have'], answerIndex: 0, explanation: 'Singular countable noun "a small bookshop" takes "There is".' },
      { id: 'gsb1-2', prompt: '___ two direct ferries to the island every morning.', options: ['There is', 'There are', 'It is', 'It are'], answerIndex: 1, explanation: 'Plural noun "two direct ferries" requires "There are".' },
      { id: 'gsb1-3', prompt: '___ really foggy near the harbor this morning.', options: ['There is', 'There are', 'It is', 'It has'], answerIndex: 2, explanation: 'Weather adjectives like "foggy" require dummy subject "It is".' },
      { id: 'gsb1-4', prompt: 'Is there ___ fresh milk left in the fridge?', options: ['many', 'a few', 'any', 'several'], answerIndex: 2, explanation: 'Uncountable "milk" in a question pairs with "any".' },
      { id: 'gsb1-5', prompt: '___ about four kilometers from our hotel to the museum.', options: ['There is', 'There are', 'It is', 'They are'], answerIndex: 2, explanation: 'Distances always use dummy subject "It is".' },
      { id: 'gsb1-6', prompt: '___ a lot of useful information in that travel guide.', options: ['There is', 'There are', 'It have', 'There were'], answerIndex: 0, explanation: '"Information" is uncountable in English, so it takes singular "There is".' },
      { id: 'gsb1-7', prompt: '___ any empty seats on the bus yesterday afternoon?', options: ['Was there', 'Were there', 'Did there', 'Are there'], answerIndex: 1, explanation: 'Past plural question for "empty seats" is "Were there".' },
      { id: 'gsb1-8', prompt: '___ easy to remember words when you use them in real sentences.', options: ['There is', 'It is', 'That are', 'Is'], answerIndex: 1, explanation: 'Use "It is + adjective + to + verb" to express general evaluations.' },
      { id: 'gsb1-9', prompt: 'Look at the schedule—___ ten minutes until the train departs.', options: ['there are', 'it has', 'there is', 'they are'], answerIndex: 0, explanation: 'Existence of plural "ten minutes" before departure uses "there are".' },
      { id: 'gsb1-10', prompt: '___ a notebook and two pens on your desk.', options: ['There is', 'There are', 'It is', 'There have'], answerIndex: 0, explanation: 'In a list after "there", the verb agrees with the first noun ("a notebook" -> "There is").' },
    ],
  },
  {
    id: 'gram-sup-b2',
    order: 91,
    title: 'Prepositions of Movement & Direction',
    level: 'beginner',
    cefr: 'A2',
    category: 'Prepositions',
    summary: 'Describe paths, routes, and physical motion accurately using into, out of, onto, off, across, through, along, past, and toward.',
    formula: 'Movement Verb + into / out of / across / through / along / over / past / toward + Place',
    rules: [
      {
        title: 'Into / Out Of vs. Onto / Off (Entering, Exiting & Surfaces)',
        explanation: 'Use "into" and "out of" for enclosed spaces (rooms, buildings, boxes, cars). Use "onto" and "off" for flat surfaces and public transport platforms (tables, roofs, buses, trains).',
        examples: [
          'She walked into the warm bakery and shook out her umbrella.',
          'The cat jumped lightly onto the sunny windowsill.',
          'We stepped off the tram right in front of the botanical garden.',
        ],
      },
      {
        title: 'Across vs. Through (Flat Open Surfaces vs. Enclosed Spaces)',
        explanation: 'Use "across" to move from one side of a flat open surface to the other (a street, bridge, square, river). Use "through" to move inside and out the other side of a three-dimensional space (a tunnel, forest, park, crowd).',
        examples: [
          'Walk carefully across the crosswalk when the light turns green.',
          'The coastal express train sped through three mountain tunnels.',
          'We strolled through the quiet pine forest before dusk.',
        ],
      },
      {
        title: 'Along, Past, Around & Toward (Directions & Landmarks)',
        explanation: 'Use "along" to follow the length of a line (river, beach, hallway). Use "past" to go beyond a landmark. Use "toward(s)" for direction without necessarily reaching the endpoint.',
        examples: [
          'Cyclists ride along the canal path every Saturday morning.',
          'Walk past the old clock tower and turn left at the bookstore.',
          'Dark clouds drifted slowly toward the harbor.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'The train went across the dark tunnel.',
        right: 'The train went through the dark tunnel.',
        note: 'A tunnel is a three-dimensional enclosed space, so movement inside it takes "through", not "across".',
      },
      {
        wrong: 'She entered into the conference room quietly.',
        right: 'She entered the conference room quietly. (OR: She walked into the room.)',
        note: 'The verb "enter" already includes the idea of going inside—do not add "into" after "enter" for physical rooms.',
      },
    ],
    questions: [
      { id: 'gsb2-1', prompt: 'We walked ___ the narrow stone bridge to reach the old town.', options: ['through', 'across', 'into', 'between'], answerIndex: 1, explanation: 'Moving from one side of a bridge to the other uses "across".' },
      { id: 'gsb2-2', prompt: 'The morning train passes ___ a long tunnel under the hills.', options: ['across', 'onto', 'through', 'off'], answerIndex: 2, explanation: 'Enclosed 3D spaces like tunnels require "through".' },
      { id: 'gsb2-3', prompt: 'Every evening, they jog ___ the riverfront path for half an hour.', options: ['along', 'into', 'out of', 'between'], answerIndex: 0, explanation: 'Following the length of a path or river takes "along".' },
      { id: 'gsb2-4', prompt: 'Please lift the heavy box ___ the wooden table carefully.', options: ['into', 'onto', 'through', 'past'], answerIndex: 1, explanation: 'Moving something to rest on a flat surface uses "onto".' },
      { id: 'gsb2-5', prompt: 'Go ___ the bakery and take the second street on your right.', options: ['into', 'past', 'onto', 'off'], answerIndex: 1, explanation: 'Moving beyond a landmark without stopping inside uses "past".' },
      { id: 'gsb2-6', prompt: 'He stepped ___ the taxi and hurried out of the sudden rain.', options: ['onto', 'into', 'across', 'along'], answerIndex: 1, explanation: 'Getting inside an enclosed car or taxi takes "into".' },
      { id: 'gsb2-7', prompt: 'Remember to get ___ the bus at the third stop after the hospital.', options: ['out', 'off', 'through', 'across'], answerIndex: 1, explanation: 'Exiting large public transport (bus, train, ferry) uses "get off".' },
      { id: 'gsb2-8', prompt: 'The hikers headed ___ the mountain cabin before sunset.', options: ['toward', 'through', 'off', 'onto'], answerIndex: 0, explanation: 'Moving in the general direction of a destination uses "toward".' },
      { id: 'gsb2-9', prompt: 'She carefully poured hot water ___ the ceramic teapot.', options: ['across', 'past', 'into', 'along'], answerIndex: 2, explanation: 'Directing liquid inside a container requires "into".' },
      { id: 'gsb2-10', prompt: 'A gentle path winds ___ the quiet orchard and ends at the lake.', options: ['through', 'onto', 'off', 'at'], answerIndex: 0, explanation: 'Moving amid trees inside an orchard takes "through".' },
    ],
  },
];

export const SUPREME_INTERMEDIATE_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-sup-i1',
    order: 92,
    title: 'Causative Structures (Have / Get Something Done)',
    level: 'intermediate',
    cefr: 'B1–B2',
    category: 'Voice & Agency',
    summary: 'Express services arranged for someone else to perform, as well as persuading or instructing another person to complete an action.',
    formula: 'have / get + object + V3 (past participle)  |  have + person + V1  |  get + person + to V1',
    rules: [
      {
        title: 'Have / Get + Object + Past Participle (Arranged Services)',
        explanation: 'Use "have + object + V3" (or more informal "get + object + V3") when you arrange for a professional or another person to do something for you instead of doing it yourself.',
        examples: [
          'We had the kitchen cabinets repainted last spring.',
          'She is getting her winter coat tailored before the trip.',
          'I need to have my laptop battery replaced this week.',
        ],
      },
      {
        title: 'Have Someone Do vs. Get Someone To Do',
        explanation: 'When you name the person doing the work, "have" takes the bare infinitive (V1), whereas "get" requires the full infinitive (to + V1) and often implies slight persuasion.',
        examples: [
          'The editor had an illustrator redraw the opening map.',
          'We finally got the landlord to repair the hallway lamp.',
          'Could you have your assistant send the updated agenda?',
        ],
      },
      {
        title: 'Unfortunate Experiences with "Have + Object + V3"',
        explanation: '"Have + object + V3" can also describe an unwanted event that happened to someone without their arrangement (e.g., theft or cancellation).',
        examples: [
          'He had his bicycle stolen outside the train station.',
          'They had their evening flight canceled due to dense fog.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I cut my hair at the salon yesterday. (when the stylist cut it)',
        right: 'I had my hair cut at the salon yesterday.',
        note: '"I cut my hair" means you used the scissors yourself; use "had my hair cut" when a stylist did it.',
      },
      {
        wrong: 'She got her brother fix the leaking tap.',
        right: 'She got her brother to fix the leaking tap.',
        note: 'Active "get + person" always requires "to + base verb", whereas "have + person" omits "to".',
      },
    ],
    questions: [
      { id: 'gsi1-1', prompt: 'We are going to ___ the balcony door repaired next Monday.', options: ['have', 'make', 'let', 'do'], answerIndex: 0, explanation: 'Arranged professional service uses "have + object + V3" ("have the balcony door repaired").' },
      { id: 'gsi1-2', prompt: 'She finally got the technician ___ the router before noon.', options: ['reset', 'to reset', 'resetting', 'resetted'], answerIndex: 1, explanation: '"Get + person" takes the full infinitive "to reset".' },
      { id: 'gsi1-3', prompt: 'The director had the designer ___ three quieter color themes.', options: ['to prepare', 'preparing', 'prepare', 'prepared'], answerIndex: 2, explanation: '"Have + person" takes the bare infinitive "prepare" (without "to").' },
      { id: 'gsi1-4', prompt: 'How often do you have your eyes ___ by an optometrist?', options: ['check', 'checking', 'checked', 'to check'], answerIndex: 2, explanation: 'Passive causative "have + object" always takes the past participle ("checked").' },
      { id: 'gsi1-5', prompt: 'Unfortunately, Liam ___ his passport stolen during a busy layover.', options: ['had', 'made', 'let', 'did'], answerIndex: 0, explanation: 'Unwanted experiences use "have + object + past participle".' },
      { id: 'gsi1-6', prompt: 'Before winter arrives, we should get the heating pipes ___.', options: ['inspect', 'inspecting', 'to inspect', 'inspected'], answerIndex: 3, explanation: '"Get + object + V3" ("get the heating pipes inspected") describes an arranged service.' },
      { id: 'gsi1-7', prompt: 'I’ll have the front desk ___ a quiet taxi for six-thirty.', options: ['call', 'to call', 'called', 'calling'], answerIndex: 0, explanation: '"Have + person/agent" uses the bare infinitive ("call").' },
      { id: 'gsi1-8', prompt: 'Did you paint the bookshelf yourself, or did you ___?', options: ['have painted it', 'have it painted', 'had it paint', 'get it painting'], answerIndex: 1, explanation: 'Notice the word order: "have" + object ("it") + V3 ("painted").' },
      { id: 'gsi1-9', prompt: 'How did you get everyone ___ so quickly on the schedule?', options: ['agree', 'agreed', 'to agree', 'agreeing'], answerIndex: 2, explanation: 'Persuading people uses "get + person + to V1" ("to agree").' },
      { id: 'gsi1-10', prompt: 'They had their wedding photos ___ in a small linen album.', options: ['print', 'printing', 'to print', 'printed'], answerIndex: 3, explanation: 'The photos receive the action, so use past participle "printed".' },
    ],
  },
  {
    id: 'gram-sup-i2',
    order: 93,
    title: 'Participial Adjectives (-ed vs. -ing) & Gradable vs. Extreme Adjectives',
    level: 'intermediate',
    cefr: 'B1–B2',
    category: 'Modifiers & Precision',
    summary: 'Distinguish causes (-ing) from feelings (-ed) cleanly, and pair gradable vs. extreme adjectives with the exact right intensifier.',
    formula: '-ing = causes the feeling  |  -ed = experiences the feeling  |  very + gradable  |  absolutely / completely + extreme',
    rules: [
      {
        title: '-ing Adjectives vs. -ed Adjectives',
        explanation: 'Adjectives ending in -ing describe the quality of a thing, event, or person that causes a reaction (an exhausting hike, a fascinating lecture). Adjectives ending in -ed describe how a person feels inside (exhausted, fascinated).',
        examples: [
          'The long documentary was genuinely fascinating, so we stayed completely absorbed.',
          'After three hours of confusing directions, the travelers felt frustrated.',
          'Saying "I am boring" means you make other people bored—say "I am bored" for your feeling!',
        ],
      },
      {
        title: 'Gradable Adjectives + Very / Quite / Extremely',
        explanation: 'Gradable adjectives express qualities that exist on a scale (cold, tired, big, interesting, good). They pair naturally with "very", "fairly", "rather", "slightly", and "extremely".',
        examples: [
          'The morning harbor breeze was extremely cold.',
          'Her explanation was very clear and slightly humorous.',
        ],
      },
      {
        title: 'Extreme (Non-Gradable) Adjectives + Absolutely / Utterly / Totally',
        explanation: 'Extreme adjectives already contain the meaning of "very" (freezing = very cold, exhausted = very tired, enormous = very big, brilliant = very good). Avoid "very"; pair them with "absolutely", "completely", "utterly", or "truly". "Really" works with both!',
        examples: [
          'The studio was absolutely freezing before the radiators warmed up.',
          'After climbing six flights of stairs, we were completely exhausted.',
          'Her closing melody was truly unforgettable.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I was very boring during the two-hour flight delay.',
        right: 'I was really bored during the two-hour flight delay.',
        note: 'Use "-ed" ("bored") for your own feeling; use "-ing" ("boring") for the delay that caused it.',
      },
      {
        wrong: 'That mountain soup tasted very delicious.',
        right: 'That mountain soup tasted absolutely delicious. (OR: really delicious)',
        note: '"Delicious" is an extreme adjective; pair it with "absolutely" or "really", not "very".',
      },
    ],
    questions: [
      { id: 'gsi2-1', prompt: 'The museum’s new acoustics exhibit was surprisingly ___.', options: ['fascinated', 'fascinating', 'fascinate', 'fascination'], answerIndex: 1, explanation: 'The exhibit causes the interest, so use the -ing adjective "fascinating".' },
      { id: 'gsi2-2', prompt: 'By the time we finished packing at midnight, everyone was absolutely ___.', options: ['tired', 'tiring', 'exhausted', 'exhausting'], answerIndex: 2, explanation: '"Absolutely" pairs with extreme adjectives ("exhausted"), and "-ed" describes how people feel.' },
      { id: 'gsi2-3', prompt: 'The instructions were so ___ that even experienced builders paused.', options: ['confused', 'confusing', 'confuse', 'confusion'], answerIndex: 1, explanation: 'The instructions cause confusion -> "confusing".' },
      { id: 'gsi2-4', prompt: 'You cannot pair "very" naturally with which adjective?', options: ['cold', 'tired', 'freezing', 'busy'], answerIndex: 2, explanation: '"Freezing" is already an extreme adjective ("very cold"), so use "absolutely freezing".' },
      { id: 'gsi2-5', prompt: 'She felt deeply ___ when her former mentor praised the draft.', options: ['encouraging', 'encouraged', 'encourage', 'encouragement'], answerIndex: 1, explanation: 'She experienced the feeling -> "-ed" adjective "encouraged".' },
      { id: 'gsi2-6', prompt: 'The bakery’s warm sourdough was ___ delicious.', options: ['very', 'slightly', 'absolutely', 'a bit'], answerIndex: 2, explanation: 'Extreme adjective "delicious" collocates naturally with "absolutely".' },
      { id: 'gsi2-7', prompt: 'Which intensifier works smoothly with BOTH gradable ("cold") and extreme ("freezing") adjectives?', options: ['very', 'absolutely', 'really', 'slightly'], answerIndex: 2, explanation: '"Really" is versatile and natural with both gradable and extreme adjectives.' },
      { id: 'gsi2-8', prompt: 'He looked genuinely ___ by how quickly his listening score climbed.', options: ['astonishing', 'astonished', 'astonish', 'astonishment'], answerIndex: 1, explanation: 'Describing a person’s reaction requires the -ed form "astonished".' },
      { id: 'gsi2-9', prompt: 'Walking uphill in heavy wet boots turned out to be an ___ afternoon.', options: ['exhausted', 'exhausting', 'exhaust', 'exhaustively'], answerIndex: 1, explanation: 'The afternoon caused fatigue -> "exhausting".' },
      { id: 'gsi2-10', prompt: 'The coastal view from the lighthouse was ___ breathtaking.', options: ['very', 'utterly', 'slightly', 'fairly'], answerIndex: 1, explanation: 'Extreme adjective "breathtaking" pairs naturally with "utterly" (or "truly" / "absolutely").' },
    ],
  },
];

export const SUPREME_ADVANCED_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-sup-a1',
    order: 94,
    title: 'Advanced Discourse Markers & Cohesion (Albeit, Thereby, Notwithstanding)',
    level: 'advanced',
    cefr: 'C1–C2',
    category: 'Academic & Rhetorical Style',
    summary: 'Connect complex claims with editorial precision using formal concession, result, contrast, and framing markers without creating comma splices.',
    formula: 'albeit + adj / phrase (NO finite verb)  |  thereby + V-ing  |  notwithstanding + noun  |  ; however / nevertheless / consequently,',
    rules: [
      {
        title: 'Albeit & Notwithstanding (Compact Concession)',
        explanation: '"Albeit" means "although it be" and introduces an adjective, adverb, or prepositional phrase—never a full finite clause with a subject and conjugated verb. "Notwithstanding" works like a formal "despite" before (or occasionally after) a noun phrase.',
        examples: [
          'Her progress was gradual, albeit unmistakably steady.',
          'Notwithstanding early funding setbacks, the restoration finished ahead of schedule.',
          'He offered a brief, albeit incisive, critique of the methodology.',
        ],
      },
      {
        title: 'Thereby + -ing (Direct Resulting Mechanism)',
        explanation: 'Use ", thereby + V-ing" to show the direct consequence or mechanism achieved by the preceding clause cleanly without starting a clunky new sentence.',
        examples: [
          'The city staggered delivery windows, thereby easing downtown traffic by twenty percent.',
          'She recorded five lines daily, thereby training both her ear and muscle memory.',
        ],
      },
      {
        title: 'Conjunctive Adverbs vs. Conjunctions (Punctuation Discipline)',
        explanation: 'Words like "however", "nevertheless", "moreover", "consequently", and "nonetheless" are adverbs, NOT coordinating conjunctions. Join two independent clauses with a semicolon or period before them—never a bare comma.',
        examples: [
          'The data looked promising; nevertheless, the reviewers requested a larger sample.',
          'Attendance dipped in January; consequently, the library extended evening streaming access.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'The trial succeeded, albeit it took longer than expected.',
        right: 'The trial succeeded, albeit more slowly than expected. (OR: although it took longer)',
        note: '"Albeit" cannot take a full finite clause ("it took"); pair it with a phrase, adjective, or adverb.',
      },
      {
        wrong: 'The train was delayed, however we still arrived before the keynote.',
        right: 'The train was delayed; however, we still arrived before the keynote.',
        note: 'Using only a comma before "however" between two complete clauses creates a comma splice; use a semicolon or period.',
      },
    ],
    questions: [
      { id: 'gsa1-1', prompt: 'The renovated hall retained its historic acoustics, ___ with far cleaner ventilation.', options: ['albeit', 'although it', 'nevertheless', 'thereby'], answerIndex: 0, explanation: '"Albeit" smoothly introduces a compact prepositional phrase ("with far cleaner ventilation").' },
      { id: 'gsa1-2', prompt: 'The studio cached audio locally, ___ eliminating buffering on underground commutes.', options: ['albeit', 'thereby', 'notwithstanding', 'whereas'], answerIndex: 1, explanation: '", thereby + V-ing" expresses the direct resulting effect cleanly.' },
      { id: 'gsa1-3', prompt: '___ several unexpected frosts, the valley orchard yielded a rich harvest.', options: ['Albeit', 'Whereas', 'Notwithstanding', 'Thereby'], answerIndex: 2, explanation: '"Notwithstanding" functions as a formal preposition meaning "despite" before a noun phrase.' },
      { id: 'gsa1-4', prompt: 'Which sentence is punctuated accurately?', options: ['The pilot cut costs, however turnover rose.', 'The pilot cut costs; however, turnover rose.', 'The pilot cut costs however, turnover rose.', 'The pilot cut costs; however turnover rose.'], answerIndex: 1, explanation: 'Two independent clauses linked by conjunctive adverb "however" need a semicolon before and a comma after.' },
      { id: 'gsa1-5', prompt: 'The essay was brief, ___ remarkably persuasive in its closing paragraphs.', options: ['albeit', 'despite', 'thereby', 'hence'], answerIndex: 0, explanation: '"Albeit" modifies the adjective phrase "remarkably persuasive" with concise concession.' },
      { id: 'gsa1-6', prompt: 'Urban tree canopies cool sidewalks; ___, they absorb heavy storm runoff.', options: ['moreover', 'albeit', 'whereas', 'notwithstanding'], answerIndex: 0, explanation: '"Moreover" adds a reinforcing parallel point after a semicolon.' },
      { id: 'gsa1-7', prompt: 'They simplified the onboarding checklist, thereby ___ support tickets in half.', options: ['cut', 'cutting', 'to cut', 'have cut'], answerIndex: 1, explanation: 'After "thereby", use a present participle ("cutting") to express the direct result.' },
      { id: 'gsa1-8', prompt: 'Initial feedback was lukewarm; ___, the second edition quickly sold out.', options: ['consequently', 'nonetheless', 'thereby', 'albeit'], answerIndex: 1, explanation: '"Nonetheless" signals contrast between lukewarm initial feedback and rapid sell-out.' },
      { id: 'gsa1-9', prompt: 'Which sentence uses "albeit" INCORRECTLY?', options: ['It was a modest, albeit welcome, improvement.', 'He spoke calmly, albeit with quiet urgency.', 'She finished early, albeit she felt exhausted.', 'The film moved slowly, albeit purposefully.'], answerIndex: 2, explanation: '"Albeit" cannot introduce a full finite clause ("she felt exhausted"); use "although".' },
      { id: 'gsa1-10', prompt: '___ the strict deadline, the editors refused to publish unverified figures.', options: ['Notwithstanding', 'Albeit', 'Thereby', 'Consequently'], answerIndex: 0, explanation: 'Before the noun phrase "the strict deadline", "Notwithstanding" means "in spite of".' },
    ],
  },
  {
    id: 'gram-sup-a2',
    order: 95,
    title: 'Advanced Determiners, Predeterminers & Partitive Nuances',
    level: 'advanced',
    cefr: 'C1–C2',
    category: 'Noun Phrase Precision',
    summary: 'Master subtle distinctions among whole vs. all, both/either/neither vs. none, every other, and "what little / what few" structures.',
    formula: 'the whole + singular noun  |  all (of) the + plural / uncountable  |  what little + uncountable  |  neither of + plural + singular/formal verb',
    rules: [
      {
        title: 'All vs. Whole (Order & Countability)',
        explanation: '"All" comes BEFORE determiners ("all the morning", "all my notes") and works with plural or uncountable nouns. "Whole" comes AFTER determiners ("the whole morning", "my whole notebook") and is primarily used with singular countable nouns.',
        examples: [
          'She spent the whole afternoon refining her keynote opening.',
          'All the acoustic panels were installed before Friday.',
          'We rarely say "whole information" — say "all the information".',
        ],
      },
      {
        title: 'Both / Either / Neither (Two) vs. All / Any / None (Three or More)',
        explanation: 'Use "both", "either", and "neither" strictly when referring to exactly two items. When referring to three or more, switch to "all", "any", or "none". In formal writing, "neither of + plural noun" takes a singular verb.',
        examples: [
          'Neither of the two proposals addresses late-night ferry coverage.',
          'None of the four regional branches reported a single outage.',
          'You may choose either of the two seminar dates.',
        ],
      },
      {
        title: '"What Little / What Few" & "Every Other"',
        explanation: '"What little (+ uncountable)" and "what few (+ plural)" emphasize scarcity ("the small amount that existed"). "Every other (+ singular)" means alternating ("every second").',
        examples: [
          'She invested what little spare time she had into ten-minute daily reviews.',
          'What few manuscripts survived the fire are now preserved digitally.',
          'The neighborhood choir meets every other Thursday evening.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Whole the city celebrated the opening of the new bridge.',
        right: 'The whole city celebrated the opening of the new bridge.',
        note: 'Put the article "the" BEFORE "whole" ("the whole city"), whereas "all" goes before "the" ("all the residents").',
      },
      {
        wrong: 'Neither of the three applicants had lived abroad.',
        right: 'None of the three applicants had lived abroad.',
        note: '"Neither" is strictly for two items; for three or more, always use "none".',
      },
    ],
    questions: [
      { id: 'gsa2-1', prompt: 'He spent ___ researching coastal wind patterns for the article.', options: ['whole the week', 'the whole week', 'all whole week', 'the all week'], answerIndex: 1, explanation: 'Determiner "the" precedes "whole" before a singular countable noun: "the whole week".' },
      { id: 'gsa2-2', prompt: '___ of the five drafts met the magazine’s strict word limit.', options: ['Neither', 'Either', 'None', 'Both'], answerIndex: 2, explanation: 'With five items (more than two), use "None", never "Neither".' },
      { id: 'gsa2-3', prompt: 'They donated ___ spare funding remained to the community library.', options: ['what little', 'what few', 'how little', 'which little'], answerIndex: 0, explanation: '"Funding" is uncountable, so scarcity is expressed with "what little".' },
      { id: 'gsa2-4', prompt: 'The regional train stops at the harbor village ___ hour on Sundays.', options: ['every others', 'every other', 'each other', 'all other'], answerIndex: 1, explanation: '"Every other + singular noun" means alternating (every second hour).' },
      { id: 'gsa2-5', prompt: 'In formal academic prose, which verb best completes: "Neither of the two studies ___ conclusive evidence"?', options: ['provide', 'provides', 'are providing', 'were providing'], answerIndex: 1, explanation: 'Formal register pairs "Neither of + plural noun" with a singular verb ("provides").' },
      { id: 'gsa2-6', prompt: '___ historical letters survived the flood are displayed in the east wing.', options: ['What little', 'What few', 'The whole', 'Every other'], answerIndex: 1, explanation: 'Plural countable "letters" takes "What few" to emphasize scarcity.' },
      { id: 'gsa2-7', prompt: 'She reviewed ___ before entering the interview room.', options: ['the whole advice', 'all the advice', 'every advice', 'both advice'], answerIndex: 1, explanation: 'Uncountable "advice" pairs naturally with "all the advice", not "whole" or "every".' },
      { id: 'gsa2-8', prompt: 'You may sit on ___ side of the reading table; both have quiet lamps.', options: ['any', 'either', 'every', 'all'], answerIndex: 1, explanation: 'A table has two sides, so "either side" (singular) is the precise determiner.' },
      { id: 'gsa2-9', prompt: '___ of the two musicians had ever rehearsed in that acoustic hall before.', options: ['None', 'Neither', 'All', 'Every'], answerIndex: 1, explanation: 'Negative reference to exactly two people uses "Neither".' },
      { id: 'gsa2-10', prompt: 'The committee read ___ from cover to cover before voting.', options: ['all the report', 'the whole report', 'whole report', 'the all report'], answerIndex: 1, explanation: '"The whole report" naturally emphasizes a single complete document from start to finish.' },
    ],
  },
];
