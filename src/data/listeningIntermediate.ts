import type { ListeningVideoLesson } from '../types';

export const INTERMEDIATE_LISTENING_VIDEOS: ListeningVideoLesson[] = [
  {
    id: 'list-i1',
    title: 'Try Something New for 30 Days',
    channel: 'TED-Ed · Matt Cutts',
    level: 'intermediate',
    cefr: 'B1',
    topic: 'Habits & Growth',
    accent: 'American (US)',
    durationLabel: '3 min',
    youtubeId: 'UNP03fDSj1U',
    summary:
      'Software engineer Matt Cutts shares how committing to tiny 30-day experiments—like biking to work, taking a daily photo, or writing a novel—made his life more memorable and built lasting confidence.',
    listeningTip:
      'Listen for personal examples Matt lists (photos, sugar, novel writing, Mount Kilimanjaro) and notice how he contrasts big dreams with small sustainable steps.',
    keyVocab: [
      {
        term: 'stuck in a rut',
        meaning: 'trapped in a boring, unchanging routine',
        example: 'He felt stuck in a rut, so he started trying 30-day challenges.',
      },
      {
        term: 'sustainable',
        meaning: 'realistic enough to continue over a long period of time',
        example: 'Small, sustainable changes are much more likely to stick.',
      },
      {
        term: 'give it a shot',
        meaning: 'try something new to see how it goes',
        example: 'Why not pick one small habit and give it a shot for a month?',
      },
    ],
    questions: [
      {
        id: 'li1-q1',
        prompt: 'What inspired Matt Cutts to start doing 30-day challenges?',
        options: [
          'He felt stuck in a rut and wanted to try things he had always meant to do.',
          'His company required every engineer to write a novel.',
          'He wanted to win a cash prize from a television show.',
          'A doctor told him he could never climb mountains.',
        ],
        answerIndex: 0,
        explanation:
          'Matt explains that he felt stuck in a rut and decided to follow the example of philosopher Morgan Spurlock by trying something new for 30 days.',
        timestampSec: 15,
      },
      {
        id: 'li1-q2',
        prompt: 'What happened to Matt’s sense of time during his 30-day photo challenge?',
        options: [
          'The month felt painfully slow and boring.',
          'Instead of flying by forgotten, each day became much more memorable.',
          'He forgot where he had taken almost every photograph.',
          'He stopped enjoying photography completely.',
        ],
        answerIndex: 1,
        explanation:
          'Taking one picture a day made the time memorable—he could recall exactly where he was and what he was doing each day.',
        timestampSec: 55,
      },
      {
        id: 'li1-q3',
        prompt: 'What lesson did Matt learn from writing a 50,000-word novel in 30 days?',
        options: [
          'Anyone should only attempt giant, exhausting challenges.',
          'You can achieve big goals with sleep-deprived bursts, yet small changes stick better.',
          'Writing 1,667 words a day is impossible for engineers.',
          'Novels should always be written in one single weekend.',
        ],
        answerIndex: 1,
        explanation:
          'While he proved he could finish a huge challenge, he concluded that small, sustainable changes are far more likely to last.',
        timestampSec: 115,
      },
      {
        id: 'li1-q4',
        prompt: 'What is Matt’s closing takeaway for the audience?',
        options: [
          'Wait until next year before starting any new habit.',
          'Only subtract bad habits and never add new ones.',
          'The next 30 days will pass anyway, so think of something you want to try and do it.',
          'Thirty days is too short to notice any change in confidence.',
        ],
        answerIndex: 2,
        explanation:
          'He concludes that the next 30 days will pass whether you like it or not, making right now the ideal moment to try a small habit.',
        timestampSec: 165,
      },
    ],
  },
  {
    id: 'list-i2',
    title: 'The Benefits of a Bilingual Brain',
    channel: 'TED-Ed · Mia Nacamulli',
    level: 'intermediate',
    cefr: 'B1–B2',
    topic: 'Language & Neuroscience',
    accent: 'American (US)',
    durationLabel: '5 min',
    youtubeId: 'MMmOLN5zBLY',
    summary:
      'Explore how learning and speaking two or more languages reshapes brain structure, strengthens executive function, and gives both children and adult learners lasting cognitive advantages.',
    listeningTip:
      'Listen carefully for the three categories of bilinguals (compound, coordinate, subordinate) and how the left vs. right brain hemispheres are involved.',
    keyVocab: [
      {
        term: 'active vs. passive skills',
        meaning: 'speaking and writing (active) compared with listening and reading (passive)',
        example: 'Language ability is usually measured across two active and two passive skills.',
      },
      {
        term: 'executive function',
        meaning: 'the brain’s control center for planning, focus, and switching tasks',
        example: 'Regularly switching languages gives your executive function a strong workout.',
      },
      {
        term: 'critical period hypothesis',
        meaning: 'the theory that children absorb language easily due to high brain plasticity',
        example: 'Even beyond the critical period, adults gain major cognitive benefits from a second language.',
      },
    ],
    questions: [
      {
        id: 'li2-q1',
        prompt: 'Which two skills does the video classify as "active" language skills?',
        options: [
          'Listening and reading',
          'Speaking and writing',
          'Memorizing and translating',
          'Singing and listening',
        ],
        answerIndex: 1,
        explanation:
          'The talk defines speaking and writing as active skills, whereas listening and reading are passive skills.',
        timestampSec: 25,
      },
      {
        id: 'li2-q2',
        prompt: 'What is a "compound bilingual" according to the lesson?',
        options: [
          'Someone who learns a second language only at work after age 30',
          'Someone who develops two linguistic codes simultaneously with a single set of concepts',
          'Someone who only reads a second language without speaking it',
          'Someone who forgets their first language completely',
        ],
        answerIndex: 1,
        explanation:
          'Compound bilinguals grow up acquiring two languages together from early childhood, mapping both to the same unified concepts.',
        timestampSec: 75,
      },
      {
        id: 'li2-q3',
        prompt: 'How do adult language learners often differ from children when processing a second language?',
        options: [
          'Adults are unable to gain any cognitive benefits at all.',
          'Adults often approach problems in a second language more rationally and less emotionally.',
          'Adults use only their right hemisphere for grammar.',
          'Adults cannot distinguish between active and passive skills.',
        ],
        answerIndex: 1,
        explanation:
          'Research cited in the lesson shows adults often exhibit less emotional bias and more analytical reasoning in a second language.',
        timestampSec: 175,
      },
      {
        id: 'li2-q4',
        prompt: 'What long-term physical benefit is linked to exercising a bilingual brain?',
        options: [
          'Higher density of gray matter and delayed onset of diseases like Alzheimer’s',
          'Complete elimination of the need for sleep',
          'Shrinking of the brain’s frontal cortex',
          'Slower switching between everyday tasks',
        ],
        answerIndex: 0,
        explanation:
          'The video highlights higher gray matter density and stronger executive function that can delay dementia symptoms by up to five years.',
        timestampSec: 215,
      },
    ],
  },
  {
    id: 'list-i3',
    title: 'How Memories Form and How We Lose Them',
    channel: 'TED-Ed · Catharine Young',
    level: 'intermediate',
    cefr: 'B1–B2',
    topic: 'Memory & Learning',
    accent: 'American (US)',
    durationLabel: '4 min',
    youtubeId: 'yOgAbKJGrTA',
    summary:
      'Learn how fleeting sensory moments become durable long-term memories through synapses and the hippocampus—and why stress, age, and inactivity interfere with recall.',
    listeningTip:
      'Track the metaphor of walking the same path through a forest: listen for what strengthens vs. weakens neural connections.',
    keyVocab: [
      {
        term: 'hippocampus',
        meaning: 'a brain region central to converting short-term into long-term memory',
        example: 'Information passes through the hippocampus before being stored long term.',
      },
      {
        term: 'synapse',
        meaning: 'the microscopic connection point where brain cells pass signals',
        example: 'Repeated recall strengthens the synapses linking a memory together.',
      },
      {
        term: 'chronic stress',
        meaning: 'ongoing, long-lasting stress that wears down body and brain',
        example: 'Chronic stress releases hormones that can hinder memory formation.',
      },
    ],
    questions: [
      {
        id: 'li3-q1',
        prompt: 'How does the video describe what a memory physically is inside the brain?',
        options: [
          'A single video file stored inside one brain cell',
          'A reactivated network of neurons firing across strengthened synaptic connections',
          'A permanent chemical ink written on the skull',
          'A reflex controlled only by the spinal cord',
        ],
        answerIndex: 1,
        explanation:
          'Memories are formed when groups of neurons fire together repeatedly, strengthening the synapses between them.',
        timestampSec: 45,
      },
      {
        id: 'li3-q2',
        prompt: 'Which brain structure plays a crucial role in consolidating new short-term experiences into long-term memory?',
        options: ['The cerebellum', 'The hippocampus', 'The optic nerve', 'The brainstem'],
        answerIndex: 1,
        explanation:
          'The hippocampus helps transfer fragile short-term information into stable long-term memory networks.',
        timestampSec: 95,
      },
      {
        id: 'li3-q3',
        prompt: 'Which factors does the speaker say can impair memory formation over time?',
        options: [
          'Regular physical exercise and learning new skills',
          'Chronic stress, depression, social isolation, and aging',
          'Drinking water and sleeping eight hours',
          'Speaking more than one language',
        ],
        answerIndex: 1,
        explanation:
          'The talk notes that chronic stress, depression, isolation, and age-related changes can shrink hippocampal connections and impair recall.',
        timestampSec: 155,
      },
      {
        id: 'li3-q4',
        prompt: 'What practical habits does the video recommend to keep memory sharp?',
        options: [
          'Avoiding all mental challenges after age 25',
          'Staying physically active, eating well, and continually challenging your brain',
          'Multitasking rapidly while sleep-deprived',
          'Relying exclusively on passive rereading',
        ],
        answerIndex: 1,
        explanation:
          'Exercise boosts blood flow to the brain, while learning new skills keeps building fresh neural pathways.',
        timestampSec: 215,
      },
    ],
  },
  {
    id: 'list-i4',
    title: 'The Benefits of a Good Night’s Sleep',
    channel: 'TED-Ed · Shai Marcu',
    level: 'intermediate',
    cefr: 'B1–B2',
    topic: 'Health & Study Science',
    accent: 'American (US)',
    durationLabel: '5 min',
    youtubeId: 'gedoSfZvBgE',
    summary:
      'Discover what your brain actually does while you sleep—why pulling an all-nighter backfires before an exam, and how slow-wave and REM sleep lock in declarative and procedural knowledge.',
    listeningTip:
      'Listen for the two memory types ("declarative" vs. "procedural") and how different stages of sleep protect each one.',
    keyVocab: [
      {
        term: 'pull an all-nighter',
        meaning: 'stay awake through the entire night studying or working',
        example: 'Pulling an all-nighter can cut your retention by nearly 40 percent.',
      },
      {
        term: 'consolidate',
        meaning: 'combine and strengthen newly learned information so it lasts',
        example: 'Deep sleep consolidates vocabulary you studied earlier that day.',
      },
      {
        term: 'sleep deprivation',
        meaning: 'the state of regularly getting too little sleep',
        example: 'Chronic sleep deprivation hurts attention, mood, and memory recall.',
      },
    ],
    questions: [
      {
        id: 'li4-q1',
        prompt: 'Roughly how much does pulling an all-nighter reduce your ability to retain new facts?',
        options: ['About 5%', 'Nearly 40%', 'Zero percent', 'Exactly 95%'],
        answerIndex: 1,
        explanation:
          'The lesson explains that sacrificing sleep before a test can drop your memory retention rate by around 40%.',
        timestampSec: 50,
      },
      {
        id: 'li4-q2',
        prompt: 'What role does deep slow-wave sleep play in learning?',
        options: [
          'It erases all facts learned earlier that afternoon.',
          'It consolidates declarative memories like vocabulary, dates, and facts.',
          'It prevents the brain from communicating with the cortex.',
          'It only repairs muscles and has no effect on the brain.',
        ],
        answerIndex: 1,
        explanation:
          'During slow-wave sleep, the brain transfers factual (declarative) memories from temporary storage in the hippocampus to long-term storage.',
        timestampSec: 155,
      },
      {
        id: 'li4-q3',
        prompt: 'What type of memory is especially linked with REM (dreaming) sleep?',
        options: [
          'Procedural memory and creative problem-solving connections',
          'Forgetting your own home address',
          'Reflex blinking during daytime',
          'Short-term phone number dialing only',
        ],
        answerIndex: 0,
        explanation:
          'REM sleep strengthens procedural skills (like playing an instrument or fluid speaking patterns) and builds creative links.',
        timestampSec: 205,
      },
      {
        id: 'li4-q4',
        prompt: 'What is the overall study takeaway of Shai Marcu’s talk?',
        options: [
          'Study until 4 a.m. and drink extra coffee.',
          'Sleep is an active, essential partner in memory consolidation—not wasted time.',
          'Only children need regular sleep cycles to learn.',
          'Nap for five minutes instead of sleeping at night.',
        ],
        answerIndex: 1,
        explanation:
          'Sleeping well after studying allows your brain to reorganize and permanently lock in what you practiced.',
        timestampSec: 255,
      },
    ],
  },
  {
    id: 'list-i5',
    title: 'What Is Imposter Syndrome and How Can You Combat It?',
    channel: 'TED-Ed · Elizabeth Cox',
    level: 'intermediate',
    cefr: 'B2',
    topic: 'Psychology & Mindset',
    accent: 'American (US)',
    durationLabel: '4 min',
    youtubeId: 'ZQUxL4Jm1Lo',
    summary:
      'Why do capable students, artists, and even Nobel Prize winners secretly worry they are frauds? Learn where imposter syndrome comes from and practical ways to silence self-doubt.',
    listeningTip:
      'Listen for famous examples (like Maya Angelou or Albert Einstein) and the concept of "pluralistic ignorance".',
    keyVocab: [
      {
        term: 'imposter syndrome',
        meaning: 'the persistent fear that your success is luck and you will be exposed as a fraud',
        example: 'Even experienced professionals sometimes struggle with imposter syndrome.',
      },
      {
        term: 'pluralistic ignorance',
        meaning: 'when everyone privately doubts themselves yet assumes everyone else feels confident',
        example: 'Talking openly about self-doubt breaks pluralistic ignorance.',
      },
      {
        term: 'attribute success to',
        meaning: 'credit or explain an achievement as caused by a specific factor',
        example: 'Try not to attribute all your progress purely to good luck.',
      },
    ],
    questions: [
      {
        id: 'li5-q1',
        prompt: 'How does the video define imposter syndrome?',
        options: [
          'An overconfident belief that you never need to practice',
          'The feeling that you don’t deserve your achievements and others will discover you are a fraud',
          'A memory condition that prevents people from recognizing faces',
          'A fear of speaking in a foreign language only',
        ],
        answerIndex: 1,
        explanation:
          'People experiencing imposter syndrome discount their own competence and worry their success came from luck or fooling others.',
        timestampSec: 25,
      },
      {
        id: 'li5-q2',
        prompt: 'What is "pluralistic ignorance" as explained in the talk?',
        options: [
          'Refusing to read books from other countries',
          'When people quietly doubt themselves while mistakenly believing they are the only ones who feel that way',
          'A classroom test with too many multiple-choice options',
          'Ignoring helpful feedback from mentors',
        ],
        answerIndex: 1,
        explanation:
          'Because most people hide their insecurities, everyone assumes others feel totally confident—making self-doubt feel isolating.',
        timestampSec: 110,
      },
      {
        id: 'li5-q3',
        prompt: 'Who is affected by imposter syndrome according to the lesson?',
        options: [
          'Only beginners in their first week of school',
          'People across all backgrounds, including highly accomplished writers and scientists',
          'Only people who fail exams repeatedly',
          'Exclusively actors and stage performers',
        ],
        answerIndex: 1,
        explanation:
          'The lesson notes that even iconic thinkers like Maya Angelou and Albert Einstein experienced feelings of self-doubt.',
        timestampSec: 75,
      },
      {
        id: 'li5-q4',
        prompt: 'What is one key strategy the speaker recommends for combating imposter syndrome?',
        options: [
          'Hide your doubts completely so no one ever knows.',
          'Talk openly about your feelings with peers and acknowledge your actual effort and growth.',
          'Avoid taking on any challenging new projects.',
          'Wait until you feel 100% fearless before applying for anything.',
        ],
        answerIndex: 1,
        explanation:
          'Sharing self-doubt openly reveals how common it is, helping you evaluate your real skills more fairly.',
        timestampSec: 195,
      },
    ],
  },
  {
    id: 'list-i6',
    title: '5 Ways to Listen Better',
    channel: 'TED · Julian Treasure',
    level: 'intermediate',
    cefr: 'B1–B2',
    topic: 'Active Listening',
    accent: 'British (UK)',
    durationLabel: '8 min',
    youtubeId: 'cSohjlYQI2A',
    summary:
      'Sound expert Julian Treasure explains why modern noise is dulling our listening skills and shares five practical daily exercises—including silence, the mixer, and RASA—to listen consciously.',
    listeningTip:
      'Listen for the acronym RASA (Receive, Appreciate, Summarize, Ask) and the five specific listening exercises he numbers clearly.',
    keyVocab: [
      {
        term: 'conscious listening',
        meaning: 'paying full, intentional attention to sound and meaning',
        example: 'Conscious listening creates deeper understanding between people.',
      },
      {
        term: 'savor',
        meaning: 'enjoy something slowly and attentively',
        example: 'Try savoring everyday rhythms like rain or a boiling kettle.',
      },
      {
        term: 'retain',
        meaning: 'keep or remember information over time',
        example: 'We typically retain only about 25 percent of what we hear.',
      },
    ],
    questions: [
      {
        id: 'li6-q1',
        prompt: 'According to Julian Treasure, roughly how much of what we hear do we actually retain?',
        options: ['About 90%', 'About 60%', 'Only about 25%', 'Less than 2%'],
        answerIndex: 2,
        explanation:
          'He notes that we spend roughly 60% of communication time listening, yet we retain only around 25% of it.',
        timestampSec: 30,
      },
      {
        id: 'li6-q2',
        prompt: 'What is the first daily listening exercise Julian recommends?',
        options: [
          'Three minutes of silence each day to reset your ears',
          'Listening to three podcasts at double speed simultaneously',
          'Wearing noise-canceling headphones during conversations',
          'Speaking louder in crowded restaurants',
        ],
        answerIndex: 0,
        explanation:
          'Three minutes of daily silence recalibrates your ears so you can perceive quieter nuances again.',
        timestampSec: 235,
      },
      {
        id: 'li6-q3',
        prompt: 'What does "the mixer" exercise ask you to do in a noisy place like a coffee shop?',
        options: [
          'Ask the barista to turn off all background music',
          'Count how many individual channels of sound you can distinguish',
          'Record strangers on your phone',
          'Leave immediately for a library',
        ],
        answerIndex: 1,
        explanation:
          'In "the mixer" exercise, you train acoustic focus by identifying separate sound layers—voices, birds, espresso machines, footsteps.',
        timestampSec: 270,
      },
      {
        id: 'li6-q4',
        prompt: 'In the acronym RASA for active listening, what do the four letters stand for?',
        options: [
          'Read, Answer, Speak, Applaud',
          'Receive, Appreciate, Summarize, Ask',
          'React, Argue, Switch, Agree',
          'Record, Analyze, Skip, Assess',
        ],
        answerIndex: 1,
        explanation:
          'RASA stands for Receive (pay attention), Appreciate (small vocal cues), Summarize ("So..."), and Ask follow-up questions.',
        timestampSec: 365,
      },
    ],
  },
  {
    id: 'list-i7',
    title: 'The First 20 Hours — How to Learn Anything',
    channel: 'TEDx · Josh Kaufman',
    level: 'intermediate',
    cefr: 'B1–B2',
    topic: 'Rapid Skill Acquisition',
    accent: 'American (US)',
    durationLabel: '19 min',
    youtubeId: '5MgBikgcWnY',
    summary:
      'Author Josh Kaufman debunks the myth that learning a new skill takes 10,000 hours, showing how 20 hours of deliberate, focused practice (45 minutes a day for a month) takes you from zero to remarkably capable.',
    listeningTip:
      'Focus on the four simple steps Josh outlines for rapid skill acquisition and listen for how he applies them to learning the ukulele!',
    keyVocab: [
      {
        term: 'deconstruct a skill',
        meaning: 'break a complex skill down into small, manageable sub-skills',
        example: 'Deconstructing English into core vocabulary and key patterns speeds up progress.',
      },
      {
        term: 'deliberate practice',
        meaning: 'focused practice with clear goals and immediate self-correction',
        example: 'Twenty hours of deliberate practice beats months of distracted browsing.',
      },
      {
        term: 'emotional barrier',
        meaning: 'feeling silly or frustrated when you are new at something',
        example: 'The biggest obstacle to starting a skill is emotional, not intellectual.',
      },
    ],
    questions: [
      {
        id: 'li7-q1',
        prompt: 'Why does Josh Kaufman say the famous "10,000-hour rule" is often misunderstood?',
        options: [
          '10,000 hours is for becoming an elite world-class expert, not for getting reasonably good at a new skill.',
          'Nobody has ever practiced anything for 10,000 hours.',
          '10,000 hours only applies to reading novels.',
          'Learning actually requires 50,000 hours before you can start.',
        ],
        answerIndex: 0,
        explanation:
          'Research on 10,000 hours measured world-class mastery in ultra-competitive fields; getting genuinely good takes roughly 20 focused hours.',
        timestampSec: 185,
      },
      {
        id: 'li7-q2',
        prompt: 'What is the very first step in Josh Kaufman’s 4-step method for learning a skill?',
        options: [
          'Buy the most expensive equipment available',
          'Deconstruct the skill into smaller sub-skills and practice the most important ones first',
          'Read twenty textbooks before trying anything practical',
          'Practice only once every two weeks',
        ],
        answerIndex: 1,
        explanation:
          'Most skills are bundles of smaller sub-skills; identifying and practicing the high-leverage pieces first accelerates progress.',
        timestampSec: 520,
      },
      {
        id: 'li7-q3',
        prompt: 'According to Josh, what is the biggest barrier keeping adults from learning something new?',
        options: [
          'Lack of intelligence',
          'Not enough free time in a century',
          'The emotional barrier of feeling foolish or clumsy at the beginning',
          'Too many helpful tutorials online',
        ],
        answerIndex: 2,
        explanation:
          'Nobody likes feeling incompetent at first; pre-committing to 20 hours helps you push past that early frustration barrier.',
        timestampSec: 710,
      },
      {
        id: 'li7-q4',
        prompt: 'How did Josh prove his 20-hour method live on stage?',
        options: [
          'By speaking six languages simultaneously',
          'By playing a medley of pop songs on the ukulele after 20 hours of practice',
          'By solving a 10,000-piece puzzle blindfolded',
          'By running a marathon during the talk',
        ],
        answerIndex: 1,
        explanation:
          'He learned just four core chords on the ukulele in under 20 hours and performed a recognizable song medley live for the audience.',
        timestampSec: 880,
      },
    ],
  },
  {
    id: 'list-i8',
    title: 'Grit: The Power of Passion and Perseverance',
    channel: 'TED · Angela Lee Duckworth',
    level: 'intermediate',
    cefr: 'B2',
    topic: 'Education & Motivation',
    accent: 'American (US)',
    durationLabel: '6 min',
    youtubeId: 'H14bBuluwB8',
    summary:
      'Psychologist Angela Lee Duckworth explains why IQ alone did not predict which students succeeded in her math classroom—and why "grit" and a growth mindset matter far more for long-term goals.',
    listeningTip:
      'Listen for her definition of grit ("sticking with your future, day in, day out") and the concept of "growth mindset" developed by Carol Dweck.',
    keyVocab: [
      {
        term: 'perseverance',
        meaning: 'continuing steadily toward a goal despite difficulty or slow progress',
        example: 'Grit combines deep passion with long-term perseverance.',
      },
      {
        term: 'growth mindset',
        meaning: 'the belief that your ability to learn is not fixed and improves with effort',
        example: 'Students with a growth mindset bounce back faster after setbacks.',
      },
      {
        term: 'marathon, not a sprint',
        meaning: 'a long-term effort requiring steady pacing rather than a brief burst',
        example: 'Becoming fluent in English is a marathon, not a sprint.',
      },
    ],
    questions: [
      {
        id: 'li8-q1',
        prompt: 'What surprised Angela Duckworth when she taught seventh-grade math in New York City?',
        options: [
          'Her best performers were not always the students with the highest IQ scores.',
          'Math homework was unnecessary for high grades.',
          'Only students who already knew calculus did well.',
          'Test scores depended purely on classroom seating.',
        ],
        answerIndex: 0,
        explanation:
          'Some of her strongest students did not have top IQ scores, while some very smart students struggled—leading her to study motivation and grit.',
        timestampSec: 40,
      },
      {
        id: 'li8-q2',
        prompt: 'How does Angela Duckworth define "grit"?',
        options: [
          'Having natural talent without ever needing to study',
          'Passion and perseverance for very long-term goals',
          'Memorizing answers the night before a single test',
          'Competing aggressively against classmates',
        ],
        answerIndex: 1,
        explanation:
          'She describes grit as stamina—living life like a marathon, not a sprint, and sticking with your goals year after year.',
        timestampSec: 175,
      },
      {
        id: 'li8-q3',
        prompt: 'What relationship did her research find between talent and grit?',
        options: [
          'Talented people are always the grittiest.',
          'Grit is usually unrelated—or even slightly inversely related—to measures of talent.',
          'Only athletes can measure grit.',
          'Talent guarantees finishing difficult programs.',
        ],
        answerIndex: 1,
        explanation:
          'Her data across West Point cadets, spelling bee contestants, and schools showed many talented individuals fail to follow through on commitments.',
        timestampSec: 235,
      },
      {
        id: 'li8-q4',
        prompt: 'What idea does she mention as the most promising way so far to build grit?',
        options: [
          'Avoiding all difficult assignments',
          'Cultivating a "growth mindset"—knowing the brain grows when challenged',
          'Giving students fewer opportunities to practice',
          'Focusing only on innate IQ testing',
        ],
        answerIndex: 1,
        explanation:
          'When learners understand that failure is not permanent and the brain strengthens through effort, they persevere much more.',
        timestampSec: 280,
      },
    ],
  },
  {
    id: 'list-i9',
    title: '10 Ways to Have a Better Conversation',
    channel: 'TED · Celeste Headlee',
    level: 'intermediate',
    cefr: 'B2',
    topic: 'Communication Skills',
    accent: 'American (US)',
    durationLabel: '12 min',
    youtubeId: 'R1vskiVDwl4',
    summary:
      'Veteran radio host Celeste Headlee shares ten sharp, memorable rules for genuine human conversation—from asking open-ended questions to resisting the urge to equate your experience with someone else’s.',
    listeningTip:
      'Count along with her 10 clear numbered rules and notice how she uses humor and radio-interview examples to illustrate each point.',
    keyVocab: [
      {
        term: 'open-ended question',
        meaning: 'a question beginning with who, what, when, where, why, or how that invites a full answer',
        example: 'Ask open-ended questions like "What was that like?" instead of yes/no questions.',
      },
      {
        term: 'go with the flow',
        meaning: 'let a conversation unfold naturally instead of clinging to an earlier thought',
        example: 'Let stray thoughts pass out of your mind so you can stay present.',
      },
      {
        term: 'pontificate',
        meaning: 'speak pompously as if your opinion is the only truth',
        example: 'Enter every conversation assuming you have something to learn, not to pontificate.',
      },
    ],
    questions: [
      {
        id: 'li9-q1',
        prompt: 'Why does Celeste Headlee advise against "pretending" to pay attention (nodding and smiling)?',
        options: [
          'Because nodding is rude in radio studios',
          'Because if you genuinely pay attention, you don’t need to fake looking interested',
          'Because eye contact prevents people from remembering names',
          'Because conversations should always happen by text message',
        ],
        answerIndex: 1,
        explanation:
          'She argues that all the classic tricks ("nod, smile, look them in the eye") are unnecessary if you actually listen with real curiosity.',
        timestampSec: 165,
      },
      {
        id: 'li9-q2',
        prompt: 'What type of questions does she recommend journalists and good conversationalists ask?',
        options: [
          'Simple yes-or-no questions',
          'Leading questions that suggest the answer',
          'Open-ended questions starting with who, what, where, when, why, or how',
          'Only questions about dates and statistics',
        ],
        answerIndex: 2,
        explanation:
          'Open-ended questions give the other person room to describe their experience thoughtfully rather than giving a one-word reply.',
        timestampSec: 345,
      },
      {
        id: 'li9-q3',
        prompt: 'Why does she warn against saying "I know exactly how you feel" and immediately sharing your own story?',
        options: [
          'Because every experience is individual, and shifting focus back to yourself is not about the other person',
          'Because nobody ever experiences similar emotions',
          'Because radio hosts are forbidden from telling stories',
          'Because short stories always take too long',
        ],
        answerIndex: 0,
        explanation:
          'Equating someone’s grief or work stress with your own story steals the spotlight; conversations are not a promotional opportunity.',
        timestampSec: 475,
      },
      {
        id: 'li9-q4',
        prompt: 'What is her final, overarching rule that summarizes all ten tips?',
        options: [
          'Always prepare a ten-page script before meeting anyone.',
          'Be interested in other people—be prepared to be amazed.',
          'Talk for at least 80% of every discussion.',
          'Never ask questions about topics you don’t already know.',
        ],
        answerIndex: 1,
        explanation:
          'Her closing message is simple: go out, talk to people, listen to them, and stay genuinely curious and open to being amazed.',
        timestampSec: 650,
      },
    ],
  },
  {
    id: 'list-i10',
    title: 'An Antidote to Dissatisfaction',
    channel: 'Kurzgesagt – In a Nutshell',
    level: 'intermediate',
    cefr: 'B2',
    topic: 'Science & Gratitude',
    accent: 'International',
    durationLabel: '10 min',
    youtubeId: 'WPPPFqsECz0',
    summary:
      'Kurzgesagt examines the evolutionary psychology of gratitude—why human brains are wired to notice threats and flaws, and how a tiny weekly gratitude habit measurably rewires mood and relationships.',
    listeningTip:
      'Listen for the crisp narrator pacing and scientific terms like "antidote", "evolutionary trait", and "neural pathways".',
    keyVocab: [
      {
        term: 'antidote',
        meaning: 'something that counteracts or relieves a negative condition',
        example: 'Practicing gratitude can act as a quiet antidote to constant dissatisfaction.',
      },
      {
        term: 'take for granted',
        meaning: 'fail to appreciate something good because you are so used to it',
        example: 'It is easy to take safe drinking water and close friends for granted.',
      },
      {
        term: 'rewire',
        meaning: 'gradually reshape habitual thought patterns in the brain',
        example: 'Consistent reflection can slowly rewire how we notice everyday moments.',
      },
    ],
    questions: [
      {
        id: 'li10-q1',
        prompt: 'Why did gratitude likely evolve in humans according to the video?',
        options: [
          'To encourage cooperation, trust, and mutual help within early human groups',
          'To help ancient humans run faster than predators',
          'To make people forget past dangers completely',
          'To replace spoken language in small villages',
        ],
        answerIndex: 0,
        explanation:
          'Gratitude acted as a social glue, motivating people to reciprocate kindness and build stronger cooperative communities.',
        timestampSec: 120,
      },
      {
        id: 'li10-q2',
        prompt: 'Why do humans naturally struggle with ongoing dissatisfaction even when life is comfortable?',
        options: [
          'Because our brains quickly adapt to good things and scan for problems or missing things',
          'Because modern life has zero conveniences',
          'Because gratitude is biologically impossible for adults',
          'Because people only feel happy during winter',
        ],
        answerIndex: 0,
        explanation:
          'Our brains are tuned to focus on threats, comparisons, and what is lacking rather than automatically savoring what is already going well.',
        timestampSec: 230,
      },
      {
        id: 'li10-q3',
        prompt: 'What simple practice does the video highlight from psychology experiments?',
        options: [
          'Writing down a few specific things you are grateful for once or twice a week',
          'Buying an expensive gift for yourself every morning',
          'Deleting all photos from your phone',
          'Avoiding conversations with close friends',
        ],
        answerIndex: 0,
        explanation:
          'Studies show that briefly journaling a few specific things you appreciate—even just a few minutes a week—creates measurable gains in wellbeing.',
        timestampSec: 390,
      },
      {
        id: 'li10-q4',
        prompt: 'How does regular gratitude affect the brain over time according to the narration?',
        options: [
          'It immediately erases all stress forever after one minute.',
          'It gradually trains attention to notice positive details more easily.',
          'It makes people less likely to help others.',
          'It reduces sleep quality during the week.',
        ],
        answerIndex: 1,
        explanation:
          'Like exercising a muscle, practicing gratitude reinforces pathways that spot kindness and small everyday joys rather than only flaws.',
        timestampSec: 495,
      },
    ],
  },
];
