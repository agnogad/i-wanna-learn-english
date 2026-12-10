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
    'read-at-a01', 'The Economics of Attention and Calm Software Architecture', 'C1', 'Technology & Society', 5,
    [
      'Much of the consumer software built over the past fifteen years inherited an advertising-derived premise: that longer dwell time equates automatically to higher user satisfaction. Interface patterns such as infinite scroll, intermittent variable rewards, and bright crimson counters were engineered deliberately to extend sessions past conscious intent.',
      'A growing cohort of product designers and independent engineers is challenging that orthodoxy through "calm architecture." Rather than maximizing daily minutes, calm tools optimize for swift completion, low cognitive load, and graceful exit—leaving the reader clearer when they close the tab than when they opened it.',
      'Interestingly, subscription metrics suggest this restraint is not merely altruistic: discerning adult professionals renew tools that respect their focus at markedly higher rates than noisy platforms competing for constant eyeballs.',
    ],
    [
      ['dwell time', '/dwel taɪm/', 'noun', 'The total duration a user stays on a page or inside an app.', 'Advertising models often mistake prolonged dwell time for real value.'],
      ['orthodoxy', '/ˈɔːr.θə.dɒk.si/', 'noun', 'Widely accepted conventional doctrine or standard practice.', 'Calm design quietly challenges engagement-first industry orthodoxy.'],
      ['altruistic', '/ˌæl.truˈɪs.tɪk/', 'adj', 'Motivated purely by unselfish care for others’ wellbeing.', 'Respecting user focus proves commercially sound as well as altruistic.'],
      ['discerning', '/dɪˈsɜːr.nɪŋ/', 'adj', 'Showing sharp, mature judgment and refined taste.', 'Discerning learners immediately value clean, ad-free typography.'],
    ],
    [
      ['What advertising-era premise shaped much recent consumer software?', ['Faster exits build loyalty', 'Longer screen dwell time automatically signals higher user satisfaction', 'Subscriptions never work', 'Minimal text lowers costs'], 1, 'Paragraph 1 notes ad-derived design equated dwell time with satisfaction.'],
      ['What core outcomes does "calm architecture" optimize for instead?', ['Infinite scrolling and loud badges', 'Swift completion, low cognitive load, and graceful exit', 'Hourly push notifications', 'Complex nested menus'], 1, 'Paragraph 2 defines calm architecture around clarity and graceful exit.'],
      ['Why does paragraph 3 describe calm restraint as "not merely altruistic"?', ['Because discerning professionals renew calm subscription tools at higher rates', 'Because calm tools charge triple', 'Because engineers dislike color', 'Because laws mandate it'], 0, 'Paragraph 3 points to stronger subscription retention among discerning adults.'],
      ['What is the author’s overall tone toward calm software design?', ['Deeply skeptical', 'Analytical and warmly supportive', 'Indifferent', 'Humorous'], 1, 'The passage evaluates business and cognitive evidence favorably.'],
    ],
  ],
  [
    'read-at-a02', 'How Maritime Containerization Quietly Redrew Global Geography', 'C1', 'Economic History', 5,
    [
      'When historians list transformative twentieth-century inventions, jets, semiconductors, and antibiotics dominate headlines—yet few innovations reshaped global living standards more profoundly than a plain corrugated steel box introduced in 1956.',
      'Before standardized intermodal containers, loading a single cargo vessel required dozens of dockworkers hoisting heterogeneous sacks, crates, and barrels over a full week, inflating freight costs and port theft alike. Standard twist-lock steel boxes slashed loading times from days to hours, allowing seamless handoffs between ocean vessels, rail flats, and highway chassis.',
      'The secondary consequences proved equally dramatic: historic downtown waterfronts emptied of noisy warehouses and transformed into public promenades, while global supply chains stretched seamlessly across continents.',
    ],
    [
      ['corrugated', '/ˈkɒr.ə.ɡeɪ.tɪd/', 'adj', 'Shaped into alternating parallel ridges for structural rigidity.', 'Corrugated steel walls resist harsh ocean stacking loads.'],
      ['heterogeneous', '/ˌhet.ər.əˈdʒiː.ni.əs/', 'adj', 'Composed of varied, mismatched shapes or types.', 'Handling heterogeneous crates by hand kept ships docked for days.'],
      ['slash', '/slæʃ/', 'verb', 'To reduce a cost, time, or figure dramatically.', 'Intermodal cranes slashed port turnaround from a week to hours.'],
      ['promenade', '/ˌprɒm.əˈnɑːd/', 'noun', 'A broad public walking avenue along a harbor or coast.', 'Former shipping piers became sunlit civic promenades.'],
    ],
    [
      ['Why does the author call the shipping container an overlooked invention?', ['It never left New Jersey', 'It reshaped global trade and cities profoundly despite receiving fewer headlines than jets or chips', 'It was banned in Europe', 'It only carries grain'], 1, 'Paragraph 1 contrasts headline technologies with the plain steel box.'],
      ['What bottleneck plagued pre-container ports?', ['Too many automated cranes', 'Slow manual handling of mismatched sacks and crates taking days', 'Short ocean ships', 'Lack of railroads'], 1, 'Paragraph 2 highlights week-long manual loading of heterogeneous cargo.'],
      ['What made "intermodal" containers uniquely efficient?', ['They floated independently', 'Standardized boxes transferred effortlessly among ships, trains, and trucks', 'They weighed almost nothing', 'They eliminated customs'], 1, 'Paragraph 2 highlights seamless ship-rail-truck handoffs.'],
      ['How did containerization reshape historic city waterfronts?', ['Ports moved to deep automated terminals, freeing old piers to become public promenades', 'Waterfronts disappeared underwater', 'Factories doubled downtown', 'Fishing ended'], 0, 'Paragraph 3 links container terminals to rejuvenated civic waterfronts.'],
    ],
  ],
  [
    'read-at-a03', 'Why Scientific Replication Deserves as Much Prestige as Discovery', 'C2', 'Philosophy of Science', 5,
    [
      'Academic journals and media desks naturally gravitate toward bold, counterintuitive breakthroughs—novel findings promising dramatic shifts in psychology, nutrition, or medicine. By contrast, painstaking studies that independently re-test an earlier claim rarely command front-page coverage or career-making grants.',
      'Yet this asymmetric incentive structure introduces a quiet vulnerability: when novelty is rewarded disproportionately over verification, statistically fragile findings can linger in textbooks and clinical habits for decades before anyone checks whether they hold up across larger, diverse samples.',
      'Leading research consortia are now correcting the balance through pre-registered protocols, open datasets, and dedicated replication fellowships—recognizing that durable science rests not on solitary headlines, but on findings sturdy enough to withstand independent scrutiny.',
    ],
    [
      ['gravitate toward', '/ˈɡræv.ɪ.teɪt tɔːrd/', 'verb', 'To move naturally or be drawn steadily toward something.', 'Headlines inevitably gravitate toward dramatic new claims.'],
      ['asymmetric', '/ˌeɪ.sɪˈmet.rɪk/', 'adj', 'Unevenly balanced between two sides or incentives.', 'Asymmetric career incentives discourage unglamorous verification.'],
      ['consortium', '/kənˈsɔːr.ti.əm/', 'noun', 'An association of multiple independent institutions collaborating toward a shared goal.', 'An international research consortium pooled twelve regional labs.'],
      ['scrutiny', '/ˈskruː.tɪ.ni/', 'noun', 'Careful, thorough, critical examination.', 'Robust conclusions always welcome independent peer scrutiny.'],
    ],
    [
      ['What institutional bias does paragraph 1 identify in science publishing?', ['Journals reject all medical papers', 'Novel, striking claims win prestige while independent replication receives far less recognition', 'Labs refuse to publish data', 'Textbooks update daily'], 1, 'Paragraph 1 contrasts prestige for novelty with neglect of replication.'],
      ['What risk arises when verification is under-rewarded?', ['Researchers stop asking questions', 'Fragile findings can persist in practice for decades before being tested broadly', 'Journals shrink in size', 'Grants run out immediately'], 1, 'Paragraph 2 notes fragile results can linger in textbooks and clinics.'],
      ['Which reforms are modern research consortia adopting to rebalance incentives?', ['Banning peer review', 'Pre-registered protocols, open datasets, and replication fellowships', 'Shortening articles to one page', 'Hiding raw figures'], 1, 'Paragraph 3 lists pre-registration, open data, and replication fellowships.'],
      ['According to the passage, what truly defines durable scientific knowledge?', ['Viral media coverage', 'Findings strong enough to survive independent verification', 'Single-lab speed', 'Complex jargon'], 1, 'Paragraph 3 concludes durability rests on surviving independent scrutiny.'],
    ],
  ],
  [
    'read-at-a04', 'The Subtle Craft of Diplomatic Understatement in English', 'C1', 'Pragmatics & Linguistics', 5,
    [
      'Advanced learners who master complex syntax occasionally still misread senior English meetings—not because of unfamiliar words, but because of deliberate understatement. In British and Commonwealth boardrooms especially, "That might prove slightly challenging" rarely translates to minor inconvenience; it frequently signals a firm operational objection.',
      'Similarly, "With respect, we may want to revisit the assumptions" serves as a polite scalpel rather than mild curiosity. Understatement preserves dignity and leaves counterparties room to adjust gracefully without public loss of face.',
      'Becoming fluent at C1–C2 means developing dual fluency: decoding restrained diplomatic cues accurately when listening, while calibrating your own tone to match the room without sacrificing crisp honesty.',
    ],
    [
      ['understatement', '/ˌʌn.dərˈsteɪt.mənt/', 'noun', 'Presenting something serious in deliberately restrained, mild wording.', 'Diplomatic understatement lets teams flag serious flaws calmly.'],
      ['scalpel', '/ˈskæl.pəl/', 'noun', 'A precision surgical blade; metaphorically, sharp yet controlled phrasing.', 'Measured phrasing works like a scalpel rather than a hammer.'],
      ['loss of face', '/lɒs əv feɪs/', 'noun', 'Public embarrassment or loss of professional dignity.', 'Softened disagreement prevents unnecessary loss of face.'],
      ['calibrate', '/ˈkæl.ɪ.breɪt/', 'verb', 'To adjust tone or precision finely to suit a specific context.', 'Skilled negotiators calibrate tone to every regional audience.'],
    ],
    [
      ['What does "That might prove slightly challenging" often mean in a British boardroom?', ['An effortless ten-minute fix', 'A serious, firm operational objection phrased politely', 'Enthusiastic agreement', 'A request for tea'], 1, 'Paragraph 1 notes it frequently signals a firm objection.'],
      ['Why do experienced negotiators use polite understatement?', ['To confuse junior staff', 'To preserve dignity and allow graceful course correction without public embarrassment', 'To lengthen meetings', 'To hide real numbers'], 1, 'Paragraph 2 emphasizes preserving dignity and avoiding loss of face.'],
      ['What two complementary skills define C1–C2 pragmatic fluency here?', ['Speaking faster and using slang', 'Decoding diplomatic cues accurately while calibrating your own clear tone', 'Memorizing legal Latin', 'Avoiding disagreement'], 1, 'Paragraph 3 defines dual fluency as decoding cues and calibrating tone.'],
      ['Does the author advise hiding honesty behind vague politeness?', ['Yes, never state facts', 'No—calibrate tone without sacrificing crisp honesty', 'Only in emails', 'Only with clients'], 1, 'Paragraph 3 explicitly preserves crisp honesty alongside tact.'],
    ],
  ],
  [
    'read-at-a05', 'Why Goodhart’s Law Haunts Algorithmic Metrics', 'C2', 'Systems & Economics', 5,
    [
      'British economist Charles Goodhart famously observed a deceptively simple paradox: "When a measure becomes a target, it ceases to be a good measure." Originally formulated for monetary policy, the principle illuminates recurring failures across education, healthcare, and software management alike.',
      'Once a support center ties bonuses strictly to average call duration under four minutes, agents rationally rush complex customers off the line—driving repeat callbacks upward even as the headline dashboard glows green. Likewise, rewarding newsrooms solely by click velocity crowds out careful investigative reporting.',
      'Resilient organizations counter Goodhart’s Law by pairing efficiency ratios with qualitative guardrails—such as first-contact resolution and customer trust audits—reminding teams that metrics are navigational instruments, never the destination itself.',
    ],
    [
      ['deceptively', '/dɪˈsep.tɪv.li/', 'adv', 'Appearing simpler or easier on the surface than it truly is.', 'Goodhart’s Law is deceptively simple yet remarkably profound.'],
      ['illuminate', '/ɪˈluː.mɪ.neɪt/', 'verb', 'To clarify and shed bright understanding upon a pattern.', 'Systems theory illuminates why narrow targets misfire.'],
      ['guardrail', '/ˈɡɑːrd.reɪl/', 'noun', 'A protective boundary or counter-metric preventing harmful distortion.', 'Pairing speed targets with quality guardrails prevents gaming.'],
      ['qualitative', '/ˈkwɒl.ɪ.tə.tɪv/', 'adj', 'Measured by quality, depth, and human judgment rather than raw count.', 'Qualitative interviews catch flaws raw clicks overlook.'],
    ],
    [
      ['What is the core statement of Goodhart’s Law?', ['Every metric improves automatically', 'When a measure becomes a target, it ceases to be a reliable measure', 'Data should never be tracked', 'Short calls always please callers'], 1, 'Paragraph 1 quotes Goodhart’s classic formulation verbatim.'],
      ['What unintended consequence occurred when call centers rewarded sub-four-minute calls?', ['Satisfaction hit 100%', 'Agents rushed complex callers off the line, increasing repeat callbacks', 'Phone bills vanished', 'Hold music stopped'], 1, 'Paragraph 2 shows narrow speed incentives triggered repeat callbacks.'],
      ['How do resilient organizations guard against metric gaming?', ['By deleting every dashboard', 'By pairing efficiency metrics with qualitative trust and resolution guardrails', 'By hiding targets from staff', 'By rotating managers weekly'], 1, 'Paragraph 3 highlights balancing speed ratios with quality guardrails.'],
      ['What metaphor closes paragraph 3?', ['Metrics are navigational instruments, never the destination itself', 'Data is gold', 'Dashboards are walls', 'Targets are anchors'], 0, 'Paragraph 3 compares metrics to navigational instruments.'],
    ],
  ],
  [
    'read-at-a06', 'Acoustic Ecology: Listening to the Health of Living Ecosystems', 'C1', 'Environmental Science', 5,
    [
      'Walk through an intact temperate forest at dawn and the air layers into an intricate acoustic orchestra: low amphibians along the creek, mid-frequency songbirds in the understory, and high cicadas above the canopy. Ecologists call this natural partition of sound space the "acoustic niche hypothesis."',
      'By deploying tiny solar-powered microphones across remote reefs and woodlands, bioacoustics researchers can now assess biodiversity continuously without disturbing timid wildlife. Healthy coral reefs crackle briskly with snapping shrimp and fish calls, whereas bleached reefs fall hauntingly silent.',
      'Acoustic monitoring even guides active restoration—playing recordings of thriving reefs underwater helps drifting coral larvae locate and recolonize recovering stonework.',
    ],
    [
      ['intact', '/ɪnˈtækt/', 'adj', 'Unbroken, whole, and ecologically undisturbed.', 'Intact wetlands hum with distinct seasonal sound layers.'],
      ['partition', '/pɑːrˈtɪʃ.ən/', 'noun', 'A neat division of shared space or frequency into distinct bands.', 'Species evolve vocal partitions so their calls never overlap.'],
      ['deploy', '/dɪˈplɔɪ/', 'verb', 'To position instruments or resources strategically in the field.', 'Researchers deployed forty weatherproof recorders across the valley.'],
      ['hauntingly', '/ˈhɔːn.tɪŋ.li/', 'adv', 'In a poignant, quiet, deeply memorable way.', 'Damaged reefs often grow hauntingly quiet compared with healthy ones.'],
    ],
    [
      ['What does the "acoustic niche hypothesis" describe?', ['Quiet city parks', 'Different wildlife species occupying separate sound frequency layers without drowning each other out', 'Loud ocean vessels', 'Human concert halls'], 1, 'Paragraph 1 explains how frogs, birds, and insects partition sound space.'],
      ['What practical advantage do solar-powered field microphones offer biologists?', ['They monitor biodiversity continuously without disturbing shy wildlife', 'They catch fish automatically', 'They warm the water', 'They replace satellites'], 0, 'Paragraph 2 highlights continuous, non-invasive monitoring.'],
      ['How does a healthy coral reef sound compared with a bleached one?', ['Healthy reefs crackle vibrantly with shrimp and fish; bleached ones fall eerie and silent', 'Both are completely silent', 'Bleached reefs are louder', 'Reefs produce no sound'], 0, 'Paragraph 2 contrasts lively snapping shrimp with haunting silence.'],
      ['How are reef recordings actively aiding marine restoration?', ['By scaring away boats', 'By helping drifting coral larvae find and settle on recovering reefs', 'By measuring water depth', 'By heating ocean currents'], 1, 'Paragraph 3 describes sound-guided larval recolonization.'],
    ],
  ],
  [
    'read-at-a07', 'The Architecture of Daylight in Northern Civic Buildings', 'C1', 'Design & Architecture', 5,
    [
      'In Helsinki, Gothenburg, and Oslo—where December sunlight skims low along the horizon for barely six hours—daylight is never treated as an architectural afterthought. Nordic architects choreograph every angled skylight, pale birch wall, and deep window reveal to coax scarce winter light deep into interior rooms.',
      'Rather than flooding spaces with harsh direct glare, curved plaster baffles scatter incoming sun softly across ceilings, turning overcast gray skies into luminous, shadow-free reading light. Even modest public pools and commuter rail stations incorporate warm timber acoustics to counterbalance long dark winters.',
      'This quiet mastery reminds builders everywhere that thoughtful passive daylighting elevates human mood and cuts artificial energy demand simultaneously.',
    ],
    [
      ['skim', '/skɪm/', 'verb', 'To glide lightly and close along a surface or horizon.', 'Winter sun skims low across the Nordic Baltic horizon.'],
      ['choreograph', '/ˈkɒr.i.ə.ɡræf/', 'verb', 'To design movement or light paths with deliberate artistry.', 'Master architects choreograph daylight across every hour of winter.'],
      ['baffle', '/ˈbæf.əl/', 'noun', 'An angled ceiling or wall surface that softens and redirects light or sound.', 'Curved plaster baffles diffuse harsh glare into gentle glow.'],
      ['counterbalance', '/ˌkaʊn.tərˈbæl.əns/', 'verb', 'To offset a heavy or gloomy force with an equal uplifting element.', 'Warm pale birch walls counterbalance long December nights.'],
    ],
    [
      ['Why is daylight treated with special reverence in Nordic civic architecture?', ['Glass is banned', 'Low, brief winter sun makes capturing soft light vital to indoor wellbeing', 'Electricity is unavailable', 'Buildings lack roofs'], 1, 'Paragraph 1 points to barely six hours of low December sun.'],
      ['How do curved plaster baffles improve interior light quality?', ['They block daylight completely', 'They scatter sunlight softly across ceilings, removing harsh glare', 'They generate electricity', 'They darken reading tables'], 1, 'Paragraph 2 describes diffusing glare into even luminous light.'],
      ['What material pairs with daylight to warm Nordic stations and pools?', ['Cold raw steel', 'Warm acoustic timber and pale birch', 'Dark black tile', 'Mirrored plastic'], 1, 'Paragraphs 1–2 cite pale birch and warm timber.'],
      ['What twin benefits does passive daylighting deliver?', ['Elevated human mood and reduced artificial lighting energy', 'Faster elevators and cheaper concrete', 'Smaller windows and taller roofs', 'Zero winter snow'], 0, 'Paragraph 3 closes with mood elevation and lower energy demand.'],
    ],
  ],
  [
    'read-at-a08', 'Why Institutional Memory Fades Faster Than Code or Paper', 'C2', 'Organizations', 5,
    [
      'Companies routinely back up terabytes of source code, invoices, and finalized contracts, yet lose their most precious asset almost invisibly: the unwritten rationale explaining why crucial past decisions were made in the first place.',
      'When veteran engineers or editors depart without leaving brief decision logs, successors inevitably stumble into forgotten traps—redesigning a workflow that had already failed twice before, or removing a quirky safeguard whose original regulatory trigger nobody recalls. Sociologists term this quiet amnesia the erosion of institutional memory.',
      'Maintaining lightweight one-page Architecture Decision Records—capturing context, rejected alternatives, and expected trade-offs in plain prose—preserves hard-won wisdom effortlessly across generations of teammates.',
    ],
    [
      ['rationale', '/ˌræʃ.əˈnɑːl/', 'noun', 'The core logical reasoning behind a choice or policy.', 'Recording the rationale matters even more than storing the final slide.'],
      ['successor', '/səkˈses.ər/', 'noun', 'A person who takes over a role or responsibility after someone leaves.', 'Clear decision logs spare successors from repeating costly mistakes.'],
      ['amnesia', '/æmˈniː.ʒə/', 'noun', 'Partial or total loss of memory, applied here to organizations.', 'High turnover accelerates organizational amnesia quickly.'],
      ['erosion', '/ɪˈroʊ.ʒən/', 'noun', 'Gradual wearing away or steady loss over time.', 'Brief written logs halt the slow erosion of institutional memory.'],
    ],
    [
      ['What crucial asset do organizations routinely fail to back up alongside files and code?', ['Desk chairs', 'The underlying rationale explaining why past decisions were made', 'Logo colors', 'Holiday schedules'], 1, 'Paragraph 1 identifies unwritten decision rationale as the forgotten asset.'],
      ['What often happens when veterans leave without documenting decision history?', ['Teams work twice as fast', 'Successors repeat failed experiments or strip away vital safeguards', 'Servers shut down', 'Contracts expire'], 1, 'Paragraph 2 illustrates repeating traps and removing crucial safeguards.'],
      ['What simple tool preserves institutional memory cleanly?', ['Five-hundred-page manuals', 'Lightweight one-page Architecture Decision Records noting context and rejected options', 'Daily four-hour meetings', 'Voice memos only'], 1, 'Paragraph 3 recommends concise one-page Decision Records.'],
      ['Why is recording rejected alternatives valuable?', ['It shames past authors', 'It prevents future teams from wasting months re-exploring dead ends', 'It lengthens reports', 'It hides trade-offs'], 1, 'Paragraphs 2–3 link rejected options directly to avoiding repeat traps.'],
    ],
  ],
  [
    'read-at-a09', 'How Translation Reveals the Hidden Boundaries of Thought', 'C2', 'Linguistics & Literature', 5,
    [
      'Anyone who assumes translation is merely swapping dictionary labels quickly discovers otherwise on the first paragraph of a serious essay. Every language carves human experience along slightly different seams: English distinguishes sharply between "house" and "home", while Turkish compresses subtle evidential certainty directly into past-tense verb suffixes.',
      'Literary translators therefore act less like mechanical converters and more like diplomatic composers, balancing fidelity to the author’s meaning against natural cadence in the target tongue. Clinging rigidly to literal word order produces wooden prose that betrays the original’s effortless vitality.',
      'For C1–C2 learners, translating a favorite short paragraph both ways—from English into your native language and back—illuminates structural habits invisible inside monolingual study.',
    ],
    [
      ['seam', '/siːm/', 'noun', 'A line where two parts join; metaphorically, conceptual borders.', 'Languages divide time and space along subtly different seams.'],
      ['evidential', '/ˌev.ɪˈden.ʃəl/', 'adj', 'Marking grammatically how the speaker knows a fact (witnessed vs. heard).', 'Turkish past endings carry rich evidential nuance English expresses lexically.'],
      ['fidelity', '/fɪˈdel.ə.ti/', 'noun', 'Faithful accuracy to an original text’s meaning and spirit.', 'Great translators balance semantic fidelity with living rhythm.'],
      ['wooden', '/ˈwʊd.ən/', 'adj', 'Stiff, unnatural, and lifeless in style or delivery.', 'Word-for-word translation almost always yields wooden English.'],
    ],
    [
      ['Why does paragraph 1 reject the idea that translation is simple label-swapping?', ['Dictionaries are incomplete', 'Different languages divide concepts and grammatical nuance along distinct seams', 'Grammar rules never change', 'Essays have no verbs'], 1, 'Paragraph 1 contrasts English lexical distinctions with Turkish evidential suffixes.'],
      ['What happens when a translator clings rigidly to literal word order?', ['Accuracy hits 100%', 'Stiff, wooden prose betrays the original’s natural vitality', 'Readers learn faster', 'Books become shorter'], 1, 'Paragraph 2 notes literal syntax produces wooden prose.'],
      ['What metaphor describes skilled literary translators?', ['Mechanical converters', 'Diplomatic composers balancing fidelity and cadence', 'Speed typists', 'Archival printers'], 1, 'Paragraph 2 likens them to diplomatic composers.'],
      ['What high-leverage exercise does paragraph 3 suggest for advanced learners?', ['Avoiding native comparisons', 'Translating a short passage into one’s native tongue and back again', 'Reading only dictionaries', 'Skipping fiction'], 1, 'Paragraph 3 recommends two-way reverse translation of short paragraphs.'],
    ],
  ],
  [
    'read-at-a10', 'The Quiet Resilience of Municipal Water Infrastructure', 'C1', 'Civil Engineering', 5,
    [
      'Clean drinking water arriving silently at the twist of a brass tap is arguably modern civilization’s most taken-for-granted miracle. Beneath every major metropolis lies an intricate labyrinth of pressurized mains, gravity aqueducts, filtration basins, and real-time acoustic leak sensors.',
      'In older European capitals where nineteenth-century cast-iron mains still serve dense neighborhoods, up to a fifth of treated water can vanish silently through hairline cracks. Rather than excavating whole avenues blindly, utilities now deploy smart pressure-zoning valves and acoustic fiber cables that pinpoint leaks to within a single meter overnight.',
      'Proactive maintenance rarely draws ribbon-cutting ceremonies, yet every liter conserved underground buffers cities reliably against warmer, drier summers.',
    ],
    [
      ['labyrinth', '/ˈlæb.ə.rɪnθ/', 'noun', 'A vast, intricate interconnecting network of passages or pipes.', 'An unseen labyrinth of pipes sustains every city block.'],
      ['aqueduct', '/ˈæk.wɪ.dʌkt/', 'noun', 'An engineered channel or bridge carrying clean water across distance.', 'Gravity-fed aqueducts require remarkably little pumping power.'],
      ['excavate', '/ˈek.skə.veɪt/', 'verb', 'To dig open earth or pavement systematically.', 'Acoustic sensors locate leaks before crews excavate a street.'],
      ['proactive', '/ˌproʊˈæk.tɪv/', 'adj', 'Acting ahead of time to prevent breakdowns before crises occur.', 'Proactive pipe renewal avoids costly winter main bursts.'],
    ],
    [
      ['What hidden challenge affects older European city water networks?', ['Lack of rivers', 'Up to a fifth of treated water leaking through aging cast-iron mains', 'Excess rainwater in pipes', 'Too many taps'], 1, 'Paragraph 2 cites up to 20% water loss in aging mains.'],
      ['How do modern utilities locate underground leaks without tearing up whole streets?', ['By shutting water off for weeks', 'Using smart pressure valves and acoustic fiber sensors accurate within a meter', 'By guessing from maps', 'By waiting for surface floods'], 1, 'Paragraph 2 describes pressure zoning and acoustic pinpoint detection.'],
      ['Why does proactive pipe maintenance seldom make flashy news?', ['It costs nothing', 'Prevented failures are invisible and lack ribbon-cutting ceremonies', 'Engineers forbid press', 'Water pipes never age'], 1, 'Paragraph 3 notes quiet maintenance lacks ribbon-cutting spectacle.'],
      ['What growing climate pressure makes leak conservation increasingly urgent?', ['Colder winters only', 'Warmer, drier summers straining municipal reservoirs', 'Rising sea salt indoors', 'Faster rainfall'], 1, 'Paragraph 3 links conservation to buffering drier summers.'],
    ],
  ],
  [
    'read-at-a11', 'Why Decision Fatigue Erodes Late-Afternoon Judgment', 'C1', 'Behavioral Science', 5,
    [
      'Most professionals recognize physical tiredness after a long run, yet overlook how sharply continuous micro-decisions deplete mental judgment across a workday. Answering eighty emails, tweaking slide margins, and weighing minor scheduling requests all draw down the same finite executive reserve.',
      'Empirical studies across clinical triage, parole hearings, and corporate purchasing show a consistent afternoon drift: fatigued decision-makers increasingly default to the easiest status quo or postpone complex calls altogether.',
      'High-performing leaders protect decision quality through deliberate structure—tackling irreversible strategic choices in the first ninety morning minutes, automating recurring low-stakes choices, and pausing for a crisp walk before signing off on anything consequential after four o’clock.',
    ],
    [
      ['deplete', '/dɪˈpliːt/', 'verb', 'To steadily use up and reduce a finite supply.', 'Dozens of trivial choices silently deplete mental energy.'],
      ['finite', '/ˈfaɪ.naɪt/', 'adj', 'Having real limits; not infinite.', 'Treat daily executive attention as a precious finite reserve.'],
      ['status quo', '/ˌsteɪ.təs ˈkwoʊ/', 'noun', 'The existing default state of affairs without change.', 'Tired committees routinely default to the safest status quo.'],
      ['consequential', '/ˌkɒn.sɪˈkwen.ʃəl/', 'adj', 'Carrying significant, lasting weight or impact.', 'Schedule consequential negotiations during peak morning clarity.'],
    ],
    [
      ['What silently drains executive judgment across an ordinary workday?', ['Long morning walks', 'Continuous streams of minor micro-decisions and emails', 'Drinking water', 'Reading one book'], 1, 'Paragraph 1 notes trivial micro-decisions draw from the same mental reserve.'],
      ['How do fatigued decision-makers typically behave late in the afternoon?', ['They take bold creative leaps', 'They default to the status quo or postpone complex choices', 'They work twice as accurately', 'They skip breaks'], 1, 'Paragraph 2 cites defaulting to status quo or deferring hard calls.'],
      ['When should irreversible strategic choices ideally be scheduled?', ['Right after a heavy lunch', 'During the first ninety morning minutes', 'At six on Friday', 'During loud travel'], 1, 'Paragraph 3 recommends the first ninety morning minutes.'],
      ['What simple safeguard helps before approving a major decision after four o’clock?', ['Double espresso', 'Pausing for a brisk, clarifying walk first', 'Delegating blindly', 'Ignoring the details'], 1, 'Paragraph 3 advises a short walk before consequential late-day approvals.'],
    ],
  ],
  [
    'read-at-a12', 'How Artisanal Textile Conservation Bridges Chemistry and History', 'C2', 'Cultural Heritage', 5,
    [
      'Inside the hushed upper laboratories of national museums, textile conservators perform work that blends organic chemistry, microscopy, and patient needlework. Centuries-old silk tapestries and Anatolian wool rugs suffer relentlessly from ultraviolet light, urban soot, and acidic wooden storage frames.',
      'Modern conservation philosophy adheres strictly to "reversibility": every stabilizing stitch or natural-dye support patch added today must be removable decades later without harming original fibers, should gentler scientific methods emerge.',
      'By documenting weave geometry and botanical dye recipes under ultraviolet imaging, conservators rescue not merely fragile cloth, but an irreplaceable record of historic trade routes and human artistry.',
    ],
    [
      ['conservator', '/kənˈsɜːr.və.tər/', 'noun', 'A trained specialist who scientifically preserves historic art and artifacts.', 'Museum conservators stabilize fragile tapestries microscopically.'],
      ['reversibility', '/rɪˌvɜːr.səˈbɪl.ə.ti/', 'noun', 'The ethical rule that conservation repairs must be safely undoable later.', 'Reversibility protects artifacts from irreversible modern glues.'],
      ['botanical', '/bəˈtæn.ɪ.kəl/', 'adj', 'Derived from natural plants, roots, flowers, or bark.', 'Madder root and indigo supplied rich botanical dyes for centuries.'],
      ['irreplaceable', '/ˌɪr.ɪˈpleɪ.sə.bəl/', 'adj', 'Impossible to replace once lost or destroyed.', 'Historic textiles preserve irreplaceable cultural memory.'],
    ],
    [
      ['Which three threats steadily damage historic tapestries and rugs?', ['Rain, snow, and wind', 'Ultraviolet light, urban soot, and acidic wooden storage frames', 'Modern cameras', 'Cotton gloves'], 1, 'Paragraph 1 names UV light, soot, and acidic frames.'],
      ['What does the principle of "reversibility" require?', ['Hanging rugs upside down', 'Ensuring every modern repair can be safely undone without harming original fibers', 'Reweaving whole carpets from scratch', 'Using permanent synthetic resin'], 1, 'Paragraph 2 defines reversibility as safely undoable stabilization.'],
      ['Why do conservators anticipate future scientific methods?', ['They distrust today’s fabrics', 'Gentler future tools may one day allow even safer preservation', 'Museums close every decade', 'Dyes vanish yearly'], 1, 'Paragraph 2 notes future scientists may develop even gentler methods.'],
      ['What broader historical record do weave patterns and botanical dyes reveal?', ['Ancient trade routes and human craftsmanship', 'Modern retail pricing', 'Weather forecasts', 'Architectural heights'], 0, 'Paragraph 3 connects dye chemistry and weaves to trade history.'],
    ],
  ],
  [
    'read-at-a13', 'The Unintended Fragility of Just-in-Time Supply Chains', 'C1', 'Global Economics', 5,
    [
      'For three decades, global manufacturers celebrated "just-in-time" inventory discipline: keeping warehouse shelves nearly bare so components arrived hours before final assembly. In tranquil times, lean logistics liberated billions in working capital and sharpened quarterly margins.',
      'Yet cascading port closures, canal blockages, and single-region semiconductor shortages exposed the hidden price of zero slack: an entire assembly plant could grind to a halt for weeks because a single two-dollar sensor sat stranded offshore.',
      'Prudent operations leaders now blend efficiency with "just-in-case" resilience—holding modest strategic buffers for bottleneck parts and qualifying dual regional suppliers so a local storm never becomes a global outage.',
    ],
    [
      ['tranquil', '/ˈtræŋ.kwɪl/', 'adj', 'Calm, stable, and free of sudden upheaval.', 'Lean supply models thrived during tranquil trade decades.'],
      ['cascading', '/kæˈskeɪ.dɪŋ/', 'adj', 'Triggering a rapid chain reaction of secondary disruptions.', 'One blocked canal sparked cascading factory delays worldwide.'],
      ['slack', '/slæk/', 'noun', 'Protective spare buffer capacity held against surprises.', 'Systems engineered with zero slack shatter under unexpected shocks.'],
      ['qualify', '/ˈkwɒl.ɪ.faɪ/', 'verb', 'To audit and certify a supplier as meeting strict quality standards.', 'Qualifying backup regional vendors protects assembly continuity.'],
    ],
    [
      ['What core financial advantage drove "just-in-time" manufacturing for decades?', ['Higher warehouse rent', 'Freeing billions in working capital by keeping inventory minimal', 'Slower assembly lines', 'Larger factories'], 1, 'Paragraph 1 notes lean shelves liberated capital and lifted margins.'],
      ['What weakness did sudden port and semiconductor shocks reveal?', ['Zero spare slack allowed one tiny missing sensor to halt entire plants', 'Trucks drove too fast', 'Warehouses grew too big', 'Customers stopped ordering'], 0, 'Paragraph 2 illustrates a $2 sensor halting whole factories.'],
      ['How are prudent leaders updating supply strategy today?', ['Abandoning all efficiency', 'Adding strategic buffers for bottleneck parts and dual regional suppliers', 'Returning to horse carts', 'Closing overseas sales'], 1, 'Paragraph 3 outlines "just-in-case" buffers and dual sourcing.'],
      ['What overarching systems lesson emerges from the passage?', ['Speed always beats safety', 'Modest protective slack is essential insurance against cascading shocks', 'Inventory is always bad', 'Global trade ended'], 1, 'The passage advocates balancing lean efficiency with resilient buffers.'],
    ],
  ],
  [
    'read-at-a14', 'Why Great Editors Cut Good Sentences to Save Great Paragraphs', 'C1', 'Writing Craft', 5,
    [
      'Novice writers frequently measure the strength of an essay by how clever each individual sentence sounds in isolation. Experienced editors, however, know that an ornate metaphor or witty digression can quietly derail a paragraph’s momentum even when beautifully worded.',
      'Professional editing therefore unfolds in two distinct passes: first checking structural architecture—does each paragraph advance one crisp claim backed by concrete evidence?—and only afterward polishing cadence, trimming redundant adverbs, and preferring vivid active verbs over heavy abstract nouns.',
      'Learning to delete a beloved sentence that no longer serves the reader is the unmistakable rite of passage separating competent writers from authoritative ones.',
    ],
    [
      ['ornate', '/ɔːrˈneɪt/', 'adj', 'Heavily decorated or overly elaborate in style.', 'Ornate phrasing often distracts from a clear core argument.'],
      ['digression', '/daɪˈɡreʃ.ən/', 'noun', 'A temporary side detour away from the main topic.', 'Trim clever digressions so the central claim stays crisp.'],
      ['redundant', '/rɪˈdʌn.dənt/', 'adj', 'Unnecessarily repetitive; adding extra words without extra meaning.', 'Cutting redundant adverbs immediately tightens prose.'],
      ['rite of passage', '/raɪt əv ˈpæs.ɪdʒ/', 'noun', 'A defining milestone marking maturity in a craft or life stage.', 'Cutting your own favorite stray line is a writer’s rite of passage.'],
    ],
    [
      ['Why can a beautifully written sentence still hurt a paragraph?', ['Long words break grammar', 'A clever digression can derail the paragraph’s momentum and clarity', 'Readers dislike metaphors', 'Editors dislike variety'], 1, 'Paragraph 1 notes even lovely digressions disrupt paragraph flow.'],
      ['What is the proper order of a two-pass professional edit?', ['Spell-check first, structure never', 'Verify overall structure and evidence first, then polish word choice and cadence', 'Add adverbs first, then cut nouns', 'Edit title last only'], 1, 'Paragraph 2 separates structural editing from line-level polish.'],
      ['Which grammatical swap tightens formal prose according to paragraph 2?', ['Replacing active verbs with abstract nouns', 'Preferring vivid active verbs over heavy abstract nouns', 'Adding more adjectives', 'Using passive voice always'], 1, 'Paragraph 2 favors active verbs over bloated abstract nouns.'],
      ['What milestone marks an authoritative writer?', ['Writing ten pages daily', 'Having the discipline to cut a favorite sentence that does not serve the reader', 'Never revising drafts', 'Using rare Latin quotes'], 1, 'Paragraph 3 calls cutting unnecessary favorite lines a rite of passage.'],
    ],
  ],
  [
    'read-at-a15', 'How Circadian Lighting Protects Shift Workers and Hospital Recovery', 'C2', 'Health & Design', 5,
    [
      'Human biology evolved for millennia under a crisp daily arc of bright blue-enriched morning sky transitioning gradually into warm amber twilight. Static fluorescent hospital corridors and windowless night-shift control rooms flatten that biological cue completely, disrupting melatonin cycles and slowing patient recovery.',
      'Dynamic circadian lighting systems now calibrate spectral temperature automatically across twenty-four hours—delivering invigorating cool daylight during morning rounds and shifting imperceptibly toward soft warm amber after dusk so sleep hormones rise naturally without compromising clinical visibility.',
      'Early trials in Scandinavian neurology wards recorded calmer nighttime rest, shorter hospital stays, and noticeably less fatigue among rotating nursing teams.',
    ],
    [
      ['millennia', '/mɪˈlen.i.ə/', 'noun', 'Thousands of years (plural of millennium).', 'Human circadian clocks adapted over millennia of solar cycles.'],
      ['spectral', '/ˈspek.trəl/', 'adj', 'Relating to the color wavelengths present in a light source.', 'Dynamic bulbs adjust spectral temperature smoothly all day.'],
      ['imperceptibly', '/ˌɪm.pərˈsep.tə.bli/', 'adv', 'So gradually and gently that the change is barely noticed consciously.', 'Evening ward lights warm imperceptibly after sunset.'],
      ['invigorating', '/ɪnˈvɪɡ.ə.reɪ.tɪŋ/', 'adj', 'Refreshing, energizing, and gently sharpening alertness.', 'Crisp morning daylight has an invigorating biological effect.'],
    ],
    [
      ['How do static fluorescent hospital hallways disrupt patient recovery?', ['They are too dim to read', 'They flatten natural daylight cues and disturb melatonin sleep cycles', 'They heat rooms up', 'They interfere with Wi-Fi'], 1, 'Paragraph 1 links uniform lighting to disrupted melatonin and slower recovery.'],
      ['How do dynamic circadian lighting systems mimic nature?', ['By turning off completely at 6 PM', 'By shifting smoothly from cool energizing morning light to warm amber dusk tones', 'By flashing hourly alerts', 'By installing mirrors only'], 1, 'Paragraph 2 describes gradual 24-hour spectral tuning.'],
      ['Does warm evening lighting endanger clinical safety?', ['Yes, nurses cannot see', 'No—it preserves clear clinical visibility while letting sleep hormones rise', 'Only in surgery', 'It doubles power usage'], 1, 'Paragraph 2 notes clinical visibility stays uncompromised.'],
      ['What measurable gains appeared in Scandinavian neurology ward trials?', ['Calmer rest, shorter stays, and reduced nurse fatigue', 'Higher coffee consumption', 'Louder hallways', 'Fewer windows needed'], 0, 'Paragraph 3 cites calmer sleep, shorter stays, and lower staff fatigue.'],
    ],
  ],
  [
    'read-at-a16', 'The Paradox of Expertise: Why Specialists Sometimes Struggle to Teach Beginners', 'C1', 'Cognitive Psychology', 5,
    [
      'We instinctively assume that the world’s top violinist, surgeon, or software architect must automatically be the best teacher for newcomers. Yet cognitive researchers repeatedly observe the opposite—a phenomenon known as "the curse of knowledge."',
      'Once a skill becomes deeply automated, experts compress twenty tiny micro-steps into a single effortless instinct and genuinely forget what it felt like not to know them. When explaining a concept, they leap straight over foundational hurdles that still baffle beginners.',
      'The finest teachers pair real mastery with active empathy: keeping notes on the exact questions novices ask, testing analogies aloud, and remembering that clarity for a beginner never diminishes depth for an expert.',
    ],
    [
      ['instinctively', '/ɪnˈstɪŋk.tɪv.li/', 'adv', 'Automatically by gut intuition without pausing to analyze.', 'People instinctively equate deep expertise with great teaching.'],
      ['compress', '/kəmˈpres/', 'verb', 'To pack many separate steps tightly into one compact habit.', 'Experts compress complex rules into instant intuition.'],
      ['baffle', '/ˈbæf.əl/', 'verb', 'To puzzle or confuse someone thoroughly.', 'Unexplained acronyms quickly baffle bright newcomers.'],
      ['diminish', '/dɪˈmɪn.ɪʃ/', 'verb', 'To reduce in value, dignity, or seriousness.', 'Plain clarity never diminishes intellectual depth.'],
    ],
    [
      ['What is "the curse of knowledge"?', ['Forgetting facts after exams', 'Deep experts losing sight of what it feels like to be a beginner and skipping vital steps', 'Reading too many books', 'Refusing to share notes'], 1, 'Paragraphs 1–2 define it as experts automating steps and forgetting novice confusion.'],
      ['Why do experts unintentionally leap past foundational steps?', ['They want to hide secrets', 'Their brain has compressed twenty tiny steps into one automatic instinct', 'Classes are too short', 'Books lack chapters'], 1, 'Paragraph 2 explains automated compression makes micro-steps invisible.'],
      ['How do the best teachers overcome this blind spot?', ['By using denser terminology', 'By tracking real novice questions, testing analogies, and practicing active empathy', 'By lecturing faster', 'By assigning longer essays'], 1, 'Paragraph 3 highlights listening to novice questions and crafting analogies.'],
      ['Does clear beginner-friendly explanation weaken rigor for experts?', ['Yes, always', 'No—clarity never diminishes genuine depth', 'Only in physics', 'Only in writing'], 1, 'Paragraph 3 concludes clarity never diminishes depth.'],
    ],
  ],
  [
    'read-at-a17', 'How Regional Rail Integration Turns Distant Towns Into One Cultural Network', 'C1', 'Urban Mobility', 5,
    [
      'In Switzerland and parts of Austria, rural villages miles from any airport enjoy seamless rail links that rival major subway systems. The secret is not sheer high-speed velocity alone, but a meticulously synchronized system known as the "clock-face timetable" (Taktfahrplan).',
      'Trains arrive at regional hubs just before the top and bottom of every hour, wait five minutes while passengers walk smoothly across the platform to connecting local buses or alpine lines, and depart simultaneously in every direction. Even small towns gain predictable hourly connections without sprawling highway widenings.',
      'Predictable transit quietly strengthens regional balance—allowing families and remote studios to thrive in affordable smaller towns while staying effortlessly connected to major cultural capitals.',
    ],
    [
      ['meticulously', '/məˈtɪk.jʊ.ləs.li/', 'adv', 'With extraordinary care, exactness, and attention to tiny details.', 'Swiss rail connections are meticulously synchronized to the minute.'],
      ['hub', '/hʌb/', 'noun', 'A central interchange point where multiple routes meet.', 'Regional trains converge at each hub just before the hour.'],
      ['sprawling', '/ˈsprɔː.lɪŋ/', 'adj', 'Spreading awkwardly across wide land without tight planning.', 'Synchronized rail reduces pressure for sprawling highways.'],
      ['thrive', '/θraɪv/', 'verb', 'To flourish, prosper, and remain vibrant over time.', 'Connected towns thrive economically without losing quiet charm.'],
    ],
    [
      ['What is the secret behind Switzerland’s seamless rural rail network?', ['Ultra-cheap fuel', 'A synchronized clock-face timetable coordinating trains and buses at hubs', 'Double-wide highways', 'Private taxis'], 1, 'Paragraph 1 identifies the synchronized Taktfahrplan timetable.'],
      ['How do transfers work at regional interchange hubs?', ['Passengers wait two hours', 'Trains arrive together just before the hour and depart after five-minute cross-platform connections', 'Buses run on random days', 'Passengers walk two kilometers'], 1, 'Paragraph 2 describes synchronized five-minute hub transfers.'],
      ['What economic and social advantage does predictable regional rail foster?', ['Everyone crowds into one capital', 'Families and studios can thrive in affordable smaller towns while staying linked to capitals', 'Housing prices triple everywhere', 'Rural shops close'], 1, 'Paragraph 3 highlights balanced regional vitality.'],
      ['Which costly infrastructure expansion does smart rail scheduling help avoid?', ['Sprawling highway widenings', 'Public libraries', 'Sidewalk trees', 'Bicycle racks'], 0, 'Paragraph 2 contrasts hourly rail with sprawling highway widenings.'],
    ],
  ],
  [
    'read-at-a18', 'Why Peer Critique Circles Accelerate Adult Writing Growth', 'C1', 'Language & Craft', 5,
    [
      'Writing alone in a quiet room builds essential discipline, yet solitary authors inevitably grow blind to their own favorite verbal crutches and logical leaps. Because you already know what you meant to say, your eye glides right over an ambiguous pronoun.',
      'Joining a structured three-person peer critique circle solves that blind spot remarkably fast. Reading a peer’s draft with constructive rigor trains your editorial ear even faster than revising your own pages; spotting where another writer buried their main claim immediately teaches you to sharpen your own opening.',
      'Grounded in clear norms—commenting specifically on clarity, evidence, and rhythm rather than personal taste—small critique groups turn writing from a lonely chore into rewarding shared craft.',
    ],
    [
      ['solitary', '/ˈsɒl.ɪ.tər.i/', 'adj', 'Done alone without companions or feedback.', 'Solitary drafting benefits hugely from occasional peer review.'],
      ['verbal crutch', '/ˈvɜːr.bəl krʌtʃ/', 'noun', 'An overused filler word or phrase a writer leans on unconsciously.', 'Peer readers quickly spot recurring verbal crutches.'],
      ['ambiguous', '/æmˈbɪɡ.ju.əs/', 'adj', 'Open to two or more unclear interpretations.', 'Clarify every ambiguous "it" or "this" before publishing.'],
      ['bury', '/ˈber.i/', 'verb', 'To hide an important point deep inside a later paragraph.', 'Never bury your main recommendation at the bottom of page two.'],
    ],
    [
      ['Why do solitary writers frequently miss ambiguous pronouns in their own drafts?', ['They type too slowly', 'Because they already know what they intended to say, their eyes glide past unclear wording', 'Dictionaries omit pronouns', 'Screens shrink fonts'], 1, 'Paragraph 1 explains prior intent blinds authors to ambiguity.'],
      ['What unexpected benefit comes from reviewing a peer’s draft?', ['It trains your own editorial ear faster than solo revision', 'It replaces writing altogether', 'It takes zero minutes', 'It eliminates grammar rules'], 0, 'Paragraph 2 notes spotting flaws in others’ drafts sharpens your own writing.'],
      ['What keeps a peer critique circle constructive and safe?', ['Harsh scoring grades', 'Focusing specifically on clarity, evidence, and rhythm rather than personal taste', 'Rewriting every word for them', 'Anonymous voting'], 1, 'Paragraph 3 emphasizes clear, objective craft criteria.'],
      ['How do small critique circles change the emotional feel of writing?', ['They make it competitive', 'They transform a lonely chore into rewarding shared craft', 'They slow progress down', 'They stop people reading'], 1, 'Paragraph 3 concludes they build rewarding shared craft.'],
    ],
  ],
  [
    'read-at-a19', 'How Seed Vaults Safeguard Global Agricultural Diversity', 'C2', 'Ecology & Food', 5,
    [
      'Over the past century, industrial agriculture boosted grain yields dramatically while quietly narrowing the genetic base of global staples. Today, a handful of uniform commercial varieties account for the vast majority of wheat, rice, and maize grown worldwide—leaving food supplies exposed to emerging blights and shifting rainfall patterns.',
      'To preserve centuries of farmer-bred resilience, international gene banks—most famously the permafrost-cooled Svalbard Global Seed Vault inside an Arctic mountain—store backup duplicates of over a million distinct crop varieties from nearly every nation.',
      'When civil conflict or severe drought wipes out a regional collection, scientists can withdraw original drought-tolerant barley or heirloom lentil seeds intact—turning quiet archival foresight into living insurance for future harvests.',
    ],
    [
      ['staple', '/ˈsteɪ.pəl/', 'noun', 'A foundational everyday food crop such as wheat, rice, or lentils.', 'Protecting genetic diversity in staple crops guards global nutrition.'],
      ['blight', '/blaɪt/', 'noun', 'A fast-spreading plant disease capable of devastating uniform crops.', 'Wild heirloom genes often carry natural resistance to crop blight.'],
      ['permafrost', '/ˈpɜːr.mə.frɒst/', 'noun', 'Subsurface Arctic rock or soil that stays frozen year-round.', 'Arctic permafrost keeps Svalbard’s vault cool even during power cuts.'],
      ['heirloom', '/ˈer.luːm/', 'adj', 'Traditional older plant variety passed down across generations.', 'Heirloom lentils often thrive in dry soil where modern hybrids fail.'],
    ],
    [
      ['What hidden vulnerability accompanied the rise of uniform high-yield crops?', ['Lower harvests immediately', 'A narrowed genetic base vulnerable to new diseases and shifting rainfall', 'Too many seed flavors', 'Slower tractors'], 1, 'Paragraph 1 warns genetic uniformity exposes staples to blights and climate shifts.'],
      ['What natural feature helps protect the Svalbard Global Seed Vault?', ['Desert sand', 'Sub-zero Arctic mountain permafrost cooling the vault naturally', 'Ocean tides', 'Solar mirrors'], 1, 'Paragraph 2 notes permafrost inside an Arctic mountain.'],
      ['How have regional countries actually used stored backup seeds?', ['To sell souvenirs', 'To restore crop collections lost to drought or conflict', 'To feed Arctic wildlife', 'To decorate museums'], 1, 'Paragraph 3 describes withdrawing backup seeds after drought or conflict.'],
      ['How does the author characterize global seed banking in the final line?', ['As an outdated hobby', 'As quiet archival foresight serving as living insurance for future harvests', 'As a short-term profit scheme', 'As unnecessary duplication'], 1, 'Paragraph 3 calls it living insurance for future harvests.'],
    ],
  ],
  [
    'read-at-a20', 'Why Historical Maps Reveal Shifting Cultural Priorities', 'C2', 'History & Cartography', 5,
    [
      'Modern travelers expect a map to be a neutral geometric mirror of satellite coordinates, with north fixed automatically at the top. Yet medieval and Renaissance cartographers treated maps as rich narrative portraits of trade, theology, and civic pride.',
      'Fourteenth-century Mediterranean portolan charts radiated dense compass lines strictly across harbors and shoals while leaving inland mountains virtually blank—because sailors cared about safe anchorage, not inland estates. Meanwhile, classical Arab world maps routinely placed south at the top, demonstrating how thoroughly our sense of "up" is cultural convention rather than cosmic law.',
      'Studying historic cartography cultivates vital modern literacy: reminding us that every chart, dashboard, and dataset chooses what to spotlight and what to leave in the margins.',
    ],
    [
      ['cartographer', '/kɑːrˈtɒɡ.rə.fər/', 'noun', 'A scholar or artisan who draws and designs maps.', 'Early cartographers wove trade routes and winds into hand-inked charts.'],
      ['shoal', '/ʃoʊl/', 'noun', 'A shallow underwater sandbank dangerous to sailing ships.', 'Portolan charts marked every rocky coastal shoal meticulously.'],
      ['anchorage', '/ˈæŋ.kər.ɪdʒ/', 'noun', 'A sheltered bay or harbor where vessels drop anchor safely.', 'Sailors prized charts highlighting calm deep-water anchorages.'],
      ['convention', '/kənˈven.ʃən/', 'noun', 'An agreed cultural habit rather than a natural law.', 'Placing north at the top of maps is purely historical convention.'],
    ],
    [
      ['Why did medieval portolan charts leave inland regions mostly blank?', ['Paper ran out', 'They were crafted strictly for sailors navigating coasts, harbors, and shoals', 'Mountains were unknown', 'Inland travel was illegal'], 1, 'Paragraph 2 notes sailors cared about safe coastal anchorage, not inland estates.'],
      ['What do classical Arab maps placing south at the top prove?', ['Medieval compasses broke', 'Placing north at the top is a cultural convention rather than a law of nature', 'Ships sailed backward', 'Oceans moved'], 1, 'Paragraph 2 highlights orientation as cultural convention.'],
      ['What modern analytical skill does studying historic maps sharpen?', ['Drawing freehand circles', 'Recognizing that every chart or dataset selectively spotlights certain facts while omitting others', 'Sailing wooden ships', 'Reading Latin fluently'], 1, 'Paragraph 3 connects old maps to modern data literacy.'],
      ['How did Renaissance cartographers view maps compared with modern GPS apps?', ['As identical tools', 'As narrative cultural portraits rather than neutral coordinate grids', 'As private diaries only', 'As purely decorative wallpaper'], 1, 'Paragraph 1 contrasts neutral coordinates with narrative portraits.'],
    ],
  ],
  [
    'read-at-a21', 'The Economics of Open-Access Public Research', 'C1', 'Science & Policy', 5,
    [
      'For decades, publicly funded university scientists faced an ironic publishing cycle: taxpayers financed the research, scholars reviewed manuscripts without pay, and yet commercial journals locked the finished PDFs behind steep paywalls inaccessible to rural doctors, teachers, and independent engineers.',
      'Over the past decade, European and North American funding agencies have accelerated open-access mandates requiring publicly backed studies to remain freely readable worldwide from day one. When clinical findings circulate without barriers, practitioners in emerging regions apply lifesaving updates years sooner.',
      'The remaining challenge is designing equitable funding models so publication fees never silence talented researchers working at modest institutions—ensuring open science stays open to both readers and authors alike.',
    ],
    [
      ['paywall', '/ˈpeɪ.wɔːl/', 'noun', 'A digital barrier requiring a paid subscription to view an article.', 'Open-access journals remove paywalls for public medical research.'],
      ['mandate', '/ˈmæn.deɪt/', 'noun', 'An official policy requirement issued by an authority or funder.', 'New grant mandates require immediate open public archiving.'],
      ['practitioner', '/prækˈtɪʃ.ən.ər/', 'noun', 'An active working professional such as a clinician or educator.', 'Rural practitioners rely heavily on free clinical papers.'],
      ['equitable', '/ˈek.wɪ.tə.bəl/', 'adj', 'Fair, impartial, and accessible across differing budgets.', 'Equitable publishing fees keep modest universities represented.'],
    ],
    [
      ['What irony characterized traditional academic publishing?', ['Studies had no authors', 'Taxpayers funded research that was then locked behind costly commercial paywalls', 'Journals refused PDFs', 'Doctors disliked reading'], 1, 'Paragraph 1 highlights public funding paired with private paywalls.'],
      ['Who gains immediately when clinical studies publish open-access?', ['Only large publishers', 'Rural clinicians, educators, and engineers worldwide applying updates sooner', 'Only textbook printers', 'Advertising networks'], 1, 'Paragraph 2 cites practitioners applying findings years earlier.'],
      ['What fairness challenge still needs careful policy design?', ['Preventing high author publication fees from shutting out underfunded researchers', 'Shortening titles', 'Printing more paper', 'Limiting downloads'], 0, 'Paragraph 3 warns author fees must never exclude modest institutions.'],
      ['What twin ideal closes the passage?', ['Science must stay open to both readers and authors alike', 'All papers should be anonymous', 'Universities should stop publishing', 'Paywalls should double'], 0, 'Paragraph 3 emphasizes openness for both readers and authors.'],
    ],
  ],
  [
    'read-at-a22', 'How Acoustic Memory Anchors Second-Language Grammar', 'C2', 'Applied Linguistics', 5,
    [
      'Adults learning English often study inversion, prepositions, and conditional verbs primarily through silent grammar charts—and then wonder why they still hesitate mid-sentence during lively conversation. Explicit rules reside in slow declarative memory, which struggles to keep pace with real-time speech at 150 words per minute.',
      'Fluent speakers rely instead on rapid acoustic intuition: "would you mind closing" simply sounds melodically right, whereas "would you mind to close" triggers an instant ear-jolt before any textbook rule enters awareness. Repeated listening, shadowing, and reading aloud build that exact auditory template.',
      'Pairing concise grammatical understanding with rich spoken repetition therefore unites both halves of mastery—rules explain why a pattern works, while your trained ear makes producing it effortless.',
    ],
    [
      ['declarative memory', '/dɪˈklær.ə.tɪv ˈmem.ər.i/', 'noun', 'Conscious factual knowledge you must deliberately recall (like textbook rules).', 'Declarative rules help editing, while procedural intuition powers speech.'],
      ['ear-jolt', '/ɪər dʒoʊlt/', 'noun', 'An immediate auditory sense that a phrasing sounds slightly unnatural.', 'Extensive listening develops an accurate ear-jolt for prepositions.'],
      ['auditory', '/ˈɔː.dɪ.tər.i/', 'adj', 'Relating to hearing and sound perception.', 'Shadowing engraves crisp auditory templates in memory.'],
      ['unites', '/juˈnaɪts/', 'verb', 'Brings two complementary strengths smoothly together.', 'Combining rules with shadowing unites accuracy and fluency.'],
    ],
    [
      ['Why do memorized grammar charts alone feel slow during live conversation?', ['Charts have typos', 'Explicit declarative rules retrieve too slowly for 150-word-per-minute speech', 'Grammar never applies to speaking', 'Adults cannot read charts'], 1, 'Paragraph 1 contrasts slow declarative rules with rapid spoken pace.'],
      ['How do fluent speakers catch phrasing slips instantaneously?', ['By consulting a rulebook', 'Through trained acoustic intuition that notices when a phrase sounds "off"', 'By translating silently', 'By speaking at half speed'], 1, 'Paragraph 2 describes an immediate auditory ear-jolt.'],
      ['Which three practices build this fast acoustic template?', ['Silent copying, highlighting, and memorizing lists', 'Repeated listening, shadowing, and reading aloud', 'Skipping audio entirely', 'Only multiple-choice exams'], 1, 'Paragraph 2 names listening, shadowing, and reading aloud.'],
      ['How do grammar rules and auditory training complement each other?', ['Rules explain why patterns work while the trained ear produces them effortlessly', 'Rules replace listening', 'Listening makes grammar useless', 'They cancel each other out'], 0, 'Paragraph 3 unites conceptual understanding with effortless auditory recall.'],
    ],
  ],
  [
    'read-at-a23', 'Why Coastal Mangrove Restoration Outperforms Concrete Seawalls', 'C1', 'Climate & Ecology', 5,
    [
      'Faced with stronger seasonal storm surges, coastal municipalities have traditionally poured massive concrete seawalls along exposed shorelines. While rigid barriers block moderate waves initially, they are costly to maintain, erode adjacent sandy beaches, and cannot adapt upward as sea levels inch higher.',
      'Increasingly, coastal engineers are partnering with ecologists to restore native mangrove forests and salt marshes ahead of levees. Dense tangled mangrove roots dissipate up to seventy percent of incoming wave energy, trap sediment that naturally elevates shoreline soil over decades, and shelter juvenile fish vital to local fisheries.',
      'Living infrastructure illustrates a quiet paradigm shift in engineering: working alongside resilient biological systems often outperforms fighting nature with brittle concrete alone.',
    ],
    [
      ['storm surge', '/stɔːrm sɜːrdʒ/', 'noun', 'An abnormal rise of ocean water pushed ashore by intense winds.', 'Mangrove belts absorb devastating tropical storm surges.'],
      ['dissipate', '/ˈdɪs.ɪ.peɪt/', 'verb', 'To scatter and weaken energy gradually until harmless.', 'Tangled roots dissipate up to seventy percent of wave force.'],
      ['sediment', '/ˈsed.ɪ.mənt/', 'noun', 'Fine silt and sand carried by water that settles to build soil.', 'Marsh grasses trap sediment, raising shorelines naturally.'],
      ['brittle', '/ˈbrɪt.əl/', 'adj', 'Hard and rigid yet prone to cracking under extreme stress.', 'Brittle walls crack whereas living coastlines self-repair.'],
    ],
    [
      ['What limitations do rigid concrete seawalls carry over decades?', ['They grow too tall', 'High upkeep, beach erosion, and inability to rise naturally with sea levels', 'They attract too many fish', 'They block sunlight'], 1, 'Paragraph 1 details maintenance cost, erosion, and static height.'],
      ['By roughly how much can dense mangrove roots weaken incoming wave energy?', ['Ten percent', 'Up to seventy percent', 'Five percent', 'Zero percent'], 1, 'Paragraph 2 cites up to seventy percent wave dissipation.'],
      ['What economic co-benefit do restored mangroves provide coastal towns?', ['Free concrete', 'Nursery shelter for juvenile fish supporting local fisheries', 'Faster shipping lanes', 'Oil deposits'], 1, 'Paragraph 2 notes sheltering fish vital to local fisheries.'],
      ['What broader engineering shift does paragraph 3 celebrate?', ['Building taller walls', 'Partnering with self-repairing living ecosystems rather than relying on concrete alone', 'Abandoning coastal towns', 'Replacing engineers'], 1, 'Paragraph 3 highlights living infrastructure over brittle walls alone.'],
    ],
  ],
  [
    'read-at-a24', 'Sustaining Intellectual Curiosity Beyond Formal Education', 'C2', 'Lifelong Learning', 5,
    [
      'Formal schooling packages knowledge into tidy semesters, graded syllabi, and predictable diplomas—creating an unspoken impression that serious study concludes the afternoon you toss a graduation cap. Yet the half-life of specialized technical facts shrinks with every decade, while enduring judgment deepens only through self-directed inquiry.',
      'Adults who stay remarkably sharp into their sixties and seventies rarely rely on grim discipline alone; they cultivate small, joyful learning rituals—a second language practiced during morning commutes, an evening history book club, or sketching architectural details on weekend walks.',
      'Unburdened by exam anxiety, lifelong learning becomes what education was always meant to be: a calm, generous dialogue with a world far richer than any single career.',
    ],
    [
      ['half-life', '/ˈhæf.laɪf/', 'noun', 'The time it takes for half of a body of specialized facts to become outdated.', 'Software tools have a short half-life; clear thinking endures.'],
      ['self-directed', '/ˌself.dɪˈrek.tɪd/', 'adj', 'Guided voluntarily by your own curiosity rather than an external syllabus.', 'Self-directed reading turns ordinary evenings into quiet discovery.'],
      ['grim', '/ɡrɪm/', 'adj', 'Stern, joyless, and overly harsh.', 'Sustainable adult learning thrives on curiosity, not grim force.'],
      ['unburdened', '/ʌnˈbɜːr.dənd/', 'adj', 'Freed from heavy stress, pressure, or anxiety.', 'Unburdened by grades, adult learners read with fresh delight.'],
    ],
    [
      ['What subtle misconception can traditional schooling leave behind?', ['That diplomas are free', 'That serious structured learning ends at graduation', 'That books are obsolete', 'That history never changes'], 1, 'Paragraph 1 notes tidy semesters imply study ends at graduation.'],
      ['Why does self-directed inquiry grow more essential across a long career?', ['Specialized technical facts age quickly while judgment deepens through ongoing inquiry', 'Universities are closing', 'Jobs require no reading', 'Commutes vanished'], 0, 'Paragraph 1 contrasts shrinking technical half-lives with deepening judgment.'],
      ['What fuels sharp lifelong learners in their sixties and seventies?', ['Grim test cramming', 'Small, joyful rituals like language study, reading clubs, and weekend sketching', 'Working eighty hours a week', 'Avoiding hobbies'], 1, 'Paragraph 2 highlights small, joyful everyday learning rituals.'],
      ['How does freedom from exam anxiety transform adult education?', ['It makes people stop studying', 'It turns learning into a calm, generous lifelong dialogue with the world', 'It removes vocabulary', 'It lowers reading speed'], 1, 'Paragraph 3 defines lifelong learning as a calm dialogue with the world.'],
    ],
  ],
];

export const ATLAS_ADVANCED_READINGS: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'advanced',
    cefr,
    topic,
    readTimeMin,
    paragraphs,
    glossary: glossary.map(([term, ipa, pos, definition, example]) => ({
      term,
      ipa,
      pos,
      definition,
      example,
    })),
    questions: questions.map(([prompt, options, answerIndex, explanation], idx) => ({
      id: `${id}-q${idx + 1}`,
      prompt,
      options,
      answerIndex,
      explanation,
    })),
  }),
);
