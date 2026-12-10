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
    'vid-mr-i20', 'The Danger of a Single Story: Cultural Perspective Lab', 'TED · Chimamanda Ngozi Adichie', 'B2', 'Culture & Literature', 'International', '18:45', 'D9Ihs241zeg',
    'Experience luminous, articulate Nigerian-international English exploring how incomplete stereotypes form when we hear only one narrow tale about a people or place.',
    'Listen for her graceful rhythmic pacing and clear narrative pivots ("Years later…", "What this demonstrates…").',
    [['single story', 'A narrow stereotype created by repeating only one flattened picture of a group.', 'Travel and wide reading help dismantle any single story about a region.'], ['patronizing', 'Treating someone with gentle pity rather than equal respect.', 'Pitying stereotypes feel quietly patronizing even when well-intended.'], ['rob of dignity', 'Strip away someone’s full, complex humanity.', 'The real danger of stereotypes is not that they are untrue, but that they are incomplete.']],
    [
      ['Why did Chimamanda’s childhood stories feature blue-eyed characters eating apples and talking about snow?', ['She lived in Sweden', 'Every children’s book she read came from Britain or America, convincing her books had to be about foreigners', 'Nigeria had no mangoes', 'Her teacher required snow stories'], 1, 'Reading only foreign books made her assume people like herself couldn’t exist in literature.', 95],
      ['What surprised her American college roommate when Chimamanda arrived in the United States?', ['Her fluent English and listening to Mariah Carey—clashing with the roommate’s narrow picture of Africa', 'Her love of math', 'Her suitcase color', 'Her accent alone'], 0, 'A single narrow narrative of catastrophe left no space for ordinary middle-class African life.', 285],
      ['How did Chimamanda later catch HERSELF falling into the exact same trap during a trip to Guadalajara, Mexico?', ['She realized media coverage had fed her a single story of Mexican immigrants, leaving her startled by everyday joyful street life', 'She lost her passport', 'She forgot Spanish', 'She missed her bus'], 0, 'Admitting her own susceptibility makes her argument deeply empathetic rather than preachy.', 525],
      ['What is her iconic definition of the problem with stereotypes?', ['They are always 100% invented', 'Not that they are untrue, but that they are incomplete—turning one story into the ONLY story', 'They are too long', 'They appear only in films'], 1, 'Incompleteness flattens human dignity and hides equal complexity.', 760],
    ],
  ],
  [
    'vid-mr-i21', 'Data Storytelling Without Jargon: Global Progress Stats', 'TED · Hans Rosling', 'B2', 'Global Data & Economics', 'International', '19:50', 'hVimVzgtD6w',
    'Follow Swedish physician Hans Rosling’s infectious, sportscaster-style narration turning animated bubble charts of global health and income into riveting B2 listening.',
    'Notice how clear comparative phrases ("catching up fast," "narrowed the gap," "far ahead of") turn raw statistics into stories.',
    [['developing world', 'Outdated rigid label Hans Rosling challenges with real modern data.', 'Modern health metrics dismantle the old "West vs. developing world" binary.'], ['life expectancy', 'Average number of years a newborn is expected to live.', 'Global life expectancy climbed steeply across Asia and Latin America after 1960.'], ['mindset gap', 'Outdated assumptions lagging decades behind real-world improvements.', 'A striking mindset gap makes well-educated adults misjudge global literacy rates.']],
    [
      ['What surprised university students when Hans Rosling quizzed them on child mortality across pairs of countries?', ['They scored worse than random chance—because outdated stereotypes beat guessing', 'They scored 100%', 'Only biologists passed', 'Nobody answered'], 0, 'Preconceived myths about the world lagged thirty years behind actual data.', 140],
      ['What dramatic shift did his animated 1962–2003 bubble chart reveal?', ['Two totally frozen worlds forever apart', 'Most nations moved steadily toward smaller families and much longer life expectancy, closing the old gap', 'Every country moved backward', 'Europe shrank dramatically'], 1, 'The world transformed from a sharp two-hump divide into a continuous upward convergence.', 390],
      ['Why did Hans Rosling warn against relying strictly on national averages?', ['Averages conceal huge regional differences inside countries like China or Uganda', 'Averages require calculators', 'Charts run too fast', 'Population never shifts'], 0, 'Drilling down by province or income quintile reveals where real challenges remain.', 670],
      ['What makes Hans Rosling’s presentation style so engaging for international listeners?', ['Deadpan whispering', 'Energetic sportscaster pacing, vivid visual anchors, and plain-English explanations', 'Dense math formulas', 'Reading notes silently'], 1, 'Pairing clear visuals with enthusiastic, plain language makes data memorable.', 880],
    ],
  ],
  [
    'vid-mr-i18b', 'Satire & Body Language: How Speakers "Sound" Smart', 'TEDx · Will Stephen', 'B2', 'Humor & Presentation', 'American (US)', '5:55', '8S0FDjFBj8o',
    'Sharpen your ear for deadpan American satire as Will Stephen delivers a hilarious "empty" talk proving how gestures, pauses, and fake numbers trick audiences into nodding.',
    'Pay close attention to tonal irony—confident cadence and crisp hand gestures disguise completely meaningless sentences!',
    [['sound bite', 'Short, punchy phrase engineered to sound memorable even without depth.', 'Empty sound bites mimic authority without delivering real evidence.'], ['deadpan', 'Delivering absurd humor with a completely serious face and voice.', 'His deadpan delivery makes the parody feel uncannily authentic.'], ['rhetorical polish', 'Confident posture, pauses, and pacing that elevate spoken delivery.', 'Great speakers pair real substance with strong rhetorical polish.']],
    [
      ['What is the clever joke at the heart of Will Stephen’s entire six-minute talk?', ['He speaks purely in Latin', 'He uses classic TED gestures, pauses, glasses, and charts while deliberately saying absolutely nothing of substance', 'He forgets his slides', 'He sings every slide'], 1, 'It playfully exposes how presentation mannerisms can mimic profundity.', 75],
      ['Which classic nonverbal cue does he parody right at the opening?', ['Running off stage', 'Walking deliberately, putting on glasses thoughtfully, and pausing dramatically with "a lot of numbers"', 'Reading a phone', 'Whispering backward'], 1, 'Deliberate pacing and visual props instantly prime crowds to expect wisdom.', 155],
      ['What serious practical takeaway can B2 presenters borrow from this comedy sketch?', ['Empty talks are good enough', 'Strong posture, pacing, and clean slides amplify genuine substance enormously—just make sure real insight sits underneath!', 'Never use slides', 'Speak without pauses'], 1, 'Delivery mechanics genuinely command attention; pair them with real depth.', 280],
      ['Why is recognizing deadpan satire an important B2–C1 listening milestone?', ['English speakers frequently use serious tone for playful irony, so context matters as much as words', 'Satire replaces grammar', 'Every business talk is a joke', 'Dictionaries label irony'], 0, 'Catching the mismatch between confident tone and absurd content builds pragmatic fluency.', 325],
    ],
  ],
  [
    'vid-mr-i22', 'How to Speak Persuasively: MIT Communication Blueprint', 'MIT · Patrick Winston', 'B2', 'Academic & Executive Speaking', 'American (US)', '16:40', 'Unzc731iCUY',
    'Catch crisp MIT teaching principles—opening with an Empowerment Promise, cycling key ideas three times, and building a clear "fence" around your concept.',
    'Notice how Professor Winston explicitly names each technique ("cycling," "verbal punctuation," "building a fence") so you can adopt them right away.',
    [['empowerment promise', 'Opening sentence telling listeners clearly what useful capability they will leave with.', 'Start presentations with an empowerment promise rather than a weak joke.'], ['verbal punctuation', 'Brief structural recaps letting wandering minds rejoin smoothly.', 'Verbal punctuation ("So far we’ve covered two levers…") rescues distracted listeners.'], ['build a fence', 'Clarify explicitly how your idea differs from similar neighboring concepts.', 'Building a fence stops audiences from confusing your proposal with an older project.']],
    [
      ['Why does Patrick Winston advise opening a serious talk with an "Empowerment Promise" instead of a random joke?', ['Audiences are still adjusting to your voice, and telling them what useful skill they’ll gain hooks attention immediately', 'Jokes are forbidden at MIT', 'Promises take ten minutes', 'Jokes ruin slides'], 0, 'Early attention wants clear value; jokes often fall flat in the first 15 seconds.', 165],
      ['What is "cycling" inside a technical or business presentation?', ['Riding a bike to work', 'Returning to your core insight three times from fresh angles so everyone absorbs it cleanly', 'Spinning slide animations', 'Talking nonstop'], 1, 'Brief fog happens to every listener—cycling guarantees key takeaways land.', 340],
      ['Why does he call periodic mini-summaries "verbal punctuation"?', ['They act like paragraph breaks allowing momentarily distracted listeners to jump smoothly back in', 'They replace periods on slides', 'They make talks louder', 'They test spelling'], 0, 'Natural attention dips every few minutes; verbal seams invite minds right back.', 520],
      ['What does "building a fence" around your idea accomplish?', ['Hiding your research', 'Explicitly distinguishing your idea from nearby look-alike ideas so listeners grasp what makes it unique', 'Making slides longer', 'Ending Q&A early'], 1, 'Contrast sharpens comprehension far faster than definitions alone.', 670],
    ],
  ],
  [
    'vid-mr-i23', 'Reimagining Learning: Moving From Standardization to Personalization', 'TED · Sir Ken Robinson', 'B2', 'Future of Education', 'British (UK)', '17:50', 'r9LelXa3U_I',
    'Follow Sir Ken Robinson’s vivid agricultural metaphor—comparing education to organic farming rather than factory assembly lines—in crisp British English.',
    'Notice how rhetorical parallelism ("not standardization, but personalization") sharpens persuasive contrast.',
    [['fast-food model', 'Rigid standardized system where every learner gets identical uniform delivery.', 'Factory-style schooling mirrors a standardized fast-food model.'], ['organic conditions', 'Creating a nourishing environment where diverse talents can flourish naturally.', 'Great mentors cultivate the organic conditions where learners thrive.'], ['epiphany', 'Sudden clarifying realization about what genuinely energizes your life.', 'Discovering photography sparked a lifelong creative epiphany for him.']],
    [
      ['Why does Sir Ken Robinson argue modern education needs a "revolution" rather than small tweaks?', ['Linear industrial reform tries to fix an outdated factory model instead of building around diverse human talents', 'Schools have too many gardens', 'Students read too fast', 'Teachers dislike technology'], 0, 'Improving a broken standardization model still leaves core passions sidelined.', 240],
      ['What metaphor does he propose to replace the "industrial fast-food" model of schooling?', ['Military drills', 'Organic agriculture—creating rich conditions in which diverse individual plants naturally flourish', 'Factory automation', 'Airline scheduling'], 1, 'Farmers don’t force plants to grow; they cultivate soil, water, and light so growth happens.', 610],
      ['How does his concept of "personalization" benefit adult English learners too?', ['Matching study media, topics, and rhythms to your real curiosity sustains far higher motivation', 'Avoiding all grammar', 'Studying only once a year', 'Using identical drills for everyone'], 0, 'Personalized topics make daily practice effortless rather than forced.', 790],
      ['What danger does he link to telling everyone there is only one narrow linear path to a good life?', ['Millions of capable people feel alienated and underestimate their real talents', 'Universities become empty', 'Careers vanish', 'Cities shrink'], 0, 'Broadening definitions of talent unlocks vast dormant human potential.', 430],
    ],
  ],
  [
    'vid-mr-i24', 'Neuroscience of Perspective: Listening to Dramatic Personal Narrative', 'TED · Jill Bolte Taylor', 'B2', 'Brain & Storytelling', 'American (US)', '18:35', 'UyyjU8fzEYU',
    'Practice following intense emotional shifts and descriptive verbs as neuroanatomist Jill Bolte Taylor vividly recounts observing her own left-hemisphere stroke in real time.',
    'Notice how dramatic shifts between brisk analytical delivery and slow, hushed wonder guide the listener through every turning point.',
    [['hemisphere', 'Either the left or right half of the human cerebrum.', 'The left and right hemispheres process information in complementary ways.'], ['collage', 'Rich holistic snapshot of present-moment sights, sounds, and feelings.', 'Her right hemisphere experienced the present as a seamless sensory collage.'], ['step to the right', 'Metaphor for intentionally choosing calm presence over anxious inner chatter.', 'Pausing to breathe lets you step away from frantic inner loops.']],
    [
      ['How does Jill Bolte Taylor contrast the everyday working styles of the right versus left brain hemispheres?', ['Right processes the rich sensory present moment as a collage; left thinks linearly in language, timelines, and categories', 'Left handles sleep only', 'Right reads spreadsheets', 'Both act identically'], 0, 'Her vivid contrast makes neuroanatomy immediately intuitive.', 220],
      ['Why did dialing a colleague’s phone number suddenly feel nearly impossible during her stroke?', ['Her phone battery died', 'Numbers looked like meaningless pixels because her left-hemisphere symbol processing was going offline', 'The line was busy', 'She forgot her glasses'], 1, 'She had to visually match squiggles on a business card to keypad shapes one digit at a time.', 690],
      ['What remarkable realization stayed with her throughout her eight-year recovery?', ['That humans can consciously choose which neural circuits—calm compassion versus anxious chatter—to step into moment by moment', 'That anatomy textbooks are wrong', 'That exercise slows recovery', 'That memory never returns'], 0, 'She invites listeners to notice and choose calm presence deliberately.', 940],
      ['What vocal storytelling craft makes this 18-minute lecture impossible to tune out?', ['Reading flat notes', 'Expressive shifts in speed, vivid physical descriptions, and authentic emotional vulnerability', 'Skipping pauses', 'Using only Latin terms'], 1, 'Vocal contrast and sensory detail keep listeners riveted.', 480],
    ],
  ],
  [
    'vid-mr-i25', 'Choosing How to Think: Everyday Empathy in Crowded Spaces', 'Kenyon · David Foster Wallace', 'B2', 'Philosophy & Empathy', 'American (US)', '22:00', '8CrOL-ydFMI',
    'Immerse yourself in David Foster Wallace’s celebrated grocery-store-line parable exploring why conscious empathy rescues ordinary adult commutes from silent frustration.',
    'Listen for his subtle conversational asides ("mind you," "of course," "the point here is") that give literary speech an intimate human warmth.',
    [['default setting', 'Automatic self-centered habit of viewing every delay strictly through your own inconvenience.', 'Traffic jams instantly expose our natural self-centered default setting.'], ['conscious choice', 'Deliberately deciding what to pay attention to and how to interpret others.', 'True education gives you conscious choice over what you think about.'], ['water', 'Metaphor for the most obvious, omnipresent realities we stop noticing.', 'Our everyday habits of attention are the invisible water we swim inside.']],
    [
      ['What does the opening parable of two young fish asking "What the hell is water?" symbolize?', ['Ocean pollution', 'The most pervasive, important everyday realities are often the hardest ones to notice consciously', 'Swimming lessons', 'Marine biology'], 1, 'Unexamined mental habits surround us constantly like invisible water.', 65],
      ['In his exhausting supermarket checkout scenario, what is our brain’s automatic "default setting"?', ['Feeling peaceful immediately', 'Assuming everyone blocking the aisle or driving an SUV is deliberately ruining OUR evening', 'Singing quietly', 'Helping bag groceries'], 1, 'Exhaustion defaults us straight into petty, self-centered irritation.', 590],
      ['How does shifting perspective gently transform that exact same slow grocery line?', ['Imagining the tired cashier or rushed driver might have spent three sleepless nights caring for a sick parent', 'Switching checkout lanes ten times', 'Leaving the cart behind', 'Complaining to the manager'], 0, 'Choosing generous curiosity over automatic anger liberates your own peace of mind.', 810],
      ['What does Wallace argue is the deepest practical value of a genuine education?', ['Memorizing obscure trivia', 'Learning how to exercise conscious control over what you pay attention to and how you construct meaning', 'Winning dinner debates', 'Earning degrees rapidly'], 1, 'Attention and empathy are daily choices, not passive reflexes.', 1040],
    ],
  ],
  [
    'vid-mr-i26', 'Connecting the Dots: Workplace Resilience After Setbacks', 'Stanford · Steve Jobs', 'B2', 'Career Resilience', 'American (US)', '14:30', 'UF8uR6Z6KLc',
    'Focus closely on Steve Jobs’s second story—being publicly ousted from Apple at thirty—to catch B2 career-recovery vocabulary ("devastating," "beginner’s lightness," "renaissance").',
    'Notice how candid admissions of pain ("It was awful-tasting medicine") make comeback stories deeply persuasive.',
    [['lightness of being a beginner', 'Renewed creative freedom when the heavy pressure of past prestige drops away.', 'Starting fresh restored the lightness of being a beginner again.'], ['keep looking, don’t settle', 'Refusing to stay trapped in unfulfilling work while searching for meaningful craft.', 'He urged graduates to keep looking for work they love and not settle.'], ['silver lining', 'Hidden long-term blessing inside a painful immediate setback.', 'Getting fired turned out to carry an unexpected creative silver lining.']],
    [
      ['How did getting publicly fired from the company he co-founded surprisingly become a turning point?', ['He retired to the beach forever', 'The heaviness of being successful was replaced by the lightness of being a beginner again, launching NeXT and Pixar', 'He stopped building computers', 'He moved into banking'], 1, 'Creative freedom sparked one of the most productive chapters of his career.', 440],
      ['What honest metaphor does he use to describe that painful career setback?', ['A fun holiday', 'Awful-tasting medicine that the patient happened to need', 'A minor scratch', 'An easy puzzle'], 1, 'He doesn’t glamorize the pain while recognizing the long-term growth it forced.', 545],
      ['What advice does he give listeners who haven’t yet discovered work they deeply love?', ['Pick whatever pays fastest and stop searching', 'Keep looking patiently and don’t settle—treat it like matters of the heart', 'Wait for luck silently', 'Copy your parents’ career'], 1, 'Persistent exploration helps adults align craft with real curiosity.', 615],
      ['Why does the third theme—awareness of finite time—help clarify difficult choices?', ['Remembering time is limited strips away fear of embarrassment and traps of living someone else’s life', 'It creates panic', 'It discourages planning', 'It ends ambition'], 0, 'Clarity about mortality cuts through trivial external expectations.', 745],
    ],
  ],
  [
    'vid-mr-i27', 'Listening Across Accents: British Connected Speech in Podcasts', 'BBC Learning English', 'B1', 'Pronunciation & Listening', 'British (UK)', '6:10', '60DxmhYEyHI',
    'Train your B1 ear on authentic unscripted British banter—catching elision, weak forms ("of," "to," "was"), and self-deprecating UK humor.',
    'Notice how British speakers often understate strong feelings ("a bit mortifying," "slightly awkward") for comic effect!',
    [['mortifying', 'Intensely embarrassing in a memorable, cringe-worthy way.', 'Sending a private joke to the whole company chat is truly mortifying.'], ['understatement', 'Deliberately describing something dramatic in calm, mild words.', 'Calling a torrential downpour "a bit damp" is classic British understatement.'], ['cringe', 'Wince inwardly remembering an awkward past moment.', 'I still cringe slightly thinking about my first live Zoom call!']],
    [
      ['When a British speaker describes a huge blunder as "slightly awkward," what do they usually mean?', ['It was barely noticeable', 'It was actually very embarrassing—classic British understatement!', 'They felt proud', 'They forgot it'], 1, 'British conversational English frequently uses mild words for big feelings.', 80],
      ['Why do function words like "to," "of," and "for" almost vanish in fast British banter?', ['Speakers reduce unstressed grammar words to quick schwa /ə/ sounds to keep smooth rhythm', 'They forget grammar', 'Microphones cut them', 'They are silent in spelling'], 0, 'Spotting reduced schwa chunks unlocks effortless real-speed comprehension.', 165],
      ['What does "cringe" mean in casual adult conversation?', ['Smile proudly', 'Wince with secondhand or remembered awkwardness', 'Speak formally', 'Take notes'], 1, 'Everyday English uses "cringe" both as a verb and casual adjective.', 240],
      ['What listening strategy helps when two British hosts laugh and overlap briefly?', ['Pause and rewind every single syllable', 'Stay anchored on stressed content words and follow the overall story arc', 'Give up on natural podcasts', 'Turn captions to another language'], 1, 'Riding stressed nouns and verbs lets your brain fill in quick overlaps smoothly.', 310],
    ],
  ],
  [
    'vid-mr-i28', 'Six Practical Frameworks for Effective Daily Language Systems', 'TED · Lýdia Machová', 'B1', 'Autonomous Learning', 'International', '10:35', 'o_XVt5rdpFY',
    'Dig deeper into polyglot systems: Goldlist/spaced review, scriptorium shadowing, and turning dead commute gaps into automatic English exposure.',
    'Focus on how Lýdia contrasts "method" (what tool you use) against "system" (when it automatically happens every day).',
    [['dead time', 'Short routine gaps like commutes, dishes, or walks ideal for audio practice.', 'Podcasts turn twenty minutes of dead time on the train into effortless input.'], ['spaced repetition', 'Reviewing words right before you would naturally forget them.', 'Spaced repetition doubles vocabulary retention in half the study time.'], ['consistency beats intensity', 'Modest daily habits outperform occasional exhausting cram sessions.', 'In language fluency, consistency beats intensity every single time.']],
    [
      ['Why does Lýdia separate "finding a good method" from "building a daily system"?', ['Even the world’s best method fails unless you schedule a realistic daily slot inside your busy life', 'Systems cost money', 'Methods never work', 'Schedules are only for schools'], 0, 'Linking practice to an existing daily cue (like morning coffee) keeps habits alive.', 390],
      ['How do busy adult polyglots fit study into full-time work weeks?', ['They quit working', 'They attach short audio or reading sessions onto existing daily pockets like commutes or walks', 'They study only on holidays', 'They sleep three hours'], 1, 'Piggybacking onto daily routines removes willpower friction.', 450],
      ['Why does she recommend speaking early even with a modest vocabulary?', ['Speaking immediately reveals exact useful gaps and turns passive words into active fluency', 'Listening isn’t needed', 'Grammar disappears', 'Accents vanish overnight'], 0, 'Early conversation builds real communication muscle rather than textbook stiffness.', 525],
      ['What realistic timeline mindset helps learners avoid quitting in month two?', ['Expecting overnight perfection in two weeks', 'Accepting steady, enjoyable progress over months with genuine patience', 'Measuring only test scores daily', 'Changing apps every Tuesday'], 1, 'Patience turns plateaus into normal stepping stones.', 600],
    ],
  ],
  [
    'vid-mr-i29', 'Brain-Changing Exercise: Translating Science Into Action', 'TED · Wendy Suzuki', 'B1', 'Applied Science', 'American (US)', '13:00', 'BHY0FxzoKZE',
    'Catch precise brain-region vocabulary ("prefrontal cortex," "hippocampus," "neurotransmitters") woven cleanly into an inspiring personal transformation story.',
    'Notice how she explains each technical brain region immediately with an everyday function ("decision-making," "long-term memory").',
    [['prefrontal cortex', 'Front brain region governing focus, planning, and calm decision-making.', 'Regular aerobic exercise strengthens prefrontal cortex focus noticeably.'], ['hippocampus', 'Deep brain structure vital for forming and retrieving long-term memories.', 'Exercise sparks fresh new brain cells inside the hippocampus.'], ['protective reserve', 'Long-term biological cushion keeping cognition resilient as you age.', 'Treating exercise like a 401(k) builds a protective reserve for your brain.']],
    [
      ['What personal wake-up call prompted neuroscientist Wendy Suzuki to change her own research focus?', ['She noticed her own writing focus and memory soared right after starting regular workouts during a busy sabbatical', 'Her lab ran out of microscopes', 'A student challenged her', 'She broke her laptop'], 0, 'Experiencing sharp focus gains firsthand led her to pivot her entire NYU lab.', 235],
      ['Which two brain regions benefit most dramatically from consistent aerobic exercise?', ['Ear canal and optic nerve', 'The prefrontal cortex (focus/decisions) and hippocampus (long-term memory)', 'Only visual centers', 'None'], 1, 'Those exact two regions are also the most vulnerable to aging—making exercise huge protection.', 395],
      ['What financial metaphor does she use to explain long-term brain protection?', ['A credit card bill', 'A supercharged 401(k) retirement savings fund for your brain', 'A lottery ticket', 'A tax return'], 1, 'Each workout deposits durable protective resilience for future decades.', 615],
      ['How long does the immediate focus boost last after one brisk 30-minute workout?', ['About five seconds', 'At least two solid hours of improved reaction time and focus', 'Only while running', 'Two full weeks'], 1, 'A brisk morning walk right before demanding work or study pays off immediately.', 475],
    ],
  ],
  [
    'vid-mr-i30', 'Ten Conversation Traps & How to Fix Them at Work', 'TED · Celeste Headlee', 'B1', 'Workplace Communication', 'American (US)', '11:40', 'R1vskiVDwl4',
    'Revisit Celeste Headlee’s talk through a workplace lens—spotting subtle habits like "equating your experience with theirs" and "repeating yourself" in office chats.',
    'Listen for her crisp rule-breakers ("Don’t pontificate," "Don’t equate your experience with theirs") for instant workplace upgrades.',
    [['pontificate', 'Lecture people dogmatically as if your opinion is the only truth.', 'Meetings stall fast when one speaker starts to pontificate.'], ['equate experiences', 'Hijack someone’s personal story by instantly pivoting back to your own.', 'If a peer shares a tough week, listen first instead of equating it to yours.'], ['enter curious', 'Assume every person you meet knows at least one valuable thing you don’t.', 'Entering every meeting curious transforms routine small talk.']],
    [
      ['Why does Celeste Headlee advise against immediately saying "Oh, the exact same thing happened to ME!" when a colleague shares a setback?', ['Every experience is individual, and jumping straight to your own story shifts the spotlight off them', 'Stories are boring', 'It wastes coffee', 'Colleagues prefer silence'], 0, 'Listening cleanly to their moment first shows genuine empathy.', 415],
      ['What does "don’t pontificate" warn against in discussions?', ['Asking open questions', 'Entering a conversation strictly to lecture without openness to learning anything new', 'Speaking softly', 'Taking notes'], 1, 'Real conversation requires willingness to be surprised and learn.', 165],
      ['Why does repeating the exact same point in slightly different words weaken workplace respect?', ['It sounds condescending and wastes busy teammates’ time', 'People forget after one word', 'It sounds poetic', 'It boosts clarity always'], 0, 'Making your point cleanly once shows poise and respect for listeners.', 545],
      ['What golden mindset summarizes her tenth rule—listen?', ['Listen with the genuine intent to understand rather than merely waiting for your turn to talk', 'Wait silently with your reply rehearsed', 'Check messages discreetly', 'Take over quickly'], 0, 'True listening opens real trust and sharper problem-solving.', 630],
    ],
  ],
  [
    'vid-mr-i31', 'Mastery vs. Dabbling: Extracting Practice Strategy From 20 Hours', 'TEDx · Josh Kaufman', 'B1', 'Adult Skill Mastery', 'American (US)', '10:30', '5MgBikgcWnY',
    'Focus on B1–B2 analytical vocabulary ("deconstruct," "self-correct," "pre-commit," "learning curve") to design sharper self-directed English sprints.',
    'Notice how Josh Kaufman uses the ukulele demo as concrete proof—linking theory directly to observable evidence.',
    [['deconstruct', 'Break a broad goal down into its highest-leverage sub-skills.', 'Deconstruct business English into openings, transitions, and polite pushback.'], ['self-correct', 'Learn just enough fundamentals to spot and fix your own errors while practicing.', 'Recording 60-second voice notes lets you self-correct pacing immediately.'], ['pre-commit', 'Schedule your practice hours in advance so mood never decides for you.', 'Pre-committing twenty hours removes daily negotiation with laziness.']],
    [
      ['Why does Josh Kaufman debunk the misquoted "10,000-hour rule" for everyday learners?', ['10,000 hours applies to reaching world-champion elite performance, NOT becoming comfortably competent in a practical skill', '10,000 hours is too short', 'Practice never works', 'Experts never practice'], 0, 'Misapplying elite Olympic benchmarks scares adults away from learning useful skills.', 135],
      ['What does "learn enough to self-correct" prevent beginners from doing?', ['Practicing endlessly', 'Getting stuck forever reading twenty textbooks before ever actually practicing', 'Listening to audio', 'Asking questions'], 1, 'Grab 3–5 solid resources, spot patterns, and start practicing actively right away.', 290],
      ['What is the #1 real barrier holding busy adults back during the first five hours of learning?', ['Low intelligence', 'Emotional frustration—feeling clumsy and stupid right at the bottom of the learning curve', 'Expensive notebooks', 'Short weekends'], 1, 'Emotional discomfort, not intellect, triggers early quitting.', 440],
      ['How does pre-committing to 20 hours (~45 minutes/day for a month) overcome that emotional barrier?', ['You stay through the awkward first few hours long enough to enjoy real rapid breakthroughs', 'It guarantees instant perfection', 'It skips mistakes', 'It replaces feedback'], 0, 'Once competence kicks in, intrinsic enjoyment takes over naturally.', 560],
    ],
  ],
  [
    'vid-mr-i32', 'Building Lasting Focus in an Age of Hyper-Stimulation', 'TEDx · Chris Bailey', 'B1', 'Attention Management', 'American (US)', '16:15', 'Hu4Yvq-g7_Y',
    'Explore Chris Bailey’s distinction between "hyperfocus" (deep deliberate work) and "scatterfocus" (restorative mind-wandering) in clear, structured North American English.',
    'Listen for how he contrasts "overstimulated brains" vs. "bored brains" to track his central argument effortlessly.',
    [['hyperfocus', 'Deliberately directing 100% of attention onto one meaningful priority.', 'One hour of true hyperfocus beats four hours of fragmented inbox checking.'], ['dopamine loop', 'Compulsive craving for novelty pings, alerts, and endless feeds.', 'Silencing non-human notifications breaks the compulsive dopamine loop.'], ['attentional space', 'The finite working-memory slot your mind can hold cleanly at one time.', 'Cluttering attentional space with three apps shrinks creative depth.']],
    [
      ['Why does our brain keep craving phone checks even when we genuinely want to finish an important project?', ['Constant novelty feeds trigger an easy stimulation bias, making quiet deep work feel temporarily uncomfortable', 'Phones vibrate constantly', 'Work is always impossible', 'Screens improve eyesight'], 0, 'High-stimulation habits raise our boredom threshold until calm tasks feel slow.', 290],
      ['What surprising creative benefit emerged during Chris Bailey’s deliberate boredom experiment?', ['His brain stopped thinking completely', 'Stepping away from screens unlocked his sharpest long-term planning and creative connections ("scatterfocus")', 'He fell asleep standing up', 'He forgot appointments'], 1, 'Uncluttered mental space lets subconscious planning surface naturally.', 620],
      ['What simple daily reset lowers your brain’s overstimulation level?', ['Checking news faster', 'Doing low-stimulation pockets—walking without podcasts, waiting in line without scrolling, eating calmly', 'Adding a second monitor', 'Working at midnight'], 1, 'Allowing normal quiet pockets recalibrates focus for deep reading and study.', 810],
      ['How should you schedule hyperfocus vs. scatterfocus across a workday?', ['Protect clear hyperfocus blocks for demanding output, then use relaxed walks for scatterfocus recharging', 'Multitask both simultaneously', 'Skip breaks entirely', 'Check alerts every five minutes'], 0, 'Alternating intense focus with quiet rest sustains peak clarity.', 900],
    ],
  ],
  [
    'vid-mr-i33', 'Micro-Decisions That Reshape Careers & Habits Over Years', 'TEDx · Stephen Duneier', 'B2', 'Strategic Habits', 'American (US)', '14:30', 'TQMbvJNRpLE',
    'Follow hedge-fund manager and guerrilla artist Stephen Duneier explaining how breaking daunting goals into tiny decision trees removes friction completely.',
    'Listen for his crisp distinction between "resolutions" (vague wishes) and "decisions" (small concrete adjustments to everyday defaults).',
    [['decision tree', 'Mapping each small choice point so the healthy option becomes easiest.', 'Reshaping your evening decision tree beats relying on raw willpower.'], ['marginal gain', 'Small 1–2% process improvement that compounds dramatically over years.', 'Adding ten minutes of daily reading is a classic marginal gain.'], ['frictionless default', 'Setting up your environment so the right habit starts automatically.', 'Leaving an English book on your pillow creates a frictionless default.']],
    [
      ['What surprising range of hobbies did Stephen Duneier accomplish alongside a demanding finance career?', ['Only watching television', 'Learning German, reading 50+ books a year, flying helicopters, and creating huge public art installations', 'Sleeping ten hours daily', 'Working exclusively weekends'], 1, 'He proved ordinary people can pursue rich projects by shrinking each step.', 145],
      ['Why does he say success rarely comes from massive bursts of heroic willpower?', ['Because shrinking tasks down to tiny manageable decisions removes resistance altogether', 'Because willpower doesn’t exist', 'Because hobbies take zero effort', 'Because only rich people learn'], 0, 'Micro-decisions bypass the brain’s dread of giant overwhelming tasks.', 420],
      ['How did he conquer procrastination on huge knitting art installations?', ['He hired fifty helpers', 'He focused strictly on completing a small target number of stitches daily rather than staring at the massive finished scale', 'He knitted nonstop for a week', 'He shrunk the sculpture'], 1, 'Anchoring attention on today’s tiny manageable unit keeps progress steady.', 680],
      ['How can a busy adult apply his decision-tree rule to reaching B2–C1 English?', ['Swap one automatic scroll cue (like morning coffee or commute) directly into a 10-minute lesson', 'Plan a five-hour Sunday cram', 'Buy ten grammar books', 'Wait for vacation'], 0, 'Rewiring one existing daily cue makes fluency automatic.', 790],
    ],
  ],
  [
    'vid-mr-i34', 'Happy Secret to Better Work: Positive Psychology in Action', 'TED · Shawn Achor', 'B1', 'Workplace Performance', 'American (US)', '12:20', 'fLJsdqxnZb0',
    'Catch B1–B2 research vocabulary ("outlier," "dopamine," "productivity," "burnout") while tracking Shawn Achor’s brisk comedic cadence.',
    'Don’t worry if his rapid jokes fly by fast—anchor on his clear empirical numbers (31% productivity lift, 37% higher sales) and five daily habits.',
    [['happiness advantage', 'Measurable boost in intelligence, creativity, and energy when the brain operates in a positive state.', 'Positive mood gives teams a genuine happiness advantage on tough problems.'], ['moving the goalpost', 'Pushing the definition of success further away every time you hit a target.', 'If you keep moving the goalpost, success never brings lasting calm.'], ['lens', 'The mental filter through which your brain interprets daily events.', 'Your daily mental lens shapes workplace satisfaction far more than raw external stats.']],
    [
      ['Why does chasing "I’ll be happy once I get the next promotion" trap high achievers?', ['Every time you hit a goal, your brain immediately moves the goalpost further out', 'Promotions lower pay', 'Offices dislike smiles', 'Work gets easier'], 0, 'Tying happiness strictly to future external milestones delays it forever.', 270],
      ['According to his Harvard and corporate research, what percentage of long-term job success is predicted by IQ alone?', ['About 90%', 'Only roughly 25%—the remaining 75% stems from optimism, social support, and seeing stress as a challenge', 'Exactly 100%', 'Zero percent'], 1, 'Mindset and social support outweigh raw IQ dramatically over a career.', 440],
      ['What measurable workplace gains appear when a brain works in a positive state rather than stressed or neutral?', ['31% higher productivity and sharper diagnostic/creative accuracy', 'Slower decisions', 'Higher error rates', 'More meetings'], 0, 'Dopamine boosts both mood and executive learning centers simultaneously.', 495],
      ['Which simple 2-minute daily practice trains the brain to scan for opportunities first?', ['Complaining on social media', 'Writing three brand-new specific gratitudes daily for twenty-one consecutive days', 'Checking stock charts', 'Skipping lunch'], 1, 'After 21 days, the brain begins noticing positives automatically.', 565],
    ],
  ],
  [
    'vid-mr-i35', 'Bilingualism & Executive Control: Deeper Listening Drill', 'TED-Ed · Mia Nacamulli', 'B1', 'Cognitive Science', 'American (US)', '5:00', 'MMmOLN5zBLY',
    'Re-listen to TED-Ed’s bilingualism breakdown focusing on precise B1–B2 academic terms ("compound," "coordinate," "subordinate," "dorsolateral prefrontal cortex").',
    'Catch the three clean learner profiles—each one is introduced with a distinct everyday family scenario.',
    [['compound bilingual', 'Someone acquiring two languages simultaneously from infancy with shared concepts.', 'Children raised with two languages at home develop compound bilingualism.'], ['coordinate bilingual', 'Someone using two languages in distinct settings, such as English at work and Turkish at home.', 'Many international professionals become strong coordinate bilinguals.'], ['critical period', 'Early childhood window when accent and syntax absorb effortlessly via both hemispheres.', 'Even past the critical period, adults bring sharper analytical strategy to language learning.']],
    [
      ['What distinguishes a "coordinate bilingual" from a "compound bilingual"?', ['Coordinate bilinguals use each language in distinct life contexts (e.g., school vs. home), while compound bilinguals acquire both together from infancy', 'Coordinate bilinguals only read', 'Compound bilinguals forget one language', 'There is no difference'], 0, 'Context separation shapes how each language links to concepts.', 90],
      ['What surprising advantage do adult learners actually hold over toddlers despite starting later?', ['Adults approach grammar and emotional nuance more rationally with less emotional bias', 'Adults never have accents', 'Adults need zero practice', 'Toddlers cannot speak'], 0, 'Adult cognitive maturity aids deliberate analysis and calm cross-cultural judgment.', 195],
      ['How did scientific views of bilingualism shift between the mid-20th century and today?', ['Early flawed views worried it confused children; modern brain scans prove it strengthens executive function and delays cognitive decline', 'Modern science discourages second languages', 'Nothing changed', 'Only music helps brains'], 0, 'Neuroimaging overturned outdated myths completely.', 235],
      ['What practical takeaway encourages adult learners working toward B2–C1?', ['Every active session switching between languages builds lasting mental flexibility and long-term brain resilience', 'Stop trying after age twenty', 'Focus only on spelling', 'Avoid listening'], 0, 'Lifelong language practice keeps executive control sharp.', 275],
    ],
  ],
  [
    'vid-mr-i36', 'Self-Confidence Under Pressure: Coaching Language Analysis', 'TEDx · Dr. Ivan Joseph', 'B1', 'Leadership & Coaching', 'International', '13:15', 'w-HYZv6HzAs',
    'Study how great coaches build resilient teams—catching idiomatic B1–B2 expressions ("brush off criticism," "catch them doing something right," "no-one will believe in you unless you do").',
    'Notice how rhetorical questions ("How do you build that?") guide listeners straight into each practical coaching technique.',
    [['brush off', 'Refuse to let harsh or unfair criticism derail your focus.', 'Learn to brush off unhelpful negativity while keeping useful feedback.'], ['catch someone doing right', 'Actively spot and praise specific good execution rather than only correcting flaws.', 'Managers who catch teammates doing things right build fierce confidence.'], ['affirmation', 'Short, grounded statement reinforcing a skill or standard you are practicing.', 'Grounded daily affirmations steady nerves before tough presentations.']],
    [
      ['What surprising coaching rule does Dr. Ivan Joseph use when recruiting varsity athletes?', ['He picks only the fastest runner regardless of mindset', 'He prioritizes self-confidence alongside skill because confident players persist past tough mistakes', 'He never watches practice', 'He avoids captains'], 1, 'Without self-belief, raw physical talent collapses after one bad play.', 155],
      ['What does "catching people doing something right" look like for a manager or parent?', ['Ignoring mistakes forever', 'Actively praising specific strong habits and effort—not just pointing out errors', 'Giving constant participation trophies', 'Never giving feedback'], 1, 'Specific positive recognition anchors repeatable excellence.', 540],
      ['Why does he say you should keep a small "brag sheet" or praise folder of past thank-you notes?', ['To boast to strangers', 'To reread real proof of your capability on tough days when self-doubt hits hard', 'To ask for loans', 'To decorate walls'], 1, 'Objective reminders from past wins quickly reset shaken confidence.', 430],
      ['How does separating constructive coaching from personal attack help learners grow faster?', ['You extract the useful tip calmly without letting criticism crush your willingness to try again', 'You ignore every teacher', 'You stop practicing aloud', 'You blame accents'], 0, 'Resilient learners welcome specific adjustments without personalizing them.', 680],
    ],
  ],
  [
    'vid-mr-i37', 'Active Recall & Memory Decay: Optimizing Study Schedules', 'TED-Ed · Catharine Young', 'B1', 'Learning Science', 'American (US)', '4:40', 'yOgAbKJGrTA',
    'Revisit memory consolidation with a B1–B2 study-strategy lens, catching precise biological terms ("synapse," "encoding," "retrieval," "chronic stress").',
    'Follow the three-stage pipeline clearly: encoding (taking in) → consolidation (locking in) → retrieval (pulling back out).',
    [['encoding', 'Initial process of converting new sensory input into a mental trace.', 'Focused attention is essential for clean memory encoding.'], ['consolidation', 'Stabilizing fragile new memories into durable long-term storage, largely during sleep.', 'Overnight consolidation turns shaky new words into fluent recall.'], ['retrieval practice', 'Pulling information back out of memory to strengthen the pathway.', 'Quizzing yourself aloud is far stronger retrieval practice than re-reading.']],
    [
      ['What happens physically between neurons when you repeatedly retrieve a newly learned English phrase?', ['Synaptic connections fire together and physically strengthen, making next recall faster', 'Neurons shrink', 'Connections vanish', 'Nothing changes physically'], 0, 'Repeated active retrieval reinforces the neural bridge itself.', 95],
      ['Why does chronic stress quietly sabotage everyday memory recall?', ['Prolonged stress hormones shrink sensitivity inside the hippocampus and block clean retrieval', 'Stress deletes dictionaries', 'Stress boosts memory always', 'Only hunger affects memory'], 0, 'Calm, spaced study protects both encoding and retrieval.', 190],
      ['Which stage of memory breaks down first when you try to read English while scrolling chat alerts?', ['Encoding—divided attention prevents a strong initial trace from forming at all', 'Speaking', 'Handwriting', 'Hearing'], 0, 'Without clean initial attention, consolidation has very little to save.', 60],
      ['What three-step daily loop aligns best with how human memory actually works?', ['Focused phone-free input → quick self-quiz recall → good sleep and spaced review', 'Highlighting pages at 2:00 AM', 'Skimming headlines while texting', 'Passive audio once a month'], 0, 'Encoding + retrieval + sleep-backed spacing yields maximum retention.', 245],
    ],
  ],
  [
    'vid-mr-i38', 'Six-Month Fluency Blueprint: Managing Input, Output & Attitude', 'TEDx · Chris Lonsdale', 'B2', 'Language Acquisition', 'International', '18:20', 'd0yGdNEWdn0',
    'Analyze Chris Lonsdale’s seven concrete actions—including "language parent" partners, direct imagery instead of word-for-word translation, and facial muscle imitation.',
    'Pay close attention to his "language parent" rules—notice how they explain why friendly conversation beats constant harsh grammar correction.',
    [['language parent', 'A patient conversation partner who focuses on understanding your message and echoes natural phrasing gently.', 'A supportive language parent builds speaking courage without interrupting every syllable.'], ['direct linking', 'Connecting a new English word straight to a mental image/feeling instead of translating through your native tongue.', 'Direct linking cuts out slow mental translation lag during live chats.'], ['glue words', 'High-frequency connectors ("although," "actually," "meanwhile") that bind simple phrases into fluent speech.', 'Mastering thirty glue words transforms choppy sentences into smooth stories.']],
    [
      ['What four behaviors define a helpful "language parent" when practicing conversation?', ['Correcting every tiny error mid-sentence', 'Working to understand your meaning, never harshly correcting slips, gently echoing back natural phrasing, and using familiar words', 'Speaking at double speed', 'Assigning textbook worksheets'], 1, 'Gentle natural echoing lets your brain absorb smooth phrasing without freezing in fear.', 810],
      ['Why does Chris Lonsdale encourage watching speakers’ faces and mouths closely?', ['Pronunciation relies on physical facial muscles that mirror naturally when you observe and imitate real speakers', 'To read subtitles', 'To judge emotions only', 'Because audio fails'], 0, 'Speaking is partly a physical athletic skill of tongue, jaw, and lip rhythm.', 645],
      ['What does "direct linking" replace inside your head while speaking English?', ['Slow word-by-word translation back through your first language', 'Listening to podcasts', 'Using gestures', 'Reading stories'], 0, 'Linking words directly to vivid images and emotions accelerates real-time fluency.', 920],
      ['Why do a small set of "glue words" and core verbs unlock surprisingly sophisticated B2 speech?', ['Combining 1,000–3,000 frequent words with smooth connectors covers over 85–95% of everyday communication', 'Rare words are banned', 'Glue words replace nouns', 'Nouns aren’t needed'], 0, 'High-frequency vocabulary plus fluid connectors carries real conversational power.', 490],
    ],
  ],
];

export const MERIDIAN_INTERMEDIATE_LISTENING_B: ListeningVideoLesson[] = buildListening(RAW);
