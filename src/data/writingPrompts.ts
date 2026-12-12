import type { WritingPrompt } from '../types';
import { EXTRA_WRITING_PROMPTS } from './writingPromptsExtra';
import { SUPREME_WRITING_PROMPTS } from './writingPromptsSupreme';
import { PLUS_WRITING_PROMPTS } from './writingPromptsPlus';
import { ULTRA_WRITING_PROMPTS } from './writingPromptsUltra';
import { APEX_WRITING_PROMPTS } from './writingPromptsApex';
import { HORIZON_WRITING_PROMPTS } from './writingPromptsHorizon';
import { ATLAS_WRITING_PROMPTS } from './writingPromptsAtlas';
import { MERIDIAN_WRITING_PROMPTS_A } from './writingPromptsMeridianA';
import { MERIDIAN_WRITING_PROMPTS_B } from './writingPromptsMeridianB';
import { SOLSTICE_WRITING_PROMPTS_A } from './writingPromptsSolsticeA';
import { SOLSTICE_WRITING_PROMPTS_B } from './writingPromptsSolsticeB';
import { SOLSTICE_WRITING_PROMPTS_C } from './writingPromptsSolsticeC';
import { SOLSTICE_WRITING_PROMPTS_D } from './writingPromptsSolsticeD';
import { SOLSTICE_WRITING_PROMPTS_E } from './writingPromptsSolsticeE';

