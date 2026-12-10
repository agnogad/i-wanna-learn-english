import type { GrammarLesson } from '../types';

export const HORIZON_BEGINNER_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-hor-b1',
    order: 91,
    title: 'Polite Workplace Requests & Offers',
    cefr: 'A2',
    level: 'beginner',
    category: 'Modals & Pragmatics',
    summary:
      'Use Could you, Would you mind, Would you like, and Shall I to sound courteous and natural in offices, cafés, hotels, and emails.',
    formula: 'Could you + V1? · Would you mind + V-ing? · Would you like + noun / to V1?',
    rules: [
      {
        title: 'Softening Requests with Could you & Would you',
        explanation:
          'Direct imperatives ("Send me the file") can sound blunt in English. Start with "Could you..." or "Would you..." followed by the base verb (V1).',
        examples: [
          'Could you send me the updated invoice by noon?',
          'Would you confirm the conference room number?',
        ],
      },
      {
        title: 'Using Would you mind + V-ing',
        explanation:
          'When you want extra politeness, use "Would you mind + verb-ing". Answering "Not at all" or "No, of course not" means YES, I am happy to help.',
        examples: [
          'Would you mind speaking a little more slowly?',
          'Would you mind checking the spelling on page two?',
        ],
      },
      {
        title: 'Making Polite Offers with Would you like & Shall I',
        explanation:
          'Use "Would you like..." to offer food, help, or options, and "Shall I / Let me..." when volunteering to do a helpful action right away.',
        examples: [
          'Would you like a glass of water while you wait?',
          'Shall I open the window for some fresh air?',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Would you mind to close the door?',
        right: 'Would you mind closing the door?',
        note: '"Would you mind" always takes a gerund (-ing), never "to + V1".',
      },
      {
        wrong: 'Could you to repeat that question?',
        right: 'Could you repeat that question?',
        note: 'Modal verbs like "Could" are followed directly by the bare infinitive without "to".',
      },
      {
        wrong: 'Do you want I carry your bag?',
        right: 'Would you like me to carry your bag?',
        note: 'Use "Would you like me to + V1" or "Shall I + V1" to offer help cleanly.',
      },
    ],
    questions: [
      {
        id: 'gh-b1-q1',
        prompt: '________ you mind forwarding the meeting notes after lunch?',
        options: ['Could', 'Would', 'Should', 'Can'],
        answerIndex: 1,
        explanation: 'The fixed polite structure is "Would you mind + V-ing".',
      },
      {
        id: 'gh-b1-q2',
        prompt: 'Would you mind ________ your name one more time?',
        options: ['spell', 'to spell', 'spelling', 'spelled'],
        answerIndex: 2,
        explanation: '"Mind" is always followed by a gerund (-ing form).',
      },
      {
        id: 'gh-b1-q3',
        prompt: 'A colleague asks, "Would you mind opening the blinds?" You are happy to do it. What is the clearest polite reply?',
        options: [
          'Yes, I mind.',
          'Not at all—right away.',
          'No, I cannot.',
          'Yes, please do not.',
        ],
        answerIndex: 1,
        explanation: '"Not at all" means "I do not mind" — i.e., yes, I am happy to do it.',
      },
      {
        id: 'gh-b1-q4',
        prompt: '________ you like to review the draft together before four o’clock?',
        options: ['Will', 'Shall', 'Would', 'Are'],
        answerIndex: 2,
        explanation: 'Use "Would you like + to V1" to make a courteous invitation or offer.',
      },
      {
        id: 'gh-b1-q5',
        prompt: '________ I print two extra copies of the agenda for our guests?',
        options: ['Shall', 'Would', 'Must', 'Am'],
        answerIndex: 0,
        explanation: '"Shall I + V1?" is a natural, polite way to volunteer an immediate action.',
      },
      {
        id: 'gh-b1-q6',
        prompt: 'Which request sounds most polite and natural at a hotel reception desk?',
        options: [
          'Give me a late checkout tomorrow.',
          'I want you giving me a late checkout.',
          'Could I possibly arrange a late checkout tomorrow?',
          'Must I have a late checkout tomorrow?',
        ],
        answerIndex: 2,
        explanation: '"Could I possibly + V1?" is courteous, idiomatic, and grammatically accurate.',
      },
      {
        id: 'gh-b1-q7',
        prompt: 'Could you please ________ the receipt to my email address?',
        options: ['to send', 'sending', 'sent', 'send'],
        answerIndex: 3,
        explanation: 'After modal "Could", always use the base verb ("send").',
      },
      {
        id: 'gh-b1-q8',
        prompt: 'Would you like ________ to book a taxi for your flight?',
        options: ['I', 'me', 'my', 'myself'],
        answerIndex: 1,
        explanation: 'The pattern is "Would you like + object pronoun (me) + to V1".',
      },
    ],
  },
  {
    id: 'gram-hor-b2',
    order: 92,
    title: 'Prepositions of Deadlines, Duration & Movement',
    cefr: 'A2',
    level: 'beginner',
    category: 'Prepositions',
    summary:
      'Distinguish by vs. until for deadlines, during vs. for for time spans, and across vs. through for real-world directions.',
    formula: 'by + deadline · until + continuous end · during + noun · for + length of time',
    rules: [
      {
        title: 'By (Deadline) vs. Until (Continuous State)',
        explanation:
          'Use "by" when an action must finish on or before a point in time. Use "until" when an activity or state continues up to a point and then stops.',
        examples: [
          'Please submit the form by Friday at five.',
          'The reception desk stays open until nine o’clock.',
        ],
      },
      {
        title: 'During (Event/Period Noun) vs. For (Measured Length)',
        explanation:
          'Use "during" before a named event or period (during the meeting, during winter). Use "for" before a measured duration (for two hours, for three weeks).',
        examples: [
          'We discussed the travel budget during the morning briefing.',
          'She lived in Rotterdam for four years.',
        ],
      },
      {
        title: 'Across (Flat Surface) vs. Through (Enclosed 3D Space)',
        explanation:
          'Walk "across" a street, square, or bridge (two-dimensional surface). Move "through" a tunnel, park, forest, or security gate (surrounded on sides).',
        examples: [
          'Walk across the stone bridge and turn right.',
          'The express train travels through two mountain tunnels.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Please reply to the client until Monday morning.',
        right: 'Please reply to the client by Monday morning.',
        note: 'A single completed action with a deadline requires "by", not "until".',
      },
      {
        wrong: 'I stayed in Madrid during six months.',
        right: 'I stayed in Madrid for six months.',
        note: 'Measured lengths of time always take "for", never "during".',
      },
      {
        wrong: 'We drove across the long underground tunnel.',
        right: 'We drove through the long underground tunnel.',
        note: 'Tunnels are enclosed 3D spaces, so use "through".',
      },
    ],
    questions: [
      {
        id: 'gh-b2-q1',
        prompt: 'All expense claims must be uploaded ________ Thursday at 6:00 PM.',
        options: ['until', 'by', 'for', 'during'],
        answerIndex: 1,
        explanation: '"By" marks a deadline before which a single action must be completed.',
      },
      {
        id: 'gh-b2-q2',
        prompt: 'The museum stays open ________ eight o’clock on Wednesdays.',
        options: ['by', 'during', 'until', 'for'],
        answerIndex: 2,
        explanation: '"Stays open" is a continuous state that continues up to 8:00, so use "until".',
      },
      {
        id: 'gh-b2-q3',
        prompt: 'Nobody is allowed to use flash photography ________ the concert.',
        options: ['for', 'while', 'during', 'by'],
        answerIndex: 2,
        explanation: '"During" precedes a named event noun ("the concert").',
      },
      {
        id: 'gh-b2-q4',
        prompt: 'He practiced pronunciation aloud ________ twenty minutes before breakfast.',
        options: ['during', 'for', 'by', 'across'],
        answerIndex: 1,
        explanation: 'Use "for" with counted time lengths ("twenty minutes").',
      },
      {
        id: 'gh-b2-q5',
        prompt: 'Be careful when walking ________ the busy avenue at rush hour.',
        options: ['through', 'into', 'across', 'between'],
        answerIndex: 2,
        explanation: 'Moving from one side of a flat street surface to the other takes "across".',
      },
      {
        id: 'gh-b2-q6',
        prompt: 'Passengers must pass ________ passport control before reaching Gate 14.',
        options: ['across', 'on', 'through', 'until'],
        answerIndex: 2,
        explanation: 'Passing inside and out of a checkpoint area uses "through".',
      },
      {
        id: 'gh-b2-q7',
        prompt: 'I will wait in the lobby ________ your taxi arrives.',
        options: ['by', 'until', 'for', 'during'],
        answerIndex: 1,
        explanation: 'Waiting is a continuous action lasting up to a point, so use "until".',
      },
      {
        id: 'gh-b2-q8',
        prompt: 'She made several useful notes ________ the afternoon seminar.',
        options: ['for', 'by', 'during', 'until'],
        answerIndex: 2,
        explanation: '"The afternoon seminar" is a named event noun, which pairs with "during".',
      },
    ],
  },
];

