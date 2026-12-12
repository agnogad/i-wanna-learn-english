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
    'read-sol-a49', 'Why Architectural Daylight Standards Are Reshaping Modern Hospital Recovery', 'C1', 'Healthcare Design', 4,
    [
      'Mid-century hospital planners optimized primarily for mechanical step efficiency — clustering patient wards around windowless central nursing stations bathed continuously in cold fluorescent glare twenty-four hours a day.',
      'Landmark clinical studies initiated by environmental psychologist Roger Ulrich overturned that bleak blueprint decisively: post-surgical patients recovering in rooms facing living green trees and shifting natural daylight required measurably less pain medication, showed steadier sleep-wake cortisol rhythms, and discharged roughly one full day sooner than peers gazing onto bare brick walls.',
      'Contemporary hospital architects now weave sunlit winter gardens, sound-absorbing timber ceilings, and wide courtyard glazing directly into clinical floors, treating humane spatial beauty as active preventive medicine.',
    ],
    [
      ['bleak', '/bliːk/', 'adj', 'Cold, cheerless, and emotionally draining inside sterile windowless rooms.', 'Natural daylight and trees transformed bleak mid-century hospital corridors.'],
      ['cortisol', '/ˈkɔːr.tɪ.sɒl/', 'noun', 'A key bodily stress and wakefulness hormone regulated tightly by daily light cycles.', 'Natural sunrise cues stabilize patients’ daily cortisol rhythms smoothly.'],
      ['discharge', '/dɪsˈtʃɑːrdʒ/', 'verb', 'To recover well enough to leave hospital care cleanly for home.', 'Patients with green tree views tended to discharge noticeably sooner.'],
      ['glazing', '/ˈɡleɪ.zɪŋ/', 'noun', 'Expansive architectural glass windows welcoming generous daylight indoors.', 'Wide courtyard glazing links sterile wards back to changing seasons.'],
    ],
    [
      ['What core flaw marked many mid-century windowless hospital wards?', ['Prioritizing step efficiency under nonstop cold fluorescent glare', 'Having too many courtyards', 'Using soft timber ceilings', 'Opening windows wide'], 0, 'Paragraph 1 cites windowless wards bathed continuously in cold fluorescent glare.'],
      ['Which researcher’s landmark studies demonstrated measurable clinical gains from green daylight views?', ['Gary Klein', 'Environmental psychologist Roger Ulrich', 'Edward Johnston', 'Richard Feynman'], 1, 'Paragraph 2 credits environmental psychologist Roger Ulrich.'],
      ['Which three measurable medical benefits appeared in patients overlooking living trees?', ['Longer stays only', 'Higher room costs', 'Less pain medication, steadier sleep rhythms, and discharging roughly a day sooner', 'Faster typing'], 2, 'Paragraph 2 lists less pain medication, steadier cortisol rhythms, and discharging one day sooner.'],
      ['How do modern hospital architects now view humane sunlight and timber beauty?', ['As luxury decor only', 'As unnecessary spending', 'As a visitor perk', 'As active preventive medicine woven directly into clinical floors'], 3, 'Paragraph 3 states treating humane spatial beauty as active preventive medicine.'],
    ],
  ],
  [
    'read-sol-a50', 'The Quiet Ingenuity of Traditional Ice Houses Before Mechanical Refrigeration', 'C1', 'History of Technology', 4,
    [
      'Serving chilled rosewater sherbet during blazing August afternoons in seventeenth-century Isfahan or storing fresh winter trout straight through warm July in rural Scotland sounds impossible without compressors — yet vernacular ice architecture accomplished both silently for millennia.',
      'Persian yakhchals paired towering conical mud-brick domes insulated with thick waterproof sarooj lime mortar over deep subterranean stone pits. During clear freezing desert nights, shallow shaded exterior channels froze crystal sheets of ice, which caretakers harvested before dawn and layered cleanly inside dark underground vaults with dry straw until midsummer.',
      'Today zero-energy passive cold-storage engineers revisit those tapered mud-brick geometries to help off-grid rural fruit cooperatives chill harvests affordably without diesel generators.',
    ],
    [
      ['conical', '/ˈkɒn.ɪ.kəl/', 'adj', 'Tapering smoothly upward into a tall spiral dome that vents rising warm air efficiently.', 'Conical mud-brick yakhchals kept desert ice frozen solid through July.'],
      ['harvest', '/ˈhɑːr.vɪst/', 'verb', 'To cut and gather frozen winter ice slabs neatly before sunrise.', 'Caretakers harvested shallow frozen ice sheets before morning warmth arrived.'],
      ['off-grid', '/ˌɒfˈɡrɪd/', 'adj', 'Operating reliably in rural areas without connection to central electric wires.', 'Passive cold rooms help off-grid farming villages preserve ripe fruit.'],
      ['tapered', '/ˈteɪ.pərd/', 'adj', 'Narrowing gradually toward the top to shed intense sun and vent warm air cleanly.', 'Tapered adobe domes stayed astonishingly cool under forty-degree sun.'],
    ],
    [
      ['What historic Persian name refers to towering conical mud-brick desert ice houses?', ['Yakhchals', 'Badgirs', 'Viaducts', 'Aqueducts'], 0, 'Paragraph 2 introduces Persian yakhchals.'],
      ['How were winter ice sheets originally formed in arid Iranian desert towns?', ['Imported from oceans', 'Frozen overnight inside shallow shaded exterior water channels', 'Made with chemicals', 'Carried by trains'], 1, 'Paragraph 2 explains shallow shaded exterior channels froze crystal sheets during clear desert nights.'],
      ['What simple natural material separated stored ice blocks cleanly inside underground pits?', ['Plastic sheets', 'Copper plates', 'Dry straw layers', 'Wet clay'], 2, 'Paragraph 2 mentions layering cleanly inside underground vaults with dry straw.'],
      ['Who is revisiting these ancient zero-energy geometries today?', ['Urban skyscrapers', 'Airlines', 'Oil refineries', 'Off-grid rural fruit cooperatives seeking affordable cold storage without diesel'], 3, 'Paragraph 3 cites off-grid rural fruit cooperatives avoiding diesel generators.'],
    ],
  ],
  [
    'read-sol-a51', 'Why Honest Scientific Graphs Always Check Baseline Scales First', 'C2', 'Data Literacy', 4,
    [
      'A sleek quarterly slide shows company customer satisfaction climbing from 91.2% to 92.6% via a soaring crimson bar towering six times taller than last quarter’s bar — visually proclaiming a historic breakthrough from a tiny 1.4-point wobble.',
      'Truncating vertical bar-chart axes away from zero is the single oldest visual distortion in business and policy media. Because human visual cortexes judge bar charts instantaneously by relative ink height and area, slicing off the bottom ninety percent magnifies routine statistical noise into apparent drama. Line graphs tracking delicate trends like global mean temperature rightly zoom in cleanly, provided clear axis breaks and explicit annotations alert readers.',
      'Cultivating crisp graphical literacy takes three quiet seconds: inspect axis origins, check sample sizes, and ask whether raw visual slope matches the real-world magnitude of the numbers printed alongside.',
    ],
    [
      ['truncate', '/trʌŋˈkeɪt/', 'verb', 'To chop off the lower zero baseline of a bar chart, exaggerating minor gaps dramatically.', 'Truncating a bar axis turns a tiny one-percent nudge into a false cliff.'],
      ['magnitude', '/ˈmæɡ.nɪ.tjuːd/', 'noun', 'The genuine real-world size and practical weight of a numerical change.', 'Always compare visual slope directly against actual numerical magnitude.'],
      ['wobble', '/ˈwɒb.əl/', 'noun', 'Minor routine random variation that carries little strategic significance.', 'Responsible analysts never dress routine statistical wobble up as a crisis.'],
      ['annotation', '/ˌæn.əˈteɪ.ʃən/', 'noun', 'A clear direct label explaining a zoomed axis or notable data milestone.', 'Explicit axis annotations keep zoomed climate line charts transparent.'],
    ],
    [
      ['What visual trick turns a minor 1.4-percentage-point shift into a towering six-times-taller bar?', ['Truncating the vertical bar-chart axis away from zero', 'Using bright green ink', 'Printing small fonts', 'Adding gridlines'], 0, 'Paragraph 2 identifies truncating vertical bar-chart axes away from zero.'],
      ['Why does truncating bar charts distort human perception so instantaneously?', ['Ink fades quickly', 'Human vision automatically compares bar lengths and ink area proportionally', 'Slides move too fast', 'Numbers sit sideways'], 1, 'Paragraph 2 explains visual cortexes judge bar charts instantly by relative ink height and area.'],
      ['Which chart type can legitimately zoom in on narrow numerical ranges when clearly labeled?', ['Pie charts', 'Stacked bars', 'Line graphs tracking delicate shifts like global mean temperature', 'Word clouds'], 2, 'Paragraph 2 specifies line graphs tracking delicate trends like global mean temperature with clear annotations.'],
      ['What three-second habit builds sharp everyday data literacy?', ['Ignoring all charts', 'Counting colors', 'Saving screenshots', 'Inspecting axis origins, checking sample sizes, and comparing visual slope to real magnitude'], 3, 'Paragraph 3 advises checking axis origins, sample sizes, and matching slope to real magnitude.'],
    ],
  ],
  [
    'read-sol-a52', 'How Reintroducing Apex Beavers Restores Parched Western Streams Naturally', 'C2', 'Rewilding Ecology', 4,
    [
      'For over a century, trappers and land managers cleared North American and Eurasian river valleys of beavers, regarding felled streamside willows as tidy-pasture nuisances. Bare incised channels raced straight downstream each May, leaving parched gravel beds by late July.',
      'Reintroduced beaver families act as unpaid hydrological engineers working tirelessly round the clock. Weaving fallen alder boughs and river cobbles into permeable leaky dams slows rushing spring runoff into braided emerald ponds, raising surrounding water tables by a full meter and transforming dry gullies into fire-resistant green ribbons.',
      'Satellite imagery after severe western wildfires revealed something breathtaking: lush emerald beaver-dammed corridors stayed vibrantly green right through blackened slopes, serving as living emergency shelters for amphibians, moose, and nesting songbirds.',
    ],
    [
      ['incised', '/ɪnˈsaɪzd/', 'adj', 'Cut deeply downward into narrow fast-draining erosive gullies.', 'Without natural dams, bare incised streams lose water far too rapidly.'],
      ['braided', '/ˈbreɪ.dɪd/', 'adj', 'Branching peacefully into multiple shallow interconnected side channels and pools.', 'Beaver masonry turns fast narrow creeks into lush braided wetlands.'],
      ['corridor', '/ˈkɒr.ɪ.dɔːr/', 'noun', 'A continuous damp green river strip acting as wildlife refuge and firebreak.', 'Saturated beaver corridors stayed emerald right through severe wildfires.'],
      ['nuisance', '/ˈnjuː.səns/', 'noun', 'A minor annoyance unfairly misjudged before its deeper ecological role was understood.', 'Once dismissed as pasture nuisances, beavers are now prized water allies.'],
    ],
    [
      ['How do leaky woven beaver dams transform narrow, fast-draining mountain gullies?', ['They slow spring runoff into braided ponds and raise surrounding water tables', 'They dry out meadows', 'They stop rainfall', 'They clear all trees'], 0, 'Paragraph 2 explains leaky dams slow runoff into braided ponds and raise water tables by a meter.'],
      ['What astonishing sight did satellite photos reveal after severe western wildfires?', ['Burnt riverbeds everywhere', 'Emerald beaver-dammed river corridors stayed lush and green right across blackened slopes', 'Dams vanished instantly', 'Snow fell early'], 1, 'Paragraph 3 notes emerald beaver corridors stayed vibrantly green right through blackened slopes.'],
      ['What urgent role did those damp green river ribbons play during active wildfires?', ['Supplying timber', 'Blocking helicopters', 'Serving as living emergency fire shelters for amphibians, moose, and songbirds', 'Cooling towns'], 2, 'Paragraph 3 notes serving as living shelters for amphibians, moose, and nesting songbirds.'],
      ['By roughly how much can active beaver pond networks raise neighboring valley water tables?', ['Two centimeters', 'Fifty meters', 'Ten millimeters', 'Roughly one full meter'], 3, 'Paragraph 2 specifies raising surrounding water tables by a full meter.'],
    ],
  ],
  [
    'read-sol-a53', 'Why Open-Source Hardware Movements Are Empowering Rural Medical Clinics', 'C1', 'Appropriate Technology', 4,
    [
      'Charitable hospital shipments often donate dazzling million-dollar diagnostic machines to under-resourced rural clinics — only for gleaming scanners to gather silent dust eighteen months later because a single proprietary plastic sensor requires a certified technician flown two thousand kilometers overseas.',
      'Biomedical engineers championing open-source medical hardware design directly against that fragility. From low-cost CPAP newborn breathers to modular solar-backed pulse oximeters and 3D-printable prosthetic sockets, schematics, diagnostic firmware, and calibration guides are published freely so regional university workshops can manufacture spare brackets locally using standard components.',
      'True technological solidarity measures success not by how impressively a machine gleams on ribbon-cutting day, but by whether a local technician can still keep it saving lives calmly five years afterward.',
    ],
    [
      ['schematic', '/skɪˈmæt.ɪk/', 'noun', 'A clear open engineering blueprint detailing circuits and parts for local builders.', 'Open schematics let regional engineers diagnose and build spares locally.'],
      ['solidarity', '/ˌsɒl.ɪˈdær.ə.ti/', 'noun', 'Respectful practical partnership empowering local self-reliance rather than dependency.', 'Open medical blueprints embody durable engineering solidarity.'],
      ['calibration', '/ˌkæl.ɪˈbreɪ.ʃən/', 'noun', 'Precise tuning verification ensuring clinical readings remain strictly accurate.', 'Clear open calibration manuals empower regional biomedical technicians.'],
      ['fragility', '/frəˈdʒɪl.ə.ti/', 'noun', 'Vulnerability to permanent breakdown whenever one locked vendor part fails.', 'Proprietary lock-in creates heartbreaking equipment fragility in rural wards.'],
    ],
    [
      ['Why do generously donated high-end medical machines often end up unused within two years?', ['Single locked proprietary parts require expensive overseas technicians to repair', 'Clinics lack beds', 'Doctors prefer paper', 'Rooms are small'], 0, 'Paragraph 1 notes a single proprietary sensor requiring technicians flown overseas leaves scanners dusty.'],
      ['What key resources do open-source medical hardware teams publish freely worldwide?', ['Patient records', 'Complete schematics, diagnostic firmware, and calibration guides', 'Commercial ad kits', 'Hospital bills'], 1, 'Paragraph 2 lists schematics, diagnostic firmware, and calibration guides.'],
      ['Which three accessible open medical devices are cited as real examples?', ['MRI tunnels only', 'Surgical robots', 'Low-cost newborn breathers, solar-backed pulse oximeters, and 3D-printable prosthetics', 'X-ray vans'], 2, 'Paragraph 2 names CPAP newborn breathers, solar-backed pulse oximeters, and 3D-printable prosthetics.'],
      ['How does paragraph 3 define true success in medical technology solidarity?', ['Highest ribbon-cutting price', 'Most complex screens', 'Fastest air freight', 'Whether a local technician can calmly keep the machine saving lives five years later'], 3, 'Paragraph 3 measures success by local technicians keeping devices working five years later.'],
    ],
  ],
  [
    'read-sol-a54', 'The Subtle Craft of Diplomatic Listening in Cross-Functional Teams', 'C1', 'Leadership & Empathy', 4,
    [
      'When legal counsel, software engineers, and brand designers assemble around one launch table, arguments frequently erupt not because colleagues hold opposing goals, but because each profession speaks a subtly different risk dialect.',
      'An engineer flagging "technical debt" worries about midnight server outages six months downstream; a designer protecting "cognitive clarity" fears confusing first-time visitors; a lawyer questioning "implied warranties" guards the whole studio against preventable lawsuits. Skilled facilitators translate across those tribes aloud — reframing rigid clashes ("No, we cannot add that") into shared design constraints ("How might we offer quick preview access while keeping checkout liability crystal clear?").',
      'Great cross-functional leaders rarely shout loudest; they act as calm bilingual interpreters connecting distinct crafts toward one coherent craft.',
    ],
    [
      ['dialect', '/ˈdaɪ.ə.lekt/', 'noun', 'Here, a profession’s distinct specialized vocabulary and habitual priorities.', 'Product managers translate smoothly across legal, design, and engineering dialects.'],
      ['liability', '/ˌlaɪ.əˈbɪl.ə.ti/', 'noun', 'Legal financial exposure if unclear product wording misleads customers.', 'Plain checkout terms reduce legal liability while boosting buyer trust.'],
      ['reframe', '/ˌriːˈfreɪm/', 'verb', 'To restate a deadlocked objection gently as a creative shared problem to solve together.', 'Reframing blunt refusals into open "how might we" questions unlocks solutions.'],
      ['coherent', '/koʊˈhɪr.ənt/', 'adj', 'Unified, harmonious, and cleanly aligned across every craft involved.', 'Strong translation builds a coherent product that honors speed, beauty, and safety.'],
    ],
    [
      ['Why do legal, engineering, and design teams frequently clash even when sharing the same launch goal?', ['Each profession speaks a distinct "risk dialect" focused on different unseen hazards', 'They dislike each other', 'Calendars differ', 'Offices sit apart'], 0, 'Paragraph 1 explains each profession speaks a subtly different risk dialect.'],
      ['What concrete future hazard worries an engineer flagging "technical debt"?', ['Font mismatches', 'Midnight server outages six months downstream', 'Office leases', 'Press releases'], 1, 'Paragraph 2 notes engineers worry about midnight server outages six months downstream.'],
      ['How do skilled facilitators turn blunt refusals like "No, we cannot add that" into progress?', ['By overriding one department', 'By extending meetings', 'By reframing objections aloud into shared "How might we..." design constraints', 'By taking secret votes'], 2, 'Paragraph 2 shows reframing rigid clashes into shared "How might we..." questions.'],
      ['What vivid role metaphor closes paragraph 3 for effective cross-functional leaders?', ['Strict referees', 'Silent observers', 'Solo captains', 'Calm bilingual interpreters connecting distinct professional crafts'], 3, 'Paragraph 3 calls them calm bilingual interpreters connecting distinct crafts.'],
    ],
  ],
  [
    'read-sol-a55', 'How Traditional Japanese "Kintsugi" Offers a Quiet Counter-Ethic to Throwaway Culture', 'C1', 'Aesthetics & Philosophy', 4,
    [
      'When a beloved stoneware tea bowl slips from soapy hands and cracks cleanly in two, contemporary consumer reflex reaches straight for the dustpan and orders a flawless replacement overnight.',
      'Fifteenth-century Japanese lacquer artisans pioneered a quietly radical response known as kintsugi — "golden joinery." Rather than hiding mended fractures beneath invisible glue, masters mend broken stoneware with natural urushi tree sap dusted lightly in powdered real gold, deliberately illuminating each repaired seam as an honest chapter in the vessel’s biography.',
      'Beyond ceramics, kintsugi invites a steadier adult ethic toward careers, friendships, and neighborhoods alike: durable beauty does not require untouched factory perfection, but patient, visible care after inevitable breaks.',
    ],
    [
      ['joinery', '/ˈdʒɔɪ.nər.i/', 'noun', 'Fine precision craft joining separate pieces securely and gracefully together.', 'Kintsugi translates warmly as "golden joinery" in ceramic repair.'],
      ['fracture', '/ˈfræk.tʃər/', 'noun', 'A crisp break line across fired stoneware or porcelain.', 'Instead of disguising fractures, kintsugi highlights repaired seams honestly.'],
      ['urushi', '/ʊˈruː.ʃi/', 'noun', 'Traditional cured natural Japanese lacquer sap prized for waterproof bonding.', 'Craftsmen bond broken stoneware edges with patient layers of natural urushi.'],
      ['counter-ethic', '/ˈkaʊn.tər ˌeθ.ɪk/', 'noun', 'A thoughtful alternative philosophy challenging hasty disposable modern habits.', 'Visible mending offers a humane counter-ethic to instant replacement culture.'],
    ],
    [
      ['What literal meaning does the fifteenth-century Japanese art term "kintsugi" carry?', ['"Golden joinery"', '"Hidden clay"', '"Silent glaze"', '"New pottery"'], 0, 'Paragraph 2 translates kintsugi as "golden joinery."'],
      ['How does kintsugi treat repaired cracks differently from conventional invisible gluing?', ['It paints bowls black', 'It highlights each repaired seam visibly in natural lacquer dusted with gold', 'It melts clay down', 'It sands bowls flat'], 1, 'Paragraph 2 explains illuminating each repaired seam with urushi sap dusted in gold.'],
      ['What natural bonding substance traditionally cements broken stoneware pieces in kintsugi?', ['Synthetic epoxy', 'Beeswax', 'Natural urushi tree sap', 'Pine resin only'], 2, 'Paragraph 2 names natural urushi tree sap.'],
      ['What broader life reflection does paragraph 3 draw from repaired ceramics?', ['Never wash fine bowls', 'Avoid handmade goods', 'Hide every mistake', 'Lasting beauty comes not from untouched perfection, but patient care after inevitable breaks'], 3, 'Paragraph 3 highlights patient, visible care after inevitable breaks.'],
    ],
  ],
  [
    'read-sol-a56', 'Why Urban Acoustic Quiet Parks Are Becoming Recognized Civic Sanctuaries', 'C1', 'Acoustic Urbanism', 4,
    [
      'Chronic urban traffic roar — hovering steadily around sixty-five to seventy-five decibels along arterial avenues — does far more than annoy casual strollers; public-health cohorts across Europe link persistent highway din directly to elevated blood pressure, restless sleep, and impaired classroom reading recall.',
      'Organizations such as Quiet Parks International now certify dedicated "Urban Quiet Parks" from London’s Hampstead Heath meadows to Stockholm’s forested Djurgården islands and Taipei’s Yangmingshan trails, where natural bird chorus and wind-rustled leaves dominate human mechanical hum.',
      'Planners achieve measurable tranquility even inside dense capitals by sculpting earthen sound-berms along park rims, planting multi-tiered evergreens, and designating hushed reading lawns free of amplified speakers.',
    ],
    [
      ['arterial', '/ɑːrˈtɪr.i.əl/', 'adj', 'Relating to major high-volume urban thoroughfares carrying dense nonstop traffic.', 'Homes bordering arterial avenues face chronic sixty-five-decibel noise stress.'],
      ['cohort', '/ˈkoʊ.hɔːrt/', 'noun', 'A large long-term group of residents followed carefully in public-health research.', 'European health cohorts connect chronic highway noise with elevated blood pressure.'],
      ['berm', '/bɜːrm/', 'noun', 'A gently sloped planted earth mound sculpted along park edges to deflect street roar.', 'Planted earthen berms deflect low traffic rumble swiftly away from park meadows.'],
      ['tranquility', '/træŋˈkwɪl.ə.ti/', 'noun', 'Deep calm natural quiet where birdsong and breeze stay clearly audible.', 'Acoustic park design protects pockets of genuine tranquility inside busy capitals.'],
    ],
    [
      ['Which three health and cognitive impacts have European public-health cohorts linked to persistent traffic roar?', ['Elevated blood pressure, restless sleep, and impaired classroom reading recall', 'Colder hands only', 'Better focus', 'Faster walking'], 0, 'Paragraph 1 lists elevated blood pressure, restless sleep, and impaired classroom reading recall.'],
      ['Which three real certified urban quiet sanctuaries are named in paragraph 2?', ['Times Square and Rome', 'London’s Hampstead Heath, Stockholm’s Djurgården, and Taipei’s Yangmingshan', 'Paris, Oslo, and Madrid', 'Tokyo and Cairo'], 1, 'Paragraph 2 cites Hampstead Heath, Djurgården, and Yangmingshan.'],
      ['What three landscape tools help planners carve acoustic serenity inside dense cities?', ['High concrete mirrors', 'Loud water cannons', 'Sculpted earthen sound-berms, multi-tiered evergreens, and speaker-free lawns', 'Glass roofs'], 2, 'Paragraph 3 lists earthen sound-berms, multi-tiered evergreens, and speaker-free lawns.'],
      ['At roughly what steady decibel range do noisy arterial city avenues often hover?', ['Ten to twenty decibels', 'Thirty decibels', 'One hundred twenty decibels', 'Sixty-five to seventy-five decibels'], 3, 'Paragraph 1 specifies hovering steadily around sixty-five to seventy-five decibels.'],
    ],
  ],
  [
    'read-sol-a57', 'How Linguistic Precision Prevents Costly Scope Creep in Complex Projects', 'C1', 'Project Governance', 4,
    [
      'Countless software builds, architectural renovations, and editorial launches blow past budgets not because engineers shirk work, but because kickoff briefs rest atop charmingly elastic verbs like "modernize," "streamline," or "optimize" that mean five contradictory things to five executives.',
      'Seasoned project architects insist on pairing every ambitious vision statement with an explicit "Non-Goals" section right on page one: stating plainly what this quarter’s release will intentionally NOT rebuild, migrate, or automate. Concrete boundary sentences surface hidden disagreements harmlessly in week one rather than during panicked midnight rehearsals.',
      'Clarity about what stays out of scope is never small-mindedness — it is the exact discipline that lets high-craft teams finish what truly matters with pride.',
    ],
    [
      ['scope creep', '/skoʊp kriːp/', 'phrase', 'Gradual unapproved expansion of extra features that quietly derails deadlines and budgets.', 'An explicit Non-Goals box stops destructive scope creep before coding begins.'],
      ['elastic', '/ɪˈlæs.tɪk/', 'adj', 'Vaguely stretchable so different readers project contradictory wishes onto the same word.', 'Elastic kickoff verbs like "modernize" hide expensive misunderstandings.'],
      ['shirk', '/ʃɜːrk/', 'verb', 'To avoid honest work or dodge responsibility lazily.', 'Most missed launches stem from vague briefs rather than teammates shirking effort.'],
      ['boundary', '/ˈbaʊn.dri/', 'noun', 'A crisp agreed line separating included deliverables from future wish-list ideas.', 'Clear written boundaries turn chaotic quarters into proud on-time deliveries.'],
    ],
    [
      ['What subtle verbal flaw inside kickoff documents commonly triggers expensive project delays?', ['Relying on elastic vague verbs like "modernize" or "optimize" that mean different things to each leader', 'Using short bullet lists', 'Adding exact dates', 'Listing contact names'], 0, 'Paragraph 1 blames elastic verbs like "modernize," "streamline," or "optimize."'],
      ['What crisp page-one section do seasoned project architects pair alongside every vision statement?', ['A full glossary', 'An explicit "Non-Goals" section stating what will intentionally not be built yet', 'Extra mockups', 'Budget history'], 1, 'Paragraph 2 highlights an explicit "Non-Goals" section right on page one.'],
      ['When does defining concrete boundary lines peacefully surface hidden executive disagreements?', ['During post-launch lawsuits', 'At final billing', 'Harmlessly right in week one before work drifts', 'Never'], 2, 'Paragraph 2 notes surfacing hidden disagreements harmlessly in week one.'],
      ['Why does paragraph 3 defend strict scope boundaries against charges of small-mindedness?', ['It saves ink', 'It shortens briefs', 'It reduces staff', 'Clear boundaries are the exact discipline enabling teams to finish vital work with high craft'], 3, 'Paragraph 3 states boundaries let high-craft teams finish what truly matters with pride.'],
    ],
  ],
  [
    'read-sol-a58', 'The Surprising Atmospheric Role of Floating Saharan Mineral Dust Plumes', 'C2', 'Earth Systems Science', 4,
    [
      'To Mediterranean window cleaners and allergy sufferers watching amber haze settle across balconies each spring, Saharan windstorms feel purely like a messy meteorological nuisance. Viewed from orbital satellites, however, those vast transoceanic dust ribbons form one of Earth’s grandest invisible nutrient bridges.',
      'Every single year, dry trade winds lift roughly one hundred eighty million tons of ancient diatom-rich mineral dust out of Chad’s dried Bodélé Depression, sweeping a substantial plume five thousand kilometers across the Atlantic straight onto South America’s Amazon Basin. Because relentless tropical downpours continuously leach vital phosphorus out of rainforest soils, arriving Saharan phosphorus literally replenishes the exact missing element sustaining canopy growth across the world’s largest jungle.',
      'Earth systems rarely respect neat political maps: a parched Central African lakebed quietly feeds emerald leaves half a hemisphere away.',
    ],
    [
      ['diatom', '/ˈdaɪ.ə.tɒm/', 'noun', 'A microscopic ancient algae shell packed densely with phosphorus inside dried lakebeds.', 'Ancient fossil diatoms in Chad’s Bodélé Depression supply rare airborne phosphorus.'],
      ['leach', '/liːtʃ/', 'verb', 'To wash vital soluble soil nutrients steadily downward and away through heavy rain.', 'Tropical downpours continuously leach scarce phosphorus from Amazon soils.'],
      ['replenish', '/rɪˈplen.ɪʃ/', 'verb', 'To refill and restore a depleted natural nutrient store smoothly.', 'Transatlantic dust plumes replenish essential rainforest phosphorus every year.'],
      ['transoceanic', '/ˌtrænz.oʊ.ʃiˈæn.ɪk/', 'adj', 'Traveling gracefully thousands of kilometers straight across an entire ocean.', 'Orbital sensors track transoceanic mineral dust ribbons in real time.'],
    ],
    [
      ['Roughly how much Saharan mineral dust do trade winds lift skyward every single year?', ['Roughly one hundred eighty million tons', 'Two thousand tons', 'Five million tons', 'One billion tons'], 0, 'Paragraph 2 cites roughly one hundred eighty million tons annually.'],
      ['Which ancient dried African lakebed supplies much of that nutrient-rich airborne dust?', ['Lake Victoria', 'Chad’s dried Bodélé Depression', 'The Nile Delta', 'Atlas valleys'], 1, 'Paragraph 2 pinpoints Chad’s dried Bodélé Depression.'],
      ['Which crucial missing mineral does Saharan dust deliver to rain-leached Amazon Basin soils?', ['Iron salt', 'Nitrogen gas', 'Phosphorus from fossilized ancient diatoms', 'Pure calcium'], 2, 'Paragraph 2 explains arriving phosphorus replenishes what tropical rains leach away.'],
      ['What broad ecological takeaway closes paragraph 3?', ['Deserts grow faster', 'Storms harm jungles', 'Oceans block wind', 'Interconnected Earth systems link distant ecosystems half a hemisphere apart'], 3, 'Paragraph 3 notes a parched African lakebed quietly feeds emerald leaves half a hemisphere away.'],
    ],
  ],
  [
    'read-sol-a59', 'Why Thoughtful Public Libraries Refuse to Measure Worth Purely by Circulation Totals', 'C1', 'Civic Institutions', 4,
    [
      'Municipal auditors pressed for quick spreadsheet justification often evaluate neighborhood library branches strictly by annual book-checkout tallies — a metric as narrow as judging a town park solely by how many acorns visitors pocket.',
      'Sociologist Eric Klinenberg calls libraries "palaces for the people": rare non-commercial indoor sanctuaries where a retired widow chats warmly with a chess partner, a newly arrived nurse studies nursing exams beside free high-speed Wi-Fi, and families shelter safely during scorching forty-degree summer heatwaves without buying a single latte.',
      'Measuring social infrastructure solely through barcode scans renders its quietest lifesaving work invisible — proving why vibrant cities protect public halls on civic grounds rather than narrow retail ledgers.',
    ],
    [
      ['tally', '/ˈtæl.i/', 'noun', 'A raw numerical count of items checked out without capturing deeper human value.', 'Checkout tallies miss half the civic value a bustling library creates daily.'],
      ['non-commercial', '/ˌnɒn.kəˈmɜːr.ʃəl/', 'adj', 'Welcoming everyone freely indoors with zero obligation to buy coffee or tickets.', 'Libraries remain precious non-commercial living rooms in costly downtowns.'],
      ['social infrastructure', '/ˈsoʊ.ʃəl ˈɪn.frə.strʌk.tʃər/', 'phrase', 'Physical public places — libraries, parks, pools — that cultivate everyday community ties.', 'Investing in social infrastructure lowers urban loneliness measurably.'],
      ['ledger', '/ˈledʒ.ər/', 'noun', 'A strict financial accounting sheet focused solely on narrow cost-per-item ratios.', 'Community belonging cannot be weighed fairly inside a narrow retail ledger.'],
    ],
    [
      ['What vivid analogy critiques judging public libraries strictly by annual book-checkout tallies?', ['Judging a town park solely by how many acorns visitors pocket', 'Measuring schools by chalk', 'Counting café chairs', 'Weighing paper mail'], 0, 'Paragraph 1 compares it to judging a park solely by acorns pocketed.'],
      ['Which sociologist coined the phrase "palaces for the people" for public libraries?', ['Roger Ulrich', 'Eric Klinenberg', 'Stewart Brand', 'Gary Klein'], 1, 'Paragraph 2 credits sociologist Eric Klinenberg.'],
      ['Which crucial lifesaving climate service do air-conditioned libraries provide in scorching summers?', ['Growing gardens', 'Distributing umbrellas', 'Offering safe free cooling shelter during forty-degree heatwaves', 'Predicting rain'], 2, 'Paragraph 2 notes families shelter safely during forty-degree heatwaves without buying anything.'],
      ['What rare urban quality distinguishes libraries from downtown cafés and shopping malls?', ['Later closing times', 'Louder music', 'Bigger windows', 'Being truly non-commercial sanctuaries open to all with zero purchase required'], 3, 'Paragraph 2 highlights rare non-commercial sanctuaries requiring zero purchases.'],
    ],
  ],
  [
    'read-sol-a60', 'How Modular Floating Offshore Wind Turbines Unlock Deep Coastal Waters', 'C2', 'Energy Engineering', 4,
    [
      'Conventional bottom-fixed offshore wind turbines bolted firmly into shallow North Sea sandbanks transformed European renewable supply, yet nearly eighty percent of Earth’s strongest, steadiest ocean wind blows over continental shelves far too deep — sixty to eight hundred meters down — for rigid seabed monopiles.',
      'Naval architects borrowed deepwater oil-platform stability physics to launch floating wind arrays: colossal turbines mounted atop semi-submersible steel or concrete spar buoys moored calmly to the abyssal floor by tensioned catenary chains. Assembled safely inside calm sheltered port drydocks and towed gently out to sea by standard tugboats, floating platforms sidestep scarce ultra-heavy jack-up installation vessels.',
      'Positioned fifteen miles beyond sight of coastal cliffs off Scotland, Portugal, and Japan, deepwater winds blow steadily even on calm inland evenings, smoothing national grids remarkably reliably.',
    ],
    [
      ['monopile', '/ˈmɒn.oʊ.paɪl/', 'noun', 'A massive rigid steel tube hammered deep into shallow coastal seabeds to hold fixed turbines.', 'Fixed seabed monopiles grow impractical once water exceeds sixty meters deep.'],
      ['moored', '/mʊrd/', 'adj', 'Anchored securely to the deep ocean floor with flexible tensioned chains or synthetic lines.', 'Floating turbines stay calmly moored in water hundreds of meters deep.'],
      ['drydock', '/ˈdraɪ.dɒk/', 'noun', 'A sheltered coastal shipyard basin where massive floating structures assemble safely.', 'Assembling turbines inside port drydocks slashes risky offshore crane hours.'],
      ['sidestep', '/ˈsaɪd.step/', 'verb', 'To bypass an expensive bottleneck cleanly through clever redesign.', 'Towing complete port-built turbines sidesteps scarce specialized crane ships.'],
    ],
    [
      ['Roughly what share of Earth’s strongest ocean wind blows over waters too deep for fixed seabed monopiles?', ['Nearly eighty percent', 'Ten percent', 'One quarter', 'Five percent'], 0, 'Paragraph 1 states nearly eighty percent of Earth’s strongest ocean wind sits over deep water.'],
      ['Where can floating turbines be assembled safely before standard tugboats tow them offshore?', ['Out in winter gales', 'Inside calm sheltered port drydocks', 'On mountain roads', 'Aboard cargo jets'], 1, 'Paragraph 2 explains assembly occurs inside calm sheltered port drydocks.'],
      ['Which three maritime nations are cited for pioneering deepwater floating wind farms?', ['Brazil, Chile, and Peru', 'Italy, Greece, and Egypt', 'Scotland, Portugal, and Japan', 'Poland and Austria'], 2, 'Paragraph 3 cites Scotland, Portugal, and Japan.'],
      ['What valuable national grid benefit comes from placing turbines fifteen miles offshore?', ['Zero cables needed', 'Lower tower heights', 'Shorter blades', 'Steadier deepwater winds keep power flowing even on calm inland evenings'], 3, 'Paragraph 3 notes steady deepwater winds smooth national grids even on calm inland evenings.'],
    ],
  ],
  [
    'read-sol-a61', 'Why Learning to Read Financial Footnotes Protects Everyday Investors and Citizens', 'C1', 'Financial Literacy', 4,
    [
      'Annual corporate reports open with glossy photographs, triumphant bold headlines, and tidy one-page earnings summaries designed to radiate effortless momentum. Yet forensic accountants routinely flip straight to page eighty-four — the quiet, small-print footnotes.',
      'Inside those dense plain-text paragraphs live the real load-bearing truths: whether "record revenue" relied on one-off asset sales rather than loyal recurring customers, when long-term debt matures into steep refinancing cliffs, or whether key environmental cleanup obligations sit quietly off the main balance sheet.',
      'Ordinary savers and municipal voters need not earn accounting doctorates; simply cultivating the habit of scanning headline claims against three quiet risk footnotes guards against glossy illusions every cycle.',
    ],
    [
      ['forensic', '/fəˈren.zɪk/', 'adj', 'Investigative and analytical, examining financial disclosures closely for hidden vulnerabilities.', 'Forensic accountants read dry back-page footnotes before glamorous summaries.'],
      ['load-bearing', '/ˈloʊdˌber.ɪŋ/', 'adj', 'Structurally essential — carrying the true underlying weight beneath surface polish.', 'Quiet accounting footnotes often hold the load-bearing reality of a firm.'],
      ['refinancing cliff', '/ˌriː.faɪˈnæn.sɪŋ klɪf/', 'phrase', 'A sudden cluster of maturing loans falling due all at once at higher interest rates.', 'Checking maturity schedules reveals whether a firm faces a steep refinancing cliff.'],
      ['recurring', '/rɪˈkɜːr.ɪŋ/', 'adj', 'Repeat steady revenue earned reliably from loyal satisfied customers.', 'Healthy recurring sales outshine temporary one-off property windfalls.'],
    ],
    [
      ['Where do experienced forensic accountants turn first inside a glossy annual corporate report?', ['Straight to the small-print footnotes near the back', 'Cover photography', 'The CEO letter', 'Color pie charts'], 0, 'Paragraph 1 notes forensic accountants flip straight to the small-print footnotes.'],
      ['What misleading revenue boost can hide quietly inside a "record sales" headline?', ['Loyal repeat buyers', 'One-off asset sales rather than durable recurring customer revenue', 'Lower office rent', 'Seasonal weather'], 1, 'Paragraph 2 warns of one-off asset sales masquerading as recurring revenue.'],
      ['What financial hazard describes large loans falling due all at once under higher rates?', ['Cash padding', 'Equity drift', 'A steep refinancing cliff', 'Tax rollover'], 2, 'Paragraph 2 mentions maturing debt hitting steep refinancing cliffs.'],
      ['What practical habit protects everyday savers and voters without needing an accounting doctorate?', ['Ignoring all budgets', 'Buying only gold', 'Reading headlines twice', 'Checking bold headline claims calmly against three quiet risk footnotes'], 3, 'Paragraph 3 advises scanning headline claims against three quiet risk footnotes.'],
    ],
  ],
  [
    'read-sol-a62', 'How Sound-Mapped Quiet Shipping Corridors Are Returning Calves to Arctic Bays', 'C2', 'Polar Conservation', 4,
    [
      'As retreating summer sea ice opens high-latitude Arctic shipping shortcuts once locked solid year-round, narwhals, belugas, and bowhead whales — mammals evolved across millions of years inside one of Earth’s quietest acoustic realms — suddenly confront roaring commercial propeller cavitation.',
      'Working alongside Indigenous Inuit coastal rangers who have read ice leads and calving fjords for centuries, marine acousticians now pair real-time satellite ice tracking with slow-down corridors. Dropping container-vessel cruising speed from eighteen to eleven knots trims underwater noise intensity by over half while simultaneously cutting bunker fuel burn by a third.',
      'Gentle maritime speed discipline proves ecological protection and commercial fuel efficiency can sail smoothly on the very same bearing.',
    ],
    [
      ['cavitation', '/ˌkæv.ɪˈteɪ.ʃən/', 'noun', 'Noisy collapsing water-vapor bubbles whipped violently off high-speed spinning ship propellers.', 'Slowing hull speed dramatically quiets roaring propeller cavitation underwater.'],
      ['ice lead', '/aɪs liːd/', 'phrase', 'A narrow natural open-water migration channel winding through drifting Arctic sea ice.', 'Inuit rangers map seasonal ice leads guiding migrating beluga pods safely.'],
      ['bunker fuel', '/ˈbʌŋ.kər fjuː.əl/', 'phrase', 'Heavy marine engine fuel powering large ocean-going cargo vessels.', 'Moderate vessel cruising cuts both whale noise and heavy bunker fuel use.'],
      ['bearing', '/ˈber.ɪŋ/', 'noun', 'A shared compass course or harmonious strategic direction.', 'Slow-down zones align whale conservation and shipping savings on one bearing.'],
    ],
    [
      ['Why is rising commercial shipping noise uniquely jarring for narwhals and belugas?', ['They evolved over millions of years inside one of Earth’s quietest acoustic habitats', 'They cannot swim fast', 'Ice blocks air', 'Water is shallow'], 0, 'Paragraph 1 notes evolution inside one of Earth’s quietest acoustic realms.'],
      ['How dramatically does slowing cargo ships from eighteen to eleven knots cut underwater noise?', ['By five percent', 'By over half, while also cutting fuel burn by a third', 'Zero difference', 'Only at night'], 1, 'Paragraph 2 cites cutting underwater noise intensity by over half and fuel burn by a third.'],
      ['Who partners closely with marine acousticians using centuries of firsthand fjord and ice-lead wisdom?', ['Airline pilots', 'Deep-sea miners', 'Indigenous Inuit coastal rangers', 'Tour agencies'], 2, 'Paragraph 2 credits Indigenous Inuit coastal rangers.'],
      ['What noisy underwater physical effect shrinks dramatically when spinning ship propellers slow down?', ['Tidal waves', 'Glacier melt', 'Salt drag', 'Violent propeller cavitation bubbles'], 3, 'Paragraph 1 identifies roaring commercial propeller cavitation.'],
    ],
  ],
  [
    'read-sol-a63', 'Why Restoring Classical Rhetoric’s "Steelman" Habit Elevates Public Discourse', 'C2', 'Critical Thinking', 4,
    [
      'Modern online arguments specialize in "strawmanning": cherry-picking the sloppiest, most extreme caricature of a rival viewpoint, knocking it over triumphantly in two sarcastic sentences, and collecting effortless applause from followers who already agreed.',
      'Philosophers and top debate coaches champion the exact mirror discipline — "steelmanning." Before refuting an opposing policy or workplace proposal, state the strongest, clearest, most charitable version of your opponent’s actual argument so accurately that they nod and say, "Yes, you captured my concern even sharper than I phrased it."',
      'Engaging a rival’s finest evidence rather than their weakest slip sharpens your own reasoning dramatically and turns bitter polarization into genuine intellectual discovery.',
    ],
    [
      ['strawman', '/ˈstrɔː.mæn/', 'verb', 'To distort an opponent’s argument into a weak cartoonish target easy to mock.', 'Strawmanning earns quick applause online while teaching nobody anything new.'],
      ['steelman', '/ˈstiːl.mæn/', 'verb', 'To articulate the strongest, fairest version of an opposing view before answering it.', 'Steelmanning builds rare trust across divided policy committees.'],
      ['charitable', '/ˈtʃær.ɪ.tə.bəl/', 'adj', 'Interpreting another person’s reasoning fairly in its strongest sincere light.', 'A charitable reading catches real practical concerns hidden under rough wording.'],
      ['polarization', '/ˌpoʊ.lə.rəˈzeɪ.ʃən/', 'noun', 'A deepening social split where opposing camps stop listening sincerely altogether.', 'Steelmanning counters bitter polarization with disciplined mutual fairness.'],
    ],
    [
      ['What lazy online debate habit does "strawmanning" describe?', ['Distorting a rival view into a weak extreme caricature to mock effortlessly', 'Citing peer journals', 'Asking patient questions', 'Writing long books'], 0, 'Paragraph 1 defines cherry-picking the sloppiest caricature to knock over sarcastically.'],
      ['How do you know you have genuinely succeeded at "steelmanning" a colleague’s view?', ['Everyone laughs', 'Your opponent nods agreeing you stated their concern even sharper than they did', 'They fall silent', 'You change topics'], 1, 'Paragraph 2 quotes the opponent nodding that you captured their concern even sharper.'],
      ['When should you present the steelman version of an opposing proposal?', ['Only after winning', 'Never aloud', 'Carefully BEFORE offering your own counter-argument or critique', 'In private emails only'], 2, 'Paragraph 2 specifies doing so before refuting an opposing proposal.'],
      ['What personal intellectual benefit comes from wrestling with an opponent’s strongest facts?', ['Faster typing', 'More followers', 'Shorter papers', 'Sharpening your own reasoning far more deeply than mocking weak slips'], 3, 'Paragraph 3 notes engaging finest evidence sharpens your own reasoning dramatically.'],
    ],
  ],
  [
    'read-sol-a64', 'How Heritage Railway Trails Connect Rural Towns Through Slow Cycle Tourism', 'C1', 'Regional Revitalization', 4,
    [
      'When mid-century freight shifted onto highways, thousands of kilometers of scenic stone-arched branch railway corridors — linking hilltop mills, timber valleys, and riverside villages — were abandoned to thorny brambles.',
      'Across Spain’s Vías Verdes, Austria’s Danube radwege, and Canada’s Great Trail, regional councils lifted rusted iron rails and laid smooth crushed-limestone greenways right atop historic railbeds. Because steam locomotives could never climb steep hills, former railway grades stay blissfully gentle — rarely exceeding three percent — welcoming seventy-year-old cyclists, young families, and hand-cyclists alike effortlessly.',
      'Boarded-up stone station houses reborn as trailside bakeries, bike-repair cafés, and small guesthouses now pour calm, sustainable visitor spending straight back into quiet rural main streets.',
    ],
    [
      ['grade', '/ɡreɪd/', 'noun', 'The gentle measured steepness slope of a railway bed or cycling trail.', 'Historic steam railbeds preserve effortless three-percent cycling grades.'],
      ['bramble', '/ˈbræm.bəl/', 'noun', 'Wild tangled thorny bushes that quickly overgrow abandoned rural tracks.', 'Volunteers cleared thirty kilometers of wild brambles to unveil old stone viaducts.'],
      ['greenway', '/ˈɡriːn.weɪ/', 'noun', 'A car-free scenic walking and cycling path winding cleanly through countryside.', 'Crushed-limestone greenways link small villages safely without highway traffic.'],
      ['revitalization', '/ˌriː.vaɪ.tə.laɪˈzeɪ.ʃən/', 'noun', 'Gentle economic and social renewal restoring vitality to quiet rural towns.', 'Cycle tourism sparks steady year-round rural revitalization cleanly.'],
    ],
    [
      ['Why do converted historic railway paths feel remarkably easy and accessible for all ages?', ['Steam trains needed gentle slopes rarely exceeding three percent grade', 'They run downhill only', 'Wind pushes riders', 'Paths are paved indoors'], 0, 'Paragraph 2 explains steam locomotives kept railway grades rarely exceeding three percent.'],
      ['Which three celebrated rail-trail regions are cited in paragraph 2?', ['Italy, Greece, and Egypt', 'Spain’s Vías Verdes, Austria’s Danube trails, and Canada’s Great Trail', 'Japan and Korea', 'Brazil and Chile'], 1, 'Paragraph 2 names Spain’s Vías Verdes, Austria’s Danube radwege, and Canada’s Great Trail.'],
      ['What natural trail surface do councils often lay smoothly atop lifted iron tracks?', ['Wet clay', 'Loose beach sand', 'Smooth compacted crushed limestone', 'Heavy iron plates'], 2, 'Paragraph 2 specifies smooth crushed-limestone greenways.'],
      ['How have abandoned stone rural train stations been lovingly revived along these routes?', ['Turned into garages', 'Demolished completely', 'Sealed permanently', 'Reborn as trailside bakeries, bike-repair cafés, and cozy guesthouses'], 3, 'Paragraph 3 notes reborn as trailside bakeries, bike-repair cafés, and small guesthouses.'],
    ],
  ],
  [
    'read-sol-a65', 'Why "Second-Order Thinking" Separates Durable Policy From Quick Fixes', 'C2', 'Systems Thinking', 4,
    [
      'First-order policy thinking celebrates the immediate visible headline effect — "Traffic clogs Avenue A, so widen Avenue A by two lanes" — while overlooking how human behavior quietly adapts twelve months later.',
      'Urban economists call the classic surprise "induced demand": wider lanes momentarily shave five minutes off commutes, prompting thousands of suburban drivers and freight vans to abandon trains or shift schedules onto the newly widened boulevard until bumper-to-bumper gridlock returns right back to baseline — only now with thirty percent more emissions and narrower sidewalks.',
      'Second-order thinkers ask patiently before pouring concrete: "And then what happens in year three?" That simple follow-up question steers limited civic budgets toward dedicated bus lanes, safe bike networks, and mixed-use housing near transit stops that truly stay fluid over decades.',
    ],
    [
      ['induced demand', '/ɪnˈdjuːst dɪˈmænd/', 'phrase', 'The documented urban phenomenon where widening roads attracts new drivers until congestion returns.', 'Decades of highway counts confirm induced demand fills new lanes rapidly.'],
      ['baseline', '/ˈbeɪs.laɪn/', 'noun', 'The original congested starting level before an expensive intervention began.', 'Widened urban arteries frequently drift straight back to baseline gridlock.'],
      ['mixed-use', '/ˌmɪkstˈjuːs/', 'adj', 'Neighborhood zoning placing apartments, grocers, and offices comfortably within walking reach.', 'Mixed-use transit villages shorten everyday errands dramatically.'],
      ['fluid', '/ˈfluː.ɪd/', 'adj', 'Flowing smoothly and reliably without recurring severe bottlenecks.', 'Dedicated bus corridors stay remarkably fluid across growing decades.'],
    ],
    [
      ['What well-documented urban planning paradox explains why widening congested boulevards rarely solves gridlock long-term?', ['Induced demand — smoother lanes attract extra drivers until congestion returns to baseline', 'Cars grow wider', 'Bridges shrink', 'Lights turn slower'], 0, 'Paragraph 2 introduces "induced demand."'],
      ['What single simple follow-up question defines disciplined "second-order thinking"?', ['"How cheap is paint?"', '"And then what happens in year three?"', '"Who voted yesterday?"', '"Can we build faster?"'], 1, 'Paragraph 3 quotes "And then what happens in year three?"'],
      ['What unintended urban side effects often follow widening city avenues by two lanes?', ['Cleaner air', 'Wider sidewalks', 'Higher tailpipe emissions alongside narrower pedestrian sidewalks', 'Faster buses'], 2, 'Paragraph 2 notes thirty percent more emissions and narrower sidewalks.'],
      ['Which three durable mobility solutions outperform endless lane widening over decades?', ['Taller parking ramps', 'Faster speed limits', 'Fewer crosswalks', 'Dedicated bus lanes, safe cycling networks, and mixed-use housing near transit'], 3, 'Paragraph 3 lists dedicated bus lanes, safe bike networks, and mixed-use housing near transit stops.'],
    ],
  ],
  [
    'read-sol-a66', 'How Historical Ship Logbooks Are Helping Modern Meteorologists Reconstruct Past Storms', 'C1', 'Historical Climatology', 4,
    [
      'Long before weather balloons or geostationary satellites scanned Earth’s swirling cyclones, wooden merchant vessels and naval frigates crossing the Atlantic, Indian, and Pacific oceans maintained meticulous four-hourly leather-bound logbooks recording barometric pressure, wind direction, sea temperature, and cloud cover.',
      'Projects such as "Old Weather" have mobilized tens of thousands of citizen-science transcribers worldwide to decipher nineteenth-century cursive entries from museum archives in London, Lisbon, and Yokohama. Digitized neatly into supercomputer climate reanalyses, those inked sailor measurements push detailed global weather maps cleanly back over a full extra century.',
      'Every neat captain’s entry written by swaying oil lantern light in 1864 now helps twenty-first-century storm modelers test how rare extreme typhoons shift under warming seas.',
    ],
    [
      ['meticulous', '/məˈtɪk.jə.ləs/', 'adj', 'Recorded with extraordinary consistent precision and personal discipline.', 'Nineteenth-century naval officers kept meticulous four-hourly weather logs.'],
      ['barometric', '/ˌbær.əˈmet.rɪk/', 'adj', 'Measuring subtle atmospheric air pressure shifts that warn of approaching cyclones.', 'Early barometric readings anchor modern storm reconstructions accurately.'],
      ['transcriber', '/trænˈskraɪ.bər/', 'noun', 'A volunteer reading faded historic handwriting carefully into clean digital tables.', 'Thousands of volunteer transcribers unlock centuries of faded cursive logs.'],
      ['reanalysis', '/ˌriː.əˈnæl.ə.sɪs/', 'noun', 'A comprehensive computer reconstruction blending historic observations with physical weather models.', 'Global climate reanalyses rely deeply on digitized maritime logbooks.'],
    ],
    [
      ['How frequently did historic merchant and naval ships typically log wind and pressure readings?', ['Every four hours', 'Once per voyage', 'Once weekly', 'Only during storms'], 0, 'Paragraph 1 specifies meticulous four-hourly logbooks.'],
      ['Which global citizen-science project recruits volunteers to transcribe faded nineteenth-century ship cursive?', ['Ocean Watch', '"Old Weather"', 'Sky Atlas', 'Sea Charts'], 1, 'Paragraph 2 names the "Old Weather" project.'],
      ['Which three archival cities are named as housing historic maritime logbooks?', ['Rome, Vienna, and Bern', 'Cairo, Lima, and Oslo', 'London, Lisbon, and Yokohama', 'Paris and Madrid'], 2, 'Paragraph 2 lists London, Lisbon, and Yokohama.'],
      ['How do these digitized 1860s sea observations directly help modern forecasters?', ['By naming ships', 'By painting maps', 'By lowering insurance', 'By extending reliable weather records back a century to test extreme storm models'], 3, 'Paragraphs 2 and 3 note extending maps back a full century to test rare typhoon models.'],
    ],
  ],
  [
    'read-sol-a67', 'Why High-Trust Mentors Give Crisp Feedback Directly Without Softening Away Truth', 'C1', 'Coaching & Candor', 4,
    [
      'Well-meaning managers often sandwich a critical design flaw neatly between two overly sweet compliments — hoping to spare a junior teammate’s feelings — only for the teammate to walk out genuinely convinced their draft was practically ready to print.',
      'Communication scholar Kim Scott refers to this mismatch as "ruinous empathy": protecting brief comfort in the room at the painful expense of someone’s real growth later. Genuine candor pairs unmistakable personal warmth with crystal-clear honesty: "I genuinely admire how thoroughly you interviewed nurses, yet the opening summary hides your top finding on page six — let’s pull that right to the top together."',
      'Direct, kind clarity respects a colleague’s intelligence deeply, accelerating skill growth far faster than sugary vagueness or harsh cold critique.',
    ],
    [
      ['candor', '/ˈkæn.dər/', 'noun', 'Warm, direct, respectful honesty spoken openly to help someone succeed.', 'Kind candor pairs deep personal care with unmistakable practical clarity.'],
      ['ruinous', '/ˈruː.ɪ.nəs/', 'adj', 'Quietly harmful over time despite sounding gentle and polite in the moment.', 'Ruinous empathy withholds helpful honest critique until deadlines hurt.'],
      ['sugary', '/ˈʃʊɡ.ər.i/', 'adj', 'Artificially sweet and overly padded so real advice gets buried.', 'Clear mentors replace sugary vagueness with concrete, supportive guidance.'],
      ['accelerate', '/əkˈsel.ə.reɪt/', 'verb', 'To speed up professional confidence and craftsmanship smoothly.', 'Direct, respectful feedback accelerates junior growth dramatically.'],
    ],
    [
      ['What unintended confusion often results from burying serious feedback inside overly sweet compliments?', ['The colleague leaves thinking their draft is already nearly ready to publish', 'They quit immediately', 'They lose their notes', 'Meetings run shorter'], 0, 'Paragraph 1 notes teammates walk out convinced their draft was practically ready to print.'],
      ['What striking term does communication writer Kim Scott use for politeness that harms real growth?', ['Soft coaching', '"Ruinous empathy"', 'Blind praise', 'Polite drift'], 1, 'Paragraph 2 introduces "ruinous empathy."'],
      ['What two qualities combine cleanly inside genuine high-trust candor?', ['Volume and speed', 'Strict fines and silence', 'Unmistakable personal warmth paired with crystal-clear specific honesty', 'Long emails only'], 2, 'Paragraph 2 pairs unmistakable personal warmth with crystal-clear honesty.'],
      ['How does kind, direct feedback respect a developing teammate?', ['By fixing slides secretly', 'By avoiding tough talks', 'By writing grades', 'By honoring their intelligence and offering concrete collaboration to improve'], 3, 'Paragraphs 2 and 3 show pulling findings up together and respecting their intelligence deeply.'],
    ],
  ],
  [
    'read-sol-a68', 'How Living Root Bridges in Meghalaya Grow Stronger With Every Monsoon Century', 'C2', 'Living Architecture', 4,
    [
      'Across the steep emerald gorges of northeastern India’s Meghalaya hills — among the rainiest places on Earth, receiving over eleven meters of annual monsoon water — ordinary timber bridges rot within five summers and iron cables rust swiftly in relentless mist.',
      'Over centuries, Khasi and Jaintia indigenous engineers crafted an astonishing living solution: patiently guiding pliable aerial roots of Ficus elastica rubber figs through hollowed betel-nut palm trunks straight across roaring canyon torrents until they anchor firmly into the opposite bank. Over fifteen to thirty years, woven roots thicken, graft naturally together, and mature into living suspension spans capable of carrying fifty villagers safely at once.',
      'Unlike dead steel or concrete that begins decaying the very afternoon builders finish pouring, living root bridges actually heal minor bark scrapes and grow structurally stronger for five hundred years.',
    ],
    [
      ['pliable', '/ˈplaɪ.ə.bəl/', 'adj', 'Soft, supple, and easily guided gently along curved guides without snapping.', 'Elders weave pliable aerial fig roots carefully across hollowed palm guides.'],
      ['graft', '/ɡræft/', 'verb', 'To fuse naturally together into a single living unified wooden network.', 'Intertwined Ficus roots graft seamlessly over decades into solid spans.'],
      ['torrent', '/ˈtɒr.ənt/', 'noun', 'A roaring, foaming mountain river swollen violently by heavy monsoon rains.', 'Living spans carry villagers high above foaming canyon torrents safely.'],
      ['aerial root', '/ˈer.i.əl ruːt/', 'phrase', 'A hanging fibrous root growing down through humid air from high fig tree branches.', 'Guided aerial roots form self-healing suspension cables across misty valleys.'],
    ],
    [
      ['Why do conventional wooden and iron footbridges fail so rapidly across Meghalaya’s mountain gorges?', ['Extreme annual monsoon rain exceeding eleven meters rots timber and rusts iron fast', 'Earthquakes snap iron', 'Trees block trails', 'Snow crushes wood'], 0, 'Paragraph 1 cites eleven meters of monsoon water rotting timber and rusting iron swiftly.'],
      ['Which tree species’ aerial roots do Khasi and Jaintia communities weave across canyons?', ['Bamboo shoots', 'Ficus elastica rubber figs', 'White oak', 'Cedar pines'], 1, 'Paragraph 2 specifies aerial roots of Ficus elastica rubber figs.'],
      ['What simple biodegradable natural channel guides young roots straight across the river initially?', ['Iron pipes', 'Stone slabs', 'Hollowed betel-nut palm trunks', 'Cotton ropes'], 2, 'Paragraph 2 notes hollowed betel-nut palm trunks guide young roots across.'],
      ['What astonishing structural property sets living root bridges apart from steel or concrete spans?', ['They build in two days', 'They glow at night', 'They fold neatly', 'They heal themselves and grow structurally stronger over centuries rather than decaying'], 3, 'Paragraph 3 notes living root bridges heal scrapes and grow stronger for 500 years.'],
    ],
  ],
  [
    'read-sol-a69', 'Why Thoughtful Translation of Public Signage Strengthens Multilingual Cities', 'C1', 'Civic Inclusion', 4,
    [
      'In bustling international gateways like Toronto, Istanbul, Singapore, and Brussels, hurried machine-translated clinic notices and transit warnings occasionally turn helpful civic guidance into puzzling, unintended comedy — or dangerous hesitation during emergencies.',
      'Leading municipal language-access offices treat public signage as precision user design rather than a cheap last-minute checkbox. Native community reviewers test bilingual subway exits, storm-shelter icons, and hospital check-in boards live with elderly newcomers before printing permanent aluminum plates, catching subtle phrasing traps and honoring clear universal pictograms alongside crisp natural wording.',
      'Clear, dignified public signage sends an unmistakable daily welcome: everyone who lives, works, or travels through this city deserves effortless safety and respect.',
    ],
    [
      ['pictogram', '/ˈpɪk.tə.ɡræm/', 'noun', 'A clear universal silhouette icon communicating meaning swiftly across all languages.', 'Crisp universal pictograms complement multilingual hospital directional signs.'],
      ['checkbox', '/ˈtʃek.bɒks/', 'noun', 'A hurried superficial task ticked off carelessly without genuine quality verification.', 'Accessibility fails whenever translation is treated as a hasty bureaucratic checkbox.'],
      ['gateway', '/ˈɡeɪt.weɪ/', 'noun', 'A cosmopolitan global city welcoming diverse residents, students, and travelers daily.', 'Cosmopolitan gateways thrive when civic signage reads naturally in key local tongues.'],
      ['dignified', '/ˈdɪɡ.nɪ.faɪd/', 'adj', 'Natural, accurate, and respectfully crafted rather than garbled or careless.', 'Dignified multilingual wording fosters instant belonging for new residents.'],
    ],
    [
      ['What serious risk accompanies relying blindly on unedited machine translations for public emergency signs?', ['Dangerous hesitation or confusion during real clinic visits or transit evacuations', 'Higher ink prices', 'Shorter boards', 'Slower trains'], 0, 'Paragraph 1 warns of puzzling comedy or dangerous hesitation during emergencies.'],
      ['How do leading municipal language offices catch subtle wording slips before metal signs get printed?', ['Running spellcheck once', 'Testing draft notices live with native community reviewers and elderly newcomers', 'Using smaller text', 'Removing icons'], 1, 'Paragraph 2 explains native community reviewers test boards live with elderly newcomers first.'],
      ['What universal visual aid pairs effectively alongside crisp translated text?', ['Long footnotes', 'Tiny QR codes only', 'Clear universal pictograms', 'Decorative borders'], 2, 'Paragraph 2 highlights clear universal pictograms alongside natural wording.'],
      ['Which four cosmopolitan cities are mentioned in paragraph 1?', ['Oslo, Bern, Lima, and Perth', 'Athens, Rome, Prague, and Warsaw', 'Dublin and Lisbon', 'Toronto, Istanbul, Singapore, and Brussels'], 3, 'Paragraph 1 names Toronto, Istanbul, Singapore, and Brussels.'],
    ],
  ],
  [
    'read-sol-a70', 'The Quiet Cognitive Power of Explaining Hard Ideas With Concrete Analogies', 'C1', 'Pedagogy & Clarity', 4,
    [
      'Ask a brilliant specialist how electrical voltage differs from amperage, or how immune memory cells guard against familiar viruses, and an unpracticed speaker frequently unleashes a dense storm of abstract nouns that leaves curious adults nodding politely while grasping nothing.',
      'Master communicators build cognitive bridges out of concrete lived analogies: picturing voltage as water pressure inside a garden hose and amperage as flow width, or likening memory B-cells to seasoned harbor pilots recognizing an incoming vessel instantly from its silhouette. Cognitive science confirms our brains latch onto unfamiliar abstractions dramatically faster when anchored straight onto everyday physical intuitions.',
      'Great explainers also transparently note where every analogy eventually bends — turning crisp everyday metaphors into sturdy stepping-stones toward deeper mastery.',
    ],
    [
      ['unleash', '/ʌnˈliːʃ/', 'verb', 'To pour out an overwhelming rush of dense jargon all at once.', 'Unleashing abstract nouns too early shuts down curious adult listeners.'],
      ['latch onto', '/lætʃ ˈɒn.tuː/', 'phrase', 'To grasp and hold an unfamiliar concept firmly in memory.', 'Human brains latch onto abstract rules swiftly when anchored in tactile analogies.'],
      ['intuition', '/ˌɪn.tjuːˈɪʃ.ən/', 'noun', 'Everyday instinctive physical feel gained naturally from real life.', 'Water-hose pressure taps directly into everyday physical intuition.'],
      ['stepping-stone', '/ˈstep.ɪŋ.stoʊn/', 'noun', 'A helpful temporary bridge carrying learners smoothly toward rigorous advanced depth.', 'Honest analogies act as stepping-stones while noting where simplifications end.'],
    ],
    [
      ['What familiar physical analogy clarifies electrical voltage versus amperage in paragraph 2?', ['Water pressure versus flow width inside a garden hose', 'Cars on bridges', 'Books on shelves', 'Clocks ticking'], 0, 'Paragraph 2 likens voltage to water pressure and amperage to flow width inside a garden hose.'],
      ['What vivid maritime image helps listeners grasp how immune memory B-cells operate?', ['Sinking anchors', 'Seasoned harbor pilots recognizing a familiar ship instantly from its silhouette', 'Calm tides', 'Lighthouses'], 1, 'Paragraph 2 likens memory B-cells to seasoned harbor pilots recognizing a vessel’s silhouette.'],
      ['Why do concrete analogies accelerate comprehension so dramatically according to cognitive science?', ['They make lectures shorter', 'They avoid numbers', 'Brains anchor unfamiliar abstractions onto existing everyday physical intuitions', 'They entertain kids only'], 2, 'Paragraph 2 explains brains latch onto abstractions faster when anchored to physical intuition.'],
      ['What honest caveat do master teachers always include when using a helpful metaphor?', ['Never explain math', 'Keep analogies secret', 'Use five at once', 'Transparently noting where the analogy eventually bends and simplifies'], 3, 'Paragraph 3 notes great explainers transparently point out where every analogy bends.'],
    ],
  ],
  [
    'read-sol-a71', 'How Night-Pollinated Agave Corridors Unite Bat Conservation and Rural Tequila Farms', 'C2', 'Conservation Economics', 4,
    [
      'Across arid highland valleys of Mexico and the American Southwest, endangered lesser long-nosed bats migrate over a thousand kilometers each spring along a blooming "nectar corridor" of towering wild desert agaves and saguaro cacti.',
      'When industrial monoculture agave plantations began cloning identical plants exclusively from offshoots and harvesting every stalk right before flowering to maximize sugar concentration, migrating bats lost vital refueling stops while uniform cloned fields grew terrifyingly vulnerable to fungal blight.',
      'Progressive distillers partnering with ecologist Rodrigo Medellín launched "Bat-Friendly" certification: simply allowing five percent of blue agave fields to send up towering yellow flower stalks feeds thousands of nocturnal migrating bats while cross-pollinating vigorous, genetically diverse seed stock for resilient future harvests.',
    ],
    [
      ['offshoot', '/ˈɒf.ʃuːt/', 'noun', 'A genetically identical baby clone sprouting beside an adult plant’s base.', 'Relying purely on cloned offshoots left uniform agave fields fragile to blight.'],
      ['refueling', '/ˌriːˈfjuː.əl.ɪŋ/', 'adj', 'Providing essential high-energy sweet floral nectar along long seasonal migrations.', 'Flowering agave fields restore vital springtime refueling stops for migrating bats.'],
      ['vigorous', '/ˈvɪɡ.ər.əs/', 'adj', 'Naturally hardy, genetically diverse, and resilient against shifting pests or drought.', 'Bat cross-pollination restores vigorous wild genetic diversity into highland crops.'],
      ['stalk', '/stɔːk/', 'noun', 'A dramatic towering flowering stem rising meters above an agave rosette.', 'Letting five percent of stalks bloom revives both bats and soil health.'],
    ],
    [
      ['What industrial farming practice simultaneously starved migrating desert bats and endangered agave crops?', ['Cloning identical offshoots and harvesting every stalk before flowering', 'Planting wild oaks', 'Building greenways', 'Irrigating at dawn'], 0, 'Paragraph 2 cites cloning identical offshoots and harvesting stalks before flowering.'],
      ['What modest percentage of fields left to flower unlocks "Bat-Friendly" ecological certification?', ['Fifty percent', 'Just five percent of agave plants allowed to send up flower stalks', 'Eighty percent', 'One hundred percent'], 1, 'Paragraph 3 specifies allowing five percent of blue agave fields to flower.'],
      ['Which ecologist partnered with progressive distillers to pioneer Bat-Friendly agave farming?', ['Akira Miyawaki', 'Roger Ulrich', 'Rodrigo Medellín', 'Harry Beck'], 2, 'Paragraph 3 names ecologist Rodrigo Medellín.'],
      ['What crucial long-term agricultural payoff do distillers gain back from feeding nocturnal bats?', ['Shorter leaves', 'Cheaper glass', 'Cooler nights', 'Cross-pollinated vigorous, genetically diverse crops resistant to fungal blight'], 3, 'Paragraph 3 highlights vigorous, genetically diverse seed stock for resilient harvests.'],
    ],
  ],
  [
    'read-sol-a72', 'Why Quiet "Right to Disconnect" Norms Improve Both Focus and Innovation', 'C1', 'Modern Labor Culture', 4,
    [
      'When smartphones shrunk entire corporate servers cleanly into coat pockets, always-on availability quietly crept into Sunday breakfasts and ten-o’clock bedtime routines — leaving knowledge workers chronically tethered yet curiously less creative on Monday morning.',
      'Countries including France, Portugal, and Australia have enshrined formal "Right to Disconnect" norms, backed voluntarily by disciplined engineering and law firms setting scheduled email-send delays so late-night bursts never buzz colleagues’ pillows before eight-thirty AM.',
      'Longitudinal team studies confirm an encouraging truth: organizations honoring genuine evening rest see sharper deep-work output, fewer costly burnout exits, and noticeably calmer judgment during genuine rare emergencies.',
    ],
    [
      ['tethered', '/ˈteð.ərd/', 'adj', 'Mentally tied constantly to work alerts even during supposed rest hours.', 'Feeling tethered to midnight chat pings drains Monday creative spark.'],
      ['enshrine', '/ɪnˈʃraɪn/', 'verb', 'To protect an important workplace boundary firmly inside national law or team policy.', 'Several democracies now enshrine a practical Right to Disconnect.'],
      ['burst', '/bɜːrst/', 'noun', 'A brief energetic late-night writing sprint kept quietly scheduled for morning delivery.', 'Delay-sending evening email bursts lets flexible owls respect early sleepers.'],
      ['longitudinal', '/ˌlɒn.dʒɪˈtjuː.dɪ.nəl/', 'adj', 'Tracked patiently across multi-year workplace data rather than one hasty week.', 'Longitudinal studies link protected off-hours rest directly to lower turnover.'],
    ],
    [
      ['What ironic downside accompanied round-the-clock smartphone work availability?', ['Workers stayed chronically tethered yet arrived less creative and sharp on Monday', 'Emails stopped working', 'Offices grew quiet', 'Meetings shortened'], 0, 'Paragraph 1 notes feeling chronically tethered yet curiously less creative on Monday.'],
      ['Which three nations are cited for establishing formal "Right to Disconnect" norms?', ['Japan, Brazil, and Egypt', 'France, Portugal, and Australia', 'Italy, Greece, and Peru', 'Norway and Iceland'], 1, 'Paragraph 2 lists France, Portugal, and Australia.'],
      ['What considerate software habit lets flexible night-owl workers draft late without disturbing teammates?', ['Calling loudly', 'Turning off phones', 'Using scheduled send delays so drafts arrive cleanly at eight-thirty AM', 'Writing on paper'], 2, 'Paragraph 2 cites scheduled email-send delays arriving after eight-thirty AM.'],
      ['Which three organizational wins appear in multi-year studies of firms protecting genuine evening rest?', ['Longer hours and lower pay', 'More meetings', 'Fewer holidays', 'Sharper deep-work output, fewer burnout exits, and calmer judgment in real emergencies'], 3, 'Paragraph 3 lists sharper deep work, fewer burnout exits, and calmer emergency judgment.'],
    ],
  ],
];

export const SOLSTICE_ADVANCED_READINGS_C: ReadingPassage[] = ROWS.map(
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
