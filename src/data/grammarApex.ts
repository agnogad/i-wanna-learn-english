import type { GrammarLesson } from '../types';

export const APEX_BEGINNER_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-apx-b1',
    title: 'Adjectives vs. Adverbs & Linking Verbs',
    level: 'beginner',
    cefr: 'A1–A2',
    order: 23,
    category: 'Modifiers & Verbs',
    formula: 'Adjective + Noun  |  Action Verb + Adverb (-ly)  |  Sense Verb + Adjective',
    summary:
      'Choose accurately between adjectives (describing nouns) and adverbs (describing actions), including linking verbs like look, taste, feel, and irregular forms such as good/well and fast/hard.',
    rules: [
      {
        title: 'Adjectives Describe Nouns; Adverbs Describe Verbs',
        explanation:
          'Pattern: Adjective + Noun  |  Action Verb + Adverb (-ly). Use an adjective to describe a person, place, or thing ("a careful driver"). Use an adverb to explain how an action happens ("She drives carefully").',
        examples: [
          'He is a patient teacher. → He explains every rule patiently.',
          'We had a quiet morning. → They spoke quietly in the library.',
        ],
      },
      {
        title: 'Linking (Sense) Verbs Take Adjectives, Not Adverbs',
        explanation:
          'Pattern: be / look / seem / feel / smell / taste / sound + Adjective. Verbs that describe a state or sensory impression link back to the subject, so they require an adjective ("The soup smells delicious", NOT "deliciously").',
        examples: [
          'That freshly baked sourdough smells wonderful.',
          'Your pronunciation sounds much clearer today.',
        ],
      },
      {
        title: 'Key Irregular Adverbs: Well, Fast, Hard & Late',
        explanation:
          'Pattern: good → well  |  fast → fast  |  hard → hard (≠ hardly). "Good" is an adjective and "well" is its adverb ("She plays well"). "Fast", "hard", and "late" have the exact same form as adjectives and adverbs. Note: "hardly" means "almost not", NOT "with effort"!',
        examples: [
          'Elena practiced hard all week and passed with ease.',
          'The express train travels fast along the coast.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'This herbal tea tastes wonderfully.',
        right: 'This herbal tea tastes wonderful.',
        note: '"Taste" is a linking verb describing the subject ("tea"), so it takes an adjective.',
      },
      {
        wrong: 'He speaks English very good.',
        right: 'He speaks English very well.',
        note: 'To describe how someone performs an action ("speaks"), use the adverb "well".',
      },
    ],
    questions: [
      {
        id: 'gapx-b1-1',
        prompt: 'Maya plays the acoustic guitar remarkably ___.',
        options: ['good', 'well', 'nicely good', 'goodly'],
        answerIndex: 1,
        explanation: '"Well" is the irregular adverb corresponding to the adjective "good".',
      },
      {
        id: 'gapx-b1-2',
        prompt: 'Those roasted chestnuts smell ___ in the cold evening air.',
        options: ['delicious', 'deliciously', 'more deliciously', 'delightfully well'],
        answerIndex: 0,
        explanation: 'Linking sense verbs like "smell" take an adjective ("delicious") describing the subject.',
      },
      {
        id: 'gapx-b1-3',
        prompt: 'Please close the wooden door ___ so we do not wake the baby.',
        options: ['quiet', 'quietly', 'quieter', 'quietness'],
        answerIndex: 1,
        explanation: 'An adverb ("quietly") describes how to perform the action "close".',
      },
      {
        id: 'gapx-b1-4',
        prompt: 'Our team worked ___ all month to finish the exhibition on time.',
        options: ['hardly', 'hard', 'hardestly', 'hardness'],
        answerIndex: 1,
        explanation: '"Work hard" means work with strong effort. "Hardly" means "barely / almost not".',
      },
      {
        id: 'gapx-b1-5',
        prompt: 'You look really ___ after your weekend hike in the mountains.',
        options: ['happily', 'relaxed', 'relaxingly', 'calmly'],
        answerIndex: 1,
        explanation: '"Look" (appear) is a linking verb and takes an adjective ("relaxed").',
      },
      {
        id: 'gapx-b1-6',
        prompt: 'Does the new ferry cross the bay ___ than the old one?',
        options: ['fastly', 'more fastly', 'faster', 'most fast'],
        answerIndex: 2,
        explanation: '"Fast" is both adjective and adverb; its comparative is "faster" (never "fastly").',
      },
      {
        id: 'gapx-b1-7',
        prompt: 'The museum guide answered every visitor’s question ___.',
        options: ['polite', 'politely', 'politeness', 'more polite'],
        answerIndex: 1,
        explanation: 'Use the adverb "politely" to describe how the guide answered.',
      },
      {
        id: 'gapx-b1-8',
        prompt: 'It was so foggy on the road that we could ___ see the harbor lights.',
        options: ['hard', 'hardly', 'harder', 'hardness'],
        answerIndex: 1,
        explanation: '"Hardly" means "barely / almost not at all", which matches poor visibility in fog.',
      },
    ],
  },
  {
    id: 'gram-apx-b2',
    title: 'Can, Could, Be Able To & Polite Permission',
    level: 'beginner',
    cefr: 'A2',
    order: 24,
    category: 'Modals & Requests',
    formula: 'can / could + V1  |  be able to + V1  |  Could I / May I + V1?',
    summary:
      'Express ability across present, past, and future tenses cleanly, and know when English requires "was able to" instead of "could" for a single successful past achievement.',
    rules: [
      {
        title: 'Present & Future Ability (Can vs. Will Be Able To)',
        explanation:
          'Pattern: Present: can / cannot  |  Future: will be able to + V1. "Can" has no future form ("will can" is never grammatical). Use "will be able to" for future ability and "have been able to" with Present Perfect.',
        examples: [
          'After two more months of shadowing, I will be able to follow fast podcasts.',
          'She can read sheet music effortlessly.',
        ],
      },
      {
        title: 'General Past Ability vs. One Specific Past Success',
        explanation:
          'Pattern: General past: could  |  One specific success: was/were able to / managed to. Use "could" for general past abilities ("I could swim at age six"). For a single specific past occasion where you succeeded despite difficulty, use "was/were able to" or "managed to". In negatives, "couldn’t" works for both!',
        examples: [
          'Traffic was heavy, yet we were able to catch the 8:10 train.',
          'I couldn’t open the rusted padlock without oil.',
        ],
      },
      {
        title: 'Polite Requests & Permission',
        explanation:
          'Pattern: Can I / Could I / May I + V1...?. "Can I...?" is warm and casual; "Could I...?" is polite and versatile everywhere; "May I...?" is slightly more formal.',
        examples: [
          'Could I borrow your spare pen for a quick signature?',
          'May I leave my suitcase at reception until four o’clock?',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Next summer I will can visit my cousin in Edinburgh.',
        right: 'Next summer I will be able to visit my cousin in Edinburgh.',
        note: 'Never combine two modals ("will can"). Use "will be able to".',
      },
      {
        wrong: 'The ferry was nearly full, but we could get the last two seats.',
        right: 'The ferry was nearly full, but we were able to get the last two seats.',
        note: 'Use "were able to" (or "managed to") for a single specific past success.',
      },
    ],
    questions: [
      {
        id: 'gapx-b2-1',
        prompt: 'Once we finish this unit, you ___ explain your travel plans clearly.',
        options: ['will can', 'will be able to', 'can to', 'are able'],
        answerIndex: 1,
        explanation: 'Future ability always uses "will be able to + base verb".',
      },
      {
        id: 'gapx-b2-2',
        prompt: 'The bakery nearly sold out, but I ___ buy the last warm loaf of sourdough.',
        options: ['could', 'was able to', 'can', 'will be able'],
        answerIndex: 1,
        explanation: 'For a single specific past achievement, use "was able to" (not affirmative "could").',
      },
      {
        id: 'gapx-b2-3',
        prompt: 'When my grandfather was young, he ___ speak four Mediterranean languages.',
        options: ['could', 'can', 'is able to', 'will be able to'],
        answerIndex: 0,
        explanation: 'General past ability over a period of life uses "could".',
      },
      {
        id: 'gapx-b2-4',
        prompt: 'Excuse me, ___ I open the window a little for some fresh air?',
        options: ['able', 'could', 'am able', 'will'],
        answerIndex: 1,
        explanation: '"Could I + V1...?" is the standard polite way to ask permission.',
      },
      {
        id: 'gapx-b2-5',
        prompt: 'I searched every pocket, but I ___ find my tram ticket anywhere.',
        options: ['couldn’t', 'can’t to', 'wasn’t able', 'won’t could'],
        answerIndex: 0,
        explanation: 'Negative "couldn’t" works naturally for both general and specific past situations.',
      },
      {
        id: 'gapx-b2-6',
        prompt: 'She hasn’t ___ sleep well since the street construction started.',
        options: ['could', 'can', 'been able to', 'able to'],
        answerIndex: 2,
        explanation: 'After "hasn’t", Present Perfect requires the past participle phrase "been able to".',
      },
      {
        id: 'gapx-b2-7',
        prompt: 'Sorry, I won’t ___ join the Thursday reading club because of my dentist visit.',
        options: ['can', 'be able to', 'could', 'able'],
        answerIndex: 1,
        explanation: '"Won’t" (will not) pairs with "be able to + V1".',
      },
      {
        id: 'gapx-b2-8',
        prompt: '___ you lend me a hand carrying these crates up to the attic?',
        options: ['Able', 'Could', 'Are able', 'Mustn’t'],
        answerIndex: 1,
        explanation: '"Could you + base verb...?" forms a warm, polite request.',
      },
    ],
  },
  {
    id: 'gram-apx-b3',
    title: 'Present Continuous for Plans & Present Simple for Timetables',
    level: 'beginner',
    cefr: 'A2',
    order: 25,
    category: 'Future Forms',
    formula: 'am/is/are + V-ing (fixed plans)  |  Present Simple (official timetables)',
    summary:
      'Talk about the future like a native speaker by using Present Continuous for fixed personal arrangements and Present Simple for official timetables and schedules.',
    rules: [
      {
        title: 'Present Continuous = Fixed Personal Arrangements',
        explanation:
          'Pattern: Subject + am/is/are + V-ing + future time marker. When you have already arranged a time, place, or ticket with someone else, English naturally uses Present Continuous with a future time phrase ("tonight", "on Friday", "next week").',
        examples: [
          'We are meeting Nora outside the botanical garden at three.',
          'I’m flying to Dublin on Tuesday morning.',
        ],
      },
      {
        title: 'Present Simple = Official Timetables & Schedules',
        explanation:
          'Pattern: Train / Flight / Class / Concert + Present Simple + time. Use Present Simple for fixed public schedules you do not personally control: trains, ferries, flights, classes, museum hours, and theater start times.',
        examples: [
          'The coastal express departs at 07:45 from Platform 4.',
          'Our evening pottery workshop begins at six-thirty.',
        ],
      },
      {
        title: 'Quick Contrast with Going To & Will',
        explanation:
          'Pattern: Diary appointment → V-ing  |  Public timetable → V1/V-s  |  Decision now → will. Remember: never use Present Continuous for things outside anyone’s plan (like weather: say "It is going to rain", not "It is raining tomorrow").',
        examples: [
          'Look at those gray clouds—it is going to rain soon.',
          'Wait, you forgot your scarf—I’ll grab it for you!',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'What time is the train leaving according to the printed timetable?',
        right: 'What time does the train leave according to the printed timetable?',
        note: 'Fixed public schedules use Present Simple ("does ... leave").',
      },
      {
        wrong: 'I meet my dentist tomorrow at ten o’clock.',
        right: 'I am meeting (or: I’m seeing) my dentist tomorrow at ten o’clock.',
        note: 'Confirmed personal appointments use Present Continuous, not Present Simple.',
      },
    ],
    questions: [
      {
        id: 'gapx-b3-1',
        prompt: 'According to the harbor board, the last ferry ___ at 21:30 tonight.',
        options: ['leaves', 'is leave', 'leaving', 'left'],
        answerIndex: 0,
        explanation: 'Public transport timetables take Present Simple ("leaves").',
      },
      {
        id: 'gapx-b3-2',
        prompt: 'We ___ dinner with my sister at that new cedarwood bistro on Saturday.',
        options: ['have usually', 'are having', 'will having', 'had'],
        answerIndex: 1,
        explanation: 'A confirmed social arrangement on Saturday uses Present Continuous ("are having").',
      },
      {
        id: 'gapx-b3-3',
        prompt: 'What time ___ the photography exhibition open tomorrow morning?',
        options: ['is', 'does', 'are', 'will does'],
        answerIndex: 1,
        explanation: 'Official museum opening hours follow Present Simple ("does ... open").',
      },
      {
        id: 'gapx-b3-4',
        prompt: 'I already bought my ticket—I ___ to Vienna next Wednesday.',
        options: ['fly every', 'am flying', 'flew', 'am fly'],
        answerIndex: 1,
        explanation: 'A booked personal trip with a future date uses Present Continuous ("am flying").',
      },
      {
        id: 'gapx-b3-5',
        prompt: 'Look at the dark storm clouds over the bay—it ___ pour any minute.',
        options: ['pours', 'is going to', 'is pouring tomorrow', 'poured'],
        answerIndex: 1,
        explanation: 'Predictions based on visible present evidence use "be going to", not Present Continuous.',
      },
      {
        id: 'gapx-b3-6',
        prompt: 'Our autumn language term ___ on Monday, September 14th.',
        options: ['begins', 'is begin', 'began next', 'will beginning'],
        answerIndex: 0,
        explanation: 'Academic calendar dates use Present Simple ("begins").',
      },
      {
        id: 'gapx-b3-7',
        prompt: 'Are you doing anything special after work? — Yes, I ___ Marco at the gym.',
        options: ['meet', 'am meeting', 'met', 'will met'],
        answerIndex: 1,
        explanation: 'A pre-arranged personal meetup takes Present Continuous ("am meeting").',
      },
      {
        id: 'gapx-b3-8',
        prompt: 'Oh, you have no cash for the bus! Don’t worry, I ___ pay for both tickets.',
        options: ['am paying yesterday', 'will', 'pays', 'was going to'],
        answerIndex: 1,
        explanation: 'A spontaneous offer decided at the moment of speaking takes "will".',
      },
    ],
  },
];

export const APEX_INTERMEDIATE_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-apx-i1',
    title: 'Verbs That Change Meaning: Remember, Forget, Stop, Try & Regret',
    level: 'intermediate',
    cefr: 'B1–B2',
    order: 23,
    category: 'Verb Patterns',
    formula: 'remember/forget/stop/try/regret + V-ing  vs.  + to V1',
    summary:
      'Master the five high-frequency verbs whose meaning shifts dramatically depending on whether they are followed by a gerund (V-ing) or a to-infinitive (to + V1).',
    rules: [
      {
        title: 'Remember & Forget: Memory of the Past vs. Duty to Do',
        explanation:
          'Pattern: remember/forget + V-ing (past memory)  |  remember/forget + to V1 (task/duty). Use V-ing to look back at a memory ("I remember locking the gate"). Use to-infinitive when remembering/forgetting a responsibility before acting ("Remember to lock the gate").',
        examples: [
          'I will never forget seeing the northern lights over Tromsø.',
          'Don’t forget to back up your notes before closing the browser.',
        ],
      },
      {
        title: 'Stop: Quit an Activity vs. Pause in Order to Do Something',
        explanation:
          'Pattern: stop + V-ing (quit/cease)  |  stop + to V1 (pause in order to). "Stop + V-ing" means you cease doing that action. "Stop + to V1" means you interrupt your current movement or activity for the purpose of doing something else.',
        examples: [
          'She stopped checking email after 8 p.m. and slept far better.',
          'Halfway up the trail, we stopped to admire the glacier valley.',
        ],
      },
      {
        title: 'Try & Regret: Experiment vs. Effort; Past Remorse vs. Formal Bad News',
        explanation:
          'Pattern: try + V-ing (experiment) vs. try + to V1 (attempt difficult task)  |  regret + V-ing (past remorse) vs. regret + to say/inform. Use "try + V-ing" when testing a possible solution ("Try adding lemon"). Use "try + to V1" when making an effort ("I tried to lift the crate"). "Regret + to inform/say" is used politely to deliver bad news.',
        examples: [
          'If the rhythm feels fast, try shadowing at 0.85× speed first.',
          'We regret to inform passengers that the afternoon ferry is delayed.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'On our walk home, we stopped buying warm roasted chestnuts.',
        right: 'On our walk home, we stopped to buy warm roasted chestnuts.',
        note: '"Stopped buying" means you quit buying them forever; "stopped to buy" means you paused your walk in order to buy some.',
      },
      {
        wrong: 'I clearly remember to meet her at the Kyoto workshop in 2022.',
        right: 'I clearly remember meeting her at the Kyoto workshop in 2022.',
        note: 'Recalling a past experience requires the gerund ("meeting").',
      },
    ],
    questions: [
      {
        id: 'gapx-i1-1',
        prompt: 'Please remember ___ the studio lights before you lock the front door.',
        options: ['turning off', 'to turn off', 'turn off', 'having turned'],
        answerIndex: 1,
        explanation: 'Remembering a responsibility before doing it takes "to + V1".',
      },
      {
        id: 'gapx-i1-2',
        prompt: 'I distinctly remember ___ my keys in the ceramic bowl on the entryway table.',
        options: ['putting', 'to put', 'put', 'to putting'],
        answerIndex: 0,
        explanation: 'A clear memory of an earlier completed action requires V-ing ("putting").',
      },
      {
        id: 'gapx-i1-3',
        prompt: 'During our road trip through Scotland, we stopped ___ photos of a stone lighthouse.',
        options: ['taking', 'to take', 'take', 'taken'],
        answerIndex: 1,
        explanation: '"Stopped to take" means we paused driving in order to take photos.',
      },
      {
        id: 'gapx-i1-4',
        prompt: 'Once he stopped ___ late-night news headlines, his mornings became much calmer.',
        options: ['to read', 'reading', 'read', 'to reading'],
        answerIndex: 1,
        explanation: 'Quitting a habit permanently uses "stop + V-ing".',
      },
      {
        id: 'gapx-i1-5',
        prompt: 'If the sauce tastes slightly flat, try ___ a small squeeze of fresh lemon juice.',
        options: ['to add', 'adding', 'add', 'added'],
        answerIndex: 1,
        explanation: 'Suggesting a quick experiment or culinary test uses "try + V-ing".',
      },
      {
        id: 'gapx-i1-6',
        prompt: 'We regret ___ you that the 14:20 coastal bus has been canceled due to fog.',
        options: ['informing', 'to inform', 'inform', 'informed'],
        answerIndex: 1,
        explanation: 'Formal announcements of bad news use "regret + to inform/announce/say".',
      },
      {
        id: 'gapx-i1-7',
        prompt: 'She genuinely regrets ___ down the fellowship in Lisbon three years ago.',
        options: ['to turn', 'turning', 'turn', 'turned'],
        answerIndex: 1,
        explanation: 'Feeling remorse about a past decision takes "regret + V-ing".',
      },
      {
        id: 'gapx-i1-8',
        prompt: 'He tried ___ the heavy oak chest by himself, but it wouldn’t budge an inch.',
        options: ['lifting', 'to lift', 'lift', 'lifted'],
        answerIndex: 1,
        explanation: 'Making a physical effort at a difficult task takes "try + to V1".',
      },
    ],
  },
  {
    id: 'gram-apx-i2',
    title: 'Contrast & Concession: Although, Even Though, Despite & Whereas',
    level: 'intermediate',
    cefr: 'B1–B2',
    order: 24,
    category: 'Linking & Clauses',
    formula: 'Although + S + V  |  Despite + Noun / V-ing  |  Clause A, whereas Clause B',
    summary:
      'Build sophisticated contrast sentences accurately by pairing conjunctions with full clauses, prepositions with noun phrases or gerunds, and avoiding classic double-linker errors.',
    rules: [
      {
        title: 'Although / Even Though / Though + Subject + Verb',
        explanation:
          'Pattern: Although / Even though + Clause, Main Clause (NO "but"!). These are subordinating conjunctions followed by a full subject and verb. "Even though" gives stronger emphasis. Never place "but" before the second clause in the same sentence.',
        examples: [
          'Even though the headwind was fierce, the ferry arrived right on schedule.',
          'Although she felt nervous at first, her presentation sounded calm and clear.',
        ],
      },
      {
        title: 'Despite & In Spite Of + Noun / Gerund / The Fact That',
        explanation:
          'Pattern: Despite / In spite of + Noun / V-ing / the fact that + Clause. "Despite" NEVER takes "of" ("despite of" is always wrong). Both "despite" and "in spite of" are prepositions—follow them with a noun phrase, a gerund (V-ing), or "the fact that + clause".',
        examples: [
          'Despite the steep trail, everyone reached the ridge before noon.',
          'In spite of having only ten minutes a day, he mastered 400 new words.',
        ],
      },
      {
        title: 'While & Whereas for Direct Side-by-Side Comparison',
        explanation:
          'Pattern: Clause A, whereas / while Clause B. Use "whereas" (slightly more formal) or "while" to set two contrasting facts side by side cleanly.',
        examples: [
          'Northern summers stay cool and misty, whereas southern valleys grow warm and dry.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Despite of the rain, the outdoor market stayed lively.',
        right: 'Despite the rain (or: In spite of the rain), the outdoor market stayed lively.',
        note: '"Despite" already includes the meaning of "in spite of"—never write "despite of".',
      },
      {
        wrong: 'Although the article was long, but I understood every paragraph.',
        right: 'Although the article was long, I understood every paragraph.',
        note: 'Never use both "although" and "but" to join the same two clauses.',
      },
    ],
    questions: [
      {
        id: 'gapx-i2-1',
        prompt: '___ the unexpected autumn frost, the orchard still produced sweet apples.',
        options: ['Although', 'Despite', 'Despite of', 'Whereas'],
        answerIndex: 1,
        explanation: 'Before a noun phrase ("the unexpected autumn frost"), use "Despite" (without "of").',
      },
      {
        id: 'gapx-i2-2',
        prompt: '___ he had studied French for years, he found spoken Parisian idioms fast at first.',
        options: ['Despite', 'In spite of', 'Even though', 'However'],
        answerIndex: 2,
        explanation: 'A full subject + verb clause ("he had studied...") requires a conjunction like "Even though".',
      },
      {
        id: 'gapx-i2-3',
        prompt: 'In spite of ___ tired after the flight, she took a brisk walk around the harbor.',
        options: ['she felt', 'feeling', 'to feel', 'felt'],
        answerIndex: 1,
        explanation: '"In spite of" is a preposition and takes a gerund ("feeling") when the subject matches.',
      },
      {
        id: 'gapx-i2-4',
        prompt: 'Liam prefers quiet morning study sessions, ___ his sister works best late at night.',
        options: ['despite', 'whereas', 'in spite of', 'although of'],
        answerIndex: 1,
        explanation: '"Whereas" sets two contrasting habits directly side by side.',
      },
      {
        id: 'gapx-i2-5',
        prompt: 'Which sentence is grammatically accurate?',
        options: [
          'Although it rained heavily, but we enjoyed the hike.',
          'Despite it rained heavily, we enjoyed the hike.',
          'Despite the fact that it rained heavily, we enjoyed the hike.',
          'In spite the heavy rain, we enjoyed the hike.',
        ],
        answerIndex: 2,
        explanation: '"Despite the fact that + clause" cleanly bridges "despite" into a full clause.',
      },
      {
        id: 'gapx-i2-6',
        prompt: 'The old bridge looks fragile; ___, its stone arches have stood for three centuries.',
        options: ['although', 'despite', 'however', 'whereas'],
        answerIndex: 2,
        explanation: 'After a semicolon and before a comma, use the conjunctive adverb "however".',
      },
      {
        id: 'gapx-i2-7',
        prompt: '___ she speaks calmly, her arguments are remarkably persuasive.',
        options: ['In spite of', 'Though', 'Despite', 'During'],
        answerIndex: 1,
        explanation: '"Though" is a conjunction that naturally introduces a subject + verb clause.',
      },
      {
        id: 'gapx-i2-8',
        prompt: '___ having limited funding, the neighborhood archive digitized four thousand maps.',
        options: ['Although', 'Despite', 'Even though', 'Whereas'],
        answerIndex: 1,
        explanation: 'Before the gerund phrase "having limited funding", use the preposition "Despite".',
      },
    ],
  },
  {
    id: 'gram-apx-i3',
    title: 'Stative vs. Dynamic Verbs & Meaning Shifts in Continuous',
    level: 'intermediate',
    cefr: 'B1–B2',
    order: 25,
    category: 'Tense & Aspect',
    formula: 'Stative = Simple (own, know, smell)  |  Dynamic = Continuous (is tasting, is being)',
    summary:
      'Recognize why state verbs normally avoid -ing forms, and learn how verbs like think, have, see, taste, weigh, and be shift cleanly from state to action in continuous tenses.',
    rules: [
      {
        title: 'Pure Stative Verbs Avoid Continuous Forms',
        explanation:
          'Pattern: know / believe / belong / own / consist of / prefer / seem → Simple tenses. Verbs describing mental states, possession, or permanent qualities normally stay in Simple tenses, even when referring to right now ("I know the answer now", NOT "I am knowing").',
        examples: [
          'This antique violin belongs to the municipal conservatory.',
          'The blend consists of roasted barley, chicory, and cinnamon.',
        ],
      },
      {
        title: 'Dual-Use Verbs: State (Simple) vs. Active Process (Continuous)',
        explanation:
          'Pattern: think = opinion vs. considering  |  have = possess vs. experiencing  |  see = perceive vs. meeting. Several common verbs are stative in one meaning and dynamic in another: "I think it’s fair" (opinion) vs. "I’m thinking about moving" (active consideration); "She has a kayak" (possession) vs. "She’s having lunch" (activity).',
        examples: [
          'The chef is tasting the broth to check the salt. (action) / The broth tastes rich. (state)',
          'I’m seeing my mentor at four today. (arranged meeting)',
        ],
      },
      {
        title: 'Temporary Behavior with "Be Being"',
        explanation:
          'Pattern: Subject + am/is/are + being + adjective (temporary behavior right now). Use "is being + adjective" only when someone is deliberately acting a certain way at the moment—not for permanent traits or uncontrollable feelings.',
        examples: [
          'He is usually easygoing, so I don’t know why he is being so impatient today.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I am owning two bicycles and a foldable kayak.',
        right: 'I own two bicycles and a foldable kayak.',
        note: '"Own" expresses pure possession and is not used in continuous tenses.',
      },
      {
        wrong: 'I am thinking that spaced repetition is remarkably effective.',
        right: 'I think that spaced repetition is remarkably effective.',
        note: 'When expressing an opinion or belief, "think" stays in Present Simple.',
      },
    ],
    questions: [
      {
        id: 'gapx-i3-1',
        prompt: 'What ___ of the architect’s proposal for the riverside courtyard?',
        options: ['are you thinking', 'do you think', 'you thinking', 'have you been thinking'],
        answerIndex: 1,
        explanation: 'Asking for someone’s opinion uses Present Simple ("do you think").',
      },
      {
        id: 'gapx-i3-2',
        prompt: 'Wait a moment—she ___ about whether to accept the Edinburgh fellowship.',
        options: ['thinks', 'is thinking', 'think', 'is thought'],
        answerIndex: 1,
        explanation: 'Actively considering a choice right now uses Present Continuous ("is thinking").',
      },
      {
        id: 'gapx-i3-3',
        prompt: 'That vintage leather satchel ___ to my grandfather.',
        options: ['is belonging', 'belongs', 'belonged now', 'is belong'],
        answerIndex: 1,
        explanation: '"Belong" is a pure stative verb and never takes -ing.',
      },
      {
        id: 'gapx-i3-4',
        prompt: 'The baker ___ the glaze right now to make sure it isn’t too sweet.',
        options: ['tastes', 'is tasting', 'tasting', 'has taste'],
        answerIndex: 1,
        explanation: 'Deliberately sampling food as an action takes Present Continuous ("is tasting").',
      },
      {
        id: 'gapx-i3-5',
        prompt: 'We ___ a wonderful time exploring the hillside orchards this afternoon.',
        options: ['have', 'are having', 'having', 'are own'],
        answerIndex: 1,
        explanation: '"Have a good/wonderful time" is an active experience, so Present Continuous is natural.',
      },
      {
        id: 'gapx-i3-6',
        prompt: 'Usually Leo is very considerate, so it surprised everyone that he ___ so stubborn today.',
        options: ['is', 'is being', 'be', 'being'],
        answerIndex: 1,
        explanation: 'Uncharacteristic temporary behavior right now uses "is being + adjective".',
      },
      {
        id: 'gapx-i3-7',
        prompt: 'This whole grain loaf ___ of just flour, water, wild starter, and sea salt.',
        options: ['is consisting', 'consists', 'consist', 'was consisting'],
        answerIndex: 1,
        explanation: '"Consist of" describes permanent composition and stays in Simple tense.',
      },
      {
        id: 'gapx-i3-8',
        prompt: 'I can’t talk at three o’clock because I ___ an old colleague for coffee.',
        options: ['see', 'am seeing', 'saw', 'am knowing'],
        answerIndex: 1,
        explanation: '"See" meaning "meet by arrangement" takes Present Continuous ("am seeing").',
      },
    ],
  },
];

export const APEX_ADVANCED_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-apx-a1',
    title: 'Reporting Verbs & Nuanced Complement Patterns',
    level: 'advanced',
    cefr: 'C1–C2',
    order: 23,
    category: 'Reported Speech',
    formula: 'insist on / apologize for + V-ing  |  advise / urge + Object + to V1',
    summary:
      'Replace repetitive "said" and "told" with precise C1/C2 reporting verbs while mastering their exact grammatical frames (object + to-infinitive, preposition + gerund, and subjunctive that-clauses).',
    rules: [
      {
        title: 'Verb + Preposition + Gerund (V-ing)',
        explanation:
          'Pattern: insist on V-ing  |  apologize for V-ing  |  object to V-ing  |  boast about V-ing. Many high-register reporting verbs require a specific preposition followed directly by a gerund (or object + preposition + gerund: "accuse sb of V-ing", "congratulate sb on V-ing", "blame sb for V-ing").',
        examples: [
          'The auditor insisted on reviewing every invoice personally.',
          'Neighbors congratulated the council on restoring the historic colonnade.',
        ],
      },
      {
        title: 'Verb + Object + To-Infinitive vs. Verb + Gerund Directly',
        explanation:
          'Pattern: urge / persuade / warn / advise + Object + (not) to V1  |  deny / admit / suggest / recommend + V-ing. Never write "suggest someone to do" or "recommend someone to do"! "Suggest" and "recommend" take either a gerund ("suggested postponing") or a that-clause ("recommended that she apply").',
        examples: [
          'The guide urged hikers not to leave the marked ridge path.',
          'She denied having leaked the confidential draft.',
        ],
      },
      {
        title: 'Warn Against vs. Warn Not To',
        explanation:
          'Pattern: warn sb against V-ing / noun  |  warn sb not to V1. Both structures are crisp and idiomatic; pay close attention to whether "against" (requiring V-ing) or "not to" (requiring V1) follows the person.',
        examples: [
          'Marine forecasters warned small vessels against crossing the strait at dusk.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'My mentor suggested me to submit the essay before Friday.',
        right: 'My mentor suggested that I submit (or: suggested submitting) the essay before Friday.',
        note: '"Suggest" never takes "object + to-infinitive". Use V-ing or a that-clause.',
      },
      {
        wrong: 'They accused him for forging the archival signature.',
        right: 'They accused him of forging the archival signature.',
        note: 'The fixed complement of "accuse" is always "of + V-ing", never "for".',
      },
    ],
    questions: [
      {
        id: 'gapx-a1-1',
        prompt: 'The chief editor recommended ___ the opening chapter to sharpen the narrative pace.',
        options: ['us to trim', 'trimming', 'to trim', 'that trimming'],
        answerIndex: 1,
        explanation: '"Recommend" takes a gerund ("trimming") or a that-clause, never "object + to V1".',
      },
      {
        id: 'gapx-a1-2',
        prompt: 'The committee accused the contractor ___ ignoring coastal drainage standards.',
        options: ['for', 'of', 'with', 'about'],
        answerIndex: 1,
        explanation: 'The exact pattern is "accuse someone of + V-ing".',
      },
      {
        id: 'gapx-a1-3',
        prompt: 'Harbor officials warned recreational kayakers ___ venturing beyond the breakwater.',
        options: ['against', 'not', 'for', 'to not of'],
        answerIndex: 0,
        explanation: '"Warn someone against + V-ing" is the crisp preposition + gerund frame.',
      },
      {
        id: 'gapx-a1-4',
        prompt: 'Despite intense questioning, the spokesperson flatly denied ___ any prior notice.',
        options: ['to receive', 'having received', 'receive', 'of receiving'],
        answerIndex: 1,
        explanation: '"Deny" takes a gerund or perfect gerund ("having received") for an earlier event.',
      },
      {
        id: 'gapx-a1-5',
        prompt: 'Several residents objected ___ turning the quiet stone courtyard into a parking lot.',
        options: ['for', 'to', 'against of', 'at'],
        answerIndex: 1,
        explanation: '"Object to" uses prepositional "to" followed directly by a gerund ("turning").',
      },
      {
        id: 'gapx-a1-6',
        prompt: 'The physician urged the marathon runner ___ at least ten days before resuming sprints.',
        options: ['resting', 'to rest', 'that rest', 'for resting'],
        answerIndex: 1,
        explanation: '"Urge" takes "object + to-infinitive" ("urged the runner to rest").',
      },
      {
        id: 'gapx-a1-7',
        prompt: 'She apologized profusely ___ having mispronounced the visiting pianist’s surname.',
        options: ['about', 'of', 'for', 'with'],
        answerIndex: 2,
        explanation: '"Apologize" always pairs with "for + V-ing / having V3".',
      },
      {
        id: 'gapx-a1-8',
        prompt: 'Which sentence uses "insist" with complete grammatical accuracy?',
        options: [
          'He insisted to pay for everyone’s ferry tickets.',
          'He insisted on paying for everyone’s ferry tickets.',
          'He insisted us to pay for the ferry tickets.',
          'He insisted for paying the ferry tickets.',
        ],
        answerIndex: 1,
        explanation: '"Insist" takes either "on + V-ing" or a "that-clause", never "to V1".',
      },
    ],
  },
  {
    id: 'gram-apx-a2',
    title: 'Proportional Comparisons, Double Comparatives & Nuanced Scaling',
    level: 'advanced',
    cefr: 'C1–C2',
    order: 24,
    category: 'Comparison & Style',
    formula: 'The + comp. ..., the + comp. ...  |  nowhere near as ... as  |  all the more ... for',
    summary:
      'Express precise gradations, proportional relationships, and rhetorical contrasts with C1/C2 comparative idioms such as "the more..., the more...", "all the more ... for", and "not so much X as Y".',
    rules: [
      {
        title: 'Proportional Double Comparatives (The + Comparative..., The + Comparative...)',
        explanation:
          'Pattern: The + comparative (+ S + V), the + comparative (+ S + V). Show how two variables change in direct proportion. Note that short verbless versions ("The sooner, the better") are idiomatic in both speech and crisp prose.',
        examples: [
          'The more attentively you listen to natural cadence, the more effortlessly your speech flows.',
          'The fewer assumptions a model requires, the easier it is to test.',
        ],
      },
      {
        title: 'Precision Modifiers: Nowhere Near, Nothing Like, Twice As, Marginally',
        explanation:
          'Pattern: nowhere near as + adj + as  |  three times as + adj + as  |  far / considerably / marginally + comparative. Never use "very" before a standard comparative ("very faster" is wrong). Calibrate exact distance with "marginally", "fractionally", "considerably", "by far", or "nowhere near as... as".',
        examples: [
          'The restored tramway is nowhere near as noisy as the old diesel buses.',
          'The new archival scanner operates twice as fast as our previous model.',
        ],
      },
      {
        title: 'Rhetorical Calibration: "All The More ... For" & "Not So Much X As Y"',
        explanation:
          'Pattern: all the more + adj + for + V-ing/noun  |  not so much [X] as [Y]. "All the more [adj] for" highlights a reason that intensifies a quality. "Not so much X as Y" reframes a judgment with diplomatic precision.',
        examples: [
          'Her victory felt all the more rewarding for having come after two quiet setbacks.',
          'The delay was not so much a technical failure as a lapse in coordination.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'More you read complex essays, better your prose becomes.',
        right: 'The more you read complex essays, the better your prose becomes.',
        note: 'Both halves of a proportional double comparative require "the".',
      },
      {
        wrong: 'This timber frame is twice stronger than steel in weight ratio.',
        right: 'This timber frame is twice as strong as steel by weight.',
        note: 'Multipliers ("twice", "half", "three times") pair cleanly with "as + adjective + as".',
      },
    ],
    questions: [
      {
        id: 'gapx-a2-1',
        prompt: 'The more carefully the orchestra rehearsed the quiet passages, ___ the finale sounded.',
        options: ['more resonant', 'the more resonant', 'most resonant', 'the most resonant'],
        answerIndex: 1,
        explanation: 'Proportional double comparatives require "the + comparative" in both clauses.',
      },
      {
        id: 'gapx-a2-2',
        prompt: 'Today’s coastal wind is ___ as strong as the gale that hit the harbor last Tuesday.',
        options: ['nowhere near', 'very less', 'marginally not', 'far fewer'],
        answerIndex: 0,
        explanation: '"Nowhere near as + adjective + as" idiomatically expresses a large gap.',
      },
      {
        id: 'gapx-a2-3',
        prompt: 'The historian’s lecture was ___ an overview of dates as a portrait of daily civic life.',
        options: ['not so much', 'not as many', 'fewer than', 'nowhere like'],
        answerIndex: 0,
        explanation: '"Not so much X as Y" reframes what something really represents.',
      },
      {
        id: 'gapx-a2-4',
        prompt: 'His quiet apology seemed ___ sincere for being delivered without any excuses.',
        options: ['all the more', 'the all more', 'very much more', 'far the most'],
        answerIndex: 0,
        explanation: '"All the more + adjective + for + V-ing" means "even more ... because of".',
      },
      {
        id: 'gapx-a2-5',
        prompt: 'Solar storage capacity in the region is now nearly three times ___ it was five years ago.',
        options: ['larger as', 'as large as', 'more large than', 'the largest than'],
        answerIndex: 1,
        explanation: 'Multipliers like "three times" pair grammatically with "as + adjective + as".',
      },
      {
        id: 'gapx-a2-6',
        prompt: 'After fine-tuning the typography, reading speed improved ___—by roughly four percent.',
        options: ['by far', 'marginally', 'nowhere near', 'nothing like'],
        answerIndex: 1,
        explanation: '"Marginally" accurately hedges a small, modest quantitative gain.',
      },
      {
        id: 'gapx-a2-7',
        prompt: '___ fewer distractions you leave open on your screen, the deeper your recall grows.',
        options: ['More', 'The', 'As', 'So'],
        answerIndex: 1,
        explanation: 'Open proportional comparatives with "The" ("The fewer..., the deeper...").',
      },
      {
        id: 'gapx-a2-8',
        prompt: 'Of all the regional dialects recorded in the archive, this island accent is ___ the most conservative.',
        options: ['by far', 'much more', 'nowhere near', 'all the'],
        answerIndex: 0,
        explanation: '"By far" is the standard intensifier before a superlative ("by far the most...").',
      },
    ],
  },
  {
    id: 'gram-apx-a3',
    title: 'Past Modals of Unfulfilled Necessity, Reproach & Counterfactual Speculation',
    level: 'advanced',
    cefr: 'C1–C2',
    order: 25,
    category: 'Advanced Modals',
    formula: 'needn’t have + V3  vs.  didn’t need to + V1  |  must/might have been + V-ing',
    summary:
      'Distinguish subtle C1/C2 past modal meanings: unnecessary actions actually done (needn’t have) vs. avoided (didn’t need to), polite reproach (might/could have), and continuous past speculation.',
    rules: [
      {
        title: 'Needn’t Have Done vs. Didn’t Need To Do',
        explanation:
          'Pattern: needn’t have + V3 (you DID it, though unnecessary)  |  didn’t need to + V1 (unnecessary, usually NOT done). This classic C1 distinction clarifies whether the action actually happened. "You needn’t have brought an umbrella" means you brought it anyway; "We didn’t need to bring umbrellas" means we knew beforehand and left them at home.',
        examples: [
          'She needn’t have hurried to the station—the express was twenty minutes late.',
          'Because admission was free on Sunday, we didn’t need to queue at the ticket booth.',
        ],
      },
      {
        title: 'Could Have / Might Have for Mild Reproach or Unclaimed Possibility',
        explanation:
          'Pattern: You could / might have + V3 (gentle criticism: why didn’t you?). With stressed tone in speech, "You might have let me know!" or "They could have warned us" expresses annoyance that someone failed to do something reasonable.',
        examples: [
          'You might have told me the ferry dock had moved before I walked a mile in the rain!',
          'We could have saved an hour had we checked the coastal tide chart first.',
        ],
      },
      {
        title: 'Continuous Past Modals (Must / Might / Should Have Been + V-ing)',
        explanation:
          'Pattern: modal + have been + V-ing. Use the continuous perfect infinitive to speculate about or criticize an ongoing activity in progress at a specific past moment.',
        examples: [
          'Her studio lamp was glowing at midnight—she must have been finishing the watercolor.',
          'He shouldn’t have been driving so fast on wet cobblestones.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'I needn’t have bought bread because I saw we already had two loaves before I left home.',
        right: 'I didn’t need to buy bread because I saw we already had two loaves before I left home.',
        note: 'If you knew beforehand and therefore did NOT buy bread, use "didn’t need to + V1".',
      },
      {
        wrong: 'That can’t was her coat; she never wears bright yellow.',
        right: 'That can’t have been her coat; she never wears bright yellow.',
        note: 'Past logical impossibility always requires "can’t / couldn’t + have + V3".',
      },
    ],
    questions: [
      {
        id: 'gapx-a3-1',
        prompt: 'We ___ brought all this extra rain gear—the sky stayed crystal clear all weekend!',
        options: ['didn’t need to', 'needn’t have', 'mustn’t have', 'couldn’t need'],
        answerIndex: 1,
        explanation: 'They DID bring the rain gear, which turned out to be unnecessary → "needn’t have + V3".',
      },
      {
        id: 'gapx-a3-2',
        prompt: 'Since the librarian emailed the PDF beforehand, I ___ walk across campus in the snow.',
        options: ['needn’t have', 'didn’t need to', 'mustn’t have', 'might have'],
        answerIndex: 1,
        explanation: 'Because he knew beforehand and avoided walking in the snow, use "didn’t need to + V1".',
      },
      {
        id: 'gapx-a3-3',
        prompt: 'You ___ called to say the dinner was moved to eight—I’ve been waiting outside for forty minutes!',
        options: ['must have', 'might have', 'needn’t have', 'can’t have'],
        answerIndex: 1,
        explanation: '"You might have + V3" (or "could have") idiomatically expresses gentle reproach.',
      },
      {
        id: 'gapx-a3-4',
        prompt: 'The flour on his apron suggests he ___ kneading sourdough loaves all morning.',
        options: ['must have been', 'must be been', 'should have', 'can’t have been'],
        answerIndex: 0,
        explanation: 'Logical deduction about an ongoing past activity uses "must have been + V-ing".',
      },
      {
        id: 'gapx-a3-5',
        prompt: 'Nora ___ left the window unlatched; she wasn’t even in the city on Tuesday.',
        options: ['mustn’t have', 'can’t have', 'needn’t have', 'shouldn’t have been'],
        answerIndex: 1,
        explanation: 'Strong logical impossibility in the past uses "can’t have / couldn’t have + V3".',
      },
      {
        id: 'gapx-a3-6',
        prompt: 'Nobody ___ predicted how quickly the neighborhood bookshop would become a civic hub.',
        options: ['would have', 'needn’t have', 'mustn’t have', 'didn’t need to'],
        answerIndex: 0,
        explanation: '"Nobody would have predicted" expresses a counterfactual past expectation.',
      },
      {
        id: 'gapx-a3-7',
        prompt: 'He ___ checking his phone while cycling down a narrow cobblestone lane.',
        options: ['shouldn’t have been', 'needn’t have been', 'can’t have', 'wouldn’t need'],
        answerIndex: 0,
        explanation: 'Criticizing an unsafe ongoing past action uses "shouldn’t have been + V-ing".',
      },
      {
        id: 'gapx-a3-8',
        prompt: 'We ___ caught the earlier ferry if we hadn’t stopped for roasted chestnuts.',
        options: ['could have', 'must have been', 'needn’t have', 'didn’t need to'],
        answerIndex: 0,
        explanation: 'Unfulfilled past possibility paired with a Third Conditional if-clause takes "could have + V3".',
      },
    ],
  },
];
