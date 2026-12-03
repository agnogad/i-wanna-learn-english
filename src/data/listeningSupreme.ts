import type { ListeningVideoLesson } from '../types';

export const SUPREME_LISTENING_VIDEOS: ListeningVideoLesson[] = [
  // =========================================================================
  // BEGINNER (A2) — 2 accessible, clear English talks
  // =========================================================================
  {
    id: 'list-sup-b1',
    title: 'The Secrets of Learning a New Language',
    channel: 'TED — Lýdia Machová',
    level: 'beginner',
    cefr: 'A2',
    topic: 'Language Habits',
    accent: 'International',
    durationLabel: '10 min',
    youtubeId: 'o_XVt5rdpFY',
    summary:
      'Polyglot mentor Lýdia Machová explains why successful language learners do not rely on special genetics—instead, they build enjoyable daily routines, use effective systems like spaced repetition, and stay patient.',
    listeningTip:
      'Listen for the four clear pillars she introduces ("enjoyment", "method", "system", and "patience")—signpost words like "first", "second", and "finally" help you track each main idea.',
    keyVocab: [
      {
        term: 'polyglot',
        meaning: 'a person who speaks several different languages',
        example: 'She interviewed dozens of polyglots to compare their study habits.',
      },
      {
        term: 'consistent',
        meaning: 'happening regularly in the same steady way over time',
        example: 'Consistent ten-minute sessions beat rare three-hour marathons.',
      },
      {
        term: 'spaced repetition',
        meaning: 'reviewing words right before you forget them to strengthen memory',
        example: 'Spaced repetition helps learners move words into long-term recall.',
      },
    ],
    questions: [
      {
        id: 'lsb1-q1',
        prompt: 'What is the one thing all successful polyglots in the talk have in common?',
        options: [
          'They all studied at the exact same university',
          'They all found a way to genuinely enjoy learning languages',
          'They all memorized entire dictionaries word for word',
          'They all lived abroad before turning ten years old',
        ],
        answerIndex: 1,
        explanation: 'The speaker emphasizes that while methods vary widely, every successful learner makes the process enjoyable.',
        timestampSec: 120,
      },
      {
        id: 'lsb1-q2',
        prompt: 'What practical example of enjoying a language does she suggest for TV lovers?',
        options: [
          'Watching a favorite familiar series in the target language',
          'Turning off the sound completely while watching movies',
          'Writing a ten-page essay after every episode',
          'Avoiding entertainment until reaching C2 fluency',
        ],
        answerIndex: 0,
        explanation: 'Rewatching a show you already love in your target language makes listening engaging and easy to follow.',
        timestampSec: 215,
      },
      {
        id: 'lsb1-q3',
        prompt: 'Besides enjoyment, what helps learners actually remember new vocabulary long-term?',
        options: [
          'Cramming once a month before a holiday',
          'Using effective memory methods like spaced repetition in a daily system',
          'Only studying grammar rules without audio',
          'Translating every word into three languages at once',
        ],
        answerIndex: 1,
        explanation: 'She recommends combining effective methods like spaced repetition with a scheduled daily system.',
        timestampSec: 360,
      },
      {
        id: 'lsb1-q4',
        prompt: 'Why does the speaker highlight "patience" as her fourth principle?',
        options: [
          'Because fluency takes steady months of practice, even though real progress happens quickly',
          'Because textbooks take years to ship by mail',
          'Because you should wait five years before speaking aloud',
          'Because adults cannot improve their pronunciation',
        ],
        answerIndex: 0,
        explanation: 'Sustainable fluency grows steadily over months of daily contact, rewarding patient persistence.',
        timestampSec: 510,
      },
    ],
  },
  {
    id: 'list-sup-b2',
    title: 'How to Learn Any Language in Six Months',
    channel: 'TEDx — Chris Lonsdale',
    level: 'beginner',
    cefr: 'A2',
    topic: 'Practical Immersion',
    accent: 'International',
    durationLabel: '18 min',
    youtubeId: 'd0yGdNEWdn0',
    summary:
      'Psychologist Chris Lonsdale breaks down five clear principles and seven everyday actions—including focusing on relevant words, using language as a real communication tool from day one, and training your facial muscles.',
    listeningTip:
      'Notice how clearly he numbers his principles ("Principle one", "Principle two") and uses concrete stories like learning to drive or surviving in a forest.',
    keyVocab: [
      {
        term: 'relevant',
        meaning: 'directly connected and useful to your real daily life',
        example: 'Your brain remembers words much faster when they feel personally relevant.',
      },
      {
        term: 'comprehension',
        meaning: 'the ability to understand spoken or written meaning',
        example: 'Listening for overall comprehension matters more than catching every word.',
      },
      {
        term: 'physiological',
        meaning: 'related to how the physical body and muscles work',
        example: 'Speaking smoothly is partly physiological training for the tongue and lips.',
      },
    ],
    questions: [
      {
        id: 'lsb2-q1',
        prompt: 'According to the talk, what kind of language content does the human brain remember fastest?',
        options: [
          'Random lists of rare technical terms',
          'Content that is personally relevant to your goals and daily life',
          'Long chapters copied silently without audio',
          'Rules memorized strictly before speaking',
        ],
        answerIndex: 1,
        explanation: 'He explains that attention and memory lock onto information directly relevant to your own life and goals.',
        timestampSec: 210,
      },
      {
        id: 'lsb2-q2',
        prompt: 'How should beginners treat a new language from day one?',
        options: [
          'As a tool for real communication right away',
          'As a math exam where mistakes must be avoided',
          'As a silent reading exercise for the first year',
          'As something only children can master',
        ],
        answerIndex: 0,
        explanation: 'Treating English as a practical communication tool from day one accelerates active recall.',
        timestampSec: 340,
      },
      {
        id: 'lsb2-q3',
        prompt: 'Why does the speaker say speaking a new language involves physical training?',
        options: [
          'Because learners must run while listening to audio',
          'Because your face and mouth muscles must practice producing new sounds',
          'Because carrying heavy textbooks builds strength',
          'Because standing up is required during exams',
        ],
        answerIndex: 1,
        explanation: 'Pronouncing unfamiliar vowels and consonants trains dozens of fine facial and tongue muscles.',
        timestampSec: 540,
      },
      {
        id: 'lsb2-q4',
        prompt: 'Which emotional state helps your brain absorb new language best?',
        options: [
          'Anxious and afraid of tiny slips',
          'Relaxed, curious, and comfortable with some ambiguity',
          'Exhausted after staying awake all night',
          'Frustrated whenever an unknown word appears',
        ],
        answerIndex: 1,
        explanation: 'A calm, curious mood that tolerates partial understanding allows the brain to acquire patterns naturally.',
        timestampSec: 690,
      },
    ],
  },

  // =========================================================================
  // INTERMEDIATE (B1–B2) — 2 engaging psychology & productivity talks
  // =========================================================================
  {
    id: 'list-sup-i1',
    title: 'How to Get Your Brain to Focus',
    channel: 'TEDx — Chris Bailey',
    level: 'intermediate',
    cefr: 'B1–B2',
    topic: 'Focus & Attention',
    accent: 'American (US)',
    durationLabel: '15 min',
    youtubeId: 'Hu4Yvq-g7_Y',
    summary:
      'Productivity author Chris Bailey explores why overstimulated brains crave constant novelty and explains how deliberate boredom, single-tasking, and "scatterfocus" restore deep concentration and creativity.',
    listeningTip:
      'Pay attention to his contrast between "hyperfocus" (deep intentional work) and "scatterfocus" (letting your mind wander without a screen).',
    keyVocab: [
      {
        term: 'novelty bias',
        meaning: 'the brain’s tendency to reward new notifications or distractions over steady work',
        example: 'Checking messages every five minutes feeds our brain’s novelty bias.',
      },
      {
        term: 'overstimulated',
        meaning: 'receiving too much rapid sensory or digital input to rest calmly',
        example: 'An overstimulated mind struggles to settle into a long book.',
      },
      {
        term: 'deliberate',
        meaning: 'done intentionally and thoughtfully rather than by accident',
        example: 'Deliberate screen-free walks often spark fresh solutions.',
      },
    ],
    questions: [
      {
        id: 'lsi1-q1',
        prompt: 'Why does our brain keep checking notifications even when we know we should focus?',
        options: [
          'Because screens improve short-term memory',
          'Because the brain has a built-in novelty bias that rewards fresh stimulation',
          'Because work tasks are always too easy',
          'Because quiet environments make people fall asleep instantly',
        ],
        answerIndex: 1,
        explanation: 'Bailey explains that novelty triggers small rewards in the brain, making constant switching hard to resist.',
        timestampSec: 185,
      },
      {
        id: 'lsi1-q2',
        prompt: 'What surprising habit did the speaker test to reset his overstimulated attention span?',
        options: [
          'Drinking twice as much espresso each morning',
          'Intentionally making time for calm, screen-free boredom',
          'Working simultaneously on three monitors',
          'Listening to podcasts at triple speed all day',
        ],
        answerIndex: 1,
        explanation: 'Lowering stimulation through deliberate screen-free pauses allows the brain’s baseline focus to recover.',
        timestampSec: 390,
      },
      {
        id: 'lsi1-q3',
        prompt: 'What happens during "scatterfocus" when you let your mind wander without distractions?',
        options: [
          'Your brain connects ideas, plans ahead, and sparks creative insights',
          'You forget everything you studied earlier that day',
          'Your heart rate rises sharply',
          'You lose track of basic grammar rules',
        ],
        answerIndex: 0,
        explanation: 'Unplugged mind-wandering helps the brain connect past memories, present problems, and future plans.',
        timestampSec: 610,
      },
      {
        id: 'lsi1-q4',
        prompt: 'Which practical daily step best reflects the talk’s main advice?',
        options: [
          'Keep your phone face-up beside your study notebook',
          'Reduce background stimulation so focused study feels natural again',
          'Never take breaks during a four-hour session',
          'Switch topics every three minutes to stay entertained',
        ],
        answerIndex: 1,
        explanation: 'Taming overstimulation makes sustained attention feel calm and sustainable rather than forced.',
        timestampSec: 780,
      },
    ],
  },
  {
    id: 'list-sup-i2',
    title: 'The Brain-Changing Benefits of Exercise',
    channel: 'TED — Wendy Suzuki',
    level: 'intermediate',
    cefr: 'B2',
    topic: 'Neuroscience & Health',
    accent: 'American (US)',
    durationLabel: '13 min',
    youtubeId: 'BHY0FxzoKZE',
    summary:
      'Neuroscientist Wendy Suzuki explains how even a single workout boosts mood and attention immediately, while regular aerobic movement physically strengthens the hippocampus and prefrontal cortex for lifelong memory protection.',
    listeningTip:
      'Listen for scientific terms explained in plain English—"hippocampus" (long-term memory) and "prefrontal cortex" (decision-making and focus).',
    keyVocab: [
      {
        term: 'neurotransmitter',
        meaning: 'a chemical messenger in the brain that shapes mood, energy, and focus',
        example: 'A brisk walk releases neurotransmitters that lift mood immediately.',
      },
      {
        term: 'hippocampus',
        meaning: 'the brain region essential for forming and retaining long-term memories',
        example: 'Regular aerobic movement stimulates new cells in the hippocampus.',
      },
      {
        term: 'protective effect',
        meaning: 'a long-term benefit that guards health against future decline',
        example: 'Consistent exercise builds a lasting protective effect for brain aging.',
      },
    ],
    questions: [
      {
        id: 'lsi2-q1',
        prompt: 'What immediate effect does a single workout have on the brain?',
        options: [
          'It permanently doubles IQ overnight',
          'It lifts mood and sharpens focus for hours right afterward',
          'It prevents people from remembering new names',
          'It replaces the need for nighttime sleep',
        ],
        answerIndex: 1,
        explanation: 'Suzuki notes that even one workout boosts mood-enhancing neurotransmitters and improves focus immediately.',
        timestampSec: 210,
      },
      {
        id: 'lsi2-q2',
        prompt: 'Which two key brain areas grow stronger with consistent long-term exercise?',
        options: [
          'The hippocampus and the prefrontal cortex',
          'Only the visual and balance centers',
          'The ear canal and optic nerve',
          'Neither area changes in adulthood',
        ],
        answerIndex: 0,
        explanation: 'Regular aerobic activity strengthens both the hippocampus (memory) and the prefrontal cortex (attention and planning).',
        timestampSec: 360,
      },
      {
        id: 'lsi2-q3',
        prompt: 'According to the speaker, do you have to become an elite athlete to gain these brain benefits?',
        options: [
          'Yes—only marathon runners see real cognitive changes',
          'No—three to four brisk 30-minute aerobic sessions a week are enough',
          'Yes—two hours of heavy lifting every day is required',
          'No—standing up for thirty seconds once a week is identical',
        ],
        answerIndex: 1,
        explanation: 'She reassures listeners that brisk walking or moderate aerobic movement 3–4 times weekly delivers powerful gains.',
        timestampSec: 615,
      },
      {
        id: 'lsi2-q4',
        prompt: 'How does Suzuki describe exercise’s long-term role as we age?',
        options: [
          'Like building a stronger cognitive reserve that protects the brain against decline',
          'As a short-term mood trick that stops working after age forty',
          'As useful only for physical flexibility, not memory',
          'As less effective than solving crossword puzzles alone',
        ],
        answerIndex: 0,
        explanation: 'She compares a well-exercised brain to a bigger, stronger muscle that resists age-related cognitive decline far longer.',
        timestampSec: 520,
      },
    ],
  },

  // =========================================================================
  // ADVANCED (C1–C2) — 2 iconic TED talks on education & leadership rhetoric
  // =========================================================================
  {
    id: 'list-sup-a1',
    title: 'Do Schools Kill Creativity?',
    channel: 'TED — Sir Ken Robinson',
    level: 'advanced',
    cefr: 'C1–C2',
    topic: 'Education & Rhetoric',
    accent: 'British (UK)',
    durationLabel: '19 min',
    youtubeId: 'iG9CE55wbtY',
    summary:
      'In one of the most celebrated British speeches of modern times, Sir Ken Robinson blends dry understated humor with incisive social critique to argue that education systems must value creativity as highly as literacy.',
    listeningTip:
      'Pay close attention to British understatement, deadpan timing, and comedic callbacks—Robinson frequently sets up an earnest premise before landing a sharp ironic twist.',
    keyVocab: [
      {
        term: 'stigmatize',
        meaning: 'treat something as shameful or worthy of disapproval',
        example: 'Schools often stigmatize mistakes, making adults afraid to take creative risks.',
      },
      {
        term: 'hierarchy',
        meaning: 'a ranked system placing certain subjects or roles above others',
        example: 'He questions why mathematics always sits atop the school subject hierarchy.',
      },
      {
        term: 'unpredictable',
        meaning: 'impossible to foresee reliably in advance',
        example: 'Children entering school today will retire into an unpredictable future.',
      },
    ],
    questions: [
      {
        id: 'lsa1-q1',
        prompt: 'What central argument does Sir Ken Robinson make about creativity in education?',
        options: [
          'Creativity should be taught only to university art majors',
          'Creativity deserves the exact same status in education as literacy',
          'Standardized exams are the best measure of original thinking',
          'Children become more creative automatically as they enter high school',
        ],
        answerIndex: 1,
        explanation: 'Robinson argues explicitly that creativity is just as essential in education as literacy and should share equal status.',
        timestampSec: 185,
      },
      {
        id: 'lsa1-q2',
        prompt: 'Why does Robinson claim that fear of making mistakes undermines originality?',
        options: [
          'Because if you are not prepared to be wrong, you will never come up with anything original',
          'Because teachers never grade creative assignments',
          'Because mistakes only happen in mathematics',
          'Because young children refuse to guess answers',
        ],
        answerIndex: 0,
        explanation: 'He notes that stigmatizing mistakes educates people out of their creative capacities since originality demands trial and error.',
        timestampSec: 345,
      },
      {
        id: 'lsa1-q3',
        prompt: 'What does Robinson observe about the global hierarchy of school subjects?',
        options: [
          'Music and dance receive the largest budgets worldwide',
          'Nearly every system puts mathematics and languages at the top and the arts at the bottom',
          'Each country ranks subjects in completely opposite orders',
          'Physical movement is prioritized over university preparation',
        ],
        answerIndex: 1,
        explanation: 'He observes that industrial-era schooling almost universally ranks math/languages highest and dance/arts lowest.',
        timestampSec: 520,
      },
      {
        id: 'lsa1-q4',
        prompt: 'What is the point of his story about choreographer Gillian Lynne?',
        options: [
          'To show that some people think most clearly through movement rather than sitting still',
          'To argue that every student should become a professional dancer',
          'To criticize British doctors from the 1930s',
          'To prove that fidgeting always prevents learning',
        ],
        answerIndex: 0,
        explanation: 'Gillian Lynne wasn’t broken—she needed to move to think, illustrating how diverse intelligence flourishes when recognized.',
        timestampSec: 940,
      },
    ],
  },
  {
    id: 'list-sup-a2',
    title: 'Why Good Leaders Make You Feel Safe',
    channel: 'TED — Simon Sinek',
    level: 'advanced',
    cefr: 'C1',
    topic: 'Leadership & Culture',
    accent: 'American (US)',
    durationLabel: '12 min',
    youtubeId: 'lmyZMtPVodo',
    summary:
      'Author Simon Sinek examines how trust and psychological safety emerge inside resilient organizations, contrasting short-term self-protection with leaders who expand a "circle of safety" around their people.',
    listeningTip:
      'Listen for vivid storytelling transitions, parallel sentence rhythms, and how he turns evolutionary concepts ("internal vs. external danger") into modern workplace lessons.',
    keyVocab: [
      {
        term: 'circle of safety',
        meaning: 'a workplace culture of trust where people protect rather than undermine one another',
        example: 'When leaders build a circle of safety, teams spend energy on real challenges instead of office politics.',
      },
      {
        term: 'cynicism',
        meaning: 'a guarded attitude assuming others act purely out of self-interest',
        example: 'Short-term layoffs often breed quiet cynicism across remaining staff.',
      },
      {
        term: 'reciprocal',
        meaning: 'mutual; given and returned equally between two sides',
        example: 'Genuine loyalty between leadership and teams is always reciprocal.',
      },
    ],
    questions: [
      {
        id: 'lsa2-q1',
        prompt: 'What happens inside an organization when employees feel unsafe internally?',
        options: [
          'They collaborate twice as fast to impress management',
          'They spend valuable energy protecting themselves from colleagues rather than solving external challenges',
          'They stop noticing outside competitors completely',
          'They automatically volunteer for higher-risk projects',
        ],
        answerIndex: 1,
        explanation: 'Sinek explains that internal politics and fear drain energy away from serving customers and adapting to outside threats.',
        timestampSec: 215,
      },
      {
        id: 'lsa2-q2',
        prompt: 'How did CEO Bob Chapman handle a severe downturn differently from conventional executives?',
        options: [
          'He quietly laid off thirty percent of junior staff',
          'He introduced a shared furlough program so everyone sacrificed a little rather than firing anyone',
          'He closed the factory for an entire year',
          'He replaced human teams with automated kiosks immediately',
        ],
        answerIndex: 1,
        explanation: 'Chapman’s shared furlough policy (“better we should all suffer a little than any of us suffer a lot”) deepened trust and loyalty.',
        timestampSec: 465,
      },
      {
        id: 'lsa2-q3',
        prompt: 'According to Sinek, what defines true leadership rather than mere rank or authority?',
        options: [
          'Holding the largest office and highest salary',
          'Choosing to look after the people entrusted to your care—even at personal cost',
          'Never delegating key decisions to teammates',
          'Optimizing strictly for next quarter’s stock chart',
        ],
        answerIndex: 1,
        explanation: 'Leadership is a choice to prioritize the wellbeing and growth of the people in your charge, not just a job title.',
        timestampSec: 590,
      },
      {
        id: 'lsa2-q4',
        prompt: 'Why does Sinek compare great leadership to good parenting?',
        options: [
          'Because both involve strict daily curfews',
          'Because both aim to give people guidance, discipline, and confidence to achieve even more than their mentors',
          'Because managers should avoid giving constructive feedback',
          'Because workplaces should only hire family members',
        ],
        answerIndex: 1,
        explanation: 'Like devoted parents, strong leaders offer support, honest accountability, and opportunity so others flourish.',
        timestampSec: 650,
      },
    ],
  },
];
