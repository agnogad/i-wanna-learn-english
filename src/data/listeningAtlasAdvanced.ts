import type { ListeningVideoLesson } from '../types';

type RawQ = [string, [string, string, string, string], number, string, number];
type RawVideo = [
  string, string, string, string, string,
  'American (US)' | 'British (UK)' | 'International',
  string, string, string, string,
  [string, string, string][],
  RawQ[],
];

function buildAdvancedListening(rows: RawVideo[]): ListeningVideoLesson[] {
  return rows.map(
    ([id, title, channel, cefr, topic, accent, durationLabel, youtubeId, summary, listeningTip, keyVocab, qs]) => ({
      id,
      title,
      channel,
      level: 'advanced',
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

const RAW_ADVANCED_LISTENING: RawVideo[] = [
  [
    'list-atl-a1', 'Vocal Presence & Rhetoric — Prosody Masterclass', 'TED — Julian Treasure', 'C1', 'Rhetoric & Voice', 'British (UK)', '10 min', 'eIho2S0ZahI',
    'Analyze Julian Treasure’s vocal mechanics in fine detail—studying how register, timbre, prosody, pace, and deliberate silence transform ordinary English prose into commanding authority.',
    'Listen not just to *what* he says, but *how* his pitch drops into his chest register right when illustrating vocal authority.',
    [['prosody', 'the sing-song melody and stress variation that carries subtle meaning in speech', 'Flat prosody drains even brilliant ideas of emotional weight.'], ['register', 'speaking from nasal/throat resonance versus grounded chest resonance', 'Dropping gently into chest register lends calm gravity to key conclusions.'], ['dogmatism', 'confusing personal opinions with unquestionable universal facts', 'Avoiding dogmatism makes persuasive arguments far harder to dismiss.']],
    [
      ['Which "deadly sin" of speaking happens when someone presents personal opinion as absolute fact?', ['Exaggeration', 'Dogmatism', 'Gossip', 'Negativity'], 1, 'Dogmatism shuts down dialogue by treating debatable viewpoints as settled dogma.', 142],
      ['What does Treasure mean by "prosody", and why does lacking it tire listeners?', ['The melodic rise and fall of natural speech; monotone delivery forces listeners to strain for emphasis', 'Speaking as loudly as possible', 'Using only short words', 'Eliminating pauses completely'], 0, 'Rich prosody signals contrast, warmth, and hierarchy effortlessly to the ear.', 385],
      ['How does his HAIL acronym reframe persuasive speaking away from manipulation?', ['Honesty, Authenticity, Integrity, Love (wishing listeners genuinely well)', 'Hype, Authority, Impact, Loudness', 'Humor, Action, Irony, Logic', 'Habit, Aim, Idea, Listen'], 0, 'Grounded ethics—being clear, real, reliable, and well-intentioned—anchor lasting influence.', 248],
      ['Why is a crisp two-second silence often more powerful than saying "um" or rushing ahead?', ['Silence creates contrast, signals composure, and gives listeners a beat to absorb your last clause', 'Silence hides unpreparedness', 'Silence shortens Q&A', 'Silence lowers volume permanently'], 0, 'Purposeful pauses turn good remarks into memorable ones.', 448],
    ],
  ],
  [
    'list-atl-a2', 'Procrastination Psychology — Satire & Metaphor Analysis', 'TED — Tim Urban', 'C1', 'Behavioral Insight', 'American (US)', '14 min', 'arj7oStGLkU',
    'Dissect Tim Urban’s comedic rhetoric—examining how playful extended metaphors ("Instant Gratification Monkey", "Panic Monster") disarm listeners before landing a sobering existential insight.',
    'Notice the masterclass tonal pivot around minute eleven: the audience goes from roaring laughter to pin-drop silence within twenty seconds.',
    [['extended metaphor', 'a playful comparison developed consistently across an entire speech', 'His Rational Decision-Maker vs. Monkey extended metaphor clarifies executive dysfunction effortlessly.'], ['dark playground', 'leisure time stolen when you know you ought to be working, filled with guilt rather than joy', 'Procrastination traps people in the Dark Playground where even fun feels uneasy.'], ['non-deadline procrastination', 'quietly postponing life goals that carry no external due date', 'The most dangerous procrastination happens on meaningful dreams with no hard deadline.']],
    [
      ['What makes the "Dark Playground" so psychologically exhausting compared with earned leisure?', ['Leisure activities happen while guilt and dread lurk underneath, robbing them of genuine rest', 'It happens outdoors at night', 'It involves hard physical labor', 'It lasts only five minutes'], 0, 'Stolen leisure neither completes the task nor truly refreshes the mind.', 435],
      ['Why does the "Panic Monster" fail to save people from long-term life procrastination?', ['Because careers, relationships, health, and creative books rarely come with an external deadline to wake the monster', 'Because Panic Monsters dislike mornings', 'Because deadlines are illegal', 'Because calendars are broken'], 0, 'Without an external due date, years can slip by quietly unless we build our own milestones.', 685],
      ['How does Urban’s abrupt tonal shift near the end elevate the entire talk?', ['By moving from hilarious college-essay comedy straight to the sobering Life Calendar in weeks, creating emotional whiplash that sticks', 'By adding more cartoons', 'By ending abruptly mid-joke', 'By quoting tax law'], 0, 'Comic relief earns deep audience trust, making the serious closing land twice as powerfully.', 745],
      ['What linguistic device gives his narration such infectious momentum?', ['Dry passive academic prose', 'Personifying inner mental impulses as lively characters in conflict', 'Reading footnotes aloud', 'Speaking in monotone'], 1, 'Personification turns abstract behavioral psychology into vivid drama.', 260],
    ],
  ],
  [
    'list-atl-a3', 'Linguistic Relativity — Precision Discourse & Nuance', 'TED — Lera Boroditsky', 'C1', 'Linguistics & Cognition', 'American (US)', '14 min', 'RKK7wGAYP6k',
    'Examine cognitive scientist Lera Boroditsky’s nuanced argument on how grammatical structure—spatial frames, grammatical gender, and agency verbs—subtly steers attention and memory.',
    'Listen for careful scientific hedging ("shapes", "steers attention", "leads speakers to remember")—she avoids crude determinism while presenting striking experimental evidence.',
    [['cardinal directions', 'compass coordinates (north, south, east, west) rather than relative left/right', 'Kuuk Thaayorre speakers stay oriented via cardinal directions at every moment.'], ['grammatical agency', 'whether a sentence frames an event as intentional ("he broke the vase") vs. accidental ("the vase broke")', 'Subtle shifts in grammatical agency influence eyewitness blame and memory.'], ['linguistic diversity', 'the rich variety of human languages encoding distinct ways of seeing reality', 'Losing a language erases an irreplaceable window into human cognition.']],
    [
      ['How does speaking an Aboriginal language using cardinal directions reshape everyday cognition?', ['Speakers maintain effortless compass orientation and even arrange time sequences from east to west', 'Speakers never use maps', 'Speakers walk faster', 'Speakers avoid clocks'], 0, 'Constant spatial tracking trains extraordinary geographical awareness and reshapes mental timelines.', 225],
      ['What did lab experiments comparing English "he broke the vase" vs. Spanish "se rompió" reveal about eyewitness memory?', ['English speakers remembered *who* caused accidents better, while Spanish speakers recalled *intention* and context better', 'Both groups remembered identically', 'Neither group saw the vase', 'English speakers forgot colors'], 0, 'Habitual verb framing quietly directs what details eyewitnesses encode and prioritize.', 585],
      ['Why does Boroditsky carefully argue that language *shapes* rather than rigidly *imprisons* thought?', ['Because humans can still learn new concepts across languages—yet grammar sets our default spotlight of attention', 'Because language has zero influence', 'Because translation is impossible', 'Because grammar never changes'], 0, 'Nuanced C1 reasoning distinguishes subtle cognitive steering from rigid determinism.', 710],
      ['What cultural urgency closes her lecture?', ['Every week humanity loses irreplaceable linguistic diversity, shrinking our understanding of what the human mind can do', 'Everyone should learn only one tongue', 'Dictionaries are too long', 'Grammar should be abolished'], 0, 'Preserving diverse languages preserves diverse cognitive blueprints of human thought.', 795],
    ],
  ],
  [
    'list-atl-a4', 'Golden Circle Rhetoric — Anaphora & Contrast Analysis', 'TED — Simon Sinek', 'C1', 'Leadership & Persuasion', 'American (US)', '18 min', 'qp0HIF3SfI4',
    'Deconstruct Simon Sinek’s signature rhetorical architecture—tracing his use of repetition, parallel contrasts ("People don’t buy what you do; they buy why you do it"), and historical proof points.',
    'Listen closely to his cadence on the phrase "inspired leaders think, act, and communicate from the inside out"—classic three-part rhythmic parallelism.',
    [['inside-out communication', 'opening with core purpose and belief before explaining process and features', 'Inside-out communication aligns teams around shared conviction rather than features alone.'], ['law of diffusion of innovation', 'curve describing how early adopters embrace bold ideas before the cautious majority follows', 'Crossing from early adopters to the early majority requires speaking to shared values.'], ['gut decision', 'an intuitive judgment rooted in emotional trust rather than spreadsheets alone', 'Limbic brain trust drives gut decisions that facts later rationalize.']],
    [
      ['What structural flaw does Sinek diagnose in how most organizations pitch their products?', ['They lead strictly with features ("What") from the outside in, never articulating a unifying belief ("Why")', 'They have too many logos', 'They speak too quietly', 'They never mention prices'], 0, 'Leading with features invites price comparison; leading with purpose builds loyalty.', 195],
      ['How does his Wright Brothers vs. Samuel Langley contrast sharpen his thesis?', ['Langley had massive funding, prestige, and press, yet the Wright brothers’ belief-driven team succeeded first with scarce resources', 'Langley never built planes', 'Funding always guarantees victory', 'Press coverage built the engine'], 0, 'Contrasting two real contemporaries makes an abstract thesis vividly undeniable.', 485],
      ['Why does he cite the limbic brain vs. the neocortex?', ['To argue that trust and loyalty arise in emotional centers that lack language, while rational features live in the neocortex', 'To teach surgical anatomy', 'To claim facts never matter', 'To dismiss reading'], 0, 'Explaining *why* "gut feelings" happen gives practical rhetoric a memorable anchor.', 360],
      ['What subtle phrase turns Martin Luther King Jr.’s speech into Sinek’s final rhetorical climax?', ['"He gave the ‘I Have a Dream’ speech—not the ‘I Have a Plan’ speech."', '"He used forty slides."', '"He wrote a memo."', '"He started with logistics."'], 0, 'The sharp antithesis ("Dream" vs. "Plan") distills an 18-minute lecture into one unforgettable line.', 965],
    ],
  ],
  [
    'list-atl-a5', 'Original Thinkers — Counterintuitive Framing & Wit', 'TED — Adam Grant', 'C1', 'Innovation & Strategy', 'American (US)', '15 min', 'fxbCHn6gE3U',
    'Study organizational psychologist Adam Grant’s dry wit and disciplined counterintuitive argument structure—challenging romantic myths about fearless early-bird geniuses.',
    'Notice how Grant introduces each myth ("first-mover advantage", "zero self-doubt"), knocks it down cleanly with data, and replaces it with a sharper nuance.',
    [['moderate procrastination', 'pausing intentionally after starting a problem so subconscious creative ideas incubate', 'Moderate procrastination gave test groups space to generate far more original ideas.'], ['first-mover disadvantage', 'the trap of launching first while making all the costly early mistakes', 'Improvers who learn from pioneers often outperform first movers.'], ['vuja de', 'looking at a familiar everyday problem with fresh eyes as if for the very first time', 'Originality thrives on vuja de—questioning defaults everyone else accepts.']],
    [
      ['What distinction does Grant draw between chronic procrastination and "moderate procrastination"?', ['Starting a task early and letting it simmer briefly sparks divergent creativity, whereas rushing at the last minute kills originality', 'Both produce identical work', 'Never starting is best', 'Moderate procrastination means missing deadlines'], 0, 'Incubation requires putting the problem in your mind first, then stepping away briefly.', 290],
      ['Why did "idea doubt" outperform "self-doubt" among original creators?', ['Self-doubt paralyzes ("I’m terrible"), whereas idea doubt motivates revision ("This draft isn’t there yet—let me improve it")', 'Self-doubt makes people arrogant', 'Idea doubt stops editing', 'Neither affects quality'], 0, 'Directing skepticism at the *draft* rather than your *worth* fuels relentless craft.', 585],
      ['What did his study of browser choice (Chrome/Firefox vs. defaults) unexpectedly correlate with?', ['Taking ten seconds to question a default option signaled higher job initiative and lower turnover', 'Browser speed doubled salaries', 'Default users never typed', 'Engineers only use one browser'], 0, 'Questioning minor defaults reflects a broader mindset of active agency.', 740],
      ['What surprising trait did Mozart, Beethoven, and Edison share despite their legendary reputations?', ['Every single project they touched was flawless', 'They produced massive volume—including plenty of flops—because great breakthroughs require lots of bad ideas first', 'They worked only two hours a month', 'They feared criticism completely'], 1, 'Volume creates variance; perfectionistic restraint chokes off original hits.', 655],
    ],
  ],
  [
    'list-atl-a6', 'Nonverbal Presence — Framing Evidence & Vulnerability', 'TED — Amy Cuddy', 'C1', 'Presence & Communication', 'American (US)', '21 min', 'Ks-_Mh1QhMc',
    'Study Amy Cuddy’s masterclass in weaving social-psychology framing together with deeply personal storytelling to hold an audience’s focus for over twenty minutes.',
    'Pay attention to her distinction between "fake it till you make it" (feeling like an imposter) and "fake it till you *become* it" (gradually internalizing calm presence).',
    [['expansive posture', 'open, relaxed physical stance signaling ease rather than shrinking inward', 'An expansive, unhurried posture before a talk steadies breathing and voice.'], ['tiny tweaks, big changes', 'subtle behavioral shifts that ripple out into sharper confidence over time', 'Sometimes tiny tweaks before stepping on stage lead to big changes in composure.'], ['fake it till you become it', 'practicing confident behavior until genuine comfort grows naturally from within', 'Practicing steady pacing lets you move from nervous rehearsal to genuinely becoming fluent.']],
    [
      ['What universal nonverbal pattern across species signals ease versus guardedness?', ['Opening up and taking calm space signals ease; hunching tightly inward signals guardedness or stress', 'Fast blinking signals leadership', 'Looking strictly at shoes signals calm', 'Crossing arms signals warmth'], 0, 'Posture communicates silently to others—and subtly feeds back into our own composure.', 295],
      ['How does Cuddy reframe "fake it till you make it" for people plagued by imposter feelings?', ['Into "fake it till you become it"—practicing steady presence until it feels genuinely yours', 'Into avoiding interviews altogether', 'Into exaggerating credentials on resumes', 'Into speaking louder than everyone'], 0, 'The shift from performing falsely to growing authentically resonates deeply with learners.', 910],
      ['Why does her personal recovery story after a severe car accident change the emotional weight of the talk?', ['It proves her insights come from lived vulnerability and rebuilding confidence, not ivory-tower theory', 'It introduces a new research grant', 'It changes the topic to driving safety', 'It shortens the talk'], 0, 'Sharing genuine personal stakes transforms an academic lecture into human connection.', 1020],
      ['What practical two-minute pre-interview habit does she propose—not in the interview room, but privately beforehand?', ['Hunching over a smartphone scrolling anxious messages', 'Taking two quiet minutes in private to stand tall, breathe deeply, and arrive centered', 'Memorizing a 10-page speech word-for-word', 'Skipping water'], 1, 'Arriving physically calm and unhurried sets a poised tone from your very first greeting.', 1145],
    ],
  ],
  [
    'list-atl-a7', 'Rethinking Stress — Reappraisal & Scientific Humility', 'TED — Kelly McGonigal', 'C1', 'Psychology & Rhetoric', 'American (US)', '14 min', 'RcGyVTAoXEU',
    'Analyze how health psychologist Kelly McGonigal opens with a disarming confession ("I’ve been demonizing stress for ten years, and I was wrong") to win total audience trust.',
    'Notice how opening with intellectual humility immediately signals C1/C2 credibility—she updates her public stance explicitly when compelling evidence contradicts her earlier advice.',
    [['cognitive reappraisal', 'deliberately interpreting a racing pulse as energy preparation rather than impending failure', 'Cognitive reappraisal transforms pre-speech jitters into focused readiness.'], ['tend-and-befriend', 'oxytocin-driven stress response urging us to seek connection and help others', 'Stress actually primes a tend-and-befriend instinct that strengthens human resilience.'], ['blood-vessel constriction', 'tightening of arteries during threat stress—which stayed relaxed when subjects viewed stress as helpful', 'Viewing stress as energizing kept blood vessels relaxed like moments of joy and courage.']],
    [
      ['Why is Kelly McGonigal’s opening "confession" such a potent rhetorical strategy?', ['Admitting she changed her mind in light of stronger data establishes immediate scientific integrity and hooks curiosity', 'It proves health psychology is guesswork', 'It makes audiences distrust science', 'It fills extra time'], 0, 'Intellectual candor disarms skepticism faster than claiming you were always right.', 85],
      ['What astonishing result emerged from tracking 30,000 adults over eight years regarding stress beliefs?', ['High stress predicted higher mortality risk *only* among people who believed stress was harming their health', 'Stress had zero physical effects on anyone', 'Low stress was always fatal', 'Exercise erased all differences'], 0, 'Belief about stress dramatically altered how the cardiovascular system responded to it.', 195],
      ['What underappreciated biological role does the hormone oxytocin play during stress?', ['It makes people isolate completely', 'It nudges us to reach out for support and notice when others are struggling—protecting the heart', 'It erases memory', 'It causes insomnia only'], 1, 'Stress builds a biological bridge toward empathy and mutual care.', 515],
      ['What striking protective factor wiped out stress-related mortality increases in the caregiving study?', ['Avoiding neighbors completely', 'Spending meaningful time caring for or helping people in your community', 'Working alone indoors', 'Never feeling busy'], 1, 'Choosing connection and service under pressure creates profound physiological resilience.', 695],
    ],
  ],
  [
    'list-atl-a8', 'The Power of Introverts — Cultural Critique & Balance', 'TED — Susan Cain', 'C1', 'Culture & Leadership', 'American (US)', '19 min', 'c0KYU2j0TM4',
    'Follow Susan Cain’s graceful, measured prose as she traces the rise of the "Extrovert Ideal" in Western offices and schools, making a nuanced case for solitude and quiet leadership.',
    'Listen closely to her precision distinctions: introversion is about *how you respond to stimulation*, NOT shyness (fear of social judgment).',
    [['extrovert ideal', 'cultural bias assuming bold, fast-talking sociability is always superior to quiet reflection', 'Open-plan offices often reflect an unexamined extrovert ideal.'], ['sweet spot of stimulation', 'the level of noise and social energy where a person thinks and feels best', 'Introverts hit their sweet spot of stimulation in calmer, quieter spaces.'], ['groupthink', 'pressure to conform to the loudest voice in a brainstorming room', 'Solo thinking before group debate reliably reduces groupthink.']],
    [
      ['What critical distinction does Susan Cain draw between shyness and introversion?', ['Shyness is fear of social judgment; introversion is simply preferring lower external stimulation to recharge and think', 'They are exact synonyms', 'Introverts dislike all humans', 'Shyness only affects children'], 0, 'Clearing up this conflation reframes introversion from a flaw into a legitimate temperament.', 365],
      ['Why can forced open-plan brainstorming quietly sabotage a team’s best creative breakthroughs?', ['Because the loudest or most charismatic voice dominates while reflective thinkers hold back or conform to groupthink', 'Because whiteboards run out of markers', 'Because quiet people lack ideas', 'Because meetings are too short'], 0, 'Blending independent quiet preparation with focused group discussion yields far sharper originality.', 710],
      ['What leadership advantage did Wharton research uncover for introverted managers leading proactive teams?', ['They tended to listen carefully and let proactive teammates run with strong ideas instead of dominating the spotlight', 'They avoided setting goals', 'They spoke faster', 'They canceled all projects'], 0, 'Quiet leaders create spacious room for initiative across ambitious squads.', 620],
      ['What balanced design principle does Cain propose for workplaces and schools—rather than banning collaboration?', ['A yin-and-yang mix offering lively shared cafés alongside genuinely quiet zones for solitary deep work', 'Total silence all day every day', 'Eliminating all teamwork forever', 'Putting everyone on loudspeakers'], 0, 'True inclusivity honors both vibrant collaboration and restorative solitude.', 1020],
    ],
  ],
  [
    'list-atl-a9', 'Pre-Mortem Thinking — Decision Science Under Stress', 'TED — Daniel Levitin', 'C1', 'Decision-Making', 'American (US)', '12 min', '8jPQjjsBbIc',
    'Listen to neuroscientist Daniel Levitin’s crisp, practical breakdown of why cortisol clouds rational judgment under pressure—and how running a calm "pre-mortem" ahead of time saves critical decisions.',
    'Notice his clear medical-decision example (number needed to treat vs. relative risk)—superb training for catching quantitative nuance in spoken English.',
    [['pre-mortem', 'imagining a future failure in advance so you can prevent avoidable errors calmly', 'Running a ten-minute pre-mortem before travel or launches spots obvious snags early.'], ['number needed to treat', 'practical medical metric showing how many patients must take a drug for one person to benefit', 'Asking for the number needed to treat clarifies real-world medical trade-offs far better than vague percentages.'], ['externalize memory', 'create reliable physical systems (like a key hook) so stressed brains do not have to guess', 'Externalizing routines frees precious working memory during crises.']],
    [
      ['What physiological shift makes humans surprisingly poor decision-makers in the middle of a crisis?', ['Stress floods the brain with cortisol, impairing rational prefrontal analysis right when clarity matters most', 'Eyes stop focusing completely', 'Memory doubles instantly', 'People forget their native language'], 0, 'Because panic degrades judgment, smart systems are designed *before* stress arrives.', 155],
      ['How does a "pre-mortem" differ from a traditional post-mortem?', ['Instead of analyzing a disaster after it happens, you calmly anticipate likely failures beforehand and build safeguards now', 'It skips planning altogether', 'It blames teammates early', 'It only applies to hospitals'], 0, 'Thinking ahead while calm neutralizes predictable bottlenecks before cortisol kicks in.', 245],
      ['Why is a fixed home for keys and passports more than mere tidiness according to Levitin?', ['The brain’s hippocampus evolved to remember fixed locations of landmarks, not constantly moving objects', 'Key hooks look decorative', 'Passports are heavy', 'It prevents all delays forever'], 0, 'Working *with* spatial memory evolution eliminates pointless daily stress.', 370],
      ['What clarifying question does Levitin advise patients to ask when evaluating an optional medication?', ['"What is the number needed to treat—and what are the real side-effect odds?"', '"Is the box blue?"', '"Is it brand new?"', '"Does everyone on TV take it?"'], 0, 'Understanding absolute risk and trade-offs empowers clear, calm choices.', 580],
    ],
  ],
  [
    'list-atl-a10', 'Synthetic Happiness — Cognitive Psychology & Wit', 'TED — Dan Gilbert', 'C1', 'Psychology & Philosophy', 'American (US)', '21 min', '4q1dgn_C0AU',
    'Engage with Harvard psychologist Dan Gilbert’s razor-sharp wit and experimental evidence explaining why humans overestimate how long setbacks hurt—and why reversible choices quietly breed regret.',
    'Listen closely to his crisp distinction between *natural happiness* (getting what you wanted) and *synthetic happiness* (genuinely thriving with what you got).',
    [['impact bias', 'the tendency to overestimate how intensely and how long future events will make us happy or miserable', 'Impact bias makes us terrified of setbacks we would actually adapt to within months.'], ['psychological immune system', 'unconscious cognitive resilience that helps us reframe life events constructively', 'Our psychological immune system works best when a choice is genuinely settled.'], ['freedom is the friend of natural happiness', 'having reversible options feels exciting, yet ironically undermines deep contentment once a choice is made', 'The photography experiment proved reversible choices left students less satisfied than final ones.']],
    [
      ['What counterintuitive finding did Gilbert’s photography-course experiment reveal about reversible decisions?', ['Students locked into keeping their chosen print grew far happier with it than students allowed to swap prints for days', 'Students with swap rights were twice as happy', 'Nobody liked their photos', 'Teachers chose for everyone'], 0, 'Constant reversibility keeps the psychological immune system from settling in and appreciating the choice.', 895],
      ['Why do humans dismiss "synthetic happiness" as second-rate even though data shows it feels just as real?', ['Because consumer economies thrive when we believe happiness can only be bought or won externally', 'Because synthetic happiness lasts only five seconds', 'Because experiments failed', 'Because nobody wants joy'], 0, 'Recognizing our built-in capacity to synthesize contentment lowers paralytic fear of imperfect choices.', 620],
      ['What startling similarity emerged one year after major life events like winning the lottery vs. sudden adversity?', ['Both groups largely returned closer to their baseline happiness than anyone predicted beforehand', 'Lottery winners stayed euphoric permanently', 'Adversity permanently erased all joy', 'Neither group answered surveys'], 0, 'Both triumphs and setbacks shape long-term mood far less permanently than our imaginations warn.', 325],
      ['What liberating takeaway does Gilbert draw about ambition versus anxious over-calculation?', ['Stop caring about goals completely', 'Pursue your preferences boldly, knowing your resilience will catch you even if outcomes surprise you', 'Never make irreversible commitments', 'Avoid photography classes'], 1, 'Knowing you will adapt frees you from fear-driven perfectionism.', 1140],
    ],
  ],
  [
    'list-atl-a11', 'Do Schools Kill Creativity? — British Wit & Irony', 'TED — Sir Ken Robinson', 'C1–C2', 'Education & Culture', 'British (UK)', '19 min', 'iG9CE55wbtY',
    'Savor Sir Ken Robinson’s legendary dry British wit and timing—noticing how understatement, playful anecdotes, and historical perspective dismantle industrial-era assumptions about intelligence.',
    'Notice how Ken uses subtle British irony ("Frankincense... Frank sent this") and quiet timing pauses right before a punchline lands.',
    [['stigmatize mistakes', 'treat errors as shameful failures rather than vital steps toward originality', 'Systems that stigmatize mistakes quietly train adults to fear trying anything bold.'], ['hierarchy of subjects', 'unspoken global school ranking putting math/languages on top and dance/arts at the bottom', 'Almost every public education system shares the same industrial hierarchy of subjects.'], ['academic inflation', 'rising degree requirements for jobs that previously needed fewer credentials', 'Academic inflation means yesterday’s bachelor’s degree no longer guarantees a career automatically.']],
    [
      ['Why does Sir Ken argue that stigmatizing mistakes suffocates originality?', ['Because if you are never prepared to be wrong, you can never invent or say anything genuinely original', 'Because wrong answers are always right', 'Because math has no rules', 'Because children never listen'], 0, 'Fear of error narrows human curiosity strictly to safe, rehearsed answers.', 345],
      ['What historical origin explains why public schools worldwide share the exact same subject hierarchy?', ['They were designed in the 19th century to serve industrial factories and university admissions rather than diverse human talents', 'Ancient Greece mandated it', 'Artists refused to teach', 'Science teachers voted first'], 0, 'Recognizing the industrial origin shows the hierarchy is a historical artifact, not a law of nature.', 560],
      ['What point does the story of young choreographer Gillian Lynne illustrate?', ['She wasn’t "broken"—she was a kinesthetic dancer who had to move in order to think brilliantly', 'Everyone should skip reading', 'Doctors dislike music', 'Schools should ban desks'], 0, 'Human intelligence is diverse, dynamic, and deeply distinct—not one narrow academic mold.', 930],
      ['What three adjectives does Robinson use to redefine human intelligence richly?', ['Fast, quiet, and standardized', 'Diverse, dynamic, and distinct', 'Linear, fixed, and silent', 'Rigid, narrow, and uniform'], 1, 'Treating intelligence as diverse and interactive unlocks talents traditional tests overlook.', 790],
    ],
  ],
  [
    'list-atl-a12', 'Psychological Safety & Leadership — Moral Framing', 'TED — Simon Sinek', 'C1', 'Organizational Culture', 'American (US)', '12 min', 'lmyZMtPVodo',
    'Analyze how Simon Sinek contrasts fear-based corporate layoffs with trust-based leadership using vivid evolutionary framing ("the circle of safety") and crisp moral contrast.',
    'Listen for his rhythmic parallel sentences contrasting external threats (competition, recessions) with internal dangers (office politics, hoarding credit).',
    [['circle of safety', 'an internal team culture of trust where people feel protected enough to focus outward on shared goals', 'When leaders build a circle of safety, teams spend energy solving problems instead of watching their backs.'], ['trust and cooperation are feelings', 'you cannot command trust with a memo—it emerges organically when leaders sacrifice for their people', 'Trust is a feeling earned through visible fairness during tough quarters.'], ['lifetime employment mindset', 'treating team members like long-term family rather than disposable quarterly line items', 'Sharing temporary furloughs rather than abrupt layoffs forged extraordinary loyalty.']],
    [
      ['What happens inside an organization when employees feel unsafe from internal politics or sudden layoffs?', ['Energy that should go toward customers and innovation gets burned on self-protection and covering tracks', 'Creativity skyrockets overnight', 'Meetings become twice as fast', 'External competitors disappear'], 0, 'Internal danger drains the exact trust needed to outmaneuver external market shifts.', 235],
      ['How did CEO Bob Chapman respond to a severe 30% order drop without laying off a single worker?', ['Every employee—from CEO to factory floor—took four weeks of unpaid furlough so everyone suffered a little instead of a few losing everything', 'He cut salaries only for new hires', 'He closed the company', 'He borrowed money secretly'], 0, 'Shared sacrifice saved millions while cementing remarkable loyalty and morale.', 560],
      ['Why does Sinek compare leadership to parenting rather than holding rank?', ['True leadership is choosing to invest in the growth and wellbeing of those in your charge—not merely having authority', 'Managers should pick employees’ hobbies', 'Rank never matters at all', 'Workplaces need playgrounds'], 0, 'Authority is given by title; leadership is earned through stewardship.', 430],
      ['What rhetorical effect does his contrast "We call them leaders because they go first" create?', ['It concisely anchors leadership in visible courage and sacrifice rather than perks', 'It refers strictly to walking speed', 'It promotes micromanagement', 'It dismisses teamwork'], 0, 'Short aphoristic statements give audiences an ethical compass they quote for years.', 685],
    ],
  ],
  [
    'list-atl-a13', 'The Danger of a Single Story — Literary Cadence & Critique', 'TED — Chimamanda Ngozi Adichie', 'C1–C2', 'Literature & Perspective', 'International', '19 min', 'D9Ihs241zeg',
    'Immerse yourself in novelist Chimamanda Ngozi Adichie’s luminous English prose—studying how effortless humor, literary rhythm, and personal candor expose the quiet power of incomplete narratives.',
    'Notice her poetic repetition of "single story" across childhood, university, and travel anecdotes—each repetition deepens the concept from playful to geopolitical.',
    [['single story', 'reducing an entire people or place to one repeated stereotype until it becomes the only narrative', 'The problem with stereotypes is not merely that they are untrue, but that they are incomplete.'], ['nkali', 'Igbo concept meaning "to be greater than another"—highlighting how power decides whose stories get told', 'Stories, like economic and political systems, are shaped by *nkali*—who holds the microphone.'], ['balance of stories', 'hearing diverse voices from a place so dignity and complexity stay intact', 'A true balance of stories restores nuance and human empathy.']],
    [
      ['What childhood reading habit first showed Adichie how vulnerable young minds are to a single story?', ['Reading only British children’s books made her write Nigerian stories about white characters drinking ginger beer in the snow', 'She never read fiction', 'She only read math textbooks', 'She disliked libraries'], 0, 'Without seeing her own world reflected in books, she assumed literature belonged only to distant places.', 145],
      ['How does she famously summarize the deeper flaw of stereotypes?', ['They are always completely invented', 'Not that they are untrue, but that they are *incomplete*—making one story become the *only* story', 'They are too short to read', 'They only exist in movies'], 1, 'That distinction explains why stereotypes feel persuasive while still distorting human dignity.', 785],
      ['Why does she honestly recount her own embarrassment visiting Guadalajara, Mexico?', ['To show that *nobody* is immune to absorbing single stories from media—including thoughtful writers', 'To criticize travel', 'To review restaurants', 'To prove geography is hard'], 0, 'Turning the mirror on herself prevents moral lecturing and invites universal self-reflection.', 545],
      ['What simple principle restores dignity according to her closing line?', ['Banning all news', 'Rejecting the single story so we regain a fuller, more complex "paradise" of human stories', 'Reading only one author forever', 'Avoiding international travel'], 1, 'Seeking multiple voices replaces flat caricature with living complexity.', 1085],
    ],
  ],
  [
    'list-atl-a14', 'The Best Stats You’ve Ever Seen — Data Storytelling Mastery', 'TED — Hans Rosling', 'C1', 'Global Data & Rhetoric', 'International', '20 min', 'hVimVzgtD6w',
    'Experience statistician Hans Rosling’s thrilling sports-commentator delivery as he animates decades of UN health and income data to shatter outdated "West vs. Rest" assumptions.',
    'Notice how Hans narrates moving data bubbles with present-tense urgency ("Look at Vietnam! Watch South Korea shoot straight across!")—masterclass data storytelling.',
    [['preconceived worldview', 'outdated mental map of the world carried forward from decades-old textbooks', 'Even top professors scored worse than chimpanzees when relying on preconceived worldviews.'], ['data visualization', 'turning dry tables into intuitive visual motion so patterns leap off the screen', 'Dynamic data visualization turned static UN spreadsheets into gripping drama.'], ['income distribution', 'how wealth spreads across rich, middle, and lower brackets rather than one misleading average', 'Looking past national averages reveals massive nuance inside every country’s income distribution.']],
    [
      ['What playfully shocking point does Rosling make by comparing Swedish professors’ quiz scores to chimpanzees?', ['That outdated stereotypes actively push educated adults below random guessing on global development facts', 'That monkeys read UN reports', 'That professors hate statistics', 'That quizzes are unfair'], 0, 'It wasn’t lack of intelligence—it was holding onto a 1960s mental picture of a world that had already transformed.', 185],
      ['What sweeping global shift do his animated 1962–2003 bubbles make unmistakable within thirty seconds?', ['The sharp binary gap between "developing" and "developed" worlds dissolved into a continuous spectrum as health and family sizes converged', 'Nothing changed for forty years', 'Life expectancy fell globally', 'Only Europe improved'], 0, 'Seeing decades of motion dismantles static clichés far better than reciting tables.', 440],
      ['Why does Rosling insist on splitting country averages into regional bubbles (like Shanghai vs. rural provinces)?', ['Because national averages hide dramatic internal differences and lead to sloppy policy conclusions', 'Because averages are mathematically illegal', 'To add more colors', 'To lengthen the slide deck'], 0, 'Disaggregating averages reveals where progress is surging and where support is still urgently needed.', 760],
      ['What accessibility mission closes his talk?', ['Locking statistics behind paid journals', 'Freeing publicly funded data from hidden spreadsheets so students and citizens everywhere can explore reality visually', 'Replacing teachers with charts', 'Stopping UN surveys'], 1, 'Open, intelligible data empowers grounded global citizenship.', 1120],
    ],
  ],
  [
    'list-atl-a15', 'Satire & Speaking Clichés — Detecting Parody in English', 'TEDx — Will Stephen', 'C1', 'Satire & Delivery', 'American (US)', '6 min', '8S0FDjFBj8o',
    'Sharpen your ear for deadpan American satire as comedian Will Stephen delivers a flawless six-minute TEDx performance containing deliberately zero actual information—proving how much delivery tricks the ear.',
    'Watch how pure vocal cadence, dramatic pauses, hand gestures, and meaningless chart slides mimic authority—a hilarious C1 lesson in separating *polish* from *substance*.',
    [['deadpan satire', 'humorous parody delivered with a completely serious face and authoritative tone', 'Deadpan satire works because the speaker never breaks character.'], ['empty signposting', 'using dramatic transition phrases ("Now think about that!") with zero real content behind them', 'Sharp listeners spot empty signposting immediately during slick pitches.'], ['substance over style', 'evaluating actual evidence and logic rather than slick hand gestures and pauses', 'Critical listening trains you to prize substance over theatrical style.']],
    [
      ['What is the central joke powering Will Stephen’s entire six-minute talk?', ['Using every classic conference cadence, gesture, and dramatic slide while explicitly saying nothing of substance at all', 'Sharing a secret business formula', 'Explaining calculus rapidly', 'Reciting Shakespeare'], 0, 'By stripping out substance while perfecting style, he makes rhetorical mannerisms hilariously visible.', 95],
      ['Why does the audience burst out laughing when he puts on glasses and slows down solemnly?', ['Because they instantly recognize the theatrical "profound insight" cliché even as he states the blatantly obvious', 'Because his glasses broke', 'Because the microphone failed', 'Because he told a math joke'], 0, 'Recognizing cultural tone clichés is a hallmark of high-level C1 listening comprehension.', 165],
      ['What practical critical-thinking skill does this parody quietly teach business and academic listeners?', ['Always look past confident delivery, dramatic numbers, and slick slides to ask: "What concrete evidence was actually given?"', 'Never use gestures when speaking', 'Slides are always bad', 'Speak in monotone'], 0, 'Polished pacing can disguise thin reasoning unless you listen actively for real claims and proof.', 260],
      ['How does his ending mock the classic "inspirational closing" formula?', ['He swells his voice emotionally and repeats his opening non-point as if it were a life-changing revelation', 'He walks off after ten seconds', 'He hands out textbooks', 'He starts singing'], 0, 'Parodying the "full-circle callback" shows exactly how theatrical structure cues applause.', 335],
    ],
  ],
  [
    'list-atl-a16', 'Connecting the Dots — Narrative Arc & Commencement Rhetoric', 'Stanford — Steve Jobs', 'C1–C2', 'Rhetoric & Storytelling', 'American (US)', '15 min', 'UF8uR6Z6KLc',
    'Examine the spare, crystalline sentence craft of Steve Jobs’s 2005 Stanford address—studying how three short stories ("connecting the dots", "love and loss", "mortality") build unmistakable emotional weight.',
    'Notice how Jobs uses remarkably plain, concrete Anglo-Saxon words rather than corporate jargon—proving advanced rhetoric achieves power through clarity, not bloated vocabulary.',
    [['connecting the dots', 'seeing only in hindsight how seemingly unrelated detours fit together meaningfully', 'Curiosity paid off years later when calligraphy helped connect the dots to desktop typography.'], ['trust your gut', 'follow genuine curiosity and intuition even before the logical payoff is visible', 'You have to trust that curiosity and intuition will connect somehow down the road.'], ['stay hungry, stay foolish', 'remain endlessly curious and willing to take bold, unconventional leaps', 'The parting motto "Stay hungry, stay foolish" urges lifelong curiosity over complacency.']],
    [
      ['Why does Jobs’s calligraphy class anecdote work so effectively as his first story?', ['It proves concretely how a seemingly "impractical" curiosity led directly to proportional typography on personal computers ten years later', 'It argues students should skip all core classes', 'It explains how printing presses work', 'It promotes graphic design software'], 0, 'A specific unexpected payoff makes "connecting the dots looking backward" deeply memorable.', 245],
      ['How does he reframe being publicly fired from the company he founded at age thirty?', ['As bitter proof never to trust boards', 'As bitter medicine that lifted the heavy pressure of success and freed him to enter his most creative era', 'As an insignificant minor glitch', 'As an excuse to retire'], 1, 'Turning humiliation into creative liberation illustrates resilient narrative framing.', 475],
      ['Why does Jobs call mortality "life’s single best change agent"?', ['Remembering that time is finite strips away trivial pride, fear of embarrassment, and living someone else’s expectations', 'Because planning is pointless', 'Because medicine cannot help', 'Because youth lasts forever'], 0, 'Awareness of finitude sharpens focus on what genuinely matters.', 710],
      ['What stylistic choice makes this speech one of the most studied models of modern American prose?', ['Complex academic footnotes', 'Short, rhythmic, jargon-free sentences organized into a crisp three-story rule of three', 'Rapid-fire jokes every five seconds', 'Heavy financial terminology'], 1, 'Simple words arranged with emotional honesty and clean structure outlast ornate rhetoric.', 845],
    ],
  ],
  [
    'list-atl-a17', 'How to Speak Clearly & Persuasively — Lecture Craft', 'MIT — Patrick Winston', 'C1–C2', 'Academic Presentation', 'American (US)', '20 min', 'Unzc731iCUY',
    'Learn timeless presentation engineering from beloved MIT professor Patrick Winston—absorbing crisp heuristics on opening with an empowerment promise, cycling key ideas, and closing cleanly.',
    'Listen for Winston’s deliberate MIT lecture precision: numbered rules, visual framing ("fence your idea"), and dry academic humor.',
    [['empowerment promise', 'telling your audience in the first minute what concrete capability they will walk out with', 'Opening with an empowerment promise hooks focus far better than starting with a weak joke.'], ['cycle your main point', 'return to your central thesis three times from slightly different angles so everyone catches it', 'Cycling key points ensures brief attention lapses never derail comprehension.'], ['verbal punctuation', 'brief signposting phrases ("Now that we’ve seen X, let’s turn to Y") that re-anchor drifting listeners', 'Verbal punctuation gives listeners clean landmarks to hop back on board.']],
    [
      ['Why does Professor Winston advise against opening a talk with a forced joke?', ['Because audiences are still settling into your voice and rhythm—whereas an empowerment promise engages them instantly', 'Because MIT bans humor', 'Because jokes are always too long', 'Because slides break'], 0, 'People listen intently when they immediately hear what useful skill or insight awaits them.', 215],
      ['What does Winston mean by "fencing your idea" during a technical or business talk?', ['Clearly explaining how your approach differs from neighboring ideas so listeners know its exact boundaries', 'Keeping ideas secret', 'Building physical walls', 'Refusing Q&A'], 0, 'Explicit contrast prevents audiences from lumping your original work in with familiar clichés.', 525],
      ['Why does he recommend "cycling" your core takeaway multiple times across a lecture?', ['Because at any given moment roughly 20% of an audience is briefly distracted, so thoughtful repetition ensures universal clarity', 'Because speakers forget their notes', 'To pad out time', 'Because audiences hate variety'], 0, 'Returning to the central thread from fresh angles turns fleeting remarks into lasting understanding.', 415],
      ['What closing move does Winston strongly urge speakers to stop doing?', ['Ending with a concise salute or strong contribution summary instead of trailing off weakly with "Thank you, any questions?"', 'Making eye contact', 'Answering questions politely', 'Finishing on time'], 0, 'Ending on your strongest synthesis—not a limp "Thanks"—leaves the room energized.', 1085],
    ],
  ],
  [
    'list-atl-a18', 'This Is Water — Literary Empathy & Default Settings', 'Kenyon — David Foster Wallace', 'C2', 'Philosophy & Rhetoric', 'American (US)', '22 min', '8CrOL-ydFMI',
    'Engage with one of the finest works of contemporary American rhetoric—tracking David Foster Wallace’s recursive sentences, colloquial-meets-literary register, and profound meditation on conscious attention.',
    'Notice how Wallace deliberately mixes elevated philosophical reflection with blunt everyday supermarket idioms ("dead-eyed, soul-crushing traffic")—mastery of C2 register control.',
    [['default setting', 'our unconscious self-centered reflex assuming the world revolves around our immediate annoyance', 'Real education means noticing and gently overriding our automatic default setting.'], ['conscious choice of attention', 'deciding deliberately what to notice and how to interpret everyday frustration', 'Choosing empathy in a slow checkout line is an act of conscious attention.'], ['unconscious certainty', 'blind arrogance assuming our hasty judgment of strangers is completely accurate', 'Stepping back from unconscious certainty opens space for quiet compassion.']],
    [
      ['What is the deeper meaning behind the opening parable of the two young fish asking "What the hell is water?"', ['The most obvious, vital realities of daily consciousness are often the hardest ones to notice and talk about', 'Fish dislike swimming', 'Older fish know geography', 'Oceans are noisy'], 0, 'Our unnoticed mental habits surround us like water until deliberate reflection brings them into view.', 115],
      ['Why does Wallace spend several minutes describing an exhausting evening trip to a crowded supermarket?', ['To show that real ethical education happens not in grand abstract moments, but during mundane, irritating Tuesday evenings', 'To review grocery chains', 'To complain about driving', 'To advocate online shopping'], 0, 'Grounding philosophy in traffic and checkout queues makes conscious empathy immediately actionable.', 640],
      ['What does he redefine "learning how to think" to truly mean?', ['Winning arguments faster than everyone else', 'Exercising modest control over *how* and *what* you choose to pay attention to, rather than obeying knee-jerk annoyance', 'Memorizing classic encyclopedias', 'Avoiding everyday errands'], 1, 'Real intellectual freedom is choosing generous awareness over automatic self-centered resentment.', 890],
      ['How does Wallace’s deliberate blending of informal slang and complex nested clauses affect his tone?', ['It feels intensely human, anti-pompous, and candid—like an honest friend wrestling with real life rather than a preacher', 'It confuses every listener', 'It sounds like a legal contract', 'It hides his main point'], 0, 'Skillful register blending keeps deeply philosophical ideas grounded and disarmingly sincere.', 1095],
    ],
  ],
  [
    'list-atl-a19', 'Bring on the Learning Revolution! — Systemic Vision & Metaphor', 'TED — Sir Ken Robinson', 'C1–C2', 'Education & Innovation', 'British (UK)', '17 min', 'r9LelXa3U_I',
    'Analyze Sir Ken Robinson’s follow-up keynote contrasting mechanistic "fast-food" standardization with organic "agricultural" ecosystems—rich in C1/C2 metaphors and dry British humor.',
    'Listen for his sustained contrast between *industrial farming/fast food* (standardization) and *Michelin-star/organic cultivation* (personalization and flourishing).',
    [['fast-food model', 'standardizing everything into identical units that quietly deplete human curiosity', 'Standardized testing treats living classrooms like a rigid fast-food model.'], ['organic conditions', 'creating rich, supportive environments where diverse talents naturally flourish', 'Great mentors cultivate organic conditions rather than forcing identical blueprints.'], ['tyranny of common sense', 'unquestioned habits assumed to be "just how things are" simply because they are familiar', 'Progress begins when we gently question the tyranny of common sense.']],
    [
      ['Why does Robinson argue that education needs a "revolution" rather than mere "reform"?', ['Because reforming a broken industrial model only polishes a flawed blueprint—true progress demands rethinking its foundations organically', 'Because teachers should stop teaching', 'Because technology solves everything alone', 'Because schools are brand new'], 0, 'Tweaking an outdated linear system cannot unlock diverse human potential.', 365],
      ['How does his metaphor comparing education to *agriculture* rather than *manufacturing* clarify personalization?', ['You do not manufacture a plant—you create rich soil and sunlight so each unique seed can thrive', 'Schools should all move to farms', 'Students should grow vegetables only', 'Factories never produce good goods'], 0, 'Cultivating curiosity respects human diversity far better than assembly-line conformity.', 720],
      ['What does he mean by "the tyranny of common sense"?', ['Ideas repeated so often ("linearity", "narrow conformity") that people mistake cultural habit for natural law', 'Being practical is bad', 'Common sense always wins', 'Rules should never exist'], 0, 'Examining taken-for-granted assumptions opens creative space for better learning systems.', 515],
      ['How does his humorous story about a firefighter passionately loving his craft reinforce his thesis?', ['It celebrates practical, vocational passion as equally noble and vital as academic careers', 'It criticizes firefighters', 'It mocks college degrees', 'It promotes comedy'], 0, 'Honoring every form of human talent—manual, artistic, scientific—enriches society as a whole.', 640],
    ],
  ],
];

export const ATLAS_ADVANCED_LISTENING: ListeningVideoLesson[] = buildAdvancedListening(RAW_ADVANCED_LISTENING);
