import type { ListeningVideoLesson } from '../types';

type RawQ = [string, [string, string, string, string], number, string, number];
type RawVideo = [
  string,
  string,
  string,
  string,
  string,
  'American (US)' | 'British (UK)' | 'International',
  string,
  string,
  string,
  string,
  [string, string, string][],
  RawQ[],
];

function buildListening(rows: RawVideo[]): ListeningVideoLesson[] {
  return rows.map(
    ([id, title, channel, cefr, topic, accent, durationLabel, youtubeId, summary, listeningTip, keyVocab, qs]) => ({
      id,
      title,
      channel,
      level: 'intermediate',
      cefr,
      topic,
      accent,
      durationLabel,
      youtubeId,
      summary,
      listeningTip,
      keyVocab: keyVocab.map(([term, meaning, example]) => ({ term, meaning, example })),
      questions: qs.map(([prompt, options, answerIndex, explanation, timestampSec], i) => ({
        id: `${id}-q${i + 1}`,
        prompt,
        options,
        answerIndex,
        explanation,
        timestampSec,
      })),
    }),
  );
}

const RAW: RawVideo[] = [
  [
    'vid-mr-i01', 'Overcoming Imposter Syndrome at Work (B1 Deep Dive)', 'TED-Ed · Elizabeth Cox', 'B1', 'Workplace Psychology', 'American (US)', '4:15', 'ZQUxL4Jm1Lo',
    'Catch precise B1–B2 psychological vocabulary ("pluralistic ignorance," "self-doubt," "competence") explaining why capable adults often secretly feel like frauds.',
    'Notice how clear cause-and-effect transitions ("because," "in reality," "as a result") structure analytical explanations.',
    [['imposter syndrome', 'Persistent self-doubt making accomplished people fear being exposed as unqualified.', 'Talking openly about imposter syndrome breaks its quiet grip.'], ['pluralistic ignorance', 'When everyone privately doubts themselves while assuming everyone else feels confident.', 'Pluralistic ignorance hides how widespread self-doubt truly is.'], ['track record', 'Documented past accomplishments proving genuine capability.', 'Reviewing your real track record counters anxious inner narratives.']],
    [
      ['What is "pluralistic ignorance" in a team or university setting?', ['Refusing to read books', 'Everyone privately doubting themselves while wrongly believing everyone else feels totally confident', 'Ignoring emails', 'Working in pairs'], 1, 'Because people rarely confess self-doubt aloud, each person assumes they are the only one.', 85],
      ['Who frequently experiences imposter feelings?', ['Only complete beginners', 'People across every achievement level, including seasoned experts and Nobel laureates', 'Only actors', 'Nobody over thirty'], 1, 'High achievers entering demanding new environments frequently feel it most acutely.', 40],
      ['What practical conversation habit weakens imposter syndrome dramatically?', ['Hiding every mistake silently', 'Sharing honest doubts with trusted peers or mentors who normalize the feeling', 'Quitting ambitious roles', 'Working double shifts'], 1, 'Voicing self-doubt dissolves the illusion that everyone else feels effortless.', 175],
      ['How does shifting from "I have to know everything" to "I’m here to learn" help?', ['It removes perfectionist pressure while keeping curiosity high', 'It lowers professional standards', 'It eliminates deadlines', 'It replaces training'], 0, 'A growth mindset reframes gaps as normal learning rather than proof of fraud.', 215],
    ],
  ],
  [
    'vid-mr-i02', 'Grit vs. Talent: Listening for Research Evidence', 'TED · Angela Lee Duckworth', 'B1', 'Education & Careers', 'American (US)', '6:12', 'H14bBuluwB8',
    'Follow Angela Duckworth’s concise storytelling from seventh-grade math classrooms to West Point cadets to catch research-reporting verbs ("predict," "measure," "outperform").',
    'Listen for contrast signposts ("not IQ," "not social intelligence," "instead") that highlight the central finding.',
    [['grit', 'Sustained passion and perseverance toward long-term goals over years.', 'Grit predicts steady language fluency far better than quick early aptitude.'], ['marathon, not a sprint', 'Metaphor emphasizing steady endurance over frantic short bursts.', 'Career mastery is a marathon, not a sprint.'], ['growth mindset', 'Belief that ability expands through deliberate effort and strategy.', 'Students with a growth mindset bounce back faster from low scores.']],
    [
      ['What puzzled Angela Duckworth when teaching seventh-grade mathematics?', ['Students with higher IQ weren’t always her top performers—steady effort mattered enormously', 'Calculators stopped working', 'Textbooks were too short', 'Classes lasted five minutes'], 0, 'Real-world classroom results didn’t line up neatly with raw IQ scores.', 55],
      ['Across cadets, spelling-bee finalists, and sales reps, which trait consistently predicted completion?', ['Family wealth', 'Grit—passion and perseverance for long-term goals', 'Physical height', 'Speed reading'], 1, 'Grit outperformed talent, IQ, and appearance as a predictor of sticking through tough programs.', 185],
      ['Why does she compare living with grit to "a marathon, not a sprint"?', ['Because running shoes help study', 'Because meaningful goals require durable daily consistency across years, not one intense week', 'Because short goals never work', 'Because exams take four hours'], 1, 'Endurance over months and years beats short bursts of excitement.', 245],
      ['Which educational concept does she cite as a proven spark for building grit?', ['Strict memorization', 'Carol Dweck’s growth mindset—knowing the brain strengthens through challenge', 'Skipping tough homework', 'Banning tests'], 1, 'Believing effort rewires the brain encourages learners to persist after failure.', 315],
    ],
  ],
  [
    'vid-mr-i03', 'Procrastination & the Panic Monster: Narrative Humor Lab', 'TED · Tim Urban', 'B2', 'Time Management', 'American (US)', '14:00', 'arj7oStGLkU',
    'Tune into Tim Urban’s vivid extended metaphors ("Instant Gratification Monkey," "Dark Playground," "Panic Monster") to practice catching playful American irony and pacing.',
    'Watch how rhetorical pauses right before punchlines signal humor—even when technical vocabulary isn’t involved.',
    [['instant gratification', 'Choosing easy short-term amusement over meaningful long-term progress.', 'Social feeds tempt the brain with effortless instant gratification.'], ['dark playground', 'Leisure time spent feeling guilty because you know you should be working.', 'Scrolling while avoiding a report turns evening hours into the Dark Playground.'], ['hard deadline', 'A fixed external cutoff date that forces action.', 'Self-directed goals often drift because they lack a hard deadline.']],
    [
      ['What distinguishes the "Dark Playground" from genuinely earned leisure?', ['It happens outdoors', 'Guilt and anxiety hang over every minute because important work sits undone', 'It takes place after midnight', 'It requires buying tickets'], 1, 'Un-earned leisure feels weirdly stressful rather than refreshing.', 310],
      ['What finally scares away the Instant Gratification Monkey for school or office projects?', ['A bigger coffee mug', 'The Panic Monster waking up right before a hard external deadline', 'Buying a planner', 'Deleting email'], 1, 'Urgent external deadlines jolt procrastinators into frantic last-minute action.', 420],
      ['Why does Tim Urban warn that the SECOND type of procrastination is far quieter and more dangerous?', ['Projects without fixed deadlines—like health, calling family, or career switches—never wake the Panic Monster', 'It happens only to teenagers', 'It lasts ten minutes', 'It affects only writers'], 0, 'Without an external cutoff date, meaningful life goals can drift quietly for years.', 640],
      ['What visual reminder does he close with to make finite weeks feel real?', ['A giant alarm clock', 'A Life Calendar showing every week of a ninety-year life as small boxes', 'A monthly bank statement', 'A train timetable'], 1, 'Seeing all life’s weeks on one page nudges thoughtful action on deadline-free dreams.', 770],
    ],
  ],
  [
    'vid-mr-i04', 'The Voice Toolbox: Speaking With Presence & Clarity', 'TED · Julian Treasure', 'B1', 'Public Speaking', 'British (UK)', '9:55', 'eIho2S0ZahI',
    'Learn six crisp vocal qualities—register, timbre, prosody, pace, pitch, and volume—while listening to resonant British studio diction.',
    'Imitate Julian Treasure’s deliberate shifts in pace and silence; prosody (melody) carries half of spoken persuasion.',
    [['prosody', 'The musical rise, fall, and rhythm that gives spoken English life.', 'Lively prosody keeps listeners awake far better than monotone reading.'], ['monotone', 'Flat, unchanging pitch that sounds robotic and dull.', 'Reading slides word for word often traps speakers in a flat monotone.'], ['timbre', 'The warm, smooth texture or tone color of a human voice.', 'Relaxed breathing gives your voice a warmer, richer timbre.']],
    [
      ['Which "seven deadly sins of speaking" does Julian Treasure warn drive listeners away?', ['Pausing and smiling', 'Gossip, judging, negativity, complaining, excuses, exaggeration, and dogmatism', 'Asking questions', 'Speaking British English'], 1, 'Habitual negativity, gossip, and exaggeration quickly erode audience trust.', 120],
      ['In his HAIL framework for trustworthy speech, what does the "I" stand for?', ['Interruption', 'Integrity—doing what you say and being someone people can rely on', 'Intensity', 'Irony'], 1, 'HAIL stands for Honesty, Authenticity, Integrity, and Love (wishing people well).', 265],
      ['Why does he say deliberate silence is a powerful vocal tool?', ['It lets microphones cool down', 'Well-placed silence adds emphasis and beats rushing through filler words', 'It hides forgetting names', 'It shortens Q&A'], 1, 'Silence creates anticipation and authority around key claims.', 435],
      ['What does "prosody" refer to in spoken English?', ['Grammar rules only', 'The expressive sing-song melody and stress rhythm that conveys meaning', 'Spelling conventions', 'Loud shouting'], 1, 'Prosody prevents speech from flattening into a dull monotone.', 380],
    ],
  ],
  [
    'vid-mr-i05', 'The Golden Circle: Why Clarity of Purpose Inspires Teams', 'TED · Simon Sinek', 'B2', 'Leadership & Business', 'American (US)', '18:00', 'qp0HIF3SfI4',
    'Follow Simon Sinek’s classic inside-out communication structure ("Why → How → What") to sharpen business presentation listening and persuasive rhetoric.',
    'Notice how repeating a signature mantra ("People don’t buy what you do; they buy why you do it") anchors long talks.',
    [['value proposition', 'Clear reason a product or mission matters to customers.', 'Leading with purpose sharpens your entire value proposition.'], ['gut feeling', 'Intuitive sense of trust driven by emotional alignment.', 'Buyers often rationalize with features what they chose by gut feeling.'], ['early adopter', 'Curious customer eager to try a bold new idea first.', 'Early adopters embrace ideas that mirror their own beliefs.']],
    [
      ['How do inspiring leaders sequence the Golden Circle differently from ordinary marketers?', ['They start from the inside with WHY, then move to HOW and WHAT', 'They skip WHAT entirely', 'They talk strictly about price discounts', 'They read spec sheets first'], 0, 'Starting with purpose engages human trust before explaining features.', 190],
      ['Why did the Wright brothers succeed ahead of better-funded rival Samuel Pierpont Langley?', ['They had a larger government grant', 'They rallied a dedicated crew around a deeply shared belief rather than fame or money alone', 'They owned three factories', 'They flew indoors'], 1, 'Shared purpose kept their small bicycle-shop team resilient through crashes.', 480],
      ['What difference does Simon Sinek point out between the neocortex and the limbic brain?', ['The neocortex handles analytical facts and language, while the limbic brain drives trust and gut decisions', 'Only the neocortex makes purchases', 'The limbic brain reads spreadsheets', 'They perform identical roles'], 0, 'Purpose speaks directly to the decision-making limbic system.', 355],
      ['How can B2 professionals apply "Start With Why" in a short work pitch?', ['Open with the shared human problem or goal before walking through technical features', 'Hide technical specs completely', 'Speak for an hour without slides', 'Avoid mentioning timelines'], 0, 'Framing purpose in the first 30 seconds earns audience buy-in right away.', 790],
    ],
  ],
  [
    'vid-mr-i06', 'Reframing Everyday Stress as Helpful Energy', 'TED · Kelly McGonigal', 'B2', 'Health Psychology', 'American (US)', '14:25', 'RcGyVTAoXEU',
    'Catch precise medical and psychological English ("blood vessels," "oxytocin," "mindset," "resilience") explaining how your belief about stress changes your body’s physical response.',
    'Listen carefully to conditional sentences ("When participants viewed stress as helpful...") tracking experimental results.',
    [['pounding heart', 'Rapid heartbeat signaling your body is preparing for action.', 'A pounding heart before a talk means your body is energizing you.'], ['social connection', 'Reaching out to support or lean on others during hard weeks.', 'Stress releases oxytocin that nudges you toward social connection.'], ['resilience', 'Capacity to stay steady and recover cleanly under pressure.', 'Helping a neighbor during tough times measurably strengthens resilience.']],
    [
      ['What astonishing finding came from the eight-year study tracking 30,000 US adults?', ['Stress harmed everyone identically', 'High stress only raised mortality risk among people who BELIEVED stress was harmful to their health', 'Zero stress caused illness', 'Only office jobs were stressful'], 1, 'Belief about stress dramatically altered how stress affected long-term health.', 160],
      ['What physical difference appeared when participants viewed a pounding heart as helpful preparation?', ['Their blood vessels stayed relaxed instead of constricting tightly', 'Their heart stopped beating fast', 'They fell asleep immediately', 'Their voice dropped'], 0, 'Relaxed blood vessels during challenge resemble moments of joy and courage.', 370],
      ['Why does Kelly McGonigal call oxytocin a surprising "stress hormone"?', ['It causes headaches', 'It nudges stressed people to seek support, notice others’ struggles, and protect the heart physically', 'It slows breathing to zero', 'It erases memory'], 1, 'Oxytocin drives social bonding and helps blood vessels regenerate.', 510],
      ['Which everyday choice buffers people against stress-related health harm according to the closing study?', ['Isolating completely', 'Caring for and supporting friends, family, or neighbors in your community', 'Ignoring calendars', 'Working solo'], 1, 'Meaningful helping and connection create measurable biological resilience.', 730],
    ],
  ],
  [
    'vid-mr-i07', 'The Quiet Strengths of Introverts at Work & School', 'TED · Susan Cain', 'B2', 'Work Culture', 'American (US)', '19:00', 'c0KYU2j0TM4',
    'Listen to Susan Cain’s graceful, measured American cadence arguing why modern offices and schools need quiet solitude alongside open collaboration.',
    'Notice nuanced contrast pairs ("shyness vs. introversion," "stimulation vs. solitude") that define precise concepts.',
    [['overstimulated', 'Mentally drained by constant noise, crowds, and rapid chatter.', 'Open-plan offices leave thoughtful introverts quickly overstimulated.'], ['solitude', 'Intentional quiet time alone for deep reflection and creativity.', 'Breakthrough design ideas often emerge during uninterrupted solitude.'], ['extrovert ideal', 'Cultural bias assuming the loudest, most gregarious person is automatically the best leader.', 'Challenging the extrovert ideal unlocks quieter strategic talent.']],
    [
      ['How does Susan Cain distinguish introversion from shyness?', ['They are exact synonyms', 'Shyness is fear of social judgment, whereas introversion is simply recharging in quieter, lower-stimulation settings', 'Introverts dislike all humans', 'Shy people love noisy crowds'], 1, 'Introversion reflects nervous-system stimulation preference, not social fear.', 310],
      ['What workplace trend does she critique for hurting deep creative work?', ['Private study rooms', 'Open-plan offices and forced constant group brainstorming with zero quiet space', 'Written memos', 'Flexible hours'], 1, 'Relentless open-office chatter crowds out quiet independent thought.', 540],
      ['Why do introverted leaders often get superior results with proactive teams?', ['They talk over everyone', 'They listen closely and give proactive teammates space to execute their own great ideas', 'They cancel all projects', 'They work fewer days'], 1, 'Quiet leaders empower initiative rather than dominating every meeting.', 690],
      ['What balanced institutional change does she advocate at the end?', ['Banning teamwork altogether', 'Designing schools and offices that blend collaboration zones with protected quiet solitude', 'Moving everyone to forests', 'Ending meetings permanently'], 1, 'Both extroverts and introverts flourish when teams honor solitude alongside teamwork.', 980],
    ],
  ],
  [
    'vid-mr-i08', 'Staying Calm Under Pressure: The Pre-Mortem Habit', 'TED · Daniel Levitin', 'B2', 'Decision Making', 'American (US)', '12:20', '8jPQjjsBbIc',
    'Practice listening to clear scientific reasoning as neuroscientist Daniel Levitin explains why stress narrows judgment and how pre-mortems protect clear choices.',
    'Listen for everyday analogies—like keeping car keys on one fixed hook—showing how systems prevent stress mistakes.',
    [['pre-mortem', 'Planning ahead for what might go wrong BEFORE a stressful crisis hits.', 'Running a five-minute pre-mortem before travel eliminates frantic passport hunts.'], ['designated spot', 'One consistent physical place for an essential everyday item.', 'Keeping passports in one designated spot saves hours of panic.'], ['rational thinking', 'Calm, structured evaluation of options rather than emotional reaction.', 'High cortisol clouds rational thinking right when clarity matters most.']],
    [
      ['Why does acute stress make smart people forget simple details like where they left their keys?', ['Stress floods the brain with cortisol, impairing clear executive memory and reasoning', 'Keys shrink in winter', 'Ears stop hearing', 'Sleep increases'], 0, 'Cortisol hijacks rational planning during frantic moments.', 135],
      ['What is the everyday personal version of a "pre-mortem"?', ['Worrying after a flight leaves', 'Thinking calmly ahead of time about foreseeable snags and setting simple backup systems', 'Canceling every trip', 'Memorizing manuals'], 1, 'Proactive checklists and fixed spots remove decision fatigue during crises.', 290],
      ['In his medical example, what question helps patients evaluate treatment odds clearly?', ['How much does the waiting room cost?', 'Asking for the actual "number needed to treat" alongside real side-effect odds', 'Demanding the newest pill', 'Ignoring statistics'], 1, 'Concrete absolute odds clarify real medical trade-offs far better than vague slogans.', 530],
      ['What practical takeaway helps English learners stay calm in job interviews?', ['Prepare checklists and backup examples calmly ahead of time so stress never catches you cold', 'Improvise everything silently', 'Drink five espressos', 'Avoid mock practice'], 0, 'Advance preparation offloads stress from working memory in live moments.', 660],
    ],
  ],
  [
    'vid-mr-i09', 'How Original Thinkers Manage Procrastination & Doubt', 'TED · Adam Grant', 'B2', 'Creativity & Innovation', 'American (US)', '15:20', 'fxbCHn6gE3U',
    'Catch sharp B2 organizational-psychology vocabulary ("first-mover disadvantage," "moderate procrastination," "idea doubt") in Adam Grant’s lively talk.',
    'Notice how Adam Grant sets up surprising counter-intuitive twists ("It turns out…", "Actually…") to signal key insights.',
    [['first-mover disadvantage', 'Risk of launching too early before a market or idea is truly ready.', 'Improvers often beat pioneers who suffer first-mover disadvantage.'], ['idea doubt', 'Healthy skepticism about a draft ("This draft needs work") rather than doubting yourself.', 'Idea doubt pushes creatives to revise until a piece genuinely shines.'], ['volume of ideas', 'Generating many rough attempts in order to discover a few gems.', 'Even great composers produced hundreds of ordinary works alongside masterpieces.']],
    [
      ['What surprising habit did Adam Grant discover among many highly creative "originals"?', ['They finish every draft two months early', 'Moderate procrastination—pausing after starting a task lets divergent background ideas simmer', 'They never revise work', 'They avoid feedback'], 1, 'Starting early and letting ideas incubate briefly sparks more creative leaps than frantic panic or rigid rushing.', 230],
      ['How does "idea doubt" differ productively from "self-doubt"?', ['Self-doubt paralyzes ("I’m terrible"), while idea doubt energizes revision ("This draft isn’t there yet")', 'They feel identical', 'Idea doubt causes quitting', 'Self-doubt speeds writing'], 0, 'Questioning the draft keeps you improving without attacking your confidence.', 520],
      ['Why aren’t pioneers always the biggest long-term winners in business?', ['Being an improver lets you learn from early pioneers’ costly mistakes without bearing first-mover risk', 'Pioneers never advertise', 'Customers hate innovation', 'Patents last one week'], 0, 'Google and Facebook improved upon earlier pioneers rather than arriving first.', 415],
      ['What did Mozart, Edison, and Picasso all share according to research on breakthroughs?', ['Every single piece they made was a masterpiece', 'They generated a massive sheer volume of attempts to hit their iconic breakthroughs', 'They worked only one hour weekly', 'They refused collaborators'], 1, 'High creative output raises the odds of producing a truly remarkable piece.', 690],
    ],
  ],
  [
    'vid-mr-i10', 'Psychological Safety: Why Great Leaders Build Trust', 'TED · Simon Sinek', 'B2', 'Team Culture', 'American (US)', '12:00', 'lmyZMtPVodo',
    'Follow concrete workplace stories explaining how trust, transparent support, and shared sacrifice turn nervous employees into loyal, innovative teams.',
    'Listen for vivid contrasts between "internal politics" and "circle of safety" that anchor the entire narrative.',
    [['circle of safety', 'Workplace trust where teammates protect each other rather than playing defensive politics.', 'Inside a strong circle of safety, people flag problems early without fear.'], ['furlough', 'Shared temporary unpaid leave chosen to avoid permanently laying off colleagues.', 'Choosing shared furloughs over sudden layoffs deepened employee loyalty.'], ['have each other’s backs', 'Support and look out for colleagues reliably under pressure.', 'High-trust squads truly have each other’s backs during launches.']],
    [
      ['What happens inside an organization when employees fear internal politics or sudden blame?', ['They spend precious energy protecting themselves instead of serving customers or innovating', 'Sales double overnight', 'Communication speeds up', 'Turnover drops to zero'], 0, 'Internal fear drains focus away from real outside challenges.', 220],
      ['How did manufacturing CEO Bob Chapman respond during the 2008 recession instead of laying off staff?', ['He closed half his plants', 'He instituted a shared four-week unpaid furlough across every rank, letting wealthier staff trade weeks for colleagues in need', 'He doubled prices', 'He froze customer support'], 1, 'Shared sacrifice preserved jobs and generated extraordinary long-term trust.', 460],
      ['Why does Simon Sinek say true leadership is a choice rather than a rank?', ['Because anyone who looks out for the person to their left and right acts as a leader', 'Because titles are illegal', 'Because managers never make decisions', 'Because ranks rotate daily'], 0, 'Leadership is measured by care and stewardship, not job title.', 610],
      ['What real-world workplace benefit appears when teams feel genuinely safe with their leader?', ['People hide mistakes longer', 'Colleagues speak up honestly, share ideas freely, and collaborate across silos', 'Meetings disappear', 'Deadlines stop mattering'], 1, 'Safety unlocks candor, initiative, and durable resilience.', 350],
    ],
  ],
  [
    'vid-mr-i11', 'Neuroplasticity: How Practice Physically Reshapes Your Brain', 'TEDx · Dr. Lara Boyd', 'B2', 'Neuroscience & Learning', 'American (US)', '14:20', 'LNHBMFCzznE',
    'Catch crisp B2 neuroscience terms ("neuroplasticity," "chemical," "structural," "functional") explaining why struggle during practice actually drives real brain change.',
    'Listen closely to her three distinct mechanisms—chemical, structural, and functional—as clear mental signposts.',
    [['neuroplasticity', 'The adult brain’s lifelong capacity to rewire neural pathways through learning.', 'Neuroplasticity proves adults can master subtle English sounds at any age.'], ['struggle is productive', 'Mild effortful retrieval builds stronger pathways than easy passive review.', 'Recalling a phrase from memory feels harder because it is physically wiring the brain.'], ['tailored practice', 'Matching study methods to your own brain’s pace and goals.', 'Because every brain rewires uniquely, tailored practice beats rigid formulas.']],
    [
      ['What outdated myth about the adult brain does Dr. Lara Boyd overturn right away?', ['That adult brains are fixed and stop changing after childhood', 'That sleep affects learning', 'That exercise uses oxygen', 'That language uses memory'], 0, 'Modern MRI imaging proves healthy brains rewire continuously across life.', 90],
      ['Which three pathways does the brain use to learn and adapt?', ['Fast, medium, slow', 'Chemical signaling (short-term), structural wiring (long-term), and functional network shifts', 'Visual, loud, quiet', 'Reading, writing, typing'], 1, 'Short-term chemical boosts consolidate into durable structural and functional changes through practice.', 280],
      ['What is the single most powerful driver of positive neuroplasticity according to her research?', ['Passive watching only', 'Active, effortful, repeated behavior—especially when you have to push slightly past comfort', 'Buying expensive tablets', 'Waiting passively'], 1, 'Active engagement and challenging practice physically build new neural connections.', 520],
      ['Why does she emphasize that there is no single "one-size-fits-all" learning trick?', ['Every individual brain’s history and wiring pattern is unique, so personalized habits work best', 'Books don’t work', 'Teachers aren’t helpful', 'Practice never transfers'], 0, 'Understanding how your own brain responds lets you design smarter study routines.', 710],
    ],
  ],
  [
    'vid-mr-i12', 'Intrinsic Motivation: Autonomy, Mastery & Purpose', 'TED · Dan Pink', 'B2', 'Management & Work', 'American (US)', '18:30', 'rrkrvAUbU9Y',
    'Follow Dan Pink’s famous candle-problem experiment explaining why cash carrots work for mechanical tasks yet often backfire on creative problem-solving.',
    'Notice how Dan Pink uses crisp rhetorical questions and vivid case studies (Atlassian’s FedEx Days, Wikipedia vs. Encarta) to prove his claim.',
    [['extrinsic reward', 'External cash bonus or penalty offered for hitting a narrow target.', 'Cash carrots speed up simple assembly tasks yet narrow creative thinking.'], ['intrinsic motivation', 'Inner drive to do meaningful work well because it matters to you.', 'Autonomy, mastery, and purpose fuel lasting intrinsic motivation.'], ['functional fixedness', 'Mental blind spot seeing an object strictly in its usual narrow role.', 'Seeing the tack box as a candle platform overcomes functional fixedness.']],
    [
      ['In the classic candle problem, why did the group offered cash rewards actually solve it SLOWER?', ['They didn’t want money', 'Extrinsic reward pressure narrowed focus and blocked creative outside-the-box insight', 'The candles were wet', 'They had fewer tacks'], 1, 'High-stakes rewards tighten tunnel vision—helpful for routine work, harmful for creative leaps.', 290],
      ['What three pillars power modern intrinsic motivation for knowledge work?', ['Speed, fear, and bonuses', 'Autonomy, mastery, and purpose', 'Silence, rules, and overtime', 'Titles, offices, and perks'], 1, 'Self-direction, getting better at a meaningful craft, and serving a larger purpose drive excellence.', 760],
      ['What happened during Australian software company Atlassian’s 24-hour "FedEx Days"?', ['Engineers shipped packages', 'Given one day of complete autonomy, teams invented dozens of real product upgrades and fixes', 'Everyone went home early', 'Sales halted'], 1, 'Brief structured autonomy unleashed remarkable engineering creativity.', 880],
      ['Why does Dan Pink contrast Wikipedia with Microsoft’s paid Encarta encyclopedia?', ['To prove intrinsic curiosity and purpose can outperform huge purely cash-driven teams', 'To criticize computers', 'To praise print dictionaries', 'To compare font sizes'], 0, 'Volunteers motivated by mastery and purpose built the world’s largest encyclopedia.', 640],
    ],
  ],
  [
    'vid-mr-i13', 'Think Fast, Talk Smart: Spontaneous Speaking Frameworks', 'Stanford GSB · Matt Abrahams', 'B2', 'Spontaneous Speaking', 'American (US)', '18:00', 'HAnw168huqA',
    'Acquire immediately usable B2 speaking structures—"What? So What? Now What?" and "Problem → Solution → Benefit"—for unplanned Q&A and meetings.',
    'Write down the three-beat "What? So What? Now What?" formula and spot how smoothly it organizes spontaneous replies.',
    [['off the cuff', 'Speaking spontaneously without a written script.', 'A simple three-part structure makes off-the-cuff answers sound poised.'], ['dare to be dull', 'Releasing the pressure to sound brilliant so you can simply be clear and helpful.', 'Daring to be dull lowers anxiety and lets natural clarity shine.'], ['say "yes, and"', 'Improv mindset accepting a question positively and building on it.', 'Using "yes, and" turns tense Q&A moments into collaborative chats.']],
    [
      ['What does Matt Abrahams mean by advising anxious speakers to "dare to be dull"?', ['Read boring slides slowly', 'Drop perfectionist pressure to deliver a genius line and focus simply on being clear and helpful', 'Speak in a monotone', 'Avoid all eye contact'], 1, 'Striving for perfection fuels anxiety; aiming for clear connection unlocks fluency.', 310],
      ['How does the three-part "What? So What? Now What?" structure organize an impromptu answer?', ['State the core point, explain why it matters to listeners, and suggest the clear next step', 'Tell three jokes', 'List ten statistics', 'Repeat the question thrice'], 0, 'It gives any spontaneous answer instant executive clarity.', 780],
      ['How does shifting from "performing" to "having a conversation" calm stage fright?', ['It treats listeners as partners rather than hostile judges', 'It lets you skip preparation', 'It lowers microphone volume', 'It shortens talks to ten seconds'], 0, 'Conversational framing softens adrenaline and invites warmth.', 460],
      ['What physical trick helps ground nervous hands and voice right before speaking?', ['Holding a cold glass or taking a slow belly breath with a long exhale', 'Drinking espresso rapidly', 'Clenching fists tightly', 'Speaking twice as fast'], 0, 'Slow extended exhales physically calm the nervous system.', 210],
    ],
  ],
  [
    'vid-mr-i14', 'What Makes a Good Life? Insights From an 80-Year Study', 'TED · Robert Waldinger', 'B1', 'Relationships & Health', 'American (US)', '12:45', '8KkKuTCFvzI',
    'Listen to psychiatrist Robert Waldinger’s warm, unhurried storytelling sharing three clear discoveries from the Harvard Study of Adult Development.',
    'Track his clear three-lesson outline ("Lesson one…", "Second…", "Third…") for effortless B1–B2 note-taking.',
    [['longitudinal study', 'Research tracking the same individuals across decades of real life.', 'Harvard’s longitudinal study followed over 700 men for more than 75 years.'], ['lean into', 'Invest genuine time and attention into something meaningful.', 'Healthy longevity comes from leaning into close relationships.'], ['hold a grudge', 'Cling to old anger or resentment toward someone for years.', 'Life is too short to hold grudges against people you care about.']],
    [
      ['Across seventy-five years of data, what emerged as the single clearest predictor of health and happiness in old age?', ['Fame and media attention', 'The warmth and quality of close relationships', 'Early salary alone', 'Owning a huge house'], 1, 'Strong social connection protected both physical health and sharp memory far better than wealth or fame.', 380],
      ['What mattered more for health in midlife: sheer number of acquaintances, or the quality of close bonds?', ['Having five hundred contacts', 'Genuine warmth and trust inside close relationships—even a few deep ones', 'Living alone quietly', 'Attending daily parties'], 1, 'You can feel lonely in a crowd; trusted closeness is what heals.', 495],
      ['How did secure, supportive relationships affect people’s brains in their eighties?', ['Their memories stayed noticeably sharper for longer', 'They stopped reading', 'They slept less', 'They forgot names faster'], 0, 'Knowing you can truly count on someone protects neurological health too.', 580],
      ['Which simple everyday action does Robert Waldinger suggest to strengthen relationships right now?', ['Swapping screen time for real face-to-face time or calling a friend you haven’t reached in months', 'Checking followers online', 'Working longer hours', 'Moving abroad'], 0, 'Small deliberate investments in real human contact compound over decades.', 690],
    ],
  ],
  [
    'vid-mr-i15', 'Why Good Sleep Protects Memory, Mood & Immunity', 'TED · Matt Walker', 'B2', 'Sleep Science', 'British (UK)', '19:15', '5MuIMqhT8DM',
    'Catch crisp British scientific exposition ("save button," "hippocampus," "regularity," "cool room") from sleep researcher Matt Walker.',
    'Listen for vivid everyday metaphors—like calling sleep the brain’s "save button"—that clarify complex biology.',
    [['save button', 'Metaphor for sleep locking newly learned memories securely into storage.', 'Getting eight hours hits the save button on today’s English practice.'], ['regularity', 'Going to bed and waking up at consistent times every day.', 'Regularity is one of the strongest anchors for deep restorative sleep.'], ['immune defense', 'The body’s natural shield against infection and illness.', 'Even one four-hour night noticeably dips natural immune-cell activity.']],
    [
      ['What happened to the sleep-deprived group’s ability to learn new facts compared to well-rested learners?', ['They learned 40% fewer new facts—the difference between acing and failing an exam', 'They learned faster', 'There was no difference', 'They remembered double'], 0, 'Without sleep BEFORE learning, the brain’s memory inbox cannot absorb fresh facts cleanly.', 185],
      ['What two simple, non-medical sleep tips does Matt Walker emphasize most at the close?', ['Late caffeine and bright screens', 'Strict bedtime/wake regularity and keeping your bedroom comfortably cool (~18°C)', 'Napping at 8:00 PM', 'Sleeping twelve hours on Sunday only'], 1, 'Consistent timing and a cool bedroom support deep sleep architecture naturally.', 960],
      ['Why is sleep essential BOTH before AND after studying a new language?', ['Before prepares the brain to absorb fresh input; after locks it permanently into memory', 'Only morning naps matter', 'It helps only reading', 'Only dreams teach words'], 0, 'Sleep acts like clearing the inbox beforehand and pressing "save" afterward.', 310],
      ['What practical warning does he share about lying awake frustrated in bed for forty minutes?', ['Stay in bed checking the clock', 'Get up briefly in dim light and read a calm book until sleepy so your brain links bed strictly with sleep', 'Turn on bright overhead LEDs', 'Answer work emails'], 1, 'Re-associating the bed strictly with sleep prevents conditioned insomnia.', 1020],
    ],
  ],
  [
    'vid-mr-i16', 'Do Schools Kill Creativity? Listening for British Wit & Stories', 'TED · Sir Ken Robinson', 'B2', 'Education & Creativity', 'British (UK)', '19:20', 'iG9CE55wbtY',
    'Enjoy Sir Ken Robinson’s warm Northern English humor and masterclass storytelling about valuing diverse talents beyond narrow test scores.',
    'Notice dry British understatement ("which is a bit of a problem")—humor often hides inside calm, deadpan delivery!',
    [['prepared to be wrong', 'Willingness to risk imperfect attempts in order to discover original ideas.', 'If you’re not prepared to be wrong, you’ll never speak a new language fluently.'], ['hierarchy of subjects', 'Unspoken ranking placing math and languages above music and dance.', 'Almost every national curriculum shares the same rigid hierarchy of subjects.'], ['in her element', 'Doing work or art that aligns naturally with someone’s true gift.', 'Once Gillian entered dance school, she was completely in her element.']],
    [
      ['What famous line does Sir Ken Robinson deliver about mistakes and originality?', ['Mistakes prove low talent', 'If you’re not prepared to be wrong, you’ll never come up with anything original', 'Adults never err', 'Schools prevent creativity intentionally'], 1, 'Stigmatizing mistakes trains adults to play it overly safe instead of creating.', 360],
      ['What happened when young Gillian Lynne’s mother took her to a specialist because she couldn’t sit still in class?', ['He prescribed strict tutoring', 'He turned on the radio, stepped outside, and told her mother Gillian wasn’t sick—she was a dancer', 'He told her to quit music', 'He moved her desks'], 1, 'Recognizing movement as her native intelligence unlocked a legendary choreography career.', 920],
      ['Why does he say public school systems worldwide share the exact same subject hierarchy?', ['They were built during industrialization to serve industrial and university-professor pathways', 'Students voted for it', 'Artists disliked classrooms', 'Geography forced it'], 0, 'Nineteenth-century industrial needs shaped subjects still dominating modern schools.', 540],
      ['How does his insight about "being prepared to be wrong" apply directly to B1–B2 English learners?', ['Speaking boldly despite minor slips builds real fluency far faster than staying silent for perfection', 'Grammar never matters', 'Never check dictionaries', 'Stop listening'], 0, 'Treating slips as normal stepping stones unlocks natural spoken confidence.', 410],
    ],
  ],
  [
    'vid-mr-i17', 'The Surprising Science of Synthetic Happiness', 'TED · Dan Gilbert', 'B2', 'Cognitive Psychology', 'American (US)', '21:10', '4q1dgn_C0AU',
    'Practice catching clear experimental psychology vocabulary ("impact bias," "reversible," "psychological immune system") in Dan Gilbert’s witty Harvard talk.',
    'Follow his photography-class experiment carefully—the contrast between "reversible" vs. "irreversible" choices is his sharpest point.',
    [['impact bias', 'Tendency to overestimate how intensely and how long future events will affect our happiness.', 'Impact bias makes us dread minor setbacks far more than they actually hurt.'], ['synthetic happiness', 'Genuine contentment our mind creates when life doesn’t go exactly as planned.', 'Synthetic happiness feels just as real and durable as getting your first choice.'], ['reversible choice', 'A decision you can still undo or swap later, sometimes fueling nagging second-guessing.', 'Endless reversible options can quietly lower satisfaction with what you chose.']],
    [
      ['In the Harvard photography class experiment, which group ended up happier with the photo they kept?', ['Students who had four days to keep swapping their minds', 'Students whose choice was final and irreversible right away', 'Students who took zero photos', 'Both felt miserable'], 1, 'Finality engaged their psychological immune system, whereas reversibility kept doubts alive.', 860],
      ['What surprising finding did Dan Gilbert cite comparing lottery winners and people after major life accidents one year later?', ['Lottery winners stayed permanently euphoric', 'After about a year, both groups returned remarkably close to comparable everyday happiness levels', 'Neither group felt emotions', 'Lottery winners quit smiling'], 1, 'Humans dramatically overestimate how long big wins or setbacks dictate daily happiness.', 250],
      ['What does Dan Gilbert mean by "synthetic happiness"?', ['Fake plastic smiling', 'Real, authentic happiness our psychological immune system synthesizes when we adapt to reality', 'Buying luxury gadgets', 'Ignoring reality'], 1, 'Far from being inferior, synthesized contentment is genuine and resilient.', 470],
      ['What practical decision-making lesson flows from the photography experiment?', ['Keep every option open forever', 'Once you make a thoughtful choice, commit wholeheartedly instead of endlessly second-guessing alternatives', 'Never make choices', 'Flip coins blindly'], 1, 'Wholehearted commitment unlocks satisfaction far better than endless FOMO.', 980],
    ],
  ],
  [
    'vid-mr-i18', 'The Power of Vulnerability in Connection & Courage', 'TED · Brené Brown', 'B2', 'Emotional Intelligence', 'American (US)', '20:15', 'iCvmsMzlF7o',
    'Tune into Brené Brown’s warm Texas storytelling cadence to master nuanced emotional vocabulary ("wholehearted," "numbing," "belonging," "compassion").',
    'Notice how authentic personal anecdotes soften heavy research findings—listen for warm conversational signposts ("Here’s the thing…").',
    [['wholehearted', 'Living with courage, compassion, and authentic connection rather than armor.', 'Wholehearted leaders admit mistakes openly instead of hiding behind blame.'], ['numb', 'Try to dull uncomfortable feelings—which accidentally dulls joy too.', 'You cannot selectively numb fear without numbing gratitude and joy as well.'], ['worthy of belonging', 'Quiet inner conviction that you deserve connection without performing perfection.', 'Feeling worthy of belonging lets people speak up authentically.']],
    [
      ['After six years of qualitative interviews, what single belief separated "wholehearted" people from those struggling with belonging?', ['Higher college grades', 'A quiet deep sense that they were genuinely worthy of love and connection', 'Zero setbacks in life', 'Large bank accounts'], 1, 'Sense of worthiness—not perfection—anchored resilient human connection.', 410],
      ['Why does Brené Brown warn that trying to numb sadness or uncertainty backfires?', ['Because humans cannot selectively numb pain without also numbing joy, gratitude, and happiness', 'Because sleep vanishes', 'Because friends notice', 'Because memory fades'], 0, 'Emotional armor blocks joy right alongside discomfort.', 790],
      ['What original root meaning of the word "courage" does she highlight?', ['Fighting fearlessly alone', 'Telling the honest story of who you are with your whole heart (from Latin "cor")', 'Speaking loudly', 'Winning debates'], 1, 'Courage began as speaking candidly from the heart rather than projecting invulnerability.', 520],
      ['What everyday shift helps adults practice healthy vulnerability at work or home?', ['Letting go of who you think you’re supposed to be, asking for help honestly, and practicing gratitude', 'Oversharing with strangers', 'Quitting structure', 'Avoiding feedback'], 0, 'Honest, bounded authenticity strengthens trust far more than polished perfectionism.', 1020],
    ],
  ],
  [
    'vid-mr-i19', 'How Language Shapes Thought: Everyday Cognitive Clues', 'TED · Lera Boroditsky', 'B2', 'Linguistics & Culture', 'American (US)', '14:10', 'RKK7wGAYP6k',
    'Explore fascinating cross-linguistic examples—Aboriginal cardinal directions, Russian shades of blue, and grammatical gender—in crisp, lucid B2 English.',
    'Listen for exact example transitions ("Take an example…", "Now compare…") that make linguistic experiments easy to picture.',
    [['cardinal directions', 'Absolute compass points: north, south, east, and west.', 'Kuuk Thaayorre speakers greet each other using exact cardinal directions.'], ['grammatical gender', 'Categorizing nouns as masculine or feminine in languages like German or Spanish.', 'Grammatical gender subtly nudges which adjectives speakers pick for bridges or keys.'], ['agency', 'Whether a sentence highlights who caused an action versus framing it as an accident.', 'English often names the agent even for accidents ("He broke the vase").']],
    [
      ['Instead of saying "left" or "right," how does Australia’s Kuuk Thaayorre community describe space?', ['By clock numbers', 'Using absolute cardinal directions—north, south, east, and west—in every sentence', 'By colors', 'By heights'], 1, 'Constant compass reference gives speakers extraordinary spatial orientation even indoors.', 170],
      ['What subtle difference did researchers observe when Russian speakers compared light blue ("goluboy") and dark blue ("siniy")?', ['Russian speakers distinguished shades across that linguistic boundary measurably faster', 'They couldn’t see green', 'English speakers named ten blues', 'Color words didn’t matter'], 0, 'Having distinct mandatory color words sharpens perceptual discrimination right at the boundary.', 435],
      ['How does English differ from Spanish when describing an accidental broken vase?', ['English typically names the person ("John broke the vase"), whereas Spanish often frames it neutrally ("The vase broke itself")', 'Spanish never uses past tense', 'English omits nouns', 'Both sound identical'], 0, 'This subtly shifts whether eyewitnesses remember WHO caused an accident versus focusing on intent.', 615],
      ['What broader takeaway does Lera Boroditsky draw from linguistic diversity?', ['One language is superior', 'Learning new languages opens fresh mental lenses on time, space, blame, and perception', 'Translation is impossible', 'Grammar never evolves'], 1, 'Every language represents a unique living toolkit for noticing human experience.', 770],
    ],
  ],
];

export const MERIDIAN_INTERMEDIATE_LISTENING_A: ListeningVideoLesson[] = buildListening(RAW);
