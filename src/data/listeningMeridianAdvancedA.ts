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
    'vid-mr-a01', 'Rhetorical Architecture of "This Is Water" (C2 Discourse Lab)', 'Kenyon · David Foster Wallace', 'C2', 'Literary Rhetoric', 'American (US)', '22:00', '8CrOL-ydFMI',
    'Dissect David Foster Wallace’s masterful shifts between colloquial self-deprecation and elevated philosophical prose, examining how tone inoculates audiences against preaching.',
    'Listen for meta-discursive disclaimers ("I am not the wise old fish") that disarm cynicism before delivering serious ethical arguments.',
    [['meta-discursive', 'Commenting explicitly on the speech itself while delivering it.', 'Wallace’s meta-discursive asides keep moral philosophy intimate rather than preachy.'], ['solipsism', 'Default assumption that one’s own immediate perspective is the center of reality.', 'Everyday frustration in traffic reveals our unexamined evolutionary solipsism.'], ['banality', 'Repetitive, unglamorous ordinariness of daily adult chores and commutes.', 'True ethical discipline happens inside the quiet banality of grocery queues.']],
    [
      ['Why does David Foster Wallace explicitly warn graduates that commencement parables sound "banal and platitudinous"?', ['To undermine his own speech', 'To disarm audience cynicism upfront so listeners remain genuinely receptive to the serious insight underneath', 'Because he ran out of jokes', 'To shorten the ceremony'], 1, 'Naming the cliché first builds intellectual solidarity with skeptical listeners.', 140],
      ['How does his stylistic blend of slangy everyday frustration and elevated philosophical reflection serve his thesis?', ['It proves abstract ethics must survive messy, unglamorous 5:30 PM errands—not just quiet seminar rooms', 'It shows careless editing', 'It hides vocabulary gaps', 'It mocks grocery workers'], 0, 'The tonal contrast embodies the exact bridge between abstract education and daily life.', 660],
      ['What subtle distinction does he draw between arrogance and genuine critical thinking?', ['Critical thinking means being arrogant about opinions', 'Genuine liberal-arts awareness means staying slightly suspicious of your own immediate certainty', 'Arrogance wins debates', 'Certainty requires zero thought'], 1, 'Questioning your own automatic framing is the hardest and highest form of critical thought.', 480],
      ['Why does he argue that "there is no such thing as not worshiping"?', ['Every adult unconsciously organizes attention around some ultimate standard—money, status, intellect, or compassionate awareness', 'Religion is mandatory', 'Commencements are sermons', 'Consumers never think'], 0, 'Unexamined defaults quietly govern us unless we choose our values consciously.', 980],
    ],
  ],
  [
    'vid-mr-a02', 'Narrative Power & Postcolonial Framing in Adichie’s TED Talk', 'TED · Chimamanda Ngozi Adichie', 'C2', 'Cultural Discourse', 'International', '18:45', 'D9Ihs241zeg',
    'Examine Chimamanda Ngozi Adichie’s precision in linking storytelling directly to geopolitical power ("nkali")—who tells stories, how often, and with what authority.',
    'Track her recurring rhetorical cadence: intimate personal vignette → sudden comedic reversal → razor-sharp sociological generalization.',
    [['nkali', 'Igbo concept meaning "to be greater than another"—linked to who controls dominant narratives.', 'Power, like nkali, shapes not only how stories are told, but which become definitive.'], ['default pity', 'Well-meaning condescension that prevents seeing equals as full peers.', 'Catastrophe-only news breeds default pity instead of equal human recognition.'], ['balance of stories', 'Rich ecosystem of diverse narratives preventing any single stereotype from dominating.', 'A genuine balance of stories restores nuance and dignity across cultures.']],
    [
      ['How does Adichie connect the Igbo noun "nkali" to global media and literature?', ['Like economic and political power, narrative dominance decides which single account becomes the definitive truth about a people', 'It describes printing ink', 'It means translation', 'It refers strictly to poetry'], 0, 'Storytelling distribution mirrors broader asymmetries of institutional power.', 580],
      ['Why is her phrase "Start the story with the arrows of the Native Americans, and not with the arrival of the British" rhetorically devastating?', ['It exposes how merely shifting the starting timestamp reverses who appears as aggressor versus victim', 'It summarizes British maps', 'It discusses museum artifacts', 'It praises colonial archives'], 0, 'Narrative framing begins long before adjectives—it begins with where the timeline opens.', 630],
      ['What strategic rhetorical effect does confessing her own stereotyping of houseboy Fide’s family achieve?', ['It weakens her credibility', 'By indicting herself first, she frames single stories as a universal human vulnerability rather than pointing an accusatory finger solely at Westerners', 'It changes the topic to pottery', 'It defends stereotypes'], 1, 'Self-implication builds immense moral authority and disarming empathy.', 215],
      ['What does her closing phrase "a balance of stories" advocate as the practical remedy?', ['Banning Western fiction', 'Expanding publishing, curiosity, and voices so every region is known through countless ordinary, joyful, and complex tales', 'Writing only journalism', 'Stopping travel'], 1, 'Countering distortion requires multiplying authentic stories rather than censoring them.', 1020],
    ],
  ],
  [
    'vid-mr-a03', 'Cognitive Relativity & Evidentiary Nuance in Boroditsky’s Lecture', 'TED · Lera Boroditsky', 'C1', 'Psycholinguistics', 'American (US)', '14:10', 'RKK7wGAYP6k',
    'Analyze how cognitive scientist Lera Boroditsky presents controversial linguistic-relativity findings with rigorous empirical restraint and unforgettable experimental designs.',
    'Listen closely to her careful hedging verbs ("nudges," "biases," "shapes")—model academic precision avoiding sweeping determinism.',
    [['linguistic relativity', 'Hypothesis that structural patterns in a language measurably influence perception and memory.', 'Boroditsky frames linguistic relativity empirically rather than deterministically.'], ['eyewitness framing', 'How causal versus non-agentive syntax alters blame and financial penalties in lab trials.', 'Agentive phrasing subtly heightens assigned blame in eyewitness experiments.'], ['cognitive diversity', 'Variety of distinct mental toolkits encoded across humanity’s roughly 7,000 languages.', 'Losing endangered languages shrinks humanity’s collective cognitive diversity.']],
    [
      ['In her accidental-damage experiment, what measurable real-world consequence flowed from English agentive phrasing ("He broke the vase") versus non-agentive phrasing ("The vase broke")?', ['Listeners remembered WHO was involved better AND recommended noticeably stiffer blame and financial punishment', 'Listeners forgot the color of the vase', 'Spanish speakers missed accidents entirely', 'Punishment vanished completely'], 0, 'Subtle syntactic framing directly shapes legal and moral intuition.', 655],
      ['Why did bilingual German-Spanish speakers describe a "bridge" differently depending on which language they were tested in?', ['Grammatical gender primed culturally associated adjectives ("elegant/slender" for feminine German die Brücke vs. "strong/sturdy" for masculine Spanish el puente)', 'Germany has wooden bridges only', 'Spanish lacks adjectives', 'Translators made errors'], 0, 'Even arbitrary grammatical categories leave measurable fingerprints on mental imagery.', 540],
      ['How does she avoid crude linguistic determinism ("language traps your brain completely")?', ['By showing language operates as a habitual cognitive spotlight—directing attention and memory rather than making foreign concepts unthinkable', 'By claiming translation is impossible', 'By arguing all languages are identical', 'By ignoring bilinguals'], 0, 'Nuanced empirical science distinguishes habitual framing from absolute imprisonment.', 720],
      ['What urgent cultural warning closes her lecture?', ['English has too many tenses', 'We are losing roughly one human language every week, erasing irreplaceable lenses on human cognition', 'Computers will invent new dialects', 'Dictionaries are shrinking'], 1, 'Language extinction represents a profound cognitive and scientific loss.', 805],
    ],
  ],
  [
    'vid-mr-a04', 'Executive Presentation Craft: Dissecting Winston’s MIT Lecture', 'MIT · Patrick Winston', 'C1', 'Rhetoric & Pedagogy', 'American (US)', '16:40', 'Unzc731iCUY',
    'Examine C1–C2 instructional clarity: why Winston favors blackboards over cluttered slide decks, how Winston’s Star structures memorable ideas, and why closing with "Thank you" wastes peak attention.',
    'Notice how his crisp, authoritative cadence demonstrates every rule live while teaching it—zero fillers, clean transitions.',
    [['Winston’s Star', 'Five-point checklist for memorable ideas: Symbol, Slogan, Surprise, Salient idea, Story.', 'Anchoring a strategy deck with Winston’s Star keeps board directors quoting it weeks later.'], ['empathy mirroring', 'Using hand-drawn boards or progressive reveals paced to real human writing speed.', 'Blackboard pacing naturally mirrors how quickly listeners can absorb complex equations.'], ['salute the audience', 'Ending a talk with a memorable takeaway or call to value instead of a throwaway "Thank you" slide.', 'Saluting the audience leaves your core contribution echoing during Q&A.']],
    [
      ['Why does Patrick Winston argue cluttered PowerPoint slides actually impair comprehension compared with progressive boards?', ['Human language channels cannot simultaneously read dense slide paragraphs AND listen to spoken narration cleanly', 'Projectors overheat', 'Fonts look ugly', 'Students hate color'], 0, 'Dual verbal-channel overload forces audiences either to tune out your voice or stop reading.', 620],
      ['What five elements compose "Winston’s Star" for making complex research unforgettable?', ['Length, volume, jargon, charts, jokes', 'A visual Symbol, memorable Slogan, Surprise, one Salient core idea, and a human Story', 'Dates, budgets, titles, emails, links', 'Five bullet slides'], 1, 'Pairing a visual icon, crisp slogan, and story locks concepts into long-term recall.', 810],
      ['Why does he advise against ending your final slide with a generic "Thank you" or "Questions?"', ['It wastes the single highest-attention thirty seconds of your talk when listeners lock in your closing takeaway', 'Saying thank you is impolite', 'Audiences dislike Q&A', 'Slides break'], 0, 'Leaving a crisp "Contributions" summary slide up during Q&A reinforces impact throughout discussion.', 940],
      ['How does his rule of "never starting with a weak joke" reflect deep C1 audience psychology?', ['In the first sixty seconds, listeners are calibrating your voice and credibility—earning attention through a clear promise builds instant authority', 'Humor never works anywhere in talks', 'MIT bans comedy', 'Jokes confuse microphones'], 0, 'Save subtle natural humor for after you’ve already established rhythm and trust.', 190],
    ],
  ],
  [
    'vid-mr-a05', 'Deconstructing Statistical Myths: Rosling’s Persuasive Data Rhetoric', 'TED · Hans Rosling', 'C1', 'Data Rhetoric', 'International', '19:50', 'hVimVzgtD6w',
    'Analyze how Hans Rosling dismantles entrenched geopolitical biases using live interactive visualization, humor, and non-judgmental empiricism.',
    'Notice how he never shames educated audiences for wrong guesses—he frames the mismatch playfully as "chimpanzees outscoring professors" to unlock curiosity.',
    [['binary worldview', 'Outdated mental split dividing humanity into "developed West" vs. "poor rest."', 'Interactive time-series data dismantles a stagnant binary worldview effortlessly.'], ['disaggregated data', 'Breaking national averages down by region or income bracket to see hidden disparities.', 'Disaggregated data exposes stark sub-national gaps masked by headline GDP.'], ['epistemic humility', 'Willingness to update cherished mental maps immediately when clean evidence contradicts them.', 'Rosling modeled epistemic humility by making data joyously accessible.']],
    [
      ['Why did Hans Rosling’s "chimpanzee test" disarm skeptical academics so brilliantly?', ['By noting random chimps score 50% while top professors scored 30%, he proved the problem wasn’t ignorance—it was actively outdated mental models', 'He brought live animals', 'Professors refused to answer', 'Statistics were simplified'], 0, 'Exposing systematic bias with joyful humor invites openness rather than defensiveness.', 175],
      ['What critical analytical mistake does zooming into sub-national provinces of Uganda and China reveal?', ['National averages obscure the reality that top income deciles in poor nations often mirror healthy European metrics while bottom deciles lag dramatically', 'National averages are always useless', 'China has uniform income', 'Charts cannot split regions'], 0, 'Disaggregating reveals inequality and targeted intervention levers.', 695],
      ['Why did Rosling campaign fiercely to free publicly funded UN and World Bank datasets from paywalls?', ['So journalists, students, and citizens worldwide could animate live evidence instead of recycling thirty-year-old textbook assumptions', 'To sell software', 'To replace universities', 'To shorten speeches'], 0, 'Open, searchable public statistics democratize global reality.', 1060],
      ['What C1 presentation lesson shines through his animated Trendalyzer narration?', ['Narrate motion and causal turning points ("Watch Vietnam accelerate right after 1986!") rather than reading static spreadsheet coordinates', 'Use twenty colors per chart', 'Read tables row by row', 'Avoid pausing'], 0, 'Guiding listeners’ eyes through change over time transforms dry metrics into drama.', 510],
    ],
  ],
  [
    'vid-mr-a06', 'Epistemology of Affective Forecasting: Dan Gilbert’s Harvard Talk', 'TED · Dan Gilbert', 'C1', 'Behavioral Science', 'American (US)', '21:10', '4q1dgn_C0AU',
    'Dive into C1 behavioral-economics language ("prefrontal simulator," "impact bias," "rationalization," "bounded ambition") unpacking why humans systematically mispredict future regret.',
    'Notice how Gilbert pairs crisp scientific rigor with mischievous comedic understatements—a hallmark of elite academic rhetoric.',
    [['affective forecasting', 'Predicting how strongly and how long future events will shape our emotional state.', 'Humans suffer chronic errors in affective forecasting around major life changes.'], ['experience simulator', 'Prefrontal cortex capacity to test hypothetical futures mentally before living them.', 'Our brain’s experience simulator frequently exaggerates future misery.'], ['freedom’s paradox', 'How unlimited reversible choice can paradoxically lower satisfaction with the option chosen.', 'Reversible returns illustrate freedom’s paradox in consumer psychology.']],
    [
      ['What evolutionary leap gave humans an "experience simulator" inside the prefrontal cortex?', ['Doubling of brain volume over two million years enabling mental rehearsal of hypothetical futures without physical risk', 'Learning to cook', 'Developing eyesight', 'Building houses'], 0, 'Mental simulation prevents dangerous trials—yet miscalculates emotional adaptation.', 110],
      ['Why does Gilbert joke that "freedom—the ability to make up your mind and change it—is the enemy of synthetic happiness"?', ['Knowing a choice remains reversible keeps critical scrutiny active, preventing our psychological immune system from embracing what we selected', 'Freedom is harmful politically', 'Choices shouldn’t exist', 'Art courses are flawed'], 0, 'Commitment activates cognitive contentment, whereas lingering reversibility fuels doubt.', 920],
      ['What clinical amnesia experiment proved synthetic happiness works even WITHOUT conscious memory of choosing?', ['Amnesic patients still rated their kept Monet print higher later despite forgetting they had ever picked it', 'Patients forgot paintings completely', 'Students swapped photos', 'Money changed tastes'], 0, 'It proves cognitive adaptation is genuine subconscious re-evaluation, not superficial self-deception.', 710],
      ['What nuanced philosophical caveat does Gilbert introduce right at the finale regarding Adam Smith?', ['Ambition and fear drive useful action, yet overestimating the gap between outcomes breeds unnecessary greed and cowardice', 'Ambition should be abolished', 'Happiness is meaningless', 'Lottery tickets work'], 0, 'Recognizing emotional resilience fosters calmer, braver, less anxious ambition.', 1170],
    ],
  ],
  [
    'vid-mr-a07', 'Sleep Architecture, Glymphatic Clearance & Public Health Policy', 'TED · Matt Walker', 'C1', 'Biomedical Science', 'British (UK)', '19:15', '5MuIMqhT8DM',
    'Track C1–C2 biomedical exposition linking sleep spindles, cardiovascular Daylight Saving Time spikes, and genetic expression to societal sleep norms.',
    'Notice how Matt Walker escalates cleanly from individual memory → population-level natural experiments → molecular genetics to build an airtight argument.',
    [['sleep spindles', 'Rapid bursts of brainwave activity during deep non-REM sleep that transfer fragile facts into long-term cortex storage.', 'Rich sleep spindles overnight actively reinforce complex language structures.'], ['natural experiment', 'Large real-world shift—like Daylight Saving Time—allowing scientists to observe causal population effects.', 'Spring clock shifts provide a stark global natural experiment on losing one hour of sleep.'], ['non-negotiable biological necessity', 'Framing sleep not as an optional luxury, but as foundational life-support infrastructure.', 'Treating sleep as a non-negotiable necessity reframes toxic hustle culture.']],
    [
      ['What striking population-level natural experiment does Matt Walker cite involving 1.6 billion people twice a year?', ['Springing clocks forward (losing one hour of sleep) coincides with a 24% next-day jump in heart attacks, while gaining an hour in autumn shows a 21% drop', 'Winter snowstorms', 'Summer holiday travel', 'School exam weeks'], 0, 'Even a single one-hour shift measurably perturbs fragile cardiovascular physiology at scale.', 485],
      ['What happened at the genetic level when healthy adults were restricted to six hours of sleep nightly for just one week?', ['Over 700 genes shifted activity—genes supporting immunity dropped while genes driving chronic inflammation and stress spiked', 'Zero genetic change occurred', 'Only hair genes shifted', 'Sleep needs shrank permanently'], 0, 'Chronic six-hour sleep quietly reshapes molecular immune and inflammatory pathways.', 780],
      ['Why does he call caffeine and alcohol silent disruptors of true sleep quality?', ['Alcohol acts as a sedative that fragments REM sleep rather than producing natural restorative sleep, while late caffeine blocks deep-sleep depth', 'Both taste bitter', 'They lengthen dreams', 'They prevent waking'], 0, 'Sedation is not restorative sleep; fragmented architecture robs memory and immunity.', 910],
      ['What cultural stigma does he challenge in his closing call to action?', ['Boasting about sleeping four hours as a badge of workplace heroism rather than recognizing sleep as biological infrastructure', 'Taking afternoon walks', 'Reading before bed', 'Waking early'], 0, 'Shifting work culture away from sleep deprivation protects both health and productivity.', 1085],
    ],
  ],
  [
    'vid-mr-a08', 'Institutional Architecture of Trust: Analyzing Sinek’s Safety Thesis', 'TED · Simon Sinek', 'C1', 'Organizational Leadership', 'American (US)', '12:00', 'lmyZMtPVodo',
    'Critically evaluate Simon Sinek’s evolutionary-anthropology framing of leadership—examining how incentive design either rewards internal hoarding or external collaboration.',
    'Pay attention to his contrast between "variable external threats" and "controllable internal culture"—a crisp C1 strategic frame.',
    [['perverse incentive', 'Reward system that unintentionally encourages selfish short-term behavior harmful to the whole organization.', 'Quarterly stock pressure can create perverse incentives to cut loyal teams hastily.'], ['stewardship', 'Treating leadership authority as temporary responsibility for the growth and safety of people in your charge.', 'True executive stewardship prioritizes human continuity alongside quarterly figures.'], ['anthropological lens', 'Explaining modern corporate behavior through ancient human survival instincts for tribal trust.', 'Viewing office politics through an anthropological lens clarifies why fear kills creativity.']],
    [
      ['According to Sinek’s framework, why can leaders NEVER eliminate external market threats, yet remain 100% accountable for internal fear?', ['External disruption is unpredictable, whereas internal workplace culture, incentives, and psychological safety are directly shaped by leadership choices', 'Markets never change', 'Internal policies are fixed by law', 'Employees control budgets'], 0, 'Leadership controls the internal environment that determines how resiliently teams weather external storms.', 260],
      ['Why does his contrast between Wall Street layoff culture and Barry-Wehmiller’s shared furlough carry strong ethical weight?', ['It shows that balancing budgets through shared temporary sacrifice rather than treating people as disposable line items earns extraordinary long-term loyalty and productivity', 'Furloughs are legally required', 'Wall Street prefers furloughs', 'Factories never face downturns'], 0, 'Operational creativity can protect human dignity even in severe downturns.', 490],
      ['What sharp C1 critique might a skeptical economist still ask about this framework?', ['How leaders balance high empathy with decisive accountability when an employee genuinely underperforms over time', 'Whether people like kindness', 'Whether teams exist', 'Whether wages matter'], 0, 'Mature leadership pairs deep psychological safety with clear performance standards.', 640],
      ['What distinguishes genuine executive authority from mere positional dominance?', ['Willingness to absorb risk and sacrifice personal comfort first so those in your care can flourish', 'Having the largest office', 'Speaking first in every meeting', 'Sending frequent memos'], 0, 'Servant-oriented stewardship earns voluntary trust rather than reluctant compliance.', 680],
    ],
  ],
  [
    'vid-mr-a09', 'The Paradox of Vulnerability in Executive Leadership (C1 Analysis)', 'TED · Brené Brown', 'C1', 'Leadership Psychology', 'American (US)', '20:15', 'iCvmsMzlF7o',
    'Examine how qualitative grounded-theory researcher Brené Brown bridges empirical rigor and intimate vulnerability—distinguishing authentic candor from boundaryless oversharing.',
    'Listen closely to her narrative arc from tidy quantitative control ("I’m a researcher—measure it and control it!") to accepting messy qualitative humanity.',
    [['grounded theory', 'Qualitative research method allowing core patterns to emerge directly from thousands of open interviews rather than pre-judged hypotheses.', 'Grounded theory uncovered shame and worthiness as hidden drivers of connection.'], ['foreboding joy', 'Rehearsing tragedy right in the middle of happy moments to shield yourself against potential loss.', 'Practicing gratitude interrupts anxious foreboding joy.'], ['perfectionism as armor', 'Using flawless outward polish to shield oneself against criticism or shame.', 'Perfectionism functions as heavy armor that blocks authentic innovation.']],
    [
      ['Why did Brené Brown experience what she humorously calls a "breakdown / spiritual awakening" halfway through her qualitative research?', ['Her own data contradicted her lifelong habit of controlling uncertainty through perfectionism and intellectual armor', 'She lost her notebooks', 'Her university closed', 'Interviews were canceled'], 0, 'Realizing vulnerability couldn’t be engineered away forced deep personal and scholarly honesty.', 610],
      ['How does she characterize perfectionism differently from healthy striving for excellence?', ['Healthy striving asks "How can I improve?", whereas perfectionism is defensive armor trying to earn approval and dodge shame', 'They are identical', 'Excellence requires perfectionism', 'Perfectionism increases creativity'], 0, 'Separating high craft standards from defensive perfectionism unlocks creative courage.', 870],
      ['Why does she argue that vulnerability is the literal birthplace of innovation and creativity?', ['Every original product, scientific hypothesis, or honest feedback conversation risks public failure or rejection first', 'Errors are forbidden', 'Innovation avoids uncertainty', 'Safety guarantees breakthroughs'], 0, 'Zero tolerance for vulnerability guarantees timid imitation rather than originality.', 940],
      ['What rhetorical device turns a potentially heavy sociological talk into one of the most-watched speeches in history?', ['Self-deprecating honesty about her own resistance to the data paired with vivid everyday family vignettes', 'Complex statistical equations', 'Strict monotone formality', 'Avoiding humor'], 0, 'Warm humor and self-honesty make challenging psychological truths immediately welcoming.', 310],
    ],
  ],
  [
    'vid-mr-a10', 'Stress Reappraisal & Physiological Resilience (C1 Science Audit)', 'TED · Kelly McGonigal', 'C1', 'Health Science', 'American (US)', '14:25', 'RcGyVTAoXEU',
    'Audit Kelly McGonigal’s famous public-health reversal—examining cardiovascular vasoconstriction, oxytocin cardioprotection, and how scientific humility looks when an expert revises a decade of past advice.',
    'Notice her bold opening confession ("I have a confession to make…")—revising a past position publicly actually elevates expert authority.',
    [['vasoconstriction', 'Narrowing of blood vessels under threat stress, linked to chronic cardiovascular wear.', 'Viewing stress as energy prevents acute threat-driven vasoconstriction.'], ['tend-and-befriend', 'Stress-driven biological impulse—fueled by oxytocin—to protect and connect with others.', 'Tend-and-befriend pathways turn adversity into deeper community solidarity.'], ['cognitive reappraisal', 'Deliberately reframing physical arousal as readiness rather than danger.', 'Cognitive reappraisal transforms pre-keynote jitters into crisp vocal energy.']],
    [
      ['Why does Kelly McGonigal opening by admitting she spent ten years "demonizing stress wrongly" strengthen rather than weaken her credibility?', ['Publicly updating one’s view based on stronger longitudinal evidence demonstrates genuine scientific integrity', 'It makes audiences laugh only', 'It shows psychology is guesswork', 'It excuses mistakes'], 0, 'Intellectual humility signals an expert guided by data rather than ego.', 65],
      ['What physiological difference distinguished participants trained in cognitive reappraisal during the Harvard social-stress lab test?', ['Their heart still beat fast, yet their blood vessels stayed dilated and relaxed—a healthier cardiovascular profile resembling courage and joy', 'Their pulse dropped to 50', 'They felt zero adrenaline', 'They spoke slower'], 0, 'The exact same adrenaline serves the body differently depending on threat vs. challenge appraisal.', 400],
      ['How does oxytocin serve as a literal biological anti-inflammatory during tough periods?', ['Oxytocin receptors directly help heart cells regenerate and relax vessels while motivating social outreach', 'It replaces sleep', 'It stops adrenaline completely', 'It lowers body temperature'], 0, 'Social connection isn’t just emotional comfort—it leaves measurable protective biology.', 560],
      ['What nuance keeps this message scientifically responsible rather than promoting toxic overwork?', ['Reappraisal buffers acute meaningful challenge—it does NOT excuse chronic exploitative burnout or lack of rest', 'All stress is wonderful forever', 'Sleep doesn’t matter', 'Rest is optional'], 0, 'Healthy challenge plus social support differs fundamentally from relentless chronic exhaustion.', 790],
    ],
  ],
  [
    'vid-mr-a11', 'Introversion, Temperament & Institutional Design (C1 Analysis)', 'TED · Susan Cain', 'C1', 'Sociology & Design', 'American (US)', '19:00', 'c0KYU2j0TM4',
    'Explore Susan Cain’s historical genealogy of Western leadership norms—from the 19th-century "Culture of Character" to the 20th-century "Culture of Personality"—and its architectural fallout.',
    'Listen for her historical pivot tracing how urbanization shifted cultural prestige from quiet integrity toward charismatic salesmanship.',
    [['Culture of Character', 'Historical ideal prioritizing quiet moral rectitude, discipline, and substance over showmanship.', 'Nineteenth-century guides praised inner integrity under a Culture of Character.'], ['Culture of Personality', 'Modern mass-media era rewarding magnetic charisma, fast banter, and loud visibility.', 'The rise of corporate sales shifted prestige toward a Culture of Personality.'], ['groupthink', 'Subtle peer conformity inside loud brainstorming rooms that suppresses dissenting brilliance.', 'Independent quiet ideation beforehand reliably cures brainstorming groupthink.']],
    [
      ['What structural shift explains why modern classrooms and offices drifted toward relentless group work and open-plan desks?', ['Cultural elevation of gregarious personality norms combined with flawed assumptions that constant visible interaction maximizes creativity', 'Wood walls became illegal', 'Books disappeared', 'Quiet people stopped working'], 0, 'Institutional architecture quietly mirrored the cultural bias toward constant extroversion.', 580],
      ['What psychological phenomenon explains why loud group brainstorms often generate FEWER great ideas than solo reflection first?', ['Social conformity and dominance by the loudest voice trigger quiet groupthink rather than genuine divergence', 'Markers dry out', 'Groups dislike coffee', 'Solo work bans feedback'], 0, 'Hybrid "brainwriting"—thinking independently first, then synthesizing together—outperforms pure loud brainstorming.', 650],
      ['Why does Susan Cain invoke Darwin, Wozniak, and historical contemplative traditions across cultures?', ['To establish that deep solitude has consistently been a cross-cultural incubator for original insight—not an antisocial flaw', 'To argue everyone should live alone', 'To criticize teamwork', 'To teach biology'], 0, 'Honoring solitude alongside community restores creative balance across disciplines.', 790],
      ['What concrete organizational reform follows cleanly from her closing call?', ['Designing balanced offices with acoustic retreats, circulating meeting agendas 24 hours ahead for quiet prep, and rewarding thoughtful substance alongside quick vocal fluency', 'Eliminating team meetings', 'Hiring exclusively introverts', 'Barring group projects'], 0, 'Inclusive workflow design draws peak contributions from every temperament.', 1030],
    ],
  ],
  [
    'vid-mr-a12', 'Behavioral Economics of Intrinsic Drive: Auditing Dan Pink’s Thesis', 'TED · Dan Pink', 'C1', 'Management Economics', 'American (US)', '18:30', 'rrkrvAUbU9Y',
    'Critically evaluate the mismatch between "what science knows and what business does" across MIT, LSE, and Federal Reserve incentive experiments.',
    'Track his exact distinction between "algorithmic" (rule-following) vs. "heuristic" (creative problem-solving) work—the pivot of his entire economic thesis.',
    [['algorithmic task', 'Routine work following a single clear recipe toward one known answer.', 'If-then piece-rate bonuses accelerate simple algorithmic assembly cleanly.'], ['heuristic task', 'Ambiguous creative work requiring experimentation, synthesis, and original judgment.', 'Narrow financial carrots frequently impair complex heuristic problem-solving.'], ['Results-Only Work Environment', 'Management model evaluating real outcomes rather than monitoring desk hours.', 'A disciplined Results-Only Work Environment unlocks high autonomy and retention.']],
    [
      ['What striking cross-cultural finding emerged from MIT’s Indian rural-incentive experiment sponsored by the Federal Reserve?', ['On purely mechanical tasks, higher cash rewards lifted speed—yet on tasks needing even modest cognitive creativity, huge cash stakes actually produced the WORST performance', 'Cash doubled all scores', 'Participants refused prizes', 'Culture reversed the effect'], 0, 'Over-incentivizing creative cognition induces tunnel vision and anxiety.', 440],
      ['Why does Dan Pink emphasize the prerequisite "pay people well and fairly first to take money off the table"?', ['Because autonomy and purpose only motivate honestly once fair market compensation removes financial stress—never as an excuse to underpay staff', 'Because salaries don’t matter', 'Because bonuses are illegal', 'Because volunteers work best'], 0, 'Fair baseline pay is the foundation; intrinsic drivers are what unlock excellence above baseline.', 725],
      ['How does Google’s classic "20% time" or Atlassian’s "FedEx Days" operationalize autonomy without chaos?', ['By granting bounded, structured freedom paired with a clear peer-demo accountability window afterward', 'By abolishing all managers', 'By eliminating deadlines', 'By working randomly'], 0, 'Bounded autonomy + transparent peer sharing unleashes high-ROI innovation.', 855],
      ['Why do traditional 20th-century industrial carrot-and-stick controls fail modern knowledge firms?', ['Because 21st-century work is overwhelmingly heuristic, collaborative, and judgment-heavy rather than repetitive factory assembly', 'Because spreadsheets vanished', 'Because workers dislike goals', 'Because offices shrank'], 0, 'Industrial compliance tools cannot manufacture genuine creativity.', 600],
    ],
  ],
  [
    'vid-mr-a13', 'Neuroplasticity & Lifelong Adult Mastery: Clinical Insights', 'TEDx · Dr. Lara Boyd', 'C1', 'Cognitive Neuroscience', 'American (US)', '14:20', 'LNHBMFCzznE',
    'Examine clinical stroke-recovery evidence showing how targeted difficulty, dose intensity, and individual neuro-biomarkers govern adult brain rewiring.',
    'Notice how Dr. Boyd frames difficulty itself ("increased challenge during practice") as the biological trigger of structural plasticity.',
    [['dose-dependent', 'Scaling proportionally with the volume and consistency of active effort.', 'Structural neuroplasticity is strictly dose-dependent—passive watching barely moves the needle.'], ['biomarker', 'Measurable biological indicator predicting how an individual brain responds to a specific intervention.', 'Neuro-biomarkers explain why two learners respond differently to identical drills.'], ['maladaptive plasticity', 'Brain rewiring that accidentally reinforces unhelpful habits or chronic pain loops.', 'Neuroplasticity cuts both ways—careless repetition can wire maladaptive habits too.']],
    [
      ['What cautionary reality does Dr. Lara Boyd stress about neuroplasticity cutting "both ways"?', ['The brain rewires for whatever you practice consistently—meaning bad habits, chronic anxiety, or fossilized errors wire in just as readily as mastery', 'Plasticity only builds positive skills', 'Adult brains resist habits', 'Only speech rewires'], 0, 'Mindful, deliberate practice ensures plasticity builds accuracy rather than cementing errors.', 560],
      ['Why does short-term "chemical" plasticity explain why cramming works for Tuesday’s quiz yet vanishes by Friday?', ['Chemical neurotransmitter shifts support fleeting short-term memory, whereas lasting structural rewiring demands repeated active effort over days and weeks', 'Short-term memory is permanent', 'Chemicals erase books', 'Quizzes happen too early'], 0, 'Durable fluency requires moving past fleeting chemical boost into structural consolidation.', 320],
      ['How does stroke-rehabilitation neuroimaging reshape how we view adult second-language ceilings?', ['Even after severe injury, targeted intense practice recruits intact brain networks—proving healthy adults have immense untapped capacity for new speech pathways', 'Adults cannot learn accents', 'Only surgery helps', 'Practice slows recovery'], 0, 'Targeted high-engagement practice drives measurable adult cortical adaptation.', 640],
      ['What strategic lesson should C1 learners take from her "no single prescription fits every brain" conclusion?', ['Experiment systematically with shadowing, writing, reading, and speaking to identify which active combination drives your steepest personal retention', 'Copy one rigid schedule blindly', 'Stop studying solo', 'Avoid challenging texts'], 0, 'Metacognitive self-observation optimizes every hour you invest.', 760],
    ],
  ],
  [
    'vid-mr-a14', 'Decision Hygiene Under Cortisol: Auditing Daniel Levitin’s Talk', 'TED · Daniel Levitin', 'C1', 'Behavioral Risk', 'American (US)', '12:20', '8jPQjjsBbIc',
    'Analyze cognitive offloading, Bayesian clinical risk communication ("number needed to treat"), and institutional pre-mortems in crisp C1 analytical English.',
    'Track his exact numerical medicine example—distinguishing relative percentage hype from real absolute risk.',
    [['cognitive offloading', 'Storing routine decisions in external checklists or environments so working memory stays free under pressure.', 'Aviation checklists exemplify lifesaving cognitive offloading.'], ['number needed to treat', 'Clinical statistic showing how many patients must take a drug for ONE person to receive the prevented outcome.', 'Asking for the number needed to treat cuts straight through misleading relative-risk ads.'], ['relative vs. absolute risk', 'Crucial distinction between dramatic percentage ratios and actual real-world baseline odds.', 'A "50% risk reduction" sounds huge even if absolute risk only shifts from 2% to 1%.']],
    [
      ['Why is a "30% relative risk reduction" often misleading to patients without knowing the baseline absolute odds?', ['If a condition affects 1 in 1,000 people, a 30% relative cut moves real risk only tiny fractions—whereas side effects might affect 1 in 20', 'Percentages are illegal', 'Doctors dislike math', 'Baseline odds never matter'], 0, 'Asking for the Number Needed to Treat (NNT) anchors medical decisions in real human odds.', 545],
      ['How does Gary Klein’s pre-mortem technique overcome group optimism bias inside executive teams?', ['By starting from the premise "Imagine this project has already failed catastrophically one year from now—explain why," giving everyone psychological safety to voice real risks', 'By canceling risky projects', 'By blaming past teams', 'By hiding budgets'], 0, 'Assuming failure has already occurred makes spotting blind spots feel smart rather than disloyal.', 330],
      ['Why does Daniel Levitin emphasize designing simple environmental systems while you are CALM?', ['Because under high cortisol you will never rise to heroic clarity—you will fall to the level of the systems you built beforehand', 'Because emergencies never happen', 'Because memory improves under panic', 'Because keys are cheap'], 0, 'Pre-built checklists and habits rescue judgment exactly when stress clouds working memory.', 205],
      ['How does clear Bayesian risk literacy strengthen C1 professional English?', ['It empowers you to interrogate forecasts, vendor claims, and clinical news with crisp, skeptical precision', 'It replaces grammar', 'It slows negotiations', 'It applies strictly to doctors'], 0, 'Distinguishing relative claims from absolute impact is a superpower in boardrooms and life.', 650],
    ],
  ],
  [
    'vid-mr-a15', 'Anatomy of Originality: Timing, Doubt & Portfolio Creativity', 'TED · Adam Grant', 'C1', 'Innovation Strategy', 'American (US)', '15:20', 'fxbCHn6gE3U',
    'Examine Adam Grant’s empirical findings on Zeigarnik-effect incubation, strategic non-conformity, and why creative longevity relies on high-variance output volume.',
    'Listen closely to his crisp structural contrasts ("pioneers vs. settlers," "procrastinators vs. precrastinators," "self-doubt vs. idea doubt").',
    [['precrastinator', 'Someone who rushes anxiously to finish tasks immediately, sometimes locking in the first mediocre idea.', 'Precrastinators finish early yet often miss subtler creative connections.'], ['Zeigarnik effect', 'Tendency for active, unfinished tasks to stay gently simmering in background memory.', 'Starting a draft early leverages the Zeigarnik effect for fresher leaps overnight.'], ['browser choice study', 'Surprising empirical correlation between questioning default software and higher job persistence.', 'Questioning small defaults often signals broader creative agency.']],
    [
      ['What surprising finding came from Adam Grant’s study of customer-service employees’ web-browser choices?', ['Staff who proactively downloaded Firefox or Chrome instead of accepting the pre-installed default browser stayed 15% longer and outperformed peers on tricky calls', 'Default browsers ran faster', 'Engineers wrote better code', 'Software brands didn’t correlate'], 0, 'Taking initiative to question an everyday default reflected wider willingness to improve broken workflows.', 610],
      ['Why did moderate procrastinators outperform BOTH chronic last-minute delayers AND anxious early "precrastinators" on creative tasks?', ['Starting right away to load the problem, then stepping back briefly, allowed divergent associations to surface before locking in a mediocre first draft', 'They worked twice as many hours', 'They copied peers', 'They avoided deadlines'], 0, 'Strategic incubation pairs early initiation with patient creative simmer.', 290],
      ['How does reframing "vuja de" unlock innovation in mature organizations?', ['Looking at a familiar everyday frustration with fresh eyes as though seeing it for the very first time', 'Copying competitors rapidly', 'Memorizing old trends', 'Ignoring users'], 0, 'Seeing stale defaults as redesignable choices sparks breakthroughs.', 650],
      ['What C1 takeaway about failure rates does his Mozart-and-Edison data reveal?', ['Even historic geniuses had low hit rates—breakthroughs require embracing a large portfolio of imperfect drafts rather than waiting for one flawless strike', 'Geniuses rarely failed', 'Quantity always hurts quality', 'Edit once and stop'], 0, 'High output volume is the statistical engine of original mastery.', 730],
    ],
  ],
  [
    'vid-mr-a16', 'Executive Presence & Spontaneous Framing: Matt Abrahams Deep Dive', 'Stanford GSB · Matt Abrahams', 'C1', 'Executive Speaking', 'American (US)', '18:00', 'HAnw168huqA',
    'Analyze advanced Stanford GSB communication psychology: managing cognitive load in live Q&A, audience-centric reframing, and structured brevity under scrutiny.',
    'Listen for how Matt Abrahams treats structure not as rigidity, but as a cognitive lifeboat that frees your working memory during stressful impromptu questioning.',
    [['cognitive load', 'Total mental bandwidth consumed simultaneously by anxiety, content search, and grammar.', 'Relying on a familiar three-part frame slashes cognitive load in live Q&A.'], ['audience-centric', 'Tailoring every example and metric strictly to what matters to the specific listeners in the room.', 'Audience-centric framing converts dry updates into persuasive decisions.'], ['paraphrase bridge', 'Briefly reframing a messy or hostile question neutrally before answering.', 'A crisp paraphrase bridge buys three calm seconds and clarifies scope for the room.']],
    [
      ['Why does relying on a repeatable mental structure ("What → So What → Now What") reduce speaking anxiety immediately?', ['Because your brain no longer has to invent organization AND content simultaneously under pressure, sharply cutting cognitive load', 'Because it memorizes scripts', 'Because it eliminates listeners', 'Because it speaks slower'], 0, 'Structure acts as a reliable rail letting spontaneous ideas flow cleanly.', 810],
      ['How do improv principles ("Yes, and" + listening without pre-judging) rescue tough executive Q&A sessions?', ['Accepting the questioner’s underlying concern first prevents defensive sparring and steers the room constructively toward solutions', 'They turn boardrooms into comedy', 'They avoid answering questions', 'They shorten Q&A'], 0, 'Collaborative framing lowers room defensiveness right away.', 595],
      ['What is the danger of trying to "get it right" during spontaneous English conversation?', ['Hyper-monitoring every word triggers self-conscious hesitation and kills authentic presence', 'Accuracy becomes too high', 'Listeners stop caring', 'Grammar disappears'], 0, 'Prioritizing clear human connection over rigid perfection yields far smoother C1 fluency.', 350],
      ['How can you apply Abrahams’s "Problem → Solution → Benefit" frame in a 45-second status update?', ['Name the specific bottleneck cleanly, outline your concrete fix, and quantify the resulting team or customer upside', 'List every daily email', 'Read raw logs', 'Speak strictly about history'], 0, 'Three crisp beats convey executive maturity in under a minute.', 860],
    ],
  ],
  [
    'vid-mr-a17', 'Parody as Rhetorical X-Ray: Dissecting Will Stephen’s Satire', 'TEDx · Will Stephen', 'C1', 'Pragmatics & Satire', 'American (US)', '5:55', '8S0FDjFBj8o',
    'Study comedic pragmatics at C1–C2: how empty tautologies, pseudo-quantitative charts ("a pie chart showing pie"), and staged vocal crescendos expose shallow corporate buzz-speak.',
    'Notice how his vocal pitch rises steadily on empty lists and drops firmly on mock conclusions—mimicking authentic persuasive cadence down to the millisecond.',
    [['tautology', 'Saying the exact same thing twice in circular words that add zero real information.', 'Corporate decks frequently disguise hollow tautologies behind sleek graphics.'], ['pseudo-precision', 'Deploying flashy graphs or huge numbers devoid of meaningful units or context.', 'His "big numbers" slide brilliantly satirizes executive pseudo-precision.'], ['prosodic authority', 'Using measured rhythm, pauses, and tonal conviction to command room attention.', 'Prosodic authority is a genuine superpower once backed by rigorous content.']],
    [
      ['What serious communicative insight hides beneath Will Stephen’s hilarious "nothing" talk?', ['Human brains respond powerfully to vocal rhythm, visual minimalism, and physical confidence—making listeners vulnerable to slick style devoid of real evidence', 'Public speaking is pointless', 'Charts never clarify data', 'Audiences dislike humor'], 0, 'It doubles as both a delivery lesson AND a critical-thinking shield against hollow hype.', 260],
      ['Which classic corporate-speak trope does his fake graph ("more things going up over time") parody?', ['Unlabeled, context-free vanity charts designed to manufacture unearned optimism', 'Strict financial accounting', 'Peer-reviewed statistics', 'Simple bar comparisons'], 0, 'Always check axes, baselines, and real units whenever a speaker flashes dramatic upward curves.', 185],
      ['How does his deliberate shift into a quiet, heartfelt "personal anecdote" voice trigger automatic audience hush?', ['Listeners are culturally conditioned to associate lowered volume and slower pacing with authentic emotional truth', 'The microphone broke', 'He told a sad story', 'Lights dimmed'], 0, 'Vocal contrast signals emotional gravity—even when the words themselves are absurd!', 230],
      ['Why is recognizing pragmatic parody an essential milestone for advanced English fluency?', ['Catching when tone and literal meaning diverge unlocks subtle British/American irony, editorial satire, and sharp boardroom wit', 'Satire is tested on visas', 'Jokes replace reports', 'Formal prose uses slang'], 0, 'Pragmatic irony lives in the gap between confident surface delivery and underlying absurdity.', 315],
    ],
  ],
  [
    'vid-mr-a18', 'Rhetorical Economy & Mortality: Analyzing Steve Jobs at Stanford', 'Stanford · Steve Jobs', 'C1', 'Commencement Oratory', 'American (US)', '14:30', 'UF8uR6Z6KLc',
    'Examine the spare, Hemingway-like economy of Steve Jobs’s tripartite narrative—zero jargon, crisp concrete nouns, and structural symmetry across three life-shaping chapters.',
    'Notice how short Anglo-Saxon verbs ("drop," "trust," "love," "settle," "die") carry far greater emotional punch than heavy Latinate abstractions.',
    [['tripartite structure', 'Classic three-act rhetorical architecture ("Today I want to tell you three stories—no big deal, just three stories").', 'A clean tripartite structure lets audiences hold an entire keynote effortlessly in memory.'], ['rhetorical economy', 'Expressing weighty human themes through crisp, unadorned, everyday language.', 'Jobs’s rhetorical economy proves plain English outshines bloated corporate prose.'], ['existential clarity', 'Using awareness of finite time to strip away trivial pride and external fear.', 'Existential clarity turns fear of minor embarrassment into courageous focus.']],
    [
      ['Why does Jobs’s casual opening ("No big deal. Just three stories.") work so effectively in front of twenty thousand graduates?', ['Understated minimalism lowers ceremonial stiffness immediately and sets an intimate, conversational trust frame', 'He forgot his title', 'He disliked Stanford', 'Three stories are too short'], 0, 'Modest, concrete signposting invites immediate attentive curiosity.', 45],
      ['How does his choice of plain everyday verbs ("dropped in," "got fired," "don’t settle") elevate rather than diminish executive gravitas?', ['Plain concrete verbs carry raw honesty and visceral imagery that abstract corporate buzzwords drain away', 'Graduates don’t know big words', 'Plain verbs sound informal only', 'Short words save ink'], 0, 'Direct concrete prose is the hallmark of enduring C2 persuasion.', 595],
      ['What thematic thread quietly unifies all three seemingly separate stories (calligraphy, Apple firing, cancer diagnosis)?', ['Trusting authentic intuition and curiosity over rigid external scripts because life is too short to live someone else’s life', 'Computer hardware design', 'College tuition advice', 'Hospital management'], 0, 'Each story deepens the same core theme from curiosity → resilience → existential courage.', 805],
      ['Why does closing with a borrowed counterculture magazine farewell ("Stay Hungry. Stay Foolish.") resonate decades later?', ['Two crisp parallel imperatives encapsulate lifelong curiosity and humble risk-taking in four unforgettable words', 'It promotes snacks', 'It advertises a print catalog', 'It confuses listeners'], 0, 'Parallel four-word cadence creates an iconic, quotable finish.', 855],
    ],
  ],
  [
    'vid-mr-a19', 'Longitudinal Evidence & Social Capital: Harvard 80-Year Study Audit', 'TED · Robert Waldinger', 'C1', 'Social Epidemiology', 'American (US)', '12:45', '8KkKuTCFvzI',
    'Evaluate the methodological rarity of an 80-year dual-cohort study (Harvard sophomores + inner-city Boston youth) and its public-health implications for urban loneliness.',
    'Track how Waldinger bridges rich individual narratives directly back to biomarker outcomes (blood work, brain scans, cholesterol at age 50).',
    [['attrition', 'Gradual loss of study participants over decades—which makes 80-year retention extraordinarily rare.', 'Minimal participant attrition gave the Harvard study unmatched longitudinal rigor.'], ['biomarker', 'Objective medical measurement (cholesterol, blood pressure, MRI) paired with interviews.', 'At age 50, relationship satisfaction predicted age-80 health better than cholesterol biomarkers.'], ['epidemic of loneliness', 'Public-health finding linking chronic social isolation to elevated mortality comparable to heavy smoking.', 'Addressing urban loneliness is an urgent preventive health priority.']],
    [
      ['What methodological detail makes the Harvard Study of Adult Development nearly unprecedented in social science?', ['Tracking two starkly different socioeconomic cohorts continuously from 1938 through medical exams, brain scans, and direct home interviews across eighty years', 'Using a quick online poll', 'Studying only twins for one year', 'Relying strictly on diaries'], 0, 'Combining objective medical data with multi-decade retention eliminates noisy hindsight bias.', 160],
      ['Which age-50 variable predicted healthy, vigorous aging at age 80 MORE accurately than midlife cholesterol levels?', ['How satisfied participants felt in their closest personal relationships at age 50', 'Net real-estate wealth', 'University grades', 'Daily commute distance'], 0, 'Relational satisfaction outperformed classic physiological predictors over a thirty-year horizon.', 515],
      ['What crucial distinction does Waldinger clarify about living with a partner versus genuine relational warmth?', ['High-conflict, loveless marriages proved worse for health than living happily divorced—emotional security, not marital status alone, drives protection', 'Any marriage protects health equally', 'Single adults cannot thrive', 'Conflict has zero physical impact'], 0, 'Quality of trust and low chronic hostility matter far more than legal labels.', 480],
      ['Why does he emphasize that "relationships are messy and complicated—they’re lifelong work"?', ['To ground his findings realistically rather than offering fairy-tale romance, highlighting steady daily care as a real skill', 'To discourage marriage', 'To praise isolation', 'To complicate data'], 0, 'Honest realism makes social investment actionable for everyday adults.', 660],
    ],
  ],
];

export const MERIDIAN_ADVANCED_LISTENING_A: ListeningVideoLesson[] = buildListening(RAW);