export const HORIZON_INTERMEDIATE_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-hor-i1',
    order: 93,
    title: 'Describing Data, Trends & Precise Comparisons',
    cefr: 'B1–B2',
    level: 'intermediate',
    category: 'Academic & Workplace',
    summary:
      'Report charts, financial metrics, and project shifts accurately using trend verbs, prepositions of change, and proportional comparatives.',
    formula: 'rise by 12% · increase from X to Y · twice as fast as · whereas + clause',
    rules: [
      {
        title: 'Prepositions of Change: by vs. to vs. of',
        explanation:
          'After a verb ("rose", "fell"), use "by" for the size of the difference and "to" for the final figure. After a noun ("a rise", "a drop"), use "of" for the size of change.',
        examples: [
          'Remote applications rose by 18% last quarter, reaching 2,400.',
          'The report recorded a sharp drop of 14% in support tickets.',
        ],
      },
      {
        title: 'Contrastive Connectors: Whereas & While vs. Compared with',
        explanation:
          '"Whereas" and "while" introduce a full contrasting clause (Subject + Verb). "Compared with" or "in contrast to" introduce a noun phrase.',
        examples: [
          'Rail ridership grew steadily, whereas domestic flight volume remained flat.',
          'Compared with last autumn, energy consumption declined noticeably.',
        ],
      },
      {
        title: 'Proportional Multipliers',
        explanation:
          'Use "twice / three times / half as + adj/adv + as" to express exact ratios cleanly without awkward phrasing.',
        examples: [
          'Active retrieval proved nearly twice as effective as passive rereading.',
          'The new workflow requires half as much manual review as before.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Quarterly revenue increased with 15% this year.',
        right: 'Quarterly revenue increased by 15% this year.',
        note: 'The amount of change after a verb takes "by", never "with".',
      },
      {
        wrong: 'There was a rise by 200 users in April.',
        right: 'There was a rise of 200 users in April.',
        note: 'After the noun "a rise / a decline", express the amount with "of".',
      },
      {
        wrong: 'This version is two times faster than the old one.',
        right: 'This version is twice as fast as the old one.',
        note: 'Prefer natural "twice as [adj] as" rather than "two times more ...".',
      },
    ],
    questions: [
      {
        id: 'gh-i1-q1',
        prompt: 'Average response time fell ________ 35% after we redesigned the intake form.',
        options: ['with', 'by', 'of', 'at'],
        answerIndex: 1,
        explanation: 'Use "by" after a change verb ("fell") to state the size of the change.',
      },
      {
        id: 'gh-i1-q2',
        prompt: 'The regional survey showed a steady increase ________ 9% in evening transit use.',
        options: ['by', 'to', 'of', 'with'],
        answerIndex: 2,
        explanation: 'After the noun "increase", specify the amount with "of".',
      },
      {
        id: 'gh-i1-q3',
        prompt: 'Unit costs declined ________ $42 ________ $31 over six months.',
        options: ['from / to', 'by / at', 'of / to', 'from / by'],
        answerIndex: 0,
        explanation: 'State a starting value and ending value with "from X to Y".',
      },
      {
        id: 'gh-i1-q4',
        prompt: 'Mobile bookings climbed steadily, ________ desktop bookings stayed unchanged.',
        options: ['compared with', 'whereas', 'despite', 'in contrast to'],
        answerIndex: 1,
        explanation: '"Whereas" cleanly links two full contrasting clauses.',
      },
      {
        id: 'gh-i1-q5',
        prompt: '________ last quarter’s figures, current retention looks far healthier.',
        options: ['Whereas', 'While', 'Compared with', 'Although'],
        answerIndex: 2,
        explanation: '"Compared with" introduces a noun phrase ("last quarter’s figures"), not a clause.',
      },
      {
        id: 'gh-i1-q6',
        prompt: 'The revised guide is nearly ________ concise as the original handbook.',
        options: ['twice as', 'two times more', 'double more', 'twice than'],
        answerIndex: 0,
        explanation: 'Exact ratio comparison follows "twice as + adjective + as".',
      },
      {
        id: 'gh-i1-q7',
        prompt: 'Enrollment ________ sharply between March and June before stabilizing.',
        options: ['raised', 'rose', 'risen', 'has rise'],
        answerIndex: 1,
        explanation: '"Rise" (past: "rose") is intransitive and takes no direct object; "raise" requires an object.',
      },
      {
        id: 'gh-i1-q8',
        prompt: 'We spent ________ much time on formatting as we did last month.',
        options: ['half so', 'half as', 'less half', 'a half more'],
        answerIndex: 1,
        explanation: 'Proportional reduction uses "half as much + uncountable noun + as".',
      },
    ],
  },
  {
    id: 'gram-hor-i2',
    order: 94,
    title: 'Hedging & Diplomatic Workplace Language',
    cefr: 'B2',
    level: 'intermediate',
    category: 'Pragmatics & Style',
    summary:
      'Soften disagreement, calibrate claims accurately, and deliver constructive feedback with natural B2–C1 diplomacy.',
    formula: 'tend to + V1 · appear/seem to + V1 · might want to + V1 · It seems that...',
    rules: [
      {
        title: 'Calibrating Claims with Tend to & Appear to',
        explanation:
          'Avoid sweeping overstatements ("Always", "Never", "Everyone") in analytical or workplace writing. Use "tend to + V1" or "appear/seem to + V1".',
        examples: [
          'Shorter daily sessions tend to produce stronger long-term recall.',
          'The delivery delay appears to stem from customs congestion.',
        ],
      },
      {
        title: 'Softening Suggestions & Feedback',
        explanation:
          'Instead of blunt criticism ("This section is wrong"), frame proposals constructively using "might want to", "could consider + V-ing", or "It might be worth + V-ing".',
        examples: [
          'We might want to test the checkout flow on slower connections.',
          'It might be worth trimming the opening paragraph by two sentences.',
        ],
      },
      {
        title: 'Polite Disagreement with Partial Concession',
        explanation:
          'Acknowledge the other person’s valid point first ("I see where you’re coming from, though...") before introducing an alternative angle.',
        examples: [
          'That timeline is ambitious; however, we may need an extra week for QA.',
          'I appreciate the urgency, though cutting testing could create hidden risks.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'It might be worth to verify those figures again.',
        right: 'It might be worth verifying those figures again.',
        note: '"Be worth" is always followed by a gerund (-ing), never "to + V1".',
      },
      {
        wrong: 'Users tend preferring simpler navigation menus.',
        right: 'Users tend to prefer simpler navigation menus.',
        note: '"Tend" takes the full infinitive ("tend to + V1").',
      },
      {
        wrong: 'You should consider to move the launch date.',
        right: 'You might consider moving the launch date.',
        note: '"Consider" takes a gerund (-ing), and "might" softens the advisory tone.',
      },
    ],
    questions: [
      {
        id: 'gh-i2-q1',
        prompt: 'Adult learners ________ retain vocabulary faster when words appear in realistic contexts.',
        options: ['tend', 'tend to', 'tending to', 'are tend to'],
        answerIndex: 1,
        explanation: 'Use "tend to + base verb" to express a well-supported general pattern.',
      },
      {
        id: 'gh-i2-q2',
        prompt: 'It might be worth ________ a brief summary at the top of the report.',
        options: ['add', 'to add', 'adding', 'added'],
        answerIndex: 2,
        explanation: '"Be worth + V-ing" is the exact diplomatic suggestion pattern.',
      },
      {
        id: 'gh-i2-q3',
        prompt: 'The revised budget ________ have overlooked regional shipping fees.',
        options: ['appears to', 'appears', 'appearing to', 'is appear to'],
        answerIndex: 0,
        explanation: '"Appear to + have + V3" cautiously points out a likely past oversight.',
      },
      {
        id: 'gh-i2-q4',
        prompt: 'We could consider ________ the workshop into two shorter morning blocks.',
        options: ['split', 'to split', 'splitting', 'have split'],
        answerIndex: 2,
        explanation: '"Consider" is always followed by a gerund (-ing).',
      },
      {
        id: 'gh-i2-q5',
        prompt: 'Which response gives constructive feedback most diplomatically in a team review?',
        options: [
          'Your slides are way too crowded and unreadable.',
          'Fix these slides immediately because nobody can read them.',
          'The data is strong, though we might want to simplify slide four for clarity.',
          'Obviously you forgot to edit the text on slide four.',
        ],
        answerIndex: 2,
        explanation: 'Acknowledging a strength plus "we might want to + V1" sounds collaborative and executive.',
      },
      {
        id: 'gh-i2-q6',
        prompt: '________, early pilot numbers point toward strong repeat usage.',
        options: ['Arguably', 'Without any exception', 'Definitely always', 'Totally'],
        answerIndex: 0,
        explanation: '"Arguably" is a refined B2–C1 hedging adverb for nuanced claims.',
      },
      {
        id: 'gh-i2-q7',
        prompt: 'I see your point; ________, I wonder whether we have enough capacity this month.',
        options: ['moreover', 'however', 'therefore', 'likewise'],
        answerIndex: 1,
        explanation: '"However" introduces a courteous, measured counterpoint after acknowledging the other view.',
      },
      {
        id: 'gh-i2-q8',
        prompt: 'There ________ to be a minor discrepancy between the two spreadsheets.',
        options: ['seems', 'seem', 'is seeming', 'seemed to be having'],
        answerIndex: 0,
        explanation: 'Singular "a minor discrepancy" pairs with singular "There seems to be...".',
      },
    ],
  },
];

