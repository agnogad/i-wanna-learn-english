import type { WritingPrompt } from '../types';

export const HORIZON_WRITING_PROMPTS: WritingPrompt[] = [
  // ===================== BEGINNER (A1–A2) =====================
  {
    id: 'write-hor-b1',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Practical Email',
    title: 'Requesting a Refund or Exchange for a Damaged Order',
    scenario:
      'You ordered a desk lamp online, and the glass shade arrived cracked. Write a polite, clear customer-service email with your order number, a brief description of the issue, and whether you prefer a replacement or refund.',
    minWords: 55,
    maxWords: 120,
    usefulExpressions: [
      'I am writing regarding order number...',
      'Unfortunately, the item arrived with...',
      'I have attached a clear photo of...',
      'Could you please arrange a replacement or...',
    ],
    targetVocabulary: ['order', 'damaged', 'receipt', 'replacement', 'refund'],
    modelResponse:
      'Hello Customer Support Team, I am writing regarding order number #48219, which I received yesterday. Unfortunately, the ceramic desk lamp arrived with a cracked glass shade inside the box. I have attached a photo of the damaged part along with my digital receipt. Since I really like the design, could you please arrange a free replacement shade, or issue a full refund if it is out of stock? Thank you for your prompt help.',
  },
  {
    id: 'write-hor-b2',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Workplace Note',
    title: 'Confirming a Visit & Directions with a New Colleague',
    scenario:
      'A colleague from another city is visiting your office for the first time next Tuesday. Write a friendly message confirming the meeting time, explaining how to walk from the train station, and asking if they want to grab lunch nearby.',
    minWords: 60,
    maxWords: 125,
    usefulExpressions: [
      'I am looking forward to welcoming you on...',
      'When you leave the station, walk across...',
      'Our building entrance is right next to...',
      'Would you like to join me for lunch...',
    ],
    targetVocabulary: ['confirm', 'colleague', 'across', 'entrance', 'lunch'],
    modelResponse:
      'Hi Claire, I just wanted to confirm our meeting next Tuesday at ten o’clock at the central studio. When you exit the main train station, walk straight across the stone plaza and pass through the quiet book arcade. Our building entrance is right next to the corner pharmacy, on the third floor. After our morning review, would you like to join me for lunch at a reliable local café nearby? Safe travels!',
  },

  // ===================== INTERMEDIATE (B1–B2) =====================
  {
    id: 'write-hor-i1',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Executive Memo',
    title: 'Proposing a Workflow Improvement to Your Manager',
    scenario:
      'Manual weekly status spreadsheets are creating a bottleneck for your team. Write a concise workplace memo proposing a simpler shared dashboard, highlighting expected time savings, and suggesting a two-week pilot.',
    minWords: 100,
    maxWords: 190,
    usefulExpressions: [
      'Over the past quarter, our team has noticed...',
      'Compared with our current manual process...',
      'It might be worth running a two-week pilot...',
      'This change would streamline... without adding overhead.',
    ],
    targetVocabulary: ['bottleneck', 'streamline', 'feasible', 'benchmark', 'stakeholder'],
    modelResponse:
      'Subject: Proposal to Streamline Weekly Project Reporting\n\nHi Martin, over the past quarter, compiling our Friday status spreadsheets has become a noticeable bottleneck, consuming roughly four hours per team lead each week. Compared with our current manual routine, a shared template dashboard appears far more transparent and nearly twice as fast to update. It might be worth running a feasible two-week pilot with our design and operations squads, using last month’s reporting hours as our benchmark. Every key stakeholder would still receive a concise Friday summary, while teams recover valuable focus time for client deliverables. Let me know if you would like me to prepare a quick prototype before Wednesday’s sync.',
  },
  {
    id: 'write-hor-i2',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Cover Letter Opening',
    title: 'Writing a Focused Opening for a Career Pivot',
    scenario:
      'You are applying for a Senior Project Coordinator role after five years in client operations. Write two strong paragraphs explaining why the role fits your experience, citing one tangible achievement, and avoiding generic clichés.',
    minWords: 105,
    maxWords: 195,
    usefulExpressions: [
      'Having spent five years leading..., I am eager to...',
      'In my current role, I streamlined... resulting in...',
      'What draws me to your organization is...',
      'I would welcome the opportunity to discuss...',
    ],
    targetVocabulary: ['tangible', 'proactive', 'consensus', 'deliverables', 'negotiate'],
    modelResponse:
      'Dear Hiring Committee, having spent five years managing cross-functional client operations, I am eager to bring that structured execution to your Senior Project Coordinator role. In my current position, I led an onboarding redesign that cut handoff delays by 28% while aligning engineering, legal, and account managers around shared quarterly deliverables. Because I take a proactive approach to spotting schedule risks early, my teams consistently hit launch windows without last-minute friction.\n\nWhat draws me specifically to your studio is your commitment to transparent client partnerships and calm, sustainable workflows. Whether building consensus across regional offices or negotiating realistic timelines with vendors, I focus on tangible results that strengthen long-term trust. I would welcome the chance to discuss how my background can support your upcoming product roadmap.',
  },

  // ===================== ADVANCED (C1–C2) =====================
  {
    id: 'write-hor-a1',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Policy Whitepaper Abstract',
    title: 'Evaluating Urban Micro-Mobility & Street Safety',
    scenario:
      'Draft a formal policy abstract analyzing why cities must pair e-bike and scooter expansion with dedicated protected lanes rather than relying solely on speed caps. Maintain an analytical, hedged, publication-ready register.',
    minWords: 135,
    maxWords: 240,
    usefulExpressions: [
      'While municipal speed caps offer an intuitive starting point...',
      'Empirical field studies consistently corroborate that...',
      'Given the spatial constraints of historic districts...',
      'What distinguishes durable safety reform from symbolic regulation is...',
    ],
    targetVocabulary: ['corroborate', 'ameliorate', 'stringent', 'caveat', 'ramifications'],
    modelResponse:
      'As lightweight electric bikes and shared scooters become ubiquitous across metropolitan centers, municipal authorities face rising pressure to balance emissions goals with pedestrian safety. While stringent vehicle speed caps offer an intuitive regulatory starting point, empirical transport audits increasingly corroborate that software limits alone rarely ameliorate street-level conflict. Where riders are forced to choose between fast-moving motor lanes and narrow sidewalks, collision risks persist regardless of top speed.\n\nGiven the physical constraints of historic city grids, phased reallocation of curb space toward physically protected micro-mobility lanes yields far stronger safety outcomes—with the caveat that clear loading zones must remain accessible for neighborhood merchants. Beyond lowering injury rates, coherent street geometry carries positive economic ramifications by expanding reliable short-distance access for residents outside subway corridors. Ultimately, what distinguishes durable urban mobility reform from symbolic rulemaking is infrastructure that makes safe behavior intuitive by design.',
  },
  {
    id: 'write-hor-a2',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Critical Essay',
    title: 'Why Plain Language Strengthens Authority in Professional Writing',
    scenario:
      'Write a short persuasive essay arguing against dense corporate jargon. Show how concise, concrete prose enhances credibility rather than diminishing expertise, using varied sentence structure and rhetorical emphasis.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Seldom does ornate jargon signal genuine mastery...',
      'Far from diluting technical rigor, plain language...',
      'When readers must untangle convoluted clauses...',
      'It is precisely clarity—not lexical density—that...',
    ],
    targetVocabulary: ['equivocal', 'salient', 'concise', 'vernacular', 'substantiate'],
    modelResponse:
      'Across boardrooms, legal briefs, and academic journals, a stubborn myth persists: that complex authority requires dense, impenetrable prose. Yet seldom does ornate jargon signal genuine mastery. More often, bloated phrasing masks equivocal thinking or shifts cognitive effort unfairly onto the reader. When executives or citizens must untangle convoluted clauses merely to locate a core recommendation, patience evaporates long before persuasion begins.\n\nFar from diluting technical rigor, translating specialist insight into crisp, accessible vernacular exposes whether an argument truly stands on solid ground. Concrete verbs and concise structure force writers to substantiate every claim rather than hide behind abstract nouns. Having stripped away decorative clutter, the most salient trade-offs become immediately visible, enabling faster, higher-quality decisions across disparate teams. In an era saturated with automated text, it is precisely clarity—not lexical density—that earns enduring trust.',
  },
];
