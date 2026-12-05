import type { WritingPrompt } from '../types';

export const APEX_WRITING_PROMPTS: WritingPrompt[] = [
  // ===================== BEGINNER (A1–A2) — 4 PROMPTS =====================
  {
    id: 'write-apx-b1',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Personal Note',
    title: 'A Skill I Would Love to Learn This Year',
    scenario:
      'Write a short paragraph about one practical hobby or skill you want to learn—such as baking sourdough bread, playing the cello, or kayaking. Explain why it interests you and how you plan to practice.',
    minWords: 55,
    maxWords: 115,
    usefulExpressions: [
      'This year, I would really like to learn...',
      'It interests me because...',
      'To get started, I plan to...',
      'Even if it feels tricky at first, ...',
    ],
    targetVocabulary: ['practice', 'weekend', 'patient', 'progress', 'enjoy'],
    modelResponse:
      'This year, I would really like to learn how to bake homemade sourdough bread. It interests me because fresh bread smells wonderful and makes every weekend breakfast feel calm and special. To get started, I plan to borrow a simple baking book from our neighborhood library and practice every Saturday morning. Even if my first two loaves turn out flat, I want to stay patient and watch my progress improve week by week. Most of all, I know I will enjoy sharing warm slices with friends.',
  },
  {
    id: 'write-apx-b2',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Friendly Message',
    title: 'Giving Clear Directions to Your Favorite Park',
    scenario:
      'A friend is visiting your city for the first time and wants to meet you at your favorite park or harbor walk. Write a warm message explaining how to get there from the central station and what to bring.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'When you exit the station, turn...',
      'Walk straight ahead until you see...',
      'It only takes about...',
      'Don’t forget to bring...',
    ],
    targetVocabulary: ['straight', 'corner', 'fountain', 'cardigan', 'meet'],
    modelResponse:
      'Hi Sam! I am so glad you are coming to visit this afternoon. When you exit the central station, turn left and walk straight ahead for three blocks until you see the stone bakery on the corner. Cross the street there, and you will reach Elm Park right away. It only takes about ten minutes on foot. Let’s meet beside the marble fountain near the pond at three o’clock. Don’t forget to bring a light cardigan because the evening breeze gets cool.',
  },
  {
    id: 'write-apx-b3',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Short Review',
    title: 'Recommending a Useful Local Workshop or Library',
    scenario:
      'Write a short community post recommending a public library, tool workshop, or weekend market in your area. Mention what people can find there, when it opens, and why you like visiting.',
    minWords: 60,
    maxWords: 125,
    usefulExpressions: [
      'If you have never visited..., you should definitely stop by.',
      'It is open every... from...',
      'What makes it special is...',
      'The staff and volunteers are always...',
    ],
    targetVocabulary: ['neighborhood', 'borrow', 'friendly', 'quiet', 'visit'],
    modelResponse:
      'If you have never visited the Harbor Branch Library on Cedar Street, you should definitely stop by this week. It is open every Tuesday through Sunday from nine in the morning until seven in the evening. Besides thousands of books, you can borrow board games, audio players, and even small gardening tools for free. What makes it special is the bright, quiet courtyard behind the reading room. The librarians are always friendly and happy to help you find anything you need.',
  },
  {
    id: 'write-apx-b4',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Travel Diary',
    title: 'An Unforgettable Ferry or Train Ride',
    scenario:
      'Write a brief travel diary entry about a scenic ferry, tram, or train journey you took. Describe the weather, what you saw through the window, and how the trip made you feel.',
    minWords: 60,
    maxWords: 125,
    usefulExpressions: [
      'Last autumn, I took an early...',
      'From the window, I could see...',
      'The air outside felt...',
      'By the time we arrived, I felt...',
    ],
    targetVocabulary: ['harbor', 'lighthouse', 'thermos', 'calm', 'arrived'],
    modelResponse:
      'Last autumn, I took an early morning ferryboat across the northern bay to visit a small island town. The air on the upper deck felt crisp and salty, so I poured hot ginger tea from my thermos to warm my hands. From the railing, I could see a red-and-white lighthouse, three white sailboats, and misty green hills in the distance. Listening to the gentle waves was completely calm and peaceful. By the time we arrived at the wooden pier, I felt refreshed and ready to explore.',
  },

  // ===================== INTERMEDIATE (B1–B2) — 4 PROMPTS =====================
  {
    id: 'write-apx-i1',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Workplace Email',
    title: 'Proposing a Calmer Weekly Meeting Schedule',
    scenario:
      'Write a polite, constructive email to your team manager suggesting replacing two short mid-week status meetings with one clear written update so everyone has uninterrupted focus time.',
    minWords: 95,
    maxWords: 165,
    usefulExpressions: [
      'I’m writing to propose a small adjustment to...',
      'Despite how helpful quick check-ins can be, ...',
      'By consolidating those updates into..., we could...',
      'I’d be happy to pilot this approach for two weeks and...',
    ],
    targetVocabulary: ['uninterrupted', 'focus', 'written', 'pilot', 'feedback'],
    modelResponse:
      'Hi Claire,\n\nI’m writing to propose a small adjustment to our weekly team schedule that could give everyone more uninterrupted focus time. Despite how helpful quick check-ins can be, having two separate status calls on Tuesday and Thursday mornings often breaks up our deepest engineering and design work.\n\nInstead, what if we replaced those two brief calls with a structured written summary posted every Wednesday by noon, while keeping our Friday live review intact? That way, urgent blockers are still flagged early, whereas routine updates stay quick to scan asynchronously.\n\nI’d be happy to draft a simple template and pilot this approach for two weeks so we can gather honest team feedback. Please let me know what you think.\n\nBest regards,\nAlex',
  },
  {
    id: 'write-apx-i2',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Opinion Essay',
    title: 'Why Night Trains Deserve Greater Public Investment',
    scenario:
      'Write a balanced opinion paragraph arguing whether regional governments should invest more in overnight sleeper trains as an alternative to short-haul flights. Include at least one counterpoint.',
    minWords: 100,
    maxWords: 175,
    usefulExpressions: [
      'Although short-haul flights remain faster on paper, ...',
      'Investing in modern sleeper rail offers two clear advantages:',
      'Critics rightly point out that...',
      'Even so, when you weigh long-term benefits against...',
    ],
    targetVocabulary: ['emissions', 'investment', 'convenient', 'although', 'whereas'],
    modelResponse:
      'Although short-haul flights remain faster on paper, expanding overnight sleeper rail networks deserves far stronger public investment. When you factor in airport transfers and security queues, stepping onto a city-center train at ten in the evening and waking up rested at your destination is surprisingly convenient. Equally important, electrified rail cuts per-passenger carbon emissions sharply compared with short domestic flights. Critics rightly point out that modern sleeper carriages are costly to maintain, whereas budget airlines keep upfront fares low. Even so, transparent rail subsidies and unified cross-border booking systems could make night trains both affordable and dependable for everyday travelers.',
  },
  {
    id: 'write-apx-i3',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Reflective Essay',
    title: 'The Value of Learning a Hands-On Tactile Craft',
    scenario:
      'Reflect on why people who spend most of their week working on digital screens often benefit from learning an analog craft such as woodworking, pottery, or hand-bound bookmaking.',
    minWords: 105,
    maxWords: 180,
    usefulExpressions: [
      'After forty hours behind a glowing screen, ...',
      'Unlike software tasks that can be undone with a keystroke, ...',
      'Working directly with physical materials teaches...',
      'Ultimately, practicing a tactile craft restores...',
    ],
    targetVocabulary: ['tactile', 'patience', 'tangible', 'craft', 'attention'],
    modelResponse:
      'After forty hours behind a glowing screen, many knowledge workers feel mentally exhausted despite having nothing physical to hold at the end of the week. Picking up a hands-on craft—whether shaping clay at a wheel or planing cedar wood—offers an immediate tactile counterweight. Unlike software tasks that can be undone with a single keystroke, working with real timber or stoneware demands steady attention and genuine patience. Every smooth bevel or neatly stitched notebook spine delivers tangible evidence of deliberate effort. Ultimately, spending even two quiet hours a week making something with our hands restores calm focus and reminds us that meaningful skill grows slowly.',
  },
  {
    id: 'write-apx-i4',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Cultural Report',
    title: 'How Good Acoustics Transform Everyday Public Spaces',
    scenario:
      'Describe how sound design—quiet materials, natural wood, and soft lighting—affects our mood in cafés, libraries, or transit halls. Suggest two practical improvements for noisy spaces.',
    minWords: 100,
    maxWords: 175,
    usefulExpressions: [
      'We rarely notice the acoustics of a public room until...',
      'Hard concrete and glass surfaces tend to...',
      'Simple architectural adjustments, such as..., can...',
      'Creating calmer acoustic environments benefits...',
    ],
    targetVocabulary: ['acoustics', 'echo', 'timber', 'calm', 'conversation'],
    modelResponse:
      'We rarely notice the acoustics of a public room until a café becomes so loud that we have to shout across a small table. Modern interiors built almost entirely from polished concrete, metal, and bare glass bounce voices back and forth, turning ordinary conversation into exhausting background echo. Fortunately, thoughtful design does not require expensive renovation. Adding slatted timber ceiling panels, woven fabric banners, or upholstered benches absorbs harsh frequencies effortlessly while keeping a space bright and welcoming. Creating calmer acoustic environments benefits older visitors, language learners, and anyone hoping to read or converse without leaving with a headache.',
  },

  // ===================== ADVANCED (C1–C2) — 4 PROMPTS =====================
  {
    id: 'write-apx-a1',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Analytical Essay',
    title: 'Adaptive Reuse vs. Wholesale Urban Redevelopment',
    scenario:
      'Write a tightly argued C1/C2 essay weighing the environmental and cultural merits of adaptive architectural reuse against the housing-supply urgency of new construction. Conclude with a nuanced synthesis.',
    minWords: 140,
    maxWords: 230,
    usefulExpressions: [
      'The debate between architectural preservation and urban expansion is not so much... as...',
      'Adaptive reuse carries an unmistakable ecological edge insofar as...',
      'Yet treating historic streetscapes as untouchable museum dioramas risks...',
      'The most perspicacious municipal policies reconcile these aims by...',
    ],
    targetVocabulary: ['palimpsest', 'continuity', 'embodied', 'perspicacious', 'synthesis'],
    modelResponse:
      'The debate between architectural preservation and urban expansion is not so much a battle between nostalgia and progress as a question of how cities steward both carbon budgets and civic memory. Adaptive reuse carries an unmistakable ecological edge insofar as retrofitting sturdy brick warehouses or timber halls preserves vast stores of embodied carbon that demolition would squander. Equally vital, cities function as living palimpsests whose layered masonry nurtures local stewardship and visual continuity.\n\nYet treating historic streetscapes as untouchable museum dioramas risks pricing younger generations out of transit-rich neighborhoods. When strict blanket bans block modest courtyard infill or upper-story additions, preservation inadvertently fuels suburban sprawl. The most perspicacious municipal policies reconcile these aims by pairing adaptive reuse of landmark structures with thoughtful, human-scale density on underused parking lots—honoring historical continuity without freezing civic life in amber.',
  },
  {
    id: 'write-apx-a2',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Policy Brief',
    title: 'Explanatory Parsimony in Evidence-Based Decision Making',
    scenario:
      'Draft a concise executive brief explaining to organizational leaders why simpler, transparent decision models frequently outperform opaque, over-engineered forecasting systems in volatile environments.',
    minWords: 140,
    maxWords: 225,
    usefulExpressions: [
      'The more variables a forecasting model absorbs, the greater the risk that...',
      'Explanatory parsimony should not be mistaken for...',
      'In volatile environments, transparent heuristics often outperform...',
      'Consequently, leadership teams would be well advised to insist on...',
    ],
    targetVocabulary: ['parsimony', 'overfitting', 'assumptions', 'heuristic', 'resilient'],
    modelResponse:
      'When strategic uncertainty rises, executive teams instinctively request ever more intricate forecasting dashboards. Yet the more variables a historical model absorbs, the greater the risk of overfitting—mistaking transient statistical noise for durable market mechanics. Once external shocks arrive, finely tuned black-box projections often degrade abysmally.\n\nExplanatory parsimony should not be mistaken for intellectual laziness or oversimplification. Rather, leaning toward leaner, transparent models forces analysts to surface every core assumption explicitly so stakeholders can stress-test failure modes in plain language. In genuinely volatile environments, resilient heuristics grounded in three or four verifiable drivers consistently outperform opaque projections padded with marginal indicators. Consequently, leadership teams would be well advised to insist on clear, testable reasoning before approving capital commitments—rewarding analytical clarity all the more for its disciplined restraint.',
  },
  {
    id: 'write-apx-a3',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Editorial Column',
    title: 'In Defense of Calm, Distraction-Free Digital Craft',
    scenario:
      'Write a polished opinion column examining how calm, offline-capable tools foster deeper reading and language retention compared with notification-heavy platforms designed around short-term engagement.',
    minWords: 140,
    maxWords: 230,
    usefulExpressions: [
      'Seldom does a flashing alert deepen genuine comprehension...',
      'Much of modern software treats user attention not as a finite trust, but as...',
      'By contrast, calm typography and offline reliability...',
      'What endures in education is not so much... as...',
    ],
    targetVocabulary: ['equanimity', 'typography', 'superfluous', 'retention', 'restraint'],
    modelResponse:
      'Seldom does a flashing notification badge deepen genuine comprehension. Yet much of modern educational software treats human attention not as a finite civic trust, but as a metric to be nudged through relentless streaks, pop-ups, and artificial urgency. Learners leave such sessions feeling busy while retaining surprisingly little nuance.\n\nBy contrast, software shaped with editorial restraint—generous reading margins, pellucid typography, and instant offline reliability—invites intellectual equanimity. When superfluous visual clutter disappears, working memory can devote itself wholly to listening cadence, subtle grammar distinctions, and reflective writing. What endures in serious self-study is not so much gamified noise as a quiet, dependable studio you genuinely look forward to opening each morning. In a noisy digital decade, restraint has become the rarest and most respectful form of craftsmanship.',
  },
  {
    id: 'write-apx-a4',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Linguistic Commentary',
    title: 'Should Global English Ever Adopt Phonetic Spelling Reform?',
    scenario:
      'Write an incisive commentary explaining why proposals to simplify English spelling keep reappearing—and why the global diversity of English accents makes uniform phonetic spelling paradoxically impractical.',
    minWords: 140,
    maxWords: 230,
    usefulExpressions: [
      'At first glance, English orthography appears to be...',
      'Viewed through a diachronic lens, however, silent letters often...',
      'The decisive impediment to phonetic reform lies in...',
      'Paradoxically, therefore, historical spelling serves as...',
    ],
    targetVocabulary: ['orthography', 'diachronic', 'etymology', 'accent', 'paradoxically'],
    modelResponse:
      'At first glance, English orthography appears to be an exasperating maze of silent consonants and unpredictable vowels. Every generation, well-meaning reformers urge simplifying words like "though" or "receipt" so spelling mirrors speech directly. Viewed through a diachronic lens, however, those irregular forms are rarely sheer caprice: they preserve visible links across etymological families—connecting "sign" to "signature" and "muscle" to "muscular"—that phonetic respelling would sever overnight.\n\nThe decisive impediment to reform, however, lies in the sheer pluralism of global English. Because fluent speakers in Edinburgh, Lagos, Sydney, and Toronto pronounce identical vowels quite differently, no single phonetic blueprint could avoid privileging one regional accent over dozens of others. Paradoxically, therefore, English’s quirky historical spelling serves as an impartial visual bridge, allowing hundreds of millions of diverse speakers to read one shared printed page without friction.',
  },
];
