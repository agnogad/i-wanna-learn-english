import type { WritingPrompt } from '../types';

export const SUPREME_WRITING_PROMPTS: WritingPrompt[] = [
  // =========================================================================
  // BEGINNER (A1–A2) — 3 guided prompts
  // =========================================================================
  {
    id: 'write-sup-b1',
    level: 'beginner',
    cefr: 'A1–A2',
    genre: 'Friendly Message',
    title: 'Thanking a Neighbor Who Watered Your Plants',
    scenario:
      'You just returned from a five-day trip, and your neighbor Maya watered your balcony plants and collected your mail. Write a warm thank-you note and invite her for coffee or tea this weekend.',
    minWords: 55,
    maxWords: 110,
    usefulExpressions: [
      'Thank you so much for...',
      'Everything looks so...',
      'I really appreciate your help while...',
      'Would you like to come over for...?',
    ],
    targetVocabulary: ['balcony', 'parcel', 'appreciate', 'fresh', 'weekend'],
    modelResponse:
      'Dear Maya, Thank you so much for looking after my apartment while I was away! Everything on the balcony looks so green and fresh, and I really appreciate you bringing in my mail and the small parcel from the doorway. I brought back a box of pistachio biscuits from my trip, and I would love to share them with you. Would you like to come over for tea or coffee on Saturday afternoon around three? Let me know what time works best for you. Warmly, Alex',
  },
  {
    id: 'write-sup-b2',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Travel Tip',
    title: 'Recommending Your Favorite Neighborhood Walk',
    scenario:
      'An international student just moved to your city and asked for a calm two-hour walking route. Describe where to start, what to see along the way, and one cozy café to stop at.',
    minWords: 65,
    maxWords: 120,
    usefulExpressions: [
      'If you want a peaceful walk, start at...',
      'Walk along... until you see...',
      'There is a cozy little...',
      'The best time to go is...',
    ],
    targetVocabulary: ['bridge', 'along', 'bakery', 'quiet', 'sunset'],
    modelResponse:
      'Welcome to the city! If you want a peaceful two-hour walk, start at the old stone bridge near the ferry pier. Walk along the riverfront path past the rowing club until you reach the botanical garden. There are plenty of shady wooden benches where you can rest and watch the boats. On your way back, turn left at Elm Street and stop at Harbor Bakery—it is a quiet little corner café with warm cardamom buns and excellent tea. The best time to go is late afternoon, right before sunset.',
  },
  {
    id: 'write-sup-b3',
    level: 'beginner',
    cefr: 'A2',
    genre: 'Practical Email',
    title: 'Asking Lost & Found About a Left-Behind Scarf',
    scenario:
      'You accidentally left your wool scarf on the 8:15 AM commuter train yesterday morning. Write a clear, polite email to the station’s Lost & Found desk describing the scarf and where you were sitting.',
    minWords: 60,
    maxWords: 115,
    usefulExpressions: [
      'I am writing to ask if anyone found...',
      'I was traveling on the...',
      'It is a... and was left near...',
      'Could you please let me know if...?',
    ],
    targetVocabulary: ['scarf', 'seat', 'commuter', 'window', 'collect'],
    modelResponse:
      'Hello Lost & Found Team, I am writing to ask if anyone found a scarf on yesterday’s 8:15 AM commuter train to Central Station. I was sitting in car four, near a window seat in the middle section. It is a long dark-gray wool scarf with thin navy stripes at both ends, and I think it slipped off the seat when I stepped off the train. Could you please let me know if it has been turned in? I can come by the station office any afternoon this week to collect it. Thank you very much for your help!',
  },

  // =========================================================================
  // INTERMEDIATE (B1–B2) — 3 guided prompts
  // =========================================================================
  {
    id: 'write-sup-i1',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Constructive Review',
    title: 'Reviewing a Local Coworking & Study Café',
    scenario:
      'Write a balanced, helpful online review of a study café you recently tried. Mention two genuine strengths (atmosphere, lighting, or seating) and one fair area for improvement so other readers know what to expect.',
    minWords: 100,
    maxWords: 175,
    usefulExpressions: [
      'Overall, this spot strikes a nice balance between...',
      'What stood out immediately was...',
      'The only minor drawback is that...',
      'I would happily recommend it to anyone who...',
    ],
    targetVocabulary: ['conducive', 'acoustics', 'outlets', 'peak', 'reliable'],
    modelResponse:
      'Overall, Cedar & Press strikes a rare balance between a welcoming neighborhood coffee shop and a space genuinely conducive to focused reading or study. What stood out immediately was the natural daylight pouring across the long oak tables and the surprisingly calm acoustics—soft background music stays low enough that you can concentrate without headphones. Wi-Fi speed was reliable all morning, and the staff never rushed guests who stayed for two hours over a pot of tea. The only minor drawback is that power outlets are concentrated along the back wall, so seats near the front windows fill up quickly during peak mid-morning hours. If you arrive before nine or come with a charged laptop, I would happily recommend it to anyone looking for a quiet place to read, write, or review notes.',
  },
  {
    id: 'write-sup-i2',
    level: 'intermediate',
    cefr: 'B1–B2',
    genre: 'Workplace Proposal',
    title: 'Proposing a "No-Meeting Wednesday Morning" Pilot',
    scenario:
      'Your team’s calendar has grown crowded with short check-ins that interrupt deep focus. Write a concise, diplomatic email to your manager proposing a four-week trial of meeting-free Wednesday mornings.',
    minWords: 110,
    maxWords: 190,
    usefulExpressions: [
      'I wanted to share a quick suggestion to help us...',
      'Lately, scattered mid-morning check-ins have...',
      'To test this with minimal disruption, we could...',
      'After four weeks, we could evaluate...',
    ],
    targetVocabulary: ['bottleneck', 'feasible', 'allocate', 'focus', 'pilot'],
    modelResponse:
      'Hi Hannah, I wanted to share a quick suggestion to help the team protect uninterrupted time for complex design and writing work. Lately, scattered thirty-minute check-ins across the middle of the week have made it harder to finish deep tasks without staying late, creating a subtle bottleneck before Friday reviews. To test a solution with minimal disruption, what if we ran a four-week pilot of "No-Meeting Wednesday Mornings" from 9:00 AM to noon? Urgent client escalations would still be handled normally, while routine status updates could move to a short async thread so everyone can allocate three solid hours to high-priority deliverables. After four weeks, we could evaluate whether turnaround times improved and decide together if it is feasible to keep going. Let me know what you think!',
  },
  {
    id: 'write-sup-i3',
    level: 'intermediate',
    cefr: 'B2',
    genre: 'Community Letter',
    title: 'Supporting Protected Bicycle Lanes Near Schools',
    scenario:
      'Your town council is collecting public comments on a plan to add protected bicycle lanes around three local schools. Write a persuasive, respectful letter explaining why the change benefits both students and drivers.',
    minWords: 115,
    maxWords: 195,
    usefulExpressions: [
      'As a daily resident of..., I strongly support...',
      'Beyond safety, this upgrade would also...',
      'Some neighbors worry that..., yet...',
      'Investing in... is a practical step toward...',
    ],
    targetVocabulary: ['commute', 'congestion', 'incentive', 'outweigh', 'reliable'],
    modelResponse:
      'Dear Council Members, As a daily resident of the Oakridge district, I strongly support the proposal to install protected bicycle lanes along the three corridors serving our local schools. Every weekday morning, double-parked cars near the crosswalks create unnecessary congestion and stressful blind spots for young pedestrians. Beyond safety, physically separated bike lanes give families a realistic incentive to switch short two-kilometer commutes from cars to bicycles, which gradually eases traffic for drivers who genuinely need the road. Some neighbors worry that removing a strip of curbside parking may inconvenience morning errands, yet the long-term gains in child safety, cleaner air, and calmer streets clearly outweigh the loss of a dozen spaces. Investing in reliable, protected cycling routes is a practical step toward a healthier neighborhood for everyone.',
  },

  // =========================================================================
  // ADVANCED (C1–C2) — 3 guided prompts
  // =========================================================================
  {
    id: 'write-sup-a1',
    level: 'advanced',
    cefr: 'C1',
    genre: 'Policy Brief',
    title: 'Balancing Open-Data Transparency with Citizen Privacy',
    scenario:
      'Municipal governments increasingly publish urban mobility and transit datasets to spark civic apps. Draft an analytical brief examining how cities can capture the public benefits of open data while safeguarding individual privacy.',
    minWords: 145,
    maxWords: 250,
    usefulExpressions: [
      'Public transit datasets offer undeniable value, yet...',
      'Even ostensibly anonymized records can...',
      'Rather than treating openness and privacy as...',
      'A credible governance framework should therefore...',
    ],
    targetVocabulary: ['ostensible', 'safeguard', 'delineate', 'mitigate', 'credibility'],
    modelResponse:
      'Open municipal transit datasets offer undeniable civic value, enabling independent researchers and community planners to diagnose service gaps, shorten bus transfer times, and hold agencies accountable. Yet publishing granular trip logs carries an underappreciated privacy hazard: even ostensibly anonymized records can be re-identified when timestamped boarding points are cross-referenced with public neighborhood data. Treating transparency and privacy as a zero-sum trade-off, however, is a false choice. Cities can preserve analytical utility while mitigating exposure by aggregating ridership figures into calibrated spatial bands, enforcing time-delayed releases, and auditing third-party licensing terms before datasets go live. A credible open-data framework must clearly delineate which operational metrics belong in the public commons and which personal patterns remain strictly off-limits. When residents see rigorous privacy safeguards built into civic portals from day one, public trust—and the long-term credibility of open government—grows substantially stronger.',
  },
  {
    id: 'write-sup-a2',
    level: 'advanced',
    cefr: 'C1–C2',
    genre: 'Reflective Essay',
    title: 'Does Convenience Quietly Erode Everyday Craft?',
    scenario:
      'From instant summaries to one-click meals, modern tools remove friction from daily life. Write a nuanced essay evaluating where removing friction genuinely liberates human time—and where modest effort is actually essential to meaning and skill.',
    minWords: 150,
    maxWords: 260,
    usefulExpressions: [
      'Few would romanticize tedious errands, yet...',
      'Not all friction is created equal...',
      'When shortcuts replace deliberate practice...',
      'The art of modern living lies in...',
    ],
    targetVocabulary: ['friction', 'conflate', 'enduring', 'panacea', 'stewardship'],
    modelResponse:
      'Few people would romanticize standing in drafty queues to pay utility bills or retyping addresses across paper forms; removing administrative drag genuinely liberates hours for rest, family, and creative work. Yet contemporary culture frequently conflates eliminating nuisance with eliminating effort altogether. Not all friction is created equal. Cooking a simple meal from fresh ingredients, drafting an argument from a blank page, or wrestling aloud with an unfamiliar grammatical structure involves productive resistance—the very cognitive engagement through which judgment, taste, and enduring skill are forged. When effortless shortcuts quietly replace deliberate practice, we risk becoming passive consumers of polished outputs we no longer know how to evaluate or repair. Convenience is a welcome tool, albeit never a panacea for a meaningful life. The quiet discipline of modern living lies in automating what merely drains us while fiercely protecting the small, tactile crafts that keep our minds awake.',
  },
  {
    id: 'write-sup-a3',
    level: 'advanced',
    cefr: 'C2',
    genre: 'Executive Memo',
    title: 'Recommending Quality Depth Over Feature Sprawl',
    scenario:
      'Your product leadership team is debating whether to ship six brand-new features this quarter or dedicate the sprint to speed, reliability, and clear documentation. Write a crisp, persuasive memo advocating for focused refinement.',
    minWords: 145,
    maxWords: 245,
    usefulExpressions: [
      'While expanding our feature checklist appears attractive on paper...',
      'Closer inspection of user retention reveals that...',
      'Dedicating one full cycle to reliability would thereby...',
      'In short, disciplined restraint now positions us to...',
    ],
    targetVocabulary: ['salient', 'compound', 'thereby', 'exacerbate', 'pragmatic'],
    modelResponse:
      'Subject: Q3 Roadmap Recommendation — Prioritizing Core Reliability Over Feature Expansion\n\nWhile shipping six headline features this quarter appears attractive on a launch slide, our most salient retention data tells a different story: seventy percent of churned accounts cite sluggish load times, inconsistent offline sync, and unclear onboarding rather than missing tools. Layering new modules atop unresolved technical debt will only exacerbate support load and compound engineering drag into Q4. A far more pragmatic course is to dedicate the upcoming six-week cycle exclusively to performance tuning, bug retirement, and lucid in-app documentation—thereby cutting median launch latency in half and restoring confidence among daily users. Features win initial curiosity, whereas dependable craft earns lasting loyalty. Disciplined restraint this quarter will give our team a cleaner foundation on which future innovations can scale effortlessly.',
  },
];
