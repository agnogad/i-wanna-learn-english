import type { ListeningVideoLesson } from '../types';

export const ADVANCED_LISTENING_VIDEOS: ListeningVideoLesson[] = [
  {
    id: 'list-a1',
    title: 'How to Speak So That People Want to Listen',
    channel: 'TED · Julian Treasure',
    level: 'advanced',
    cefr: 'C1',
    topic: 'Rhetoric & Vocal Presence',
    accent: 'British (UK)',
    durationLabel: '10 min',
    youtubeId: 'eIho2S0ZahI',
    summary:
      'Julian Treasure outlines the "seven deadly sins of speaking" that repel audiences, the four HAIL foundations of powerful speech, and the vocal toolbox (register, timbre, prosody, pace, pitch, volume).',
    listeningTip:
      'Notice how Julian demonstrates vocal concepts live—lowering his register, pausing cleanly for silence, and modulating prosody as he speaks.',
    keyVocab: [
      {
        term: 'prosody',
        meaning: 'the sing-song melody, stress, and rhythm that carry meaning in speech',
        example: 'Rich prosody keeps listeners engaged far better than monotone delivery.',
      },
      {
        term: 'timbre',
        meaning: 'the distinctive warmth or texture of a speaker’s voice',
        example: 'Voice coaching and relaxed breathing can improve vocal timbre.',
      },
      {
        term: 'dogmatism',
        meaning: 'presenting personal opinions as unquestionable facts',
        example: 'Confusion of facts with opinions is one of the habits that makes people tune out.',
      },
    ],
    questions: [
      {
        id: 'la1-q1',
        prompt: 'Which of the following is included in Julian Treasure’s "seven deadly sins of speaking"?',
        options: [
          'Gossip, judging, negativity, complaining, excuses, exaggeration, and dogmatism',
          'Pausing silently, breathing slowly, and warming up your voice',
          'Asking questions, smiling, and speaking clearly',
          'Using British vocabulary in international meetings',
        ],
        answerIndex: 0,
        explanation:
          'He opens by naming those seven everyday speaking habits that quietly drive listeners away.',
        timestampSec: 45,
      },
      {
        id: 'la1-q2',
        prompt: 'What does the acronym HAIL stand for as the four foundations of powerful speech?',
        options: [
          'Humor, Articulation, Intensity, Logic',
          'Honesty, Authenticity, Integrity, Love',
          'Harmony, Accuracy, Insight, Listening',
          'Humility, Action, Influence, Leadership',
        ],
        answerIndex: 1,
        explanation:
          'HAIL means Honesty (clear and straight), Authenticity (being yourself), Integrity (being your word), and Love (wishing people well).',
        timestampSec: 200,
      },
      {
        id: 'la1-q3',
        prompt: 'Why does Julian say silence is an essential part of the vocal toolbox?',
        options: [
          'It lets speakers read notes quietly without anyone noticing.',
          'Deliberate silence adds emphasis and eliminates awkward filler words like "um".',
          'Audiences prefer presentations with no spoken words.',
          'Silence raises vocal pitch automatically.',
        ],
        answerIndex: 1,
        explanation:
          'A clean pause gives key ideas weight and replaces distracting vocal fillers.',
        timestampSec: 360,
      },
      {
        id: 'la1-q4',
        prompt: 'What practical habit does Julian demonstrate before an important talk?',
        options: [
          'Drinking ice-cold soda right before stepping on stage',
          'Six quick vocal warm-up exercises (breathing, lip buzzes, tongue trills, sirens)',
          'Memorizing a dictionary alphabetically',
          'Whispering throughout the entire presentation',
        ],
        answerIndex: 1,
        explanation:
          'He leads the entire TED audience through six playful vocal warm-ups to relax and energize the voice before speaking.',
        timestampSec: 440,
      },
    ],
  },
  {
    id: 'list-a2',
    title: 'Inside the Mind of a Master Procrastinator',
    channel: 'TED · Tim Urban',
    level: 'advanced',
    cefr: 'C1',
    topic: 'Psychology & Humor',
    accent: 'American (US)',
    durationLabel: '14 min',
    youtubeId: 'arj7oStGLkU',
    summary:
      'Writer Tim Urban uses hilarious hand-drawn characters—the Rational Decision-Maker, the Instant Gratification Monkey, and the Panic Monster—to explain why procrastination gets dangerously quiet when there is no deadline.',
    listeningTip:
      'Follow his fast conversational humor, idiomatic storytelling, and the pivotal tonal shift near the end when he introduces the "Life Calendar".',
    keyVocab: [
      {
        term: 'instant gratification',
        meaning: 'choosing immediate ease and fun over long-term meaningful goals',
        example: 'The Instant Gratification Monkey cares only about what is easy and fun right now.',
      },
      {
        term: 'Dark Playground',
        meaning: 'Urban’s term for leisure time spent procrastinating, filled with guilt and dread',
        example: 'Fun isn’t truly relaxing inside the Dark Playground because you know you shouldn’t be there.',
      },
      {
        term: 'long-term procrastination',
        meaning: 'putting off life goals that have no external deadline',
        example: 'Without a deadline, the Panic Monster stays asleep and years can quietly slip by.',
      },
    ],
    questions: [
      {
        id: 'la2-q1',
        prompt: 'In Tim Urban’s model, what distinguishes a procrastinator’s brain from a non-procrastinator’s brain?',
        options: [
          'Procrastinators lack a Rational Decision-Maker completely.',
          'Procrastinators also have an Instant Gratification Monkey constantly grabbing the wheel.',
          'Non-procrastinators never experience stress before exams.',
          'Procrastinators cannot write long essays at all.',
        ],
        answerIndex: 1,
        explanation:
          'Both brains have a Rational Decision-Maker, yet the procrastinator’s brain also has an Instant Gratification Monkey seeking easy, fun distractions.',
        timestampSec: 175,
      },
      {
        id: 'la2-q2',
        prompt: 'What finally scares the Instant Gratification Monkey away right before a deadline?',
        options: [
          'The Panic Monster waking up as danger of public embarrassment or failure approaches',
          'A polite email from the Rational Decision-Maker',
          'Taking a long vacation from work',
          'Reading productivity quotes on social media',
        ],
        answerIndex: 0,
        explanation:
          'The Panic Monster is the only thing the Monkey fears; when a hard deadline looms, it wakes up and hands control back to the Rational Decision-Maker.',
        timestampSec: 375,
      },
      {
        id: 'la2-q3',
        prompt: 'Why does Tim say the second type of procrastination (without deadlines) is far more dangerous?',
        options: [
          'Because it causes terrible grades in college classes',
          'Because the Panic Monster never wakes up, turning people into quiet spectators of their own lives',
          'Because it only happens to teenagers',
          'Because it forces people to work 72 hours straight',
        ],
        answerIndex: 1,
        explanation:
          'Goals like health, entrepreneurship, relationships, or learning a language rarely have strict external deadlines—so procrastination can stretch for years.',
        timestampSec: 590,
      },
      {
        id: 'la2-q4',
        prompt: 'What visual object does Tim show at the end to motivate the audience?',
        options: [
          'A Life Calendar displaying one tiny box for every week of a 90-year life',
          'A graph of global smartphone sales',
          'A blueprint of his university library',
          'A map of every YouTube rabbit hole',
        ],
        answerIndex: 0,
        explanation:
          'Showing all the weeks of a 90-year life on a single grid makes the scarcity of time vivid and urges everyone to stay aware of the Monkey.',
        timestampSec: 760,
      },
    ],
  },
  {
    id: 'list-a3',
    title: 'How Language Shapes the Way We Think',
    channel: 'TED · Lera Boroditsky',
    level: 'advanced',
    cefr: 'C1–C2',
    topic: 'Cognitive Linguistics',
    accent: 'American (US)',
    durationLabel: '14 min',
    youtubeId: 'RKK7wGAYP6k',
    summary:
      'Cognitive scientist Lera Boroditsky presents compelling cross-cultural experiments showing how different languages influence spatial orientation, perception of time, color discrimination, grammatical gender, and blame.',
    listeningTip:
      'Listen closely to each specific language example (Kuuk Thaayorre, Russian blue shades, Spanish vs. English accident descriptions) and the cognitive effect it demonstrates.',
    keyVocab: [
      {
        term: 'cardinal directions',
        meaning: 'absolute compass directions—north, south, east, and west',
        example: 'Kuuk Thaayorre speakers use cardinal directions instead of left and right.',
      },
      {
        term: 'grammatical gender',
        meaning: 'a linguistic system assigning masculine, feminine, or neuter nouns',
        example: 'Grammatical gender subtly nudges which adjectives speakers pick for objects like bridges.',
      },
      {
        term: 'agency',
        meaning: 'the sense of who intentionally caused an action',
        example: 'English phrasing ("He broke the vase") highlights personal agency even for accidents.',
      },
    ],
    questions: [
      {
        id: 'la3-q1',
        prompt: 'How do speakers of the Aboriginal Kuuk Thaayorre language in Australia greet one another and talk about space?',
        options: [
          'They avoid mentioning directions altogether.',
          'They use cardinal directions (north, south, east, west) instead of left and right.',
          'They measure every distance strictly in minutes.',
          'They only point with their left hand.',
        ],
        answerIndex: 1,
        explanation:
          'Instead of "left" or "right", Kuuk Thaayorre speakers constantly orient by north, south, east, and west—and even say "Where are you going? North-northeast!"',
        timestampSec: 170,
      },
      {
        id: 'la3-q2',
        prompt: 'What did experiments comparing Russian and English speakers’ color perception reveal?',
        options: [
          'Russian speakers have biologically different eyes.',
          'Because Russian has separate basic words for light blue and dark blue, Russian speakers distinguish across that boundary faster.',
          'English speakers cannot tell light blue from dark blue.',
          'Color words have zero measurable effect on reaction speed.',
        ],
        answerIndex: 1,
        explanation:
          'Having obligatory distinct words ("goluboy" vs. "siniy") trains Russian speakers’ brains to spot the light/dark blue boundary more rapidly.',
        timestampSec: 455,
      },
      {
        id: 'la3-q3',
        prompt: 'How does describing an accidental broken vase differ between English and Spanish speakers in her study?',
        options: [
          'English speakers often say "He broke the vase" (highlighting the actor), while Spanish speakers are more likely to say "The vase broke itself."',
          'Spanish speakers always blame the person more harshly.',
          'English has no verbs for accidental events.',
          'Both groups remembered the exact same details identically.',
        ],
        answerIndex: 0,
        explanation:
          'Because English keeps the agent as subject even in accidents, English speakers remember who caused it better, whereas Spanish speakers remember that it was accidental.',
        timestampSec: 645,
      },
      {
        id: 'la3-q4',
        prompt: 'What broader concern does Lera Boroditsky raise about the roughly 7,000 languages spoken today?',
        options: [
          'Too many new languages are being invented every week.',
          'Humanity is losing about one language per week, shrinking our cognitive diversity.',
          'All languages will naturally become identical within two years.',
          'Bilingualism prevents scientific progress.',
        ],
        answerIndex: 1,
        explanation:
          'She warns that losing half the world’s languages over the next century erases unique windows into how the human mind can think.',
        timestampSec: 775,
      },
    ],
  },
  {
    id: 'list-a4',
    title: 'How Great Leaders Inspire Action',
    channel: 'TED · Simon Sinek',
    level: 'advanced',
    cefr: 'C1',
    topic: 'Leadership & Persuasion',
    accent: 'American (US)',
    durationLabel: '18 min',
    youtubeId: 'qp0HIF3SfI4',
    summary:
      'Simon Sinek introduces the Golden Circle—Why, How, What—explaining through Apple, the Wright brothers, and Martin Luther King Jr. why inspiring leaders communicate from the inside out.',
    listeningTip:
      'Listen for rhetorical repetition ("People don’t buy what you do; they buy why you do it") and how he connects the Golden Circle to human brain biology.',
    keyVocab: [
      {
        term: 'from the inside out',
        meaning: 'starting with core purpose and belief before explaining methods or products',
        example: 'Great leaders communicate from the inside out rather than leading with specs.',
      },
      {
        term: 'limbic brain',
        meaning: 'the older brain system responsible for feelings, trust, loyalty, and decision-making',
        example: 'Our "Why" speaks directly to the limbic brain, which drives gut decisions.',
      },
      {
        term: 'law of diffusion of innovation',
        meaning: 'a model showing how new ideas spread from early adopters to the mass market',
        example: 'Reaching early adopters who share your beliefs helps cross the tipping point.',
      },
    ],
    questions: [
      {
        id: 'la4-q1',
        prompt: 'What are the three rings of Simon Sinek’s "Golden Circle" from the center outward?',
        options: [
          'Price, Speed, Design',
          'Why, How, What',
          'Who, Where, When',
          'Plan, Build, Sell',
        ],
        answerIndex: 1,
        explanation:
          'At the core is "Why" (purpose/belief), followed by "How" (process/values), and on the outside is "What" (products/services).',
        timestampSec: 140,
      },
      {
        id: 'la4-q2',
        prompt: 'Why does Sinek compare the Wright brothers with Samuel Pierpont Langley?',
        options: [
          'Langley had vast funding and press attention yet chased riches/fame, whereas the Wright brothers were driven by a passionate cause.',
          'The Wright brothers had ten times more government funding than Langley.',
          'Langley refused to hire engineers.',
          'Both teams abandoned aviation before 1903.',
        ],
        answerIndex: 0,
        explanation:
          'Despite Langley’s wealth and elite credentials, the Wright brothers succeeded because their team worked with deep conviction and purpose.',
        timestampSec: 465,
      },
      {
        id: 'la4-q3',
        prompt: 'How does Sinek link the Golden Circle to human brain anatomy?',
        options: [
          'The neocortex handles analytical "What" facts, while the limbic brain drives emotion, trust, and "Why" decisions.',
          'The limbic brain controls complex grammar and spreadsheets.',
          'Humans make every decision purely with mathematical logic.',
          'The neocortex cannot process language.',
        ],
        answerIndex: 0,
        explanation:
          'The limbic brain generates feelings like trust and loyalty—yet has no capacity for language, explaining why we often say a choice "just feels right".',
        timestampSec: 345,
      },
      {
        id: 'la4-q4',
        prompt: 'Why does Sinek point out that Martin Luther King Jr. gave the "I Have a Dream" speech, not the "I Have a Plan" speech?',
        options: [
          'Because he had forgotten his detailed notes',
          'Because people rally behind shared beliefs and vision ("Why"), not merely policy checklists',
          'Because political speeches were limited to three minutes',
          'Because listeners disliked hearing about history',
        ],
        answerIndex: 1,
        explanation:
          'People traveled to Washington for themselves and their own shared conviction—drawn by a compelling "Why", not just a logistical plan.',
        timestampSec: 940,
      },
    ],
  },
  {
    id: 'list-a5',
    title: 'The Surprising Habits of Original Thinkers',
    channel: 'TED · Adam Grant',
    level: 'advanced',
    cefr: 'C1',
    topic: 'Creativity & Innovation',
    accent: 'American (US)',
    durationLabel: '15 min',
    youtubeId: 'fxbCHn6gE3U',
    summary:
      'Organizational psychologist Adam Grant investigates "originals"—people who champion fresh ideas—revealing why moderate procrastination, embracing bad drafts, and feeling doubt actually fuel breakthrough creativity.',
    listeningTip:
      'Listen for surprising counter-intuitive contrasts ("precrastinator vs. procrastinator", "first-mover disadvantage", "self-doubt vs. idea-doubt").',
    keyVocab: [
      {
        term: 'moderate procrastination',
        meaning: 'pausing briefly on a problem so subconscious incubation can spark divergent ideas',
        example: 'Moderate procrastination gives your mind space to explore unconventional angles.',
      },
      {
        term: 'first-mover disadvantage',
        meaning: 'the risk that pioneers fail while fast followers improve on their concept',
        example: 'Being first is rarely essential—being better often beats being earliest.',
      },
      {
        term: 'idea doubt',
        meaning: 'questioning whether your current draft is good enough yet, motivating revision',
        example: 'Self-doubt paralyzes you, whereas idea doubt energizes you to refine your work.',
      },
    ],
    questions: [
      {
        id: 'la5-q1',
        prompt: 'What surprising finding did Adam Grant’s research reveal about moderate procrastination and creativity?',
        options: [
          'Rushing to finish immediately always yields the most original ideas.',
          'Moderate procrastinators scored higher on creativity because pausing lets ideas incubate.',
          'Chronic last-minute procrastination is the best strategy for every task.',
          'Procrastination has zero connection to creative work.',
        ],
        answerIndex: 1,
        explanation:
          'People who paused briefly (for example, playing Minesweeper for a few minutes before brainstorming) produced more creative ideas than people who rushed straight in.',
        timestampSec: 235,
      },
      {
        id: 'la5-q2',
        prompt: 'What did Grant’s study of browser choice (Chrome/Firefox vs. Safari/Internet Explorer) symbolize?',
        options: [
          'Taking the initiative to question defaults rather than passively accepting what is pre-installed',
          'That one browser loads web pages twice as fast',
          'That customer service staff should build their own browsers',
          'That software engineers make better salespeople',
        ],
        answerIndex: 0,
        explanation:
          'People who bothered to download a different browser showed a mindset of questioning defaults and looking for better options.',
        timestampSec: 475,
      },
      {
        id: 'la5-q3',
        prompt: 'How does Grant distinguish "self-doubt" from "idea doubt"?',
        options: [
          'Self-doubt says "I’m terrible" and freezes you; idea doubt says "This draft isn’t there yet" and motivates iteration.',
          'Self-doubt makes you more productive while idea doubt stops you.',
          'They are exact synonyms with identical effects.',
          'Original thinkers never experience either form of doubt.',
        ],
        answerIndex: 0,
        explanation:
          'Originals feel plenty of fear and doubt, yet they channel it toward improving their ideas rather than concluding they lack ability.',
        timestampSec: 590,
      },
      {
        id: 'la5-q4',
        prompt: 'According to Grant, what is one of the best ways to produce a few truly great ideas?',
        options: [
          'Wait silently until one flawless masterpiece appears.',
          'Generate a large volume of ideas, including plenty of bad ones.',
          'Copy the earliest competitor without changing anything.',
          'Never ask anyone for critique.',
        ],
        answerIndex: 1,
        explanation:
          'Even legends like Mozart, Beethoven, and Edison produced huge quantities of mediocre work on the path to their iconic masterpieces.',
        timestampSec: 720,
      },
    ],
  },
  {
    id: 'list-a6',
    title: 'Your Body Language May Shape Who You Are',
    channel: 'TED · Amy Cuddy',
    level: 'advanced',
    cefr: 'C1',
    topic: 'Social Psychology',
    accent: 'American (US)',
    durationLabel: '21 min',
    youtubeId: 'Ks-_Mh1QhMc',
    summary:
      'Social psychologist Amy Cuddy explores how nonverbal posture affects both how others perceive us and how we feel inside—sharing her own personal story of recovering from a severe accident and reframing "fake it till you become it".',
    listeningTip:
      'Listen for academic phrasing around nonverbal behavior, expansive vs. closed posture, and the emotional shift in her closing personal story.',
    keyVocab: [
      {
        term: 'nonverbal behavior',
        meaning: 'communication through posture, gestures, eye contact, and facial expressions',
        example: 'Interviewers form snap judgments based heavily on nonverbal behavior.',
      },
      {
        term: 'expansive posture',
        meaning: 'open, upright body language that takes up comfortable space',
        example: 'Across cultures, pride and confidence naturally show up as expansive posture.',
      },
      {
        term: 'tiny tweaks',
        meaning: 'small, simple adjustments that can trigger meaningful ripple effects',
        example: 'Two minutes of calm, upright posture before an interview can steady your nerves.',
      },
    ],
    questions: [
      {
        id: 'la6-q1',
        prompt: 'What universal pattern of body language does Amy Cuddy note when people feel proud or victorious—even congenitally blind athletes?',
        options: [
          'Crossing their arms tightly and looking down',
          'Opening up wide, lifting the chin, and raising arms in a V-shape',
          'Standing completely rigid with hands hidden',
          'Walking backward slowly',
        ],
        answerIndex: 1,
        explanation:
          'Even athletes blind from birth raise their arms in an expansive V-shape upon winning, suggesting expansive pride posture is deeply wired.',
        timestampSec: 215,
      },
      {
        id: 'la6-q2',
        prompt: 'What central question drives Cuddy’s research on posture?',
        options: [
          'Whether our minds change our bodies—and whether our bodies can also change our minds',
          'Whether standing desks increase typing speed by 50%',
          'Whether animals can read human facial expressions',
          'Whether formal suits improve exam grades',
        ],
        answerIndex: 0,
        explanation:
          'We already know feelings shape posture; she investigates the reverse—how holding an open, calm posture influences internal confidence.',
        timestampSec: 410,
      },
      {
        id: 'la6-q3',
        prompt: 'In the mock job-interview study she describes, what stood out to the independent evaluators?',
        options: [
          'They picked candidates purely based on university GPA.',
          'They favored candidates who showed genuine presence and composure—not necessarily the longest speeches.',
          'They preferred applicants who hunched over their notes.',
          'They only hired candidates who spoke fastest.',
        ],
        answerIndex: 1,
        explanation:
          'Evaluators who knew nothing about the pre-interview exercise favored candidates who brought authentic, steady presence into the room.',
        timestampSec: 760,
      },
      {
        id: 'la6-q4',
        prompt: 'How does Amy Cuddy revise the common saying "Fake it till you make it"?',
        options: [
          '"Never try anything until you feel 100% confident."',
          '"Don’t fake it till you make it—fake it till you become it."',
          '"Hide your posture in every high-stakes meeting."',
          '"Confidence comes only from external praise."',
        ],
        answerIndex: 1,
        explanation:
          'She emphasizes internalizing steady presence through small adjustments until you genuinely feel you belong.',
        timestampSec: 1120,
      },
    ],
  },
  {
    id: 'list-a7',
    title: 'How to Make Stress Your Friend',
    channel: 'TED · Kelly McGonigal',
    level: 'advanced',
    cefr: 'C1–C2',
    topic: 'Health Psychology',
    accent: 'American (US)',
    durationLabel: '14 min',
    youtubeId: 'RcGyVTAoXEU',
    summary:
      'Health psychologist Kelly McGonigal shares research overturning her decade of teaching that stress is purely toxic—revealing how viewing stress as helpful energy transforms your cardiovascular response and triggers social connection via oxytocin.',
    listeningTip:
      'Listen carefully for the distinction between experiencing high stress vs. believing stress is harmful, and notice how she reframes physical symptoms like a pounding heart.',
    keyVocab: [
      {
        term: 'reframe',
        meaning: 'view the same situation through a fresh, more constructive lens',
        example: 'Reframing nervous energy as readiness changes how your body reacts.',
      },
      {
        term: 'constrict vs. relax',
        meaning: 'narrowing tightly versus staying open and flexible (used for blood vessels)',
        example: 'Participants who viewed stress positively kept their blood vessels relaxed.',
      },
      {
        term: 'resilience',
        meaning: 'the capacity to recover and grow stronger under pressure',
        example: 'Helping others under pressure builds remarkable stress resilience.',
      },
    ],
    questions: [
      {
        id: 'la7-q1',
        prompt: 'What surprising discovery emerged from the eight-year study tracking 30,000 U.S. adults?',
        options: [
          'High stress always caused early death regardless of mindset.',
          'High stress increased health risk only among people who also believed stress was harmful to their health.',
          'People with zero stress lived twice as long as everyone else.',
          'Stress had no measurable biological effects.',
        ],
        answerIndex: 1,
        explanation:
          'People with high stress who did NOT view stress as harmful actually had the lowest risk of dying in the entire study.',
        timestampSec: 125,
      },
      {
        id: 'la7-q2',
        prompt: 'How did participants’ blood vessels respond in the Harvard study when they viewed a pounding heart as helpful preparation?',
        options: [
          'Their blood vessels constricted dangerously.',
          'Their hearts stayed racing while their blood vessels remained relaxed—resembling moments of joy and courage.',
          'Their heart rate dropped to zero.',
          'They refused to finish the math test.',
        ],
        answerIndex: 1,
        explanation:
          'Seeing stress signals as your body energizing you for a challenge produced a healthier cardiovascular profile with relaxed blood vessels.',
        timestampSec: 345,
      },
      {
        id: 'la7-q3',
        prompt: 'Why does Kelly McGonigal call oxytocin a surprising stress hormone?',
        options: [
          'Because it makes people withdraw and stay alone.',
          'Because it nudges you to seek support, notice others’ struggles, and physically helps heart cells regenerate.',
          'Because it is only released during sleep.',
          'Because it blocks all memory formation.',
        ],
        answerIndex: 1,
        explanation:
          'Oxytocin primes us to connect with and care for others while also protecting the cardiovascular system from stress damage.',
        timestampSec: 530,
      },
      {
        id: 'la7-q4',
        prompt: 'What did the study on helping neighbors, friends, and community members show?',
        options: [
          'Caring for others eliminated the stress-related increase in mortality.',
          'Helping others doubled people’s anxiety levels.',
          'Only paid medical professionals benefit from helping others.',
          'Social connection had no impact during major life crises.',
        ],
        answerIndex: 0,
        explanation:
          'People who spent time caring for others showed zero stress-related increase in mortality—chasing meaning is healthier than avoiding discomfort.',
        timestampSec: 710,
      },
    ],
  },
  {
    id: 'list-a8',
    title: 'The Power of Introverts',
    channel: 'TED · Susan Cain',
    level: 'advanced',
    cefr: 'C1–C2',
    topic: 'Culture & Personality',
    accent: 'American (US)',
    durationLabel: '19 min',
    youtubeId: 'c0KYU2j0TM4',
    summary:
      'Author Susan Cain examines how modern schools and open-plan offices became biased toward constant extroversion, explains the real difference between shyness and introversion, and makes a moving case for solitude as a catalyst for creativity.',
    listeningTip:
      'Notice how Susan weaves childhood storytelling (summer camp and her suitcase of books) with historical shifts from the "Culture of Character" to the "Culture of Personality".',
    keyVocab: [
      {
        term: 'solitude',
        meaning: 'peaceful, voluntary time alone for reflection and deep focus',
        example: 'Solitude has long been a vital ingredient for original art and science.',
      },
      {
        term: 'stimulation',
        meaning: 'external sensory and social input such as crowds, noise, and chatter',
        example: 'Introverts do their clearest thinking in lower-stimulation environments.',
      },
      {
        term: 'groupthink',
        meaning: 'the tendency for groups to conform to the loudest opinion instead of thinking independently',
        example: 'Letting people brainstorm alone first prevents groupthink.',
      },
    ],
    questions: [
      {
        id: 'la8-q1',
        prompt: 'How does Susan Cain distinguish introversion from shyness?',
        options: [
          'They mean the exact same thing.',
          'Shyness is fear of social judgment; introversion is about how you respond to stimulation.',
          'Introverts dislike all human beings, while shy people love crowds.',
          'Shyness only affects children under ten.',
        ],
        answerIndex: 1,
        explanation:
          'Extroverts crave high social stimulation, whereas introverts feel most alive, switched-on, and capable in quieter, lower-stimulation settings.',
        timestampSec: 345,
      },
      {
        id: 'la8-q2',
        prompt: 'What critique does Cain make about modern classrooms and open-plan offices?',
        options: [
          'They give people too much private quiet time.',
          'They increasingly treat constant group work as the default, leaving little room for deep solo thinking.',
          'They have eliminated all team collaboration.',
          'They are designed exclusively for writers.',
        ],
        answerIndex: 1,
        explanation:
          'Even solitary subjects like math or creative writing are frequently pushed into noisy group pods, sidelining how introverts do their best work.',
        timestampSec: 530,
      },
      {
        id: 'la8-q3',
        prompt: 'What did Adam Grant’s research cited by Cain find about introverted leaders?',
        options: [
          'Introverted leaders often deliver stronger results with proactive teams because they let employees run with great ideas.',
          'Introverted leaders cannot manage teams of more than two people.',
          'Extroverted leaders always outperform introverted ones.',
          'Leadership style has no effect on employee initiative.',
        ],
        answerIndex: 0,
        explanation:
          'Rather than dominating discussions to put their own stamp on everything, introverted leaders listen closely and empower proactive teammates.',
        timestampSec: 690,
      },
      {
        id: 'la8-q4',
        prompt: 'What balance does Susan Cain call for at the end of her talk?',
        options: [
          'Abolishing all teamwork forever',
          'Balancing collaboration with genuine privacy, autonomy, and respect for quiet thinkers',
          'Forcing extroverts to stay silent at work',
          'Closing all libraries in favor of cafés',
        ],
        answerIndex: 1,
        explanation:
          'She advocates for balanced workplaces and schools where both lively collaboration and uninterrupted solitude are valued.',
        timestampSec: 1020,
      },
    ],
  },
  {
    id: 'list-a9',
    title: 'How to Stay Calm When You Know You’ll Be Stressed',
    channel: 'TED · Daniel Levitin',
    level: 'advanced',
    cefr: 'C1–C2',
    topic: 'Decision Science',
    accent: 'American (US)',
    durationLabel: '12 min',
    youtubeId: '8jPQjjsBbIc',
    summary:
      'Neuroscientist Daniel Levitin explains why stress clouds rational judgment through cortisol and introduces the "pre-mortem"—a practical system for preventing avoidable mistakes before pressure strikes.',
    listeningTip:
      'Listen for his humorous anecdote about getting locked out in Montreal and how he explains the medical concept of "number needed to treat".',
    keyVocab: [
      {
        term: 'pre-mortem',
        meaning: 'imagining in advance what could go wrong so you build safeguards beforehand',
        example: 'Running a quick pre-mortem before traveling prevents lost passports and missed flights.',
      },
      {
        term: 'cortisol',
        meaning: 'a stress hormone that narrows attention and clouds calm analytical thinking',
        example: 'Under high cortisol, our brains fall back on shortcuts rather than careful judgment.',
      },
      {
        term: 'designated spot',
        meaning: 'one fixed, reliable place where you always store an essential item',
        example: 'Keeping your keys in a designated spot eliminates frantic morning searches.',
      },
    ],
    questions: [
      {
        id: 'la9-q1',
        prompt: 'What simple everyday example does Daniel Levitin use to introduce the "pre-mortem" mindset?',
        options: [
          'Getting locked out of his house in freezing Montreal weather and designing a system so essentials have one designated spot',
          'Forgetting the name of his favorite restaurant',
          'Losing a chess tournament in high school',
          'Buying the wrong color paint for his office',
        ],
        answerIndex: 0,
        explanation:
          'After smashing his own window in freezing cold, he decided to plan ahead for future moments when stress would cloud his thinking.',
        timestampSec: 95,
      },
      {
        id: 'la9-q2',
        prompt: 'What is a "pre-mortem" according to Levitin?',
        options: [
          'Analyzing a failure only after it has already happened',
          'Looking ahead before a stressful event, asking what could go wrong, and putting clear steps in place ahead of time',
          'Avoiding all medical decisions completely',
          'Memorizing complex math formulas during an emergency',
        ],
        answerIndex: 1,
        explanation:
          'Unlike a post-mortem after disaster strikes, a pre-mortem anticipates likely failure points while your mind is still calm.',
        timestampSec: 210,
      },
      {
        id: 'la9-q3',
        prompt: 'Why does Levitin mention Bayesian probability and "number needed to treat" in medical decisions?',
        options: [
          'To show that doctors never understand statistics',
          'To illustrate how asking clear, quantitative questions prevents panic-driven choices under stress',
          'To argue that nobody should ever take medication',
          'To teach advanced calculus to teenagers',
        ],
        answerIndex: 1,
        explanation:
          'Knowing the real odds—not just scary headlines—lets patients weigh real benefits against real side effects calmly.',
        timestampSec: 470,
      },
      {
        id: 'la9-q4',
        prompt: 'What is Levitin’s core takeaway about human decision-making under stress?',
        options: [
          'We will never make mistakes if we try harder in the moment.',
          'We are naturally flawed under pressure, so setting up calm systems in advance protects us when stress hits.',
          'Stress actually makes analytical math easier.',
          'Lists and checklists slow down emergency responders.',
        ],
        answerIndex: 1,
        explanation:
          'Accepting that stress degrades rational judgment frees you to build reliable habits and checklists while you are calm.',
        timestampSec: 650,
      },
    ],
  },
  {
    id: 'list-a10',
    title: 'The Surprising Science of Happiness',
    channel: 'TED · Dan Gilbert',
    level: 'advanced',
    cefr: 'C2',
    topic: 'Behavioral Economics & Cognition',
    accent: 'American (US)',
    durationLabel: '21 min',
    youtubeId: '4q1dgn_C0AU',
    summary:
      'Harvard psychologist Dan Gilbert challenges our intuition about happiness, distinguishing "natural happiness" from "synthetic happiness" and explaining via clever experiments why reversible choices can actually make us less satisfied.',
    listeningTip:
      'Pay close attention to his witty academic irony, the comparison between lottery winners and paraplegics, and the Harvard photography course experiment.',
    keyVocab: [
      {
        term: 'psychological immune system',
        meaning: 'non-conscious cognitive processes that help us reframe events and feel better about our reality',
        example: 'Our psychological immune system synthesizes genuine happiness after setbacks.',
      },
      {
        term: 'impact bias',
        meaning: 'the tendency to overestimate how intensely and how long future events will affect our happiness',
        example: 'Impact bias makes us exaggerate the difference between different life outcomes.',
      },
      {
        term: 'synthetic happiness',
        meaning: 'real happiness we generate internally when we do not get what we originally wanted',
        example: 'Gilbert argues that synthetic happiness is just as real and enduring as natural happiness.',
      },
    ],
    questions: [
      {
        id: 'la10-q1',
        prompt: 'What does Dan Gilbert say the human prefrontal cortex functions as—a "flight simulator" for life?',
        options: [
          'An experience simulator that lets us preview future scenarios in our heads before living them',
          'A storage drive for memorizing phone books',
          'A reflex center for dodging fast objects',
          'A biological clock controlling hunger only',
        ],
        answerIndex: 0,
        explanation:
          'The prefrontal cortex allows humans to simulate future experiences mentally, though those simulations often contain systematic biases.',
        timestampSec: 115,
      },
      {
        id: 'la10-q2',
        prompt: 'What did data comparing lottery winners and people who became paraplegic show a year later?',
        options: [
          'Lottery winners were permanently ten times happier.',
          'Both groups were roughly equally happy with their lives after adapting.',
          'Neither group experienced any change at any moment.',
          'Lottery winners were always depressed while everyone else was thrilled.',
        ],
        answerIndex: 1,
        explanation:
          'Major positive or negative life events have far less lasting impact on baseline happiness after a few months than people predict.',
        timestampSec: 265,
      },
      {
        id: 'la10-q3',
        prompt: 'What is the difference between "natural happiness" and "synthetic happiness"?',
        options: [
          'Natural happiness is real, while synthetic happiness is fake and temporary.',
          'Natural happiness is what we get when we get what we wanted; synthetic happiness is what we genuinely create when we don’t.',
          'Synthetic happiness only comes from buying luxury goods.',
          'Natural happiness only occurs outdoors in forests.',
        ],
        answerIndex: 1,
        explanation:
          'Gilbert challenges the bias that synthetic happiness is inferior—showing it is every bit as genuine and enduring as natural happiness.',
        timestampSec: 525,
      },
      {
        id: 'la10-q4',
        prompt: 'In the Harvard photography class experiment, which group ended up happier with their chosen print?',
        options: [
          'Students who had several days to change their minds and swap prints',
          'Students whose choice was irreversible—even though most students predicted they would prefer the reversible option',
          'Students who refused to take any photographs',
          'Both groups disliked their photographs equally',
        ],
        answerIndex: 1,
        explanation:
          'Reversible decisions keep us second-guessing and prevent our psychological immune system from helping us fall in love with what we chose.',
        timestampSec: 1030,
      },
    ],
  },
];
