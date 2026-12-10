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

const RAW: RawVideo[] = [
  [
    'vid-mr-a20', 'Industrial Schooling & Divergent Thinking: Robinson’s Critique', 'TED · Sir Ken Robinson', 'C1', 'Education Philosophy', 'British (UK)', '19:20', 'iG9CE55wbtY',
    'Examine Sir Ken Robinson’s structural critique of academic inflation, disembodied intellect ("living from the neck up"), and why standardization suppresses divergent brilliance.',
    'Listen for his effortless comedic timing—delivering sharp institutional critiques wrapped in dry Liverpool charm so policymakers actually laugh while rethinking dogma.',
    [['academic inflation', 'Gradual devaluation of degrees requiring ever-higher credentials for jobs that once needed far less.', 'Academic inflation forces millions into costly credentials without matching creativity.'], ['disembodied', 'Treating human intelligence as purely abstract headwork divorced from physical craft and arts.', 'Traditional lecture halls treat learners as disembodied brains on transport systems.'], ['divergent intelligence', 'Human capacity to generate multiple unconventional solutions rather than one fixed textbook answer.', 'Real-world innovation relies heavily on dynamic, interactive divergent intelligence.']],
    [
      ['What does Sir Ken Robinson mean by the witty phrase "academic inflation"?', ['Tuition discounts', 'As university degrees proliferate worldwide, jobs that once required a BA now demand an MA or PhD—without automatically lifting real creative capability', 'Longer school bells', 'Shorter textbooks'], 1, 'Credential escalation signals a structural misalignment between industrial diplomas and dynamic economies.', 720],
      ['What three adjectives summarize his richer definition of human intelligence?', ['Fast, uniform, silent', 'Diverse (visual, musical, kinesthetic), dynamic (interactive across fields), and distinct', 'Numerical only', 'Fixed at birth'], 1, 'Treating intelligence strictly as narrow verbal-logical testing leaves vast human talent uncultivated.', 770],
      ['Why does he joke that university professors use their bodies mainly "as a form of transport for their heads"?', ['To satirize how academic institutions prize abstract analysis while neglecting bodily, musical, and artistic intelligence', 'Because campuses are hilly', 'Because professors dislike walking', 'Because gyms are closed'], 0, 'Playful satire illuminates institutional blind spots without alienating scholars.', 580],
      ['How does his British comedic restraint strengthen persuasive policy advocacy?', ['Audiences drop ideological defenses while laughing, letting serious structural critiques sink in deeply', 'Humor hides weak facts', 'Jokes replace arguments', 'Policymakers ignore data'], 0, 'Charming wit opens ears that angry polemics slam shut.', 240],
    ],
  ],
  [
    'vid-mr-a21', 'Paradigm Shifts in Learning: Organic Ecology vs. Linear Reform', 'TED · Sir Ken Robinson', 'C1', 'Systems Reform', 'British (UK)', '17:50', 'r9LelXa3U_I',
    'Compare incremental "reform" against genuine paradigm shifts—exploring Robinson’s critique of linear life paths ("taken-for-granted assumptions") and agricultural ecology.',
    'Track his logical sequence: exposing hidden linear assumptions → diagnosing standardization fatigue → proposing organic ecological conditions.',
    [['tyranny of common sense', 'Unquestioned cultural habits mistaken for immutable laws of nature.', 'Challenging the tyranny of common sense is the prerequisite for systems innovation.'], ['linearity', 'Flawed belief that careers and lives unfold along one predictable straight ladder.', 'Human life is organic and improvisational, never governed by tidy linearity.'], ['custom-fit', 'Tailoring educational paths to learners’ evolving curiosity rather than mass conformity.', 'Digital and mentor-led ecosystems make custom-fit learning genuinely scalable.']],
    [
      ['What hidden assumption does Robinson target with the phrase "the tyranny of common sense"?', ['Ideas like grouping learners strictly by manufacturing date (age) feel "natural" only because we stopped questioning their industrial origin', 'Common sense is always wise', 'Teachers lack training', 'Parents ignore schools'], 0, 'Exposing arbitrary conventions as historical choices opens room for genuine redesign.', 210],
      ['Why does he compare rigid educational reform to "tweaking an outdated fast-food menu"?', ['Improving test-prep efficiency inside a broken standardized model still depletes human curiosity and teacher autonomy', 'Fast food is nutritious', 'Restaurants pay better', 'Menus change weekly'], 0, 'Optimizing the wrong paradigm compounds its flaws rather than fixing them.', 540],
      ['How does his "Death Valley" desert-bloom metaphor conclude the talk powerfully?', ['Even seemingly barren, disengaged learners carry dormant seeds of talent waiting strictly for the right rain of mentorship and curiosity', 'Deserts need concrete', 'Weather stops learning', 'Seeds vanish forever'], 0, 'A poetic closing metaphor shifts blame off "unmotivated" learners onto impoverished conditions.', 960],
      ['How can adult professionals apply his anti-linearity principle to mid-career pivots?', ['Treat skills as organic cross-pollinating branches rather than fearing you ruined a rigid straight ladder', 'Never change industries', 'Discard past experience', 'Wait for permission'], 0, 'Improvisational synthesis turns varied backgrounds into rare interdisciplinary strengths.', 410],
    ],
  ],
  [
    'vid-mr-a22', 'Phenomenology of Consciousness: Jill Bolte Taylor’s Clinical Memoir', 'TED · Jill Bolte Taylor', 'C1', 'Neuroscience & Memoir', 'American (US)', '18:35', 'UyyjU8fzEYU',
    'Analyze how a Harvard-trained neuroanatomist balances clinical precision (arteriovenous malformation, hemorrhage, cortical circuits) with deeply poetic experiential language.',
    'Listen for sudden shifts between crisp anatomical vocabulary and hypnotic sensory rhythm mirroring the two hemispheres themselves.',
    [['hemorrhage', 'Acute bleeding inside brain tissue disrupting localized neural signaling.', 'A left-hemisphere hemorrhage silenced her internal linear chatter within hours.'], ['la lala land', 'Her humorous colloquial shorthand for peaceful right-hemisphere absorption.', 'Playful shorthand humanizes terrifying clinical trauma for general audiences.'], ['circuitry of peace', 'Deliberate neural habit of stepping out of reactive anger into calm spaciousness.', 'Recognizing anger’s ninety-second chemical loop lets you step into steadier circuitry.']],
    [
      ['Why does opening with an actual preserved human brain on stage immediately establish extraordinary rhetorical authority?', ['It grounds abstract talk of consciousness in unmistakable physical biology while signaling her real neuroanatomical expertise', 'It is pure shock value', 'She forgot slides', 'Audiences requested props'], 0, 'Tangible scientific authority earns listener trust for the deeply personal story that follows.', 150],
      ['How did losing her left-hemisphere "inner critic" paradoxically reveal something profoundly freeing?', ['Without constant linear self-judgment and boundary obsession, she experienced deep stillness and interconnected compassion', 'She forgot her mother', 'She spoke faster', 'Math became easier'], 0, 'It highlighted how much everyday suffering is manufactured by overactive anxious inner narration.', 560],
      ['What practical emotional-regulation insight flows from knowing stress-circuit chemicals take roughly ninety seconds to flush if we stop re-triggering them?', ['After ninety seconds of anger or panic, continuing to stew is largely a mental loop we can consciously interrupt', 'Emotions last five days automatically', 'Chemicals never clear', 'Anger is permanent'], 0, 'Distinguishing automatic physiological surge from prolonged mental rumination empowers calm choice.', 980],
      ['What makes her storytelling register uniquely persuasive to both scientists and general listeners?', ['Seamlessly weaving exact clinical neuroanatomy with vivid first-person vulnerability and dry humor', 'Eliminating all medical terms', 'Reading hospital charts flatly', 'Speaking strictly metaphorically'], 0, 'Dual mastery of technical precision and human warmth bridges specialized and public worlds.', 750],
    ],
  ],
  [
    'vid-mr-a23', 'Acoustic Ecology & Vocal Leadership: Julian Treasure Deep Dive', 'TED · Julian Treasure', 'C1', 'Acoustics & Rhetoric', 'British (UK)', '9:55', 'eIho2S0ZahI',
    'Dissect sound consultant Julian Treasure’s taxonomy of vocal presence—register, timbre, prosody, pace, pitch, and volume—plus six physical vocal warm-ups for high-stakes talks.',
    'Shadow his exact demonstration of contrasting chest-register gravitas versus thin nose/throat tension right around minute six.',
    [['chest register', 'Lower, resonant vocal placement associated subconsciously with steadiness and authority.', 'Dropping breathing into the chest register instantly steadies nervous pitch spikes.'], ['dogmatism', 'Confusing personal opinions with absolute, unquestionable facts.', 'Dogmatism triggers immediate listener defensiveness in executive debates.'], ['vocal warm-up', 'Brief physical tongue, lip, and resonance exercises preparing the voice before speaking.', 'Sixty seconds of quiet vocal warm-ups sharpen articulation before client pitches.']],
    [
      ['Why does Julian Treasure classify "dogmatism—the confusion of facts with opinions" among the seven deadly sins of speaking?', ['Presenting debatable viewpoints as absolute truth shuts down dialogue and alienates discerning listeners instantly', 'Opinions are forbidden', 'Facts are boring', 'Debates take too long'], 0, 'Intellectual precision distinguishes verified evidence from reasoned judgment.', 175],
      ['How does dropping from a tense throat voice into a relaxed chest register influence audience perception?', ['Research links deeper, resonant chest-register pacing subconsciously with trustworthiness, calm, and leadership steadiness', 'It makes speech louder only', 'It hides accents completely', 'It removes pauses'], 0, 'Relaxed diaphragmatic resonance communicates authority without raising volume.', 340],
      ['What specific damage does constant "up-talk" (rising pitch at the end of declarative statements) inflict in professional English?', ['It inadvertently turns clear statements into tentative questions, eroding perceived conviction', 'It makes statements sound poetic', 'It improves British accents', 'It clarifies numbers'], 0, 'Reserving upward pitch for genuine questions keeps declarative claims crisp and authoritative.', 405],
      ['Why does he demonstrate six playful vocal warm-ups live with the entire TED auditorium?', ['Physical participation cements kinesthetic muscle memory far faster than passive listening alone', 'To stall for time', 'Because microphones failed', 'To test room acoustics'], 0, 'Active physical engagement converts abstract advice into an immediate pre-meeting ritual.', 515],
    ],
  ],
  [
    'vid-mr-a24', 'Conscious Listening in an Era of Auditory Overload', 'TED · Julian Treasure', 'C1', 'Acoustic Design', 'British (UK)', '7:40', 'cSohjlYQI2A',
    'Examine Julian Treasure’s distinction between passive hearing and active pattern extraction ("making meaning from sound") alongside his critique of noisy modern urban soundscapes.',
    'Notice how cleanly he frames listening through perceptual filters (culture, values, beliefs, expectations) that distort raw speech before it reaches conscious judgment.',
    [['pattern recognition', 'Subconscious filtering that isolates your own name inside a loud cocktail party.', 'Auditory pattern recognition lets brains pull signal out of crowded room noise.'], ['perceptual filter', 'Cultural and emotional lenses that unconsciously color how we interpret another’s tone.', 'Awareness of your own perceptual filters prevents misreading cross-cultural directness.'], ['savory mundane sounds', 'Training auditory sharpness by actively noticing layered everyday ambient textures.', 'Attending to layered cafe acoustics sharpens ear precision for rapid English speech.']],
    [
      ['Why does Julian Treasure say modern societies are quietly "losing our listening"?', ['Recording technology removed the urgency of live recall, urban noise induces auditory fatigue, and polarized media rewards impatience over nuanced attention', 'Human ears are shrinking', 'Podcasts are too quiet', 'Microphones distort vowels'], 0, 'Environmental noise and instant distraction jointly erode attentive human listening.', 115],
      ['What does his "mixer" listening exercise train in a noisy coffee shop or train station?', ['Consciously counting and isolating distinct parallel sound channels (espresso hiss, footsteps, distant banter), sharpening selective auditory precision', 'Ignoring everyone', 'Raising headphone volume', 'Blocking conversation'], 0, 'Active channel separation directly strengthens second-language comprehension in noisy offices.', 235],
      ['How do unconscious perceptual filters create cross-cultural misunderstandings even when two speakers share fluent English?', ['Identical words pass through differing cultural expectations of politeness, directness, and tone—shifting perceived intent dramatically', 'Dictionaries disagree', 'Grammar vanishes', 'Speed doubles'], 0, 'Listening cleanly requires noticing our own interpretive filters alongside literal words.', 165],
      ['Why does he urge teaching conscious listening formally inside schools alongside literacy?', ['Every major conflict—domestic, commercial, and geopolitical—worsens when groups shout past each other instead of receiving meaning accurately', 'Reading is outdated', 'Music needs silence', 'Exams need audio'], 0, 'Listening is a trainable civic skill, not an automatic biological reflex.', 415],
    ],
  ],
  [
    'vid-mr-a25', 'Golden Circle Rhetoric: Strategic Positioning & Diffusion Curves', 'TED · Simon Sinek', 'C1', 'Marketing Strategy', 'American (US)', '18:00', 'qp0HIF3SfI4',
    'Analyze Everett Rogers’s Law of Diffusion of Innovation inside Sinek’s talk—examining the 15–18% tipping-point chasm separating early adopters from the pragmatic majority.',
    'Notice how Sinek smoothly bridges neurobiology (limbic brain), aviation history (Wright brothers), and innovation economics (chasm tipping point) into one unified thesis.',
    [['law of diffusion', 'Sociological curve mapping how new ideas spread from innovators (2.5%) and early adopters (13.5%) to the mainstream.', 'Crossing the 15% diffusion tipping point requires winning true believers first.'], ['chasm', 'Stubborn adoption gap between visionary early adopters and risk-averse mainstream buyers.', 'Discounting features alone rarely bridges the early-majority chasm.'], ['manipulation vs. inspiration', 'Short-term price promos and fear tactics versus durable purpose-led loyalty.', 'Price cuts manipulate transactions, whereas clarity of purpose builds lasting loyalty.']],
    [
      ['Why does Simon Sinek argue that discounting, fear tactics, and flashy features count as "manipulation" rather than genuine loyalty?', ['They trigger one-off transactions that evaporate the moment a competitor undercuts price by five percent', 'Discounts are illegal', 'Features never work', 'Marketing is pointless'], 0, 'Manipulations buy short-term volume at the cost of margin and lasting trust.', 290],
      ['What exact market-penetration threshold does the Law of Diffusion identify as the tipping point into mass-market adoption?', ['Roughly 15% to 18% market penetration—winning innovators and early adopters who champion the product voluntarily', '50% upfront', '2% only', '90% minimum'], 0, 'The early majority waits patiently until trusted early adopters prove the idea in the wild.', 710],
      ['Why did TiVo struggle commercially despite boasting superior engineering specs and generous funding?', ['They pitched strictly WHAT the gadget did ("pauses live TV") rather than WHY it mattered to freedom-loving early adopters', 'The remote broke', 'Television vanished', 'They had no engineers'], 0, 'Feature lists fail to convert skeptical mainstream buyers when purpose is missing.', 810],
      ['How does Dr. Martin Luther King Jr.’s "I Have a Dream" speech illustrate Sinek’s closing thesis?', ['He gave an "I have a dream" speech—uniting 250,000 people around shared conviction—rather than an "I have a twelve-point operational plan" speech', 'He avoided policy completely', 'He spoke briefly only', 'He used slides'], 0, 'Purpose mobilizes human commitment; operational plans serve that vision afterward.', 955],
    ],
  ],
  [
    'vid-mr-a26', 'Grit, Deliberate Practice & Structural Equity (C1 Critical Seminar)', 'TED · Angela Lee Duckworth', 'C1', 'Education & Psychology', 'American (US)', '6:12', 'H14bBuluwB8',
    'Examine Angela Duckworth’s concise empirical delivery alongside a nuanced C1 critical perspective: how grit interacts with systemic resources and why perseverance thrives inside supportive environments.',
    'Notice how cleanly Duckworth compresses seven years of multi-institutional fieldwork into six razor-sharp minutes—model C1 executive brevity.',
    [['predictive validity', 'How accurately a measured trait forecasts real-world outcomes years later.', 'Grit showed stronger predictive validity than IQ across tough persistence settings.'], ['structural context', 'Material, mentoring, and safety conditions that allow individual perseverance to flourish.', 'Balanced policy pairs personal grit with equitable structural context.'], ['concision', 'Delivering rigorous empirical findings crisply without wasting a single sentence.', 'Duckworth’s six-minute arc models extraordinary rhetorical concision.']],
    [
      ['What makes Duckworth’s six-minute talk a masterclass in C1 executive brevity?', ['Opening immediately with a crisp personal puzzle, citing four diverse real-world datasets cleanly, and closing honestly with what science STILL doesn’t know', 'Using fifty slides', 'Speaking rapidly without pauses', 'Listing footnotes aloud'], 0, 'Honest limits ("to be honest, we don’t know enough yet") elevate scientific maturity.', 290],
      ['Why is Duckworth’s candid admission that "we still know surprisingly little about how to build grit" rhetorically powerful?', ['It distinguishes rigorous empirical science from overconfident self-help gimmicks', 'It weakens her data', 'It ends research', 'It doubts students'], 0, 'Acknowledging open research frontiers builds immediate credibility with critical listeners.', 265],
      ['What thoughtful C1 nuance do educational sociologists add alongside individual grit?', ['Individual perseverance matters deeply, yet works best when paired with equitable nutrition, safe schools, and quality mentoring rather than blaming under-resourced students', 'Effort never matters', 'Mentors aren’t needed', 'IQ determines all'], 0, 'Mature C1 analysis synthesizes personal agency with structural support cleanly.', 325],
      ['How does Carol Dweck’s growth mindset complement grit in adult language mastery?', ['Seeing fluency plateaus as temporary wiring stages—rather than fixed ceilings—keeps daily persistence energized', 'It replaces practice', 'It removes goals', 'It guarantees overnight accents'], 0, 'Mindset fuels the steady long-term stamina that grit measures.', 340],
    ],
  ],
  [
    'vid-mr-a27', 'Imposter Phenomenon & Institutional Belonging (C1 Analysis)', 'TED-Ed · Elizabeth Cox', 'C1', 'Organizational Culture', 'American (US)', '4:15', 'ZQUxL4Jm1Lo',
    'Analyze the origins of the term "imposter phenomenon" (Clance & Imes, 1978) and examine how transparent workplace cultures prevent underrepresented talent from internalizing structural friction as personal inadequacy.',
    'Listen carefully for subtle distinctions between "self-doubt as individual flaw" versus "situational response to unfamiliar environments."',
    [['imposter phenomenon', 'Original clinical term coined by psychologists Pauline Clance and Suzanne Imes in 1978.', 'Calling it a phenomenon rather than a syndrome avoids pathologizing normal self-doubt.'], ['attribution error', 'Crediting genuine hard-earned wins to luck while blaming any minor slip on permanent incompetence.', 'Imposter feelings thrive on an asymmetric personal attribution error.'], ['transparent onboarding', 'Explicitly sharing norms and candid early-career struggles so newcomers calibrate accurately.', 'Transparent onboarding dismantles pluralistic ignorance within weeks.']],
    [
      ['What asymmetric "attribution error" characterizes imposter feelings?', ['Dismissing real achievements as mere luck or timing while treating normal learning slips as decisive proof of fraud', 'Taking too much credit', 'Blaming teammates constantly', 'Forgetting successes'], 0, 'Asymmetric self-judgment hides objective evidence of competence.', 65],
      ['Why did psychologists originally prefer "imposter phenomenon" over "syndrome"?', ['To frame it as a widespread, understandable psychological experience triggered by demanding transitions rather than a medical disorder', 'Syndrome was misspelled', 'It sounded shorter', 'Clinicians banned it'], 0, 'Normalizing the experience removes secondary shame immediately.', 35],
      ['Why can institutional culture intensify imposter feelings for newcomers or underrepresented professionals?', ['When subtle unwritten norms stay opaque and leaders only broadcast polished wins, newcomers mistake environmental ambiguity for personal deficiency', 'New hires dislike feedback', 'Standards are too low', 'Mentors talk too much'], 0, 'Explicit feedback and visible leadership candor cure situational imposter drift.', 155],
      ['What disciplined cognitive habit counters imposter spirals before a big C1 presentation?', ['Auditing objective evidence of preparation and treating live Q&A as shared inquiry rather than a courtroom unmasking', 'Hiding notes completely', 'Refusing promotions', 'Comparing yourself to veterans silently'], 0, 'Grounding in concrete preparation and curiosity dissolves defensive perfectionism.', 220],
    ],
  ],
  [
    'vid-mr-a28', 'Nonverbal Presence, Embodiment & Replication Nuance (C1 Seminar)', 'TED · Amy Cuddy', 'C1', 'Critical Psychology', 'American (US)', '20:40', 'Ks-_Mh1QhMc',
    'Practice advanced C1 scientific literacy: appreciating Amy Cuddy’s moving narrative on overcoming trauma and owning personal presence while understanding how subsequent replication studies refined hormone vs. subjective-confidence claims.',
    'Listen closely to her closing personal story—notice how shifting from lab slides to candid personal struggle transforms the emotional temperature of the room.',
    [['embodied cognition', 'Research exploring how physical posture and breathing subtly influence subjective alertness and confidence.', 'Relaxed upright posture supports embodied cognition before tough conversations.'], ['scientific self-correction', 'Ongoing process where later replications refine which parts of an earlier finding replicate robustly.', 'Subjective confidence gains from open posture proved far steadier than short-term hormone spikes.'], ['fake it till you become it', 'Acting calmly into a new professional role until genuine competence and belonging catch up.', 'Stepping steadily into leadership duties turns "fake it" into authentic mastery.']],
    [
      ['How does Amy Cuddy refine the familiar cliché "fake it till you make it" into a deeper psychological insight?', ['Changing it to "fake it till you BECOME it"—acting steadily into a demanding role until genuine internalized confidence takes root', 'Telling people to lie on resumes', 'Avoiding interviews', 'Skipping preparation'], 1, 'She shifts the focus from outward deception to authentic gradual self-transformation.', 920],
      ['How do modern psychology replications Nuance her original 2012 posture claims cleanly?', ['While sharp rapid hormone shifts didn’t replicate consistently across larger trials, subjective feelings of calm confidence and vocal ease from open posture remain practical tools', 'Posture has zero effect on breathing', 'Everything replicated 100%', 'Interviews don’t need presence'], 0, 'C1 scientific literacy separates valuable behavioral habits from contested biomarker claims.', 610],
      ['Why did her closing anecdote about recovering from a severe head injury resonate so deeply with listeners worldwide?', ['It reframed confidence not as glossy arrogance, but as quiet hard-won perseverance after genuine vulnerability and doubt', 'It introduced new lab metrics', 'It advertised a university', 'It criticized medicine'], 0, 'Authentic struggle turns abstract advice into lived human credibility.', 1080],
      ['What immediate physical habit reliably steadies spoken English before a high-stakes meeting?', ['Uncurling from phone hunch, dropping shoulders, and taking three slow diaphragmatic breaths so your voice projects warmly', 'Staring at the ceiling', 'Holding breath tightly', 'Speaking twice as loudly'], 0, 'Open thoracic posture physically frees vocal resonance and calms adrenaline.', 740],
    ],
  ],
  [
    'vid-mr-a29', 'Temporal Discounting & Self-Control: Tim Urban’s Talk (C1 Lens)', 'TED · Tim Urban', 'C1', 'Behavioral Economics', 'American (US)', '14:00', 'arj7oStGLkU',
    'Connect Tim Urban’s comedic characters directly to behavioral-economics concepts—hyperbolic discounting, present bias, and commitment devices—for sophisticated C1 discussion.',
    'Notice how translating heavy academic jargon ("hyperbolic temporal discounting") into a cartoon monkey demonstrates elite science-communication craft.',
    [['hyperbolic discounting', 'Tendency to value immediate trivial pleasure disproportionately over far larger future rewards.', 'The Instant Gratification Monkey personifies classic hyperbolic discounting.'], ['commitment device', 'Voluntary external deadline or public pledge engineered to activate accountability on self-directed goals.', 'Booking an official exam date serves as an effective commitment device.'], ['chronic drift', 'Quiet postponement of meaningful non-urgent goals across years without ever feeling an emergency.', 'Deadline-free ambitions like health or writing suffer most from silent chronic drift.']],
    [
      ['What behavioral-economics concept does the "Instant Gratification Monkey" vividly personify?', ['Hyperbolic temporal discounting—overweighting effortless immediate comfort relative to meaningful future payoffs', 'Inflation hedging', 'Supply-chain friction', 'Risk aversion'], 0, 'Anthropomorphizing cognitive bias makes it instantly recognizable mid-distraction.', 210],
      ['Why does Tim Urban’s pivot from hilarious college-paper jokes to quiet reflection on "life’s deadline-free goals" land with such unexpected emotional gravity?', ['Laughing first disarms readers, making the sudden realization about postponed dreams, health, and aging parents hit home deeply', 'He ran out of cartoons', 'The audience grew tired', 'College papers aren’t funny'], 0, 'Comedic setup followed by genuine existential pivot is classic C2 rhetorical mastery.', 665],
      ['How can self-directed adults manufacture a healthy "Panic Monster" for open-ended goals like C1 fluency?', ['Installing voluntary commitment devices—weekly speaking clubs, scheduled mock exams, or public accountability partners', 'Waiting for crises', 'Deleting calendars', 'Avoiding structure'], 0, 'Externalizing milestones bridges the gap where natural deadlines don’t exist.', 740],
      ['Why is translating abstract theory into visual metaphor so valuable in C1 workplace communication?', ['Shared vivid language ("Dark Playground," "Panic Monster") lets teams diagnose awkward habits with humor rather than guilt', 'Metaphors hide errors', 'Visuals replace strategy', 'Adults dislike numbers'], 0, 'Memorable shared metaphors turn silent friction into constructive action.', 370],
    ],
  ],
  [
    'vid-mr-a30', 'Positive Psychology & Explanatory Style: Shawn Achor Audit', 'TED · Shawn Achor', 'C1', 'Organizational Psychology', 'American (US)', '12:20', 'fLJsdqxnZb0',
    'Examine how explanatory style ("how your brain processes reality") predicts resilience alongside C1 critical nuance distinguishing authentic optimism from forced toxic positivity.',
    'Listen closely to his rapid-fire comedic pacing—a great workout for catching connected American speech at 190+ words per minute!',
    [['explanatory style', 'Habitual way a person interprets setbacks—as temporary and solvable versus permanent and global.', 'Optimistic explanatory style predicts rapid career recovery after setbacks.'], ['outlier', 'Data point far above or below average often ignored when studies focus strictly on the mean.', 'Studying positive outliers reveals habits that lift the entire group average.'], ['hedonic treadmill', 'Tendency for excitement from material upgrades or raises to fade rapidly back to baseline.', 'Chasing external milestones alone traps professionals on the hedonic treadmill.']],
    [
      ['Why does Shawn Achor critique traditional psychology’s obsession with strictly studying the statistical average?', ['Modeling solely toward the average explains mediocrity, whereas studying resilient positive outliers reveals actionable habits that lift everyone upward', 'Averages are mathematically wrong', 'Outliers are always rich', 'Statistics are useless'], 0, 'Positive-outlier analysis complements clinical deficit models cleanly.', 140],
      ['What behavioral trap does "moving the goalpost after every promotion" share with the hedonic treadmill?', ['External achievements deliver only brief adaptation spikes unless internal attention and gratitude habits shift concurrently', 'Promotions lower skills', 'Goals should be abandoned', 'Salaries cause stress'], 0, 'Lasting well-being requires decoupling daily presence from endless future conditions.', 295],
      ['How does a nuanced C1 perspective distinguish Shawn Achor’s evidence-backed optimism from shallow "toxic positivity"?', ['Evidence-backed optimism acknowledges real hardship honestly while training attention toward agency and support—never denying legitimate grief or injustice', 'Both deny all negative feelings', 'Optimism forbids critique', 'Hardship is imaginary'], 0, 'Realistic optimism pairs clear-eyed honesty with constructive forward habits.', 470],
      ['Why is shadowing a brisk 190-WPM speaker like Shawn Achor valuable at C1?', ['It trains your auditory parser to process fast native linking, punchy irony, and rapid clause transitions effortlessly', 'Fast speech is always better', 'Slow speakers are boring', 'Pauses disappear'], 0, 'Exposure to rapid natural tempo makes normal business meetings feel relaxed and clear.', 350],
    ],
  ],
  [
    'vid-mr-a31', 'Attention Economy & Deliberate Boredom: Chris Bailey C1 Lens', 'TEDx · Chris Bailey', 'C1', 'Cognitive Productivity', 'American (US)', '16:15', 'Hu4Yvq-g7_Y',
    'Connect Chris Bailey’s dopamine-baseline experiments to deep-work economics—examining how overstimulation erodes long-horizon thinking and reading stamina.',
    'Track his exact distinction between "attentional novelty bias" and "restorative default-mode wandering" for rich C1 workplace vocabulary.',
    [['novelty bias', 'Brain’s evolutionary reward for scanning fresh alerts even when they hold zero long-term value.', 'Algorithmic feeds exploit novelty bias to fracture deep reading stamina.'], ['default mode network', 'Brain circuits active during unstimulated rest that synthesize memory, empathy, and future planning.', 'Quiet phone-free walks activate the default mode network for creative synthesis.'], ['stimulation baseline', 'Habitual level of rapid sensory input your brain expects before feeling restless.', 'Lowering your daily stimulation baseline makes dense analytical reading enjoyable again.']],
    [
      ['What paradox did Chris Bailey uncover when intentionally spending thirty days in a low-stimulation "boredom" experiment?', ['Once initial restlessness subsided, his reading stamina soared and his brain spontaneously generated far richer long-term strategic plans', 'He lost all creativity', 'Productivity collapsed', 'Sleep deteriorated'], 0, 'Lowering hyper-stimulation restores depth and proactive strategic thinking.', 680],
      ['Why does checking messages during tiny micro-waits (elevators, coffee lines) quietly carry a steeper cognitive cost than people assume?', ['It extinguishes the exact quiet default-mode pauses where the brain consolidates memory and synthesizes ideas', 'Elevators lose signal', 'Batteries drain faster', 'Typing hurts thumbs'], 0, 'Eliminating every quiet gap leaves the executive brain permanently clogged.', 510],
      ['How does novelty bias distort everyday workplace prioritization?', ['Workers chase crisp urgent pings that deliver tiny dopamine hits while deferring slow, high-value strategic memos', 'Urgent emails are always most valuable', 'Memos require no focus', 'Teams dislike clarity'], 0, 'Distinguishing loud novelty from genuine strategic leverage defines senior execution.', 335],
      ['What institutional habit helps entire engineering or editorial teams reclaim deep attention?', ['Protected meeting-free focus blocks paired with explicit asynchronous response norms rather than instant-reply culture', 'Banning computers', 'Working solo permanently', 'Eliminating email'], 0, 'Individual willpower thrives when reinforced by calm team norms.', 860],
    ],
  ],
  [
    'vid-mr-a32', 'Marginal Decision Architecture: Stephen Duneier’s C1 Case Study', 'TEDx · Stephen Duneier', 'C1', 'Behavioral Design', 'American (US)', '14:30', 'TQMbvJNRpLE',
    'Examine institutional-investor Stephen Duneier’s crisp decision-tree framework—showing how reducing activation energy by 90% turns ambitious multi-year projects into effortless daily loops.',
    'Listen for his subtle Wall Street analytical cadence applied playfully to knitting, languages, and aviation.',
    [['activation energy', 'Initial psychological friction required just to start a demanding task.', 'Lowering activation energy to five minutes eliminates procrastination cleanly.'], ['expected value', 'Probability-weighted long-term payoff of a small consistent habit.', 'Daily 15-minute language compounding carries extraordinary career expected value.'], ['scope paralysis', 'Freezing completely when staring at the massive finished scale of a multi-year goal.', 'Chunking ambitious crafts into tiny daily units cures scope paralysis.']],
    [
      ['What cognitive illusion causes ambitious adults to abandon big creative projects before week three?', ['Staring simultaneously at the monumental final output instead of isolating today’s effortless micro-decision', 'Lack of intelligence', 'Too much spare time', 'Low interest'], 0, 'Scope paralysis vanishes once you redesign only the next tiny decision.', 380],
      ['How did Duneier apply portfolio risk thinking to learning German and earning a helicopter license simultaneously?', ['By engineering zero-friction daily environment defaults rather than relying on sporadic bursts of weekend heroics', 'By sleeping four hours', 'By quitting finance', 'By paying tutors nonstop'], 0, 'Reliable environmental defaults scale across multiple ambitions calmly.', 540],
      ['Why does he argue that ambitious goals and everyday habits differ in scale, NOT in underlying decision mechanics?', ['Every extraordinary accomplishment—from language fluency to public art—is simply a long chain of ordinary five-minute choices executed consistently', 'Big goals require miracles', 'Habits never compound', 'Luck drives everything'], 0, 'Demystifying mastery shifts focus straight onto controllable daily choices.', 720],
      ['What sharp C1 operational lesson translates directly to managing complex multi-quarter company projects?', ['Break daunting annual roadmaps into crisp, unintimidating weekly decision gates with unmistakable small owners', 'Hide long-term goals', 'Work only before deadlines', 'Avoid breaking down scope'], 0, 'Small predictable cadence outperforms chaotic last-minute crunches.', 810],
    ],
  ],
  [
    'vid-mr-a33', 'Applied Neurobiology of Exercise & Cognitive Reserve', 'TED · Wendy Suzuki', 'C1', 'Preventive Neurology', 'American (US)', '13:00', 'BHY0FxzoKZE',
    'Examine neuroscientist Wendy Suzuki’s discussion of neurogenesis, long-term cognitive reserve against neurodegenerative decline, and shifting academic research priorities.',
    'Notice her vivid rhetorical transition from dry laboratory neuroanatomy into live interactive movement—classic audience-state mastery.',
    [['neurogenesis', 'Growth of brand-new neurons inside the adult hippocampus stimulated by aerobic activity.', 'Consistent aerobic movement actively stimulates adult hippocampal neurogenesis.'], ['cognitive reserve', 'Structural neural resilience delaying clinical onset of age-related memory decline.', 'Decades of aerobic fitness and bilingualism both expand lifelong cognitive reserve.'], ['translational science', 'Bridging bench-level neurobiology directly into practical public-health prescriptions.', 'Translational science converts lab breakthroughs into clear everyday habits.']],
    [
      ['Why does Wendy Suzuki describe aerobic exercise as building a "protective buffer" rather than claiming it guarantees immunity from aging diseases?', ['Scientific rigor: enlarged prefrontal and hippocampal volume delays and buffers decline dramatically without making overstated miracle cures', 'Exercise has tiny effects', 'Aging stops completely', 'Only youth benefit'], 0, 'Careful framing ("protective buffer") exemplifies responsible public-science communication.', 625],
      ['What specific neurotransmitter trio surges acutely right after a single brisk 30-minute workout?', ['Dopamine, serotonin, and noradrenaline—lifting mood, attention, and executive reaction speed for hours', 'Melatonin only', 'Cortisol alone', 'Insulin'], 0, 'That acute biochemical boost makes morning movement an immediate study and work enhancer.', 290],
      ['How does combining aerobic exercise with active adult language learning create a rare cognitive synergy?', ['Exercise primes hippocampal neurogenesis and blood flow, while demanding bilingual retrieval wires and retains those fresh pathways', 'They cancel each other out', 'Exercise replaces reading', 'Listening stops movement'], 0, 'Physical vitality and intellectual challenge reinforce each other biologically.', 510],
      ['Why did leading the entire TED audience in a sixty-second seated movement drill strengthen her message?', ['Experiencing an instant pulse and energy lift live on site validated her neurobiology claim somatically', 'To fill extra minutes', 'To test chairs', 'To wake sleeping guests'], 0, 'Experiential proof anchors intellectual claims far deeper than slides alone.', 695],
    ],
  ],
  [
    'vid-mr-a34', 'Conversational Discipline & Civic Polarity (Celeste Headlee C1)', 'TED · Celeste Headlee', 'C1', 'Civic Discourse', 'American (US)', '11:40', 'R1vskiVDwl4',
    'Connect public-radio journalist Celeste Headlee’s ten conversational rules to modern civic polarization—examining why curiosity outperforms debate-club point-scoring.',
    'Listen for her crisp journalistic ethos ("Assume you have something to learn")—a sharp C1 framework for difficult cross-cultural or political conversations.',
    [['intellectual humility', 'Entering every dialogue genuinely prepared to discover nuance you hadn’t considered.', 'Intellectual humility turns ideological standoffs into real conversation.'], ['conversational narcissism', 'Steering every topic compulsively back onto your own anecdotes and credentials.', 'Resisting conversational narcissism makes colleagues feel genuinely heard.'], ['active presence', 'Listening without silently rehearsing your next witty rebuttal.', 'Active presence catches subtle emotional cues that distracted listeners miss.']],
    [
      ['Why does Celeste Headlee open by noting that modern public discourse feels increasingly polarized and brittle?', ['Because people increasingly treat conversations as tribal arenas to lecture or win rather than opportunities to learn from another human life', 'Because radios vanished', 'Because vocabulary shrank', 'Because phones broke'], 0, 'Replacing curiosity with performance hollows out civic dialogue.', 70],
      ['What journalistic interviewing craft underpins her rule on asking strictly open-ended questions?', ['Journalists avoid loading questions with pre-baked adjectives ("Were you terrified?") so interviewees choose the exact emotional truth themselves', 'Closed questions are illegal', 'Interviews must last hours', 'Open questions avoid facts'], 0, 'Neutral open phrasing uncovers far richer, less biased human testimony.', 245],
      ['Why does letting a clever thought "go right out of your head" while someone else speaks actually elevate your intelligence in the room?', ['Clinging to a rehearsed remark forces you to stop listening halfway through, making your eventual comment sound tone-deaf and disconnected', 'Clever thoughts are bad', 'Silence wins meetings', 'Memory never helps'], 0, 'True responsiveness to what was just said signals sharper command than pre-canned lines.', 340],
      ['How does her closing maxim—"Be prepared to be amazed"—reframe everyday professional networking?', ['Treating every unfamiliar colleague as holding hard-won perspective turns transactional small talk into genuine discovery', 'Exaggerate reactions', 'Avoid serious topics', 'Talk exclusively about hobbies'], 0, 'Authentic curiosity creates effortless, memorable rapport across cultures.', 665],
    ],
  ],
  [
    'vid-mr-a35', 'Gratitude, Hedonic Adaptation & Evolutionary Psychology', 'Kurzgesagt – In a Nutshell', 'C1', 'Cognitive Science', 'International', '10:05', 'WPPPFqsECz0',
    'Analyze Kurzgesagt’s crisp evolutionary-psychology framing explaining why human ancestors evolved restless dissatisfaction—and how deliberate gratitude recalibrates modern well-being.',
    'Notice how clear structural signposting and crisp British-international enunciation turn dense neuroscience into effortless C1 listening.',
    [['evolutionary mismatch', 'Ancient survival instincts (restless threat-scanning) misfiring inside safe, abundant modern life.', 'Chronic dissatisfaction stems partly from an evolutionary mismatch.'], ['negativity bias', 'Brain’s built-in tendency to weigh threats and slights far heavier than equal everyday comforts.', 'Deliberate gratitude practices gently counterbalance natural negativity bias.'], ['social glue', 'Reciprocal appreciation that strengthens cooperative trust across ancient and modern communities.', 'Gratitude evolved as powerful social glue binding human groups together.']],
    [
      ['From an evolutionary standpoint, why did human brains NOT evolve to feel effortlessly satisfied all the time?', ['Mild restlessness drove ancestors to keep foraging, innovating, and anticipating winter shortages—survival favored vigilance over perpetual bliss', 'Ancestors lacked food', 'Happiness harmed health', 'Brains couldn’t rest'], 0, 'Restlessness aided survival in scarcity yet breeds chronic anxiety in modern abundance.', 135],
      ['How did gratitude evolve functionally inside cooperative human tribes?', ['As an emotional signal reinforcing reciprocal trust, alliance-building, and shared generosity across kin and neighbors', 'As formal manners only', 'To weaken tribes', 'Purely by accident'], 0, 'Gratitude rewarded reliable cooperation and built durable social safety nets.', 310],
      ['Why do scientists suggest keeping a gratitude journal just one to three times weekly rather than forcing robotic daily lists?', ['Keeping it fresh and specific prevents it from turning into a numb mechanical chore, preserving real emotional resonance', 'Paper is expensive', 'Daily habits fail always', 'Weekly lists are shorter'], 0, 'Specific, heartfelt reflection rewires attention far better than stale repetition.', 485],
      ['What C1 stylistic strength makes Kurzgesagt scripts ideal models for analytical essays?', ['Pairing vivid evolutionary-science mechanisms with warm, jargon-free human empathy and zero preachiness', 'Using dense Latin jargon', 'Rushing transitions', 'Avoiding examples'], 0, 'Clear causal narrative + warmth keeps complex arguments compelling.', 560],
    ],
  ],
  [
    'vid-mr-a36', 'Acquiring Complex Skills: Adult Metacognition & 20-Hour Sprints', 'TEDx · Josh Kaufman', 'C1', 'Metacognition', 'American (US)', '10:30', '5MgBikgcWnY',
    'Critically synthesize Josh Kaufman’s rapid-acquisition sprint with Anders Ericsson’s deliberate practice—pinpointing exactly where 20-hour functional fluency ends and 10,000-hour elite craft begins.',
    'Notice how Kaufman uses the classic Pareto-like steepest-curve visual to explain why the first 20 focused hours deliver dramatic visible leaps.',
    [['diminishing marginal returns', 'Steepest skill jump occurs early, while elite top-1% polish demands exponentially more hours.', 'Understanding early steep returns motivates busy adults to start new crafts boldly.'], ['Pareto deconstruction', 'Isolating the vital 20% of sub-skills that unlock 80% of real-world performance.', 'Pareto deconstruction focuses English practice on core high-frequency patterns first.'], ['ego barrier', 'Adult discomfort with looking visibly amateurish in front of peers.', 'Clearing the emotional ego barrier is the true secret of rapid adult skill acquisition.']],
    [
      ['How do Josh Kaufman’s 20-hour framework and Anders Ericsson’s 10,000-hour expertise research actually complement rather than contradict each other?', ['20 focused hours captures the steep early curve from clueless to functionally competent, whereas 10,000 hours applies strictly to world-champion elite mastery', 'One of them is totally false', 'Both require ten years', 'Neither uses practice'], 0, 'Distinguishing functional competence from Olympic mastery keeps adult learning goals realistic and energizing.', 175],
      ['What is the exact cognitive function of Kaufman’s "four-chord ukulele" demonstration?', ['It proves Pareto deconstruction live: isolating four high-frequency chords unlocks hundreds of recognizable songs rapidly', 'It proves music is easy', 'It sells instruments', 'It mocks classical musicians'], 0, 'High-leverage core building blocks create rapid motivating momentum.', 495],
      ['Why do highly accomplished professionals often struggle MORE with the ego barrier when starting a new language than teenagers?', ['Adults accustomed to senior competence feel intense discomfort sounding clumsy—causing them to over-research instead of practicing aloud', 'Adults have poor hearing', 'Teenagers never feel shy', 'Adults lack books'], 0, 'Naming the ego barrier calmly lets adults laugh off early clumsiness and accelerate fast.', 435],
      ['How can a C1 learner apply a 20-hour sprint to a targeted advanced skill?', ['Dedicate 45 focused minutes daily for a month strictly to one crisp bottleneck—such as diplomatic meeting pushback or British connected speech', 'Skim random videos passively', 'Read one novel slowly', 'Avoid recording yourself'], 0, 'Hyper-targeted 20-hour sprints produce dramatic breakthroughs even at advanced levels.', 570],
    ],
  ],
  [
    'vid-mr-a37', 'Interpersonal Coaching Rhetoric: Dr. Ivan Joseph’s Leadership Lens', 'TEDx · Dr. Ivan Joseph', 'C1', 'Leadership Rhetoric', 'International', '13:15', 'w-HYZv6HzAs',
    'Analyze how high-performing coaches cultivate psychological resilience through deliberate rehearsal, curated feedback environments, and explicit identity-affirming language.',
    'Notice his warm, rhythmic rhetorical repetitions and heartfelt family story showing how feedback shapes identity far beyond athletics.',
    [['curated feedback loop', 'Seeking sharp, growth-oriented coaching while shielding confidence from destructive cynicism.', 'High performers build a curated feedback loop rather than absorbing random hostility.'], ['identity-affirming praise', 'Specific recognition anchoring someone’s sense of competence and effort.', 'Catching teammates doing things right builds durable identity-affirming confidence.'], ['earned resilience', 'Steadiness forged through surviving tough setbacks with persistence rather than fragile hype.', 'Earned resilience outlasts temporary motivational speeches.']],
    [
      ['What nuanced boundary does Dr. Ivan Joseph draw regarding outside criticism and feedback?', ['Welcome candid, constructive coaching from people invested in your growth, while deliberately tuning out cynical naysayers trying to shrink your ambition', 'Ignore every form of feedback', 'Accept every hostile comment', 'Avoid mentors'], 0, 'Filtering signal from noise protects confidence without fostering arrogance.', 490],
      ['Why does his anecdote about writing a sincere handwritten appreciation letter to his son carry such emotional power?', ['It proves specific, heartfelt recognition from someone we respect builds lifelong internal ballast far deeper than vague generic praise', 'Letters are outdated', 'Athletes need mail', 'Parents shouldn’t coach'], 0, 'Specific written recognition makes competence tangible and revisit-able.', 645],
      ['How does his coaching maxim "no one will believe in you unless you do" connect to C1 executive interviews?', ['Hesitant self-apology signals doubt to interviewers even when your resume is spotless—calm, preparation-backed self-belief lets real competence land cleanly', 'Boast loudly in interviews', 'Ignore qualifications', 'Speak rapidly'], 0, 'Quiet self-trust allows interviewers to trust your leadership judgment too.', 710],
      ['What distinguishes genuine earned self-confidence from empty bravado?', ['Earned confidence rests on thousands of quiet reps and honest reflection—never needing to put others down', 'Bravado speaks quieter', 'Confidence avoids practice', 'They look identical'], 0, 'True confidence stays calm, generous, and grounded in preparation.', 265],
    ],
  ],
  [
    'vid-mr-a38', 'Polyglot Systems & Krashen-Aligned Input: Lýdia Machová (C1 Audit)', 'TED · Lýdia Machová', 'C1', 'Second Language Acquisition', 'International', '10:35', 'o_XVt5rdpFY',
    'Connect Lýdia Machová’s polyglot survey directly to modern Second Language Acquisition theory—comprehensible input, affective filter, spaced retrieval, and sustainable autonomy.',
    'Notice her clean, unaccented-by-anxiety international English—proving C2 global intelligibility prioritizes crystal clarity and natural rhythm over mimicking one regional accent.',
    [['affective filter', 'Emotional barrier (anxiety, boredom, shame) that blocks language input from reaching long-term acquisition.', 'Enjoyable content drops the affective filter so vocabulary absorbs effortlessly.'], ['comprehensible input', 'Rich authentic English just slightly above your current comfort level.', 'Familiar series and engaging essays deliver ideal comprehensible input.'], ['global intelligibility', 'Clear stress, rhythm, and crisp articulation understood effortlessly across every continent.', 'International C2 English aims for effortless global intelligibility.']],
    [
      ['How do Lýdia Machová’s interviews with dozens of polyglots empirically echo Stephen Krashen’s "affective filter" hypothesis?', ['When learners replace tedious obligation with genuine curiosity and enjoyment, emotional resistance drops and daily intake multiplies naturally', 'Polyglots dislike enjoyment', 'Grammar drills lower stress', 'Input never matters'], 0, 'Enjoyment isn’t frivolous—it is the biological engine sustaining high-volume exposure.', 175],
      ['Why is re-reading a familiar novel or re-watching a beloved series in English such effective "comprehensible input"?', ['Already knowing the plot frees working memory to absorb authentic collocations, rhythm, and subtle tone directly in context', 'You memorize subtitles only', 'It eliminates new words', 'Plots are identical'], 0, 'Familiar narrative scaffolding makes rich natural language immediately decodable.', 475],
      ['What myth about "language genes" do polyglot habits decisively dismantle?', ['Fluency isn’t an innate genetic gift reserved for rare prodigies—it is the predictable outcome of high-enjoyment, sustainable daily contact over time', 'Genes control accents strictly', 'Adults cannot learn fluently', 'Only children succeed'], 0, 'Reframing fluency as a learnable daily system puts C2 mastery within reach for every persistent learner.', 600],
      ['Why does Lýdia’s own fluent international English serve as an empowering benchmark for C1–C2 learners?', ['It proves crystal-clear rhythm, idiomatic precision, and warmth command global stages effortlessly without erasing your own international identity', 'Only native accents work on TED', 'International English skips idioms', 'Speed matters most'], 0, 'Clarity, nuance, and poise define world-class English far more than mimicking one hometown accent.', 310],
    ],
  ],
];

export const MERIDIAN_ADVANCED_LISTENING_B: ListeningVideoLesson[] = buildListening(RAW);
