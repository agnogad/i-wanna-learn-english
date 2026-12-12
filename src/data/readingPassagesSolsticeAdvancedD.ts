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
    'read-sol-a73', 'Why Coastal Mangrove Restoration Outperforms Concrete Sea Walls in Cyclone Deltas', 'C2', 'Coastal Engineering', 4,
    [
      'For decades, coastal ministries confronted rising storm surges with massive poured concrete embankments — rigid gray barriers costly to pour, expensive to repair after salt corrosion, and catastrophic whenever one undercut section collapses under a fierce cyclone.',
      'Ecological engineers across Bangladesh, Vietnam, and Florida now pair selective earthen dikes behind wide restored mangrove belts. A single hundred-meter band of tangled red mangrove prop roots dissipates up to sixty-six percent of incoming storm-wave energy while trapping drifting estuary silt so shorelines naturally accrete upward alongside gradually rising seas.',
      'Unlike static seawalls that degrade every winter, living coastal forests double as nurseries for mud crabs, shrimp, and juvenile snapper — anchoring both storm safety and village fisheries simultaneously.',
    ],
    [
      ['dissipate', '/ˈdɪs.ɪ.peɪt/', 'verb', 'To scatter and dramatically weaken violent incoming storm-wave energy.', 'Tangled mangrove prop roots dissipate fierce cyclone waves rapidly.'],
      ['accrete', '/əˈkriːt/', 'verb', 'To trap drifting natural silt gradually so coastal land rises organically upward.', 'Healthy coastal marshes accrete steadily alongside slow sea-level rise.'],
      ['undercut', '/ˌʌn.dərˈkʌt/', 'adj', 'Eroded dangerously beneath its base by scouring tidal currents.', 'Rigid concrete walls fail abruptly once winter swells undercut their footings.'],
      ['prop root', '/prɒp ruːt/', 'phrase', 'An arching woody stilt root anchoring coastal mangrove trees firmly in soft tidal mud.', 'Dense labyrinths of prop roots slow storm surges and shelter young fish.'],
    ],
    [
      ['By roughly how much can a hundred-meter band of mangrove prop roots weaken incoming storm-wave energy?', ['Up to sixty-six percent', 'Five percent', 'Ten percent', 'Zero percent'], 0, 'Paragraph 2 states up to sixty-six percent of incoming storm-wave energy.'],
      ['What remarkable living advantage lets mangrove coastlines keep pace with gradual sea-level rise?', ['Pumping sand mechanically', 'Trapping drifting estuary silt so shorelines accrete upward naturally', 'Growing steel frames', 'Freezing tides'], 1, 'Paragraph 2 explains prop roots trap silt so shorelines accrete upward naturally.'],
      ['Which three coastal regions are cited as pairing earthen dikes behind living mangrove belts?', ['Norway, Chile, and Peru', 'Italy, Greece, and Spain', 'Bangladesh, Vietnam, and Florida', 'Ireland and Japan'], 2, 'Paragraph 2 names Bangladesh, Vietnam, and Florida.'],
      ['What dual livelihood benefit do restored coastal forests sustain alongside storm protection?', ['Salt mining', 'Cargo harbors', 'Timber mills', 'Thriving nurseries for mud crabs, shrimp, and village fisheries'], 3, 'Paragraph 3 notes doubling as nurseries for mud crabs, shrimp, and juvenile snapper.'],
    ],
  ],
  [
    'read-sol-a74', 'How Public Musical Instrument Libraries Democratize Creative Arts Access', 'C1', 'Cultural Equity', 4,
    [
      'Renting or purchasing a reliable student cello, acoustic accordion, or brass trumpet easily exceeds a working family’s spare monthly budget — quietly filtering conservatory orchestras by household wealth long before musical aptitude ever gets tested.',
      'Public instrument lending libraries in Toronto, Helsinki, and Glasgow have torn down that entry barrier cleanly. Alongside paper scores and quiet soundproof practice booths, cardholders borrow tuned violins, ukuleles, digital pianos, and West African djembe drums free for three months, maintained lovingly by resident volunteer luthiers.',
      'When a curious eleven-year-old or retired bus driver can carry home a real spruce cello on a neighborhood library card, artistic talent blooms across postal codes long overlooked by private academies.',
    ],
    [
      ['aptitude', '/ˈæp.tɪ.tjuːd/', 'noun', 'Natural creative promise and ear waiting for accessible opportunity to unfold.', 'Instrument libraries reveal remarkable musical aptitude across every neighborhood.'],
      ['luthier', '/ˈluː.ti.ər/', 'noun', 'A skilled master craftsperson who repairs and tunes stringed wooden instruments.', 'Volunteer luthiers keep borrowed cellos and violins in crisp concert shape.'],
      ['democratize', '/dɪˈmɒk.rə.taɪz/', 'verb', 'To open high-craft cultural opportunities equally to every resident regardless of income.', 'Free public instrument loans democratize music education citywide.'],
      ['postal code', '/ˈpoʊ.stəl koʊd/', 'phrase', 'A residential neighborhood zone — never meant to limit a child’s artistic horizon.', 'Musical joy should flourish freely across every urban postal code.'],
    ],
    [
      ['What quiet financial barrier has historically filtered youth music programs before real talent was even tested?', ['The steep purchase or rental cost of reliable instruments', 'Lack of sheet paper', 'Short summers', 'Small classrooms'], 0, 'Paragraph 1 notes steep instrument costs quietly filter by household wealth.'],
      ['Which three cities are highlighted for running public musical instrument lending libraries?', ['Rome, Madrid, and Lisbon', 'Toronto, Helsinki, and Glasgow', 'Paris, Oslo, and Prague', 'Tokyo and Cairo'], 1, 'Paragraph 2 cites Toronto, Helsinki, and Glasgow.'],
      ['Who keeps shared public violins and cellos cleanly tuned and well maintained?', ['Library clerks only', 'Paid orchestras', 'Resident volunteer luthiers', 'Music publishers'], 2, 'Paragraph 2 credits resident volunteer luthiers.'],
      ['How long can cardholders borrow instruments in the system described in paragraph 2?', ['Three days', 'Two weeks', 'One weekend', 'Three full months free of charge'], 3, 'Paragraph 2 notes borrowing free for three months.'],
    ],
  ],
  [
    'read-sol-a75', 'Why Slow Reading of Dense Primary Texts Sharpens Analytical Independence', 'C2', 'Intellectual Craft', 4,
    [
      'Ultra-condensed book-summary apps and rapid bullet digests promise to distill Aristotle’s ethics, Darwin’s field observations, or Keynes’s economic essays into brisk eight-minute audio bites — tempting busy minds to confuse slogan recall with genuine comprehension.',
      'Summaries cleanly extract conclusions while stripping away the exact living muscle of great thinking: how an author wrestles openly with counterexamples, refines subtle qualifications across chapters, and walks step by step from messy observation toward earned insight. Reading primary works unhurriedly trains readers to evaluate evidence independently rather than swallowing pre-chewed takeaways.',
      'Finishing twelve slow, deeply annotated primary books in a year shapes sharper judgment than skimming two hundred tidy ten-minute abstracts.',
    ],
    [
      ['distill', '/dɪˈstɪl/', 'verb', 'To compress a vast nuanced argument down into a brief punchy summary.', 'Apps distill whole treatises into eight minutes, yet lose crucial reasoning steps.'],
      ['qualification', '/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/', 'noun', 'A careful boundary condition or nuance limiting where a broad claim holds true.', 'Primary texts teach readers to notice careful logical qualifications.'],
      ['pre-chewed', '/ˌpriːˈtʃuːd/', 'adj', 'Oversimplified and digested by someone else so readers stop questioning critically.', 'Relying solely on pre-chewed summaries dulls independent judgment.'],
      ['abstract', '/ˈæb.strækt/', 'noun', 'A compressed brief synopsis stripping away rich narrative evidence.', 'Ten-minute abstracts can preview a book, never replace wrestling with it firsthand.'],
    ],
    [
      ['What subtle educational hazard accompanies substituting eight-minute summary apps for primary books?', ['Confusing quick slogan recall with genuine independent comprehension', 'Battery drain', 'Higher book prices', 'Slower audio'], 0, 'Paragraph 1 warns of confusing slogan recall with genuine comprehension.'],
      ['What crucial intellectual craft gets stripped away when conclusions are compressed into tidy bullet bites?', ['Chapter titles', 'How authors wrestle with counterexamples, subtle qualifications, and step-by-step evidence', 'Author birthplaces', 'Book covers'], 1, 'Paragraph 2 highlights counterexamples, subtle qualifications, and earned step-by-step insight.'],
      ['Which three landmark thinkers are used as examples of primary works in paragraph 1?', ['Plato, Marx, and Freud', 'Newton, Curie, and Tesla', 'Aristotle, Darwin, and Keynes', 'Homer, Dante, and Swift'], 2, 'Paragraph 1 names Aristotle, Darwin, and Keynes.'],
      ['How does paragraph 3 compare slow deep reading against rapid summary skimming?', ['Summaries win every time', 'Both are identical', 'Skimming builds deeper rigor', 'Twelve slow annotated primary books build sharper judgment than skimming two hundred abstracts'], 3, 'Paragraph 3 states twelve slow primary books shape sharper judgment than two hundred abstracts.'],
    ],
  ],
  [
    'read-sol-a76', 'How Traditional Dry-Land Fog Catchers Harvest Fresh Water From Coastal Clouds', 'C1', 'Appropriate Engineering', 4,
    [
      'Along northern Chile’s Atacama cliffs and Morocco’s arid Anti-Atlas peaks, annual rainfall barely wets dust — yet dense Pacific and Atlantic coastal fog banks called camanchaca roll faithfully across high desert ridges almost every single dawn.',
      'Inspired by desert beetles and coastal pine needles that comb mist effortlessly from passing wind, hydrologists stretch towering vertical frames of fine polypropylene Raschel mesh perpendicular to prevailing dawn breezes. Microscopic cloud droplets coalesce rapidly on delicate mesh filaments, trickling smoothly down clean gutters into sealed gravity-fed stone cisterns below.',
      'A single hillside array requires zero electrical pumps, harvests up to ten thousand liters of crisp drinking water daily for remote mountain hamlets, and irrigates thriving aloe and olive nurseries right in the desert.',
    ],
    [
      ['coalesce', '/ˌkoʊ.əˈles/', 'verb', 'To merge gently from tiny misty droplets into larger flowing beads of water.', 'Passing morning mist coalesces smoothly onto fine vertical mesh strands.'],
      ['perpendicular', '/ˌpɜːr.pənˈdɪk.jə.lər/', 'adj', 'Angled squarely across incoming wind so maximum mist passes cleanly through.', 'Install fog frames strictly perpendicular to prevailing dawn ridges.'],
      ['prevailing', '/prɪˈveɪ.lɪŋ/', 'adj', 'Consistently blowing from the same reliable compass direction season after season.', 'Engineers map prevailing ridge breezes before anchoring fog nets.'],
      ['hamlet', '/ˈhæm.lət/', 'noun', 'A tiny remote mountain village far from municipal water pipes.', 'Gravity-fed fog cisterns deliver pure water directly to highland hamlets.'],
    ],
    [
      ['What natural water source feeds remote coastal desert ridges in Chile and Morocco despite near-zero rain?', ['Dense dawn coastal fog banks rolling steadily across high ridges', 'Deep snowmelt', 'Underground geysers', 'Monsoon floods'], 0, 'Paragraph 1 highlights dense coastal fog banks called camanchaca rolling across ridges.'],
      ['Which two natural organisms inspired engineers designing mesh fog-harvesting nets?', ['Cacti and camels', 'Desert beetles and coastal pine needles', 'Sea birds and kelp', 'Mountain goats'], 1, 'Paragraph 2 credits desert beetles and coastal pine needles.'],
      ['How much clean drinking water can a single hillside fog-catcher array harvest daily?', ['Fifty liters', 'Five hundred liters', 'Up to ten thousand liters with zero electrical pumps', 'One million liters'], 2, 'Paragraph 3 specifies up to ten thousand liters daily with zero electrical pumps.'],
      ['What local agricultural activity flourishes beside mountain hamlets thanks to captured mist?', ['Rice paddies', 'Banana groves', 'Maple syrup', 'Thriving desert aloe and olive nurseries'], 3, 'Paragraph 3 mentions irrigating thriving aloe and olive nurseries.'],
    ],
  ],
  [
    'read-sol-a77', 'Why Clear Error Messages Reveal How Deeply Software Teams Respect Users', 'C1', 'Human-Centered Tech', 4,
    [
      'Few digital moments feel more alienating than spending twenty careful minutes filling out a passport renewal or tax form, clicking Submit, and meeting a cold crimson banner barking: "Error 422: Invalid Payload Syntax."',
      'Thoughtful product writers treat error states as moments of high-stakes human hospitality. A considerate interface preserves every valid field already typed, scrolls gently straight to the exact missing line, explains calmly what slipped ("Postal codes need six letters and digits, e.g., K1A 0B1"), and never blames the person using the keyboard.',
      'Respectful error prose slashes frantic customer-support queues while quietly reminding people that software exists to serve human dignity, never scold it.',
    ],
    [
      ['alienating', '/ˈeɪ.li.ə.neɪ.tɪŋ/', 'adj', 'Cold, robotic, and making ordinary people feel unwelcome or foolish.', 'Cryptic numeric codes create an alienating barrier during stressful tasks.'],
      ['scold', '/skoʊld/', 'verb', 'To speak harshly or blame someone impatiently for a minor slip.', 'Humane software guides calmly rather than scolding confused visitors.'],
      ['preserve', '/prɪˈzɜːrv/', 'verb', 'To keep typed form entries safely intact so users never have to retype from scratch.', 'Good forms always preserve valid entries when one single line needs fixing.'],
      ['hospitality', '/ˌhɒs.pɪˈtæl.ə.ti/', 'noun', 'Warm, attentive care that anticipates human stress and eases frustration swiftly.', 'Great microcopy brings genuine hospitality right into frustrating form moments.'],
    ],
    [
      ['What frustrating design failure opens paragraph 1?', ['Cold robotic error codes like "Error 422: Invalid Payload Syntax" after twenty minutes of typing', 'Slow internet', 'Tiny screens', 'Bright colors'], 0, 'Paragraph 1 cites cold crimson banners barking "Error 422: Invalid Payload Syntax."'],
      ['What crucial respectful behavior prevents users from losing twenty minutes of work?', ['Preserving every valid field already typed and scrolling cleanly to the exact line needing a fix', 'Clearing the whole screen', 'Opening a chat popup', 'Printing receipts'], 1, 'Paragraph 2 notes preserving every valid field and scrolling gently straight to the exact line.'],
      ['How does respectful error copy phrase format guidance?', ['Using server codes', 'Blaming user haste', 'Calmly with a concrete plain example like "K1A 0B1"', 'With red flashing alerts'], 2, 'Paragraph 2 gives the clear plain-language example ("Postal codes need six letters and digits, e.g., K1A 0B1").'],
      ['What practical business gain accompanies humane, plain-English error guidance?', ['Longer manuals', 'More passwords', 'Higher ad clicks', 'Slashing frantic customer-support queues noticeably'], 3, 'Paragraph 3 notes respectful error prose slashes frantic customer-support queues.'],
    ],
  ],
  [
    'read-sol-a78', 'How Citizen-Funded Community Land Trusts Preserve Affordable Neighborhood Homes', 'C2', 'Urban Economics', 4,
    [
      'When lively arts districts or newly linked transit neighborhoods surge in appeal, soaring land prices routinely displace the very nurses, bus drivers, bakers, and teachers whose daily care made those streets lovable in the first place.',
      'Community Land Trusts — flourishing from Burlington, Vermont to Brussels and London’s East End — break speculative land spirals cleanly through split ownership. A nonprofit community trust holds the underlying urban land permanently off the speculative market while residents purchase and build equity in the physical home sitting atop it via fair ninety-nine-year renewable ground leases with modest resale-price formulas.',
      'Each outgoing family walks away with solid personal savings, yet the home remains permanently affordable for the very next working teacher or baker moving in decades later.',
    ],
    [
      ['displace', '/dɪsˈpleɪs/', 'verb', 'To push long-term working residents gradually out of their own neighborhood via soaring rents.', 'Speculative housing surges can swiftly displace teachers and bakers.'],
      ['speculative', '/ˈspek.jə.lə.tɪv/', 'adj', 'Driven by short-term investors betting on rapid price spikes rather than long-term living.', 'Land trusts take vital neighborhood ground permanently off speculative markets.'],
      ['equity', '/ˈek.wɪ.ti/', 'noun', 'Genuine personal homeownership value built steadily over years of paying down a home.', 'Split ownership lets working families build honest equity fairly.'],
      ['ground lease', '/ɡraʊnd liːs/', 'phrase', 'A long-term renewable agreement separating home ownership from permanent community stewardship of the soil beneath.', 'Ninety-nine-year ground leases protect affordability across multiple generations.'],
    ],
    [
      ['What central structural mechanism enables Community Land Trusts to keep homes permanently affordable?', ['Split ownership — a nonprofit holds the land permanently while residents own the home atop it', 'Free government construction', 'Banning home sales', 'Short one-year rentals'], 0, 'Paragraph 2 explains split ownership with permanent trust land and resident-owned homes.'],
      ['Which three cities or regions are cited for thriving Community Land Trusts?', ['Paris, Rome, and Madrid', 'Burlington (Vermont), Brussels, and London’s East End', 'Tokyo, Seoul, and Sydney', 'Oslo and Bern'], 1, 'Paragraph 2 cites Burlington, Brussels, and London’s East End.'],
      ['How long are the typical renewable ground leases anchoring trust homes?', ['Five years', 'Ten years', 'Ninety-nine years', 'Two years'], 2, 'Paragraph 2 specifies ninety-nine-year renewable ground leases.'],
      ['What balanced outcome does a fair resale-price formula deliver when a family eventually moves?', ['Zero savings returned', 'Doubled speculation', 'Forfeited roofs', 'Outgoing families keep solid personal savings while incoming workers still afford the home'], 3, 'Paragraph 3 notes outgoing families walk away with solid savings while the home stays affordable.'],
    ],
  ],
  [
    'read-sol-a79', 'Why Listening to Classical Rhetoric’s Three Pillars Still Sharpens Modern Talks', 'C1', 'Persuasion & Speaking', 4,
    [
      'Over two thousand three hundred years ago, Aristotle observed that convincing human beings to act thoughtfully rests upon three balanced legs: ethos (trustworthy credibility), logos (sound logical evidence), and pathos (authentic emotional resonance).',
      'Modern conference talks routinely stumble by leaning heavily onto merely one leg. Policy researchers overload fifty slides with brilliant logos while ignoring human urgency; charismatic marketers dazzle rooms with sweeping pathos while leaving skeptical engineers hungry for real proof; credentialed executives lean solely on job-title ethos without earning fresh respect in the room.',
      'Weaving all three quietly together — grounding claims in honest experience, walking cleanly through verifiable numbers, and showing vividly whose everyday life improves — makes even brief five-minute talks unforgettable.',
    ],
    [
      ['ethos', '/ˈiː.θɒs/', 'noun', 'Earned credibility, personal integrity, and calm fairness that make listeners trust a speaker.', 'Admitting limitations upfront strengthens a speaker’s ethos immediately.'],
      ['logos', '/ˈloʊ.ɡɒs/', 'noun', 'Clear, disciplined, verifiable reasoning and factual evidence.', 'Sound logos answers skeptical practical questions before they even arise.'],
      ['pathos', '/ˈpeɪ.θɒs/', 'noun', 'Genuine human warmth and emotional clarity showing why a topic deeply matters.', 'Sincere pathos connects dry budgets directly to real neighborhood lives.'],
      ['charismatic', '/ˌkær.ɪzˈmæt.ɪk/', 'adj', 'Magnetically lively on stage — yet thin without grounded evidence underneath.', 'Charismatic enthusiasm fades swiftly when listeners spot missing facts.'],
    ],
    [
      ['Which three classical pillars of persuasive speech did Aristotle define over 2,300 years ago?', ['Ethos (credibility), logos (logical evidence), and pathos (emotional resonance)', 'Speed, volume, and humor', 'Slides, charts, and quotes', 'Tone, posture, and dress'], 0, 'Paragraph 1 names ethos, logos, and pathos.'],
      ['What common mistake do policy researchers sometimes make on conference stages?', ['Telling too many jokes', 'Overloading fifty slides purely with dense logos while ignoring human urgency', 'Skipping evidence', 'Speaking too briefly'], 1, 'Paragraph 2 notes policy researchers overload slides with logos while ignoring urgency.'],
      ['Why can flashy charismatic marketers leave practical engineers unconvinced?', ['Too much quiet silence', 'Missing logos — sweeping emotion without verifiable proof', 'Weak microphones', 'Small fonts'], 2, 'Paragraph 2 notes dazzling with pathos leaves skeptical engineers hungry for real proof.'],
      ['How does weaving all three pillars together transform even a five-minute talk?', ['Eliminates questions', 'Guarantees applause', 'Replaces reports', 'Grounds claims in honest credibility, clean logic, and vivid human stakes'], 3, 'Paragraph 3 highlights honest experience, verifiable numbers, and vivid human stakes.'],
    ],
  ],
  [
    'read-sol-a80', 'How Subterranean Mycorrhizal Networks Inspire Resilient Decentralized Tech Architecture', 'C2', 'Biomimicry & Networks', 4,
    [
      'Deep beneath quiet boreal pine forests, miles of microscopic fungal threads link neighboring tree roots into sprawling biological exchanges — a phenomenon forest ecologists affectionately nickname the "wood wide web."',
      'Crucially, woodland fungal topologies contain no single fragile central headquarters. If burrowing voles or lightning sever one root branch, alternative looping pathways automatically reroute carbohydrates, water, and chemical pest alerts around the damaged node seamlessly. Computer network architects studying resilient mesh routing borrow that exact decentralized topology to keep disaster-zone emergency radios and rural sensor grids online even when main cellular towers collapse.',
      'Four hundred million years of quiet underground evolution already debugged fault-tolerant engineering far more gracefully than any brittle centralized server farm.',
    ],
    [
      ['topology', '/təˈpɒl.ə.dʒi/', 'noun', 'The underlying structural pattern describing how interconnected nodes link across a network.', 'Decentralized fungal topology survives local cuts without crashing the whole forest.'],
      ['fault-tolerant', '/ˌfɔːlt ˈtɒl.ər.ənt/', 'adj', 'Engineered to keep operating smoothly even after individual links break or fail.', 'Nature spent 400 million years perfecting fault-tolerant underground networks.'],
      ['reroute', '/ˌriːˈruːt/', 'verb', 'To redirect signals or nutrients automatically along healthy alternate paths.', 'Looping mesh pathways reroute emergency calls cleanly around downed towers.'],
      ['biomimicry', '/ˌbaɪ.oʊˈmɪm.ɪ.kri/', 'noun', 'Solving complex human engineering puzzles by studying time-tested living natural designs.', 'Mesh disaster radios are a classic triumph of practical biomimicry.'],
    ],
    [
      ['What key architectural strength prevents a single damaged root from crashing an entire forest fungal network?', ['Decentralized looping pathways with no single central point of failure', 'Thick steel bark', 'Deep stone walls', 'Frozen sap'], 0, 'Paragraph 2 explains woodland topologies lack a central headquarters and reroute along loops.'],
      ['Which real-world human engineering systems borrow directly from this decentralized fungal geometry?', ['High-speed elevators', 'Disaster-zone emergency mesh radios and resilient rural sensor grids', 'Submarine hulls', 'Traffic lights'], 1, 'Paragraph 2 cites disaster-zone emergency radios and rural sensor grids.'],
      ['What three vital resources or signals travel across underground mycorrhizal root links?', ['Light, sand, and wind', 'Salt, ice, and iron', 'Carbohydrates, water, and chemical pest alerts', 'Seeds only'], 2, 'Paragraph 2 lists carbohydrates, water, and chemical pest alerts.'],
      ['Roughly how long has underground biological evolution refined these fault-tolerant networks?', ['Ten thousand years', 'One million years', 'Fifty million years', 'Four hundred million years'], 3, 'Paragraph 3 states four hundred million years of quiet underground evolution.'],
    ],
  ],
  [
    'read-sol-a81', 'Why Transparent Public Participatory Budgeting Rebuilds Local Civic Engagement', 'C1', 'Democratic Innovation', 4,
    [
      'Across many large cities, residents only ever encounter municipal budgets as baffling thousand-page PDFs filled with opaque department line codes — fueling quiet cynicism that neighborhood voices carry zero weight between distant elections.',
      'Pioneered in Porto Alegre, Brazil in 1989 and now adopted across Paris, Madrid, Reykjavik, and dozens of neighborhood districts worldwide, "participatory budgeting" puts a tangible slice of annual capital funds directly onto residents’ ballots. Citizens propose concrete local improvements — shaded school crosswalks, wheelchair park ramps, community solar benches — refine cost estimates with municipal engineers, and vote transparently on winning projects.',
      'When neighbors watch a crosswalk they personally proposed get painted cleanly six months later, abstract cynicism gives way steadily to active, proud civic stewardship.',
    ],
    [
      ['opaque', '/oʊˈpeɪk/', 'adj', 'Dense, confusing, and nearly impossible for everyday citizens to decipher clearly.', 'Opaque thousand-page budget tables alienate curious local taxpayers.'],
      ['cynicism', '/ˈsɪn.ɪ.sɪ.zəm/', 'noun', 'Weary distrust assuming civic institutions never genuinely listen to residents.', 'Watching citizen-chosen park upgrades actually get built melts civic cynicism.'],
      ['tangible', '/ˈtæn.dʒə.bəl/', 'adj', 'Concrete, visible, and directly experienced along everyday neighborhood streets.', 'Participatory ballots turn abstract taxes into tangible street improvements.'],
      ['ballot', '/ˈbæl.ət/', 'noun', 'A clean public vote letting residents prioritize local projects democratically.', 'Neighbors ranked fifteen community-drafted improvements on an open spring ballot.'],
    ],
    [
      ['Where and when was modern municipal "participatory budgeting" originally pioneered?', ['Porto Alegre, Brazil in 1989', 'Paris in 2018', 'London in 1920', 'Tokyo in 1999'], 0, 'Paragraph 2 credits Porto Alegre, Brazil in 1989.'],
      ['How do citizens ensure their neighborhood proposals stay financially realistic before voting?', ['Guessing rough prices', 'Refining real cost estimates collaboratively alongside municipal engineers', 'Hiring private banks', 'Holding auctions'], 1, 'Paragraph 2 notes refining cost estimates with municipal engineers.'],
      ['Which three concrete local improvements are cited as popular citizen proposals?', ['Airports and stadiums', 'Highway tolls', 'Shaded school crosswalks, wheelchair park ramps, and community solar benches', 'Skyscrapers'], 2, 'Paragraph 2 lists shaded school crosswalks, wheelchair ramps, and community solar benches.'],
      ['What emotional shift occurs when residents watch their chosen project completed six months later?', ['Higher taxes', 'Shorter debates', 'Slower buses', 'Abstract cynicism transforms steadily into active, proud civic stewardship'], 3, 'Paragraph 3 notes abstract cynicism gives way steadily to active civic stewardship.'],
    ],
  ],
  [
    'read-sol-a82', 'The Quiet Precision of Architectural Acoustic Models Built at One-to-Ten Scale', 'C2', 'Applied Physics', 4,
    [
      'Before pouring a single ton of concrete for a symphony hall like Hamburg’s Elbphilharmonie or Paris’s Philharmonie, acoustic physicists cannot rely solely on computer ray-tracing simulations — sound waves diffract subtly around carved balconies and wood ribs in ways digital approximations still occasionally smooth away.',
      'To test true living reverberation beforehand, craftsmen build astonishingly exact one-to-ten scale wooden architectural models complete with miniature felt-coated audience seats. Crucially, because the room shrinks tenfold, engineers fire ultrasonic test pulses pitched strictly ten times higher in frequency — right up near 40,000 hertz — while flooding the sealed miniature hall with dry nitrogen gas so high-pitched air absorption matches full-size concert humidity.',
      'When recordings from tiny probe microphones get slowed tenfold back to human hearing, conductors literally listen to Brahms inside a hall not yet poured from steel and stone.',
    ],
    [
      ['diffract', '/dɪˈfrækt/', 'verb', 'To bend subtly around carved architectural edges and wooden diffuser ribs.', 'Real sound waves diffract around balcony lips in ways simple models miss.'],
      ['ultrasonic', '/ˌʌl.trəˈsɒn.ɪk/', 'adj', 'Pitched far above normal human hearing range to scale wave physics cleanly tenfold.', 'Scale acoustic tests use crisp ultrasonic pulses pitched ten times higher.'],
      ['tenfold', '/ˈten.foʊld/', 'adv', 'Multiplied cleanly by a precise factor of ten in frequency or playback length.', 'Slowing ultrasonic probe recordings tenfold reveals exact real-hall warmth.'],
      ['ray-tracing', '/ˈreɪˌtreɪ.sɪŋ/', 'noun', 'Computer simulation approximating sound reflections as straight geometric lines.', 'Physical scale models catch subtle wave curves digital ray-tracing smooths over.'],
    ],
    [
      ['Why do symphony-hall acousticians still build physical one-to-ten wooden scale models despite fast computers?', ['Sound waves diffract subtly around carved surfaces in ways digital ray-tracing can still smooth over', 'Computers lack speakers', 'Wood is cheaper', 'Conductors dislike screens'], 0, 'Paragraph 1 explains sound waves diffract subtly in ways digital simulations still smooth away.'],
      ['Why must test tones fired inside a one-tenth-size model be pitched strictly ten times higher?', ['To save microphones', 'To keep acoustic wavelengths strictly proportional to the tenfold smaller room geometry', 'To wake audiences', 'To warm the wood'], 1, 'Paragraph 2 links shrinking the room tenfold to pitching ultrasonic pulses ten times higher.'],
      ['Why do engineers flood the sealed miniature concert hall with dry nitrogen gas during measurements?', ['To prevent fire', 'To harden glue', 'So high-pitched ultrasonic air absorption matches real full-size concert humidity', 'To cool lights'], 2, 'Paragraph 2 explains dry nitrogen ensures high-pitched air absorption matches full-size humidity.'],
      ['How can conductors actually hear what an orchestra will sound like before construction starts?', ['Reading math tables', 'Imagining notes', 'Visiting old halls', 'Slowing tiny probe-microphone recordings back down tenfold into human hearing'], 3, 'Paragraph 3 describes slowing tiny probe recordings tenfold to listen to Brahms beforehand.'],
    ],
  ],
  [
    'read-sol-a83', 'Why Preserving Endangered Indigenous Languages Safeguards Irreplaceable Ecological Knowledge', 'C1', 'Ethnolinguistics', 4,
    [
      'When an endangered coastal or highland language falls silent with its final elderly fluent speaker, humanity loses far more than poetic grammar or ancient lullabies — entire libraries of localized botanical, astronomical, and tidal science vanish simultaneously.',
      'Ethnobiologists collaborating with Seri communities in Sonora, Sámi reindeer herders across Arctic Scandinavia, and Yolŋu elders in northern Australia consistently document specialized vocabulary encoding subtle micro-seasons, snow-crust physics affecting winter herd migration, and medicinal estuary algae unnamed in conventional Western field guides.',
      'Supporting community-led youth immersion schools and bilingual audio archives therefore advances both human cultural justice and frontline climate-adaptation science together.',
    ],
    [
      ['ethnobiologist', '/ˌeθ.noʊ.baɪˈɒl.ə.dʒɪst/', 'noun', 'A scientist studying the rich local ecological wisdom encoded inside traditional cultures.', 'Ethnobiologists collaborate respectfully with elders documenting native plant uses.'],
      ['immersion', '/ɪˈmɜːr.ʒən/', 'noun', 'Intensive joyful daily schooling conducted directly inside a living heritage language.', 'Community youth immersion nests are reviving endangered regional tongues swiftly.'],
      ['micro-season', '/ˈmaɪ.kroʊ ˌsiː.zən/', 'noun', 'A finely observed local weather and wildlife shift lasting just two or three weeks.', 'Indigenous calendars track six to eight nuanced local micro-seasons accurately.'],
      ['localized', '/ˈloʊ.kə.laɪzd/', 'adj', 'Rooted intimately in one specific coast, mountain ridge, or river valley across centuries.', 'Localized ecological terms capture subtle shifts broad textbooks overlook.'],
    ],
    [
      ['What irreplaceable practical heritage disappears alongside grammar whenever an endangered language falls silent?', ['Centuries of localized botanical, astronomical, snow-physics, and tidal ecological knowledge', 'Only folk songs', 'Stone carvings', 'Old coins'], 0, 'Paragraphs 1 and 2 highlight localized botanical, astronomical, snow-crust, and tidal science.'],
      ['Which three Indigenous communities are honored for deep localized environmental vocabularies?', ['Inca, Maya, and Aztec', 'Seri in Sonora, Sámi across Arctic Scandinavia, and Yolŋu in northern Australia', 'Maori and Inuit only', 'Celtic clans'], 1, 'Paragraph 2 names Seri, Sámi, and Yolŋu communities.'],
      ['What vital Arctic winter hazard do specialized Sámi terms distinguish with crisp accuracy?', ['Ocean currents', 'Volcano steam', 'Subtle snow-crust physics affecting winter reindeer herd migration', 'Summer fog'], 2, 'Paragraph 2 cites snow-crust physics affecting winter herd migration.'],
      ['Which two community-led strategies help keep endangered languages vibrantly alive?', ['Printing old dictionaries only', 'Museum plaques', 'Private lectures', 'Youth immersion schools and accessible bilingual audio archives'], 3, 'Paragraph 3 highlights community-led youth immersion schools and bilingual audio archives.'],
    ],
  ],
  [
    'read-sol-a84', 'How Quiet "Repair Cafés" Spark Policy Changes Beyond Individual Toasters', 'C2', 'Circular Economy', 4,
    [
      'At first glance, volunteers soldering loose toaster wires inside a sunlit Saturday church basement look charmingly small-scale compared with global manufacturing supply chains churning out billions of sealed gadgets annually.',
      'Yet networks such as the Open Repair Alliance discovered a quiet superpower: systematically logging every broken brand, exact failure component, and barrier to disassembly across forty thousand community repairs worldwide into open public datasets. When European parliamentarians drafted landmark Eco-Design and Right-to-Repair directives, those grassroots repair logs supplied indisputable real-world evidence proving exactly which tiny glued hinges and unobtainable two-euro plastic gears were forcing early landfilling.',
      'Grassroots hands-on stewardship and structured public evidence turn humble neighborhood screwdrivers into genuine levers of international industrial reform.',
    ],
    [
      ['grassroots', '/ˈɡræs.ruːts/', 'adj', 'Built organically from everyday local community volunteers rather than top-down lobbyists.', 'Grassroots repair data carried undeniable authority inside parliamentary hearings.'],
      ['disassembly', '/ˌdɪs.əˈsem.bli/', 'noun', 'Taking a household appliance cleanly apart with standard tools to replace one worn piece.', 'Designers now score products publicly on ease of disassembly.'],
      ['unobtainable', '/ˌʌn.əbˈteɪ.nə.bəl/', 'adj', 'Impossible for ordinary owners or local shops to buy as a single replacement part.', 'One unobtainable two-euro plastic gear shouldn’t scrap a sturdy mixer.'],
      ['lever', '/ˈliː.vər/', 'noun', 'A strategic tool amplifying modest local action into sweeping systemic change.', 'Open community data turned humble screwdrivers into levers of industrial reform.'],
    ],
    [
      ['How did local volunteer Repair Cafés gain real influence over international European manufacturing laws?', ['By logging forty thousand real breakdowns and disassembly barriers into open public datasets', 'By buying appliance factories', 'By marching loudly', 'By selling new brands'], 0, 'Paragraph 2 credits systematically logging failures across forty thousand repairs into open datasets.'],
      ['Which global open-data coalition organized these grassroots repair findings?', ['Green Trade Union', 'The Open Repair Alliance', 'Euro Electric Board', 'Global Waste Watch'], 1, 'Paragraph 2 names the Open Repair Alliance.'],
      ['What maddening design flaw did grassroots logs repeatedly prove to lawmakers?', ['Appliances were too heavy', 'Cords were too long', 'Tiny glued hinges and unobtainable two-euro gears were forcing healthy machines into landfills', 'Colors faded'], 2, 'Paragraph 2 cites tiny glued hinges and unobtainable two-euro plastic gears forcing early landfilling.'],
      ['What vivid concluding image links neighborhood volunteers to systemic reform in paragraph 3?', ['Plastic boxes', 'Factory smokestacks', 'Court benches', 'Humble neighborhood screwdrivers becoming genuine levers of international reform'], 3, 'Paragraph 3 notes turning humble screwdrivers into levers of international industrial reform.'],
    ],
  ],
  [
    'read-sol-a85', 'Why Strategic Silence and Pacing Define Unforgettable Documentary Filmmaking', 'C1', 'Documentary Craft', 4,
    [
      'Fast-cut television explainers fear losing restless viewers for even half a second — carpeting every single frame wall-to-wall with urgent narration, dramatic synth swells, and rapid two-second camera cuts until every subject feels identically breathless.',
      'Master documentary editors trust the quiet intelligence of viewers far more deeply. Holding one steady tripod shot for eight silent seconds while a retired watchmaker pauses to wipe brass dust off his spectacles — letting only the faint ticking of wall clocks fill the theater — invites audiences to lean forward emotionally and observe unspoken dignity firsthand.',
      'Restraint in editing is never emptiness; generous pacing creates the breathing room where real human empathy quietly takes root.',
    ],
    [
      ['carpet', '/ˈkɑːr.pɪt/', 'verb', 'To cover every single second wall-to-wall with relentless sound or narration.', 'Carpeting documentaries with nonstop narration crowds out genuine emotion.'],
      ['tripod', '/ˈtraɪ.pɒd/', 'noun', 'A steady three-legged camera stand allowing calm, unhurried observational frames.', 'A still tripod frame honors small everyday gestures rushing edits miss.'],
      ['breathless', '/ˈbreθ.ləs/', 'adj', 'Hyper-urgent and frantic so every scene feels artificially dramatic.', 'Constant two-second cuts leave viewers fatigued by breathless pacing.'],
      ['restraint', '/rɪˈstreɪnt/', 'noun', 'Disciplined editorial calm letting images and real sounds speak without over-explaining.', 'Quiet restraint invites audiences to lean forward and feel deeply.'],
    ],
    [
      ['What anxious habit makes many fast-cut television explainers feel exhausting and identical?', ['Carpeting every frame wall-to-wall with nonstop narration, dramatic music, and frantic cuts', 'Using long silences', 'Filming outdoors', 'Skipping subtitles'], 0, 'Paragraph 1 critiques wall-to-wall narration, synth swells, and rapid two-second cuts.'],
      ['What memorable quiet scene in paragraph 2 illustrates trusting viewers’ emotional intelligence?', ['A car chase', 'Holding an eight-second silent frame while a watchmaker wipes his spectacles amid faint clock ticks', 'A loud panel debate', 'A crowded stadium'], 1, 'Paragraph 2 pictures an eight-second silent tripod shot of a retired watchmaker wiping brass dust.'],
      ['How do viewers physically and emotionally respond when editors leave generous quiet breathing room?', ['They fall asleep', 'They turn off screens', 'They lean forward emotionally and observe unspoken dignity firsthand', 'They forget the plot'], 2, 'Paragraph 2 notes restraint invites audiences to lean forward emotionally.'],
      ['What deeper quality takes root inside patient, unhurried documentary pacing according to paragraph 3?', ['Higher ticket prices', 'Faster filming', 'Simpler sound gear', 'Genuine human empathy'], 3, 'Paragraph 3 closes with breathing room where real human empathy quietly takes root.'],
    ],
  ],
  [
    'read-sol-a86', 'How Agrivoltaics Pair Overhead Solar Canals With Shade-Loving Crops Below', 'C2', 'Sustainable Agriculture', 4,
    [
      'Debates over rural solar farms often frame clean electricity and fertile food production as bitter zero-sum rivals fighting over the exact same sunny acres. Emerging "agrivoltaic" trials across France, Japan, and Arizona are turning that rivalry into a remarkably productive partnership.',
      'Mounting elevated tracking solar arrays three meters above irrigated beds creates filtered dappled shade that slashes brutal midday leaf scorching on delicate crops like crisp lettuce, basil, cherry tomatoes, and cool-climate berries. Simultaneously, moisture transpired upward from leafy plants below cools photovoltaic backs by up to nine degrees, boosting summer electricity efficiency while cutting farm irrigation water needs by twenty percent.',
      'Dual-use fields generate two complementary harvests off every sunlit hectare — shielding rural farmers simultaneously from volatile produce prices and intensifying summer heatwaves.',
    ],
    [
      ['agrivoltaics', '/ˌæɡ.rɪ.vɒlˈteɪ.ɪks/', 'noun', 'Co-designing elevated solar panels directly over living farmland for shared shade and power.', 'Agrivoltaics lets one sunny rural acre harvest both crisp greens and clean power.'],
      ['dappled', '/ˈdæp.əld/', 'adj', 'Softly patterned with shifting cool shade and filtered gentle sunlight.', 'Dappled panel shade spares tender summer lettuce from midday wilting.'],
      ['scorch', '/skɔːrtʃ/', 'verb', 'To burn tender leaves harshly under blistering dry summer sun.', 'Elevated panels protect delicate berries from scorching July afternoons.'],
      ['dual-use', '/ˌduː.əlˈjuːs/', 'adj', 'Serving two mutually reinforcing productive purposes on the very same land.', 'Dual-use fields stabilize rural farm incomes across shifting seasons.'],
    ],
    [
      ['What false either-or rural conflict are elevated "agrivoltaic" farms turning into a partnership?', ['Choosing strictly between clean solar electricity versus fertile food production', 'Wind vs. rain', 'Rail vs. roads', 'Forests vs. rivers'], 0, 'Paragraph 1 notes framing clean power and food production as zero-sum rivals.'],
      ['How do elevated solar panels directly benefit shade-tolerant crops like lettuce and berries below?', ['By doubling rain', 'By casting dappled shade that cuts midday leaf scorching and trims irrigation water by 20%', 'By warming roots', 'By attracting insects'], 1, 'Paragraph 2 notes slashing midday leaf scorching and cutting irrigation needs by twenty percent.'],
      ['How do growing green plants return the favor to the overhead photovoltaic panels?', ['By cleaning dust', 'By reflecting glare', 'By transpiring cool moisture upward, dropping panel temperatures up to nine degrees', 'By blocking hail'], 2, 'Paragraph 2 explains transpired moisture cools panel backs up to nine degrees, boosting efficiency.'],
      ['Which three regions are highlighted for pioneering dual-use agrivoltaic trials?', ['Norway, Chile, and Peru', 'Scotland and Ireland', 'Brazil and Egypt', 'France, Japan, and Arizona'], 3, 'Paragraph 1 names France, Japan, and Arizona.'],
    ],
  ],
  [
    'read-sol-a87', 'Why Cultivating "Slow Expertise" Outlasts Chasing Short-Lived Industry Trends', 'C1', 'Mastery & Career Craft', 4,
    [
      'Every eighteen months, professional feeds erupt with breathless warnings that whichever shiny framework or buzzword went viral last Tuesday has instantly rendered five years of careful craft obsolete.',
      'Veteran craftspeople across software architecture, carpentry, journalism, and clinical medicine distinguish swiftly between perishable surface tools and durable foundational principles. Interfaces and syntax evolve constantly, yet lucid writing, diagnostic debugging, statistical skepticism, and compassionate listening compound quietly in value across forty-year careers.',
      'Allocating eighty percent of learning energy toward timeless foundations while calmly sampling new tools with the remaining twenty builds tranquil adaptability that survives every hype cycle unscathed.',
    ],
    [
      ['perishable', '/ˈper.ɪ.ʃə.bəl/', 'adj', 'Short-lived and rapidly replaced by next year’s passing software fad.', 'Invest cautiously in perishable buzzwords while mastering timeless craft.'],
      ['lucid', '/ˈluː.sɪd/', 'adj', 'Crystal clear, coherent, and deeply persuasive across every decade.', 'Lucid writing remains a career superpower regardless of shifting tools.'],
      ['unscathed', '/ʌnˈskeɪðd/', 'adj', 'Calmly intact and thriving unharmed straight through turbulent fads.', 'Timeless core skills carry professionals through every hype cycle unscathed.'],
      ['hype cycle', '/haɪp ˈsaɪ.kəl/', 'phrase', 'A loud wave of temporary exaggerated excitement before calmer reality settles in.', 'Balanced learning ratios keep careers steady across noisy hype cycles.'],
    ],
    [
      ['What crisp distinction separates seasoned craftspeople from anxious trend-chasers?', ['Separating short-lived perishable surface tools from timeless compounding foundations', 'Ignoring all computers', 'Changing careers yearly', 'Avoiding reading'], 0, 'Paragraph 2 separates perishable surface tools from durable foundational principles.'],
      ['Which four timeless foundational abilities are highlighted as compounding over forty-year careers?', ['Slogans and speed only', 'Lucid writing, diagnostic debugging, statistical skepticism, and compassionate listening', 'Logo design and ads', 'Memorizing trivia'], 1, 'Paragraph 2 lists lucid writing, diagnostic debugging, statistical skepticism, and compassionate listening.'],
      ['What practical learning-time split does paragraph 3 recommend for calm adaptability?', ['Half and half', 'Zero new tools', 'Eighty percent on timeless foundations and twenty percent calmly sampling new tools', 'Ninety-nine percent new fads'], 2, 'Paragraph 3 advises eighty percent on timeless foundations and twenty percent on new tools.'],
      ['How often do breathless professional feeds typically proclaim the next instant revolution?', ['Every decade', 'Once a century', 'Every five years', 'Roughly every eighteen months'], 3, 'Paragraph 1 begins with "Every eighteen months."'],
    ],
  ],
  [
    'read-sol-a88', 'How Acoustic Restoration of Historic Wooden Concert Organs Preserves Centuries of Timber Tone', 'C2', 'Cultural Acoustics', 4,
    [
      'Inside soaring Gothic halls across Haarlem, Freiberg, and Lübeck stand seventeenth-century pipe organs housing thousands of hand-hammered tin-lead pipes and hand-planed spruce windchests voiced painstakingly for each room’s exact stone echo.',
      'During misguided twentieth-century "modernizations," well-meaning technicians replaced responsive mechanical wooden tracker linkages with pneumatic electric relays, unintentionally robbing organists of direct fingertip touch over how swiftly each pipe valve opened — much like forcing a violinist to play through thick rubber mittens.',
      'Master organ restorers today reverse those electric retrofits carefully, reconstructing hand-split oak trackers and tuning historic unequal temperaments so Bach’s polyphony speaks once again with breathtaking vocal intimacy.',
    ],
    [
      ['voiced', '/vɔɪst/', 'adj', 'Delicately shaped and adjusted millimeter by millimeter to bloom cleanly inside one specific hall.', 'Every historic pipe was individually voiced to match its cathedral’s stone resonance.'],
      ['tracker', '/ˈtræk.ər/', 'noun', 'A whisper-light mechanical wooden strip linking a player’s finger directly to a pipe’s air valve.', 'Mechanical wooden trackers grant organists expressive touch over every note’s opening breath.'],
      ['polyphony', '/pəˈlɪf.ə.ni/', 'noun', 'Interweaving independent melodic lines singing cleanly together in baroque music.', 'Restored historic voicing lets Bach’s intricate polyphony sparkle clearly.'],
      ['temperament', '/ˈtem.pər.ə.mənt/', 'noun', 'A historical tuning system giving distinct musical keys vivid subtle harmonic color.', 'Unequal baroque temperaments lend classic organ works warm shimmering color.'],
    ],
    [
      ['What subtle expressive freedom did twentieth-century electric relays accidentally steal from organists?', ['Direct mechanical fingertip control over how delicately each pipe’s air valve opened', 'Sheet music lighting', 'Foot pedals', 'Pipe volume only'], 0, 'Paragraph 2 explains electric relays robbed organists of direct fingertip touch over pipe valves.'],
      ['What vivid musical analogy in paragraph 2 illustrates losing direct mechanical tracker touch?', ['Singing underwater', 'Forcing a violinist to play through thick rubber mittens', 'Playing in the dark', 'Missing strings'], 1, 'Paragraph 2 compares it to forcing a violinist to play through thick rubber mittens.'],
      ['Which three historic European organ cities are named in paragraph 1?', ['Rome, Madrid, and Oslo', 'Paris, London, and Dublin', 'Haarlem, Freiberg, and Lübeck', 'Vienna and Bern'], 2, 'Paragraph 1 cites Haarlem, Freiberg, and Lübeck.'],
      ['What two historical details do modern master restorers painstakingly rebuild?', ['Plastic keys and amps', 'Steel cases', 'Digital speakers', 'Hand-split mechanical oak trackers and authentic historic unequal temperaments'], 3, 'Paragraph 3 notes reconstructing oak trackers and tuning historic unequal temperaments.'],
    ],
  ],
  [
    'read-sol-a89', 'Why Thoughtful Urban Benchmarks Prioritize "15-Minute" Access Over Raw Highway Speed', 'C1', 'Urban Mobility', 4,
    [
      'For seventy years, metropolitan transport models celebrated one narrow triumph: average peak vehicle speed across wide ring highways. Paradoxically, cities engineered strictly for fast driving often trapped parents inside cars for ninety minutes daily just to shuttle groceries, dental visits, and piano lessons across sprawling single-use suburbs.',
      'Urbanist Carlos Moreno’s "15-minute city" reframes success from sheer velocity to genuine proximity: can a child, grandparent, or remote worker reach fresh groceries, a primary clinic, a quiet park, a public library, and a neighborhood school cleanly within a pleasant fifteen-minute walk or relaxed bicycle roll?',
      'Proximity never bans cars or restricts regional exploration; it simply gives every resident the everyday freedom NOT to need two tons of steel just to buy fresh sourdough and milk.',
    ],
    [
      ['proximity', '/prɒkˈsɪm.ə.ti/', 'noun', 'Comfortable everyday closeness of essential shops, parks, schools, and clinics.', 'Great neighborhoods prize everyday proximity over raw highway velocity.'],
      ['velocity', '/vəˈlɒs.ə.ti/', 'noun', 'Raw travel speed along fast roads that still feels tiring if destinations lie far apart.', 'High freeway velocity matters little when every basic errand sits twelve miles away.'],
      ['sprawling', '/ˈsprɔː.lɪŋ/', 'adj', 'Stretched loosely across vast car-dependent distances with separated homes and shops.', 'Sprawling single-use zoning forces families into ninety minutes of daily shuttling.'],
      ['reframe', '/ˌriːˈfreɪm/', 'verb', 'To shift the core question so planners measure genuine human wellbeing accurately.', 'Reframing transit around proximity unlocks livelier corner high streets immediately.'],
    ],
    [
      ['What paradoxical daily trap emerged in sprawling cities engineered strictly for high vehicle speed?', ['Families still spent ninety minutes daily driving between separated everyday errands', 'Cars disappeared', 'Streets shrank', 'Parks tripled'], 0, 'Paragraph 1 notes trapping parents inside cars for ninety minutes daily across sprawling suburbs.'],
      ['Which urbanist popularized the "15-minute city" planning framework?', ['Eric Klinenberg', 'Carlos Moreno', 'Stewart Brand', 'Harry Beck'], 1, 'Paragraph 2 credits urbanist Carlos Moreno.'],
      ['What fundamental planning shift replaces raw travel velocity in the 15-minute framework?', ['Taller walls', 'Faster subways only', 'Everyday walking or cycling proximity to groceries, clinics, parks, schools, and libraries', 'Underground malls'], 2, 'Paragraph 2 shifts focus from velocity to genuine proximity for daily essentials.'],
      ['What common misconception about 15-minute neighborhoods does paragraph 3 calmly clear up?', ['That bicycles cost too much', 'That parks close early', 'That bread vanishes', 'That proximity bans cars or restricts travel — it simply restores freedom not to drive for basic errands'], 3, 'Paragraph 3 clarifies it never bans cars; it gives freedom not to need a car for milk and bread.'],
    ],
  ],
  [
    'read-sol-a90', 'How Precision Satellite Methane Tracking Is Closing Invisible Industrial Leaks Rapidly', 'C2', 'Climate Monitoring', 4,
    [
      'While carbon dioxide lingers in Earth’s atmosphere for centuries, leaking methane packs over eighty times more short-term warming punch across twenty years — meaning plugging runaway industrial leaks represents one of the fastest emergency climate brakes humanity possesses.',
      'Until recently, ground inspectors checking vast remote pipeline networks and abandoned wellheads relied on patchy self-reported estimates. New orbital hyperspectral imagers such as MethaneSAT now scan entire continental basins from space at crisp pinpoint resolution, spotting massive invisible "super-emitter" plumes within hours and relaying exact coordinates openly to operators and regulators alike.',
      'Because captured methane is literally sellable natural fuel rather than pure waste, repairing faulty valves and compressor seals often pays for itself within months while trimming near-term planetary warming immediately.',
    ],
    [
      ['hyperspectral', '/ˌhaɪ.pərˈspek.trəl/', 'adj', 'Sensing hundreds of subtle invisible infrared light bands to reveal hidden gas plumes from orbit.', 'Hyperspectral orbital sensors spot invisible methane leaks across remote basins swiftly.'],
      ['super-emitter', '/ˌsuː.pər ɪˈmɪt.ər/', 'noun', 'A single faulty pipeline valve or tank accounting for an outsized share of regional gas leaks.', 'Fixing a tiny handful of super-emitter valves slashes regional emissions dramatically.'],
      ['patchy', '/ˈpætʃ.i/', 'adj', 'Incomplete, uneven, and missing critical sudden leaks between rare site checks.', 'Orbital scans replace patchy self-reported estimates with transparent live truth.'],
      ['wellhead', '/ˈwel.hed/', 'noun', 'The surface valve structure capping an industrial oil or gas well.', 'Inspectors use satellite alerts to tighten leaking rural wellheads within days.'],
    ],
    [
      ['Why is plugging industrial methane leaks considered one of the fastest near-term climate brakes?', ['Methane traps over eighty times more warming punch than carbon dioxide across a twenty-year span', 'Methane falls as rain', 'Leaks only occur in cities', 'It turns into ice'], 0, 'Paragraph 1 notes methane packs over eighty times more short-term warming punch over twenty years.'],
      ['What orbital monitoring breakthrough now spots hidden "super-emitter" gas plumes within hours?', ['Weather balloons', 'Hyperspectral satellite imagers such as MethaneSAT', 'Submarine sonar', 'Radio masts'], 1, 'Paragraph 2 cites orbital hyperspectral imagers such as MethaneSAT.'],
      ['What older unreliable practice are transparent orbital scans rapidly replacing?', ['Annual tree counts', 'Weather buoys', 'Patchy self-reported ground estimates across remote pipelines', 'Paper bills'], 2, 'Paragraph 2 contrasts orbital scanning with patchy self-reported estimates.'],
      ['Why can repairing leaky industrial valves often pay for itself remarkably quickly?', ['Parts are free', 'Insurance doubles', 'Taxes vanish', 'Because captured methane is sellable fuel rather than lost waste'], 3, 'Paragraph 3 notes captured methane is literally sellable natural fuel.'],
    ],
  ],
  [
    'read-sol-a91', 'Why Honest Scientific Uncertainty Signals Credibility Rather Than Weakness', 'C1', 'Science Communication', 4,
    [
      'During fast-moving public health advisories or wildfire smoke forecasts, anxious citizens naturally crave crisp binary decrees — "100% safe" or "100% dangerous." When cautious scientists speak in probability intervals and revise guidance as fresh field measurements arrive, cynical commentators hastily accuse them of flip-flopping.',
      'In truth, transparent error bars are the exact hallmark of trustworthy empirical science. A weather forecaster reporting a "seventy percent chance of heavy afternoon squalls, shifting right as radar updates at noon" equips coastal skippers far more responsibly than someone declaring false hundred-percent sunshine and leaving boats stranded in gales.',
      'Teaching clear probability literacy in schools — alongside scientists explaining plainly WHAT changed and WHY guidance updated — transforms evolving evidence from perceived confusion into steady public trust.',
    ],
    [
      ['binary', '/ˈbaɪ.nər.i/', 'adj', 'Reduced rigidly into two extreme yes-or-no absolutes with zero realistic middle range.', 'Complex emerging realities rarely fit tidy binary decrees honestly.'],
      ['error bar', '/ˈer.ər bɑːr/', 'phrase', 'A visual statistical range showing honestly how much natural uncertainty surrounds a measurement.', 'Publishing honest error bars strengthens long-term scientific credibility.'],
      ['flip-flop', '/ˈflɪp.flɒp/', 'verb', 'To reverse position capriciously — an unfair accusation aimed at honest evidence updates.', 'Updating advice when stronger data arrives is scientific rigor, not flip-flopping.'],
      ['squall', '/skwɔːl/', 'noun', 'A sudden sharp burst of gusty wind and rain crossing open coastal water.', 'Probabilistic squall alerts let harbor skippers plan safe margins wisely.'],
    ],
    [
      ['Why do cynical critics unfairly accuse careful scientists of "flip-flopping" during emerging crises?', ['Because scientists transparently update guidance whenever stronger new field data arrives', 'Because labs lose records', 'Because maps vanish', 'Because reports stay silent'], 0, 'Paragraph 1 links revising guidance with fresh field measurements to unfair flip-flop claims.'],
      ['How does a coastal weather forecaster build lasting practical trust with skippers?', ['Promising hundred-percent sun always', 'Reporting honest probability ranges and explaining when updated radar arrives', 'Refusing forecasts', 'Speaking in riddles'], 1, 'Paragraph 2 cites reporting a seventy-percent squall probability updating at noon.'],
      ['What do transparent statistical "error bars" truly signify inside empirical studies?', ['Careless measurement', 'Unfinished writing', 'The exact honest hallmark of rigorous, trustworthy science', 'Missing pages'], 2, 'Paragraph 2 states transparent error bars are the exact hallmark of trustworthy empirical science.'],
      ['What two combined steps turn evolving guidance into durable public confidence in paragraph 3?', ['Shorter press memos', 'Bans on forecasts', 'Closed labs', 'Teaching probability literacy in schools alongside plain explanations of what changed and why'], 3, 'Paragraph 3 pairs probability literacy with scientists explaining plainly what changed and why.'],
    ],
  ],
  [
    'read-sol-a92', 'How Quiet Alpine Cheese Cooperatives Sustain Both Mountain Meadows and Rural Craft', 'C1', 'Rural Economics', 4,
    [
      'High above Swiss, Austrian, and French alpine timberlines, tiny summer pastures bloom with over eighty species of wild mountain thyme, clover, and gentian — ecological jewels maintained entirely by centuries of seasonal cow and goat grazing.',
      'Individual five-cow mountain farms could never afford modern temperature-controlled aging cellars, export compliance labs, or international marketing teams alone. Shared cooperative creameries — "fruitières" operating continuously since the thirteenth century — pool raw morning milk from twenty neighboring mountain families, hire one master cheesemaker to craft aged wheels like Comté or Beaufort, and distribute fair shared proceeds straight back to every small farm.',
      'Every nutty aged wheel keeps steep wildflower meadows open from encroaching scrub while ensuring young rural families earn dignified modern incomes right in their native valleys.',
    ],
    [
      ['timberline', '/ˈtɪm.bər.laɪn/', 'noun', 'The high alpine altitude above which tall forest trees give way to open flower meadows.', 'Summer cattle graze flower-rich meadows high above the alpine timberline.'],
      ['encroaching', '/ɪnˈkroʊ.tʃɪŋ/', 'adj', 'Gradually creeping outward to swallow open wildflower meadows if grazing ceases.', 'Seasonal grazing keeps open meadows safe from encroaching dense scrub.'],
      ['proceeds', '/ˈproʊ.siːdz/', 'noun', 'Shared collective sales income distributed fairly among cooperative member farms.', 'Shared creamery proceeds let small ten-cow family farms flourish sustainably.'],
      ['creamery', '/ˈkriː.mə.ri/', 'noun', 'A shared village cheese-making dairy pooling fresh morning milk from surrounding farms.', 'Thirteenth-century alpine fruitière creameries still thrive across mountain valleys.'],
    ],
    [
      ['Since roughly which century have cooperative alpine creameries ("fruitières") pooled milk across mountain villages?', ['The thirteenth century', 'The nineteenth century', 'The 1970s', 'The twentieth century'], 0, 'Paragraph 2 notes fruitières operating continuously since the thirteenth century.'],
      ['What shared business challenge do cooperative creameries solve for tiny five-cow mountain farms?', ['Transporting snow', 'Affording modern aging cellars, safety compliance labs, and global distribution together', 'Buying tractors', 'Paving highways'], 1, 'Paragraph 2 explains individual farms could never afford aging cellars, labs, and marketing alone.'],
      ['How does seasonal alpine grazing unexpectedly protect mountain botanical diversity?', ['By planting hedges', 'By watering slopes', 'By keeping over eighty wildflower species open from encroaching woody scrub', 'By blocking rain'], 2, 'Paragraphs 1 and 3 note keeping over eighty wildflower species open from encroaching scrub.'],
      ['Which two classic aged alpine cheeses are named in paragraph 2?', ['Cheddar and Brie', 'Gouda and Feta', 'Mozzarella and Ricotta', 'Comté and Beaufort'], 3, 'Paragraph 2 cites Comté or Beaufort.'],
    ],
  ],
  [
    'read-sol-a93', 'Why Deliberate "Unhurried Observation" Is Returning to Medical School Curricula', 'C2', 'Medical Humanities', 4,
    [
      'Contemporary medical trainees master vast biometric dashboards, rapid imaging scans, and dense pharmacology tables — yet seasoned hospital mentors noticed a subtle troubling erosion: rushed rounds left young physicians spending twice as long gazing at glowing bedside monitors as actually looking closely at the living patient.',
      'Medical faculties at Yale, Harvard, and across Europe now partner formally with fine-art museums, sending first-year clinicians to spend ninety unhurried minutes standing silently before a single unfamiliar oil portrait. Without any diagnostic label on the wall, students list strictly objective visual clues — posture asymmetry, subtle pallor, hand tension — separating verifiable observation sharply from premature interpretation.',
      'Controlled curriculum studies reveal a striking payoff: students trained in slow museum observation catch significantly more subtle dermatological and neurological physical cues right at the hospital bedside.',
    ],
    [
      ['erosion', '/ɪˈroʊ.ʒən/', 'noun', 'A gradual quiet fading away of an essential classic human clinical skill.', 'Screen-heavy rounds risked a subtle erosion of close bedside visual noticing.'],
      ['pallor', '/ˈpæl.ər/', 'noun', 'An unusually pale facial tint offering clinicians a vital early physical clue.', 'Attentive doctors register subtle skin pallor before checking monitor graphs.'],
      ['premature', '/ˌpriː.məˈtʃʊr/', 'adj', 'Jumping too rapidly to a diagnostic guess before gathering objective visual facts.', 'Museum exercises train students to pause before premature interpretation.'],
      ['dermatological', '/ˌdɜːr.mə.təˈlɒdʒ.ɪ.kəl/', 'adj', 'Relating to subtle visible skin textures, rashes, or pigment clues.', 'Visual observation courses sharpen real dermatological and neurological accuracy.'],
    ],
    [
      ['What troubling modern hospital habit prompted top medical schools to partner with fine-art museums?', ['Young doctors spending far more time gazing at glowing bedside screens than closely observing living patients', 'Shortage of stethoscopes', 'Long shifts only', 'Small waiting rooms'], 0, 'Paragraph 1 notes trainees spent twice as long gazing at bedside monitors as at living patients.'],
      ['What disciplined mental boundary do students practice while studying an unlabeled portrait for ninety minutes?', ['Memorizing brush dates', 'Separating strict objective visual clues sharply from premature diagnostic guesses', 'Sketching fast', 'Pricing canvases'], 1, 'Paragraph 2 highlights separating verifiable observation sharply from premature interpretation.'],
      ['Which concrete visual details do trainees practice spotting quietly in unfamiliar paintings?', ['Frame gold weight', 'Gallery ticket codes', 'Subtle posture asymmetry, pale pallor, and hand tension', 'Museum lighting'], 2, 'Paragraph 2 lists posture asymmetry, subtle pallor, and hand tension.'],
      ['What measurable clinical improvement did controlled curriculum studies confirm afterward?', ['Faster typing speed', 'Shorter chart notes', 'Higher quiz scores only', 'Catching significantly more subtle dermatological and neurological cues at the bedside'], 3, 'Paragraph 3 reports catching significantly more subtle dermatological and neurological physical cues.'],
    ],
  ],
  [
    'read-sol-a94', 'How Public Transit Night Buses Knit Together the Invisible Shift-Work Economy', 'C1', 'Urban Equity', 4,
    [
      'When shiny metro gates roll down cleanly at midnight across many global capitals, daytime commuters barely notice — yet an entire essential city keeps breathing right through three in the morning: hospital orderlies, sourdough bakers, airport baggage crews, hotel cleaners, and printing-press technicians.',
      'Without reliable all-night trunk bus corridors running cleanly every fifteen minutes, essential shift workers face brutal choices: surrendering a third of hourly wages to surge-priced midnight rideshares, cycling exhausted along dim unlit roads, or waiting ninety freezing minutes on deserted corners.',
      'Cities like London, Vienna, and Taipei discovered that frequent, well-lit, brightly branded night-bus grids pay back massive civic dividends — lowering late-night traffic collisions, boosting nighttime cultural venues safely, and honoring the dignity of every worker whose dawn shift keeps morning cities humming.',
    ],
    [
      ['orderly', '/ˈɔːr.dər.li/', 'noun', 'A dedicated hospital support worker assisting nurses and patients through night wards.', 'Hospital orderlies and bakers depend heavily on dependable 3 AM transit.'],
      ['trunk corridor', '/trʌŋk ˈkɒr.ɪ.dɔːr/', 'phrase', 'A direct high-frequency main bus spine mirroring closed overnight subway routes.', 'Frequent night trunk corridors keep hospitals and terminals safely connected.'],
      ['surge-priced', '/ˈsɜːrdʒ praɪst/', 'adj', 'Spiking sharply in cost during rainy or late-night demand peaks.', 'Reliable night buses spare nurses from paying surge-priced midnight fares.'],
      ['dividend', '/ˈdɪv.ɪ.dend/', 'noun', 'A wide recurring social and safety return rewarding smart public investment.', 'Safe night transit pays lasting dividends in lower collisions and livelier culture.'],
    ],
    [
      ['Which essential overnight workers keep cities running long after midnight subways lock their gates?', ['Hospital orderlies, bakers, airport baggage crews, cleaners, and press technicians', 'Only concert guests', 'Bank executives', 'Tour guides'], 0, 'Paragraph 1 names hospital orderlies, bakers, airport crews, hotel cleaners, and press technicians.'],
      ['How often do well-designed all-night trunk bus lines run according to paragraph 2?', ['Once every two hours', 'Cleanly every fifteen minutes', 'Only on weekends', 'Twice per night'], 1, 'Paragraph 2 specifies running cleanly every fifteen minutes.'],
      ['Which three global cities are praised for frequent, well-lit, brightly branded night-bus grids?', ['Oslo, Bern, and Lima', 'Rome and Athens', 'London, Vienna, and Taipei', 'Madrid and Lisbon'], 2, 'Paragraph 3 cites London, Vienna, and Taipei.'],
      ['What broader citywide benefits extend beyond shift workers when frequent night buses run?', ['Higher toll income', 'Fewer parks', 'Empty subways', 'Fewer late-night traffic collisions and safer evening cultural venues'], 3, 'Paragraph 3 cites lowering late-night traffic collisions and boosting cultural venues safely.'],
    ],
  ],
  [
    'read-sol-a95', 'Why Cross-Disciplinary "Translators" Often Spark the Boldest Scientific Breakthroughs', 'C2', 'Innovation Studies', 4,
    [
      'Modern academia rewards ultra-narrow specialization so heavily that two brilliant labs working on adjacent corridors — say, origami geometric folding mathematicians and minimally invasive cardiac surgeons — can publish for twenty straight years without reading a single shared journal.',
      'History’s most startling leaps frequently ignite right along those neglected borderlands. Mechanical engineers adapting Japanese origami crease patterns invented compact solar sails that unfold cleanly inside spacecraft and microscopic stents that slip smoothly through narrow arteries before expanding gently into place.',
      'Cultivating "T-shaped" fluency — deep rigorous mastery down one primary discipline paired with genuine conversational curiosity across neighboring fields — empowers thoughtful minds to carry proven keys directly to locked doors next door.',
    ],
    [
      ['borderland', '/ˈbɔːr.dər.lænd/', 'noun', 'The fertile overlapping frontier where two distinct scientific or creative crafts meet.', 'Many landmark inventions ignite unexpectedly in disciplinary borderlands.'],
      ['stent', '/stent/', 'noun', 'A tiny expandable surgical mesh tube gently supporting a narrow human artery open.', 'Origami folding geometry inspired sleek compact cardiac stents.'],
      ['T-shaped', '/ˈtiː ʃeɪpt/', 'adj', 'Combining deep vertical mastery in one specialty with broad horizontal curiosity across others.', 'T-shaped thinkers bridge specialist silos with unexpected creative clarity.'],
      ['adjacent', '/əˈdʒeɪ.sənt/', 'adj', 'Sitting right next door yet rarely communicating due to narrow institutional silos.', 'Reading one adjacent field monthly opens surprising creative pathways.'],
    ],
    [
      ['What institutional habit keeps brilliant researchers in neighboring fields from noticing shared breakthroughs?', ['Hyper-narrow academic specialization where adjacent disciplines rarely read one another’s journals', 'Short library hours', 'Small labs', 'Slow internet'], 0, 'Paragraph 1 cites narrow specialization keeping adjacent corridors from reading shared journals.'],
      ['Which unexpected traditional Japanese paper craft inspired both unfolding spacecraft solar sails and microscopic cardiac stents?', ['Calligraphy', 'Origami geometric crease folding', 'Pottery', 'Woodblock printing'], 1, 'Paragraph 2 highlights Japanese origami crease patterns.'],
      ['What does "T-shaped" intellectual fluency describe in paragraph 3?', ['Knowing ten hobbies shallowly', 'Avoiding specialization completely', 'Deep rigorous mastery in one discipline paired with curious breadth across neighboring fields', 'Writing short essays'], 2, 'Paragraph 3 defines deep vertical mastery paired with horizontal curiosity across neighboring fields.'],
      ['What vivid metaphor closes paragraph 3 for cross-disciplinary bridge-builders?', ['Building taller walls', 'Closing old files', 'Running faster laps', 'Carrying proven keys directly across hallways to unlock stuck doors next door'], 3, 'Paragraph 3 notes carrying proven keys directly to locked doors next door.'],
    ],
  ],
  [
    'read-sol-a96', 'The Enduring Human Grace of Mastering a Second Language in Adulthood', 'C1', 'Language & Identity', 4,
    [
      'Adults embarking on a second or third language in their thirties, fifties, or seventies occasionally feel discouraged by myths insisting effortless fluency closes permanently at puberty. Yet modern applied linguistics tells a far more generous, inspiring story.',
      'While young children mimic native vowel shades intuitively without analysis, motivated adults bring formidable secret assets: deep conceptual knowledge of how the world works, deliberate pattern recognition, rich emotional nuance, and purposeful curiosity. Every time an adult learner chooses an exact English idiom to comfort a friend, negotiate a fair contract, or savor a poem in its original cadence, they do not merely translate old thoughts — they inhabit a fresh room of human expression.',
      'Speaking with a warm personal accent is never a flaw to erase; it is the proud audible signature of someone brave enough to carry two entire cultural worlds comfortably inside one voice.',
    ],
    [
      ['embark', '/ɪmˈbɑːrk/', 'verb', 'To begin an ambitious, deeply rewarding long-term journey with steady courage.', 'Millions embark joyfully on English mastery well into their forties and beyond.'],
      ['formidable', '/ˈfɔːr.mɪ.də.bəl/', 'adj', 'Impressively strong, capable, and far richer than discouraging myths suggest.', 'Adult learners bring formidable life experience and sharp pattern recognition.'],
      ['savor', '/ˈseɪ.vər/', 'verb', 'To enjoy subtle artistic rhythm, humor, and word texture deeply without rushing.', 'Reading untranslated poems lets learners savor English cadence firsthand.'],
      ['signature', '/ˈsɪɡ.nə.tʃər/', 'noun', 'A proud, distinctive personal mark reflecting rich lived bilingual heritage.', 'A warm clear accent is an audible signature of multilingual courage.'],
    ],
    [
      ['What discouraging myth about adult language learning does applied linguistics firmly challenge?', ['The claim that meaningful fluency closes permanently at puberty', 'That adults read faster', 'That dictionaries help', 'That audio works'], 0, 'Paragraph 1 counters myths insisting fluency closes permanently at puberty.'],
      ['Which four formidable assets do adult learners bring that young children do not yet possess?', ['Extra spare hours only', 'Deep world knowledge, deliberate pattern recognition, rich emotional nuance, and purposeful curiosity', 'Louder voices', 'Longer school years'], 1, 'Paragraph 2 lists deep conceptual world knowledge, pattern recognition, emotional nuance, and purposeful curiosity.'],
      ['What deeper transformation happens when an adult expresses genuine ideas directly in a new language?', ['They forget their home tongue', 'They memorize lists faster', 'They step into and inhabit a fresh living room of human expression', 'They speak slower'], 2, 'Paragraph 2 notes they inhabit a fresh room of human expression rather than merely translating.'],
      ['How does paragraph 3 warmly reframe speaking English with a clear personal accent?', ['As an obstacle to hide', 'As unfinished study', 'As casual slang', 'As the proud audible signature of carrying two entire cultural worlds inside one voice'], 3, 'Paragraph 3 calls it the proud audible signature of carrying two cultural worlds in one voice.'],
    ],
  ],
];

export const SOLSTICE_ADVANCED_READINGS_D: ReadingPassage[] = ROWS.map(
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
