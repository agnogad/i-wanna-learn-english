import type { WritingPrompt } from '../types';

export const EXTRA_WRITING_PROMPTS: WritingPrompt[] = [
  // ===================== BEGINNER (A1-A2) =====================
  {
    id: 'write-b9',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Home Description',
    title: 'My Favorite Room at Home',
    scenario:
      'Describe the room where you feel most comfortable at home. Mention the light, two or three pieces of furniture, and what you usually do there.',
    minWords: 55,
    maxWords: 115,
    usefulExpressions: [
      'My favorite room at home is...',
      'Near the window, there is...',
      'I spend most evenings there...',
      'It always feels calm because...',
    ],
    targetVocabulary: ['comfortable', 'window', 'quiet', 'furniture', 'favorite'],
    modelResponse:
      'My favorite room at home is our small sunlit living room. Near the tall window, there is a soft green armchair, a wooden bookshelf, and a round coffee table. Morning daylight fills the space and makes the houseplants look bright and fresh. In the evenings, I usually sit there with warm mint tea to read English articles or listen to calm acoustic music. It always feels comfortable and quiet after a busy weekday.',
  },
  {
    id: 'write-b10',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Neighbor Note',
    title: 'Asking a Neighbor to Water Your Plants',
    scenario:
      'You are going away for four days. Write a friendly short note asking your neighbor to water your balcony plants and collect any parcels.',
    minWords: 55,
    maxWords: 115,
    usefulExpressions: [
      'Hi [Name], I will be away from...',
      'Would you mind watering...?',
      'I left a spare key...',
      'Thank you so much—I will bring you...',
    ],
    targetVocabulary: ['balcony', 'water', 'parcel', 'return', 'grateful'],
    modelResponse:
      'Hi Clara, I will be away visiting family from Thursday morning until Sunday evening. Would you mind watering the herbs and tomato plants on my balcony once on Friday? The green watering can is right beside the sliding door. If a small book parcel arrives, could you please keep it inside your hallway until I return? I am really grateful for your help and will bring back fresh pastries from the coastal bakery!',
  },
  {
    id: 'write-b11',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Simple Recipe',
    title: 'How to Make My Go-To Quick Meal',
    scenario:
      'Explain step by step how to cook a simple, healthy meal you make on busy weeknights. Use clear sequence words like First, Next, Then, and Finally.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'Whenever I need a fast dinner, I make...',
      'First, chop... and heat...',
      'Next, add... and stir for...',
      'Finally, serve it warm with...',
    ],
    targetVocabulary: ['first', 'garlic', 'olive oil', 'minutes', 'finally'],
    modelResponse:
      'Whenever I need a fast, healthy dinner, I make garlic spinach pasta. First, boil a pot of salted water and cook whole-wheat pasta for nine minutes. Next, heat two spoons of olive oil in a wide pan and gently sauté chopped garlic and cherry tomatoes. Then, toss in two handfuls of fresh baby spinach until the leaves turn soft and bright green. Finally, drain the pasta, mix everything together with lemon zest, and serve it warm.',
  },
  {
    id: 'write-b12',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Book or Film Note',
    title: 'Recommending a Film or Book to a Friend',
    scenario:
      'Write a short message recommending a movie, documentary, or novel you enjoyed recently. Summarize the general setting without spoiling the ending.',
    minWords: 60,
    maxWords: 125,
    usefulExpressions: [
      'I just finished watching/reading...',
      'The story takes place in...',
      'What stood out to me was...',
      'I think you would really enjoy it because...',
    ],
    targetVocabulary: ['story', 'character', 'setting', 'enjoyed', 'recommend'],
    modelResponse:
      'I just finished watching a wonderful documentary about small island bakeries across northern Europe. The film takes place in quiet coastal villages during winter and follows four local bakers from dawn until noon. What stood out to me was how warm and patient each character felt, even when storms delayed flour deliveries. The photography is gorgeous and the English narration is very clear. I strongly recommend it for a cozy Sunday evening.',
  },

  // ===================== INTERMEDIATE (B1-B2) =====================
  {
    id: 'write-i9',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Workplace Proposal',
    title: 'Proposing a Flexible Quiet-Focus Morning',
    scenario:
      'Write a concise workplace email to your manager suggesting two meeting-free mornings per week so the team can finish deep project work with fewer interruptions.',
    minWords: 100,
    maxWords: 175,
    usefulExpressions: [
      'I would like to propose a short pilot...',
      'Over the past month, frequent mid-morning check-ins have...',
      'Keeping Tuesdays and Thursdays meeting-free until noon would allow us to...',
      'We could review the outcomes after four weeks...',
    ],
    targetVocabulary: ['propose', 'focus', 'bottleneck', 'pilot', 'outcome'],
    modelResponse:
      'Hi Hannah, I would like to propose a four-week pilot introducing two meeting-free focus mornings each week. Over the past month, fragmented thirty-minute check-ins between nine and eleven have made it harder for designers and engineers to complete complex deliverables without context switching. Keeping Tuesday and Thursday mornings free of recurring calls until noon would allow everyone to tackle deep technical work while staying reachable on chat for genuine emergencies. Urgent updates can still be handled asynchronously through concise written briefs. If you agree, we could start next Tuesday and measure turnaround speed and team satisfaction after one month.',
  },
  {
    id: 'write-i10',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Product Feedback',
    title: 'Constructive Review of a Commuter App',
    scenario:
      'Write balanced, constructive feedback to the developers of a local public-transit app. Praise two strengths and clearly explain one usability issue with a practical suggestion.',
    minWords: 100,
    maxWords: 175,
    usefulExpressions: [
      'I rely on your app daily for...',
      'Two features that work particularly well are...',
      'However, one recurring frustration occurs when...',
      'Adding a simple offline timetable cache would...',
    ],
    targetVocabulary: ['reliable', 'interface', 'offline', 'commute', 'suggestion'],
    modelResponse:
      'Hello Transit Team, I rely on your mobile app every weekday for bus and ferry commutes, and overall it has made navigating the city far less stressful. Two features that work particularly well are the live platform alerts and the clean transfer maps, which are effortless to scan while walking. However, one recurring frustration occurs inside underground stations where cellular signal drops: saved favorite routes disappear until connectivity returns. Storing each user’s pinned timetables locally on the device would solve this latency immediately. Even a lightweight offline fallback screen would make the interface genuinely dependable for daily riders. Thank you for continuing to refine the service.',
  },
  {
    id: 'write-i11',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Balanced Opinion Essay',
    title: 'Should Cities Convert More Car Lanes Into Green Corridors?',
    scenario:
      'Write a balanced short essay weighing the benefits of shaded pedestrian and cycling corridors against practical concerns from local shopkeepers and delivery drivers.',
    minWords: 120,
    maxWords: 200,
    usefulExpressions: [
      'As urban summers grow warmer, many municipalities are reconsidering...',
      'Proponents point out that shaded walkways...',
      'At the same time, legitimate concerns remain regarding...',
      'A pragmatic compromise involves...',
    ],
    targetVocabulary: ['sustainable', 'commuters', 'merchants', 'emission', 'compromise'],
    modelResponse:
      'As urban summers grow warmer, many municipalities are reconsidering how much street space should belong exclusively to private cars. Proponents point out that replacing excess traffic lanes with tree-lined cycling paths and pocket parks lowers neighborhood temperatures, cuts air emissions, and encourages residents to walk to nearby cafés. Indeed, several European districts have recorded higher foot traffic once streets became calmer and safer. At the same time, legitimate concerns remain regarding early-morning freight deliveries, emergency access, and older residents with limited mobility. Rather than framing the debate as an all-or-nothing choice, a pragmatic compromise involves dedicating timed delivery windows, preserving accessible drop-off bays, and expanding frequent electric shuttles alongside greener streets.',
  },
  {
    id: 'write-i12',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Cover Letter Excerpt',
    title: 'Applying for a Cross-Functional Project Role',
    scenario:
      'Write a compelling mid-section of a cover letter highlighting one concrete problem you solved, how you collaborated across teams, and why the new role excites you.',
    minWords: 110,
    maxWords: 185,
    usefulExpressions: [
      'In my current role, I led an initiative to...',
      'By collaborating closely with..., we reduced...',
      'What draws me to your organization is...',
      'I would welcome the chance to bring...',
    ],
    targetVocabulary: ['collaborate', 'streamline', 'initiative', 'measurable', 'milestone'],
    modelResponse:
      'In my current role as operations coordinator, I led an initiative to streamline customer onboarding after noticing that repeated handoff delays were creating a two-week bottleneck. By collaborating closely with product specialists and client support, I built a shared checklist and concise template library that cut average setup time by forty percent within one quarter. That milestone taught me how strongly clear written communication supports cross-functional trust. What draws me to your organization is your commitment to building calm, accessible tools for lifelong learners. I would welcome the chance to bring this proactive, detail-oriented approach to your project delivery team.',
  },

  // ===================== ADVANCED (C1-C2) =====================
  {
    id: 'write-a9',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Policy Brief',
    title: 'Evaluating Municipal Right-to-Repair Incentives',
    scenario:
      'Draft an executive policy brief recommending tax vouchers or community workshops to extend the lifespan of household electronics. Address cost-effectiveness and measurable outcomes.',
    minWords: 145,
    maxWords: 230,
    usefulExpressions: [
      'Mounting electronic waste presents both a fiscal and ecological imperative...',
      'Empirical pilots in neighboring regions corroborate that...',
      'Notwithstanding initial administrative outlay...',
      'To safeguard accountability, the program should stipulate that...',
    ],
    targetVocabulary: ['imperative', 'empirical', 'mitigate', 'notwithstanding', 'pragmatic'],
    modelResponse:
      'Mounting electronic waste presents both a fiscal and ecological imperative for mid-sized cities grappling with landfill constraints. When minor component failures render otherwise functional appliances obsolete, households absorb avoidable replacement expenses while municipalities shoulder rising disposal fees. Empirical pilots in Austria and France corroborate that modest repair vouchers covering up to half of certified labor costs significantly extend product lifespans and stimulate skilled local employment. Notwithstanding initial administrative outlay, avoided waste-handling costs offset a substantial share of program expenditure within three years. To safeguard accountability, the municipality should stipulate that participating repair shops publish transparent diagnostic rates and report anonymized recovery metrics annually. Paired with neighborhood tool libraries, such pragmatic incentives could reduce regional e-waste tonnage measurably while cultivating a durable culture of stewardship.',
  },
  {
    id: 'write-a10',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Negotiation Counter-Offer',
    title: 'Reframing Scope and Timeline in a Consulting Contract',
    scenario:
      'A prospective client wants a comprehensive research audit delivered in half the realistic timeframe for a fixed fee. Write a diplomatic, firm counter-proposal offering phased milestones.',
    minWords: 140,
    maxWords: 225,
    usefulExpressions: [
      'Thank you for sharing the revised launch schedule with such candor...',
      'Were we to compress primary fieldwork into ten days...',
      'Rather than compromise empirical rigor, I recommend...',
      'This phased structure ensures you receive salient findings in time for...',
    ],
    targetVocabulary: ['candor', 'salient', 'compromise', 'deliverable', 'commensurate'],
    modelResponse:
      'Dear Marcus, thank you for sharing your revised board schedule with such candor. We share your enthusiasm for equipping leadership with crisp market insights ahead of the June review. That said, were we to compress primary customer interviews and validation into ten days, we would risk relying on superficial impressions rather than rigorous evidence. Rather than compromise analytical quality, I recommend a two-phase structure at a fee commensurate with each deliverable. Phase One, completed by June 5, would synthesize existing behavioral metrics alongside twelve rapid stakeholder interviews—providing the salient strategic findings your board needs immediately. Phase Two would then deepen regional segmentation over the following three weeks. Let me know if Thursday afternoon works to align on this roadmap.',
  },
  {
    id: 'write-a11',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Critical Essay',
    title: 'The Paradox of Frictionless Information',
    scenario:
      'Write a thoughtful analytical essay examining why instant summaries and frictionless tools can sometimes weaken deep comprehension unless paired with deliberate active struggle.',
    minWords: 150,
    maxWords: 240,
    usefulExpressions: [
      'Rarely has humanity enjoyed such ubiquitous access to...',
      'Yet cognitive research cautions against conflating...',
      'It is precisely the modest friction of retrieval that...',
      'Ultimately, discerning learners treat automation as...',
    ],
    targetVocabulary: ['ubiquitous', 'conflate', 'cognitive', 'efficacious', 'deliberate'],
    modelResponse:
      'Rarely has humanity enjoyed such ubiquitous access to instant summaries, automated translations, and polished reference guides. At first glance, stripping every trace of friction from study appears unequivocally beneficial. Yet cognitive research consistently cautions against conflating effortless reading with durable mastery. When an answer arrives instantaneously, the mind experiences a seductive illusion of familiarity without forging the neural pathways required for independent recall. It is precisely the modest, desirable friction of retrieving a word from memory, wrestling with an unfamiliar clause, or paraphrasing an argument aloud that renders learning genuinely efficacious. Ultimately, discerning learners treat convenience tools as scaffolds rather than substitutes—preserving deliberate active output whenever lasting fluency is the goal.',
  },
  {
    id: 'write-a12',
    level: 'advanced',
    cefr: 'C2',
    genre: 'Editorial Commentary',
    title: 'Why Acoustic Design Matters as Much as Visual Architecture',
    scenario:
      'Write a refined editorial column arguing that architects and city planners overly prioritize how public interiors look in photographs while neglecting how they sound to human ears.',
    minWords: 150,
    maxWords: 240,
    usefulExpressions: [
      'Step into almost any newly renovated café or civic hall, and...',
      'Hard glass and bare concrete may photograph impeccably, yet...',
      'Had acoustic comfort been treated as a primary constraint rather than an afterthought...',
      'True hospitality in public architecture resides not merely in...',
    ],
    targetVocabulary: ['impeccable', 'acoustic', 'enervate', 'equanimity', 'craft'],
    modelResponse:
      'Step into almost any newly renovated café, atrium, or transit hall, and an unmistakable paradox greets you: the space looks serene, yet sounds exhausting. Bare concrete walls, expansive glazing, and unadorned timber tables may photograph with impeccable minimalist grace, yet they reflect every clinking saucer and overlapping conversation into a fatiguing acoustic blur. Prolonged exposure to reverberant noise quietly enervates visitors, forcing diners to shout across narrow tables and depriving libraries of their restorative equanimity. Had acoustic comfort been treated as a foundational constraint rather than a belated decorative afterthought, concealed timber baffles and soft textiles could have preserved visual restraint without sacrificing human warmth. True hospitality in public architecture resides not merely in how a room appears through a lens, but in how effortlessly two people can hear one another speak.',
  },
];
