import type { ListeningVideoLesson } from '../types';

type RawQ = [string, [string, string, string, string], number, string, number];
type RawVideo = [
  string, string, string, string, string,
  'American (US)' | 'British (UK)' | 'International',
  string, string, string, string,
  [string, string, string][],
  RawQ[],
];

function buildIntermediateListening(rows: RawVideo[]): ListeningVideoLesson[] {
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

const RAW_INTERMEDIATE_LISTENING: RawVideo[] = [
  [
    'list-atl-i1', '30-Day Experiments — Storytelling & Framing Clinic', 'TED — Matt Cutts', 'B1', 'Personal Growth', 'American (US)', '4 min', 'UNP03fDSj1U',
    'Analyze how Matt Cutts builds a warm, persuasive three-minute mini-talk: opening with a relatable feeling, proving his claim with four playful micro-stories, and closing with an open challenge.',
    'Listen for self-deprecating humor—a classic North American speaking move that makes an accomplished speaker feel approachable.',
    [['desk dweller', 'humorous self-description of someone who spends all day at a computer', 'He joked about transforming from a desk dweller into a mountain hiker.'], ['sleep-deprived', 'lacking sufficient rest due to staying up too late', 'Writing fifty thousand words in one month left him hilariously sleep-deprived.'], ['memorable', 'vivid enough to stay clearly in memory years later', 'Small experiments make an ordinary month surprisingly memorable.']],
    [
      ['Why does the speaker joke about his 50,000-word novel being "awful"?', ['To discourage anyone from writing', 'To show that finishing imperfect creative work still builds immense pride and momentum', 'To advertise a bookstore', 'Because he never finished it'], 1, 'Self-deprecating humor lowers perfectionism and encourages action over polish.', 118],
      ['What structural move makes his 3-minute talk feel complete and satisfying?', ['Reading twelve pages of spreadsheets', 'Opening with a relatable problem, illustrating with crisp examples, and ending with a direct question', 'Skipping the conclusion', 'Speaking strictly in passive voice'], 1, 'Problem → vivid proofs → audience call-to-action is a gold-standard short-talk arc.', 160],
      ['What contrast does he highlight between "subtracting" vs. "adding" a 30-day habit?', ['Giving up sugar or habits can be just as revealing as adding a new skill', 'Only adding habits works', 'Subtracting habits is impossible', 'Both take ten years'], 0, 'Testing both additions (cycling) and subtractions (sugar) builds self-awareness.', 92],
      ['How does his tone shift in the final twenty seconds?', ['From playful humor to warm, earnest encouragement', 'Into an angry lecture', 'Into technical jargon', 'Into complete silence'], 0, 'Shifting from light humor to genuine encouragement makes a talk stick emotionally.', 175],
    ],
  ],
  [
    'list-atl-i2', 'The Bilingual Brain — Academic Vocabulary & Inference', 'TED-Ed — Mia Nacamulli', 'B1–B2', 'Cognitive Science', 'American (US)', '5 min', 'MMmOLN5zBLY',
    'Dive deeper into TED-Ed’s animated explainer on multilingual cognition, focusing on precise scientific terms ("executive function", "gray matter", "critical period") and nuanced distinctions.',
    'TED-Ed narrators pack dense meaning into every sentence—listen for comparison words ("whereas", "unlike", "by contrast") separating compound, coordinate, and subordinate bilinguals.',
    [['executive function', 'mental control system managing focus, switching tasks, and problem solving', 'Managing two languages exercises the brain’s executive function daily.'], ['cognitive reserve', 'mental resilience built up over a lifetime that cushions aging', 'Lifelong bilingualism strengthens cognitive reserve later in life.'], ['emotional bias', 'subtle shift in feeling that can differ between native and learned languages', 'People often evaluate tricky dilemmas slightly more rationally in a second language.']],
    [
      ['How does a "coordinate bilingual" typically use their two languages?', ['Never in the same country', 'In distinct contexts—for example, one language at school and another at home', 'Strictly for reading only', 'Only after age fifty'], 1, 'Coordinate bilinguals develop separate context-linked concepts in different environments.', 98],
      ['What unexpected advantage do adults gain when learning a second language later in life?', ['Zero benefits at all', 'A more analytical, less emotionally biased approach to complex problem solving', 'Instant accent elimination in two days', 'Forgetting their first language'], 1, 'Adult learners engage rational prefrontal processing strongly when operating in a second tongue.', 212],
      ['How has modern brain-imaging research overturned mid-20th-century myths about bilingual kids?', ['By proving juggling two languages strengthens attention control rather than causing confusion', 'By banning second languages in schools', 'By showing bilingual brains shrink', 'By proving only musicians benefit'], 0, 'Modern fMRI scans confirm higher gray-matter density and stronger task-switching.', 256],
      ['What nuance does the narrator stress about bilingualism and general intelligence?', ['Speaking two languages automatically doubles IQ overnight', 'It does not necessarily make you "smarter", yet it keeps your brain healthier, more agile, and actively engaged', 'It has zero measurable brain effect', 'It only helps with math'], 1, 'Precision matters: scientists frame the benefit as cognitive agility and resilience, not magic IQ boosts.', 280],
    ],
  ],
  [
    'list-atl-i3', 'Memory Formation — Process Language & Cause-Effect', 'TED-Ed — Catharine Young', 'B1–B2', 'Neuroscience', 'American (US)', '5 min', 'yOgAbKJGrTA',
    'Follow the step-by-step biological journey from sensory impression to durable long-term recall, paying close attention to sequence verbs and memory-strengthening strategies.',
    'Notice passive voice used naturally in science ("information is encoded", "synapses are strengthened")—a classic B2 academic pattern.',
    [['synaptic pathway', 'connection between brain cells that strengthens with repeated firing', 'Each review session reinforces the synaptic pathway for a new phrase.'], ['working memory', 'short-term mental scratchpad holding a few items briefly', 'Working memory holds new phone numbers for only seconds unless rehearsed.'], ['chronic stress', 'long-lasting tension that floods the brain with hormones impairing recall', 'Chronic stress makes encoding fresh vocabulary noticeably harder.']],
    [
      ['What happens to a short-term memory if you never revisit or connect it to meaning?', ['It stays permanently vivid forever', 'It fades quickly as the brain clears space for new input', 'It turns into muscle memory overnight', 'It doubles in clarity'], 1, 'Without active consolidation or retrieval, working-memory traces decay rapidly.', 76],
      ['Which biological factor quietly erodes the hippocampus’s ability to store fresh memories?', ['Moderate walking', 'Prolonged chronic stress and sleep deprivation', 'Drinking water', 'Reading aloud'], 1, 'Sustained stress hormones and poor sleep directly dampen memory consolidation.', 182],
      ['Why does linking a new English word to a vivid personal story improve recall?', ['Because multiple sensory and emotional networks anchor the same memory trace', 'Because stories use fewer letters', 'Because definitions never work', 'Because repetition is unnecessary'], 0, 'Richer associative hooks create multiple retrieval paths back to the target word.', 224],
      ['What physical lifestyle habit does the talk link to stronger long-term memory?', ['Sitting motionless all day', 'Regular aerobic exercise and restorative sleep', 'Skipping meals', 'Studying strictly past midnight'], 1, 'Exercise increases blood flow and growth factors supporting new neural connections.', 254],
    ],
  ],
  [
    'list-atl-i4', 'The Science of Sleep — Data Verbs & Academic Hedging', 'TED-Ed — Shai Marcu', 'B1–B2', 'Health & Learning', 'American (US)', '5 min', 'gedoSfZvBgE',
    'Sharpen your listening for academic explanations of sleep stages—comparing declarative facts with procedural skills and noticing how scientists state findings cautiously.',
    'Catch the distinction between "cramming all night" and "sleeping between study sessions"—listen for how sleep literally replays daytime learning.',
    [['sleep spindle', 'brief burst of brain-wave activity linked to transferring memories to long-term storage', 'Deep non-REM sleep spindles help lock in freshly studied vocabulary.'], ['procedural memory', 'memory for how to perform skills like speaking fluidly or playing piano', 'REM sleep plays a key role in cementing procedural fluency.'], ['sleep debt', 'accumulated fatigue from getting too little rest over several nights', 'Carrying heavy sleep debt quietly slashes next-day focus.']],
    [
      ['What actually happens inside the brain during deep slow-wave sleep after a day of studying?', ['The brain switches off completely', 'Recent memories are replayed and consolidated from temporary storage into long-term cortex networks', 'All daytime facts are erased', 'Only dreams about food occur'], 1, 'Sleep acts as an active nighttime editor transferring fresh learning into durable memory.', 112],
      ['Why does pulling an all-nighter before an exam often backfire by roughly 40%?', ['Because tired brains struggle to encode new memories and retrieve fragile ones cleanly', 'Because pens run out of ink', 'Because classrooms are cold', 'Because coffee tastes bitter'], 0, 'Sleep deprivation sharply impairs hippocampal encoding and next-day recall.', 175],
      ['Which type of memory benefits heavily from REM sleep later in the night?', ['Creative integration and procedural skill fluency', 'Only remembering your own name', 'Forgetting grammar', 'Turning off alarms'], 0, 'Late-night REM cycles weave new ideas together and refine complex skills.', 218],
      ['What practical study strategy follows directly from sleep science?', ['Study three hours once a week at 2 AM', 'Review briefly in the evening, get full sleep, and test yourself gently the next morning', 'Avoid sleep before big interviews', 'Drink espresso at midnight'], 1, 'Pairing concise evening review with restorative sleep maximizes consolidation.', 260],
    ],
  ],
  [
    'list-atl-i5', 'Imposter Syndrome — Psychological Nuance & Idioms', 'TED-Ed — Elizabeth Cox', 'B1–B2', 'Workplace Psychology', 'American (US)', '5 min', 'ZQUxL4Jm1Lo',
    'Explore nuanced emotional vocabulary around self-doubt among high achievers—discovering why even Nobel laureates and veteran professionals experience imposter feelings.',
    'Listen for idioms describing hidden doubt ("feel like a fraud", "chalk it up to luck", "pluralistic ignorance")—all frequent in modern English podcasts.',
    [['chalk it up to luck', 'credit a hard-earned achievement purely to good fortune', 'Many capable professionals chalk their promotions up to luck.'], ['pluralistic ignorance', 'everyone privately doubting themselves while assuming everyone else feels confident', 'Talking openly breaks the spell of pluralistic ignorance.'], ['internalize success', 'genuinely recognize your own effort and skill behind good results', 'Keeping a brief log of wins helps you internalize success.']],
    [
      ['What is the defining paradox of imposter syndrome?', ['Only beginners experience it', 'Highly competent, accomplished people still fear being "found out" as unqualified', 'It disappears completely after your first promotion', 'It makes people overly boastful'], 1, 'Objective competence does not automatically silence internal self-doubt.', 48],
      ['What does "pluralistic ignorance" explain in workplaces and universities?', ['Why everyone assumes their peers feel completely confident while hiding their own identical doubts', 'Why teams forget deadlines', 'Why textbooks have footnotes', 'Why meetings start early'], 0, 'When everyone hides uncertainty, each individual assumes they are the only unsure one.', 142],
      ['What simple habit breaks the silence around imposter feelings most effectively?', ['Pretending you know every answer', 'Talking candidly with trusted peers or mentors who normalize learning curves', 'Working in total isolation', 'Turning down stretch projects'], 1, 'Sharing doubts aloud reveals that nearly every capable peer has felt the exact same way.', 212],
      ['What mental reframe does the talk suggest when facing unfamiliar territory?', ['Quit immediately', 'Treat not knowing everything yet as normal growth rather than proof of inadequacy', 'Hide mistakes permanently', 'Never ask clarifying questions'], 1, 'Seeing gaps as normal learning steps replaces fear with curiosity.', 245],
    ],
  ],
  [
    'list-atl-i6', '5 Ways to Listen Better — Sound & Attention Vocabulary', 'TED — Julian Treasure', 'B1–B2', 'Communication Craft', 'British (UK)', '8 min', 'cSohjlYQI2A',
    'Study Julian Treasure’s calm British cadence as he breaks down acoustic filtering, mindful silence, and the RASA acronym for becoming a genuinely attentive listener.',
    'Notice Julian’s measured British articulation and purposeful pauses—notice how silence before a key point makes listeners lean forward.',
    [['tune out', 'stop paying conscious attention to background noise or speech', 'In noisy cafés, our brains automatically tune out surrounding chatter.'], ['pattern recognition', 'the mind’s reflex to spot familiar rhythms, names, and signals', 'Pattern recognition lets you hear your own name across a crowded room.'], ['savor mundane sounds', 'enjoy subtle everyday audio textures like coffee brewing or rain', 'Savoring mundane sounds sharpens your ear for spoken nuance too.']],
    [
      ['What surprising statistic does Julian cite about how much we retain of what we hear?', ['Around 90%', 'Roughly 25%—meaning we lose most spoken detail without conscious listening', 'Exactly 100%', 'Zero percent'], 1, 'Because modern life is acoustically loud and rushed, passive listening retains surprisingly little.', 68],
      ['What does his "Mixer" exercise invite you to practice in a noisy coffee shop?', ['Turn up your headphones', 'Count how many distinct individual sound channels you can isolate simultaneously', 'Ask everyone to be quiet', 'Leave immediately'], 1, 'Treating a room like a sound mixing board rapidly strengthens auditory focus.', 278],
      ['What does the Sanskrit-inspired acronym RASA stand for in conscious conversation?', ['Read, Ask, Stop, Answer', 'Receive, Appreciate, Summarize, Ask', 'Repeat, Argue, Speak, Agree', 'React, Avoid, Smile, Act'], 1, 'Receive (pay attention), Appreciate (small cues), Summarize ("so..."), Ask (follow-up questions).', 345],
      ['Why does three minutes of daily silence help recalibrate listening?', ['It resets your ears so quiet nuances become audible again', 'It cures sore throats', 'It replaces vocabulary study', 'It stops you from speaking'], 0, 'Brief daily stillness recalibrates auditory sensitivity just like resting tired eyes.', 232],
    ],
  ],
  [
    'list-atl-i7', 'The First 20 Hours — Skill Deconstruction Deep Dive', 'TEDx — Josh Kaufman', 'B1–B2', 'Accelerated Learning', 'American (US)', '19 min', '5MgBikgcWnY',
    'Follow Josh Kaufman’s full framework for learning complex skills fast, zeroing in on emotional barriers ("the frustration barrier") and deliberate sub-skill selection.',
    'Listen for how Josh clarifies the difference between *world-class mastery* (10,000 hours) and *practical competence* (20 focused hours).',
    [['deconstruct a skill', 'split a broad talent into its most frequent core building blocks', 'Deconstruct spoken fluency into 100 high-frequency conversational frames first.'], ['self-correct', 'spot and adjust your own mistakes while practicing', 'Recording sixty seconds of your voice lets you self-correct smoothly.'], ['frustration barrier', 'the awkward early stretch where you feel clumsy before things click', 'Pre-committing to twenty hours carries you cleanly past the frustration barrier.']],
    [
      ['What misconception about the famous "10,000-hour rule" does Kaufman clear up?', ['That it applies to becoming merely good rather than reaching ultra-elite world-class competition', 'That practice never matters', 'That 10,000 hours is too short for hobbyists', 'That experts never practice'], 0, '10,000 hours measured top global performers in hyper-competitive fields, not everyday competence.', 215],
      ['Why is pre-committing to at least twenty hours psychologically powerful?', ['Because it keeps you practicing through the awkward early hours when your ego feels silly', 'Because twenty hours makes you a world champion', 'Because you never need feedback', 'Because calendars require twenty hours'], 0, 'The biggest obstacle to new skills is emotional embarrassment in hours one through five, not intellect.', 720],
      ['In his ukulele example, how did deconstruction speed up his progress?', ['He learned all 400 chords before playing a song', 'He focused on the four core chords that unlock hundreds of popular songs immediately', 'He only read music history', 'He practiced once a month'], 1, 'Targeting the highest-frequency 20% of building blocks produces fast real-world joy.', 860],
      ['What warning does he give about reading too many guides before starting?', ['Researching endlessly becomes a clever form of procrastination', 'Books are useless', 'You should never read instructions', 'Tutorials always lie'], 0, 'Learn just enough to spot your own errors, then shift straight into active practice.', 590],
    ],
  ],
  [
    'list-atl-i8', 'Grit & Perseverance — Longitudinal Evidence & Contrast', 'TED — Angela Duckworth', 'B1–B2', 'Achievement & Mindset', 'American (US)', '6 min', 'H14bBuluwB8',
    'Examine how psychologist Angela Duckworth structures a crisp six-minute research talk—transitioning from classroom observations at a public school to West Point, spelling bees, and growth mindset.',
    'Notice how she uses short rhetorical questions ("What is grit?") followed immediately by punchy metaphorical definitions ("living life like a marathon, not a sprint").',
    [['stamina', 'sustained energy and commitment over months and years', 'Fluency thrives on steady stamina rather than weekend sprints.'], ['unrelated or even inversely related', 'not correlated, or actually moving in opposite directions', 'Surprisingly, raw talent is often unrelated—or inversely related—to grit.'], ['growth mindset', 'the belief that intelligence and ability expand through effort and strategy', 'Adopting a growth mindset makes mistakes feel informative rather than permanent.']],
    [
      ['What surprising classroom pattern pushed Duckworth to leave teaching and study psychology?', ['The highest-IQ students were not always the strongest performers, and some lower-IQ students excelled remarkably', 'Only tall students passed math', 'Homework never mattered', 'Calculators solved everything'], 0, 'She saw repeatedly that effort and sustained curiosity outperformed raw initial aptitude.', 78],
      ['How does she define "grit" concisely?', ['Working nonstop without rest', 'Passion and perseverance for very long-term goals—sticking with your future day in, day out', 'Never changing your mind', 'Scoring high on one test'], 1, 'Grit combines sustained direction (passion) with steady resilience over years (perseverance).', 182],
      ['What did her data reveal about the relationship between talent and grit?', ['Talented people are always the grittiest', 'Many talented individuals fail to follow through, making talent and grit independent or inversely linked', 'Talent prevents learning', 'Grit only exists in sports'], 1, 'Relying purely on early talent can actually undercut building resilient study habits.', 245],
      ['Which proven psychological idea does she highlight as the best starting point for building grit?', ['Carol Dweck’s growth mindset—understanding that the brain grows through challenge', 'Avoiding hard feedback', 'Hiding test scores', 'Only doing easy tasks'], 0, 'Believing ability is malleable makes learners far more likely to persist after setbacks.', 292],
    ],
  ],
  [
    'list-atl-i9', '10 Ways to Have a Better Conversation — Pragmatic Listening', 'TED — Celeste Headlee', 'B1–B2', 'Dialogue Mastery', 'American (US)', '12 min', 'R1vskiVDwl4',
    'Learn conversational mastery straight from a veteran radio host—focusing on open-ended journalism questions, avoiding "conversational narcissism", and entering every chat ready to learn.',
    'Listen for Celeste’s vivid contrasts between lazy fake-listening clichés ("nod and say mm-hmm") and genuine curiosity.',
    [['enter assuming you have something to learn', 'approach every person with sincere curiosity rather than waiting to preach', 'Great conversationalists enter every room assuming they have something to learn.'], ['open-ended question', 'a Who/What/Where/When/Why/How question inviting a real story', 'Ask "What was that like?" instead of "Were you stressed?"'], ['go with the flow', 'let passing thoughts drift away instead of interrupting with your own story', 'When a clever comeback pops up mid-listen, let it go and stay present.']],
    [
      ['Why does Celeste criticize classic "active listening" tricks like staring intently and nodding?', ['Because if you are truly paying attention, you do not need to fake looking attentive', 'Because eye contact is rude', 'Because nodding hurts your neck', 'Because silence is bad'], 0, 'Performing "looking attentive" actually steals attention away from actually listening.', 175],
      ['What mistake happens when a friend shares a hardship and you immediately tell a bigger story of your own?', ['You turn their moment into a competition—often called equating experiences', 'You make them laugh instantly', 'You solve their problem', 'You show great journalism'], 0, 'All experiences are individual; keep the spotlight on their story first.', 442],
      ['How do journalists get guests to share rich, interesting answers?', ['By asking Yes/No questions only', 'By starting with Who, What, Where, When, Why, or How—like "How did that feel?"', 'By interrupting every sentence', 'By listing facts first'], 1, 'Open-ended questions give the other person room to describe genuine thoughts and emotions.', 356],
      ['Why does she advise saying "I don’t know" comfortably when appropriate?', ['Because honesty builds credibility far faster than bluffing', 'Because nobody knows anything', 'To end every chat early', 'To avoid reading news'], 0, 'Erring on the side of candor makes listeners trust everything else you say.', 488],
    ],
  ],
  [
    'list-atl-i10', 'An Antidote to Dissatisfaction — Reflective Vocabulary', 'Kurzgesagt — Philosophy & Science', 'B1–B2', 'Mindfulness & Clarity', 'International', '10 min', 'WPPPFqsECz0',
    'Track a lucid, beautifully paced philosophical narration on hedonic adaptation and gratitude—excellent practice for abstract nouns and clear British-international pronunciation.',
    'Listen for how the narrator pairs calm visual metaphors ("the hedonic treadmill") with crisp scientific evidence.',
    [['hedonic adaptation', 'our tendency to return quickly to a baseline mood after good or bad events', 'Hedonic adaptation explains why a shiny new gadget feels ordinary after two weeks.'], ['take for granted', 'stop noticing the value of everyday blessings because they feel familiar', 'It is easy to take clean water and reliable friendships for granted.'], ['prosocial habit', 'a small action that strengthens kindness and trust between people', 'Expressing gratitude is a simple prosocial habit with lasting ripple effects.']],
    [
      ['What everyday pattern does "hedonic adaptation" explain?', ['Why new purchases or achievements give a brief boost before feeling completely normal again', 'Why people dislike vacations', 'Why clocks run slow', 'Why languages change'], 0, 'Our brains adapt rapidly to improvements, resetting our sense of "normal" upward.', 135],
      ['How did evolution wire humans to stay slightly dissatisfied by default?', ['Constant mild restlessness pushed ancestors to keep solving problems and improving safety', 'Evolution hates comfort', 'Dissatisfaction improves eyesight', 'Ancestors loved shopping'], 0, 'Restlessness drove survival innovation, even though it can steal modern contentment if unchecked.', 215],
      ['What simple weekly practice measurably shifts brain pathways toward contentment?', ['Buying something new every Friday', 'Pausing briefly once or twice a week to reflect specifically on people or small moments you appreciate', 'Avoiding all goals', 'Reading complaints online'], 1, 'Brief, genuine specificity beats mechanical daily checklists.', 410],
      ['Why does gratitude work best when directed toward specific people or small details?', ['Concrete details engage genuine emotion instead of vague clichés', 'Vague lists take too long', 'Only people count', 'Science bans big goals'], 0, 'Reflecting on a specific kind gesture activates authentic warmth and perspective.', 495],
    ],
  ],
  [
    'list-atl-i11', 'Training Your Brain to Focus — Attention Economy Analysis', 'TEDx — Chris Bailey', 'B1–B2', 'Deep Work & Focus', 'American (US)', '15 min', 'Hu4Yvq-g7_Y',
    'Follow productivity researcher Chris Bailey’s witty personal experiments on digital overstimulation, deliberate boredom, and "scatterfocus" for creative problem solving.',
    'Notice how Bailey balances crisp data ("average 40 seconds on a screen before switching") with humorous real-world experiments like staring at a clock for an hour.',
    [['overstimulated brain', 'a mind constantly craving fast novelty pings from notifications', 'An overstimulated brain struggles to sit calmly with a single long article.'], ['scatterfocus', 'intentionally letting your mind wander during quiet walks to spark creative connections', 'Many breakthrough ideas arrive during unhurried scatterfocus walks.'], ['attentional space', 'the limited mental bandwidth available at any single moment', 'Keeping two messaging tabs open silently drains your attentional space.']],
    [
      ['What surprising thing happens when you deliberately embrace boredom for a few quiet minutes?', ['Your mind slows down, resets its stimulation baseline, and starts generating fresh ideas and plans', 'You forget how to read', 'Your productivity drops to zero', 'You lose all creativity'], 0, 'Lowering constant novelty input restores your mind’s appetite for deep, meaningful work.', 325],
      ['Why do quick checks of notifications disrupt deep work far longer than the five seconds they take?', ['Because attention residue lingers on the interruption long after you return to your main task', 'Because phones break keyboards', 'Because emails are always emergencies', 'Because monitors turn off'], 0, 'Every context switch leaves mental friction that takes minutes to fully clear.', 198],
      ['What is "scatterfocus" good for compared with laser-sharp "hyperfocus"?', ['Connecting distant ideas, resting your mind, and planning ahead', 'Typing data tables quickly', 'Checking inbox alerts', 'Multitasking during meetings'], 0, 'Hyperfocus executes complex work; deliberate calm mind-wandering connects dots creatively.', 620],
      ['What practical habit helps reset an overstimulated workday immediately?', ['Opening six news tabs during lunch', 'Taking a phone-free walk or leaving notifications silenced during one 45-minute block', 'Drinking four coffees', 'Watching two videos at once'], 1, 'Creating even one distraction-free block daily rebuilds attention stamina fast.', 785],
    ],
  ],
  [
    'list-atl-i12', 'Exercise & the Brain — Biology Meets Daily Routine', 'TED — Wendy Suzuki', 'B1–B2', 'Health & Cognition', 'American (US)', '13 min', 'BHY0FxzoKZE',
    'Listen closely to neuroscientist Wendy Suzuki explain how a single workout immediately boosts neurotransmitters and how regular aerobic movement builds long-term brain resilience.',
    'Notice her clear signposting between *immediate effects* (today’s mood and focus) and *long-term structural effects* (protecting the hippocampus and prefrontal cortex).',
    [['neurotransmitter bubble bath', 'playful metaphor for the surge of dopamine, serotonin, and noradrenaline after exercise', 'A brisk thirty-minute walk gives your brain a mood-lifting neurotransmitter bubble bath.'], ['prefrontal cortex', 'brain region governing decision-making, focus, and personality', 'Aerobic exercise strengthens the prefrontal cortex just like lifting weights strengthens muscle.'], ['minimum effective dose', 'the smallest realistic routine that delivers clear measurable benefits', 'Three to four 30-minute brisk sessions a week hits a great minimum effective dose.']],
    [
      ['What immediate cognitive boost lasts for roughly two hours after a single workout?', ['Sharper focus, lifted mood, and faster reaction time', 'Instant fluency in three languages', 'Permanent immunity to fatigue', 'Complete memory reset'], 0, 'Even one brisk session elevates dopamine, serotonin, and attentional clarity right away.', 312],
      ['Which two crucial brain structures physically grow stronger with regular aerobic movement?', ['The hippocampus (memory) and the prefrontal cortex (focus and judgment)', 'Only the ears', 'Only visual reflexes', 'The vocal cords'], 0, 'Those exact two structures are also the most vulnerable to age-related decline—making exercise protective.', 465],
      ['Why does Wendy call exercise a "401(k) retirement fund for your brain"?', ['Because building a bigger, stronger hippocampus today cushions you against cognitive decline decades later', 'Because gyms charge annual interest', 'Because running earns cash', 'Because brains store coins'], 0, 'The vivid finance analogy makes long-term neuroprotection immediately intuitive.', 545],
      ['How intense does movement need to be to unlock these brain benefits?', ['Olympic-level marathon training only', 'Three to four 30-minute sessions a week that gently elevate your heart rate—even brisk walking counts', 'Only lifting heavy barbells daily', 'Five hours every morning'], 1, 'Accessible, heart-rate-lifting routines deliver massive cognitive returns.', 660],
    ],
  ],
  [
    'list-atl-i13', 'The Puzzle of Motivation — Economic & Workplace Nuance', 'TED — Dan Pink', 'B1–B2', 'Work & Incentives', 'American (US)', '18 min', 'rrkrvAUbU9Y',
    'Follow Dan Pink’s crisp business-storytelling cadence as he contrasts mechanical "if-then" bonuses with the three real drivers of creative modern work: Autonomy, Mastery, and Purpose.',
    'Listen for his lawyerly persuasive style—he presents an experiment ("the Candle Problem"), lets the counterintuitive result sink in, and then connects it to modern companies.',
    [['functional fixedness', 'mental blind spot seeing an object only in its usual narrow role', 'Stepping back helps teams break past functional fixedness.'], ['intrinsic motivation', 'drive coming from genuine interest, pride in craft, and meaningful impact', 'Complex creative work flourishes under intrinsic motivation.'], ['autonomy, mastery, purpose', 'freedom over how you work, joy in getting better, and contributing to something larger', 'Modern teams perform best when given autonomy, mastery, and purpose.']],
    [
      ['When do traditional "if-then" cash bonuses actually work well according to the research?', ['For straightforward, rule-based mechanical tasks with a clear narrow path', 'For open-ended creative breakthroughs', 'For every single job identically', 'Never in history'], 0, 'Narrow rewards sharpen focus for simple algorithmic tasks, yet narrow tunnel vision hurts creative insight.', 390],
      ['What happened in the Candle Problem when participants were offered cash for solving it fastest?', ['They solved it twice as fast', 'They actually took longer on average because reward pressure narrowed creative thinking', 'Everyone quit immediately', 'They forgot how matches work'], 1, 'External pressure restricts peripheral creative leaps needed to repurpose the thumbtack box.', 265],
      ['What happened at Atlassian during their famous 24-hour "FedEx Days" of pure autonomy?', ['Nobody worked at all', 'Engineers shipped dozens of creative fixes and product innovations voluntarily in a single day', 'Servers shut down', 'Everyone went on vacation'], 1, 'Trusted autonomy unlocked creativity that rigid top-down mandates never sparked.', 785],
      ['Which three pillars form Dan Pink’s modern operating system for knowledge work?', ['Speed, fear, and overtime', 'Autonomy, Mastery, and Purpose', 'Bonuses, surveillance, and quotas', 'Meetings, slides, and memos'], 1, 'Self-direction, continuous craft improvement, and meaningful contribution drive enduring excellence.', 960],
    ],
  ],
  [
    'list-atl-i14', 'Think Fast, Talk Smart — Spontaneous Speaking Frameworks', 'Stanford GSB — Matt Abrahams', 'B1–B2', 'Public Speaking', 'American (US)', '18 min', 'HAnw168huqA',
    'Train both your listening and speaking reflexes with Stanford lecturer Matt Abrahams’s tactical frameworks for staying calm and structured whenever you are put on the spot.',
    'Write down his two golden spontaneous structures—"What / So What / Now What" and "Problem / Solution / Benefit"—they work brilliantly in meetings and interviews.',
    [['dare to be dull', 'release pressure to sound brilliant so you can speak clearly and naturally', 'Daring to be dull immediately lowers speaking anxiety.'], ['What / So What / Now What', 'three-step structure: state the fact, explain why it matters, propose the next step', 'Use What / So What / Now What whenever asked for an unexpected status update.'], ['reframe as a conversation', 'treat speaking as helpful dialogue rather than a high-stakes exam', 'Reframing a presentation as a conversation softens nervous stiffness.']],
    [
      ['What surprising paradox does "Dare to be dull" unlock for anxious speakers?', ['Trying too hard to sound brilliant freezes your brain; aiming simply to be clear makes you sound far more confident', 'Boring talks win awards', 'Never prepare examples', 'Speak in a flat whisper'], 0, 'Dropping perfectionism frees working memory so natural fluency flows.', 345],
      ['How does the "What / So What / Now What" structure rescue an unplanned Q&A answer?', ['It gives your brain an instant three-beat roadmap: core point, significance, and concrete next action', 'It stalls for five minutes', 'It changes the topic completely', 'It avoids answering'], 0, 'Pre-built structures eliminate mid-sentence wandering under pressure.', 785],
      ['Why does Abrahams compare nervous speaking to improv theater’s "Yes, and..." mindset?', ['Because judging yourself mid-sentence blocks flow, whereas accepting the moment keeps momentum alive', 'Because every meeting needs comedy sketches', 'Because facts do not matter', 'Because scripts are banned'], 0, 'Silencing the inner critic lets you listen closely and respond smoothly.', 490],
      ['What simple physical cue helps calm a racing heartbeat right before speaking?', ['Holding your breath as long as possible', 'Taking slow deep belly breaths with an extended exhale', 'Drinking three espressos', 'Staring at the floor'], 1, 'Longer exhales activate the calming parasympathetic reflex within seconds.', 215],
    ],
  ],
  [
    'list-atl-i15', 'The Longest Study on Happiness — Longitudinal Listening', 'TED — Robert Waldinger', 'B1–B2', 'Life & Relationships', 'American (US)', '13 min', '8KkKuTCFvzI',
    'Follow psychiatrist Robert Waldinger’s warm, unhurried presentation of Harvard’s 75-year adult development study, catching nuanced relationship and health vocabulary.',
    'Notice his classic academic storytelling rhythm: setup of a rare 75-year dataset, dismissal of myths (fame/wealth), and three crisp numbered lessons.',
    [['longitudinal study', 'research following the exact same people across decades', 'Harvard’s longitudinal study tracked over seven hundred men from adolescence into their nineties.'], ['quality over quantity', 'deep warmth and trust matter far more than sheer number of acquaintances', 'In friendships, quality matters vastly more than quantity.'], ['lean into relationships', 'invest active time and presence into people you care about', 'Small weekly rituals help busy adults lean into relationships.']],
    [
      ['What single clearest message emerged from seventy-five years of tracking health and happiness?', ['High net worth predicts longevity best', 'Warm, reliable relationships keep us happier and physically healthier longer than wealth or fame', 'Working eighty hours a week builds bliss', 'Living in warm climates guarantees joy'], 1, 'Strong social connection outperformed cholesterol levels at age 50 as a predictor of healthy aging at 80.', 312],
      ['What did the study reveal about chronic loneliness compared with living in high-conflict relationships?', ['Both quietly wear down physical health and memory—meaning warmth and trust matter more than merely being married', 'Only living alone carries risk', 'Conflict strengthens sleep', 'Neither affects memory'], 0, 'Feeling safely supported and understood is what protects both heart and brain.', 445],
      ['How did secure relationships in people’s eighties affect their cognitive memory?', ['People who knew they could truly count on someone kept sharper memories longer', 'Memory declined faster', 'There was no connection', 'Only chess players kept memory'], 0, 'Emotional security lowers chronic stress and preserves cognitive sharpness.', 540],
      ['What humble everyday actions does Waldinger suggest for strengthening relationships right now?', ['Wait until retirement to reconnect', 'Swap screen time for shared walks, revive a stale routine, or call a friend you have drifted from', 'Buy expensive gifts once a decade', 'Move to another country'], 1, 'Small, consistent gestures of presence compound across a lifetime.', 665],
    ],
  ],
  [
    'list-atl-i16', 'The Power of Vulnerability — Storytelling & Emotional Nuance', 'TEDx — Brené Brown', 'B1–B2', 'Human Connection', 'American (US)', '20 min', 'iCvmsMzlF7o',
    'Listen closely to researcher Brené Brown’s candid, humorous Southern-American voice as she distinguishes vulnerability from weakness and explains what separates wholehearted living from numbing.',
    'Pay attention to her conversational rhythm, warm laughter, and how she defines abstract concepts ("shame", "courage", "wholeheartedness") through vivid everyday scenes.',
    [['wholehearted', 'living openly with courage, compassion, and genuine belonging', 'Wholehearted people believe they are worthy of connection even while imperfect.'], ['selective numbing', 'trying to dull painful feelings—which accidentally dulls joy too', 'You cannot selectively numb fear without numbing gratitude and joy as well.'], ['let yourself be seen', 'show up authentically instead of hiding behind perfectionism', 'Real connection starts when you let yourself be deeply seen.']],
    [
      ['How does Brené Brown trace the original root meaning of the word "courage"?', ['Never feeling scared', 'From the Latin *cor* (heart)—telling the story of who you are with your whole heart', 'Winning every debate', 'Hiding every flaw'], 1, 'Ordinary courage is honest authenticity rather than superhero fearlessness.', 615],
      ['What surprise did she uncover about "numbing" uncomfortable emotions like anxiety or disappointment?', ['It works cleanly like a surgical switch', 'Because emotions cannot be selectively numbed, dulling fear also dulls joy, gratitude, and wonder', 'It boosts creativity', 'It only happens in childhood'], 1, 'Emotional numbing turns down the entire volume dial, muting joy alongside stress.', 840],
      ['What separated the "wholehearted" people in her thousands of interviews from everyone else?', ['They had zero setbacks', 'One simple belief: feeling worthy of love and belonging while embracing imperfection', 'They never took risks', 'They earned the highest salaries'], 1, 'Worthy self-compassion freed them to stay open, curious, and resilient.', 480],
      ['Why is vulnerability essential rather than optional for innovation and learning a language?', ['Because trying anything genuinely new requires risking awkwardness before mastery arrives', 'Because mistakes never happen', 'Because fluency requires zero effort', 'Because perfection comes first'], 0, 'Speaking a new language aloud is a daily act of healthy vulnerability.', 1020],
    ],
  ],
  [
    'list-atl-i17', 'Sleep Is Your Superpower — Public Health Persuasion', 'TED — Matt Walker', 'B1–B2', 'Science & Health', 'British (UK)', '19 min', '5MuIMqhT8DM',
    'Study neuroscientist Matt Walker’s crisp British delivery as he marshals memorable statistics—like the Daylight Saving Time experiment—to make sleep science urgent and practical.',
    'Listen for how Walker turns dry lab statistics into vivid everyday analogies ("the brain’s save button", "a global experiment on 1.6 billion people").',
    [['save button', 'metaphor for how sleep locks newly learned facts into memory', 'Sleep after learning hits the save button so memories do not vanish.'], ['daylight saving experiment', 'annual one-hour clock shift showing dramatic measurable effects of tiny sleep loss', 'Losing just one hour of sleep in spring produces a measurable jump in next-day stress.'], ['regularity is king', 'going to bed and waking up at consistent times every day', 'When improving sleep quality, regularity is king—even on weekends.']],
    [
      ['What metaphor does Walker use for sleep *before* studying vs. sleep *after* studying?', ['Before learning prepares the dry sponge to absorb facts; after learning hits the "save" button', 'Both do the exact same erase function', 'Only afternoon naps count', 'Sleep only rests muscles'], 0, 'Pre-learning sleep clears space to encode; post-learning sleep consolidates permanently.', 220],
      ['What striking natural experiment involving 1.6 billion people illustrates the power of a single lost hour of sleep?', ['Spring Daylight Saving Time—when losing one hour correlates with a sharp next-day spike in cardiovascular incidents', 'Summer vacation', 'New Year’s Eve fireworks', 'Winter snowstorms'], 0, 'Even a single hour of sleep loss produces measurable physiological ripples across populations.', 585],
      ['What two simple, non-medication tips does Walker emphasize most for deeper sleep?', ['Warm rooms and late coffee', 'Strict sleep regularity (same wake/sleep window) and keeping your bedroom cool', 'Checking news in bed', 'Sleeping twelve hours only on Sundays'], 1, 'Consistent circadian timing and a slightly cool room (~18°C) dramatically improve deep sleep.', 945],
      ['Why does Walker urge society to stop treating exhaustion as a badge of honor?', ['Because chronic short sleep quietly erodes learning, immunity, and judgment rather than proving dedication', 'Because work is unimportant', 'Because alarms are noisy', 'Because beds are expensive'], 0, 'Restored brains make sharper decisions in fewer hours than exhausted ones.', 1060],
    ],
  ],
  [
    'list-atl-i18', 'The Skill of Self-Confidence — Coaching Tone & Verbs', 'TEDx — Dr. Ivan Joseph', 'B1–B2', 'Confidence & Mindset', 'International', '13 min', 'w-HYZv6HzAs',
    'Follow university athletics director Ivan Joseph’s energetic coaching rhythm as he argues that self-confidence is not an inborn gift—it is a trainable daily skill built through repetition and self-talk.',
    'Notice his warm, rhythmic pacing and repetition of key verbs ("persist", "affirm", "interpret")—classic motivational coaching English.',
    [['self-talk', 'the quiet inner commentary you repeat to yourself under pressure', 'Catching harsh self-talk and replacing it with steady coaching transforms performance.'], ['confidence letter', 'a short personal reminder of moments you overcame real difficulty', 'Re-reading a confidence letter before big interviews grounds your nerves.'], ['catch people doing things right', 'actively praising effort and specific wins rather than pointing out only errors', 'Great managers catch people doing things right every single week.']],
    [
      ['What core belief about self-confidence anchors Dr. Joseph’s entire talk?', ['You are either born confident or you are not', 'Self-confidence is a trainable skill developed through deliberate repetition and persistence', 'Only extroverts feel confident', 'Confidence comes strictly from trophies'], 1, 'Treating confidence as a learnable skill puts it within everyone’s daily reach.', 145],
      ['Why does he say "no one will believe in you unless you do first" while stressing repetition?', ['Because repeating a hard skill ten thousand times turns shaky doubt into earned trust in yourself', 'Because bragging replaces practice', 'Because coaches never help', 'Because failure never occurs'], 0, 'Real confidence is earned evidence from showing up and practicing through misses.', 290],
      ['How does he recommend curating your inner self-talk during stressful moments?', ['Ignore your thoughts completely', 'Deliberately choose constructive, calm affirmations and stay away from chronic cynics', 'Criticize yourself louder to toughen up', 'Avoid difficult arenas'], 1, 'What you repeatedly tell yourself shapes how steadily you perform under pressure.', 495],
      ['What lesson does his story about praising his young son’s sports effort teach leaders and teachers?', ['Point out every flaw immediately', 'Notice and name specific effort and small wins—people rise toward genuine encouragement', 'Never give feedback', 'Focus strictly on scores'], 1, 'Specific positive recognition fuels persistence far better than constant nitpicking.', 680],
    ],
  ],
  [
    'list-atl-i19', 'My Stroke of Insight — Vivid Narrative & Sensory Verbs', 'TED — Dr. Jill Bolte Taylor', 'B1–B2', 'Memoir & Brain Science', 'American (US)', '18 min', 'UyyjU8fzEYU',
    'Experience one of TED’s most gripping narrative performances—studying how neuroanatomist Jill Bolte Taylor blends precise medical language with sensory storytelling to recount her recovery.',
    'Notice how she contrasts the *left hemisphere* (linear language, detail, categories) with the *right hemisphere* (present-moment sensation, big picture) using crisp vocal tone shifts.',
    [['linear processor', 'analytical system organizing language, time, and step-by-step logic', 'Our left hemisphere acts as a rapid linear processor for grammar and schedules.'], ['present moment', 'immediate sensory awareness free from past regret or future worry', 'Quiet breathing anchors awareness cleanly in the present moment.'], ['choose our mental circuit', 'consciously step away from spiraling stress toward calm clarity', 'Pausing for ninety seconds lets us choose a calmer mental circuit.']],
    [
      ['How does Dr. Taylor contrast the everyday styles of the brain’s two hemispheres?', ['Right hemisphere experiences rich present-moment sensory unity; left hemisphere organizes linear time, language, and details', 'Both hemispheres do nothing during speech', 'Left hemisphere handles only music', 'Right hemisphere controls typing only'], 0, 'Her vivid contrast makes complex neuroanatomy unforgettable.', 215],
      ['Why was recognizing her own stroke symptoms so extraordinary as a neuroanatomist?', ['She observed her own language and motor circuits shutting down in real time while trying to dial for help', 'She read about it in a newspaper', 'It happened during a movie', 'She slept through all of it'], 0, 'Her first-person scientific narration blends clinical precision with raw human vulnerability.', 540],
      ['How long did her full cognitive and physical recovery take, highlighting the power of patience?', ['Two days', 'Eight full years of dedicated, patient rebuilding alongside her mother', 'Two weeks', 'Six months'], 1, 'Her eight-year journey is a profound testament to neuroplasticity and patient daily effort.', 890],
      ['What empowering everyday choice does she invite listeners to practice?', ['Suppress all analytical thinking forever', 'Notice when inner chatter turns harsh, and consciously step into calm, compassionate presence', 'Avoid learning new facts', 'Stop planning schedules'], 1, 'We can appreciate analytical clarity while choosing calm awareness over runaway stress.', 1015],
    ],
  ],
];

export const ATLAS_INTERMEDIATE_LISTENING: ListeningVideoLesson[] = buildIntermediateListening(RAW_INTERMEDIATE_LISTENING);
