import type { WritingPrompt } from '../types';

export const ULTRA_WRITING_PROMPTS: WritingPrompt[] = [
  // ===================== BEGINNER (A1–A2) — 5 PROMPTS =====================
  {
    id: 'write-ult-b1',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Travel Postcard',
    title: 'A Sunny Postcard From a Coastal Town',
    scenario:
      'Imagine you are spending a relaxing three-day trip in a seaside town. Write a cheerful postcard to a close friend describing the weather, one local meal you tried, and what you plan to do tomorrow.',
    minWords: 55,
    maxWords: 115,
    usefulExpressions: [
      'Greetings from sunny...',
      'The weather has been warm and...',
      'Yesterday evening I tried...',
      'Tomorrow I am going to...',
    ],
    targetVocabulary: ['breeze', 'harbor', 'delicious', 'ferry', 'miss'],
    modelResponse:
      'Hi Sam, Greetings from sunny Port Haven! I arrived on Thursday afternoon and immediately fell in love with the quiet cobblestone streets. The weather has been warm with a gentle sea breeze every evening. Yesterday I walked along the harbor and tried fresh grilled fish with lemon and roasted potatoes—it was delicious! Tomorrow I am going to take the morning ferry to the nearby lighthouse island and read by the water. I bought a tiny hand-painted mug for you as a souvenir. Wish you were here!',
  },
  {
    id: 'write-ult-b2',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Short Biography',
    title: 'Someone Who Inspires You',
    scenario:
      'Write a short paragraph about a family member, teacher, or neighbor you admire. Explain who they are, describe two positive qualities they have, and share one small thing they taught you.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'One person I truly admire is...',
      'What makes them special is...',
      'Whenever someone needs help, they...',
      'From them, I learned how to...',
    ],
    targetVocabulary: ['patient', 'cheerful', 'advice', 'kindness', 'always'],
    modelResponse:
      'One person I truly admire is my grandfather, who spent forty years working as a neighborhood carpenter. Even at seventy-five, he stays cheerful, curious, and remarkably patient with everyone around him. What makes him special is how calmly he listens before giving thoughtful advice. Whenever a neighbor has a wobbly chair or a squeaky door, he happily walks over with his wooden toolbox. From him, I learned how to take pride in small details and never rush through careful work.',
  },
  {
    id: 'write-ult-b3',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Helpful Message',
    title: 'Giving Directions to Your Favorite Park or Library',
    scenario:
      'A new classmate wants to visit your favorite quiet park or neighborhood library. Write a clear, friendly message explaining how to get there from the main train station and why you like it.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'It is super easy to find from...',
      'Walk straight ahead until you see...',
      'Turn left right past the...',
      'You can’t miss it because...',
    ],
    targetVocabulary: ['crosswalk', 'straight', 'past', 'quiet', 'corner'],
    modelResponse:
      'Hi Lin! Cedar Hill Library is super easy to find from the central train station. When you exit the main doors, cross the street at the crosswalk and walk straight ahead for three blocks. Turn left right past the yellow corner bakery and continue along the tree-lined street for two minutes. You can’t miss the library because it has a wide glass entrance and wooden benches outside. I love studying on the second floor—it is bright, quiet, and overlooks the rose garden!',
  },
  {
    id: 'write-ult-b4',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Practical Email',
    title: 'Rescheduling a Study Session Politely',
    scenario:
      'You have a minor cold and cannot meet your English study partner on Wednesday evening. Write a polite short email apologizing, explaining briefly, and suggesting two new times later in the week.',
    minWords: 55,
    maxWords: 115,
    usefulExpressions: [
      'I’m so sorry for the short notice, but...',
      'Would it be possible to move our session to...?',
      'Either Friday afternoon or Saturday morning works...',
      'Thanks so much for understanding!',
    ],
    targetVocabulary: ['apologize', 'reschedule', 'sore', 'available', 'convenient'],
    modelResponse:
      'Hi Claire, I’m so sorry for the short notice, but I woke up with a sore throat today and think I should rest at home tonight. I apologize for changing our plans right before Wednesday’s speaking session. Would it be possible to reschedule for later this week? Either Friday at five o’clock or Saturday morning around ten works well for me. Please let me know which time is more convenient for you. Thanks so much for understanding, and see you soon!',
  },
  {
    id: 'write-ult-b5',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Mini Recipe & Memory',
    title: 'A Simple Comfort Dish You Love Cooking',
    scenario:
      'Describe a quick, comforting meal or drink you enjoy preparing at home. List the key ingredients, explain two or three simple steps using imperative verbs, and say when you like to make it.',
    minWords: 65,
    maxWords: 125,
    usefulExpressions: [
      'Whenever the weather turns chilly, I love making...',
      'First, warm a little... in a skillet...',
      'Next, add... and let it simmer for...',
      'Serve it hot with...',
    ],
    targetVocabulary: ['skillet', 'simmer', 'garlic', 'fresh', 'cozy'],
    modelResponse:
      'Whenever the weather turns chilly, I love making creamy roasted tomato soup with toasted sourdough. All you need are ripe tomatoes, two cloves of garlic, olive oil, vegetable broth, and fresh basil leaves. First, warm a spoonful of olive oil in a heavy pot and soften the chopped garlic gently. Next, add the tomatoes and broth, and let everything simmer quietly for twenty minutes before blending it smooth. Serve it hot with crunchy toast—it feels cozy and restores your energy immediately.',
  },

  // ===================== INTERMEDIATE (B1–B2) — 5 PROMPTS =====================
  {
    id: 'write-ult-i1',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Workplace Proposal',
    title: 'Proposing a Focus-Hour Policy for Your Team',
    scenario:
      'Write a persuasive internal memo to your manager suggesting two "No-Meeting Focus Mornings" per week. Explain the current problem with constant interruptions, outline how the trial would work, and highlight two measurable benefits.',
    minWords: 110,
    maxWords: 190,
    usefulExpressions: [
      'Over the past quarter, our team has noticed...',
      'To address this bottleneck, I propose piloting...',
      'During these protected hours, colleagues would...',
      'After four weeks, we could evaluate success by...',
    ],
    targetVocabulary: ['streamline', 'bottleneck', 'feasible', 'delegate', 'milestone'],
    modelResponse:
      'Subject: Proposal for a Four-Week Focus-Morning Pilot\n\nHi Jordan, Over the past quarter, our team has noticed that fragmented morning calendars make deep project work increasingly difficult. Switching between brief check-ins creates a subtle bottleneck that pushes complex writing and design tasks late into the afternoon. To address this, I propose piloting two "No-Meeting Focus Mornings" every Tuesday and Thursday from nine until noon. During these protected hours, colleagues would pause non-urgent messages and handle routine updates asynchronously, while keeping an urgent support channel open for clients. This schedule is completely feasible without delaying client milestones. After four weeks, we could evaluate success by comparing on-time delivery rates and surveying team burnout levels. I would be glad to draft a brief rollout checklist if you agree.',
  },
  {
    id: 'write-ult-i2',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Customer Complaint Email',
    title: 'Requesting a Fair Resolution for a Delayed Order',
    scenario:
      'An online bookstore shipped your hardcover order ten days late, and one book arrived with a damaged spine. Write a calm, firm, and polite email describing the issue, citing your order details, and stating the exact remedy you expect.',
    minWords: 100,
    maxWords: 175,
    usefulExpressions: [
      'I am writing regarding order #..., placed on...',
      'Unfortunately, not only did the parcel arrive..., but...',
      'I have attached two photographs showing...',
      'I would appreciate either a replacement copy or...',
    ],
    targetVocabulary: ['damaged', 'delay', 'refund', 'prompt', 'appreciate'],
    modelResponse:
      'Dear Customer Care Team, I am writing regarding order #48219, which I placed on October 4 with express three-day shipping. Unfortunately, not only did the parcel arrive ten days past the promised delivery date, but the hardcover atlas inside arrived with a torn spine due to thin packaging. I have attached two clear photographs showing both the crushed corner of the box and the damaged cover. Because I have always enjoyed ordering from your shop in the past, I trust we can resolve this smoothly. I would appreciate a prompt replacement copy shipped at no extra cost—or a full refund for the damaged book and express shipping fee—within five business days. Thank you for your help.',
  },
  {
    id: 'write-ult-i3',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Opinion Essay',
    title: 'Should Historic City Centers Ban Private Cars?',
    scenario:
      'Write a balanced short essay exploring whether historic downtown districts should become car-free pedestrian zones. Present one strong argument in favor, acknowledge one practical concern, and state your reasoned conclusion.',
    minWords: 120,
    maxWords: 200,
    usefulExpressions: [
      'Converting historic quarters into pedestrian zones has sparked...',
      'Supporters rightly point out that...',
      'At the same time, critics raise a valid concern regarding...',
      'Provided cities pair restrictions with..., the long-term gains...',
    ],
    targetVocabulary: ['pedestrian', 'accessible', 'emissions', 'compromise', 'revitalize'],
    modelResponse:
      'Converting historic downtown quarters into car-free pedestrian zones has sparked lively debate across growing cities. Supporters rightly point out that removing private vehicles lowers air emissions, cuts street noise dramatically, and revitalizes independent shops and cafés as foot traffic rises. Narrow cobblestone streets were never engineered for modern SUVs, and reclaiming them creates safer spaces for families and cyclists. At the same time, critics raise a valid concern regarding accessibility for older residents, delivery vans, and commuters from outer suburbs with sparse bus connections. A thoughtful compromise resolves most of these objections: cities can allow early-morning delivery windows, issue disability access permits, and invest in frequent electric shuttles before restricting private cars. Provided municipalities pair traffic bans with reliable public transit, car-free centers clearly enhance urban life.',
  },
  {
    id: 'write-ult-i4',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Cover Letter Excerpt',
    title: 'Applying for an International Volunteer Fellowship',
    scenario:
      'Write a compelling short motivation letter applying for a summer community library or coastal conservation fellowship. Highlight one relevant skill, explain why the mission resonates with you, and close warmly.',
    minWords: 110,
    maxWords: 185,
    usefulExpressions: [
      'I am excited to apply for the...',
      'Over the past two years, I have developed...',
      'What draws me most to your organization is...',
      'I would welcome the opportunity to contribute...',
    ],
    targetVocabulary: ['authentic', 'collaborate', 'biodiversity', 'tangible', 'enthusiastic'],
    modelResponse:
      'Dear Selection Committee, I am excited to apply for the Summer Coastal Conservation Fellowship in Bergen. Over the past two years, I have organized neighborhood clean-up walks and designed bilingual trail guides that help visitors understand local wetland biodiversity. Through those projects, I learned how to collaborate calmly with volunteers of all ages and turn complex ecological data into tangible everyday habits. What draws me most to your organization is its commitment to authentic community education rather than top-down lecturing. Spending eight weeks supporting habitat monitoring and leading weekend workshops aligns closely with my long-term goals in environmental communication. I would welcome the opportunity to contribute my energy, meticulous planning skills, and enthusiasm to your summer team.',
  },
  {
    id: 'write-ult-i5',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Personal Reflection',
    title: 'A Mistake That Taught You Something Valuable',
    scenario:
      'Tell the story of a small real-life or study mistake that initially embarrassed or frustrated you, yet ultimately improved how you approach work or learning. Use varied narrative tenses.',
    minWords: 110,
    maxWords: 190,
    usefulExpressions: [
      'A few years ago, I used to believe that...',
      'By the time I realized what had happened...',
      'Looking back, I’m actually grateful because...',
      'Since that afternoon, I have made it a habit to...',
    ],
    targetVocabulary: ['overlook', 'mindset', 'reluctant', 'rehearsed', 'humbling'],
    modelResponse:
      'Two years ago, I used to believe that reading grammar tables silently was enough to prepare for an English interview. When I joined an online panel with three international colleagues, however, I froze on a simple follow-up question because I had never practiced speaking those phrases aloud. By the time I stumbled through a half-finished reply, my face felt warm and I wished I had rehearsed out loud earlier. Although that afternoon felt humbling, looking back I am genuinely grateful for it. It dismantled my shy mindset and pushed me to spend ten minutes every morning shadowing real talks. Since then, speaking feels spontaneous rather than stressful—proof that an awkward slip can become a turning point.',
  },

  // ===================== ADVANCED (C1–C2) — 5 PROMPTS =====================
  {
    id: 'write-ult-a1',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Policy Brief',
    title: 'Evaluating Right-to-Repair Legislation for Consumer Electronics',
    scenario:
      'Draft a crisp executive policy brief weighing the economic and ecological case for mandatory right-to-repair laws. Address manufacturer concerns about safety or intellectual property and propose a pragmatic regulatory framework.',
    minWords: 150,
    maxWords: 260,
    usefulExpressions: [
      'A growing body of lifecycle audits suggests that...',
      'Manufacturers frequently contend that open repair threatens...',
      'Compelling though these safety caveats appear...',
      'A balanced statutory framework would stipulate that...',
    ],
    targetVocabulary: ['precedent', 'stipulate', 'curtail', 'feasible', 'entrench'],
    modelResponse:
      'A growing body of lifecycle audits suggests that premature hardware obsolescence—driven by glued batteries, proprietary fasteners, and withheld diagnostic manuals—accounts for a disproportionate share of global electronic waste. Extending average laptop and smartphone lifespans by merely two years would sharply curtail raw mineral extraction and consumer household spending alike. Manufacturers frequently contend that mandatory open repair threatens product waterproofing, battery safety, and proprietary intellectual property. Compelling though these safety caveats appear on the surface, independent automotive and medical-device markets already set a clear precedent proving that certified third-party repair need not compromise engineering standards. Rather than entrenching closed service monopolies, a balanced statutory framework should stipulate three straightforward obligations: standardized spare-part availability for five years, transparent repairability scores at point of sale, and fair licensing of diagnostic schematics to accredited local technicians. Such pragmatic safeguards align commercial innovation with genuine ecological stewardship.',
  },
  {
    id: 'write-ult-a2',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Op-Ed Column',
    title: 'In Defense of Boredom and Unstructured Quiet Time',
    scenario:
      'Write a polished newspaper op-ed arguing that filling every idle minute—queues, train rides, coffee breaks—with algorithmic feeds quietly erodes creativity and self-reflection. Use strong rhetorical balance and vivid phrasing.',
    minWords: 150,
    maxWords: 260,
    usefulExpressions: [
      'Rarely in human history has stillness been so systematically...',
      'Whenever a three-minute gap opens in our schedule...',
      'Yet cognitive research reminds us that...',
      'Reclaiming modest pockets of boredom is not nostalgia; rather...',
    ],
    targetVocabulary: ['ephemeral', 'pernicious', 'serendipity', 'curtail', 'resilient'],
    modelResponse:
      'Rarely in human history has everyday stillness been so systematically engineered out of existence. Whenever a three-minute gap opens in our schedule—waiting for a kettle to boil or riding two stops on a tram—muscle memory reaches straight for an infinite scroll of ephemeral clips. On the surface, banishing dullness looks like a harmless triumph of convenience. Yet cognitive neuroscientists remind us that idle mind-wandering performs essential background labor: consolidating memory, connecting distant ideas, and letting half-formed creative insights rise into awareness. Filling every quiet seam with restless novelty exerts a subtle, pernicious tax on both originality and emotional calm. Reclaiming modest pockets of unstructured boredom is not sentimental nostalgia; rather, it is the fertile soil where serendipity and resilient concentration grow. Leave your headphones coiled in your pocket for one morning walk this week—you may be startled by how lucid your own thoughts sound once the noise recedes.',
  },
  {
    id: 'write-ult-a3',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Academic Abstract & Critique',
    title: 'Evaluating Bilingual Immersion vs. Explicit Grammar Instruction',
    scenario:
      'Write an academic commentary comparing pure communicative immersion with structured grammar coaching for adult language learners. Maintain measured scholarly hedging, smooth nominalization, and clear logical transitions.',
    minWords: 150,
    maxWords: 250,
    usefulExpressions: [
      'For decades, second-language pedagogy has oscillated between...',
      'Empirical classroom studies increasingly suggest that...',
      'Crucially, explicit structural awareness need not...',
      'Taken together, these findings point toward...',
    ],
    targetVocabulary: ['cogent', 'bolster', 'salient', 'to the exclusion of', 'recalibrate'],
    modelResponse:
      'For decades, second-language pedagogy has oscillated between two rival camps: traditional rule-heavy drills on one extreme and pure, unguided conversational immersion on the other. Empirical classroom studies increasingly suggest that adult learners rarely thrive when either method is pursued to the exclusion of the other. While rich auditory and textual immersion builds natural collocation instincts and rhythmic fluency, adults who rely solely on osmosis often plateau around intermediate accuracy, overlooking salient morphological cues such as subtle tense backshifting or article nuance. Crucially, explicit structural awareness need not devolve into dry memorization; brief, cogent grammar explanations paired immediately with contextual retrieval actively bolster noticing during subsequent reading and listening. Taken together, these findings urge educators to recalibrate curricula around an integrated model—one that pairs high-volume authentic exposure with concise, timely structural feedback.',
  },
  {
    id: 'write-ult-a4',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Executive Memo',
    title: 'Navigating an Unexpected Supply-Chain Disruption Transparently',
    scenario:
      'As Operations Lead, write an executive briefing to senior stakeholders addressing a three-week port delay affecting your autumn product release. Present the root cause candidly, outline two contingency options with trade-offs, and recommend a decisive course of action.',
    minWords: 150,
    maxWords: 250,
    usefulExpressions: [
      'Following verified confirmation from our maritime carrier...',
      'Rather than obfuscate the schedule impact, we recommend...',
      'Two viable contingencies merit immediate review...',
      'On balance, Option B offers the most prudent...',
    ],
    targetVocabulary: ['candid', 'contingency', 'unequivocal', 'mitigate', 'obfuscate'],
    modelResponse:
      'Subject: Q4 Launch Schedule — Port Congestion Mitigation Plan\n\nFollowing verified confirmation from our maritime carrier this morning, regional dock congestion will delay primary hardware arrival by approximately eighteen days. Rather than obfuscate the schedule impact or risk uneven regional availability, we recommend an unequivocal update to retail partners within forty-eight hours. Two viable contingencies merit immediate review. Option A shifts twenty percent of inventory to air freight to hold the October 15 date, though freight surcharges would compress quarterly margin by nine points. Option B resets the unified launch to November 3, preserves full margin, and opens a transparent pre-order window backed by a complimentary accessory credit for early buyers. On balance, Option B offers the most prudent trade-off: candid communication protects brand trust far more reliably than rushed partial fulfillment. Pending executive sign-off by Thursday noon, Customer Care will distribute partner briefs immediately.',
  },
  {
    id: 'write-ult-a5',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Cultural Essay',
    title: 'Why Physical Public Libraries Endure in an Era of Infinite Downloads',
    scenario:
      'Write a refined cultural essay reflecting on why civic public libraries remain vital social infrastructure even when millions of books are downloadable in seconds.',
    minWords: 150,
    maxWords: 250,
    usefulExpressions: [
      'Predictably enough, early internet futurists assumed that...',
      'Yet to measure a library solely by book circulation is to miss...',
      'Equally indispensable is its status as...',
      'In a commercialized urban landscape, few institutions...',
    ],
    targetVocabulary: ['bellwether', 'catalyst', 'pellucid', 'ameliorate', 'altruistic'],
    modelResponse:
      'Predictably enough, early internet futurists assumed that instant e-book downloads would quietly render municipal libraries obsolete. Yet to measure a public library solely by physical book circulation is to miss its deeper civic architecture. Across diverse neighborhoods, branch libraries serve as a bellwether of democratic health—rare indoor commons where retirees, students, job seekers, and curious toddlers coexist without any expectation of purchasing a single coffee. Equally indispensable is their role as a catalyst for serendipity and equal footing: free high-speed access, quiet study tables, language circles, and knowledgeable librarians ameliorate widening digital divides every afternoon. In an increasingly commercialized urban landscape, few institutions embody such quiet, altruistic permanence. Screens may deliver information faster, yet it is the shared sunlit room—filled with attentive strangers turning pages—that reminds a city how to think together.',
  },
];