export const HORIZON_ADVANCED_GRAMMAR: GrammarLesson[] = [
  {
    id: 'gram-hor-a1',
    order: 95,
    title: 'Executive Clefts, Fronting & Rhetorical Emphasis',
    cefr: 'C1',
    level: 'advanced',
    category: 'Rhetoric & Discourse',
    summary:
      'Direct listener and reader attention with precision using What-clefts, All-clefts, It-clefts, and negative adverbial fronting.',
    formula: 'What + clause + is... · It is [focus] that... · Seldom / Not only + aux + S + V',
    rules: [
      {
        title: 'What-Clefts & All-Clefts for Crisp Focus',
        explanation:
          'Place the key takeaway at the end of the sentence where English intonation naturally peaks. Never insert a redundant "it" before "is".',
        examples: [
          'What separates enduring strategy from noise is disciplined execution.',
          'All the committee requested was transparent documentation.',
        ],
      },
      {
        title: 'It-Clefts for Contrast & Clarification',
        explanation:
          'Use "It is/was + [focused element] + that/who..." to correct an assumption or highlight one decisive cause.',
        examples: [
          'It was inconsistent onboarding—not pricing—that drove early churn.',
          'It is precisely during tight deadlines that clear priorities matter most.',
        ],
      },
      {
        title: 'Negative & Restrictive Fronting with Inversion',
        explanation:
          'Placing restrictive expressions ("Seldom", "Rarely", "Not only", "Only by + V-ing") at the start of a clause triggers auxiliary-subject inversion.',
        examples: [
          'Seldom has a municipal rail upgrade paid for itself so quickly.',
          'Only by testing assumptions early did the team avoid costly rework.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'What matters most it is long-term consistency.',
        right: 'What matters most is long-term consistency.',
        note: 'The What-clause itself is the subject; adding "it" creates a double subject.',
      },
      {
        wrong: 'Only after the audit the board noticed the gap.',
        right: 'Only after the audit did the board notice the gap.',
        note: 'Fronted "Only after..." requires auxiliary inversion in the main clause ("did the board notice").',
      },
      {
        wrong: 'Not only the platform improved speed, but it also cut costs.',
        right: 'Not only did the platform improve speed, but it also cut costs.',
        note: 'Fronted "Not only" always inverts the first clause’s auxiliary and subject.',
      },
    ],
    questions: [
      {
        id: 'gh-a1-q1',
        prompt: 'What struck the review panel most ________ the candor of the risk section.',
        options: ['it was', 'was', 'were', 'being'],
        answerIndex: 1,
        explanation: 'The What-cleft subject takes singular "was" directly without a redundant "it".',
      },
      {
        id: 'gh-a1-q2',
        prompt: 'Only after reviewing the raw logs ________ the root cause of the outage.',
        options: [
          'the engineers identified',
          'identified the engineers',
          'did the engineers identify',
          'were the engineers identify',
        ],
        answerIndex: 2,
        explanation: 'Fronted "Only after..." triggers main-clause inversion: "did + subject + base verb".',
      },
      {
        id: 'gh-a1-q3',
        prompt: 'It was the second supplier, rather than the first, ________ met the safety threshold.',
        options: ['what', 'that', 'whom', 'where'],
        answerIndex: 1,
        explanation: 'An It-cleft focusing on a company/entity takes "that" (or "which").',
      },
      {
        id: 'gh-a1-q4',
        prompt: 'Seldom ________ such unanimous agreement across all four regional offices.',
        options: ['we have seen', 'have we seen', 'we saw', 'seen have we'],
        answerIndex: 1,
        explanation: 'Fronted negative/restrictive adverb "Seldom" requires inversion ("have we seen").',
      },
      {
        id: 'gh-a1-q5',
        prompt: 'Not only ________ quarterly emissions, but the retrofit also lowered heating bills.',
        options: [
          'it reduced',
          'reduced it',
          'did it reduce',
          'was it reduce',
        ],
        answerIndex: 2,
        explanation: 'Fronted "Not only" inverts the first clause: "did it reduce".',
      },
      {
        id: 'gh-a1-q6',
        prompt: 'All we need to finalize this afternoon ________ the revised timeline.',
        options: ['it is', 'is', 'are', 'to be'],
        answerIndex: 1,
        explanation: 'All-cleft ("All we need...") is followed directly by "is" before a singular focus.',
      },
      {
        id: 'gh-a1-q7',
        prompt: 'Little ________ that the pilot study would reshape national guidelines.',
        options: [
          'the researchers anticipated',
          'did the researchers anticipate',
          'anticipated the researchers',
          'had anticipated the researchers',
        ],
        answerIndex: 1,
        explanation: 'Negative fronting with "Little" requires auxiliary inversion ("did the researchers anticipate").',
      },
      {
        id: 'gh-a1-q8',
        prompt: 'Under no circumstances ________ confidential client files be stored on shared drives.',
        options: ['should', 'they should', 'are', 'to'],
        answerIndex: 0,
        explanation: '"Under no circumstances" triggers modal inversion: "should + subject + bare infinitive (be)".',
      },
    ],
  },
  {
    id: 'gram-hor-a2',
    order: 96,
    title: 'Participle Clauses & Formal Nominalization',
    cefr: 'C1–C2',
    level: 'advanced',
    category: 'Formal Writing',
    summary:
      'Compress wordy subordinate clauses into crisp participle phrases and balance nominalization for authoritative reports, essays, and policy briefs.',
    formula: 'Having + V3, S + V · Past Participle (V3), S + V · Given + noun phrase, S + V',
    rules: [
      {
        title: 'Matching Subjects to Avoid Dangling Participles',
        explanation:
          'The implied subject of an opening participle clause MUST be identical to the explicit grammatical subject of the main clause.',
        examples: [
          'Having audited every vendor contract, the legal team approved the merger.',
          'Designed for humid coastal climates, the timber facade resists warping.',
        ],
      },
      {
        title: 'Perfect Participles for Prior Completed Actions',
        explanation:
          'Use "Having + V3" (active) or "Having been + V3" (passive) when the opening action clearly finished before the main clause event.',
        examples: [
          'Having secured municipal funding, the architects broke ground in May.',
          'Having been thoroughly peer-reviewed, the paper entered production.',
        ],
      },
      {
        title: 'Prepositional Participles & Balanced Nominalization',
        explanation:
          'Fixed participles like "Given", "Considering", and "Assuming" safely introduce conditions without needing subject match. Pair concise nouns ("implementation", "evaluation") with active verbs so prose stays lively rather than stiff.',
        examples: [
          'Given the narrow winter window, phased deployment makes strong sense.',
          'Early evaluation of field prototypes prevented downstream bottlenecks.',
        ],
      },
    ],
    mistakes: [
      {
        wrong: 'Walking through the archive, the rare maps caught my eye immediately.',
        right: 'Walking through the archive, I immediately noticed the rare maps.',
        note: 'Maps cannot walk! Match the opening participle’s subject ("I") to the main clause subject.',
      },
      {
        wrong: 'Having finish the quarterly review, she drafted the executive memo.',
        right: 'Having finished the quarterly review, she drafted the executive memo.',
        note: 'Perfect participles always use "Having + past participle (V3)".',
      },
      {
        wrong: 'Written hastily, the manager rejected the proposal.',
        right: 'Written hastily, the proposal was rejected by the manager.',
        note: 'The proposal—not the manager—was written hastily, so "the proposal" must be the main subject.',
      },
    ],
    questions: [
      {
        id: 'gh-a2-q1',
        prompt: '________ all three vendor bids carefully, the procurement officer recommended Option B.',
        options: ['Evaluating', 'Having evaluated', 'Evaluated', 'To be evaluated'],
        answerIndex: 1,
        explanation: '"Having evaluated" clearly signals that the evaluation finished before the recommendation.',
      },
      {
        id: 'gh-a2-q2',
        prompt: 'Which sentence avoids a dangling participle?',
        options: [
          'Reviewing the final invoice, a calculation error appeared on line six.',
          'Reviewing the final invoice, we spotted a calculation error on line six.',
          'Having reviewed the final invoice, line six showed a calculation error.',
          'While reviewing the final invoice, the spreadsheet froze unexpectedly.',
        ],
        answerIndex: 1,
        explanation: 'Only Option B makes the person doing the reviewing ("we") the subject of the main clause.',
      },
      {
        id: 'gh-a2-q3',
        prompt: '________ in 1928, the railway hall still handles forty thousand commuters daily.',
        options: ['Building', 'Having built', 'Built', 'To build'],
        answerIndex: 2,
        explanation: 'Passive past participle ("Built") cleanly modifies "the railway hall".',
      },
      {
        id: 'gh-a2-q4',
        prompt: '________ the tighter regulatory timeline, the compliance unit expanded its checklist.',
        options: ['Giving', 'Given', 'Gave', 'To give'],
        answerIndex: 1,
        explanation: '"Given + noun phrase" is a fixed formal participle meaning "taking into account".',
      },
      {
        id: 'gh-a2-q5',
        prompt: 'Having ________ by two independent labs, the battery readings gained wide acceptance.',
        options: ['verified', 'verifying', 'been verified', 'to verify'],
        answerIndex: 2,
        explanation: 'Passive perfect participle requires "Having been + V3" ("Having been verified").',
      },
      {
        id: 'gh-a2-q6',
        prompt: '________ adequate rainfall this spring, regional reservoirs should recover fully.',
        options: ['Assumed', 'Assuming', 'Having assumed', 'To assume'],
        answerIndex: 1,
        explanation: '"Assuming + noun phrase" functions as a concise formal conditional ("If we assume...").',
      },
      {
        id: 'gh-a2-q7',
        prompt: 'Which rewrite best condenses "Because the bridge was reinforced with steel cables, it withstood the gale"?',
        options: [
          'Reinforcing with steel cables, the bridge withstood the gale.',
          'Reinforced with steel cables, the bridge withstood the gale.',
          'Reinforced with steel cables, the gale could not damage the bridge.',
          'Having reinforced with steel cables, the bridge withstood the gale.',
        ],
        answerIndex: 1,
        explanation: 'Passive participle "Reinforced..." matches the main subject "the bridge".',
      },
      {
        id: 'gh-a2-q8',
        prompt: 'Not ________ how long customs clearance would take, they booked a flexible hotel rate.',
        options: ['know', 'knew', 'knowing', 'known'],
        answerIndex: 2,
        explanation: 'Negated present participle clause places "Not" directly before the "-ing" verb ("Not knowing").',
      },
    ],
  },
];
