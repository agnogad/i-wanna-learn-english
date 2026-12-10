import type { ReadingGlossaryTerm, ReadingPassage } from '../types';

type GlossTuple = [term: string, ipa: string, pos: ReadingGlossaryTerm['pos'], definition: string, example: string];
type QTuple = [prompt: string, options: [string, string, string, string], answerIndex: number, explanation: string];
type ReadTuple = [
  id: string,
  title: string,
  cefr: string,
  topic: string,
  readTimeMin: number,
  paragraphs: [string, string, string],
  glossary: [GlossTuple, GlossTuple, GlossTuple, GlossTuple],
  questions: [QTuple, QTuple, QTuple, QTuple],
];

const ROWS: ReadTuple[] = [
  [
    'read-mr-a01', 'Goodhart’s Law and the Pathology of Proxy Metrics', 'C1', 'Management Theory', 4,
    [
      'When British economist Charles Goodhart observed in 1975 that any statistical regularity collapses once regulators rely on it for control, he was thinking of monetary aggregates. Decades later, his aphorism haunts hospitals, universities, and software firms alike.',
      'Institutions routinely measure complex virtues through convenient proxies: clinical care becomes average appointment duration, research impact becomes citation count, and engineering productivity becomes lines of code merged. Once pay or promotion hinges on the proxy, rational actors optimize the number while hollowing out the underlying goal.',
      'Resilient organizations counter this drift by pairing quantitative dashboards with periodic qualitative audits and rotating counter-metrics—measuring not only how quickly tickets close, for instance, but how seldom customers must reopen them.',
    ],
    [
      ['aphorism', '/ˈæf.ə.rɪ.zəm/', 'noun', 'A concise statement expressing a general truth or principle.', 'Goodhart’s aphorism remains a staple of institutional design courses.'],
      ['proxy', '/ˈprɒk.si/', 'noun', 'An indirect indicator used to represent a harder-to-measure quantity.', 'Test scores serve as an imperfect proxy for conceptual mastery.'],
      ['hollow out', '/ˌhɒl.əʊ ˈaʊt/', 'phrase', 'To strip something of its real substance while keeping its surface form.', 'Aggressive cost-cutting can hollow out long-term institutional expertise.'],
      ['counter-metric', '/ˈkaʊn.tər ˌmet.rɪk/', 'noun', 'A balancing measure that guards against gaming a primary target.', 'Pairing speed targets with defect rates creates a strong counter-metric.'],
    ],
    [
      ['In what domain did Charles Goodhart originally formulate his law?', ['Hospital triage systems', 'Monetary policy and aggregates', 'Academic publishing', 'Software version control'], 1, 'Paragraph 1 explains that Goodhart originally had monetary aggregates in mind.'],
      ['What happens once compensation or promotion depends directly on a proxy metric?', ['The proxy becomes more accurate over time', 'Employees ignore dashboards altogether', 'Actors game the indicator at the expense of the real objective', 'Qualitative audits become unnecessary'], 2, 'Paragraph 2 notes rational actors optimize the number while hollowing out the underlying goal.'],
      ['How do resilient organizations mitigate metric distortion?', ['By eliminating all quantitative reporting', 'By pairing dashboards with qualitative audits and counter-metrics', 'By freezing targets permanently', 'By delegating metrics to external auditors alone'], 1, 'Paragraph 3 highlights periodic qualitative audits and rotating counter-metrics.'],
      ['Why is reopen rate cited alongside ticket closure speed?', ['To reward staff who answer phones fastest', 'To ensure speed does not come at the cost of unresolved issues', 'To replace customer satisfaction surveys', 'To reduce software licensing expenses'], 1, 'Reopen rate acts as a counter-metric checking whether rapid closures genuinely solved customer problems.'],
    ],
  ],
  [
    'read-mr-a02', 'The Epistemic Cost of Algorithmic Frictionlessness', 'C1', 'Digital Culture', 4,
    [
      'Contemporary consumer interfaces treat hesitation as a design defect. Autoplay queues, one-click checkout, and predictive summaries compress deliberation into milliseconds, turning browsing into an unbroken current of passive assent.',
      'Yet cognitive psychologists emphasize that modest friction serves an epistemic function: pausing to formulate a search query, turn a physical page, or evaluate competing sources forces working memory to test assumptions rather than merely ratify them.',
      'Reintroducing deliberate seams—such as cooling-off prompts before sharing unverified claims or chronological feeds that actually end—does not signify technological regression; it restores agency to human judgment.',
    ],
    [
      ['epistemic', '/ˌep.ɪˈstiː.mɪk/', 'adj', 'Relating to knowledge, belief formation, and how truth is validated.', 'Frictionless feeds carry subtle epistemic consequences for civic debate.'],
      ['assent', '/əˈsent/', 'noun', 'Agreement or approval, often implicit or unspoken.', 'Autoplay nudges viewers into passive assent rather than conscious choice.'],
      ['ratify', '/ˈræt.ɪ.faɪ/', 'verb', 'To confirm or accept something formally or uncritically.', 'Echo chambers tend to ratify existing biases rather than challenge them.'],
      ['seam', '/siːm/', 'noun', 'A visible boundary or deliberate pause built into an interface.', 'Designers can add intentional seams that invite brief reflection.'],
    ],
    [
      ['How do modern consumer interfaces typically regard user hesitation?', ['As an essential safety mechanism', 'As a flaw to be engineered away', 'As a legal compliance requirement', 'As proof of high engagement'], 1, 'Paragraph 1 states that contemporary interfaces treat hesitation as a design defect.'],
      ['According to cognitive psychologists, what does modest friction accomplish?', ['It slows network bandwidth', 'It encourages working memory to examine assumptions critically', 'It increases impulse purchases', 'It eliminates the need for search engines'], 1, 'Paragraph 2 explains that pauses prompt working memory to test rather than merely ratify assumptions.'],
      ['Which of the following is presented as an example of a deliberate seam?', ['Infinite vertical scroll', 'One-click checkout', 'A chronological feed that reaches a clear ending', 'Predictive autoplay'], 2, 'Paragraph 3 cites cooling-off prompts and chronological feeds that actually end.'],
      ['What is the author’s overall stance toward introducing deliberate friction?', ['It is an outdated aesthetic preference', 'It protects human agency without representing technological regression', 'It should be outlawed in commercial apps', 'It matters only for print journalism'], 1, 'Paragraph 3 argues deliberate seams restore agency to human judgment rather than signifying regression.'],
    ],
  ],
  [
    'read-mr-a03', 'Urban Heat Islands and the Microclimate of Asphalt', 'C1', 'Urban Ecology', 4,
    [
      'Dark bituminous roofs and expansive asphalt roadways absorb up to ninety percent of incoming solar radiation, radiating stored thermal energy long after sunset. Consequently, densely paved metropolitan cores frequently register nighttime temperatures four to six degrees Celsius warmer than surrounding rural pastures.',
      'This thermal disparity is rarely distributed evenly across a city. Historically underinvested neighborhoods with sparse tree canopies and minimal permeable parkland bear disproportionate cardiovascular strain during multi-day heatwaves.',
      'Municipal planners are increasingly treating urban forestry, reflective cool-pavement coatings, and shaded transit corridors not as decorative amenities, but as critical public-health infrastructure comparable to clean water mains.',
    ],
    [
      ['bituminous', '/bɪˈtjuː.mɪ.nəs/', 'adj', 'Containing or made from dark tar-like asphalt materials.', 'Bituminous roofing absorbs substantial solar heat throughout summer afternoons.'],
      ['disparity', '/dɪˈspær.ə.ti/', 'noun', 'A marked, often unfair difference between groups or areas.', 'Satellite thermal maps expose stark temperature disparities across districts.'],
      ['permeable', '/ˈpɜːr.mi.ə.bəl/', 'adj', 'Allowing water or air to pass through rather than sealing the surface.', 'Permeable paving cools streets while reducing storm-drain flooding.'],
      ['amenity', '/əˈmiː.nə.ti/', 'noun', 'A desirable feature that adds comfort rather than serving basic survival.', 'Shade trees are shifting from optional amenity to essential health infrastructure.'],
    ],
    [
      ['Why do metropolitan cores stay markedly warmer than rural areas after sunset?', ['Because skyscrapers block all evening wind', 'Because dark roofs and asphalt re-emit stored solar energy at night', 'Because rural pastures reflect zero sunlight', 'Because subway lines heat surface sidewalks'], 1, 'Paragraph 1 notes dark surfaces absorb up to 90% of solar radiation and radiate thermal energy after sunset.'],
      ['Which urban districts experience the greatest health risk during prolonged heatwaves?', ['Coastal industrial ports', 'Neighborhoods lacking tree canopy and permeable parkland', 'Suburban cul-de-sacs with lawns', 'High-altitude business districts'], 1, 'Paragraph 2 links sparse canopies and minimal parkland in underinvested neighborhoods to higher cardiovascular strain.'],
      ['How are planners reframing urban trees and cool-pavement coatings?', ['As luxury real-estate branding', 'As temporary summer experiments', 'As core public-health infrastructure on par with water mains', 'As private homeowner responsibilities'], 2, 'Paragraph 3 compares them to clean water mains rather than decorative amenities.'],
      ['What is the tone of the passage?', ['Satirical and dismissive', 'Analytical and policy-oriented', 'Nostalgic and poetic', 'Alarmist without evidence'], 1, 'The passage explains physical mechanisms and municipal policy responses calmly and analytically.'],
    ],
  ],
  [
    'read-mr-a04', 'Jevons Paradox in the Age of Energy Efficiency', 'C1', 'Environmental Economics', 4,
    [
      'In 1865, economist William Stanley Jevons startled British industrialists by demonstrating that James Watt’s far more efficient steam engine had triggered a dramatic surge—not a decline—in national coal consumption. By lowering the effective cost of steam power, efficiency unlocked dozens of previously uneconomical factory applications.',
      'The same rebound effect persists in twenty-first-century computing and aviation. More fuel-efficient aircraft make long-weekend regional flights affordable to millions, while energy-sparing data chips encourage firms to run vastly larger computational workloads.',
      'Efficiency remains indispensable for decarbonization, yet policy analysts caution that technical gains alone rarely cap aggregate emissions unless paired with explicit carbon pricing or absolute resource ceilings.',
    ],
    [
      ['rebound effect', '/ˈriː.baʊnd ɪˌfekt/', 'phrase', 'A rise in total consumption that partially or fully offsets efficiency gains.', 'Lower driving costs can create a rebound effect in annual mileage.'],
      ['uneconomical', '/ˌʌn.iː.kəˈnɒm.ɪ.kəl/', 'adj', 'Too costly to be financially worthwhile under current conditions.', 'Cheaper batteries turned once-uneconomical microgrids into viable projects.'],
      ['aggregate', '/ˈæɡ.rɪ.ɡət/', 'adj', 'Formed by combining all individual parts into a single total.', 'Aggregate demand rose even though per-unit energy use dropped sharply.'],
      ['ceiling', '/ˈsiː.lɪŋ/', 'noun', 'An upper limit legally or structurally placed on a quantity.', 'Regulators imposed an absolute ceiling on regional industrial emissions.'],
    ],
    [
      ['Why did Watt’s efficient steam engine increase Britain’s total coal use?', ['Because the engine burned dirtier grades of coal', 'Because cheaper steam power made many new industrial uses profitable', 'Because coal mines lowered safety regulations', 'Because older engines could not be retired'], 1, 'Paragraph 1 explains lower effective cost unlocked dozens of previously uneconomical applications.'],
      ['Which contemporary sectors are used to illustrate the rebound effect?', ['Agriculture and textile weaving', 'Computing data centers and commercial aviation', 'Maritime shipping and steel smelting', 'Residential plumbing and timber'], 1, 'Paragraph 2 cites fuel-efficient aircraft and energy-sparing data chips.'],
      ['According to policy analysts, what must accompany efficiency gains to cap total emissions?', ['Voluntary corporate pledges only', 'Explicit carbon pricing or absolute resource ceilings', 'A moratorium on engineering research', 'Higher airline baggage fees'], 1, 'Paragraph 3 specifies explicit carbon pricing or absolute resource ceilings.'],
      ['Does the passage argue that energy efficiency is useless?', ['Yes, because it always doubles emissions', 'No; it calls efficiency indispensable while warning it is insufficient alone', 'Yes, except in nineteenth-century Britain', 'It takes no position on efficiency'], 1, 'Paragraph 3 explicitly calls efficiency indispensable yet insufficient by itself.'],
    ],
  ],
  [
    'read-mr-a05', 'The Silent Architecture of Submarine Data Cables', 'C1', 'Global Infrastructure', 4,
    [
      'Popular imagery associates the cloud with orbital satellites, yet more than ninety-eight percent of intercontinental internet traffic travels along garden-hose-thin fiber-optic cables resting on the abyssal ocean floor.',
      'Traversing underwater ridges and tectonic fault lines, these conduits carry trillions of dollars in daily financial settlements alongside ordinary video calls. Near shallow coastal shelves, bottom-trawling fishing nets and dragging ship anchors account for roughly two-thirds of annual cable faults.',
      'Because specialized repair vessels are scarce and geopolitical chokepoints such as the Red Sea concentrate dozens of trunk lines into narrow corridors, insurers and telecom consortia now invest heavily in redundant routing across diverse ocean basins.',
    ],
    [
      ['abyssal', '/əˈbɪs.əl/', 'adj', 'Relating to the deepest, darkest depths of the ocean floor.', 'Deep-sea cables cross the abyssal plain miles beneath commercial shipping lanes.'],
      ['conduit', '/ˈkɒn.dju.ɪt/', 'noun', 'A channel or pipe through which signals, fluids, or resources pass.', 'Subsea cables serve as the primary conduit for global capital markets.'],
      ['chokepoint', '/ˈtʃəʊk.pɔɪnt/', 'noun', 'A narrow geographic passage where traffic is heavily concentrated and vulnerable.', 'Maritime chokepoints pose systemic risks for both oil tankers and data cables.'],
      ['redundant', '/rɪˈdʌn.dənt/', 'adj', 'Deliberately duplicated as a backup in case a primary component fails.', 'Redundant cable paths allow packets to reroute within milliseconds of a break.'],
    ],
    [
      ['What misconception does the opening paragraph correct?', ['That ocean water blocks light signals', 'That most intercontinental internet traffic moves via satellites', 'That fiber cables are as wide as oil pipelines', 'That satellites are cheaper than terrestrial towers'], 1, 'Paragraph 1 notes over 98% of intercontinental traffic travels via submarine cables rather than satellites.'],
      ['What causes approximately two-thirds of subsea cable faults near coasts?', ['Deep-sea volcanic eruptions', 'Bottom-trawling fishing gear and dragging ship anchors', 'Shark bites along mid-ocean ridges', 'Saltwater corrosion of glass fibers'], 1, 'Paragraph 2 attributes roughly two-thirds of coastal faults to trawling nets and dragging anchors.'],
      ['Why does the Red Sea worry telecommunications consortia?', ['It is too deep for repair vessels to reach', 'Many trunk lines converge inside a narrow strategic corridor', 'Satellite signals fail above desert coastlines', 'Fishing fleets are banned there'], 1, 'Paragraph 3 describes it as a geopolitical chokepoint concentrating dozens of trunk lines.'],
      ['How are operators strengthening the global network against outages?', ['By replacing cables with low-orbit balloons', 'By building redundant routes across multiple ocean basins', 'By shutting down traffic during winter storms', 'By outlawing financial settlements over fiber'], 1, 'Paragraph 3 points to investment in redundant routing across diverse ocean basins.'],
    ],
  ],
  [
    'read-mr-a06', 'Why Translation Is Always an Act of Interpretation', 'C2', 'Linguistics', 4,
    [
      'Novice bilinguals often imagine literary translation as lexical substitution—swapping one dictionary entry for its foreign twin while preserving syntax intact. Experienced translators quickly discover that no two languages carve human experience along identical boundaries.',
      'A verb tense that carries evidential nuance in Turkish, distinguishing witnessed fact from hearsay, has no effortless one-word English equivalent; rendering it requires delicate shifts in adverbs, rhythm, or narrative distance. Similarly, cultural registers—whether formal deference or wry understatement—evaporate if rendered literally.',
      'Great translations therefore aspire not to word-for-word fidelity, which yields stilted prose, but to functional equivalence: recreating in the target reader the emotional cadence and intellectual texture the original evoked in its own audience.',
    ],
    [
      ['lexical', '/ˈlek.sɪ.kəl/', 'adj', 'Relating to the words or vocabulary of a language.', 'Lexical precision matters most when drafting international treaties.'],
      ['evidential', '/ˌev.ɪˈden.ʃəl/', 'adj', 'Marking the speaker’s source of knowledge—direct observation versus report.', 'Turkish grammar encodes evidential distinctions directly in past-tense suffixes.'],
      ['stilted', '/ˈstɪl.tɪd/', 'adj', 'Stiff, unnatural, and overly formal in tone or phrasing.', 'Literal translation of idioms almost always produces stilted dialogue.'],
      ['cadence', '/ˈkeɪ.dəns/', 'noun', 'The rhythmic flow and rise-and-fall pattern of spoken or written prose.', 'The translator carefully preserved the brisk cadence of the opening monologue.'],
    ],
    [
      ['What naive assumption about translation does the author challenge first?', ['That dictionaries are completely unreliable', 'That translation is simply swapping equivalent words while keeping structure fixed', 'That bilinguals cannot become editors', 'That poetry is easier to translate than technical manuals'], 1, 'Paragraph 1 critiques the notion of simple lexical substitution.'],
      ['Why is Turkish past-tense evidentiality mentioned in paragraph 2?', ['To argue that English lacks adverbs', 'To illustrate a grammatical nuance without a direct one-word English counterpart', 'To claim Turkish prose cannot be translated', 'To explain historical borrowing between European languages'], 1, 'Paragraph 2 uses it to show how languages encode different shades of meaning requiring interpretive choices.'],
      ['What danger does strict word-for-word fidelity introduce?', ['It violates copyright statutes', 'It drains cultural register and yields stiff, unnatural prose', 'It makes manuscripts noticeably shorter', 'It removes all punctuation'], 1, 'Paragraphs 2 and 3 note literal rendering causes registers to evaporate and yields stilted prose.'],
      ['How does the passage define "functional equivalence"?', ['Matching the exact syllable count of every line', 'Evoking a comparable emotional cadence and intellectual texture in the target reader', 'Using only Latin-root cognates', 'Footnoting every idiom in the margin'], 1, 'Paragraph 3 defines functional equivalence as recreating the original’s emotional cadence and intellectual texture.'],
    ],
  ],
  [
    'read-mr-a07', 'The Replication Crisis and Slow Science', 'C1', 'Philosophy of Science', 4,
    [
      'Over the past fifteen years, large-scale replication initiatives in psychology, biomedicine, and economics revealed an unsettling pattern: numerous headline-grabbing findings vanished when independent laboratories repeated the exact experimental protocols with larger sample sizes.',
      'Investigators rarely traced these failures to outright fraud. Instead, perverse publishing incentives rewarded startling, statistically tidy results while consigning null findings to desk drawers—a distortion known as publication bias—and encouraged subtle post-hoc re-analysis until a pattern crossed the arbitrary threshold of significance.',
      'In response, reform-minded journals now champion preregistered study designs, open data repositories, and registered reports that evaluate a study’s methodology before results are known, nudging academia back toward patient, cumulative reliability.',
    ],
    [
      ['replication', '/ˌrep.lɪˈkeɪ.ʃən/', 'noun', 'Repeating a scientific study independently to verify its conclusions.', 'Independent replication separates durable discoveries from statistical flukes.'],
      ['consign', '/kənˈsaɪn/', 'verb', 'To put away or relegate something to an obscure or inferior status.', 'Journals often consigned inconclusive experiments to obscurity.'],
      ['post-hoc', '/ˌpəʊst ˈhɒk/', 'adj', 'Formulated or analyzed only after observing the collected results.', 'Post-hoc subgroup analyses must be treated as exploratory rather than definitive.'],
      ['preregistered', '/ˌpriːˈredʒ.ɪ.stərd/', 'adj', 'Publicly logged with hypotheses and analysis plans before data collection begins.', 'Preregistered clinical trials curb selective reporting of outcomes.'],
    ],
    [
      ['What did large-scale replication projects uncover across several fields?', ['Most famous experiments were fabricated', 'Many prominent findings failed to hold up in larger independent trials', 'Sample sizes have no effect on statistical power', 'Peer review had already eliminated weak studies'], 1, 'Paragraph 1 explains that many headline findings vanished when independently repeated with larger samples.'],
      ['What does "publication bias" refer to in paragraph 2?', ['Excluding non-English journals from indexes', 'Favoring dramatic positive results while leaving null outcomes unpublished', 'Charging readers fees to access articles', 'Publishing preprints without copyediting'], 1, 'Paragraph 2 defines it as rewarding startling results while consigning null findings to desk drawers.'],
      ['How do "registered reports" alter traditional peer review?', ['They abolish statistical thresholds altogether', 'They judge a study’s design and methods before results are collected', 'They require authors to pay replication teams', 'They limit articles to five hundred words'], 1, 'Paragraph 3 states registered reports evaluate methodology before results are known.'],
      ['According to the passage, was deliberate fraud the primary driver of failed replications?', ['Yes, in nearly every audited laboratory', 'No; structural publishing incentives and post-hoc re-analysis were far more common', 'Only in biomedicine', 'The passage does not discuss causes'], 1, 'Paragraph 2 explicitly notes investigators rarely traced failures to outright fraud.'],
    ],
  ],
  [
    'read-mr-a08', 'Adaptive Reuse: Why the Greenest Building Already Exists', 'C1', 'Architecture', 4,
    [
      'When architects calculate a structure’s lifetime climate footprint, operational energy—heating, cooling, and lighting—tells only half the story. The other half is embodied carbon: the immense emissions locked into smelting steel, firing cement kilns, and hauling masonry to the construction site.',
      'Demolishing a structurally sound mid-century office block to erect an ultra-efficient glass tower frequently incurs a carbon debt that takes forty to sixty years of lower utility bills to repay. By contrast, adaptive reuse preserves the heavy concrete or brick skeleton while upgrading insulation, glazing, and heat-pump systems.',
      'Beyond ecological thrift, retaining industrial warehouses, former rail depots, and brick mills anchors civic memory, giving fast-growing neighborhoods architectural texture that freshly poured concrete struggles to counterfeit.',
    ],
    [
      ['embodied carbon', '/ɪmˈbɒd.id ˈkɑːr.bən/', 'phrase', 'Total greenhouse emissions generated in producing and assembling building materials.', 'Reusing existing concrete frames cuts a project’s embodied carbon dramatically.'],
      ['incur', '/ɪnˈkɜːr/', 'verb', 'To bring upon oneself an unwelcome cost, debt, or obligation.', 'Premature demolition can incur decades of avoidable carbon debt.'],
      ['glazing', '/ˈɡleɪ.zɪŋ/', 'noun', 'Glass panels and window assemblies installed in a building envelope.', 'Triple-pane glazing keeps historic brick facades warm without losing daylight.'],
      ['counterfeit', '/ˈkaʊn.tə.fɪt/', 'verb', 'To imitate something authentic artificially or unconvincingly.', 'New master-planned plazas rarely counterfeit the patina of older districts.'],
    ],
    [
      ['What does "embodied carbon" encompass?', ['Only the electricity consumed after tenants move in', 'Emissions generated from producing, firing, and transporting building materials', 'Carbon absorbed by rooftop gardens', 'Vehicle exhaust in underground garages'], 1, 'Paragraph 1 defines embodied carbon as emissions from smelting steel, firing cement, and hauling masonry.'],
      ['Why can replacing an older building with a high-efficiency tower still worsen climate outcomes in the medium term?', ['Glass towers cannot use heat pumps', 'The carbon debt from demolition and new construction takes decades to pay back', 'Older buildings always use less electricity', 'Municipal codes forbid solar panels on glass roofs'], 1, 'Paragraph 2 notes the carbon debt can take 40 to 60 years of operational savings to repay.'],
      ['How does adaptive reuse modernize an existing structure?', ['By demolishing the frame and recycling window glass', 'By keeping the heavy structural core while upgrading thermal and mechanical systems', 'By prohibiting modern heating equipment', 'By adding plastic siding over brickwork'], 1, 'Paragraph 2 describes preserving the concrete or brick skeleton while upgrading insulation, glazing, and heat pumps.'],
      ['What cultural benefit of adaptive reuse is noted in the closing paragraph?', ['Lower municipal property taxes', 'Preserving civic memory and authentic neighborhood character', 'Faster elevator speeds', 'Simpler zoning hearings'], 1, 'Paragraph 3 highlights civic memory and architectural texture.'],
    ],
  ],
  [
    'read-mr-a09', 'The Paradox of Sovereign Debt and Inflation Expectations', 'C2', 'Macroeconomics', 4,
    [
      'Central bankers spend disproportionate energy crafting a single sentence in quarterly policy statements because modern inflation behaves less like a purely mechanical furnace and more like a collective expectation. When households and firms firmly believe price stability will endure, temporary supply shocks rarely spiral into entrenched wage-price cycles.',
      'Credibility, however, is asymmetric: earned painstakingly over decades of consistent restraint, yet jeopardized swiftly if markets suspect monetary authorities are subordinating price stability to ease the government’s borrowing costs—a predicament economists call fiscal dominance.',
      'Preserving institutional independence between treasuries and central banks is therefore not an arcane technocratic preference; it lowers borrowing spreads across the entire economy by reassuring savers that long-term contracts will hold their real value.',
    ],
    [
      ['entrenched', '/ɪnˈtrentʃt/', 'adj', 'Firmly established and difficult to dislodge once set in place.', 'Once inflation expectations become entrenched, disinflation grows far costlier.'],
      ['asymmetric', '/ˌeɪ.sɪˈmet.rɪk/', 'adj', 'Unequal or unbalanced between two directions or sides.', 'Reputational risk is asymmetric: trust builds slowly and vanishes overnight.'],
      ['subordinate', '/səˈbɔːr.dɪ.neɪt/', 'verb', 'To treat one objective as secondary or subservient to another.', 'Markets penalize banks suspected of subordinating inflation targets to politics.'],
      ['arcane', '/ɑːrˈkeɪn/', 'adj', 'Obscure and understood only by specialists.', 'Central-bank independence is far more practical than an arcane legal quirk.'],
    ],
    [
      ['Why do central banks scrutinize every word of their quarterly communications?', ['Because journalists penalize grammatical errors', 'Because public expectations strongly shape whether temporary shocks become persistent inflation', 'Because interest rates cannot be changed without parliament', 'Because banks publish only once per decade'], 1, 'Paragraph 1 explains that anchored expectations prevent temporary shocks from spiraling into wage-price cycles.'],
      ['What is "fiscal dominance"?', ['A policy of eliminating all corporate taxes', 'A state where monetary policy yields to the need to keep government debt cheap', 'A trade surplus maintained for ten consecutive years', 'A rule banning central banks from holding foreign currency'], 1, 'Paragraph 2 defines fiscal dominance as subordinating price stability to ease government borrowing costs.'],
      ['Why does the author call credibility "asymmetric"?', ['Because it matters only to wealthy bondholders', 'Because it takes decades to build but can be lost rapidly', 'Because domestic and foreign banks measure it differently', 'Because deflation never affects expectations'], 1, 'Paragraph 2 contrasts earning credibility painstakingly over decades with jeopardizing it swiftly.'],
      ['What practical benefit does central-bank independence yield for the broader economy?', ['It guarantees zero unemployment', 'It narrows borrowing spreads by protecting the real value of long-term contracts', 'It eliminates currency exchange fluctuations', 'It removes the need for fiscal budgets'], 1, 'Paragraph 3 links independence to lower borrowing spreads and stable real contract values.'],
    ],
  ],
  [
    'read-mr-a10', 'When Legal Precedent Meets Generative Authorship', 'C1', 'Intellectual Property', 4,
    [
      'Copyright statutes were drafted in an era when creative expression bore an unmistakable human signature—a composer’s manuscript, a photographer’s framing, a programmer’s hand-typed algorithm. Contemporary software systems capable of synthesizing prose, visual art, and musical scores from statistical patterns unsettle that foundational premise.',
      'Courts and copyright offices now wrestle with two distinct questions: first, whether ingesting vast corpora of protected works to calibrate model weights constitutes transformative fair use or unlicensed appropriation; and second, how much human curation is required before a computer-assisted output merits exclusive protection.',
      'Whichever legal doctrines prevail, licensing frameworks are already shifting toward collective opt-in archives and provenance metadata—attempts to reconcile technological velocity with the economic livelihood of working artists.',
    ],
    [
      ['premise', '/ˈprem.ɪs/', 'noun', 'A foundational assumption on which an argument or system rests.', 'Automated synthesis tests the human-authorship premise of copyright law.'],
      ['corpus', '/ˈkɔːr.pəs/', 'noun', 'A large, structured collection of written texts or media.', 'Linguists analyzed a historical corpus spanning three centuries of print.'],
      ['appropriation', '/əˌprəʊ.priˈeɪ.ʃən/', 'noun', 'Taking or using someone else’s work or property without authorization.', 'Disputes hinge on distinguishing fair transformation from unlicensed appropriation.'],
      ['provenance', '/ˈprɒv.ə.nəns/', 'noun', 'The documented origin and chain of custody of an artwork or dataset.', 'Cryptographic provenance metadata verifies how an image was created.'],
    ],
    [
      ['What core assumption of traditional copyright law is challenged by modern synthesis tools?', ['That music lasts longer than books', 'That creative works carry clear human authorship', 'That publishers own printing presses', 'That software cannot be patented'], 1, 'Paragraph 1 notes copyright assumed creative expression bore an unmistakable human signature.'],
      ['What are the two central legal questions identified in paragraph 2?', ['Taxation rates and international shipping', 'Training-data legality and the threshold of human authorship for outputs', 'Hardware patents and trade secrets', 'Libel liability and broadcast licensing'], 1, 'Paragraph 2 contrasts training-corpus fair use versus human curation thresholds for outputs.'],
      ['What emerging market mechanisms are cited in paragraph 3?', ['Abolishing all copyright after five years', 'Collective opt-in licensing archives and provenance metadata', 'Banning digital distribution of illustrations', 'Mandatory government stipends for all software engineers'], 1, 'Paragraph 3 highlights collective opt-in archives and provenance metadata.'],
      ['What tension are these emerging frameworks trying to balance?', ['Print versus radio broadcasters', 'Rapid technological innovation and the economic viability of human creators', 'Domestic judges versus foreign diplomats', 'Open-source code versus hardware warranties'], 1, 'Paragraph 3 closes by referencing technological velocity and the economic livelihood of working artists.'],
    ],
  ],
  [
    'read-mr-a11', 'Chronobiology and the Cost of Social Jetlag', 'C1', 'Neuroscience', 4,
    [
      'Long before electric streetlights flattened night into perpetual dusk, mammalian physiology evolved tightly synchronized circadian oscillators governed by morning blue-wavelength light. Today, shifting sleep schedules by three hours between workdays and weekends induces a chronic misalignment chronobiologists call social jetlag.',
      'Unlike an occasional transoceanic flight, social jetlag repeats fifty-two times a year. Longitudinal cohorts link persistent circadian drift to impaired glucose sensitivity, blunted prefrontal executive focus, and elevated mood volatility—even when total weekly sleep duration appears adequate on paper.',
      'Encouragingly, modest structural adjustments yield measurable relief: delaying early-morning school and shift start times, maximizing outdoor daylight within an hour of waking, and dimming overhead LEDs after sunset help anchor biological clocks without requiring austere lifestyle overhauls.',
    ],
    [
      ['oscillator', '/ˈɒs.ɪ.leɪ.tər/', 'noun', 'A biological or mechanical system that repeats a regular rhythmic cycle.', 'Peripheral cellular oscillators keep digestion aligned with daylight hours.'],
      ['longitudinal', '/ˌlɒn.dʒɪˈtjuː.dɪ.nəl/', 'adj', 'Tracking the same subjects repeatedly over an extended span of years.', 'Longitudinal studies clarified the metabolic cost of rotating night shifts.'],
      ['blunted', '/ˈblʌn.tɪd/', 'adj', 'Weakened, dulled, or reduced in sharpness and responsiveness.', 'Circadian disruption leads to blunted afternoon decision-making focus.'],
      ['austere', '/ɔːˈstɪər/', 'adj', 'Severe, strict, or stripped of everyday comforts.', 'Effective sleep hygiene does not require an austere monastic routine.'],
    ],
    [
      ['What causes "social jetlag"?', ['Flying across time zones for vacations', 'Repeatedly shifting sleep timing between weekdays and weekends', 'Drinking espresso before noon', 'Sleeping in darkened rooms'], 1, 'Paragraph 1 defines it as shifting sleep schedules by several hours between workdays and weekends.'],
      ['Why can social jetlag still harm people whose total weekly sleep hours look sufficient?', ['Because weekend naps erase memory', 'Because circadian misalignment itself disrupts metabolism, focus, and mood', 'Because adults need twelve hours nightly', 'Because alarm clocks damage hearing'], 1, 'Paragraph 2 links persistent circadian drift to metabolic, executive, and mood effects despite adequate totals.'],
      ['Which morning habit helps stabilize biological clocks?', ['Checking emails in bed immediately', 'Getting natural outdoor daylight within an hour of waking', 'Skipping breakfast until midday', 'Wearing dark sunglasses indoors'], 1, 'Paragraph 3 recommends maximizing outdoor daylight within an hour of waking.'],
      ['How does the passage characterize the interventions needed to reduce social jetlag?', ['Impossible without abolishing artificial light', 'Modest, practical structural and lighting adjustments', 'Effective only with prescription sedatives', 'Relevant strictly to airline pilots'], 1, 'Paragraph 3 describes them as modest adjustments requiring no austere lifestyle overhauls.'],
    ],
  ],
  [
    'read-mr-a12', 'The Quiet Resilience of Polycentric Commons', 'C2', 'Political Economy', 4,
    [
      'For decades, textbook economics invoked the "tragedy of the commons" to insist that shared forests, aquifers, and coastal fisheries inevitably face ruin unless privatized or policed by a distant central state. Political economist Elinor Ostrom dismantled that binary by documenting hundreds of communities that sustained shared resources for centuries.',
      'Analyzing Swiss alpine meadows, Japanese mountain timberlands, and Spanish irrigation tribunals, Ostrom identified recurring institutional design principles: clearly bounded user groups, locally tailored rules, participatory monitoring, and graduated sanctions that correct minor infractions without fracturing community trust.',
      'Her Nobel-winning framework does not romanticize localism—small groups can still fail when external shocks overwhelm them—yet it demonstrates that nested, polycentric governance often outperforms rigid top-down mandates.',
    ],
    [
      ['binary', '/ˈbaɪ.nə.ri/', 'noun', 'A rigid framing that presents only two mutually exclusive options.', 'Ostrom challenged the narrow binary between pure privatization and state control.'],
      ['graduated', '/ˈɡrædʒ.u.eɪ.tɪd/', 'adj', 'Increasing progressively in severity or scale step by step.', 'Graduated sanctions deter repeat violations while keeping cooperation intact.'],
      ['infraction', '/ɪnˈfræk.ʃən/', 'noun', 'A minor violation or breach of an established rule.', 'First-time infractions drew polite warnings rather than harsh expulsion.'],
      ['polycentric', '/ˌpɒl.iˈsen.trɪk/', 'adj', 'Having multiple semi-autonomous centers of decision-making that coordinate.', 'Polycentric climate initiatives combine municipal, regional, and national action.'],
    ],
    [
      ['What conventional assumption did Elinor Ostrom challenge?', ['That alpine meadows produce little timber', 'That shared resources must be either privatized or centrally policed to survive', 'That irrigation systems require concrete dams', 'That international treaties always succeed'], 1, 'Paragraph 1 explains Ostrom dismantled the privatization-versus-central-state binary.'],
      ['Why are "graduated sanctions" effective in community-managed commons?', ['They immediately expel anyone who makes a mistake', 'They address minor rule breaches proportionally without destroying social trust', 'They rely entirely on national courts', 'They eliminate the need for monitoring'], 1, 'Paragraph 2 notes graduated sanctions correct minor infractions without fracturing trust.'],
      ['What caveat does paragraph 3 include regarding Ostrom’s findings?', ['Her data came solely from modern software projects', 'Local governance is not infallible and can falter under severe external shocks', 'Central governments should never fund conservation', 'Private property cannot work in agriculture'], 1, 'Paragraph 3 stresses her framework does not romanticize localism because external shocks can still overwhelm small groups.'],
      ['Which regions provided empirical case studies for Ostrom’s principles?', ['Switzerland, Japan, and Spain', 'Brazil, Canada, and Kenya', 'Iceland, Greece, and Peru', 'Australia, Egypt, and Poland'], 0, 'Paragraph 2 cites Swiss meadows, Japanese timberlands, and Spanish irrigation tribunals.'],
    ],
  ],
  [
    'read-mr-a13', 'Microplastics in the Atmospheric Water Cycle', 'C1', 'Environmental Science', 4,
    [
      'Early plastic-pollution research focused almost exclusively on coastal gyres and river mouths, creating the comforting illusion that microplastics remained confined to populated waterways. Recent alpine ice-core samples and remote mountain rain collectors have shattered that assumption.',
      'Synthetic textile fibers shed during laundering and microscopic tire-wear particles abraded from highways become buoyant enough to ride upper-troposphere wind currents for thousands of kilometers before settling inside pristine national parks with snowfall.',
      'Because atmospheric transport bypasses traditional downstream river booms, environmental engineers increasingly argue that upstream interventions—such as washing-machine micro-filters, durable elastomer tire compounds, and natural-fiber standards—offer far higher leverage than end-of-pipe cleanup.',
    ],
    [
      ['gyre', '/ˈdʒaɪər/', 'noun', 'A vast rotating system of circulating ocean currents.', 'Floating debris accumulates slowly inside subtropical ocean gyres.'],
      ['abrade', '/əˈbreɪd/', 'verb', 'To wear away or scrape tiny particles off a surface through friction.', 'Highway traffic continuously abrades microscopic rubber fragments from tires.'],
      ['buoyant', '/ˈbɔɪ.ənt/', 'adj', 'Light enough to float or remain suspended in air or liquid.', 'Fine synthetic filaments remain buoyant in strong updrafts for days.'],
      ['leverage', '/ˈlev.ər.ɪdʒ/', 'noun', 'Strategic power to achieve a disproportionately large impact.', 'Source-level design changes offer greater leverage than coastal beach cleanups.'],
    ],
    [
      ['What assumption did alpine ice cores and remote rain samples overturn?', ['That mountain snowfall is colder than coastal rain', 'That microplastics stay restricted to inhabited rivers and oceans', 'That glass degrades faster than plastic', 'That wind currents never cross continents'], 1, 'Paragraph 1 explains remote alpine samples disproved the idea that microplastics stayed confined to populated waterways.'],
      ['Which two everyday sources of airborne microplastics are specified?', ['Packaging tape and glass bottles', 'Laundered synthetic textiles and abraded highway tires', 'Agricultural fertilizers and coal ash', 'Wooden furniture and paper pulp'], 1, 'Paragraph 2 cites synthetic textile fibers from laundering and tire-wear particles from highways.'],
      ['Why are downstream river booms insufficient on their own?', ['Because they rust quickly in freshwater', 'Because atmospheric winds carry particles past waterways directly into remote regions', 'Because fish avoid floating barriers', 'Because rain dissolves synthetic fibers'], 1, 'Paragraph 3 notes atmospheric transport bypasses traditional downstream river booms.'],
      ['What strategy do environmental engineers favor instead?', ['Filtering mountain snowmelt before it reaches reservoirs', 'Upstream interventions such as washing-machine filters and improved tire materials', 'Relocating highways away from coastlines', 'Burning collected marine debris at sea'], 1, 'Paragraph 3 highlights washing-machine micro-filters, durable tire compounds, and natural-fiber standards.'],
    ],
  ],
  [
    'read-mr-a14', 'The Economics of Attention Scarcity', 'C1', 'Information Theory', 4,
    [
      'In 1971, polymath Herbert Simon delivered an observation that feels startlingly prophetic half a century later: "A wealth of information creates a poverty of attention." Whenever content becomes virtually free to reproduce and distribute, the true bottleneck shifts from production capacity to human cognitive bandwidth.',
      'This inversion upends classical media economics. Newsrooms and independent creators no longer compete merely against rival publications within their beat; they contend simultaneously with messaging alerts, streaming catalogs, and algorithmic feeds engineered to harvest stray seconds of curiosity.',
      'Consequently, curation—deciding rigorously what to exclude so readers can think deeply about what remains—has become an economically scarce craft worth far more than sheer publishing volume.',
    ],
    [
      ['polymath', '/ˈpɒl.i.mæθ/', 'noun', 'A person of wide-ranging expertise across multiple scholarly fields.', 'Herbert Simon was a polymath spanning economics, psychology, and computer science.'],
      ['prophetic', '/prəˈfet.ɪk/', 'adj', 'Accurately foreseeing future developments long before they unfold.', 'His 1971 warning about attention scarcity reads as remarkably prophetic today.'],
      ['upend', '/ʌpˈend/', 'verb', 'To overturn or radically disrupt an established order or assumption.', 'Zero-cost distribution upended subscription models built around physical scarcity.'],
      ['curation', '/kjʊəˈreɪ.ʃən/', 'noun', 'The disciplined selection, filtering, and organization of valuable material.', 'Thoughtful curation spares readers from drowning in redundant commentary.'],
    ],
    [
      ['What is the core insight behind Herbert Simon’s 1971 quote?', ['Information grows more expensive as libraries expand', 'Abundant information makes human attention the truly scarce resource', 'Television reduces reading comprehension permanently', 'Print newspapers will outlast digital media'], 1, 'Paragraph 1 notes abundant, cheap information shifts the bottleneck to human cognitive bandwidth.'],
      ['How has competition changed for modern newsrooms and creators?', ['They compete only with local print rivals', 'They vie for attention against messaging apps, streaming libraries, and feeds simultaneously', 'They face fewer competitors due to distribution costs', 'They rely strictly on evening broadcast slots'], 1, 'Paragraph 2 explains they contend with messaging alerts, streaming catalogs, and algorithmic feeds at once.'],
      ['According to paragraph 3, what craft has gained value in an era of information surplus?', ['Publishing as many posts per hour as possible', 'Rigorous curation that filters out noise', 'Eliminating editorial review', 'Shortening every article to headlines'], 1, 'Paragraph 3 defines curation—deciding rigorously what to exclude—as an economically scarce craft.'],
      ['What does "inversion" in paragraph 2 refer to?', ['Flipping paper pages backward', 'The shift from scarce information to scarce attention', 'Reversing copyright ownership', 'Moving offices from cities to suburbs'], 1, 'It refers back to paragraph 1’s shift of the bottleneck from production capacity to cognitive bandwidth.'],
    ],
  ],
  [
    'read-mr-a15', 'Why Diplomatic Ambiguity Sometimes Enables Peace', 'C2', 'International Relations', 4,
    [
      'In commercial contract law, vague language is anathema—an open invitation to costly litigation. Yet in international diplomacy, negotiators occasionally deploy "constructive ambiguity" deliberately, drafting clauses broad enough for rival domestic constituencies to claim vital principles were upheld.',
      'Such elastic phrasing can break deadlocks that would otherwise prolong armed conflict or stall trade accords, buying crucial years during which commercial interdependence and cross-border trust quietly thicken.',
      'Still, seasoned diplomats recognize its expiration date. Constructive ambiguity postpones thorny disputes rather than dissolving them; if neither side uses the breathing room to build durable institutions, deferred disagreements eventually resurface under far less forgiving circumstances.',
    ],
    [
      ['anathema', '/əˈnæθ.ə.mə/', 'noun', 'Something intensely disliked, condemned, or fundamentally unacceptable.', 'Unchecked ambiguity is anathema to commercial contract attorneys.'],
      ['constituency', '/kənˈstɪt.ju.ən.si/', 'noun', 'A body of voters, supporters, or stakeholders a leader answers to.', 'Negotiators must sell every compromise to skeptical domestic constituencies.'],
      ['elastic', '/ɪˈlæs.tɪk/', 'adj', 'Flexible enough to stretch across differing interpretations.', 'Elastic wording allowed both delegations to sign the interim framework.'],
      ['resurface', '/ˌriːˈsɜːr.fɪs/', 'verb', 'To emerge again after having been temporarily set aside or hidden.', 'Unresolved border clauses tend to resurface during economic downturns.'],
    ],
    [
      ['How does the passage contrast commercial law with international diplomacy?', ['Both forbid flexible phrasing entirely', 'Commercial law rejects vagueness, whereas diplomacy sometimes uses it constructively', 'Diplomats draft longer contracts than corporate attorneys', 'Commercial treaties require parliamentary ratification'], 1, 'Paragraph 1 contrasts vague wording as anathema in commercial law versus constructive ambiguity in diplomacy.'],
      ['What strategic benefit can constructive ambiguity provide?', ['It permanently settles every territorial claim', 'It breaks deadlocks and creates time for interdependence and trust to develop', 'It eliminates the need for domestic legislatures', 'It prevents trade agreements from taking effect'], 1, 'Paragraph 2 notes it breaks deadlocks and buys years for interdependence and trust to thicken.'],
      ['What long-term risk do seasoned diplomats associate with ambiguous accords?', ['Signatories forget to translate the text', 'Postponed disputes can return later in harsher conditions if institutions are not built', 'Trade volume rises too rapidly', 'International courts immediately void vague treaties'], 1, 'Paragraph 3 warns deferred disagreements resurface under less forgiving circumstances if breathing room is wasted.'],
      ['Which phrase best summarizes the author’s assessment of constructive ambiguity?', ['A flawless blueprint for permanent treaties', 'A temporary bridge useful only when paired with later institution-building', 'A reckless tactic that should never be attempted', 'An accidental product of translation errors'], 1, 'The passage credits it for breaking deadlocks while emphasizing its expiration date without institutional follow-through.'],
    ],
  ],
  [
    'read-mr-a16', 'The Microbiome and the Gut-Brain Axis', 'C1', 'Biomedical Science', 4,
    [
      'For most of modern medical history, the trillions of bacteria inhabiting the human digestive tract were viewed either as benign passengers or potential pathogens. Over the past two decades, genomic sequencing has recast this community as an active metabolic organ in continuous biochemical dialogue with the central nervous system.',
      'Gut microbes synthesize short-chain fatty acids and neurotransmitter precursors while modulating immune signaling along the vagus nerve. Animal experiments and early human trials hint that dietary fiber diversity and fermented foods subtly influence stress resilience and systemic inflammation.',
      'Researchers nevertheless urge restraint against commercial hype: probiotic supplements marketed as miracle mood cures routinely outpace rigorous clinical evidence, underscoring the vast gulf between promising correlations and personalized therapies.',
    ],
    [
      ['benign', '/bɪˈnaɪn/', 'adj', 'Harmless and causing no injury or disease.', 'Most resident gut bacteria are benign or actively beneficial to their host.'],
      ['precursor', '/priːˈkɜːr.sər/', 'noun', 'A biochemical substance from which another compound is formed.', 'Certain microbes produce metabolic precursors involved in serotonin signaling.'],
      ['modulate', '/ˈmɒd.jʊ.leɪt/', 'verb', 'To regulate, fine-tune, or adjust the intensity of a biological process.', 'Dietary metabolites help modulate inflammatory immune responses.'],
      ['outpace', '/ˌaʊtˈpeɪs/', 'verb', 'To move or grow faster than something else can keep up with.', 'Wellness marketing frequently outpaces peer-reviewed clinical verification.'],
    ],
    [
      ['How has genomic sequencing altered medicine’s view of gut bacteria?', ['It proved all intestinal microbes are harmful pathogens', 'It revealed them as an active metabolic organ communicating with the nervous system', 'It showed humans have far fewer bacteria than previously estimated', 'It eliminated the need for dietary fiber'], 1, 'Paragraph 1 explains sequencing recast the microbiome as an active organ in dialogue with the nervous system.'],
      ['Through which anatomical pathway do gut signals partly communicate with the brain?', ['The optic nerve', 'The vagus nerve', 'The carotid artery', 'The spinal marrow'], 1, 'Paragraph 2 explicitly mentions immune signaling along the vagus nerve.'],
      ['Why do scientists caution consumers about mood-boosting probiotic pills?', ['Because probiotics are banned in clinical trials', 'Because commercial marketing claims frequently exceed solid clinical proof', 'Because fermented foods contain no microbes', 'Because genomic sequencing cannot identify bacteria'], 1, 'Paragraph 3 notes supplement hype routinely outpaces rigorous clinical evidence.'],
      ['Which dietary factors are associated with healthier microbiome signaling in paragraph 2?', ['High-sugar beverages and refined starches', 'Diverse dietary fiber and fermented foods', 'Strict fasting and distilled water', 'Synthetic multivitamins alone'], 1, 'Paragraph 2 mentions dietary fiber diversity and fermented foods.'],
    ],
  ],
  [
    'read-mr-a17', 'Why Infrastructure Megaprojects Chronically Overrun Budgets', 'C1', 'Public Policy', 4,
    [
      'High-speed rail tunnels, hydroelectric dams, and flagship sports arenas share an uncanny statistical trait: Oxford scholar Bent Flyvbjerg’s database of sixteen thousand megaprojects shows that nine out of ten exceed initial cost estimates, often by fifty percent or more.',
      'While engineers frequently blame unforeseen geology or volatile steel prices, behavioral audits point to two deeper forces: optimism bias—the human tendency to imagine best-case schedules—and strategic misrepresentation, wherein sponsors deliberately understate costs to secure legislative approval before the project becomes too big to cancel.',
      'Regions that break this cycle rely on reference-class forecasting—anchoring budgets to historical outcomes of comparable completed builds—and modular designs that repeat standardized components rather than inventing bespoke engineering from scratch.',
    ],
    [
      ['uncanny', '/ʌnˈkæn.i/', 'adj', 'Strikingly consistent or strange in a way that commands attention.', 'Cost overruns recur with uncanny regularity across continents and decades.'],
      ['misrepresentation', '/ˌmɪs.rep.rɪ.zenˈteɪ.ʃən/', 'noun', 'Deliberately giving a misleading or inaccurate account of facts.', 'Strategic misrepresentation hides true lifecycle costs until funding is locked in.'],
      ['anchor', '/ˈæŋ.kər/', 'verb', 'To ground an estimate firmly in an objective benchmark.', 'Planners anchored rail projections to completed European tunnel benchmarks.'],
      ['bespoke', '/bɪˈspəʊk/', 'adj', 'Custom-made as a unique one-off rather than standardized.', 'Bespoke station designs add architectural flair at steep schedule risk.'],
    ],
    [
      ['What did Bent Flyvbjerg’s database of megaprojects reveal?', ['Half of all megaprojects finish ahead of schedule', 'Roughly nine in ten exceed their initial budgets, often substantially', 'Only sports arenas suffer major cost overruns', 'Steel prices explain almost every delay'], 1, 'Paragraph 1 states nine out of ten exceed initial estimates, often by 50% or more.'],
      ['What is "strategic misrepresentation" in project budgeting?', ['Forgetting to include inflation formulas', 'Intentionally lowballing costs to win initial political approval', 'Auditing contractors too frequently', 'Refusing to hire external geologists'], 1, 'Paragraph 2 defines it as sponsors deliberately understating costs to secure approval before cancellation becomes impossible.'],
      ['How does reference-class forecasting improve budget realism?', ['By asking contractors to guess worst-case weather', 'By basing projections on actual historical data from similar finished projects', 'By banning public transit investments', 'By outsourcing all design to private banks'], 1, 'Paragraph 3 explains it anchors budgets to historical outcomes of comparable completed builds.'],
      ['Why do modular designs help control megaproject schedules?', ['They eliminate safety inspections', 'They reuse standardized components instead of inventing one-off engineering each time', 'They require fewer workers on site', 'They bypass environmental review'], 1, 'Paragraph 3 contrasts repeating standardized modular components with bespoke engineering.'],
    ],
  ],
  [
    'read-mr-a18', 'The Aesthetics of Negative Space in Visual Design', 'C1', 'Design Theory', 4,
    [
      'Novice designers often regard blank margins on a poster or screen as wasted real estate begging to be filled with badges, dividers, and promotional banners. Master typographers and Japanese spatial theorists—who celebrate the concept of "ma," or meaningful interval—see the opposite: emptiness is an active structural material.',
      'Generous negative space guides the eye along an unambiguous hierarchy, allowing headlines to breathe and complex data tables to become scannable within seconds. When every square centimeter clamors for attention, visual contrast collapses and the viewer retains almost nothing.',
      'Editing out superfluous chrome demands more confidence than adding ornamentation, because restraint forces the remaining words, proportions, and photography to carry the entire communicative burden.',
    ],
    [
      ['interval', '/ˈɪn.tə.vəl/', 'noun', 'A pause, gap, or spatial opening between elements.', 'The Japanese aesthetic of ma treats the interval between forms as alive.'],
      ['clamor', '/ˈklæm.ər/', 'verb', 'To compete loudly or insistently for attention.', 'Too many pop-ups clamor for the reader’s focus simultaneously.'],
      ['superfluous', '/suːˈpɜːr.flu.əs/', 'adj', 'Unnecessary and exceeding what is genuinely required.', 'Stripping away superfluous borders clarified the dashboard immediately.'],
      ['restraint', '/rɪˈstreɪnt/', 'noun', 'Disciplined self-control and deliberate avoidance of excess.', 'Typographic restraint gives editorial layouts lasting authority.'],
    ],
    [
      ['How do novice designers typically misinterpret blank space?', ['As an expensive printing error', 'As unused area that should be crowded with extra elements', 'As a sign of broken stylesheets', 'As suitable only for museums'], 1, 'Paragraph 1 notes novices view blank margins as wasted real estate to be filled.'],
      ['What happens visually when every part of a layout demands equal attention?', ['Users read three times faster', 'Hierarchy and contrast collapse, reducing retention', 'Data tables become more decorative', 'Headlines stand out automatically'], 1, 'Paragraph 2 explains visual contrast collapses and viewers retain almost nothing.'],
      ['Why does the author say removing extra ornamentation requires confidence?', ['Because clients pay strictly by pixel count', 'Because restraint exposes the quality of the core words, proportions, and imagery', 'Because minimalist tools cost more to license', 'Because negative space takes longer to render'], 1, 'Paragraph 3 notes restraint forces the remaining core elements to carry the entire communicative burden.'],
      ['What does the Japanese concept of "ma" highlight?', ['Bright seasonal color palettes', 'The active, meaningful role of empty intervals in composition', 'Handwritten calligraphy strokes', 'Dense multi-column grids'], 1, 'Paragraph 1 defines ma as meaningful interval—treating emptiness as active structural material.'],
    ],
  ],
  [
    'read-mr-a19', 'Bacteriophages and the Post-Antibiotic Horizon', 'C2', 'Microbiology', 4,
    [
      'Broad-spectrum antibiotics transformed once-fatal surgical infections into routine ten-day prescriptions, yet decades of overuse in clinics and livestock have accelerated antimicrobial resistance. Pathogens evolve efflux pumps and protective biofilms far faster than pharmaceutical pipelines can introduce novel chemical classes.',
      'Seeking alternatives, Western clinicians are revisiting bacteriophages—viruses that have co-evolved for billions of years to hunt specific bacterial strains while leaving human cells and beneficial flora unscathed. Unlike static chemical drugs, phages multiply directly at the infection site and can be adapted when bacteria mutate.',
      'Turning bespoke phage cocktails into scalable medicine poses regulatory puzzles: traditional approval pathways assume uniform, unchanging molecules rather than living biological libraries tailored to an individual patient’s pathogen.',
    ],
    [
      ['broad-spectrum', '/ˌbrɔːdˈspek.trəm/', 'adj', 'Effective against a wide variety of bacterial species at once.', 'Broad-spectrum drugs wipe out helpful gut flora alongside target pathogens.'],
      ['unscathed', '/ʌnˈskeɪðd/', 'adj', 'Completely unharmed or untouched by damage.', 'Targeted phage therapy leaves surrounding human tissue unscathed.'],
      ['co-evolve', '/ˌkəʊ.ɪˈvɒlv/', 'verb', 'To evolve jointly in reciprocal adaptation with another organism.', 'Phages and bacteria have co-evolved in an ancient microscopic arms race.'],
      ['scalable', '/ˈskeɪ.lə.bəl/', 'adj', 'Capable of expanding efficiently from isolated cases to widespread clinical use.', 'Standardized phage banks are key to making therapy broadly scalable.'],
    ],
    [
      ['Why is antibiotic development struggling to keep pace with resistant infections?', ['Hospitals have stopped prescribing antibiotics', 'Bacteria evolve defense mechanisms faster than new chemical classes are discovered', 'Chemical drugs cannot be stored at room temperature', 'Livestock no longer receive vaccines'], 1, 'Paragraph 1 states pathogens evolve defenses far faster than pipelines introduce novel chemical classes.'],
      ['What advantage do bacteriophages offer over broad-spectrum antibiotics?', ['They cure viral colds as well as bacterial infections', 'They target specific bacterial strains without harming human cells or beneficial microbes', 'They require zero clinical supervision', 'They remain chemically identical forever'], 1, 'Paragraph 2 explains phages hunt specific bacterial strains while leaving human cells and beneficial flora unscathed.'],
      ['Why do bacteriophages complicate standard drug regulation?', ['Because they are too cheap to patent', 'Because approval frameworks expect fixed chemical compounds rather than customized living libraries', 'Because they can only be administered orally', 'Because they cannot multiply inside the body'], 1, 'Paragraph 3 notes traditional approval pathways assume uniform, unchanging molecules.'],
      ['How does the passage describe the dynamic nature of phages at an infection site?', ['They dissolve before reaching biofilms', 'They replicate locally and can be adapted alongside bacterial mutations', 'They permanently alter human DNA', 'They work only when combined with radiation'], 1, 'Paragraph 2 states phages multiply directly at the site and adapt when bacteria mutate.'],
    ],
  ],
  [
    'read-mr-a20', 'The Hidden Discipline of Institutional Memory', 'C1', 'Organizational Strategy', 4,
    [
      'When rapid staff turnover or corporate restructuring sweeps an organization, financial ledgers register lower payroll costs immediately. What never appears on the quarterly balance sheet is the quiet evaporation of institutional memory—the unwritten grasp of why a legacy safeguard exists, which supplier falters in winter, or how a crisis was averted five years prior.',
      'Organizations stripped of historical context fall prey to Chesterton’s fence: dismantling procedures that appear needlessly bureaucratic simply because no one left in the room remembers the catastrophic failure those rules were built to prevent.',
      'Durable enterprises treat continuity as an active practice—pairing retiring specialists with mid-career successors, maintaining candid post-mortem archives, and rewarding mentors who make tacit knowledge explicit before departing.',
    ],
    [
      ['ledger', '/ˈledʒ.ər/', 'noun', 'An official accounting book or record of financial transactions.', 'Payroll savings appear on the ledger long before knowledge losses surface.'],
      ['safeguard', '/ˈseɪf.ɡɑːrd/', 'noun', 'A protective measure designed to prevent harm or systemic failure.', 'Removing an unfamiliar safeguard without investigation invites repeat outages.'],
      ['tacit', '/ˈtæs.ɪt/', 'adj', 'Understood through experience rather than written down explicitly.', 'Apprenticeships transfer tacit judgment that manuals struggle to capture.'],
      ['post-mortem', '/ˌpəʊstˈmɔːr.təm/', 'noun', 'A structured retrospective analysis conducted after an incident or project.', 'Blameless post-mortem archives prevent teams from repeating identical errors.'],
    ],
    [
      ['Why does losing institutional memory rarely show up in immediate financial reports?', ['Because accountants exclude senior salaries', 'Because payroll savings are visible instantly while unwritten operational wisdom is unmeasured on balance sheets', 'Because software backs up all human judgment', 'Because turnover lowers supplier prices'], 1, 'Paragraph 1 notes lower payroll registers immediately while lost unwritten knowledge never appears on balance sheets.'],
      ['What mistake does the reference to "Chesterton’s fence" illustrate?', ['Refusing to adopt new technologies', 'Removing an existing rule without understanding the problem it originally solved', 'Building overly tall security walls', 'Hiring consultants during restructuring'], 1, 'Paragraph 2 defines it as dismantling seemingly bureaucratic procedures without knowing what failure they prevented.'],
      ['Which concrete practice helps organizations preserve tacit knowledge?', ['Deleting old incident reports after one year', 'Pairing departing veterans with successors and keeping candid post-mortem records', 'Rotating every employee into a new department monthly', 'Replacing mentoring with automated chatbots'], 1, 'Paragraph 3 cites pairing retiring specialists with successors, post-mortem archives, and rewarding mentors.'],
      ['What is meant by "tacit knowledge"?', ['Confidential pricing tables', 'Experience-based know-how that has not yet been formally documented', 'Publicly published training manuals', 'Legal compliance checklists'], 1, 'Tacit knowledge refers to unwritten practical grasp gained through experience, contrasted with explicit documentation.'],
    ],
  ],
  [
    'read-mr-a21', 'How Maritime Containerization Rewrote Global Geography', 'C1', 'Economic History', 4,
    [
      'Before Malcolm McLean loaded fifty-eight standardized aluminum boxes onto a converted tanker in 1956, maritime shipping was an arduous, labor-intensive ballet. Dockworkers spent weeks stowing irregular crates, burlap sacks, and wooden barrels by hand, making port handling the single largest cost of international trade.',
      'The intermodal shipping container—engineered to lock seamlessly onto ships, rail flatcars, and highway chassis without unpacking—slashed loading costs by more than ninety percent. Overnight, historic waterfront docks in London, New York, and Hamburg lost relevance as deep-water automated terminals rose miles downstream.',
      'By collapsing freight friction, a mundane steel rectangle redrew manufacturing geography, enabling supply chains to slice a single smartphone across thirty countries—a triumph of efficiency whose fragility became unmistakable during recent port bottlenecks.',
    ],
    [
      ['arduous', '/ˈɑːr.dʒu.əs/', 'adj', 'Requiring strenuous physical effort and prolonged endurance.', 'Manual cargo loading was arduous, slow, and prone to breakage.'],
      ['intermodal', '/ˌɪn.təˈməʊ.dəl/', 'adj', 'Moving smoothly across ships, trains, and trucks in one sealed unit.', 'Intermodal containers eliminated repetitive unpacking at every border.'],
      ['mundane', '/mʌnˈdeɪn/', 'adj', 'Ordinary, unglamorous, and seemingly unremarkable.', 'Few predicted a mundane steel box would transform global trade more than jet airliners.'],
      ['fragility', '/frəˈdʒɪl.ə.ti/', 'noun', 'Vulnerability to sudden disruption or systemic breakdown.', 'Port closures exposed the hidden fragility of hyper-lean supply chains.'],
    ],
    [
      ['What was the biggest cost driver in sea trade prior to 1956?', ['Marine fuel taxes', 'Slow, manual loading and unloading of irregular cargo at ports', 'Shipbuilding steel shortages', 'Canal toll fees'], 1, 'Paragraph 1 states hand-stowing irregular crates made port handling the single largest trade cost.'],
      ['Why did historic downtown waterfronts decline after containerization?', ['Cities outlawed commercial vessels', 'Automated deep-water container terminals needed vast space outside old urban docks', 'Railways stopped connecting to coastal cities', 'Aluminum boxes floated poorly in rivers'], 1, 'Paragraph 2 explains deep-water automated terminals shifted activity miles downstream from old urban docks.'],
      ['What paradox does the final paragraph highlight about container-driven supply chains?', ['They increased per-unit shipping prices', 'Their remarkable efficiency also created systemic fragility during port disruptions', 'They worked only for agricultural goods', 'They reduced global manufacturing diversity'], 1, 'Paragraph 3 contrasts a triumph of efficiency with unmistakable fragility during port bottlenecks.'],
      ['What made the container truly "intermodal"?', ['Its fireproof interior lining', 'Its standardized dimensions locking directly onto ships, railcars, and trucks', 'Its ability to fold flat when empty', 'Its built-in refrigeration motor'], 1, 'Paragraph 2 notes it locks seamlessly onto ships, rail flatcars, and highway chassis without unpacking.'],
    ],
  ],
  [
    'read-mr-a22', 'The Ephemeral Promise of Digital Archiving', 'C2', 'Information Preservation', 4,
    [
      'Parchment codices copied a thousand years ago remain legible under candlelight today, whereas a floppy disk saved in 1996 is functionally unreadable without museum-grade hardware. Historians warn that the twenty-first century risks becoming a "digital dark age" despite generating more records than all prior millennia combined.',
      'Electronic archives confront a double vulnerability: physical storage media degrade within decades, while proprietary file formats, expired encryption keys, and vanished web links erode accessibility even faster. A museum can shelve a bronze inscription passively; a digital collection demands uninterrupted migration across hardware generations.',
      'Forward-looking archivists counter bit-rot by championing open, human-readable standards, geographically dispersed checksum copies, and legal deposit mandates that treat public web culture as heritage worth stewarding deliberately.',
    ],
    [
      ['ephemeral', '/ɪˈfem.ər.əl/', 'adj', 'Lasting for only a brief time before fading or disappearing.', 'Cloud platforms make much of modern civic culture surprisingly ephemeral.'],
      ['proprietary', '/prəˈpraɪ.ə.tər.i/', 'adj', 'Owned privately and restricted from open public inspection or replication.', 'Proprietary file formats strand archives when software vendors fold.'],
      ['bit-rot', '/ˈbɪt.rɒt/', 'noun', 'Gradual silent corruption or obsolescence of stored digital data.', 'Periodic checksum audits detect silent bit-rot before backups fail.'],
      ['steward', '/ˈstjuː.ərd/', 'verb', 'To care for and manage a valuable resource responsibly over time.', 'National libraries now steward web archives alongside printed volumes.'],
    ],
    [
      ['Why do historians warn of a potential "digital dark age"?', ['Because modern societies produce very few written records', 'Because rapid media decay and format obsolescence threaten long-term readability', 'Because paper manufacturing has ceased', 'Because museums refuse to accept electronic files'], 1, 'Paragraphs 1 and 2 contrast vast record volume with degrading media, proprietary formats, and link rot.'],
      ['How does preserving a bronze inscription differ from preserving a digital archive?', ['Bronze requires constant climate-controlled migration', 'Physical artifacts survive passively on shelves, whereas digital files require continuous migration', 'Digital files never need backup copies', 'Bronze cannot survive candlelight'], 1, 'Paragraph 2 contrasts passive shelving of bronze with uninterrupted hardware migration for digital records.'],
      ['Which practices help archivists combat digital decay?', ['Encrypting all public documents with short-lived keys', 'Open file standards, distributed checksum backups, and legal deposit policies', 'Storing a single master copy on magnetic tape', 'Printing every webpage onto parchment'], 1, 'Paragraph 3 lists open human-readable standards, geographically dispersed checksum copies, and legal deposit mandates.'],
      ['What is the author’s main contrast in the opening sentence?', ['Libraries versus private collectors', 'The durability of medieval parchment versus the rapid obsolescence of 1990s floppy disks', 'Handwriting versus modern printing presses', 'Candlelight versus solar energy'], 1, 'Paragraph 1 directly contrasts thousand-year-old legible parchment with an unreadable 1996 floppy disk.'],
    ],
  ],
  [
    'read-mr-a23', 'Behavioral Nudges Versus Structural Reform', 'C1', 'Behavioral Economics', 4,
    [
      'Over the past fifteen years, "nudge units" embedded inside governments and corporations demonstrated that tiny changes in choice architecture—making pension enrollment automatic or placing fruit at eye level—can shift behavior without coercion or heavy expenditure.',
      'Yet recent meta-analyses temper early euphoria. While nudges excel at smoothing friction around habits people already wish to adopt, their average effect shrinks dramatically when pitted against entrenched commercial incentives, severe income poverty, or crumbling physical infrastructure.',
      'Critics warn of an unintended political trap: treating gentle reminders as a substitute for structural reforms such as clean-air standards or affordable transit shifts systemic responsibility onto individual willpower while leaving root causes intact.',
    ],
    [
      ['coercion', '/kəʊˈɜːr.ʃən/', 'noun', 'Forcing compliance through threats, penalties, or legal compulsion.', 'Nudges steer choices gently without resorting to outright coercion.'],
      ['euphoria', '/juːˈfɔː.ri.ə/', 'noun', 'Intense initial excitement or overconfident enthusiasm.', 'Long-term field audits cooled early euphoria over behavioral shortcuts.'],
      ['meta-analysis', '/ˌmet.ə.əˈnæl.ə.sɪs/', 'noun', 'A statistical synthesis combining results across many independent studies.', 'A 2022 meta-analysis found smaller real-world nudge gains than early trials suggested.'],
      ['intact', '/ɪnˈtækt/', 'adj', 'Remaining untouched, unbroken, or unaltered in its original state.', 'Surface tweaks can leave deeper structural bottlenecks completely intact.'],
    ],
    [
      ['What characterizes a classic behavioral "nudge"?', ['Heavy financial fines for non-compliance', 'Small adjustments to how choices are presented, like automatic enrollment', 'Banning unhealthy foods completely', 'Replacing elected agencies with algorithms'], 1, 'Paragraph 1 cites automatic pension enrollment and fruit placement without coercion.'],
      ['Where do behavioral nudges perform best according to paragraph 2?', ['Eliminating deep income poverty', 'Reducing friction for positive habits people already want to follow', 'Overcoming powerful commercial monopolies alone', 'Rebuilding bridges without tax revenue'], 1, 'Paragraph 2 notes nudges excel at smoothing friction around goals people already wish to adopt.'],
      ['What political risk do critics identify in paragraph 3?', ['Nudges are too expensive for municipal budgets', 'Using nudges as a replacement for structural reform shifts systemic burdens onto individuals', 'Citizens refuse automatic savings plans', 'Meta-analyses cannot measure human behavior'], 1, 'Paragraph 3 warns treating reminders as substitutes for structural reforms shifts systemic responsibility onto individual willpower.'],
      ['What is the tone of the passage toward behavioral economics?', ['Unconditionally enthusiastic', 'Balanced—acknowledging genuine utility while clarifying clear structural limits', 'Hostile to all social science', 'Indifferent to public policy'], 1, 'The passage credits real wins around friction while noting limits revealed by meta-analyses.'],
    ],
  ],
  [
    'read-mr-a24', 'Acoustic Ecology: Listening to the Health of Ecosystems', 'C1', 'Conservation Biology', 4,
    [
      'Traditional biodiversity surveys rely on field biologists trekking through dense forests with clipboards and mist nets—an indispensable method, yet inevitably limited in geographic reach and seasonal continuity. Acoustic ecologists complement boots on the ground by strapping weatherproof microphones to tree trunks across entire watersheds.',
      'A thriving tropical canopy hums with stratified acoustic niches: insects occupy high frequencies, amphibians pulse through the mid-band after dusk, and songbirds claim dawn choruses. When logging, drought, or invasive species fracture an ecosystem, these soundscapes thin out long before satellite imagery detects thinning foliage.',
      'Machine-learning classifiers trained on thousands of hours of field recordings now flag illegal chainsaws in real time and track elusive nocturnal primates, transforming sound itself into an early-warning vital sign for planetary conservation.',
    ],
    [
      ['watershed', '/ˈwɔː.tər.ʃed/', 'noun', 'An area of land draining all rainfall into a shared river system.', 'Sensors deployed across the watershed recorded seasonal migration patterns.'],
      ['stratified', '/ˈstræt.ɪ.faɪd/', 'adj', 'Arranged into distinct, non-overlapping layers or tiers.', 'Healthy forests exhibit richly stratified vocal frequencies across species.'],
      ['soundscape', '/ˈsaʊnd.skeɪp/', 'noun', 'The complete acoustic environment created by natural and human sounds in a place.', 'Drought muted the wetland’s evening soundscape within three weeks.'],
      ['elusive', '/ɪˈluː.sɪv/', 'adj', 'Difficult to locate, observe, or capture directly.', 'Automated recorders confirmed the survival of an elusive nocturnal owl.'],
    ],
    [
      ['What limitation of traditional field surveys do acoustic sensors help overcome?', ['Biologists cannot identify bird species', 'On-foot surveys have constrained geographic coverage and seasonal continuity', 'Satellite images are illegal in national parks', 'Mist nets cannot be used near rivers'], 1, 'Paragraph 1 notes traditional surveys are limited in geographic reach and seasonal continuity.'],
      ['Why can soundscapes warn conservationists earlier than satellite imagery?', ['Satellites cannot see tropical forests at all', 'Animal vocal niches thin out under ecological stress before tree canopies visibly decline', 'Microphones cost more than orbital cameras', 'Insects only sing during droughts'], 1, 'Paragraph 2 explains soundscapes thin out long before satellite imagery detects thinning foliage.'],
      ['How are machine-learning models assisting acoustic conservation teams?', ['By broadcasting louder bird calls into clearcuts', 'By detecting illegal chainsaws in real time and monitoring rare nocturnal animals', 'By replacing all human field biologists permanently', 'By predicting rainfall months ahead'], 1, 'Paragraph 3 notes classifiers flag illegal chainsaws in real time and track elusive nocturnal primates.'],
      ['What does "stratified acoustic niches" mean in paragraph 2?', ['Different species sharing the exact same pitch at noon', 'Different groups of organisms occupying distinct frequency bands and times of day', 'Microphones placed at varying heights in skyscrapers', 'Recording equipment powered by layered solar cells'], 1, 'Paragraph 2 illustrates insects in high frequencies, amphibians in mid-band at dusk, and birds at dawn.'],
    ],
  ],
];

export const MERIDIAN_ADVANCED_READINGS_A: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'advanced',
    cefr,
    topic,
    readTimeMin,
    paragraphs,
    glossary: glossary.map(([term, ipa, pos, definition, example]) => ({ term, ipa, pos, definition, example })),
    questions: questions.map(([prompt, options, answerIndex, explanation], idx) => ({
      id: `${id}-q${idx + 1}`,
      prompt,
      options,
      answerIndex,
      explanation,
    })),
  }),
);
