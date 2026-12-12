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
    'read-sol-a01', 'The Paradox of Frictionless Convenience in Modern Civic Life', 'C1', 'Society & Design', 4,
    [
      'Contemporary platform designers treat every minor pause — waiting in a bakery queue, asking a clerk for street directions, or haggling lightly at a neighborhood market — as an inefficiency crying out to be engineered away through one-tap automation.',
      'Yet urban sociologists increasingly observe that mild everyday friction serves an unexpected civic glue. Those unscripted ninety-second encounters with clerks, neighbors, and strangers outside our immediate circle quietly cultivate social trust and remind residents they inhabit a shared community rather than isolated private delivery pods.',
      'True quality of life may depend less on purging every inconvenience from daily existence than on distinguishing mindless bureaucratic drudgery from the small human pauses that knit neighborhoods together.',
    ],
    [
      ['drudgery', '/ˈdrʌdʒ.ər.i/', 'noun', 'Tedious, exhausting, joyless administrative or repetitive work.', 'Automation shines brightest when it removes bureaucratic drudgery rather than human warmth.'],
      ['purge', '/pɜːrdʒ/', 'verb', 'To strip away completely without leaving a trace.', 'Purging all minor friction can inadvertently hollow out civic sociability.'],
      ['cultivate', '/ˈkʌl.tɪ.veɪt/', 'verb', 'To nurture patiently and steadily over long stretches of everyday life.', 'Casual corner encounters quietly cultivate enduring neighborhood trust.'],
      ['unscripted', '/ʌnˈskrɪp.tɪd/', 'adj', 'Spontaneous and unplanned rather than mediated by automated menus.', 'Unscripted street exchanges foster empathy across different generations.'],
    ],
    [
      ['How do modern platform designers typically view minor everyday social pauses?', ['As inefficiencies waiting to be eliminated via one-tap automation', 'As priceless heritage', 'As unavoidable physics', 'As safety buffers'], 0, 'Paragraph 1 notes designers treat minor pauses as inefficiencies to engineer away.'],
      ['What unexpected civic role do brief encounters with clerks and strangers quietly fulfill?', ['Raising retail prices', 'Cultivating everyday social trust across people outside our inner circle', 'Slowing deliveries', 'Reducing literacy'], 1, 'Paragraph 2 explains those encounters cultivate social trust beyond our immediate circle.'],
      ['What vivid phrase contrasts connected towns against hyper-automated isolation?', ['Open salons', 'Public forums', 'Isolated private delivery pods', 'Stone plazas'], 2, 'Paragraph 2 warns against feeling like isolated private delivery pods.'],
      ['What nuanced distinction does paragraph 3 advocate for sensible technology design?', ['Eliminate every queue completely', 'Abandon smartphones', 'Slow down every website', 'Separate mindless bureaucratic drudgery from small human pauses that bind communities'], 3, 'Paragraph 3 distinguishes mindless bureaucratic drudgery from human community pauses.'],
    ],
  ],
  [
    'read-sol-a02', 'Why Archival Paper Still Outlasts Cloud Formats Across Centuries', 'C1', 'Information Heritage', 4,
    [
      'A sixteenth-century rag-linen botanical manuscript stored inside a cool dry vault remains crisp and immediately readable to bare human eyes five hundred years later. By contrast, a magnetic floppy disk or proprietary software document saved merely thirty years ago often requires museum-grade emulators just to decode a single paragraph.',
      'Archivists warn of an impending "digital dark age" driven not merely by degrading silicon drives, but by relentless format obsolescence, expired licensing servers, and vanishing cloud links whose original hosts simply stopped paying renewal fees.',
      'Consequently, national libraries and scientific observatories now practice multi-tier preservation: migrating open plain-text records continuously while printing critical constitutional treaties and climate baselines onto acid-free archival cotton paper.',
    ],
    [
      ['obsolescence', '/ˌɒb.səˈles.əns/', 'noun', 'The gradual process of becoming unreadable or unusable as newer technology replaces old standards.', 'Format obsolescence threatens digital scholarship far faster than ink fading.'],
      ['proprietary', '/prəˈpraɪ.ə.ter.i/', 'adj', 'Owned privately and locked inside closed software standards.', 'Proprietary file formats age poorly compared with open plain text.'],
      ['impending', '/ɪmˈpen.dɪŋ/', 'adj', 'Approaching steadily unless proactive safeguards are built soon.', 'Archivists work urgently to avert an impending digital dark age.'],
      ['acid-free', '/ˌæs.ɪdˈfriː/', 'adj', 'Chemically neutral archival paper engineered not to yellow or crumble over centuries.', 'Treaty originals are printed on durable acid-free cotton rag stock.'],
    ],
    [
      ['What striking longevity contrast opens paragraph 1?', ['A 500-year-old linen manuscript stays directly readable while a 30-year-old floppy often requires emulators', 'Books burn easily', 'Cloud storage costs less', 'Paper requires electricity'], 0, 'Paragraph 1 contrasts a 500-year-old manuscript against a 30-year-old disk needing emulators.'],
      ['Besides physical drive decay, what three risks fuel the feared "digital dark age"?', ['Water leaks only', 'Format obsolescence, expired licensing servers, and vanishing unpaid cloud links', 'Slow keyboards', 'Small screens'], 1, 'Paragraph 2 lists format obsolescence, expired licensing servers, and vanishing cloud links.'],
      ['How are national libraries safeguarding vital records for future centuries?', ['Saving exclusively on social media', 'Printing nothing', 'Combining continuous open plain-text migration with acid-free archival paper', 'Using closed apps'], 2, 'Paragraph 3 details continuous open plain-text migration alongside acid-free cotton paper.'],
      ['Which non-political scientific records are specifically mentioned alongside treaties?', ['Weather forecasts', 'Lab emails', 'Audio clips', 'Long-term climate baselines'], 3, 'Paragraph 3 cites critical constitutional treaties and climate baselines.'],
    ],
  ],
  [
    'read-sol-a03', 'The Quiet Economics of Repairable Municipal Infrastructure', 'C2', 'Public Policy', 4,
    [
      'Public procurement tenders routinely reward the lowest upfront bid on bridges, commuter rail cars, and streetlamps — a narrow accounting habit that frequently conceals exorbitant twenty-year maintenance costs beneath shiny inauguration ribbons.',
      'Cities embracing "whole-life costing" evaluate bids through a sharper lens: how easily can local technicians source off-the-shelf bearings in year twelve, repaint structural steel without shutting entire lanes, or swap modular LED drivers without scrapping entire cast-iron poles?',
      'Counterintuitively, paying twelve percent more at construction for standardized, serviceable engineering regularly slashes total municipal ownership costs by a third across three decades while cultivating dignified local skilled trades.',
    ],
    [
      ['procurement', '/prəˈkjʊr.mənt/', 'noun', 'The formal public process by which cities solicit bids and purchase infrastructure.', 'Reforming municipal procurement unlocks far more durable public assets.'],
      ['exorbitant', '/ɪɡˈzɔːr.bɪ.tənt/', 'adj', 'Excessively steep and unreasonably expensive over time.', 'Cheap proprietary rail hardware often hides exorbitant lifetime repair bills.'],
      ['counterintuitively', '/ˌkaʊn.tər.ɪnˈtjuː.ɪ.tɪv.li/', 'adv', 'In a way that contradicts quick surface instinct yet proves mathematically sound.', 'Counterintuitively, slightly pricier standardized steel saves millions over decades.'],
      ['serviceable', '/ˈsɜːr.vɪ.sə.bəl/', 'adj', 'Thoughtfully engineered to be maintained, dismantled, and repaired smoothly.', 'Serviceable streetlamps outlast sealed disposable modules by decades.'],
    ],
    [
      ['What accounting blind spot distorts many conventional municipal infrastructure tenders?', ['Rewarding the lowest upfront bid while ignoring steep twenty-year maintenance costs', 'Paying mechanics too much', 'Building bridges slowly', 'Testing lamps outdoors'], 0, 'Paragraph 1 notes rewarding lowest upfront bids conceals exorbitant 20-year repair costs.'],
      ['What broader financial lens do forward-looking cities apply instead?', ['Short-term loans', 'Whole-life costing across decades of serviceability', 'Emergency bonds', 'Flat flat-rate guessing'], 1, 'Paragraph 2 introduces "whole-life costing."'],
      ['Roughly how much can paying twelve percent more for serviceable hardware save across thirty years?', ['Five percent', 'Zero savings', 'Roughly a third of total municipal ownership costs', 'Two percent'], 2, 'Paragraph 3 cites slashing total ownership costs by a third across three decades.'],
      ['What valuable local workforce benefit accompanies repairable standardized infrastructure?', ['Shorter working days', 'Remote jobs only', 'Fewer engineers', 'Cultivating dignified local skilled maintenance trades'], 3, 'Paragraph 3 concludes with cultivating dignified local skilled trades.'],
    ],
  ],
  [
    'read-sol-a04', 'How Linguistic Borrowing Reveals Centuries of Quiet Cultural Exchange', 'C1', 'Historical Linguistics', 4,
    [
      'Purists occasionally lament the arrival of foreign loanwords as though languages were pristine walled fortresses suddenly breached by globalization. Historical lexicography tells a far livelier story: English itself is a sprawling, exuberant mosaic assembled over fifteen centuries of trade, conquest, and scholarship.',
      'Everyday English speakers effortlessly invoke Arabic algebra and zenith, Sanskrit shampoo and bungalow, Turkish yogurt and kiosk, Italian balcony and tempo, and Old Norse sky and window — often without realizing a single syllable crossed borders centuries ago.',
      'Rather than diluting identity, selective lexical borrowing proves that living tongues thrive precisely through porous curiosity, absorbing fresh terms whenever human craft, science, or cuisine invents something worth sharing.',
    ],
    [
      ['lexicography', '/ˌlek.sɪˈkɒɡ.rə.fi/', 'noun', 'The scholarly study and documentation of word origins and dictionary histories.', 'Historical lexicography shows English has always borrowed boldly.'],
      ['exuberant', '/ɪɡˈzjuː.bər.ənt/', 'adj', 'Abundantly rich, lively, and full of creative vitality.', 'English vocabulary is an exuberant mosaic shaped by global contact.'],
      ['porous', '/ˈpɔːr.əs/', 'adj', 'Open and receptive to fresh ideas and words flowing across cultural borders.', 'Living languages stay energetic through porous intellectual curiosity.'],
      ['dilute', '/daɪˈluːt/', 'verb', 'To weaken or thin out distinctive cultural richness.', 'Loanwords enrich nuance rather than diluting a language’s core soul.'],
    ],
    [
      ['What common purist metaphor does historical lexicography gently dismantle?', ['Viewing languages as pristine walled fortresses suddenly breached today', 'Comparing words to rivers', 'Viewing dictionaries as gardens', 'Comparing grammar to roads'], 0, 'Paragraph 1 critiques the notion of pristine walled fortresses.'],
      ['Which pair of familiar everyday English nouns traced in paragraph 2 came from Old Norse?', ['Algebra and zenith', 'Sky and window', 'Balcony and tempo', 'Shampoo and bungalow'], 1, 'Paragraph 2 traces sky and window to Old Norse.'],
      ['Which two everyday English words in paragraph 2 entered from Turkish?', ['Tempo and balcony', 'Window and sky', 'Yogurt and kiosk', 'Zenith and algebra'], 2, 'Paragraph 2 credits Turkish with yogurt and kiosk.'],
      ['What core vitality lesson does paragraph 3 draw from fifteen centuries of loanwords?', ['Languages should ban new terms', 'Translation ruins meaning', 'Only science coins words', 'Living languages thrive through porous curiosity whenever craft or culture shares new concepts'], 3, 'Paragraph 3 notes living tongues thrive through porous curiosity.'],
    ],
  ],
  [
    'read-sol-a05', 'The Subtle Craft of Diplomatic Ambiguity in International Treaties', 'C2', 'Diplomacy & Rhetoric', 4,
    [
      'In technical engineering manuals or clinical dosing sheets, ambiguity is an unforgivable flaw. Yet in delicate multilateral peace accords and transboundary river treaties, seasoned drafters sometimes deploy calibrated "constructive ambiguity" as an indispensable bridge.',
      'When two neighboring states agree deeply on shared flood warning stations yet remain politically deadlocked over a symbolic border phrase, wording a clause with deliberate elasticity allows both parliaments to ratify immediate lifesaving cooperation without losing domestic face.',
      'Of course, ambiguity carries sharp hazards if left untended: wise negotiators pair flexible principles with crystal-clear technical annexes — river gauge thresholds, inspection timetables, and binding arbitration panels — so daily practice stays rock-solid.',
    ],
    [
      ['multilateral', '/ˌmʌl.tiˈlæt.ər.əl/', 'adj', 'Involving three or more sovereign nations negotiating shared agreements.', 'Multilateral river treaties balance ecological science with delicate politics.'],
      ['deadlocked', '/ˈded.lɒkt/', 'adj', 'Stalled completely because neither side will yield first.', 'Constructive phrasing unlocked talks that had remained deadlocked for years.'],
      ['ratify', '/ˈræt.ɪ.faɪ/', 'verb', 'To give formal parliamentary approval making an international treaty legally binding.', 'Both assemblies moved promptly to ratify the joint flood-warning pact.'],
      ['arbitration', '/ˌɑːr.bɪˈtreɪ.ʃən/', 'noun', 'Impartial binding dispute resolution handled by neutral legal experts.', 'Clear arbitration panels prevent minor technical disagreements from escalating.'],
    ],
    [
      ['Why can deliberate "constructive ambiguity" be valuable in multilateral diplomacy despite being flawed in medical manuals?', ['It lets politically deadlocked states ratify urgent practical cooperation without losing domestic face', 'Diplomats dislike dictionaries', 'Treaties must stay short', 'Translators prefer riddles'], 0, 'Paragraph 2 explains elasticity lets parliaments ratify lifesaving cooperation without losing face.'],
      ['What concrete real-world cooperation example is paired against a symbolic border dispute?', ['Tariff hikes', 'Shared flood warning stations along a transboundary river', 'Airline routes', 'Sports matches'], 1, 'Paragraph 2 cites shared flood warning stations.'],
      ['How do wise negotiators guard against the obvious dangers of vague wording?', ['Leaving everything unwritten', 'Ignoring deadlines', 'Pairing flexible principles with crystal-clear technical annexes and arbitration panels', 'Delaying ratification'], 2, 'Paragraph 3 details pairing flexible principles with clear technical annexes and arbitration panels.'],
      ['Which operational items belong inside crystal-clear treaty annexes according to paragraph 3?', ['Poetic speeches', 'Press photos', 'Historical summaries', 'River gauge thresholds, inspection timetables, and binding arbitration panels'], 3, 'Paragraph 3 names river gauge thresholds, inspection timetables, and binding arbitration panels.'],
    ],
  ],
  [
    'read-sol-a06', 'Why Deep Boredom Plays an Underrated Role in Original Thinking', 'C1', 'Cognitive Psychology', 4,
    [
      'Whenever an elevator pauses for twelve seconds or a kettle takes ninety seconds to whistle, contemporary fingers reflexively unlock glowing pockets to devour micro-updates, headlines, or short video loops — erasing nearly every idle gap from waking life.',
      'Neuroscientists studying the brain’s "default mode network" caution that chronic stimulation carries a quiet creative tax. It is precisely during undirected wandering — gazing out a rain-streaked train window or weeding garden beds — that resting neural circuits recombine distant memories into unexpected metaphors and problem breakthroughs.',
      'Reclaiming even twenty unmediated minutes daily without podcasts or feeds is not wasted slack; it is the silent fertile soil from which original synthesis grows.',
    ],
    [
      ['reflexively', '/rɪˈflek.sɪv.li/', 'adv', 'Automatically and almost unconsciously out of deeply grooved habit.', 'Most commuters reflexively check screens during ten-second elevator waits.'],
      ['undirected', '/ˌʌn.daɪˈrek.tɪd/', 'adj', 'Free to wander gently without incoming alerts, podcasts, or tasks.', 'Undirected quiet wandering activates deep associative memory circuits.'],
      ['unmediated', '/ʌnˈmiː.di.eɪ.tɪd/', 'adj', 'Experienced directly without digital feeds, algorithms, or screens standing between.', 'Twenty unmediated minutes on a park bench can untangle stubborn knots.'],
      ['synthesis', '/ˈsɪn.θə.sɪs/', 'noun', 'The creative fusing of separate ideas into a crisp new insight.', 'Quiet reflection creates space for fresh conceptual synthesis.'],
    ],
    [
      ['What everyday reflex has nearly wiped idle pauses from contemporary adult life?', ['Automatically unlocking phones during ten-second waits like elevators or kettles', 'Reading novels', 'Long commutes', 'Writing letters'], 0, 'Paragraph 1 describes fingers reflexively unlocking glowing pockets during brief waits.'],
      ['Which neural system does undirected daydreaming activate according to neuroscientists?', ['Motor reflexes', 'The brain’s default mode network', 'Visual glare filters', 'Hearing nerves'], 1, 'Paragraph 2 highlights the brain’s "default mode network."'],
      ['What valuable creative work happens when the brain wanders calmly without input?', ['Memory fades', 'Sleep stops', 'Resting circuits recombine distant memories into fresh metaphors and breakthroughs', 'Heart rate spikes'], 2, 'Paragraph 2 explains resting circuits recombine distant memories into metaphors and breakthroughs.'],
      ['How much daily screen-free, podcast-free time does paragraph 3 suggest reclaiming?', ['Three hours', 'Five seconds', 'Half a weekend', 'Even twenty unmediated minutes daily'], 3, 'Paragraph 3 recommends reclaiming even twenty unmediated minutes daily.'],
    ],
  ],
  [
    'read-sol-a07', 'How Marine Biologists Are Decoding Whale Dialects Across Ocean Basins', 'C1', 'Marine Bioacoustics', 4,
    [
      'Far below wind-chopped ocean surfaces where sunlight fades to indigo within two hundred meters, sound travels four times faster than in air — turning abyssal corridors into vast acoustic highways for humpbacks, sperm whales, and orcas.',
      'Deploying autonomous seabed hydrophones paired with machine-assisted pattern classifiers, bioacousticians have confirmed that sperm whale clans communicate using distinct rhythmic click sequences called codas, varying measurably across Pacific and Caribbean lineages much like regional human dialects passed culturally from mothers to calves.',
      'Mapping these living acoustic corridors carries urgent conservation stakes: rerouting noisy container-ship lanes by barely fifteen nautical miles sharply lowers acoustic masking so whales can locate pods and calving grounds across hundreds of kilometers.',
    ],
    [
      ['hydrophone', '/ˈhaɪ.drə.foʊn/', 'noun', 'A sensitive underwater microphone engineered to record ocean sounds across vast distances.', 'Seabed hydrophones capture subtle click dialects without disturbing pods.'],
      ['coda', '/ˈkoʊ.də/', 'noun', 'A patterned rhythmic burst of clicks serving as a distinct clan signature among sperm whales.', 'Caribbean whale clans share unique rhythmic codas learned culturally.'],
      ['acoustic masking', '/əˈkuː.stɪk ˈmæs.kɪŋ/', 'phrase', 'Chronic ship-engine roar drowning out vital natural wildlife communication signals.', 'Slight shipping-lane shifts reduce chronic acoustic masking dramatically.'],
      ['lineage', '/ˈlɪn.i.ɪdʒ/', 'noun', 'A multi-generational family clan passing learned vocal traditions down to young.', 'Distinct vocal lineages persist steadily across decades in Pacific waters.'],
    ],
    [
      ['How much faster does sound travel underwater than through open air?', ['Four times faster', 'Half as fast', 'Identical speed', 'Ten times slower'], 0, 'Paragraph 1 notes sound travels four times faster underwater.'],
      ['What are the rhythmic clan click patterns used by sperm whales called?', ['Harmonics', 'Codas', 'Pulses', 'Echoes'], 1, 'Paragraph 2 names them codas.'],
      ['How are regional whale vocal differences transmitted across generations?', ['Strictly random noise', 'Weather shifts', 'Culturally learned from mothers to calves like regional dialects', 'Ocean salinity'], 2, 'Paragraph 2 explains they pass culturally from mothers to calves like dialects.'],
      ['What modest maritime policy tweak dramatically lowers underwater noise pollution?', ['Banning all trade', 'Sailing only at night', 'Building walls', 'Rerouting container-ship lanes by barely fifteen nautical miles'], 3, 'Paragraph 3 notes rerouting ship lanes by barely fifteen nautical miles cuts acoustic masking.'],
    ],
  ],
  [
    'read-sol-a08', 'Why Peer Review Remains Vital Yet Imperfect in Modern Science', 'C2', 'Philosophy of Science', 4,
    [
      'Popular journalism often invokes the phrase "peer-reviewed study" as though passing two anonymous referees instantly transforms a tentative manuscript into infallible bronze truth. Practicing scientists hold a far more nuanced appraisal.',
      'Pre-publication peer review excels at catching glaring methodological gaps, unsupported leaps, and unclear experimental reporting — yet unpaid volunteer reviewers rarely have time to re-run raw laboratory datasets from scratch, and prestige bias can still favor flashy positive outcomes over quiet null results.',
      'Consequently, the scientific community is reinforcing traditional review with open-data repositories, registered pre-analysis plans, and post-publication replication audits, recognizing that enduring knowledge rests not on a single stamp of approval but on transparent collective scrutiny.',
    ],
    [
      ['infallible', '/ɪnˈfæl.ə.bəl/', 'adj', 'Completely incapable of error or later revision.', 'Peer review strengthens quality without guaranteeing infallible final truth.'],
      ['null result', '/nʌl rɪˈzʌlt/', 'phrase', 'A careful experiment revealing that a tested hypothesis produced no measurable effect.', 'Publishing honest null results spares labs years of wasted duplicate effort.'],
      ['replication', '/ˌrep.lɪˈkeɪ.ʃən/', 'noun', 'Independent repetition of an experiment by separate labs to confirm reliability.', 'Transparent replication audits form the true backbone of scientific trust.'],
      ['scrutiny', '/ˈskruː.tɪ.ni/', 'noun', 'Close, open, rigorous verification by independent domain peers.', 'Enduring findings emerge through transparent collective scrutiny over time.'],
    ],
    [
      ['What popular misconception about "peer-reviewed" research does paragraph 1 gently correct?', ['Treating peer review as an instant stamp of infallible final truth', 'Thinking referees get paid millions', 'Assuming studies are too short', 'Believing journals ban data'], 0, 'Paragraph 1 critiques viewing peer review as instantly creating infallible truth.'],
      ['What structural bias can still slip past volunteer pre-publication reviewers?', ['Preferring short titles', 'Prestige bias favoring flashy positive claims over quiet null results', 'Refusing math', 'Ignoring diagrams'], 1, 'Paragraph 2 cites prestige bias favoring flashy positive outcomes over null results.'],
      ['Which three transparency reforms are strengthening modern scientific reliability?', ['Longer essays and private notes', 'Anonymous blogs', 'Open-data repositories, registered pre-analysis plans, and replication audits', 'Faster press releases'], 2, 'Paragraph 3 lists open-data repositories, registered pre-analysis plans, and replication audits.'],
      ['Upon what foundation does paragraph 3 conclude enduring scientific knowledge truly rests?', ['Famous headlines', 'Single journal stamps', 'Closed lab vaults', 'Transparent collective scrutiny and independent verification over time'], 3, 'Paragraph 3 states enduring knowledge rests on transparent collective scrutiny.'],
    ],
  ],
  [
    'read-sol-a09', 'The Strategic Poise of Saying Less During High-Stakes Negotiations', 'C1', 'Negotiation & Leadership', 4,
    [
      'Novice negotiators frequently equate persuasion with verbal stamina, rushing nervously to fill every three-second lull with extra concessions, defensive justifications, or premature counteroffers before the other side has even digested the initial proposal.',
      'Seasoned mediators understand silence as an active analytical instrument. Stating a fair, grounded position calmly and then pausing without fidgeting invites counterparts to reveal their true underlying constraints — whether timing flexibility, warranty scope, or staggered delivery matters far more than headline price.',
      'Restraint signals quiet confidence rather than hostility, shifting tense zero-sum bargaining toward durable mutual value.',
    ],
    [
      ['stamina', '/ˈstæm.ɪ.nə/', 'noun', 'Prolonged endurance, here mistakenly applied to nonstop talking.', 'Verbal stamina rarely wins trust when calm listening reveals real priorities.'],
      ['concession', '/kənˈseʃ.ən/', 'noun', 'A price cut or term given away hastily during bargaining.', 'Nervous chatter often leaks unnecessary concessions prematurely.'],
      ['constraint', '/kənˈstreɪnt/', 'noun', 'A real practical limit such as schedule, staffing, or compliance rules.', 'Brief silence encourages partners to voice their genuine constraints.'],
      ['zero-sum', '/ˌzɪr.oʊˈsʌm/', 'adj', 'Framed rigidly as one side winning strictly at the other side’s expense.', 'Uncovering non-price priorities turns zero-sum haggling into shared gains.'],
    ],
    [
      ['What costly reflex commonly trips up novice negotiators during awkward pauses?', ['Rushing to fill silence with premature concessions and defensive talk', 'Writing clear notes', 'Checking clocks', 'Asking one question'], 0, 'Paragraph 1 notes novices rush to fill lulls with concessions and premature counteroffers.'],
      ['What helpful insights often surface when a calm negotiator holds a brief pause?', ['Competitor secrets', 'The counterpart’s true underlying constraints like timing or warranty scope', 'Personal hobbies', 'Travel schedules'], 1, 'Paragraph 2 explains silence invites counterparts to reveal timing, warranty, or delivery priorities.'],
      ['How does calm verbal restraint typically read across a bargaining table?', ['As cold anger', 'As unpreparedness', 'As quiet grounded confidence rather than hostility', 'As total surrender'], 2, 'Paragraph 3 notes restraint signals quiet confidence rather than hostility.'],
      ['What healthier outcome replaces rigid zero-sum bargaining when non-price needs emerge?', ['Faster walkouts', 'Longer contracts', 'Lower quality', 'Durable mutual value that satisfies both sides’ real priorities'], 3, 'Paragraph 3 highlights shifting zero-sum bargaining toward durable mutual value.'],
    ],
  ],
  [
    'read-sol-a10', 'How Architectural Timber Skyscrapers Are Rewriting Urban Carbon Math', 'C2', 'Green Engineering', 4,
    [
      'Portland cement and blast-furnace steel built the iconic twentieth-century skyline, yet together those two materials account for roughly fifteen percent of global carbon emissions. Now cross-laminated timber — engineered panels of sustainably harvested spruce glued crosswise under immense pressure — is climbing quietly past eighteen stories in Oslo, Vienna, and Milwaukee.',
      'Contrary to folk fears about wooden fire risk, massive engineered timber columns char slowly on their outer millimeter to form a self-insulating protective crust, retaining predictable structural strength far longer than exposed steel beams that buckle rapidly under extreme blaze heat.',
      'Prefabricated to millimeter tolerances in quiet rural mills and bolted together on tight city sites with barely a whisper of jackhammer din, mass timber locks forest carbon inside living skylines for a full century.',
    ],
    [
      ['char', '/tʃɑːr/', 'verb', 'To form a dense blackened insulating outer crust that slows inner heat transfer.', 'Massive timber beams char predictably to shield their strong inner core.'],
      ['buckle', '/ˈbʌk.əl/', 'verb', 'To bend or warp abruptly under extreme structural heat or load.', 'Unprotected steel girders can buckle suddenly during severe fires.'],
      ['tolerance', '/ˈtɒl.ər.əns/', 'noun', 'The tiny permitted margin of dimensional precision in factory fabrication.', 'CNC mills cut timber floor cassettes to tight millimeter tolerances.'],
      ['din', '/dɪn/', 'noun', 'Harsh continuous loud construction clatter across city neighborhoods.', 'Bolted mass-timber assembly eliminates months of deafening jackhammer din.'],
    ],
    [
      ['Roughly what share of global carbon emissions comes from cement and steel combined?', ['Roughly fifteen percent', 'Two percent', 'Half of all emissions', 'Under one percent'], 0, 'Paragraph 1 states roughly fifteen percent of global carbon emissions.'],
      ['How do thick cross-laminated timber columns behave surprisingly well in severe fire tests?', ['They repel flames magically', 'Their outer surface chars into a self-insulating crust preserving inner strength', 'They stay ice-cold', 'Water flows inside'], 1, 'Paragraph 2 explains charring forms a self-insulating crust retaining structural strength.'],
      ['Which three cities are cited for rising mass-timber towers past eighteen stories?', ['Paris, Rome, and Madrid', 'Cairo, Lima, and Athens', 'Oslo, Vienna, and Milwaukee', 'Dublin and Lisbon'], 2, 'Paragraph 1 cites Oslo, Vienna, and Milwaukee.'],
      ['What welcome neighborhood construction advantage does factory-milled bolted timber deliver?', ['Zero cranes needed', 'Free apartments', 'No foundations', 'Quiet millimeter-precise assembly without months of jackhammer din'], 3, 'Paragraph 3 notes tight tolerances and barely a whisper of jackhammer din.'],
    ],
  ],
  [
    'read-sol-a11', 'Why Statistical Base Rates Quietly Outsmart Vivid Anecdotes', 'C2', 'Critical Thinking', 4,
    [
      'After watching two dramatic evening news clips about rare shark encounters or freak ferry storms, rational travelers abruptly cancel calm seaside plans while cheerfully driving forty kilometers down rainy highways without buckling rear seatbelts.',
      'Cognitive scientists Amos Tversky and Daniel Kahneman termed this mental shortcut the "availability heuristic": our minds judge how likely an event is by how vividly and effortlessly a dramatic example leaps to memory, rather than consulting boring statistical base rates.',
      'Cultivating quantitative poise means pausing whenever a striking headline sparks instant dread and asking one crisp grounding question: "Out of ten million ordinary trips, how often does this actually occur?"',
    ],
    [
      ['heuristic', '/hjʊˈrɪs.tɪk/', 'noun', 'A fast mental rule of thumb that saves energy yet skews probability judgments.', 'The availability heuristic inflates dramatic rare threats in our imagination.'],
      ['base rate', '/beɪs reɪt/', 'phrase', 'The actual underlying real-world frequency of an event across an entire population.', 'Checking baseline statistics keeps vivid headlines in sane proportion.'],
      ['dread', '/dred/', 'noun', 'Sharp anxious fear triggered by dramatic imagined danger.', 'One grounding base-rate question quickly calms sudden headline dread.'],
      ['quantitative', '/ˈkwɒn.tɪ.tə.tɪv/', 'adj', 'Grounded calmly in real proportions, rates, and measured evidence.', 'Quantitative poise separates memorable stories from true everyday risk.'],
    ],
    [
      ['What psychological shortcut explains fearing vivid rare dangers more than routine real risks?', ['The availability heuristic', 'Confirmation loop', 'Social echo', 'Visual drift'], 0, 'Paragraph 2 introduces the "availability heuristic."'],
      ['Which two celebrated cognitive scientists named this mental shortcut?', ['Feynman and Bohr', 'Amos Tversky and Daniel Kahneman', 'Darwin and Mendel', 'Curie and Planck'], 1, 'Paragraph 2 credits Amos Tversky and Daniel Kahneman.'],
      ['What everyday contrast in paragraph 1 illustrates skewed human risk intuition?', ['Skipping umbrellas in sun', 'Buying trains over buses', 'Canceling safe seaside plans over shark clips while skipping rear seatbelts on rainy roads', 'Avoiding tea'], 2, 'Paragraph 1 contrasts canceling seaside trips over rare shark news against skipping rear seatbelts.'],
      ['What grounding question restores calm perspective after a scary breaking headline?', ['Who wrote the clip?', 'Is it trending online?', 'Should we move away?', '"Out of ten million ordinary trips, how often does this actually occur?"'], 3, 'Paragraph 3 quotes asking how often it actually occurs out of ten million ordinary trips.'],
    ],
  ],
  [
    'read-sol-a12', 'How Vernacular Terraced Agriculture Still Prevents Mountain Erosion', 'C1', 'Agronomy & Heritage', 4,
    [
      'Carved painstakingly across precipitous hillsides from Peru’s Sacred Valley and the Philippine Cordilleras to Lebanon’s Qadisha cliffs, stone-walled agricultural terraces turned nearly vertical slopes into productive fertile staircases over millennia.',
      'Modern earth-moving bulldozers can flatten hillsides swiftly, yet stripped bare slopes wash straight into muddy valley rivers after a single heavy monsoon. Traditional stone terraces step water down gently across level micro-basins, absorbing rainfall into deep porous stone backfill while holding precious topsoil securely across centuries.',
      'Agronomists studying climate adaptation now subsidize rural terrace rebuilding, recognizing ancient hillside masonry as unmatched natural flood and erosion defense.',
    ],
    [
      ['precipitous', '/prɪˈsɪp.ɪ.təs/', 'adj', 'Dramatically steep and challenging to farm without stepped stone support.', 'Ancestral builders turned precipitous valleys into lush fertile staircases.'],
      ['backfill', '/ˈbæk.fɪl/', 'noun', 'Loose graded gravel and stone layered behind terrace walls for smooth drainage.', 'Porous stone backfill relieves water pressure during fierce mountain downpours.'],
      ['subsidize', '/ˈsʌb.sɪ.daɪz/', 'verb', 'To support vital public-good conservation financially through targeted grants.', 'Regional agencies now subsidize stone-wall rebuilding across fragile hills.'],
      ['topsoil', '/ˈtɒp.sɔɪl/', 'noun', 'The rich, nutrient-dense uppermost layer of earth essential for growing crops.', 'Level stepped terraces safeguard irreplaceable topsoil across centuries.'],
    ],
    [
      ['Which three historic terraced landscapes are cited in paragraph 1?', ['Peru’s Sacred Valley, the Philippine Cordilleras, and Lebanon’s Qadisha cliffs', 'Siberia, Iceland, and Kansas', 'Sahara and Gobi', 'Holland and Denmark'], 0, 'Paragraph 1 lists Peru’s Sacred Valley, the Philippine Cordilleras, and Lebanon’s Qadisha cliffs.'],
      ['What disaster follows flattening steep slopes swiftly with bare bulldozers?', ['Soil turns fertile', 'Heavy rains wash bare topsoil straight into muddy valley rivers', 'Trees grow faster', 'Crops double'], 1, 'Paragraph 2 warns stripped bare slopes wash straight into valley rivers in one heavy monsoon.'],
      ['What hidden structural layer behind traditional stone walls manages fierce rainfall cleanly?', ['Plastic tarps', 'Steel plates', 'Deep porous gravel and stone backfill', 'Concrete slabs'], 2, 'Paragraph 2 credits deep porous stone backfill absorbing rainfall smoothly.'],
      ['Why are modern agronomists now subsidizing rural terrace restoration?', ['For postcards only', 'To clear roads', 'To sell gravel', 'Because terraced masonry delivers unmatched natural flood and erosion defense'], 3, 'Paragraph 3 recognizes it as unmatched natural flood and erosion defense.'],
    ],
  ],
  [
    'read-sol-a13', 'The Understated Art of Translating Humor Across Cultural Boundaries', 'C2', 'Translation Studies', 4,
    [
      'Rendering a chemical patent or aviation checklist from Japanese or Turkish into crisp English demands strict precision, yet translating comedy demands something altogether rarer: cultural intuition bold enough to abandon literal wording completely so the laugh still lands.',
      'A pun hinging on two English homophones evaporates into awkward silence in French, while dry British understatement can sail straight past audiences accustomed to exuberant visual slapstick. Skilled literary translators must invent an entirely fresh native-sounding twist that recreates equivalent timing, warmth, and social irony.',
      'When a translated novel makes readers laugh aloud on a crowded train, that seemingly effortless chuckle represents one of the highest invisible triumphs of cross-cultural craft.',
    ],
    [
      ['homophone', '/ˈhɒm.ə.foʊn/', 'noun', 'A pair of distinct words sounding identical aloud yet carrying different meanings.', 'Wordplay built strictly on homophones almost never survives literal translation.'],
      ['understatement', '/ˌʌn.dərˈsteɪt.mənt/', 'noun', 'Dry ironic humor expressed by describing something dramatic in deliberately mild words.', 'Dry understatement relies deeply on shared cultural expectations to land.'],
      ['slapstick', '/ˈslæp.stɪk/', 'noun', 'Broad, energetic physical comedy built on lively visual mishaps.', 'Translators calibrate tone cleanly between subtle wit and exuberant slapstick.'],
      ['triumph', '/ˈtraɪ.ʌmf/', 'noun', 'A remarkable creative achievement accomplished seamlessly behind the scenes.', 'Making foreign readers laugh naturally is a translator’s invisible triumph.'],
    ],
    [
      ['Why does translating comedy require breaking away from strict literal precision?', ['Literal wording destroys puns and timing, so translators must recreate equivalent cultural humor', 'Jokes are longer than patents', 'Dictionaries omit adjectives', 'Comedies lack grammar'], 0, 'Paragraphs 1 and 2 explain abandoning literal wording so equivalent timing, warmth, and irony land.'],
      ['What happens to a clever pun relying strictly on English homophones when translated word-for-word?', ['It becomes twice as funny', 'It evaporates into awkward silence', 'It turns poetic', 'It rhymes automatically'], 1, 'Paragraph 2 notes a homophone pun evaporates into awkward silence.'],
      ['Which two technical genres are contrasted against comedy in paragraph 1?', ['Poetry and opera', 'Letters and memoirs', 'Chemical patents and aviation checklists', 'Cookbooks and maps'], 2, 'Paragraph 1 contrasts chemical patents and aviation checklists against humor.'],
      ['Why does paragraph 3 call a reader’s spontaneous laugh an "invisible triumph"?', ['Translators stay anonymous', 'Books stay quiet', 'Trains mask noise', 'Because immense cross-cultural ingenuity looks completely effortless on the page'], 3, 'Paragraph 3 calls that seemingly effortless chuckle one of the highest invisible triumphs.'],
    ],
  ],
  [
    'read-sol-a14', 'Why Institutional Memory Evaporates Faster Than Companies Realize', 'C1', 'Organizational Strategy', 4,
    [
      'When veteran engineers, master librarians, or seasoned municipal nurses retire after twenty-five years, balance sheets quietly celebrate trimmed payroll — while overlooking the vast unwritten map walking calmly out the front door.',
      'Official handbooks rarely explain why valve three vibrates during January thaws, which community elders should be consulted ahead of road detours, or why a seemingly clever billing shortcut actually broke payroll three years ago. Organizations without deliberate apprenticeship overlaps end up paying painfully to re-learn old mistakes every decade.',
      'Resilient institutions schedule six-month shadowing handovers, record brisk decision-rationale logs ("Why we chose Option B over A"), and treat veterans’ tacit judgment as a priceless capital asset.',
    ],
    [
      ['tacit', '/ˈtæs.ɪt/', 'adj', 'Deep practical judgment gained through lived experience yet rarely written in manuals.', 'Shadowing captures tacit craft knowledge before veterans retire.'],
      ['rationale', '/ˌræʃ.əˈnæl/', 'noun', 'The clear underlying reasoning explaining why a past design decision was chosen.', 'Brief decision-rationale logs spare future teams from repeating old errors.'],
      ['payroll', '/ˈpeɪ.roʊl/', 'noun', 'Total recurring staff salary expenses listed on an organization’s budget.', 'Cutting senior payroll blindly often erases priceless institutional memory.'],
      ['overlap', '/ˈoʊ.vər.læp/', 'noun', 'A planned shared working period where incoming staff learn directly beside departing veterans.', 'A six-month mentorship overlap preserves irreplaceable operational wisdom.'],
    ],
    [
      ['What hidden cost do balance sheets miss when twenty-five-year veterans depart abruptly?', ['Vast unwritten operational wisdom and institutional memory walking out the door', 'Unused desks', 'Extra coffee mugs', 'Lost uniforms'], 0, 'Paragraph 1 notes balance sheets overlook the vast unwritten map leaving with retirees.'],
      ['What practical real-world clues are rarely captured inside standard corporate handbooks?', ['Company addresses', 'Why valve three vibrates in January or why a past billing shortcut failed', 'Office hours', 'Phone extensions'], 1, 'Paragraph 2 cites valve three vibrations, community elders, and past billing failures.'],
      ['What painful recurring penalty hits organizations that skip handover mentorship?', ['Higher taxes', 'Shorter holidays', 'Paying repeatedly every decade to re-learn mistakes already solved earlier', 'Smaller buildings'], 2, 'Paragraph 2 notes paying painfully to re-learn old mistakes every decade.'],
      ['Which two structured practices help resilient institutions capture tacit judgment?', ['Long exit forms only', 'Automatic chat bots', 'Shorter contracts', 'Six-month shadowing handovers and concise decision-rationale logs'], 3, 'Paragraph 3 highlights six-month shadowing handovers and decision-rationale logs.'],
    ],
  ],
  [
    'read-sol-a15', 'How Ancient Aqueduct Engineering Solved Gravity Without a Single Electric Pump', 'C1', 'History of Engineering', 4,
    [
      'Bringing crystal mountain spring water fifty kilometers across undulating Mediterranean valleys into bustling Roman baths and public fountains without electric motors or steel pressure pipes required breathtaking geometric discipline.',
      'Surveyors using weighted water-level instruments called chorobates engineered masonry channels maintaining an astonishingly steady downward gradient — often dropping merely thirty centimeters per kilometer. Too steep a slope would erode mortar rapidly; too flat a channel would stagnate and choke with mineral scale.',
      'Mostly buried cleanly underground to prevent evaporation and sabotage, rising onto dramatic arched bridges only when crossing deep river gorges, several sections still carry sweet drinking water twenty centuries later.',
    ],
    [
      ['undulating', '/ˈʌn.djʊ.leɪ.tɪŋ/', 'adj', 'Rolling smoothly up and down across hills and valleys.', 'Roman surveyors routed stone conduits gently across undulating countryside.'],
      ['gradient', '/ˈɡreɪ.di.ənt/', 'noun', 'The subtle measured downward angle guiding smooth gravity water flow.', 'Maintaining a thirty-centimeter-per-kilometer gradient demanded masterful precision.'],
      ['stagnate', '/ˈstæɡ.neɪt/', 'verb', 'To stall into motionless, stale water that collects sludge.', 'Channels built too flat would stagnate and clog swiftly with mineral scale.'],
      ['gorge', '/ɡɔːrdʒ/', 'noun', 'A deep, steep-walled river canyon crossed by soaring arched masonry spans.', 'Towering multi-tiered arches carried channels cleanly across deep river gorges.'],
    ],
    [
      ['What surveying instrument helped Roman builders maintain exact gentle channel slopes?', ['Weighted water-level chorobates', 'Magnetic compasses', 'Telescopes', 'Laser sights'], 0, 'Paragraph 2 names weighted water-level instruments called chorobates.'],
      ['Why did aqueduct channels have to stay within an astonishingly precise gradient window?', ['Too steep eroded mortar, while too flat stagnated and clogged with mineral scale', 'Water froze uphill', 'Stone floated', 'Fountains overflowed'], 1, 'Paragraph 2 explains steep slopes eroded mortar while flat channels stagnated and clogged.'],
      ['Where did the vast majority of an ancient Roman aqueduct actually run?', ['High atop tall marble arches everywhere', 'Inside wooden troughs', 'Buried cleanly underground to prevent evaporation and sabotage', 'Along coastal beaches'], 2, 'Paragraph 3 notes most ran cleanly underground, rising on arches only over deep gorges.'],
      ['Roughly how gentle could the engineered downward slope be across an entire kilometer?', ['Fifty meters', 'Ten meters', 'Five meters', 'Merely thirty centimeters per kilometer'], 3, 'Paragraph 2 cites dropping merely thirty centimeters per kilometer.'],
    ],
  ],
  [
    'read-sol-a16', 'Why Ethical Urban Algorithms Must Stay Auditable by Ordinary Citizens', 'C2', 'Digital Governance', 4,
    [
      'Municipalities increasingly turn to automated predictive scoring to schedule pothole repairs, allocate subsidized transit vouchers, and flag small-business safety inspections. Proponents rightly promise swifter processing and fewer backlogs — yet opacity carries quiet democratic perils.',
      'If an automated model trained on decades of complaint calls quietly deprioritizes immigrant neighborhoods simply because residents historically filed fewer English-language tickets, the software amplifies historic neglect while disguising it beneath an aura of neutral mathematics.',
      'Cities such as Amsterdam and Helsinki have pioneered public "algorithm registries" publishing plain-language explanations of every civic model’s training inputs, fairness audits, and human appeal channels — affirming that public decisions must remain answerable to the public they govern.',
    ],
    [
      ['opacity', '/oʊˈpæs.ə.ti/', 'noun', 'A lack of clear public visibility into how a decision system actually operates.', 'Civic software requires clear transparency rather than black-box opacity.'],
      ['deprioritize', '/ˌdiː.praɪˈɒr.ə.taɪz/', 'verb', 'To rank lower automatically so resources arrive late or rarely.', 'Biased historical logs can quietly deprioritize underserved districts.'],
      ['aura', '/ˈɔːr.ə/', 'noun', 'A convincing surface impression of impartial authority that may mask hidden flaws.', 'Complex scores can wear a misleading aura of neutral mathematics.'],
      ['answerable', '/ˈæn.sər.ə.bəl/', 'adj', 'Accountable and obligated to justify decisions openly to citizens.', 'Every automated public policy tool must remain answerable to residents.'],
    ],
    [
      ['How can a seemingly neutral pothole-scheduling algorithm accidentally reinforce historic neighborhood neglect?', ['By learning from uneven past complaint logs where some districts filed fewer tickets', 'By deleting maps', 'By losing Wi-Fi', 'By charging fees'], 0, 'Paragraph 2 notes models trained on past complaint logs can deprioritize under-reporting districts.'],
      ['Which two European cities are celebrated for launching public "algorithm registries"?', ['Rome and Lisbon', 'Amsterdam and Helsinki', 'Madrid and Athens', 'Prague and Warsaw'], 1, 'Paragraph 3 cites Amsterdam and Helsinki.'],
      ['What three key safeguards do public civic algorithm registries make accessible?', ['Source patents only', 'Staff salaries', 'Plain-language training inputs, fairness audits, and human appeal channels', 'Private passwords'], 2, 'Paragraph 3 lists training inputs, fairness audits, and human appeal channels.'],
      ['What core democratic principle closes paragraph 3?', ['Algorithms must run faster', 'Citizens should code models', 'Software should replace courts', 'Public decisions must always remain explainable and answerable to the citizens they govern'], 3, 'Paragraph 3 affirms public decisions must remain answerable to the public they govern.'],
    ],
  ],
  [
    'read-sol-a17', 'The Quiet Discipline of Editing Out Your Own Favorite Sentence', 'C1', 'Editorial Craft', 4,
    [
      'Writers call them "darlings": sparkling metaphors, witty side detours, or lyrical opening flourishes that took forty proud minutes to polish yet quietly stall the essay’s real argument right at paragraph two.',
      'Novice authors cling fiercely to ornate passages precisely because of the sweat invested in crafting them — a literary cousin of the economist’s sunk-cost fallacy. Seasoned magazine editors take an unsentimental red pencil, clipping clever tangents cleanly into a separate "cuttings" file so the central thesis glides forward without drag.',
      'Readers never mourn brilliant lines they never knew existed; they simply finish a lean, luminous piece wondering why reading it felt so remarkably effortless.',
    ],
    [
      ['flourish', '/ˈflɜːr.ɪʃ/', 'noun', 'A showy decorative turn of phrase written to impress rather than clarify.', 'Trimming opening flourishes lets the core claim arrive swiftly.'],
      ['tangent', '/ˈtæn.dʒənt/', 'noun', 'An entertaining side path that pulls readers briefly away from the main argument.', 'Move amusing tangents into a separate notes file for a future essay.'],
      ['unsentimental', '/ˌʌn.sen.tɪˈmen.təl/', 'adj', 'Calmly objective and willing to cut beloved lines for the good of the whole piece.', 'Great editing requires an unsentimental eye toward your own drafts.'],
      ['luminous', '/ˈluː.mɪ.nəs/', 'adj', 'Brightly clear, transparent, and effortlessly rewarding to read.', 'Disciplined trimming turns cluttered drafts into luminous prose.'],
    ],
    [
      ['What do writers affectionately — and warily — call sparkling pet lines that stall an essay?', ['"Darlings"', '"Hooks"', '"Footnotes"', '"Drafts"'], 0, 'Paragraph 1 introduces the classic writers’ term "darlings."'],
      ['Which economic concept parallels refusing to delete a sentence simply because it took forty minutes to polish?', ['Compound interest', 'The sunk-cost fallacy', 'Inflation', 'Supply curves'], 1, 'Paragraph 2 links clinging to hard-won ornate lines with the sunk-cost fallacy.'],
      ['What soothing practical trick makes cutting a beloved tangent emotionally painless?', ['Deleting it permanently in anger', 'Hiding it in footnotes', 'Saving it cleanly inside a separate "cuttings" file for later', 'Shrinking its font'], 2, 'Paragraph 2 recommends clipping tangents into a separate "cuttings" file.'],
      ['How do readers actually experience a lean essay after showy detours are removed?', ['They feel cheated', 'They miss the deleted jokes', 'They stop halfway', 'They glide cleanly through and wonder why reading it felt so effortless'], 3, 'Paragraph 3 notes readers finish a luminous piece marveling at its effortlessness.'],
    ],
  ],
  [
    'read-sol-a18', 'How Soil Microbiomes Shape Both Crop Resilience and Atmospheric Carbon', 'C2', 'Soil Science', 4,
    [
      'For decades, industrial agronomy treated topsoil almost like an inert physical sponge designed merely to prop up roots while synthetic fertilizers supplied water-soluble nitrogen and phosphorus. High-resolution DNA sequencing has shattered that sterile picture entirely.',
      'A single teaspoon of undisturbed meadow loam teems with billions of symbiotic bacteria and hairline mycorrhizal fungi trading scarce trace minerals directly for plant root sugars. Intensive annual deep plowing shreds those delicate fungal webs and exposes stored organic carbon rapidly to oxygen.',
      'Transitioning toward minimal-tillage farming, diverse winter cover crops, and rotational grazing steadily rebuilds living humus — boosting drought water retention while drawing measurable carbon back beneath living fields.',
    ],
    [
      ['inert', '/ɪˈnɜːrt/', 'adj', 'Chemically lifeless and passive rather than biologically active.', 'Modern soil science overturned the myth that topsoil is inert dust.'],
      ['symbiotic', '/ˌsɪm.baɪˈɒt.ɪk/', 'adj', 'Mutually nourishing in a two-way biological exchange between species.', 'Mycorrhizal fungi form intricate symbiotic trading partnerships with crop roots.'],
      ['humus', '/ˈhjuː.məs/', 'noun', 'Dark, spongy, carbon-rich organic soil built slowly by thriving soil microbes.', 'Rich living humus holds rainfall like a natural drought-proof reservoir.'],
      ['tillage', '/ˈtɪl.ɪdʒ/', 'noun', 'Mechanical plowing that turns over upper layers of farmland before planting.', 'Reducing heavy deep tillage protects fragile underground fungal highways.'],
    ],
    [
      ['What outdated view of agricultural soil has modern DNA sequencing overturned?', ['Treating topsoil as an inert lifeless sponge merely holding roots upright', 'Viewing earthworms as pests', 'Assuming rain dissolves clay', 'Thinking crops dislike sun'], 0, 'Paragraph 1 notes industrial agronomy treated topsoil like an inert physical sponge.'],
      ['What mutually beneficial trade occurs between crop roots and microscopic mycorrhizal fungi?', ['Water for stone', 'Plant root sugars traded directly for scarce soil trace minerals', 'Oxygen for light', 'Salt for sand'], 1, 'Paragraph 2 describes fungi trading scarce trace minerals directly for plant root sugars.'],
      ['What damage does aggressive annual deep plowing inflict underground?', ['Freezes seeds', 'Blocks sunshine', 'Shreds delicate fungal webs and exposes stored organic carbon to oxygen', 'Raises boulders'], 2, 'Paragraph 2 states deep plowing shreds fungal webs and exposes carbon to oxygen.'],
      ['Which three regenerative farming practices help rebuild drought-resilient living humus?', ['Double sprays and bare fields', 'Greenhouses only', 'Concrete canals', 'Minimal tillage, diverse winter cover crops, and rotational grazing'], 3, 'Paragraph 3 lists minimal-tillage farming, diverse winter cover crops, and rotational grazing.'],
    ],
  ],
  [
    'read-sol-a19', 'Why Great Translators of Architecture Listen Before Sketching', 'C1', 'Participatory Design', 4,
    [
      'Architectural history overflows with celebrated geometric plazas that dazzled design juries in glossy renderings yet sat wind-swept and deserted within a year because nobody asked local elders where winter gusts slice hardest or where parents naturally pause after school.',
      'Participatory urbanists flip that script patiently: before drafting a single bench, they sit on plastic stools at the corner market for two weeks, watch existing "desire paths" worn naturally across corner grass, and invite street sweepers, teens, and wheelchair riders to place movable wooden crates testing sun angles firsthand.',
      'Humble listening rarely shrinks architectural beauty — instead, it grounds soaring craft in genuine daily dignity so squares teem effortlessly with life for generations.',
    ],
    [
      ['rendering', '/ˈren.dər.ɪŋ/', 'noun', 'A glossy digital preview illustration of a proposed building before construction.', 'Sunlit digital renderings often hide harsh winter plaza wind tunnels.'],
      ['desire path', '/dɪˈzaɪər pæθ/', 'phrase', 'An informal footpath worn naturally across grass showing where people truly prefer to walk.', 'Smart planners pave right along established desire paths instead of fighting them.'],
      ['participatory', '/pɑːrˌtɪs.əˈpeɪ.tər.i/', 'adj', 'Co-created collaboratively alongside the everyday citizens who will inhabit a space.', 'Participatory design catches wind and shade flaws before concrete pours.'],
      ['teem', '/tiːm/', 'verb', 'To overflow warmly with lively everyday activity and welcoming human energy.', 'Thoughtfully sheltered plazas teem with neighbors across all four seasons.'],
    ],
    [
      ['Why have many award-winning geometric public plazas ended up deserted after opening?', ['Designers ignored everyday local realities like harsh winter wind and natural gathering habits', 'Stones cost too much', 'Trees grew too tall', 'Cities banned seating'], 0, 'Paragraph 1 notes dazzling renderings overlooked wind gusts and where people naturally pause.'],
      ['What natural ground clue reveals where walkers genuinely prefer crossing a park?', ['Painted stripes', 'Informal "desire paths" worn naturally across corner grass', 'Traffic lights', 'Fence posts'], 1, 'Paragraph 2 highlights existing "desire paths" worn across corner grass.'],
      ['How do participatory designers test seating and sun angles cheaply before pouring concrete?', ['By building full brick walls', 'By running online polls only', 'By inviting locals to move simple wooden crates across the site firsthand', 'By guessing from maps'], 2, 'Paragraph 2 describes inviting locals to place movable wooden crates testing sun angles.'],
      ['Does humble community listening diminish architectural elegance according to paragraph 3?', ['Yes, it lowers craft', 'Only in small towns', 'It delays budgets', 'No — it grounds soaring craft in genuine dignity so spaces teem with life'], 3, 'Paragraph 3 states listening grounds soaring craft in daily dignity.'],
    ],
  ],
  [
    'read-sol-a20', 'How Early Botanical Illustrators Bridged Fine Art and Empirical Science', 'C1', 'Art & Science History', 4,
    [
      'Long before macro photography or digital microscopes existed, advancing medicine and botany depended completely on intrepid field illustrators like Maria Sibylla Merian and Marianne North, who sailed across oceans carrying watercolor tins, magnifying lenses, and hand-pressed paper.',
      'Even today, botanical taxonomists still favor ink-and-watercolor plates over sharp photographs inside authoritative plant manuals. A camera captures merely one accidental individual specimen frozen in one moment of light, whereas a master botanical artist synthesizes ideal cross-sections of bud, open petal, seed pod, and root system onto a single crystal-clear plate.',
      'Their disciplined gaze reminds modern learners that truly seeing an object — patiently, millimeter by millimeter — remains the shared root of both luminous art and rigorous inquiry.',
    ],
    [
      ['intrepid', '/ɪnˈtrep.ɪd/', 'adj', 'Bold, adventurous, and undaunted by rugged journeys into unfamiliar terrain.', 'Intrepid seventeenth-century illustrators documented rare tropical flora firsthand.'],
      ['taxonomist', '/tækˈsɒn.ə.mɪst/', 'noun', 'A scientist who classifies and names living species with crisp anatomical precision.', 'Modern taxonomists still prize detailed ink plates for diagnostic clarity.'],
      ['specimen', '/ˈspes.ɪ.mən/', 'noun', 'One single physical plant or insect sample collected for study.', 'A single photograph shows one specimen, while plates synthesize the whole life cycle.'],
      ['empirical', '/ɪmˈpɪr.ɪ.kəl/', 'adj', 'Grounded in careful direct observation and verifiable evidence.', 'Botanical painting united aesthetic delicacy with strict empirical observation.'],
    ],
    [
      ['Which two historic pioneering female botanical illustrators are honored in paragraph 1?', ['Maria Sibylla Merian and Marianne North', 'Jane Austen and Mary Shelley', 'Marie Curie and Ada Lovelace', 'Georgia O’Keeffe and Frida Kahlo'], 0, 'Paragraph 1 names Maria Sibylla Merian and Marianne North.'],
      ['Why do modern botanical taxonomists still prefer hand-drawn ink plates over sharp photos in field manuals?', ['Photos fade too quickly', 'One plate can synthesize bud, open bloom, seed pod, and root cross-sections cleanly together', 'Cameras ban color', 'Ink costs less'], 1, 'Paragraph 2 explains plates synthesize bud, petal, seed pod, and root onto one clear sheet.'],
      ['What inherent limitation of photography is pointed out in paragraph 2?', ['Lenses are heavy', 'Batteries fail', 'A camera records merely one accidental individual specimen at a single moment', 'Colors turn grey'], 2, 'Paragraph 2 notes a camera captures merely one accidental individual specimen in one moment.'],
      ['What shared foundation unites luminous art and rigorous scientific inquiry according to paragraph 3?', ['Expensive instruments', 'Fast travel', 'Complex formulas', 'Patient, millimeter-by-millimeter close observation'], 3, 'Paragraph 3 highlights truly seeing an object patiently millimeter by millimeter.'],
    ],
  ],
  [
    'read-sol-a21', 'Why Quiet Institutional Redundancy Protects Societies During Rare Shocks', 'C2', 'Systems Resilience', 4,
    [
      'For three decades, hyper-optimized global logistics celebrated "just-in-time" precision: trimming regional warehouses to near-zero spare inventory, consolidating vital component factories onto a single port, and squeezing every idle buffer off quarterly ledgers.',
      'When an unexpected canal blockage, late freeze, or semiconductor outage strikes, razor-thin lean networks snap cleanly like over-tightened guitar strings. Systems theorists draw a decisive distinction between wasteful bloat and purposeful redundancy — backup power transformers, regional grain reserves, and cross-trained hospital nurses able to cover multiple wards smoothly.',
      'In complex human societies, modest slack is never dead weight; it is the exact insurance premium that separates brief disruption from systemic collapse.',
    ],
    [
      ['redundancy', '/rɪˈdʌn.dən.si/', 'noun', 'Deliberate spare capacity or backup channels kept ready to absorb sudden shocks.', 'Thoughtful redundancy keeps hospitals and power grids steady during storms.'],
      ['just-in-time', '/ˌdʒʌst.ɪnˈtaɪm/', 'adj', 'Lean inventory scheduling keeping almost zero spare buffer stock on hand.', 'Ultra-lean just-in-time chains falter swiftly when a single port closes.'],
      ['slack', '/slæk/', 'noun', 'Protective spare margin built intentionally into staffing, storage, or schedules.', 'Modest operational slack is vital resilience rather than lazy inefficiency.'],
      ['systemic', '/sɪˈstem.ɪk/', 'adj', 'Spreading rapidly across interconnected infrastructure until whole networks fail.', 'Regional backups prevent minor hiccups from spiraling into systemic collapse.'],
    ],
    [
      ['What vivid comparison describes ultra-lean "just-in-time" supply chains when rare shocks strike?', ['Snapping cleanly like over-tightened guitar strings', 'Sailing slowly', 'Melting quietly', 'Floating downstream'], 0, 'Paragraph 2 says lean networks snap cleanly like over-tightened guitar strings.'],
      ['What crucial distinction do systems theorists draw in paragraph 2?', ['Between rail and sea', 'Between wasteful bloat and purposeful protective redundancy', 'Between big and small firms', 'Between local and global prices'], 1, 'Paragraph 2 separates wasteful bloat from purposeful redundancy.'],
      ['Which three concrete examples of healthy societal redundancy are listed?', ['Duplicate websites only', 'Extra parking spots', 'Backup power transformers, regional grain reserves, and cross-trained nurses', 'Longer workweeks'], 2, 'Paragraph 2 cites backup transformers, regional grain reserves, and cross-trained nurses.'],
      ['How does paragraph 3 reframe modest operational slack?', ['As unavoidable waste', 'As outdated accounting', 'As slow management', 'As the exact insurance premium preventing brief disruptions from becoming systemic collapse'], 3, 'Paragraph 3 calls modest slack the insurance premium separating disruption from collapse.'],
    ],
  ],
  [
    'read-sol-a22', 'How Nocturnal Pollinators Quietly Double Meadow Biodiversity After Dusk', 'C1', 'Night Ecology', 4,
    [
      'When conservation pamphlets celebrate pollinators, sunlit honeybees and monarch butterflies claim almost every cover photo. Yet stepping into a wild clover meadow two hours after sunset with a gentle red headlamp reveals an entire parallel night shift humming invisibly in the dark.',
      'Recent British and Swiss ecological studies discovered that nocturnal moths carry far more diverse pollen grains across longer field distances than daytime bees — visiting delicate pale-petaled night-scented blossoms like honeysuckle and wild campion that daylight pollinators overlook altogether.',
      'Protecting wildflower roadside verges and dimming harsh rural security floodlights after midnight safeguards this fragile unseen night shift that keeps both wildflowers and songbird chicks thriving.',
    ],
    [
      ['nocturnal', '/nɒkˈtɜːr.nəl/', 'adj', 'Foraging, migrating, and pollinating actively under cover of darkness.', 'Nocturnal moths transfer pollen across surprisingly wide meadow ranges.'],
      ['parallel', '/ˈpær.ə.lel/', 'adj', 'Operating alongside daytime ecosystems in a distinct complementary cycle.', 'A lively parallel night shift pollinates blooms long after bees rest.'],
      ['overlook', '/ˌoʊ.vərˈlʊk/', 'verb', 'To pass right by without visiting or noticing.', 'Daytime bees frequently overlook pale night-scented wildflowers.'],
      ['verge', '/vɜːrdʒ/', 'noun', 'An unmown grassy wildflower strip along country lanes.', 'Uncut rural road verges sustain crucial nocturnal moth habitats.'],
    ],
    [
      ['What surprising discovery did British and Swiss meadow studies report about nocturnal moths?', ['They carry more diverse pollen across longer distances than daytime bees', 'They never visit clover', 'They sleep all summer', 'They avoid pale blooms'], 0, 'Paragraph 2 notes moths carry more diverse pollen across longer distances.'],
      ['Which two fragrant pale-petaled blooms depend especially on nighttime visitors?', ['Sunflowers and tulips', 'Honeysuckle and wild campion', 'Roses and daisies', 'Lilies and moss'], 1, 'Paragraph 2 cites honeysuckle and wild campion.'],
      ['What simple tool lets naturalists observe the meadow night shift without startling insects?', ['Bright camera flashes', 'Loud bells', 'A gentle red headlamp', 'Glass traps'], 2, 'Paragraph 1 mentions a gentle red headlamp.'],
      ['What two simple rural actions safeguard nocturnal pollinators and hungry songbird chicks?', ['Mowing twice weekly', 'Planting lawns only', 'Adding taller lamps', 'Protecting wildflower verges and dimming harsh security floodlights after midnight'], 3, 'Paragraph 3 recommends protecting road verges and dimming floodlights after midnight.'],
    ],
  ],
  [
    'read-sol-a23', 'Why Measured Intellectual Humility Strengthens Scientific and Civic Debate', 'C2', 'Epistemology', 4,
    [
      'Television talk panels routinely reward combative certainty — speakers who hammer desks with sweeping absolutes sound bold for ninety seconds, while anyone acknowledging messy boundary conditions gets dismissed hastily as hesitant.',
      'Yet empirical studies of forecasting accuracy and team problem-solving consistently reveal the opposite pattern: "superforecasters" who track probability ranges calmly, actively seek disconfirming evidence, and update prior assumptions promptly when solid new data arrives outperform overconfident pundits by wide margins.',
      'True intellectual humility is never weak indecisiveness; it is disciplined fidelity to truth over ego, allowing leaders and learners alike to steer smoothly as complex realities evolve.',
    ],
    [
      ['combative', '/kəmˈbæt.ɪv/', 'adj', 'Eager to win loud debates aggressively rather than discover accurate truth.', 'Combative certainty entertains audiences while blinding careful judgment.'],
      ['disconfirming', '/ˌdɪs.kənˈfɜːr.mɪŋ/', 'adj', 'Evidence that challenges or tests your own favorite starting assumption.', 'Strong analysts actively hunt for disconfirming evidence before deciding.'],
      ['pundit', '/ˈpʌn.dɪt/', 'noun', 'A confident media commentator offering sweeping bold predictions on air.', 'Quiet probability trackers routinely beat famous television pundits.'],
      ['fidelity', '/fɪˈdel.ə.ti/', 'noun', 'Steadfast, honest loyalty to accurate facts over personal pride.', 'Intellectual humility reflects quiet fidelity to truth over ego.'],
    ],
    [
      ['What communication style do brief television talk panels mistakenly reward?', ['Combative certainty delivered in sweeping absolutes', 'Quiet probability charts', 'Long pauses', 'Checking footnotes'], 0, 'Paragraph 1 notes talk panels reward combative certainty and sweeping absolutes.'],
      ['What three habits distinguish highly accurate "superforecasters" from overconfident pundits?', ['Speaking louder and faster', 'Tracking probability ranges, seeking disconfirming evidence, and updating promptly with new data', 'Refusing all guesses', 'Sticking firmly to first hunches'], 1, 'Paragraph 2 lists tracking probabilities, seeking disconfirming evidence, and updating promptly.'],
      ['Why is intellectual humility frequently misjudged on casual debate stages?', ['It takes too many slides', 'It uses Latin', 'Acknowledging boundary conditions gets misread hastily as weak hesitation', 'It lacks numbers'], 2, 'Paragraph 1 notes acknowledging messy boundary conditions gets dismissed as hesitant.'],
      ['How does paragraph 3 crisply redefine genuine intellectual humility?', ['Never taking a stand', 'Agreeing with everyone', 'Avoiding tough fields', 'Disciplined fidelity to truth over ego enabling smart course correction'], 3, 'Paragraph 3 defines it as disciplined fidelity to truth over ego.'],
    ],
  ],
  [
    'read-sol-a24', 'How Public Maritime Museums Keep Wooden Boatbuilding Alive Across Generations', 'C1', 'Living Heritage', 4,
    [
      'Glass display cases preserve polished brass sextants neatly behind velvet ropes, yet an ancient craft truly survives only inside calloused fingers that still know how hot steam bends seasoned white oak without splitting its grain.',
      'Living maritime workshops — from Norway’s Hardanger Boatyard and Maine’s ApprenticeShop to Turkey’s traditional wooden gulet yards in Bodrum — reject dusty museum stasis. Visitors smell fresh cedar shavings, watch plankers caulk seams with twisted cotton oakum, and sail finished traditional dinghies across real working harbors.',
      'By turning spectators into hands-on apprentices, living craft centers prove heritage thrives brightest not sealed under glass, but launched gracefully back into wind and tide.',
    ],
    [
      ['stasis', '/ˈsteɪ.sɪs/', 'noun', 'Frozen, lifeless preservation cut off from everyday living practice.', 'Working boatyards reject dusty museum stasis in favor of live craft.'],
      ['caulk', '/kɔːk/', 'verb', 'To pack tight waterproof fibers cleanly between wooden hull planks.', 'Apprentices learn to caulk cedar hull seams smoothly with cotton oakum.'],
      ['calloused', '/ˈkæl.əst/', 'adj', 'Toughened warmly by honest years of skillful manual tool work.', 'Living craft survives inside calloused hands shaping real timber.'],
      ['sextant', '/ˈsek.stənt/', 'noun', 'A precision brass optical instrument once used by navigators to measure star angles at sea.', 'Brass sextants behind velvet ropes tell only half of maritime history.'],
    ],
    [
      ['What central limitation of traditional glass-case maritime museums opens paragraph 1?', ['Glass displays preserve objects, yet living craft survives only in skilled hands that still shape timber', 'Tickets cost too much', 'Rooms stay cold', 'Museums ban photos'], 0, 'Paragraph 1 states ancient craft survives only inside calloused hands knowing steam and oak.'],
      ['Which three living wooden boatbuilding traditions are celebrated in paragraph 2?', ['Paris, London, and Rome', 'Norway’s Hardanger Boatyard, Maine’s ApprenticeShop, and Bodrum’s wooden gulet yards', 'Venice and Cairo only', 'Sydney and Perth'], 1, 'Paragraph 2 cites Hardanger, Maine’s ApprenticeShop, and Bodrum’s gulet yards.'],
      ['What sensory sign greets visitors stepping into a working wooden boatyard?', ['Silence and glass', 'Paint fumes', 'Fresh cedar shavings and plankers caulking seams', 'Video screens'], 2, 'Paragraph 2 mentions smelling fresh cedar shavings and watching seam caulking.'],
      ['Where does paragraph 3 conclude maritime heritage thrives brightest?', ['Inside guarded vaults', 'On antique postcards', 'In lecture halls', 'Launched gracefully back into wind and tide through hands-on apprenticeship'], 3, 'Paragraph 3 closes with launching heritage back into wind and tide.'],
    ],
  ],
];

export const SOLSTICE_ADVANCED_READINGS_A: ReadingPassage[] = ROWS.map(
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
  })
);
