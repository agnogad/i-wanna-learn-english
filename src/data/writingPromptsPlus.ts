import type { WritingPrompt } from '../types';

export const PLUS_WRITING_PROMPTS: WritingPrompt[] = [
  // ===================== BEGINNER (A1–A2) =====================
  {
    id: 'write-p-b1',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Travel Postcard',
    title: 'A Sunny Day in a New City',
    scenario:
      'You are visiting a new city for the weekend. Write a short, cheerful postcard to a friend describing the weather, one landmark or street you visited, and what you ate for lunch.',
    minWords: 50,
    maxWords: 110,
    usefulExpressions: [
      'Greetings from...',
      'The weather here has been...',
      'This morning, I walked around...',
      'I wish you were here to try...',
    ],
    targetVocabulary: ['weather', 'walked', 'delicious', 'view', 'tomorrow'],
    modelResponse:
      'Greetings from Lisbon! The weather here has been bright and warm all weekend. This morning, I walked around the old hilltop neighborhood and took photos of the colorful tiled houses. For lunch, I stopped at a small corner café and had grilled fish with fresh salad—it was truly delicious. From the terrace, the view over the river looked unforgettable. Tomorrow I plan to ride the yellow tram before heading home. Wish you were here!',
  },
  {
    id: 'write-p-b2',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Polite Message',
    title: 'Exchanging a Jacket Size',
    scenario:
      'You bought a rain jacket online, and it arrived in great condition, but the sleeves feel slightly tight. Write a polite message to customer support asking to exchange it for the next size up.',
    minWords: 55,
    maxWords: 120,
    usefulExpressions: [
      'Hello, I recently ordered...',
      'The quality looks great, however...',
      'Could I please exchange it for...',
      'Thank you very much for your help.',
    ],
    targetVocabulary: ['order', 'comfortable', 'exchange', 'receipt', 'helpful'],
    modelResponse:
      'Hello, I recently ordered a navy rain jacket from your shop (Order #4821). It arrived on time and the quality looks great, however the medium feels slightly tight across my shoulders. I would be much more comfortable in a large. Could I please exchange it for the next size up? I still have the original tags and digital receipt ready. Thank you very much for your helpful service, and I look forward to your reply.',
  },
  {
    id: 'write-p-b3',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Short Review',
    title: 'Recommending a Favorite Film or Series',
    scenario:
      'A classmate asked for a film or TV series to watch in English this weekend. Write a brief recommendation naming the title, describing the basic story without spoilers, and explaining why it is enjoyable.',
    minWords: 60,
    maxWords: 125,
    usefulExpressions: [
      'If you have free time this weekend, I recommend...',
      'The story follows...',
      'What makes it special is...',
      'The dialogue is easy to follow because...',
    ],
    targetVocabulary: ['recommend', 'characters', 'story', 'clear', 'ending'],
    modelResponse:
      'If you have free time this weekend, I recommend watching Paddington. The story follows a polite young bear from Peru who moves to London and looks for a warm family home. What makes it special is the gentle humor and the kind, memorable characters. It is also wonderful for English learners because the British dialogue is clear and expressive. Even without spoiling the ending, I can promise it will leave you smiling.',
  },

  // ===================== INTERMEDIATE (B1–B2) =====================
  {
    id: 'write-p-i1',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Workplace Proposal',
    title: 'Proposing a Flexible Quiet-Morning Hour',
    scenario:
      'Write a concise email to your team lead proposing a daily 90-minute "no-meeting" focus block each morning. Explain the current productivity challenge, how the trial would work, and how you will measure success after two weeks.',
    minWords: 100,
    maxWords: 180,
    usefulExpressions: [
      'I am writing to propose a brief two-week trial...',
      'At present, frequent morning check-ins make it harder to...',
      'To keep communication seamless, we could...',
      'At the end of the trial, we can review...',
    ],
    targetVocabulary: ['focus', 'interruptions', 'trial', 'schedule', 'measure'],
    modelResponse:
      'Hi Claire, I am writing to propose a brief two-week trial of a daily quiet focus block from 9:00 to 10:30 AM. At present, frequent morning notifications and ad-hoc check-ins create constant interruptions, making it harder to finish deep design and writing work before noon. Under this trial, routine status updates would shift to a short asynchronous summary, while urgent client issues would still get immediate replies. To keep our schedule transparent, everyone could mark the block on the shared calendar. At the end of two weeks, we can measure turnaround times and gather honest team feedback to decide whether the habit is worth keeping.',
  },
  {
    id: 'write-p-i2',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Opinion Column',
    title: 'Are Audio Books Really "Reading"?',
    scenario:
      'Some readers argue that listening to an audiobook is not the same as reading a printed page, while others swear by audio during commutes. Write a balanced opinion piece weighing both perspectives and stating your own conclusion.',
    minWords: 110,
    maxWords: 195,
    usefulExpressions: [
      'People often debate whether...',
      'On one hand, printed pages allow readers to...',
      'On the other hand, well-narrated audiobooks...',
      'Ultimately, both formats serve...',
    ],
    targetVocabulary: ['perspective', 'attention', 'commute', 'retention', 'complement'],
    modelResponse:
      'People often debate whether listening to an audiobook truly counts as reading. On one hand, printed pages allow readers to control their own pace, underline nuanced phrasing, and pause to reflect on dense arguments—habits that noticeably support careful retention. On the other hand, well-narrated audiobooks transform an ordinary morning commute into immersive storytelling and help language learners absorb natural stress and rhythm. Rather than treating the two formats as rivals, it makes more sense to view them as allies. Each perspective highlights a real strength: print rewards analytical attention, while audio keeps curiosity alive during busy weeks. Ultimately, both formats complement each other beautifully.',
  },
  {
    id: 'write-p-i3',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Book Reflection',
    title: 'A Habit Change That Stuck',
    scenario:
      'Describe a small everyday habit you successfully changed (such as reading before bed, walking after lunch, or studying English in short bursts). Explain what used to get in the way and what practical tweak finally made the routine stick.',
    minWords: 100,
    maxWords: 185,
    usefulExpressions: [
      'For a long time, I struggled to...',
      'The turning point came when I realized...',
      'Instead of aiming for perfection, I started...',
      'Looking back, the biggest difference has been...',
    ],
    targetVocabulary: ['consistent', 'obstacle', 'adjust', 'momentum', 'rewarding'],
    modelResponse:
      'For a long time, I struggled to keep a consistent evening reading routine. Whenever I planned to read for a full hour, fatigue became an immediate obstacle and I reached for my phone instead. The turning point came when I realized my target was simply too ambitious for tired weeknights. I decided to adjust the rule: just five pages after brushing my teeth, with my phone charging in another room. That tiny threshold removed all friction and quickly built real momentum. Most nights I happily read twenty pages without forcing myself. Looking back, the biggest difference has been discovering how rewarding small, repeatable wins feel.',
  },

  // ===================== ADVANCED (C1–C2) =====================
  {
    id: 'write-p-a1',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Policy Brief',
    title: 'Expanding Urban Tree Canopies Against Summer Heat',
    scenario:
      'Draft a concise policy brief urging your municipal council to prioritize street-tree corridors in dense asphalt neighborhoods. Balance upfront maintenance costs against measurable long-term cooling, storm-water, and public-health returns.',
    minWords: 140,
    maxWords: 230,
    usefulExpressions: [
      'Empirical urban-climate studies consistently demonstrate...',
      'While municipal budgets rightly scrutinize upfront upkeep...',
      'Targeted canopy investment mitigates...',
      'A phased five-year corridor plan would yield...',
    ],
    targetVocabulary: ['mitigate', 'infrastructure', 'equitable', 'upkeep', 'resilience'],
    modelResponse:
      'Empirical urban-climate studies consistently demonstrate that dense, paved districts experience summer surface temperatures up to six degrees higher than tree-lined neighborhoods only blocks away. While municipal budgets rightly scrutinize the upfront upkeep of pruning and irrigation, treating street trees merely as ornamental greenery overlooks their value as essential civic infrastructure. Targeted canopy investment helps mitigate peak cooling demand on local power grids, absorbs heavy stormwater runoff before drains overflow, and encourages year-round walking among older residents. Crucially, prioritizing historically underserved transit corridors ensures more equitable climate resilience across the entire city. A phased five-year planting and soil-trench plan, paired with native drought-tolerant species, would yield measurable public-health and energy savings well within a decade.',
  },
  {
    id: 'write-p-a2',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Critical Essay',
    title: 'Why Friction Still Matters in Creative Craft',
    scenario:
      'Modern digital tools promise instant, frictionless creation—one click for polished slides, summaries, or artwork. Write a thoughtful essay exploring when removing friction genuinely liberates us, and when constructive struggle remains vital for original thought.',
    minWords: 150,
    maxWords: 245,
    usefulExpressions: [
      'Convenience is rarely neutral; it quietly reshapes...',
      'Eliminating mechanical drudgery unquestionably frees...',
      'Yet cognitive resistance often serves as...',
      'The challenge for thoughtful practitioners is discerning...',
    ],
    targetVocabulary: ['friction', 'discernment', 'originality', 'effortless', 'cultivate'],
    modelResponse:
      'Convenience is rarely neutral; it quietly reshapes what we notice and what we value. Eliminating mechanical drudgery—formatting citations, resizing layouts, or sorting raw tables—unquestionably frees mental bandwidth for higher-order work. Yet when every stage of drafting becomes effortless, something subtle can vanish along with the struggle. Constructive friction often serves as an honest diagnostic mirror: wrestling with an awkward paragraph forces a writer to discover whether an underlying idea is actually coherent. Without that pause, polished surfaces can mask thin reasoning and erode genuine originality. The challenge for thoughtful practitioners is not rejecting speed out of nostalgia, but exercising discernment—automating repetitive overhead while deliberately choosing to cultivate slow, unhurried judgment where craft truly counts.',
  },
  {
    id: 'write-p-a3',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Executive Email',
    title: 'Resetting Expectations on a Delayed Launch',
    scenario:
      'An independent security audit uncovered two edge-case bugs three days before a major software release. Write a poised, transparent email to key enterprise stakeholders explaining why pushing the launch back by one week protects their teams, outlining clear milestones, and preserving trust.',
    minWords: 135,
    maxWords: 225,
    usefulExpressions: [
      'In keeping with our commitment to reliability...',
      'Rather than shipping a workaround that could...',
      'Here is our concrete verification timeline...',
      'I appreciate your candor and partnership as we...',
    ],
    targetVocabulary: ['transparency', 'remediate', 'milestone', 'compromise', 'confidence'],
    modelResponse:
      'Dear Partners, In keeping with our commitment to reliability and transparency, I am writing to share an update on Thursday’s scheduled release. During final third-party verification, our auditors identified two subtle edge cases affecting offline data sync under high load. Rather than shipping a hasty workaround that could compromise your teams’ Monday workflows, we have decided to move general availability by seven days to next Thursday. Our engineers have already isolated both root causes and will remediate and re-verify the patch by Monday afternoon, followed by a 48-hour staging soak milestone. You will receive a concise status update every afternoon at 4:00 PM until sign-off. Thank you for your patience and partnership—taking one disciplined week now ensures you launch with complete confidence.',
  },
];
