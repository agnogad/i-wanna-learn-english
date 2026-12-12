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
    'read-sol-a25', 'Why Slow Architectural Maintenance Often Beats Dramatic Grand Openings', 'C1', 'Civic Stewardship', 4,
    [
      'Mayors and philanthropists naturally gravitate toward dazzling ribbon-cuttings for cantilevered opera houses and sculptural footbridges, whereas quiet multi-year maintenance budgets — repointing damp brickwork, greasing drawbridge hinges, replacing weathered cedar louvers — rarely earn front-page applause.',
      'Architectural theorist Stewart Brand famously observed that buildings do not truly live at opening night; they learn and endure across decades of humble upkeep. When capital budgets neglect recurring stewardship, landmark civic halls deteriorate visibly within fifteen years, forcing far costlier emergency rescues later.',
      'Rebalancing public prestige toward faithful caretakers — funding steady roof inspections alongside bold new commissions — turns transient showpieces into beloved century-spanning landmarks.',
    ],
    [
      ['repoint', '/ˌriːˈpɔɪnt/', 'verb', 'To renew weathered mortar joints carefully between historic stone or brick courses.', 'Timely repointing prevents winter frost from splitting historic masonry.'],
      ['gravitate', '/ˈɡræv.ɪ.teɪt/', 'verb', 'To be drawn naturally and repeatedly toward glamorous options.', 'Donors often gravitate toward shiny openings while overlooking upkeep funds.'],
      ['transient', '/ˈtræn.zi.ənt/', 'adj', 'Brief and fleeting rather than enduring smoothly across generations.', 'Neglected maintenance reduces proud monuments into transient showpieces.'],
      ['stewardship', '/ˈstjuː.ərd.ʃɪp/', 'noun', 'Faithful, long-horizon physical and financial care for shared civic assets.', 'Quiet stewardship keeps public libraries luminous for a full century.'],
    ],
    [
      ['What quiet funding imbalance affects many celebrated civic buildings?', ['Ribbon-cuttings attract prestige and funds while routine upkeep budgets get neglected', 'Architects hate stone', 'Cities lack roofs', 'Bridges close early'], 0, 'Paragraph 1 contrasts glamorous grand openings against neglected routine upkeep.'],
      ['Which architectural thinker noted that buildings truly learn and endure through decades of upkeep?', ['Vitruvius', 'Stewart Brand', 'Harry Beck', 'Akira Miyawaki'], 1, 'Paragraph 2 cites architectural theorist Stewart Brand.'],
      ['What expensive consequence follows neglecting modest recurring roof and mortar maintenance?', ['Buildings shrink', 'Streets clear', 'Rapid deterioration forces far costlier emergency rescues within fifteen years', 'Insurance drops'], 2, 'Paragraph 2 notes landmark halls deteriorate visibly within fifteen years, forcing costlier rescues.'],
      ['What cultural shift does paragraph 3 advocate to create lasting civic landmarks?', ['Pause all new design', 'Build strictly in steel', 'Privatize parks', 'Elevate the prestige and steady funding of faithful maintenance alongside new commissions'], 3, 'Paragraph 3 recommends rebalancing prestige toward caretakers and funding steady inspections.'],
    ],
  ],
  [
    'read-sol-a26', 'How Glacial Ice Cores Preserve an Unbroken Diary of Ancient Earth Atmospheres', 'C2', 'Paleoclimatology', 4,
    [
      'High atop Antarctica’s freezing Dome C plateau and Greenland’s central ice sheet, winter snow falls dry and light without melting, compressing year upon year into stratified kilometers of crystal-clear ice stretching back eight hundred thousand years.',
      'Crucially, as feathery snow compacts into impermeable glacial ice, microscopic pockets of actual ancient air seal cleanly inside translucent bubbles. Paleoclimatologists slice meter-long cores inside minus-thirty-degree laboratories, crushing tiny shavings gently in vacuum chambers to measure direct carbon dioxide, methane, volcanic ash, and desert dust from long before written history began.',
      'Those frozen atmospheric archives give climate scientists an empirical yardstick unmatched anywhere on Earth — revealing clearly how steeply contemporary industrial emissions depart from natural millennial rhythms.',
    ],
    [
      ['stratified', '/ˈstræt.ɪ.faɪd/', 'adj', 'Arranged neatly into distinct chronological annual layers stacked over ages.', 'Stratified glacial ice reads almost like annual tree rings across millennia.'],
      ['impermeable', '/ɪmˈpɜːr.mi.ə.bəl/', 'adj', 'Completely sealed so trapped gases cannot leak in or escape outward.', 'Impermeable deep ice locks microscopic bubbles of prehistoric air intact.'],
      ['paleoclimatologist', '/ˌpeɪ.li.oʊˌklaɪ.məˈtɒl.ə.dʒɪst/', 'noun', 'A scientist reconstructing Earth’s ancient climates from ice, tree rings, and ocean cores.', 'Paleoclimatologists analyze ancient air bubbles inside frigid labs.'],
      ['yardstick', '/ˈjɑːrd.stɪk/', 'noun', 'A solid, indisputable objective baseline against which modern shifts are measured.', 'Antarctic ice provides an empirical yardstick spanning 800,000 years.'],
    ],
    [
      ['How far back in Earth history do Antarctica’s continuous ice cores currently stretch?', ['Eight hundred thousand years', 'Two thousand years', 'Fifty thousand years', 'Ten million years'], 0, 'Paragraph 1 specifies eight hundred thousand years.'],
      ['What astonishing physical samples sit sealed inside microscopic glacial ice bubbles?', ['Liquid magma', 'Actual intact pockets of ancient Earth atmosphere', 'Ocean salt crystals only', 'Fossil seeds'], 1, 'Paragraph 2 highlights microscopic pockets of actual ancient air sealed inside bubbles.'],
      ['How do researchers extract those ancient gases cleanly without melting contamination?', ['Boiling ice pots', 'Leaving samples outdoors', 'Crushing tiny ice shavings gently inside frigid vacuum chambers', 'Drilling warm wells'], 2, 'Paragraph 2 explains crushing shavings gently in vacuum chambers inside minus-30°C labs.'],
      ['What critical insight do these frozen archives reveal when compared with modern readings?', ['Volcanoes stopped erupting', 'Winters stay identical', 'Dust vanished', 'How sharply contemporary industrial emissions depart from natural millennial cycles'], 3, 'Paragraph 3 notes revealing how steeply industrial emissions depart from natural rhythms.'],
    ],
  ],
  [
    'read-sol-a27', 'Why Cross-Generational Mentorship Flows Both Ways in Modern Workplaces', 'C1', 'Organizational Culture', 4,
    [
      'Traditional corporate mentorship assumed a crisp one-way staircase: fifty-year-old directors dispensed polished wisdom downward while twenty-four-year-old analysts listened deferentially with open notebooks.',
      'Today’s rapidly evolving workplaces benefit far more from reciprocal mentorship pairings. A veteran project director shares steady political navigation, crisis composure, and hard-won client diplomacy, while a junior specialist fluently demystifies emerging accessibility toolkits, collaborative open workflows, and shifting consumer expectations.',
      'When curiosity flows gracefully in both directions, rigid age stereotypes dissolve and teams blend seasoned institutional steadiness with nimble contemporary fluency.',
    ],
    [
      ['deferentially', '/ˌdef.əˈren.ʃəl.i/', 'adv', 'With quiet traditional politeness that hesitates to speak up or share fresh insight.', 'Reciprocal mentoring invites juniors to contribute rather than sit deferentially silent.'],
      ['reciprocal', '/rɪˈsɪp.rə.kəl/', 'adj', 'Mutually shared in both directions so both partners teach and learn equally.', 'Reciprocal mentorship pairs senior poise with fresh digital fluency.'],
      ['demystify', '/ˌdiːˈmɪs.tɪ.faɪ/', 'verb', 'To explain intimidating modern tools calmly in plain accessible terms.', 'Junior engineers helped demystify automated testing workflows for department heads.'],
      ['nimble', '/ˈnɪm.bəl/', 'adj', 'Quick, adaptable, and comfortably responsive to shifting tools and needs.', 'Blending veteran calm with nimble curiosity builds unstoppable teams.'],
    ],
    [
      ['What outdated assumption shaped traditional corporate mentorship programs?', ['That wisdom flows strictly one way downward from senior veterans to silent juniors', 'That mentors work remotely', 'That meetings last five minutes', 'That only CEOs learn'], 0, 'Paragraph 1 describes a crisp one-way staircase downward.'],
      ['What priceless strengths do veteran leaders contribute inside reciprocal pairings?', ['Social trends', 'Crisis composure, political navigation, and hard-won client diplomacy', 'Keyboard shortcuts', 'Graphic apps'], 1, 'Paragraph 2 lists political navigation, crisis composure, and client diplomacy.'],
      ['What valuable insights do younger specialists often bring back to senior partners?', ['Historical filing cabinets', 'Office leases', 'Emerging accessibility toolkits, collaborative workflows, and shifting expectations', 'Old memos'], 2, 'Paragraph 2 highlights accessibility toolkits, collaborative workflows, and shifting consumer expectations.'],
      ['What unhealthy workplace barrier dissolves when curiosity flows mutually across generations?', ['Clear deadlines', 'Department budgets', 'Quiet rooms', 'Rigid age stereotypes separating older steadiness from fresh fluency'], 3, 'Paragraph 3 notes rigid age stereotypes dissolve smoothly.'],
    ],
  ],
  [
    'read-sol-a28', 'The Remarkable Acoustic Geometry of Ancient Open-Air Amphitheaters', 'C2', 'Acoustics & Archaeology', 4,
    [
      'Stand atop the fifty-fifth stone row of Greece’s fourth-century BC Theater of Epidaurus — nearly sixty meters from the circular orchestra floor — and you can hear an actor strike a single wooden match or whisper a line clearly without a single copper wire or electronic microphone.',
      'For decades, tourists credited mysterious sea breezes or hidden hollow bronze jars. Careful acoustic measurements in 2007 revealed a far subtler architectural marvel: the periodic ridges of corrugated limestone seating tiers act as an unintentional acoustic filter, suppressing low-frequency background wind and crowd murmur below 500 hertz while preserving crisp higher-frequency human vocal harmonics.',
      'Modern stadium designers still study Epidaurus closely, marveling at how empirical ancient craftsmanship harnessed wave physics two millennia before acoustic equations were ever written down.',
    ],
    [
      ['corrugated', '/ˈkɒr.ə.ɡeɪ.tɪd/', 'adj', 'Shaped into regular stepped parallel ridges that interact smoothly with sound waves.', 'Epidaurus’s corrugated limestone tiers naturally filter distracting low wind rumble.'],
      ['harmonic', '/hɑːrˈmɒn.ɪk/', 'noun', 'A crisp upper overtone giving human speech clarity and presence over distance.', 'Preserving vocal harmonics lets whispered dialogue reach the top stone row cleanly.'],
      ['suppress', '/səˈpres/', 'verb', 'To dampen or cancel out unwanted background noise frequencies.', 'Stepped seating geometry suppresses low-frequency breeze murmur below 500 hertz.'],
      ['harness', '/ˈhɑːr.nəs/', 'verb', 'To channel subtle natural physics gracefully toward a human purpose.', 'Ancient stone masons harnessed acoustic wave behavior purely through keen craft.'],
    ],
    [
      ['What astonishing acoustic feat draws listeners to the highest stone row at Epidaurus?', ['Hearing a whisper or match strike clearly sixty meters away without amplification', 'Complete silence indoors', 'Echoing trumpets ten times', 'Blocking rain sounds'], 0, 'Paragraph 1 describes hearing a single match strike or whisper nearly sixty meters away.'],
      ['What actual physical mechanism did 2007 acoustic measurements identify?', ['Hidden bronze jars', 'Corrugated limestone seating tiers filtering out low-frequency background wind rumble', 'Warm sea breezes', 'Underground springs'], 1, 'Paragraph 2 credits corrugated limestone seating tiers suppressing low-frequency noise below 500 hertz.'],
      ['Below what frequency threshold do Epidaurus’s stone rows dampen background murmur?', ['50 hertz', '5,000 hertz', '500 hertz', '10 hertz'], 2, 'Paragraph 2 specifies suppressing frequencies below 500 hertz.'],
      ['Which human sound frequencies travel cleanly unobstructed to the top seats?', ['Deep drum beats', 'Wind gusts', 'Footstep thuds', 'Crisp higher-frequency human vocal harmonics'], 3, 'Paragraph 2 notes preserving crisp higher-frequency vocal harmonics.'],
    ],
  ],
  [
    'read-sol-a29', 'Why Thoughtful Urban Lighting Balances Nighttime Safety With Human Circadian Health', 'C1', 'Public Health & Cities', 4,
    [
      'When cities swapped warm orange sodium streetlights rapidly for intense blue-rich white LEDs to cut energy bills, municipal accountants cheered forty-percent power drops — while sleep researchers and ecologists sounded quiet alarms.',
      'Human retinas contain specialized light-sensing cells exquisitely tuned to short-wavelength blue sky light; intense blue-white streetlights spilling through bedroom curtains suppress evening melatonin production, fragmenting deep restorative sleep while disorienting nocturnal moths and migrating birds.',
      'Newer warm-spectrum 2200K–2700K amber LEDs paired with sharp full-cutoff downward shields deliver crisp sidewalk visibility and identical energy savings without hijacking urban biology.',
    ],
    [
      ['circadian', '/sɜːrˈkeɪ.di.ən/', 'adj', 'Governing the body’s internal twenty-four-hour biological sleep and wake rhythm.', 'Warm amber evening lamps protect delicate human circadian clocks cleanly.'],
      ['exquisitely', '/ɪkˈskwɪz.ɪt.li/', 'adv', 'With extraordinary biological delicacy and precision.', 'Retinal sensors are exquisitely tuned to blue morning daylight wavelengths.'],
      ['disorient', '/dɪsˈɔːr.i.ent/', 'verb', 'To confuse migrating wildlife so they lose natural compass bearings.', 'Harsh unshielded white glare can disorient nocturnal birds severely.'],
      ['full-cutoff', '/ˌfʊl ˈkʌt.ɒf/', 'adj', 'Shielded cleanly above the bulb so zero light spills sideways into windows or upward into sky.', 'Full-cutoff amber street fixtures brighten footpaths while keeping bedrooms dark.'],
    ],
    [
      ['Why did municipalities initially rush to install intense blue-white LED streetlamps?', ['They delivered roughly forty-percent municipal electricity savings immediately', 'Warm bulbs vanished', 'Residents requested blue glare', 'Birds preferred white light'], 0, 'Paragraph 1 notes municipal accountants cheered forty-percent power drops.'],
      ['How does intense blue-white streetlight spilling through bedroom curtains affect sleepers?', ['Deepens dreams', 'Suppresses evening melatonin production and fragments restorative sleep', 'Warms bedrooms', 'Speeds waking'], 1, 'Paragraph 2 states blue-white light suppresses melatonin and fragments deep sleep.'],
      ['What technical upgrade keeps full LED energy efficiency while protecting sleep and wildlife?', ['Turning off half of lamps', 'Returning to candles', 'Warm-spectrum 2200K–2700K amber LEDs inside full-cutoff downward shields', 'Painting sidewalks white'], 2, 'Paragraph 3 highlights warm 2200K–2700K amber LEDs with full-cutoff shields.'],
      ['Which biological eye component reacts strongly to short-wavelength blue light?', ['Eyelashes', 'Corneal tears', 'Pupil muscles', 'Specialized light-sensing retinal cells tuned to morning sky wavelengths'], 3, 'Paragraph 2 describes specialized retinal cells tuned to short-wavelength blue sky light.'],
    ],
  ],
  [
    'read-sol-a30', 'The Hidden Value of Writing "Pre-Mortems" Before Launching Ambitious Projects', 'C1', 'Decision Science', 4,
    [
      'Just before launching a new hospital clinic, product overhaul, or civic festival, optimistic planning rooms suffer a predictable blind spot: social harmony discourages quiet skeptics from voicing nagging doubts lest they appear cynical.',
      'Decision psychologist Gary Klein designed an ingenious ten-minute antidote called a "pre-mortem." Teams imagine jumping twelve months forward into a vivid hypothetical failure — "It is next October, and this launch flopped badly; take three silent minutes to write down the top three reasons why it went sideways."',
      'Flipping the psychological frame gives shy engineers and frontline nurses full social permission to surface hidden supplier risks, staffing bottlenecks, and edge-case flaws while there is still ample calm time to bulletproof the plan.',
    ],
    [
      ['antidote', '/ˈæn.tɪ.doʊt/', 'noun', 'A crisp practical safeguard neutralizing a recurring human blind spot.', 'Pre-mortems serve as a swift antidote to overly rosy groupthink.'],
      ['hypothetical', '/ˌhaɪ.pəˈθet.ɪk.əl/', 'adj', 'Imagined vividly for safe testing before real money or lives are at stake.', 'Walking through a hypothetical failure surfaces hidden risks painlessly.'],
      ['go sideways', '/ɡoʊ ˈsaɪd.weɪz/', 'phrase', 'To veer unexpectedly off track into avoidable operational trouble.', 'Asking how a launch could go sideways uncovers blind spots early.'],
      ['bulletproof', '/ˈbʊl.ɪt.pruːf/', 'verb', 'To reinforce weak links thoroughly so an important plan endures stress.', 'Early candid warnings give leaders weeks to bulletproof launch checklists.'],
    ],
    [
      ['Why do quiet skeptics often stay silent right before an enthusiastic project launch?', ['Social pressure for harmony makes them worry doubts will sound cynical', 'They lack chairs', 'Projects need zero risk checks', 'Meetings end early'], 0, 'Paragraph 1 notes social harmony discourages quiet skeptics lest they appear cynical.'],
      ['Who invented the structured "pre-mortem" decision exercise?', ['Richard Feynman', 'Decision psychologist Gary Klein', 'Daniel Kahneman', 'Stewart Brand'], 1, 'Paragraph 2 credits decision psychologist Gary Klein.'],
      ['How does the pre-mortem exercise cleverly flip room psychology?', ['By assigning blame early', 'By canceling launches', 'By pretending a failure already happened next year and asking everyone to list causes', 'By voting silently'], 2, 'Paragraph 2 explains jumping twelve months ahead to a hypothetical failure to list reasons cleanly.'],
      ['What priceless operational payoff comes from surfacing hidden flaws early?', ['Shorter emails', 'Lower salaries', 'Fewer staff', 'Giving teams ample calm time to resolve supplier risks and staffing bottlenecks upfront'], 3, 'Paragraph 3 notes surfacing risks while ample calm time remains to bulletproof the plan.'],
    ],
  ],
  [
    'read-sol-a31', 'How Maritime Signal Flags Evolved Into an International Visual Alphabet', 'C1', 'Maritime History', 4,
    [
      'Long before satellite phones or marine VHF radios crackled inside ships’ bridges, vessels passing silently through misty straits faced a life-or-death puzzle: how could a Greek cargo captain warn a Norwegian schooner of submerged reefs or request an urgent ship’s doctor without sharing a single spoken language?',
      'In 1857, maritime nations codified the International Code of Signals — crisp geometric cloth flags in bold high-contrast red, yellow, white, blue, and black designed to stay unmistakable at two kilometers through salt spray. Every single flag carries both a phonetic letter and an urgent standalone meaning: raising "Papa" (blue square framing white) warns crew ashore that the ship sails immediately, while "Quebec" (solid yellow) requests clean health clearance.',
      'Even today, naval and merchant decks keep crisp cloth flag lockers beside glowing radar consoles — timeless visual redundancy impervious to dead batteries or jammed frequencies.',
    ],
    [
      ['codify', '/ˈkoʊ.dɪ.faɪ/', 'verb', 'To organize international rules into one clean universal standard accepted everywhere.', 'Maritime nations codified universal signal flags in 1857.'],
      ['submerged', '/səbˈmɜːrdʒd/', 'adj', 'Hidden dangerously just beneath opaque rolling ocean waves.', 'Warning flags alerted incoming hulls to submerged rocky shoals.'],
      ['standalone', '/ˈstænd.ə.loʊn/', 'adj', 'Carrying a complete urgent message all by itself without spelling full words.', 'Single-flag hoists communicate urgent standalone warnings in seconds.'],
      ['impervious', '/ɪmˈpɜːr.vi.əs/', 'adj', 'Completely unaffected by electrical failure, radio static, or software glitches.', 'Cloth signal flags remain impervious to jammed frequencies or dead grids.'],
    ],
    [
      ['What urgent practical puzzle led nations to codify the International Code of Signals in 1857?', ['Letting ships speaking different tongues communicate warnings and medical needs across open sea', 'Decorating harbors', 'Measuring wind speed', 'Sorting cargo boxes'], 0, 'Paragraph 1 poses how ships speaking different languages warned of reefs or sought doctors.'],
      ['Why were flag shapes limited strictly to bold geometric high-contrast colors?', ['Cheaper cloth dyes', 'To stay unmistakably legible across two kilometers of misty salt spray', 'Tradition alone', 'Easier folding'], 1, 'Paragraph 2 explains keeping them unmistakable at two kilometers through salt spray.'],
      ['What urgent standalone notice does hoisting the blue-and-white "Papa" flag broadcast?', ['Requesting fresh water', 'Submerged rocks ahead', 'Warning crew ashore that the vessel is about to depart immediately', 'Medical quarantine'], 2, 'Paragraph 2 notes "Papa" warns crew ashore that the ship sails immediately.'],
      ['Why do modern radar-equipped merchant ships still maintain traditional flag lockers?', ['For parade days only', 'Law bans radios', 'Flags dry quickly', 'They offer zero-power visual redundancy impervious to dead batteries or radio failure'], 3, 'Paragraph 3 calls them timeless visual redundancy impervious to dead batteries or jammed frequencies.'],
    ],
  ],
  [
    'read-sol-a32', 'Why Protecting Quiet Agricultural Hedgerows Matters to Regional Climate Resilience', 'C2', 'Landscape Ecology', 4,
    [
      'Across western Europe’s rolling rural patchwork, centuries-old hawthorn, hazel, and blackthorn hedgerows once stitched small pastures together like living green seams. During post-war agricultural consolidation, hundreds of thousands of kilometers were grubbed out to accommodate wide combine harvesters.',
      'Ecological audits now quantify what vanishing hedgerows truly cost. Dense multi-layered woody strips function simultaneously as living windbreaks slashing winter topsoil loss, shaded corridors for pollinating bumblebees and pest-eating kestrels, deep subterranean carbon vaults, and spongy runoff brakes slowing flash floods before water hits village streets.',
      'Farms replanting traditional boundary hedges today discover that sacrificing two percent of field margins regularly pays back richer neighboring yields through natural pest control and cooler summer microclimates.',
    ],
    [
      ['consolidation', '/kənˌsɒl.ɪˈdeɪ.ʃən/', 'noun', 'Merging many small traditional fields into vast open mechanized tracts.', 'Post-war field consolidation erased thousands of kilometers of ancient hedges.'],
      ['windbreak', '/ˈwɪnd.breɪk/', 'noun', 'A sturdy living wall of trees and shrubs shielding crops and topsoil from fierce gusts.', 'Hawthorn hedgerows act as natural windbreaks protecting spring seedlings.'],
      ['subterranean', '/ˌsʌb.təˈreɪ.ni.ən/', 'adj', 'Stored deeply beneath ground level inside mature woody root networks.', 'Old hedgerow roots lock substantial subterranean carbon beneath field borders.'],
      ['quantify', '/ˈkwɒn.tɪ.faɪ/', 'verb', 'To measure real ecological and financial value with crisp empirical numbers.', 'Modern audits finally quantify the flood-slowing worth of living hedges.'],
    ],
    [
      ['Why were vast stretches of traditional European hedgerows cleared after the mid-twentieth century?', ['To merge small fields into wide tracts for large mechanized combine harvesters', 'Because trees died out', 'For firewood shortages', 'To stop birds'], 0, 'Paragraph 1 cites post-war consolidation to accommodate wide combine harvesters.'],
      ['Which natural predator besides pollinating bumblebees uses dense hedgerow corridors?', ['Wolves', 'Pest-eating kestrels', 'Polar owls', 'Otters'], 1, 'Paragraph 2 mentions pollinating bumblebees and pest-eating kestrels.'],
      ['How do hedgerow borders help villages lying downhill from farmland during heavy rain?', ['By heating fields', 'By blocking roads', 'By acting as spongy runoff brakes that slow flash floods', 'By absorbing snow'], 2, 'Paragraph 2 describes them as spongy runoff brakes slowing flash floods.'],
      ['How does devoting roughly two percent of field edges back to hedges affect adjacent crop yields?', ['Cuts income in half', 'Zero measurable effect', 'Blocks sunlight completely', 'Regularly pays back richer yields via natural pest control and cooler microclimates'], 3, 'Paragraph 3 notes natural pest control and cooler microclimates boost neighboring yields.'],
    ],
  ],
  [
    'read-sol-a33', 'The Quiet Rigor of Restoring Historic Public Typography in Old Cities', 'C1', 'Visual Heritage', 4,
    [
      'Most travelers admire grand cathedral facades and marble bridges while rarely gazing two meters higher at hand-carved street plaques, enameled blue metro tiles, and gold-leaf apothecary shopfronts that quietly give a city its unmistakable visual accent.',
      'As uniform backlit plastic chain signs spread identically from Dublin to Tokyo, civic typographers and heritage conservationists have begun cataloging endangered local letterforms — from Lisbon’s swirling Art Nouveau tiled shop signs to Vienna’s crisp hand-painted guild lettering — and offering small grants to artisans who restore original signage rather than bolting acrylic boxes over stonework.',
      'Preserving local typographic craft is not dusty nostalgia; distinctive street lettering anchors cultural memory and ensures stepping off a train in Lisbon still feels worlds apart from stepping off one in Zurich.',
    ],
    [
      ['apothecary', '/əˈpɒθ.ə.ker.i/', 'noun', 'A historic traditional pharmacy marked by ornate carved wooden shelves and gilded signs.', 'Restored gold-leaf apothecary lettering still gleams across old Viennese corners.'],
      ['backlit', '/ˈbæk.lɪt/', 'adj', 'Lit harshly from behind inside mass-produced glowing plastic retail boxes.', 'Uniform backlit plastic signage flattens distinctive historic avenues.'],
      ['catalog', '/ˈkæt.ə.lɒɡ/', 'verb', 'To photograph, measure, and archive endangered historic letterforms systematically.', 'Design historians cataloged over four hundred surviving hand-painted shopfronts.'],
      ['nostalgia', '/nɒˈstæl.dʒə/', 'noun', 'Sentimental longing for the past without living practical purpose.', 'Protecting regional typography builds living civic identity rather than idle nostalgia.'],
    ],
    [
      ['What visual homogeneity threatens historic city centers from Dublin to Tokyo?', ['Uniform backlit plastic chain signage bolted identically over local stonework', 'Too many trees', 'Wooden doors', 'Cobblestone streets'], 0, 'Paragraph 2 points to uniform backlit plastic chain signs bolted over stonework.'],
      ['Which two European cities’ distinctive historic signage traditions are named in paragraph 2?', ['Oslo and Athens', 'Lisbon’s Art Nouveau tiled signs and Vienna’s hand-painted guild lettering', 'Rome and Prague', 'Paris and Madrid'], 1, 'Paragraph 2 cites Lisbon’s Art Nouveau tiled shop signs and Vienna’s hand-painted lettering.'],
      ['How are local civic groups encouraging shopkeepers to preserve vintage facades?', ['Closing avenues', 'Banning paint', 'Cataloging endangered fonts and offering small restoration grants to artisans', 'Taxing pedestrians'], 2, 'Paragraph 2 notes cataloging letterforms and offering small grants to restore original signage.'],
      ['What deeper civic purpose does distinctive local typography serve beyond beauty?', ['Higher ad clicks', 'Cheaper lighting', 'Faster walking', 'Anchoring cultural memory so every city retains its unmistakable sense of place'], 3, 'Paragraph 3 notes anchoring cultural memory so stepping off a train in Lisbon feels distinct from Zurich.'],
    ],
  ],
  [
    'read-sol-a34', 'Why Deliberate "Friction Audits" Improve Both Software and Human Habits', 'C1', 'Behavioral Design', 4,
    [
      'Behavioral economists note a striking asymmetry in modern life: unhelpful impulsive habits — late-night doomscrolling or one-click impulse checkout — have been polished down to zero friction, while nourishing habits like playing acoustic guitar or cooking fresh lentils still sit buried behind five tiny annoyances.',
      'Running a quiet fifteen-minute "friction audit" flips that architecture in your own favor. Lower resistance around good habits — leave your guitar standing openly on a wooden stand and keep walking shoes waiting beside the front mat — while deliberately inserting gentle five-second friction around mindless loops, such as deleting saved shopping cards or parking phones outside the bedroom.',
      'Willpower fluctuates wildly when you are tired at nine in the evening; thoughtful environment design steers calmly on your behalf every single night.',
    ],
    [
      ['asymmetry', '/eɪˈsɪm.ə.tri/', 'noun', 'A lopsided imbalance where harmful impulses feel effortless while healthy choices feel awkward.', 'Modern apps create a stark friction asymmetry between impulse and focus.'],
      ['doomscrolling', '/ˈduːmˌskroʊ.lɪŋ/', 'noun', 'Compulsively swiping through anxious late-night news feeds long past bedtime.', 'Parking phones outside the bedroom breaks late-night doomscrolling cleanly.'],
      ['fluctuate', '/ˈflʌk.tʃu.eɪt/', 'verb', 'To rise and drop unpredictably depending on sleep, stress, or hunger.', 'Willpower fluctuates daily, while calm room layout stays steady.'],
      ['resistance', '/rɪˈzɪs.təns/', 'noun', 'Small everyday effort barriers that quietly discourage starting a habit.', 'Keeping a sketchbook open on your table slashes starting resistance immediately.'],
    ],
    [
      ['What lopsided everyday design imbalance does paragraph 1 point out?', ['Impulsive habits have zero friction while healthy habits hide behind small annoyances', 'Guitars cost too much', 'Phones break easily', 'Shoes wear out'], 0, 'Paragraph 1 highlights zero-friction impulsive loops vs. multi-step nourishing habits.'],
      ['How does a fifteen-minute "friction audit" harness environment design?', ['By throwing out furniture', 'By lowering resistance for good habits while adding gentle friction to mindless loops', 'By writing strict fines', 'By waking earlier'], 1, 'Paragraph 2 explains lowering resistance for good habits and inserting five-second friction on mindless loops.'],
      ['Which concrete example adds gentle protective friction to impulsive online spending?', ['Blocking internet', 'Canceling banks', 'Deleting saved credit-card numbers from shopping browsers', 'Selling laptops'], 2, 'Paragraph 2 cites deleting saved shopping cards.'],
      ['Why does smart room layout outperform raw willpower at nine in the evening?', ['Rooms get louder', 'Willpower costs money', 'Habits vanish at night', 'Willpower fluctuates heavily when tired, whereas room design works steadily every night'], 3, 'Paragraph 3 notes willpower fluctuates when tired while environment design steers calmly.'],
    ],
  ],
  [
    'read-sol-a35', 'How Cooperative Rural Broadband Networks Closed the Digital Divide', 'C2', 'Infrastructure & Equity', 4,
    [
      'Private telecommunications giants understandably prioritize dense metropolitan towers where laying one kilometer of fiber optic cable signs up three hundred paying flats, leaving remote farming valleys and island villages stranded on sluggish legacy copper wires.',
      'Inspired by the rural electric cooperatives that wired American and Nordic farms in the 1930s, dozens of regional broadband cooperatives from rural Vermont to England’s Lancashire fells organized neighbors to dig shallow trench lines cooperatively across farmland, raising community bonds to lay symmetrical gigabit fiber directly into remote cottages and village schools.',
      'High-speed rural connectivity reverses decades of youth out-migration — enabling local telehealth consultations, remote engineering jobs, and precision soil sensors without forcing families to abandon ancestral hills.',
    ],
    [
      ['stranded', '/ˈstræn.dɪd/', 'adj', 'Left behind without reliable modern connection or economic access.', 'Sparse villages were left stranded on slow copper lines for years.'],
      ['symmetrical', '/sɪˈmet.rɪ.kəl/', 'adj', 'Delivering equally fast upload and download speeds vital for video calls and remote work.', 'Symmetrical fiber lets rural architects collaborate seamlessly with city studios.'],
      ['out-migration', '/ˌaʊt.maɪˈɡreɪ.ʃən/', 'noun', 'The steady departure of young working families from rural towns toward large cities.', 'Reliable broadband slows youth out-migration from scenic farming valleys.'],
      ['telehealth', '/ˈtel.ɪ.helθ/', 'noun', 'Remote medical consultations connecting rural patients cleanly with regional specialists.', 'High-speed links spare elderly islanders four-hour winter clinic drives via telehealth.'],
    ],
    [
      ['Why have commercial telecom firms historically under-invested in sparse farming valleys?', ['One kilometer of urban cable connects hundreds of flats, offering faster returns than sparse hills', 'Fiber freezes in hills', 'Villagers dislike internet', 'Cables cannot cross fields'], 0, 'Paragraph 1 notes urban density signs up three hundred flats per kilometer.'],
      ['Which historic 1930s infrastructure model inspired modern rural fiber cooperatives?', ['Toll highways', 'Rural electric cooperatives across American and Nordic farms', 'Subway networks', 'Steam canals'], 1, 'Paragraph 2 cites 1930s American and Nordic rural electric cooperatives.'],
      ['How did communities in Vermont and England’s Lancashire fells cut installation costs dramatically?', ['Waiting for satellites', 'Using copper wires', 'Organizing neighbors to dig shallow trenches across farmland and raising local bonds', 'Charging tourists'], 2, 'Paragraph 2 notes digging trenches cooperatively across farmland and raising community bonds.'],
      ['What major demographic shift can fast rural broadband quietly help reverse?', ['Winter snowfall', 'Tourism crowds', 'Road traffic', 'Decades of young families leaving ancestral rural hills for big cities'], 3, 'Paragraph 3 highlights reversing decades of youth out-migration.'],
    ],
  ],
  [
    'read-sol-a36', 'Why Historical Cartography Reveals Both Geography and Cultural Imagination', 'C1', 'History & Visual Culture', 4,
    [
      'Modern travelers treat maps purely as neutral satellite mirrors of terrain, yet medieval and Renaissance cartography tells a far richer story: every parchment chart encodes what a civilization feared, revered, and hoped to trade.',
      'Twelfth-century geographer Muhammad al-Idrisi oriented his celebrated Tabula Rogeriana with south strictly at the top — a convention entirely logical to Mediterranean scholars — while Portolan sailing charts crisscrossed sea basins with crisp geometric compass rhumbs prioritizing safe harbor approaches over inland mountain elevations.',
      'Examining historic maps reminds contemporary data designers that even the cleanest visualization reflects quiet editorial choices about what sits at the center and what fades to the margin.',
    ],
    [
      ['encode', '/ɪnˈkoʊd/', 'verb', 'To embed deeper cultural priorities and assumptions subtly inside visual form.', 'Every historical map encodes the trade routes and values of its makers.'],
      ['orient', '/ˈɔːr.i.ent/', 'verb', 'To choose which compass direction sits at the top edge of a map.', 'Al-Idrisi oriented his famous twelfth-century world atlas with south at the top.'],
      ['rhumb', '/rʌm/', 'noun', 'A crisp intersecting compass bearing line drawn across historic sailing charts.', 'Portolan sea charts wove intersecting compass rhumbs between coastal harbors.'],
      ['editorial', '/ˌed.ɪˈtɔːr.i.əl/', 'adj', 'Reflecting deliberate human decisions about emphasis, framing, and omission.', 'Every modern dashboard carries quiet editorial choices just like old maps.'],
    ],
    [
      ['Which surprising directional orientation did twelfth-century geographer al-Idrisi use in the Tabula Rogeriana?', ['South placed strictly at the top of the map', 'East at the bottom', 'Circular spinning rings', 'No compass points'], 0, 'Paragraph 2 notes al-Idrisi oriented his chart with south strictly at the top.'],
      ['What practical detail did Portolan sailing charts emphasize over inland mountain heights?', ['Royal borders', 'Safe coastal harbor approaches linked by geometric compass rhumbs', 'Forest species', 'Road tolls'], 1, 'Paragraph 2 notes Portolan charts prioritized safe harbor approaches with compass rhumbs.'],
      ['How do modern travelers tend to misread maps compared with historians?', ['As decorative art only', 'As fictional tales', 'As completely neutral mirrors rather than framed editorial choices', 'As outdated tools'], 2, 'Paragraphs 1 and 3 contrast viewing maps as neutral mirrors with recognizing editorial framing.'],
      ['What contemporary profession can learn humility from studying historical cartography?', ['Bakers', 'Carpenters', 'Pilots', 'Modern data and visualization designers choosing what stands central'], 3, 'Paragraph 3 addresses contemporary data designers making quiet editorial choices.'],
    ],
  ],
  [
    'read-sol-a37', 'How Acoustic Ecology Helps Detect Recovering Coral Reefs Long Before Divers See Them', 'C2', 'Marine Science', 4,
    [
      'A healthy tropical coral reef is surprisingly anything but tranquil: dip a hydrophone beneath clear turquoise shallows and an exuberant symphony explodes — snapping shrimp crackle like frying bacon, damselfish pop rhythmically, and parrotfish scrape crisp coral algae across every reef ledge.',
      'Marine ecologists discovered a haunting contrast across bleached, degraded rubble beds: damaged reefs fall eerily silent. Even more crucially, free-swimming juvenile fish and coral larvae drifting through open midnight ocean currents actually navigate homeward by listening specifically for that lively reef chorus.',
      'In remarkable pilot trials off Australia’s Great Barrier Reef, playing clean recordings of vibrant reef soundscapes through underwater speakers attracted twice as many settling juvenile reef fish back to recovering coral nurseries — proving healthy sound itself acts as a biological lighthouse.',
    ],
    [
      ['tranquil', '/ˈtræŋ.kwɪl/', 'adj', 'Quiet and still — the exact opposite of a healthy bustling coral reef.', 'Far from tranquil, thriving reefs crackle loudly with marine chorus.'],
      ['eerily', '/ˈɪr.ə.li/', 'adv', 'In a striking, unsettling hush that signals ecological distress.', 'Bleached coral rubble falls eerily silent beneath the waves.'],
      ['nursery', '/ˈnɜːr.sər.i/', 'noun', 'A sheltered regenerating coral zone where newborn fish settle and mature.', 'Acoustic enrichment accelerated fish return to recovering reef nurseries.'],
      ['lighthouse', '/ˈlaɪt.haʊs/', 'noun', 'A guiding beacon — here acoustic rather than visual — drawing ocean young safely home.', 'Natural reef snap and chorus act as a vital biological lighthouse.'],
    ],
    [
      ['What surprising acoustic soundscape characterizes a thriving tropical coral reef?', ['A bustling symphony of snapping shrimp, popping damselfish, and scraping parrotfish', 'Total serene hush', 'Only wave echoes', 'Low whale hums'], 0, 'Paragraph 1 describes snapping shrimp, popping damselfish, and scraping parrotfish.'],
      ['How do microscopic drifting fish larvae locate healthy reefs in dark open currents?', ['By water warmth only', 'By listening actively for the lively acoustic chorus of thriving reefs', 'By following ships', 'By moonlight alone'], 1, 'Paragraph 2 explains juvenile fish and larvae navigate homeward by listening for the reef chorus.'],
      ['What happened when Australian scientists played healthy reef recordings on degraded coral patches?', ['Sharks arrived immediately', 'Coral bleached faster', 'Twice as many juvenile reef fish settled back onto recovering nurseries', 'Speakers failed'], 2, 'Paragraph 3 reports attracting twice as many settling juvenile fish.'],
      ['What evocative metaphor concludes paragraph 3 for natural reef sound?', ['An ocean curtain', 'A sea anchor', 'A coral wall', 'A guiding biological lighthouse'], 3, 'Paragraph 3 states healthy sound itself acts as a biological lighthouse.'],
    ],
  ],
  [
    'read-sol-a38', 'Why Well-Structured Apprenticeships Are Returning to Modern Knowledge Industries', 'C1', 'Education & Work', 4,
    [
      'For half a century, four-year residential university degrees became the default ticket into almost every white-collar field — from graphic software and financial auditing to urban administration — saddling young graduates with steep tuition debt before they had ever solved a real client brief.',
      'Drawing openly from Switzerland and Germany’s celebrated dual-education model, major European technology studios, clinics, and engineering consultancies now run salaried two-year modern apprenticeships. Trainees spend four days weekly coding, drafting, or analyzing alongside seasoned mentors while spending one structured day earning accredited university theory credits.',
      'Graduates emerge debt-free with two years of verifiable production craft — proving hands-on mastery and rigorous theoretical inquiry belong together rather than behind separate ivory gates.',
    ],
    [
      ['saddle', '/ˈsæd.əl/', 'verb', 'To burden someone heavily with long-term debt or obligations early in life.', 'Long unpaid degrees often saddle twenty-two-year-olds with heavy tuition loans.'],
      ['salaried', '/ˈsæl.ər.id/', 'adj', 'Paying a reliable living monthly wage right from day one of training.', 'Modern salaried apprenticeships open tech careers to wider backgrounds.'],
      ['accredited', '/əˈkred.ɪ.tɪd/', 'adj', 'Formally verified and recognized toward an official university qualification.', 'Apprentices earn accredited academic credits alongside real client projects.'],
      ['ivory gate', '/ˈaɪ.vər.i ɡeɪt/', 'phrase', 'Traditional academic separation standing apart from hands-on working craft.', 'Dual apprenticeships unite rigorous theory and living craft cleanly.'],
    ],
    [
      ['Which two European nations’ celebrated dual-education model inspired modern salaried apprenticeships?', ['Switzerland and Germany', 'Spain and Greece', 'Ireland and Portugal', 'Italy and Belgium'], 0, 'Paragraph 2 cites Switzerland and Germany’s celebrated dual-education model.'],
      ['How do trainees typically split their five-day workweek inside these modern programs?', ['Five days in lectures', 'Four days working alongside seasoned mentors plus one structured day of accredited study', 'Half days online only', 'Two months work then exams'], 1, 'Paragraph 2 details four days working alongside mentors plus one day earning accredited credits.'],
      ['What major financial obstacle do salaried apprenticeships eliminate for young entrants?', ['Commuting costs', 'Tax filing', 'Steep graduate tuition debt before gaining real client experience', 'Equipment leases'], 2, 'Paragraphs 1 and 3 contrast steep tuition debt with graduating debt-free.'],
      ['What false divide does paragraph 3 argue dual apprenticeships finally heal?', ['Remote vs. office', 'Public vs. private', 'Young vs. old', 'Hands-on practical mastery vs. rigorous theoretical academic inquiry'], 3, 'Paragraph 3 unites hands-on mastery and rigorous theoretical inquiry together.'],
    ],
  ],
  [
    'read-sol-a39', 'The Subtle Ethics of Restoring vs. Stabilizing Archaeological Ruins', 'C2', 'Heritage Ethics', 4,
    [
      'When visitors step inside a dramatic bronze-age palace or weathered Roman bathhouse, few pause to wonder how much of the gleaming stone wall overhead stood intact two centuries ago versus what twentieth-century archaeologists reconstructed with modern mortar.',
      'The landmark 1964 Venice Charter established an enduring conservation ethic: authentic restoration must stop cleanly "where conjecture begins." Rather than inventing speculative marble roofs to thrill tourists, responsible conservators stabilize fragile original stones using reversible lime mortars and visually distinguishable subtle materials — such as pale brushed steel or recessed modern brick — so honest viewers can tell original antiquity from modern structural support immediately.',
      'Restraint honors both past builders and future scholars, preserving open scientific questions intact rather than sealing guesswork permanently inside glossy cement.',
    ],
    [
      ['conjecture', '/kənˈdʒek.tʃər/', 'noun', 'Speculative educated guessing where solid surviving historical proof stops.', 'Ethical archaeology halts full reconstruction cleanly where conjecture begins.'],
      ['reversible', '/rɪˈvɜːr.sə.bəl/', 'adj', 'Able to be undone gently decades later without damaging original ancient stone.', 'Conservators insist on breathable reversible lime mortars over rigid cement.'],
      ['distinguishable', '/dɪˈstɪŋ.ɡwɪ.ʃə.bəl/', 'adj', 'Clearly recognizable to observant eyes as modern support rather than ancient stonework.', 'Recessed neutral brick stays respectfully distinguishable from ancient marble.'],
      ['intact', '/ɪnˈtækt/', 'adj', 'Undisturbed and uncorrupted so future instruments can re-examine real clues.', 'Humble stabilization keeps subtle archaeological clues intact for tomorrow’s scholars.'],
    ],
    [
      ['What landmark 1964 international standard guides ethical architectural restoration worldwide?', ['The Venice Charter', 'The Paris Accord', 'The Rome Treaty', 'The Geneva Code'], 0, 'Paragraph 2 cites the landmark 1964 Venice Charter.'],
      ['Where does ethical archaeological restoration strictly draw its boundary line?', ['At ticket booths', 'Precisely where solid evidence ends and speculative conjecture begins', 'At roof height', 'When budgets finish'], 1, 'Paragraph 2 quotes stopping cleanly "where conjecture begins."'],
      ['Why do modern conservators use recessed brick or brushed steel for structural reinforcement?', ['They cost pennies', 'To look flashy', 'So observant visitors can immediately distinguish modern support from original ancient stone', 'Because limestone vanished'], 2, 'Paragraph 2 explains using visually distinguishable materials so original antiquity stays unmistakable.'],
      ['Why does restraint matter specifically to future archaeologists decades from now?', ['It speeds tours', 'It saves paint', 'It keeps photos dim', 'It leaves uncorrupted physical evidence open to better future scientific tools'], 3, 'Paragraph 3 notes preserving open scientific questions intact rather than sealing guesswork in cement.'],
    ],
  ],
  [
    'read-sol-a40', 'How Precision Fermented Enzymes Are Quietly Greening Everyday Laundry and Textiles', 'C1', 'Industrial Biotechnology', 4,
    [
      'Mention "biotechnology" in casual conversation and listeners picture futuristic gene clinics, yet one of its quietest environmental triumphs sits humbly inside ordinary household washing machines and cotton textile mills.',
      'For a century, softening stiff raw denim or lifting grass and protein stains required scalding water, harsh chlorine bleaches, and corrosive caustic baths. Precision-brewed microbial enzymes — biodegradable natural protein catalysts modeled on cold-water Arctic marine organisms — now unlock those exact chemical reactions effortlessly at fifteen degrees Celsius.',
      'Replacing boiling factory vats with gentle cold-water biological catalysts slashes textile water pollution and household carbon emissions simultaneously without sacrificing a stitch of fabric longevity.',
    ],
    [
      ['corrosive', '/kəˈroʊ.sɪv/', 'adj', 'Chemically harsh enough to eat away fabrics, pipes, and riverside ecosystems.', 'Bio-enzymes are replacing corrosive industrial textile baths cleanly.'],
      ['catalyst', '/ˈkæt.əl.ɪst/', 'noun', 'A precision natural molecule that speeds chemical reactions cleanly at low temperature.', 'Cold-water enzyme catalysts clean deeply without boiling electricity.'],
      ['biodegradable', '/ˌbaɪ.oʊ.dɪˈɡreɪ.də.bəl/', 'adj', 'Breaking down harmlessly back into natural organic compounds after use.', 'Microbial laundry enzymes are rapidly biodegradable in municipal water systems.'],
      ['scalding', '/ˈskɔːl.dɪŋ/', 'adj', 'Dangerously boiling hot and intensely energy-hungry to maintain.', 'Modern cold washes eliminate scalding sixty-degree energy bills cleanly.'],
    ],
    [
      ['What harsh traditional chemicals did denim mills and laundries rely on for a century?', ['Scalding water, chlorine bleaches, and corrosive caustic baths', 'Olive oil and soap', 'Cold salt water', 'Baking soda'], 0, 'Paragraph 2 cites scalding water, harsh chlorine bleaches, and corrosive caustic baths.'],
      ['Where did biochemists find natural inspiration for enzymes that work efficiently in icy fifteen-degree water?', ['Desert cacti', 'Cold-water Arctic marine organisms', 'Volcanic vents', 'Tropical orchids'], 1, 'Paragraph 2 notes enzymes modeled on cold-water Arctic marine organisms.'],
      ['At what remarkably cool water temperature can modern bio-enzymes lift tough stains?', ['Sixty degrees', 'Forty-five degrees', 'Fifteen degrees Celsius', 'Ninety degrees'], 2, 'Paragraph 2 specifies fifteen degrees Celsius.'],
      ['What dual environmental gain follows swapping hot factory vats for biodegradable catalysts?', ['Brighter neon dyes', 'Faster shipping', 'Heavier jeans', 'Cutting textile water pollution and household heating emissions simultaneously'], 3, 'Paragraph 3 highlights slashing textile water pollution and household carbon emissions simultaneously.'],
    ],
  ],
  [
    'read-sol-a41', 'Why Learning to Distinguish Urgent Noise From Important Craft Transforms Careers', 'C1', 'Strategic Focus', 4,
    [
      'Modern knowledge workplaces flood desks with an intoxicating illusion of momentum: answering forty instant chat pings, polishing slide animations, and triaging calendar tweaks fills eight breathless hours with zero idle seconds — yet leaves December looking strangely indistinguishable from January.',
      'President Dwight Eisenhower’s enduring two-by-two matrix splits daily tasks cleanly across two independent axes: urgency (loud notifications demanding immediate clicks) versus enduring importance (deep strategic writing, relationship stewardship, skill building). Urgent trivialities aggressively crowd out quiet high-value craft whenever both compete inside the same open inbox.',
      'Protecting even the first ninety morning minutes strictly for unhurried important work before opening live chat transforms reactive busyness into rare compounding career impact.',
    ],
    [
      ['intoxicating', '/ɪnˈtɒk.sɪ.keɪ.tɪŋ/', 'adj', 'Deceptively exciting and energizing even while distracting you from deeper purpose.', 'Rapid-fire chat replies create an intoxicating illusion of real progress.'],
      ['triviality', '/ˌtrɪv.iˈæl.ə.ti/', 'noun', 'A minor noisy chore that feels pressing yet changes almost nothing six months later.', 'Urgent trivialities quietly swallow days meant for lasting strategic work.'],
      ['compounding', '/kəmˈpaʊn.dɪŋ/', 'adj', 'Accumulating exponentially in value and influence across months and years.', 'Daily protected craft generates rare compounding career impact.'],
      ['reactive', '/riˈæk.tɪv/', 'adj', 'Responding impulsively to incoming alerts rather than steering proactively.', 'Opening live chat at eight locks whole teams into reactive busyness.'],
    ],
    [
      ['What deceptive daily trap makes frantic knowledge workers feel productive while achieving little lasting growth?', ['Filling eight hours answering instant chat pings and minor tweaks', 'Taking long lunches', 'Reading industry journals', 'Mentoring colleagues'], 0, 'Paragraph 1 cites answering forty instant pings and polishing tweaks for eight breathless hours.'],
      ['Which two independent axes form the classic Eisenhower decision matrix?', ['Cost and speed', 'Urgency (loud notifications) versus enduring importance (high-value craft)', 'Length and color', 'Team size and location'], 1, 'Paragraph 2 contrasts urgency against enduring importance.'],
      ['What simple morning boundary does paragraph 3 recommend to break reactive busyness?', ['Deleting email forever', 'Working weekends', 'Protecting the first ninety morning minutes strictly for important work before opening chat', 'Turning off laptops'], 2, 'Paragraph 3 recommends protecting the first ninety morning minutes before opening live chat.'],
      ['Which three enduring career activities exemplify quiet "important" work in paragraph 2?', ['Checking feeds, filing stubs, and sorting fonts', 'Replying fast only', 'Scheduling coffees', 'Deep strategic writing, relationship stewardship, and skill building'], 3, 'Paragraph 2 lists deep strategic writing, relationship stewardship, and skill building.'],
    ],
  ],
  [
    'read-sol-a42', 'How Peatland Re-Wetting Turns Drained Boglands Back Into Vast Carbon Vaults', 'C2', 'Climate Ecology', 4,
    [
      'Covering barely three percent of Earth’s dry land surface, humble waterlogged peat bogs across Scotland, Finland, Indonesia, and Canada quietly store twice as much organic carbon as every single living forest on the planet combined.',
      'For centuries, farmers and forestry boards dug deep drainage ditches across bogs to graze sheep or harvest garden peat compost. Once oxygen penetrates dried peat moss, millennia of preserved plant matter oxidize steadily into escaping greenhouse gas while dried moors become fiercely vulnerable to smoldering subterranean wildfires.',
      'Fortunately, restoration engineering is refreshingly direct: blocking old drainage channels with simple wooden peat dams raises water tables cleanly within months, halting carbon leaks rapidly while welcoming back rare sundews, curlews, and cloudberry blossoms.',
    ],
    [
      ['waterlogged', '/ˈwɔː.tər.lɒɡd/', 'adj', 'Permanently soaked in cool oxygen-poor water that halts plant decay for millennia.', 'Cool waterlogged peat locks ancient plant carbon away for ten thousand years.'],
      ['oxidize', '/ˈɒk.sɪ.daɪz/', 'verb', 'To react chemically with incoming air, releasing stored organic carbon back into the atmosphere.', 'Drained dry peatlands oxidize continuously until water tables are restored.'],
      ['smoldering', '/ˈsmoʊl.dər.ɪŋ/', 'adj', 'Burning slowly and stubbornly underground with thick smoke even beneath damp moss.', 'Dry drained peat moors face dangerous weeks-long smoldering wildfires.'],
      ['curlew', '/ˈkɜːr.ljuː/', 'noun', 'A graceful long-billed wading moorland bird prized across northern wetlands.', 'Re-wetted Scottish bogs are welcoming nesting curlews back smoothly.'],
    ],
    [
      ['What astonishing global carbon statistic opens paragraph 1?', ['Covering barely 3% of land, peat bogs store twice as much carbon as all Earth’s forests combined', 'Peat covers half of Europe', 'Forests store ten times more than bogs', 'Bogs only exist in Iceland'], 0, 'Paragraph 1 states peatlands cover 3% of land yet store twice the carbon of all forests combined.'],
      ['What happens chemically when drainage ditches dry out waterlogged peat moss?', ['It turns to stone', 'Incoming oxygen oxidizes millennia of organic matter into escaping greenhouse gas', 'It absorbs extra carbon', 'It freezes year-round'], 1, 'Paragraph 2 explains oxygen causes dried peat to oxidize into greenhouse gas.'],
      ['How do conservation engineers restore drained peatlands remarkably cheaply and rapidly?', ['Pumping ocean salt', 'Planting pine rows', 'Blocking old drainage ditches with simple wooden peat dams to raise water tables', 'Covering moors in tarp'], 2, 'Paragraph 3 describes blocking old ditches with simple peat dams to raise water tables within months.'],
      ['Which rare northern bird and wildflower species return as bogs re-wet cleanly?', ['Eagles and cacti', 'Penguins and palms', 'Parrots and orchids', 'Sundews, curlews, and cloudberry blossoms'], 3, 'Paragraph 3 lists rare sundews, curlews, and cloudberry blossoms.'],
    ],
  ],
  [
    'read-sol-a43', 'Why Cross-Cultural Politeness Codes Frequently Misread Silence and Directness', 'C1', 'Intercultural Pragmatics', 4,
    [
      'Two fluent international project partners speaking flawless grammatical English can still leave the exact same Zoom call feeling quietly bruised — not over vocabulary errors, but over invisible cultural rules governing pacing, silence, and directness.',
      'In high-context communicative traditions common across Japan, Finland, and parts of the Mediterranean, holding a two-second thoughtful silence after a colleague’s proposal honors their point carefully, whereas jumping in immediately can feel abrupt. Conversely, in fast-overlap conversational styles familiar across New York or Israel, brisk enthusiastic interjections signal lively engagement, while long pauses can accidentally be misread as cool disapproval.',
      'Fluent global teams make these unspoken norms explicit upfront — agreeing lightly on meeting turn-taking so sincere warmth never gets lost in mismatched conversational rhythms.',
    ],
    [
      ['high-context', '/ˌhaɪˈkɒn.tekst/', 'adj', 'Relying thoughtfully on subtle pacing, pauses, and shared unspoken nuance.', 'High-context colleagues often honor complex points with a calm reflective pause.'],
      ['interjection', '/ˌɪn.tərˈdʒek.ʃən/', 'noun', 'A brief enthusiastic remark chimed in rapidly while a teammate speaks.', 'Brisk interjections signal lively engagement in cooperative-overlap styles.'],
      ['explicit', '/ɪkˈsplɪs.ɪt/', 'adj', 'Stated openly and warmly in plain words rather than left guessed silently.', 'Making turn-taking norms explicit prevents needless cross-cultural bruising.'],
      ['bruised', '/bruːzd/', 'adj', 'Quietly hurt or slightly offended by an unintended tonal mismatch.', 'Mismatched pause lengths can leave respectful peers feeling subtly bruised.'],
    ],
    [
      ['Why can two fluent English speakers still misunderstand each other’s warmth on an international call?', ['Invisible cultural differences in pause length, directness, and turn-taking rhythms', 'Slow internet microphones', 'Spelling differences', 'Time zone math'], 0, 'Paragraph 1 cites invisible cultural rules governing pacing, silence, and directness.'],
      ['How is a thoughtful two-second silence interpreted across traditions like Finland and Japan?', ['As boredom', 'As respectful careful attention honoring the speaker’s point', 'As sharp disagreement', 'As technical lag'], 1, 'Paragraph 2 explains a two-second silence honors a colleague’s point carefully.'],
      ['What do brisk enthusiastic interjections signal in cooperative-overlap styles like New York or Israel?', ['Hostile anger', 'Lack of preparation', 'Warm, lively conversational engagement', 'Ending the call'], 2, 'Paragraph 2 notes brisk interjections signal lively engagement.'],
      ['How do savvy global teams prevent mismatched speaking rhythms from breeding silent friction?', ['Banning video calls', 'Writing formal emails only', 'Hiring translators', 'Discussing and agreeing openly on meeting turn-taking norms upfront'], 3, 'Paragraph 3 advises making unspoken norms explicit upfront.'],
    ],
  ],
  [
    'read-sol-a44', 'How Public Transit Wayfinding Fonts Were Engineered Specifically for Moving Eyes', 'C1', 'Applied Typography', 4,
    [
      'Choosing a typeface for a cozy paperback novel differs fundamentally from designing letters meant to be decoded cleanly at ninety kilometers per hour through wet highway windshields or across steamy underground platforms.',
      'Pioneering typefaces such as Edward Johnston’s 1916 London Underground sans-serif and Margaret Calvert’s iconic British road alphabet solved "halation" — the optical blur where bright reflective letters bleed together at night — by opening wide generous counter spaces inside letters like "e," "a," and "c," lengthening distinct descenders, and spacing characters slightly looser so speeding eyes register whole word silhouettes instantly.',
      'Countless safe lane changes and effortless train transfers happen silently every hour thanks to millimeter-wide curves perfected a century ago by patient typographers.',
    ],
    [
      ['halation', '/həˈleɪ.ʃən/', 'noun', 'An optical halo glow where bright night-lit letters blur together visually.', 'Open letter counters prevent nighttime headlight halation cleanly.'],
      ['counter', '/ˈkaʊn.tər/', 'noun', 'The open interior white space enclosed inside curved letters like "a," "e," or "o."', 'Generous counters keep highway signage crisp in heavy fog.'],
      ['silhouette', '/ˌsɪl.uˈet/', 'noun', 'The unmistakable overall outer outline shape of a familiar lowercase word.', 'Speeding drivers recognize lowercase word silhouettes faster than all-caps blocks.'],
      ['descender', '/dɪˈsen.dər/', 'noun', 'The lower tail dropping cleanly below the baseline in letters like "g," "p," and "y."', 'Distinct descenders prevent "q" and "g" from blurring at high speed.'],
    ],
    [
      ['What optical night-driving problem did pioneering transport typefaces specifically solve?', ['Halation — bright reflective letters blurring together visually in headlights', 'Ink fading in snow', 'Signs rusting quickly', 'Small dashboards'], 0, 'Paragraph 2 defines halation as bright reflective letters bleeding together at night.'],
      ['Which two landmark British transport type designers are honored in paragraph 2?', ['Harry Beck and William Morris', 'Edward Johnston and Margaret Calvert', 'Stewart Brand and Jane Jacobs', 'Eric Gill only'], 1, 'Paragraph 2 honors Edward Johnston (1916 Underground) and Margaret Calvert (road signs).'],
      ['What three geometric design features make road and metro letters instant to read while moving?', ['Thin curly serifs and tight ink', 'All-capital heavy blocks', 'Wide open interior counters, distinct descenders, and looser character spacing', 'Slanted italics'], 2, 'Paragraph 2 lists wide open counters, distinct descenders, and looser spacing.'],
      ['How do moving drivers actually recognize familiar destination names in fractions of a second?', ['Spelling letter by letter', 'Reading sign poles', 'Guessing colors', 'Registering whole word silhouettes instantaneously'], 3, 'Paragraph 2 notes speeding eyes register whole word silhouettes instantly.'],
    ],
  ],
  [
    'read-sol-a45', 'Why Public Seed Vaults Pair Arctic Cold Storage With Living Farm Fields', 'C2', 'Food Security', 4,
    [
      'Carved deep inside permafrost sandstone mountains on Norway’s remote Svalbard archipelago, the Global Seed Vault safeguards over 1.3 million backup crop samples inside minus-eighteen-degree chambers — an extraordinary global insurance policy against war, floods, and catastrophic regional crop blights.',
      'Yet agricultural geneticists emphasize that frozen mountain tunnels can never replace living, evolving farmer fields. A seed sample sealed in 1995 stays frozen cleanly in 1995 biology, whereas pests, fungi, and erratic rainfall patterns mutate relentlessly every single decade.',
      'Genuine global food security therefore depends on a living twin bridge: static permafrost vaults protecting irreplaceable genetic baselines while dynamic community seed networks continuously sow, cross-breed, and adapt heirloom crops alongside shifting climates in real time.',
    ],
    [
      ['permafrost', '/ˈpɜːr.mə.frɒst/', 'noun', 'Permanently frozen Arctic rock and earth providing reliable natural deep cold.', 'Svalbard’s permafrost mountain keeps seed chambers cold even if power fails.'],
      ['blight', '/blaɪt/', 'noun', 'A swift, devastating plant disease capable of wiping out uniform regional harvests.', 'Diverse backup varieties protect harvests against sudden regional blights.'],
      ['erratic', '/ɪˈræt.ɪk/', 'adj', 'Unpredictable and swinging sharply between floods and sudden drought.', 'Field-grown varieties adapt continuously to erratic modern rainfall.'],
      ['static', '/ˈstæt.ɪk/', 'adj', 'Frozen unchanging at one historical snapshot rather than evolving actively.', 'Static cold vaults work best paired with dynamic living farm fields.'],
    ],
    [
      ['Roughly how many backup crop seed samples are currently safeguarded inside Svalbard’s Global Seed Vault?', ['Over 1.3 million samples', 'Ten thousand', 'Fifty thousand', 'Five hundred'], 0, 'Paragraph 1 states over 1.3 million backup crop samples.'],
      ['Why can’t frozen Arctic seed banks alone guarantee permanent agricultural adaptation?', ['Ice cracks tins', 'Frozen seeds stay locked in past biology while pests and weather mutate every decade', 'Vaults fill up fast', 'Seeds lose color'], 1, 'Paragraph 2 notes a 1995 sample stays frozen in 1995 biology while pests and rain mutate relentlessly.'],
      ['At what deep sub-zero temperature do Svalbard’s inner storage chambers operate?', ['Zero degrees', 'Minus five degrees', 'Minus eighteen degrees Celsius', 'Minus eighty degrees'], 2, 'Paragraph 1 cites minus-eighteen-degree chambers.'],
      ['What balanced twin strategy does paragraph 3 identify for enduring global food security?', ['Shipping food globally only', 'Building taller barns', 'Planting one single hybrid', 'Pairing static permafrost backup vaults with dynamic living community farm adaptation'], 3, 'Paragraph 3 highlights pairing static permafrost vaults with dynamic living seed networks.'],
    ],
  ],
  [
    'read-sol-a46', 'The Unseen Engineering Behind Quiet Urban Geothermal District Heating', 'C1', 'Clean Infrastructure', 4,
    [
      'While Reykjavik’s steaming volcanic hot springs rightly capture tourist imagination, geologists are proving that cities sitting nowhere near active volcanoes — including Paris, Munich, and Utrecht — rest atop vast warm sedimentary aquifers barely two kilometers beneath everyday city streets.',
      'District geothermal networks drill crisp paired wells in a closed loop: one pipe draws seventy-degree natural mineral water upward through silent neighborhood heat exchangers that warm radiators across ten thousand flats, while the twin return pipe injects the cooled brine right back into deep porous rock to maintain steady geological pressure indefinitely.',
      'Hidden invisibly beneath corner park sheds with zero rooftop exhaust plumes or winter supply volatility, urban geothermal delivers steady baseload comfort right through century-spanning winters.',
    ],
    [
      ['aquifer', '/ˈæk.wɪ.fər/', 'noun', 'A deep underground layer of water-bearing porous rock holding natural geothermal warmth.', 'Paris heats over two hundred thousand homes from a deep warm limestone aquifer.'],
      ['brine', '/braɪn/', 'noun', 'Naturally mineral-rich warm subterranean water cycled cleanly in a closed geothermal loop.', 'Closed-loop wells reinject cooled mineral brine safely underground.'],
      ['baseload', '/ˈbeɪs.loʊd/', 'noun', 'Steady, continuous round-the-clock heat or power unaffected by calm windless winter nights.', 'Geothermal plants provide calm 24/7 baseload warmth regardless of cloud cover.'],
      ['volatility', '/ˌvɒl.əˈtɪl.ə.ti/', 'noun', 'Unpredictable sharp price swings tied to imported global fuel shocks.', 'Local subsurface heat insulates city households from imported energy volatility.'],
    ],
    [
      ['Which three non-volcanic European cities are cited for tapping deep warm underground aquifers?', ['Paris, Munich, and Utrecht', 'Athens, Naples, and Reykjavik', 'Lisbon, Madrid, and Oslo', 'London and Dublin'], 0, 'Paragraph 1 cites Paris, Munich, and Utrecht.'],
      ['Why does a district geothermal loop always pump cooled brine straight back underground through a twin pipe?', ['To hide noise', 'To sustain steady natural geological pressure indefinitely inside the aquifer', 'To wash streets', 'To generate wind'], 1, 'Paragraph 2 explains reinjecting cooled brine maintains steady geological pressure indefinitely.'],
      ['Roughly how deep beneath city streets do these warm sedimentary aquifers lie?', ['Twenty meters', 'Ten kilometers', 'Barely two kilometers', 'Five hundred meters'], 2, 'Paragraph 1 says barely two kilometers beneath everyday streets.'],
      ['What major comfort and economic advantage does urban geothermal offer during calm cloudy winters?', ['Free appliances', 'Zero radiators', 'Bright roof lights', 'Continuous 24/7 local baseload heat free of exhaust plumes and fuel price volatility'], 3, 'Paragraph 3 notes zero exhaust plumes, zero supply volatility, and steady baseload comfort.'],
    ],
  ],
  [
    'read-sol-a47', 'Why Reading Fiction Widens Social Empathy Beyond Nonfiction Summaries', 'C1', 'Literature & Psychology', 4,
    [
      'Busy executives frequently boast of reading exclusively biographies, market analyses, and productivity handbooks — dismissing novels quietly as pleasant beach escapism that steals hours from practical self-improvement.',
      'Yet social neuroscientists studying "theory of mind" find that literary fiction exercises an irreplaceable practical muscle: stepping directly inside a flawed, contradictory protagonist’s unguarded thoughts trains readers to read subtle emotional subtext, weigh competing motives without hasty caricature, and inhabit viewpoints far removed from their own biography.',
      'Far from frivolous escape, great novels serve as low-risk emotional flight simulators for navigating real human complexity at work, home, and civic life.',
    ],
    [
      ['subtext', '/ˈsʌb.tekst/', 'noun', 'The unspoken emotional meaning lingering subtly beneath polite spoken words.', 'Reading nuanced fiction sharpens sensitivity to real-world conversational subtext.'],
      ['caricature', '/ˈkær.ɪ.kə.tʃʊr/', 'noun', 'A flat, cartoonishly oversimplified stereotype of someone who disagrees with you.', 'Complex novels guard leaders against reducing colleagues to hasty caricatures.'],
      ['frivolous', '/ˈfrɪv.əl.əs/', 'adj', 'Trivial, light, and lacking serious value — an unfair label often pinned on fiction.', 'Cognitive studies show literary reading is anything but frivolous escape.'],
      ['protagonist', '/proʊˈtæɡ.ə.nɪst/', 'noun', 'The central character whose inner dilemmas unfold across a story.', 'Inhabiting a flawed protagonist’s choices deepens everyday empathy cleanly.'],
    ],
    [
      ['How do some ultra-busy professionals unfairly dismiss literary novels?', ['As pleasant beach escapism lacking practical career value', 'As too short', 'As overly mathematical', 'As too technical'], 0, 'Paragraph 1 notes dismissing novels as pleasant beach escapism stealing practical hours.'],
      ['Which cognitive capacity do social neuroscientists find literary fiction uniquely exercises?', ['Speed math', 'Theory of mind — reading emotional subtext and nuanced competing motives', 'Typing speed', 'Visual acuity'], 1, 'Paragraph 2 highlights "theory of mind" — reading subtext and weighing competing motives.'],
      ['What unfair conversational habit does inhabiting complex fictional characters guard against?', ['Speaking politely', 'Taking notes', 'Reducing real people with differing views to flat hasty caricatures', 'Asking questions'], 2, 'Paragraph 2 notes avoiding hasty caricature.'],
      ['What vivid practical metaphor closes paragraph 3 for great novels?', ['Paper maps', 'Quiet mirrors', 'Digital archives', 'Low-risk emotional flight simulators for navigating real human complexity'], 3, 'Paragraph 3 calls great novels low-risk emotional flight simulators.'],
    ],
  ],
  [
    'read-sol-a48', 'How Citizen-Monitored River Sensors Are Restoring Accountability to Shared Watersheds', 'C2', 'Environmental Stewardship', 4,
    [
      'Regulatory water agencies often possess budgets sufficient to test rural river tributaries barely twice a year — a sparse sampling window easily outmaneuvered by sudden midnight industrial discharges or storm-triggered agricultural runoff.',
      'Affordable open-source conductivity, turbidity, and dissolved-oxygen probes deployed by local watershed volunteers — retired chemists, fly-fishers, and high-school science classes — now log live readings every fifteen minutes onto transparent public maps. Sudden chemical spikes trigger automatic verification alerts long before murky plumes vanish downstream.',
      'Paired constructively with municipal engineers rather than adversarial headlines, continuous community monitoring transforms invisible pollution into prompt, verifiable watershed recovery.',
    ],
    [
      ['tributary', '/ˈtrɪb.jə.ter.i/', 'noun', 'A smaller freshwater stream or brook feeding steadily into a larger main river.', 'Volunteer teams monitor fragile headwater tributaries every fifteen minutes.'],
      ['turbidity', '/tɜːrˈbɪd.ə.ti/', 'noun', 'Cloudiness or murky suspended silt inside flowing river water.', 'Sudden turbidity spikes alert rangers to illegal hillside clearing rapidly.'],
      ['adversarial', '/ˌæd.vərˈser.i.əl/', 'adj', 'Hostile and confrontational rather than focused collaboratively on lasting repair.', 'Sharing clean data builds cooperative fixes rather than purely adversarial fights.'],
      ['watershed', '/ˈwɔː.tər.ʃed/', 'noun', 'The entire interconnected valley basin of hills and streams draining into one river.', 'Protecting healthy watersheds begins along tiny upland creeks.'],
    ],
    [
      ['Why do routine official water inspections often miss brief pollution spikes?', ['Tight agency budgets allow testing tributaries barely twice a year', 'Probes fail underwater', 'Rivers flow too slowly', 'Maps stay hidden'], 0, 'Paragraph 1 cites sparse twice-yearly testing easily missed by sudden discharges.'],
      ['How frequently do affordable volunteer open-source river probes log water quality readings?', ['Once a month', 'Every fifteen minutes onto transparent public maps', 'Once a week', 'Only in summer'], 1, 'Paragraph 2 specifies logging live readings every fifteen minutes.'],
      ['Which three everyday community groups are pictured maintaining watershed probes?', ['Bankers, pilots, and chefs', 'Politicians and actors', 'Retired chemists, fly-fishers, and high-school science classes', 'Tourists only'], 2, 'Paragraph 2 lists retired chemists, fly-fishers, and high-school science classes.'],
      ['What three key water-quality indicators do the open-source sensors continuously track?', ['Color, smell, and ice', 'Depth, width, and speed', 'Salt, wind, and waves', 'Conductivity, turbidity, and dissolved oxygen'], 3, 'Paragraph 2 names conductivity, turbidity, and dissolved oxygen.'],
    ],
  ],
];

export const SOLSTICE_ADVANCED_READINGS_B: ReadingPassage[] = ROWS.map(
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