export const WRITING_PROMPTS: WritingPrompt[] = [
  // ===================== BEGINNER (A1-A2) =====================
  {
    id: 'write-b1',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Personal Note',
    title: 'My Favorite Weekend Routine',
    scenario:
      'Write a short paragraph describing what you usually do on a relaxing Saturday or Sunday. Mention morning habits, food, and one activity you enjoy.',
    minWords: 50,
    maxWords: 110,
    usefulExpressions: [
      'On Saturday mornings, I usually...',
      'After breakfast, I like to...',
      'In the afternoon, I often spend time...',
      'What I enjoy most is...',
    ],
    targetVocabulary: ['usually', 'relaxing', 'breakfast', 'afternoon', 'enjoy'],
    modelResponse:
      'On Saturday mornings, I usually wake up around eight without an alarm. First, I brew a cup of coffee and make a simple breakfast with toast and fruit. After breakfast, I like to walk to the neighborhood park for thirty minutes because the air feels calm and relaxing. In the afternoon, I often meet a friend for lunch or read a book at home. What I enjoy most is having unhurried time before the new workweek begins.',
  },
  {
    id: 'write-b2',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Friendly Email',
    title: 'Inviting a Friend to Dinner',
    scenario:
      'Write a warm email inviting a close friend to dinner at your place next Friday. Share the time, what you plan to cook, and ask if they have any food allergies.',
    minWords: 55,
    maxWords: 115,
    usefulExpressions: [
      'Hi [Name], I hope your week is going well!',
      'Would you like to come over for dinner on...',
      'I am planning to cook...',
      'Please let me know if...',
    ],
    targetVocabulary: ['dinner', 'Friday', 'planning', 'bring', 'looking forward'],
    modelResponse:
      'Hi Daniel, I hope your week is going well! Would you like to come over for dinner next Friday around seven o’clock? I am planning to cook homemade pasta with roasted vegetables and a fresh green salad. You do not need to bring anything except yourself, though feel free to suggest a dessert. Please let me know if you are free or have any food allergies. I am really looking forward to catching up!',
  },
  {
    id: 'write-b3',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Place Review',
    title: 'Reviewing a Local Café or Bakery',
    scenario:
      'Write a helpful short review of a café, bakery, or restaurant you visited recently. Describe the atmosphere, one item you ordered, and whether you recommend it.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'I visited this cozy café last weekend...',
      'The atmosphere was warm and...',
      'I ordered... and it tasted...',
      'I would definitely recommend it to...',
    ],
    targetVocabulary: ['atmosphere', 'ordered', 'friendly', 'fresh', 'recommend'],
    modelResponse:
      'I visited Cedar Corner Bakery last Sunday morning and had a wonderful experience. The atmosphere was bright, quiet, and welcoming, with wooden tables near the sunny window. The staff were very friendly and answered my questions patiently. I ordered a warm almond croissant and an oat latte, and everything tasted completely fresh. Although the line gets long after ten, I would definitely recommend this bakery to anyone looking for a calm weekend breakfast.',
  },
  {
    id: 'write-b4',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Travel Postcard',
    title: 'A Memorable Day Trip',
    scenario:
      'Describe a short trip you took to a nearby town, coast, or mountain. Explain how you got there, what you saw, and why you remember it.',
    minWords: 60,
    maxWords: 125,
    usefulExpressions: [
      'Last month, I took a day trip to...',
      'We traveled there by...',
      'The highlight of the day was...',
      'I hope to return there...',
    ],
    targetVocabulary: ['traveled', 'scenery', 'weather', 'highlight', 'memorable'],
    modelResponse:
      'Last month, I took a day trip to a small coastal town two hours away. My sister and I traveled there by train early in the morning. The weather was sunny and breezy, and the sea scenery looked breathtaking from the harbor path. The highlight of the day was eating grilled fish near the lighthouse while watching small boats return. It was a truly memorable trip, and I hope to return again in autumn.',
  },
  {
    id: 'write-b5',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Practical Request',
    title: 'Rescheduling an Appointment',
    scenario:
      'Write a polite message to your dentist or language tutor asking to move Tuesday’s appointment to Thursday afternoon because of a schedule conflict.',
    minWords: 50,
    maxWords: 110,
    usefulExpressions: [
      'Dear [Name], I am writing regarding...',
      'Unfortunately, a schedule conflict has come up...',
      'Would it be possible to move our session to...',
      'Thank you for your understanding.',
    ],
    targetVocabulary: ['appointment', 'unfortunately', 'possible', 'Thursday', 'convenience'],
    modelResponse:
      'Dear Dr. Lin’s Office, I am writing regarding my dental appointment scheduled for Tuesday at 3:00 PM. Unfortunately, a work meeting has come up at the same time. Would it be possible to move my visit to Thursday afternoon instead? Any slot after 2:00 PM would work well for me. Please let me know at your convenience, and thank you very much for your understanding.',
  },
  {
    id: 'write-b6',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Learning Reflection',
    title: 'Why I Am Learning English',
    scenario:
      'Explain your personal reasons for studying English and describe two small daily habits that help you improve.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'I started studying English seriously because...',
      'Every day, I try to practice...',
      'At first, it felt difficult to...',
      'My main goal for this year is...',
    ],
    targetVocabulary: ['improve', 'practice', 'confident', 'habit', 'goal'],
    modelResponse:
      'I started studying English seriously because I want to travel comfortably and read technical articles without relying on translation tools. Every day, I try to keep a simple twenty-minute habit: I review ten flashcards in the morning and shadow one short talk in the evening. At first, speaking aloud felt uncomfortable, yet steady practice is making me more confident each week. My main goal for this year is holding natural conversations smoothly.',
  },

  // ===================== INTERMEDIATE (B1-B2) =====================
  {
    id: 'write-i1',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Opinion Essay',
    title: 'Should Cities Restrict Private Cars Downtown?',
    scenario:
      'Present a balanced opinion on whether major cities should limit private cars in historic centers. Support your position with two concrete reasons and address one counterargument.',
    minWords: 110,
    maxWords: 200,
    usefulExpressions: [
      'In recent years, urban planners have debated whether...',
      'On the one hand, restricting traffic...',
      'Admittedly, critics raise a valid concern about...',
      'Nevertheless, the long-term benefits clearly...',
    ],
    targetVocabulary: ['congestion', 'public transit', 'admittedly', 'pedestrian', 'nevertheless'],
    modelResponse:
      'In recent years, urban planners have debated whether major cities should restrict private cars in downtown districts. On the whole, I believe limiting non-essential traffic makes city centers healthier and far more livable. First, reducing congestion immediately lowers noise and air pollution, turning crowded streets into vibrant pedestrian spaces where local shops thrive. Second, predictable bus lanes allow public transit to move faster, encouraging residents to leave cars at home. Admittedly, critics raise a valid concern about elderly residents and small delivery vans needing reliable access. Nevertheless, carefully designed permit exemptions can protect essential mobility while still delivering cleaner, safer neighborhoods for everyone.',
  },
  {
    id: 'write-i2',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Formal Email',
    title: 'Reporting a Delayed Online Order',
    scenario:
      'Write a calm, firm customer-service email about an item that arrived ten days late with damaged packaging. Request either a replacement or a partial refund.',
    minWords: 95,
    maxWords: 175,
    usefulExpressions: [
      'I am writing to follow up on Order #...',
      'Although the item eventually arrived on...',
      'Given the inconvenience caused, I would appreciate...',
      'I look forward to resolving this promptly.',
    ],
    targetVocabulary: ['regarding', 'delayed', 'damaged', 'replacement', 'promptly'],
    modelResponse:
      'Dear Customer Support Team, I am writing regarding Order #48219, which I placed on November 4 for a desk lamp. Although the checkout page promised three-day delivery, the package was delayed by ten days and finally arrived yesterday with a crushed corner and a scratched base. I have attached two photographs documenting the damaged condition. Given the delay and defect, I would appreciate either a prompt replacement at no extra cost or a full refund once the item is returned. Please confirm the next steps by Friday so we can resolve this matter promptly. Kind regards, Alex Rivera.',
  },
  {
    id: 'write-i3',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Pros & Cons',
    title: 'Remote Work vs. Hybrid Office Schedules',
    scenario:
      'Compare fully remote work with a hybrid two-day office model. Discuss productivity, collaboration, and work-life balance before stating which model you prefer.',
    minWords: 110,
    maxWords: 200,
    usefulExpressions: [
      'Comparing fully remote work with a hybrid schedule reveals...',
      'A clear advantage of working remotely is...',
      'By contrast, spending two days in the office...',
      'Taking both perspectives into account, I favor...',
    ],
    targetVocabulary: ['commute', 'collaboration', 'flexibility', 'boundaries', 'productive'],
    modelResponse:
      'Comparing fully remote work with a hybrid schedule reveals meaningful trade-offs for both employees and teams. A clear advantage of working remotely is eliminating the daily commute, which gives professionals greater flexibility and quieter hours for deep, productive work. However, full isolation can slowly weaken informal mentorship and make setting firm evening boundaries harder. By contrast, a hybrid model with two anchored office days preserves spontaneous collaboration and team trust while still protecting three focused days at home. Taking both perspectives into account, I favor a structured hybrid arrangement because it captures the energy of shared rooms without sacrificing personal autonomy.',
  },
  {
    id: 'write-i4',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Workplace Update',
    title: 'Weekly Project Status Summary',
    scenario:
      'Write a concise status update for your manager summarizing two completed milestones, one current blocker, and the specific decision you need before Monday.',
    minWords: 90,
    maxWords: 170,
    usefulExpressions: [
      'Here is a concise summary of this week’s progress...',
      'We successfully finalized...',
      'Our primary blocker right now is...',
      'To stay on track for next week, we need approval on...',
    ],
    targetVocabulary: ['milestone', 'blocker', 'schedule', 'approval', 'priority'],
    modelResponse:
      'Hi Maya, here is a concise summary of our onboarding redesign progress this week. First, we reached our research milestone by completing twelve user interviews and synthesizing the top friction points. Second, engineering finalized the mobile checkout prototype ahead of schedule. Our primary blocker right now is waiting on legal wording for the privacy checkbox, which prevents us from starting QA testing. To keep next week’s priority launch on track, could you confirm approval on the draft copy by Monday at noon? Once cleared, we can freeze the release build on Wednesday.',
  },
  {
    id: 'write-i5',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Problem-Solution',
    title: 'Reducing Digital Distraction While Studying',
    scenario:
      'Explain why constant notifications undermine deep learning and propose three realistic strategies students can apply immediately.',
    minWords: 110,
    maxWords: 200,
    usefulExpressions: [
      'Constant notifications fragment attention because...',
      'One practical solution is to...',
      'Equally effective is establishing...',
      'Together, these modest changes restore...',
    ],
    targetVocabulary: ['fragment', 'notifications', 'strategy', 'momentum', 'consistent'],
    modelResponse:
      'Constant notifications fragment attention because the human brain needs several minutes to regain full focus after even a three-second glance at a message. When learners study beside a buzzing screen, they rarely build the mental momentum required to retain complex concepts. One practical strategy is leaving your phone in another room during twenty-five-minute study sprints. Equally effective is batching messages into two fixed check-in windows rather than reacting continuously. Finally, keeping a paper notepad nearby lets you capture distracting thoughts without opening a browser tab. Together, these consistent habits restore calm concentration and make shorter sessions remarkably effective.',
  },
  {
    id: 'write-i6',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Recommendation',
    title: 'Recommending a Book or Documentary',
    scenario:
      'Recommend a book, documentary, or podcast that genuinely changed how you think about a topic. Explain its central theme without spoiling everything.',
    minWords: 100,
    maxWords: 190,
    usefulExpressions: [
      'One work that genuinely reshaped my perspective is...',
      'Rather than lecturing the audience, it explores...',
      'What makes it particularly compelling is...',
      'Anyone curious about... will find it rewarding.',
    ],
    targetVocabulary: ['perspective', 'compelling', 'explores', 'insightful', 'thought-provoking'],
    modelResponse:
      'One documentary that genuinely reshaped my perspective on everyday architecture is "The Human Scale." Rather than lecturing viewers with dry urban statistics, it explores how simple street proportions, benches, and sunlit plazas quietly shape loneliness and community life across five continents. What makes the film particularly compelling is its balance of crisp interviews and observational footage from cities like Copenhagen, Melbourne, and Dhaka. It is deeply insightful without feeling overly academic. Anyone curious about why certain neighborhoods instantly feel welcoming while others feel exhausting will find this thought-provoking film well worth an evening.',
  },

  // ===================== ADVANCED (C1-C2) =====================
  {
    id: 'write-a1',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Policy Brief',
    title: 'Evaluating Four-Day Workweek Pilots',
    scenario:
      'Draft an analytical brief weighing the organizational gains and operational risks of adopting a compressed four-day workweek across service and knowledge sectors.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Recent cross-sector trials suggest that...',
      'Crucially, the viability of this model hinges on...',
      'Where customer coverage is non-negotiable...',
      'A prudent rollout therefore pairs...',
    ],
    targetVocabulary: ['viability', 'attrition', 'bottleneck', 'staggered', 'sustainable'],
    modelResponse:
      'Recent cross-sector trials suggest that a four-day workweek at unchanged pay can preserve output while markedly reducing burnout and voluntary attrition. In knowledge industries, the productivity gains stem less from working faster than from pruning redundant status meetings and protecting uninterrupted blocks of analytical work. Crucially, however, the viability of this model hinges on operational structure. In healthcare, logistics, and live customer support—where coverage is non-negotiable—compressing hours without hiring relief staff risks creating severe service bottlenecks or exhausting teams over ten-hour shifts. A prudent rollout therefore avoids blanket mandates. Organizations should first audit meeting overhead, pilot staggered off-days to safeguard client responsiveness, and measure quality indicators over at least two quarters before declaring the arrangement sustainable.',
  },
  {
    id: 'write-a2',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Critical Analysis',
    title: 'The Cost of Measuring Everything by Short-Term Metrics',
    scenario:
      'Critique the tendency of modern institutions to prioritize easily quantifiable quarterly metrics over slower, harder-to-measure qualities such as trust, craftsmanship, or mentorship.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'What gets measured undeniably attracts attention, yet...',
      'When proxy metrics harden into rigid targets...',
      'This distortion is particularly acute in...',
      'Restoring balance requires leaders to...',
    ],
    targetVocabulary: ['quantifiable', 'distortion', 'erode', 'stewardship', 'resilience'],
    modelResponse:
      'What gets measured undeniably attracts institutional attention, yet an uncritical devotion to short-term quantifiable metrics frequently undermines the very outcomes organizations claim to value. As Goodhart’s Law warns, once a proxy measure hardens into a rigid target, incentives shift from genuine excellence toward gaming the scoreboard. This distortion is particularly acute in education, journalism, and software engineering, where click counts or ticket velocity are trivial to track, whereas intellectual curiosity, investigative rigor, and architectural resilience accrue slowly over years. Left unchecked, quarterly pressure can quietly erode internal mentorship and public trust. Restoring balance does not mean abandoning data; rather, it requires pairing quantitative dashboards with qualitative peer review and executive stewardship that rewards durable value.',
  },
  {
    id: 'write-a3',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Executive Summary',
    title: 'Proposing an Offline-First Learning Initiative',
    scenario:
      'Write an executive proposal advocating for an offline-capable digital curriculum for regional schools with intermittent broadband connectivity.',
    minWords: 130,
    maxWords: 230,
    usefulExpressions: [
      'Executive Overview: Reliable connectivity remains uneven across...',
      'By decoupling core instructional access from continuous bandwidth...',
      'Implementation rests on three pragmatic pillars:',
      'Projected outcomes include...',
    ],
    targetVocabulary: ['intermittent', 'equity', 'pragmatic', 'resilient', 'scalable'],
    modelResponse:
      'Executive Overview: Across rural districts, intermittent broadband turns cloud-only learning platforms into recurring sources of classroom disruption and widening educational equity gaps. We propose deploying an offline-first progressive curriculum that caches interactive lessons, audio pronunciation, and assessments directly onto existing school devices. By decoupling daily instruction from continuous bandwidth, teachers can run reliable workshops regardless of local signal drops while syncing summary progress whenever connections resume. Implementation rests on three pragmatic pillars: lightweight local-storage architecture, open-licensed modular content, and brief hands-on faculty onboarding. Because the software operates natively in standard browsers without costly server overhead, the initiative is both financially resilient and immediately scalable across neighboring municipalities.',
  },
  {
    id: 'write-a4',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Counterargument Synthesis',
    title: 'Should Historical Landmarks Be Preserved Untouched or Adapted?',
    scenario:
      'Synthesize the tension between strict architectural preservation and adaptive reuse of aging civic buildings in dense cities facing housing shortages.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Debates over urban heritage often polarize into...',
      'Preservationists rightly emphasize that...',
      'Yet treating neighborhoods as static museums...',
      'Adaptive reuse offers a compelling middle ground...',
    ],
    targetVocabulary: ['heritage', 'vitality', 'static', 'adaptive', 'continuity'],
    modelResponse:
      'Debates over urban heritage often polarize into an unhelpful binary: freeze historic districts in amber or clear them wholesale for glass towers. Preservationists rightly emphasize that vernacular stonework, civic halls, and streetscapes anchor collective memory and give cities a visual continuity that generic construction rarely replicates. Yet treating dense neighborhoods as static museums carries steep social costs—driving up rents, displacing younger households, and turning once-vibrant streets into quiet backdrops for tourism. Adaptive reuse offers a compelling middle ground. By retaining iconic facades and structural character while retrofitting underused warehouses and upper stories for energy-efficient housing and studios, cities honor their architectural past without suffocating the living vitality that originally made those places worth saving.',
  },
  {
    id: 'write-a5',
    level: 'advanced',
    cefr: 'C2',
    genre: 'Editorial Column',
    title: 'Why Boring Reliability Outlasts Flashy Innovation',
    scenario:
      'Write a sharp, engaging editorial column arguing that quiet, dependable engineering and clear everyday craftsmanship deserve far more cultural respect than hype cycles.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Hype cycles are engineered to dazzle, whereas...',
      'Consider the quiet miracle of...',
      'Nothing signals genuine maturity quite like...',
      'In the long run, audiences rarely applaud...',
    ],
    targetVocabulary: ['dependable', 'hype', 'craftsmanship', 'unobtrusive', 'enduring'],
    modelResponse:
      'Hype cycles are engineered to dazzle, whereas dependable systems are designed to disappear into daily life. Every autumn brings breathless announcements promising to reinvent how we read, commute, or communicate—yet the tools people quietly rely on decade after decade share a far less theatrical trait: unobtrusive reliability. Consider a well-typeset dictionary, a municipal water grid, or a bicycle drivetrain that shifts cleanly in pouring rain. None of them trends on social feeds, precisely because nothing goes wrong. Nothing signals genuine craftsmanship quite like anticipating edge cases before a user ever encounters them. In the long run, audiences grow weary of brittle novelty; what earns enduring trust is the disciplined, unglamorous work of making things simply work every single morning.',
  },
  {
    id: 'write-a6',
    level: 'advanced',
    cefr: 'C2',
    genre: 'Persuasive Proposal',
    title: 'Designing Multilingual Public Spaces That Welcome Everyone',
    scenario:
      'Propose practical signage, wayfinding, and civic communication principles for an international transit hub serving travelers across dozens of native languages.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Navigating an unfamiliar terminal under time pressure...',
      'Effective multilingual wayfinding begins with...',
      'Rather than crowding signs with dense translations...',
      'Ultimately, clarity in public infrastructure is...',
    ],
    targetVocabulary: ['wayfinding', 'cognitive', 'hierarchy', 'intuitive', 'inclusive'],
    modelResponse:
      'Navigating an unfamiliar transit terminal under tight transfer pressure magnifies every flaw in civic communication. Effective multilingual wayfinding begins with recognizing that travelers rely on visual hierarchy long before they parse full sentences. Rather than crowding overhead panels with five tightly packed paragraphs of translation, exemplary hubs pair universally intuitive pictograms, high-contrast color coding, and concise English-plus-local-language labels spaced generously for rapid scanning. Crucially, spoken announcements should follow a predictable cadence—state destination, platform number, and departure time in plain phrasing without bureaucratic jargon—reducing cognitive load for non-native listeners. Ultimately, clear public wayfinding is not a minor aesthetic polish; it is an inclusive act of hospitality that lets every visitor move through a city with dignity and calm.',
  },
  {
    id: 'write-b7',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Friendly Note',
    title: 'Thanking a Neighbor for Watering Your Plants',
    scenario:
      'You just came back from a five-day trip. Write a warm thank-you note to your neighbor who watered your balcony plants and collected your mail.',
    minWords: 55,
    maxWords: 110,
    usefulExpressions: [
      'Thank you so much for looking after...',
      'Everything looks so healthy and fresh!',
      'I brought back a small treat for you from...',
      'Let’s have coffee together soon!',
    ],
    targetVocabulary: ['balcony', 'healthy', 'collect', 'souvenir', 'neighbor'],
    modelResponse:
      'Dear Maya, Thank you so much for looking after my balcony plants and collecting my mail while I was away! When I opened the door last night, all the herbs looked so green and healthy—even the basil grew taller. I brought back a small box of roasted almonds and honey from my trip as a souvenir for you. Let’s have coffee on the balcony this Saturday morning if you are free. Thanks again for being such a kind neighbor! Warmly, Sam',
  },
  {
    id: 'write-b8',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Local Guide',
    title: 'My Favorite Quiet Spot in Town',
    scenario:
      'Describe a peaceful park, café, or library corner where you like to read or relax. Explain how to get there and what makes it special.',
    minWords: 60,
    maxWords: 120,
    usefulExpressions: [
      'Whenever I need a quiet hour, I go to...',
      'It is only a ten-minute walk from...',
      'What I love most about this place is...',
      'If you visit on a weekday morning...',
    ],
    targetVocabulary: ['peaceful', 'sunlight', 'bench', 'corner', 'relax'],
    modelResponse:
      'Whenever I need a peaceful hour away from busy streets, I walk to the botanical courtyard behind the old city library. It is only a ten-minute walk from the central tram stop, yet very few tourists know about it. What I love most about this corner is the morning sunlight shining through tall plane trees onto the stone benches. There is a tiny kiosk nearby that sells hot mint tea and fresh scones. If you visit on a weekday morning with a good book, you can relax and hear nothing except birds and gentle wind.',
  },
  {
    id: 'write-i7',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Workplace Email',
    title: 'Proposing a More Focused Weekly Team Meeting',
    scenario:
      'Your team’s Monday status call regularly runs over an hour with unfocused updates. Write a constructive email to your manager proposing a crisp 25-minute agenda.',
    minWords: 100,
    maxWords: 180,
    usefulExpressions: [
      'I wanted to share a quick suggestion to make...',
      'Lately, our Monday call has tended to...',
      'If we share routine status notes asynchronously beforehand...',
      'I’d be happy to draft a sample agenda for next week...',
    ],
    targetVocabulary: ['streamline', 'asynchronous', 'blockers', 'agenda', 'productive'],
    modelResponse:
      'Subject: Idea to streamline our Monday team check-in\n\nHi Jordan, I wanted to share a quick suggestion to make our Monday morning check-in even more productive. Lately, the call has tended to run past sixty minutes because each of us reads routine progress updates aloud, leaving very little time to resolve actual blockers. If we post short asynchronous status bullet points in our team channel by 9:00 AM, we could shorten the live meeting to a focused 25-minute agenda dedicated solely to decisions, dependencies, and upcoming handoffs. That would give everyone an extra half-hour of deep work on Monday mornings while keeping visibility high. I’d be happy to draft a sample template and test it next week if you think it’s worth trying. Best regards, Elena',
  },
  {
    id: 'write-i8',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Reflective Essay',
    title: 'A Mistake That Taught You a Useful Habit',
    scenario:
      'Write a clear, engaging reflection about a small practical mistake (missing a train, losing unsaved work, overcommitting) and the lasting habit you built because of it.',
    minWords: 110,
    maxWords: 190,
    usefulExpressions: [
      'Looking back, one frustrating afternoon taught me...',
      'At the time, I assumed that...',
      'Ever since that day, I have made it a habit to...',
      'What once felt like an extra chore now saves...',
    ],
    targetVocabulary: ['frustrating', 'reliable', 'buffer', 'prevent', 'routine'],
    modelResponse:
      'Looking back, one frustrating evening three years ago completely changed how I handle important files and travel plans. I had spent an entire weekend drafting a university presentation on a borrowed laptop without saving a backup copy. Ten minutes before printing, the battery died and corrupted the only file on the desktop. At the time, I assumed modern apps automatically protected everything without extra effort. Ever since that day, I have built two simple habits: exporting a local backup copy at the end of every session and adding a twenty-minute buffer before every major deadline or train departure. What once felt like a cautious chore now gives me genuine calm, because a small reliable routine can prevent hours of avoidable stress.',
  },
  {
    id: 'write-a7',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Policy Analysis',
    title: 'Evaluating Four-Day Workweek Trials Honestly',
    scenario:
      'Write a balanced analytical brief assessing both the documented productivity gains and the operational constraints of moving to a four-day, 32-hour workweek.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Recent cross-industry trials suggest that...',
      'Crucially, these gains rarely stem from...',
      'Nevertheless, a compressed schedule exposes...',
      'Organizations considering adoption should therefore...',
    ],
    targetVocabulary: ['compressed', 'bottlenecks', 'burnout', 'coverage', 'calibrated'],
    modelResponse:
      'Recent cross-industry trials in the United Kingdom and Iceland suggest that a four-day, 32-hour workweek can maintain revenue while sharply lowering staff burnout and turnover. Crucially, these gains rarely stem from employees sprinting faster through the same cluttered calendar; instead, participating firms systematically eliminated low-value recurring meetings, tightened written handoffs, and protected uninterrupted blocks of deep work. Nevertheless, a compressed schedule exposes real operational bottlenecks in shift-based sectors—such as healthcare, transit, and live customer support—where continuous coverage cannot be solved by efficiency alone without hiring additional staff. Organizations considering adoption should therefore resist treating the model as an all-or-nothing slogan. A calibrated six-month pilot with staggered coverage teams and clear output metrics allows leadership to separate genuine workflow improvements from unsustainable intensity.',
  },
  {
    id: 'write-a8',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Critical Book/Media Review',
    title: 'Why Slow Long-Form Journalism Still Matters',
    scenario:
      'Write a crisp critical commentary evaluating what investigative long-form reporting offers readers that real-time news alerts and short clips cannot replicate.',
    minWords: 140,
    maxWords: 250,
    usefulExpressions: [
      'Real-time feeds excel at signaling urgency, yet...',
      'By contrast, patient investigative reporting...',
      'Equally valuable is the discipline of...',
      'Ultimately, an informed public depends on...',
    ],
    targetVocabulary: ['fragmented', 'context', 'nuance', 'accountability', 'endure'],
    modelResponse:
      'Real-time news alerts excel at signaling sudden disruption, yet they routinely mistake velocity for understanding. Consumed in fragmented bursts throughout the day, breaking headlines leave readers emotionally heightened while starving them of historical context and proportional judgment. By contrast, patient long-form journalism slows the frame down long enough to trace institutional incentives, verify primary documents, and hear voices rarely captured in thirty-second clips. Equally valuable is the discipline of sustained narrative structure: when a reporter spends months following a single municipal water crisis or supply-chain reform, nuance replaces caricature and accountability becomes concrete rather than theatrical. Ultimately, an informed public depends not on absorbing more updates per hour, but on preserving space for careful, verified inquiry whose insights still endure six months later.',
  },
  ...EXTRA_WRITING_PROMPTS,
  ...SUPREME_WRITING_PROMPTS,
  ...PLUS_WRITING_PROMPTS,
  ...ULTRA_WRITING_PROMPTS,
  ...APEX_WRITING_PROMPTS,
  ...HORIZON_WRITING_PROMPTS,
  ...ATLAS_WRITING_PROMPTS,
  ...MERIDIAN_WRITING_PROMPTS_A,
  ...MERIDIAN_WRITING_PROMPTS_B,
  ...SOLSTICE_WRITING_PROMPTS_A,
  ...SOLSTICE_WRITING_PROMPTS_B,
  ...SOLSTICE_WRITING_PROMPTS_C,
  ...SOLSTICE_WRITING_PROMPTS_D,
  ...SOLSTICE_WRITING_PROMPTS_E,
];
