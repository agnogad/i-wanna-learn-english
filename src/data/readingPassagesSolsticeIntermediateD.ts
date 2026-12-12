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
    'read-sol-i73', 'How Urban Dark-Roof Conversions Slash Summer Apartment Heat', 'B2', 'Climate Solutions', 3,
    [
      'Across sun-baked Mediterranean and North American cities, miles of flat black tar roofs quietly absorb over ninety percent of incoming midday solar energy, heating rooftop surfaces past seventy degrees Celsius and turning top-floor apartments into sweltering ovens.',
      'Simple white reflective elastomeric coatings — long standard across whitewashed Greek island villages — bounce up to eighty-five percent of solar radiation straight back into the sky. Painting a flat apartment roof takes a single weekend crew and immediately drops indoor attic temperatures by four to six degrees.',
      'Scaled across entire city blocks, cool roofs weaken urban heat islands, cut peak air-conditioning strain on electrical grids, and cost a fraction of heavy mechanical retrofits.',
    ],
    [
      ['sweltering', '/ˈswel.tər.ɪŋ/', 'adj', 'Uncomfortably hot and stifling inside unshaded summer rooms.', 'Reflective white roof coats cool sweltering top-floor apartments dramatically.'],
      ['whitewashed', '/ˈwaɪt.wɒʃt/', 'adj', 'Painted bright matte white with traditional lime coatings to reflect intense sun.', 'Whitewashed Aegean roofs perfected passive cooling centuries ago.'],
      ['retrofit', '/ˈret.roʊ.fɪt/', 'noun', 'An energy or comfort upgrade installed onto an existing older building.', 'Cool reflective paint costs a tiny fraction of heavy mechanical retrofits.'],
      ['heat island', '/hiːt ˈaɪ.lənd/', 'phrase', 'An urban zone significantly hotter than surrounding countryside due to dark roofs and asphalt.', 'Citywide white roofs noticeably cool summer urban heat islands.'],
    ],
    [
      ['Roughly how much incoming midday solar energy do dark tar roofs absorb?', ['Over ninety percent', 'Barely ten percent', 'Thirty percent', 'Zero percent'], 0, 'Paragraph 1 states dark tar roofs absorb over ninety percent of incoming solar energy.'],
      ['How much cooler can top-floor rooms feel after a white reflective coating is applied?', ['Half a degree', 'Four to six degrees cooler', 'Twenty degrees', 'No difference'], 1, 'Paragraph 2 cites dropping indoor temperatures by four to six degrees.'],
      ['Which traditional region perfected whitewashed reflective roofs long before modern chemistry?', ['Alpine valleys', 'Nordic fjords', 'Greek island villages', 'Rainforest towns'], 2, 'Paragraph 2 references whitewashed Greek island villages.'],
      ['What citywide electrical benefit occurs when whole neighborhoods adopt cool roofs?', ['Brighter streetlights', 'Faster internet', 'Heavier storms', 'Lower peak air-conditioning strain on regional power grids'], 3, 'Paragraph 3 notes cutting peak air-conditioning strain on electrical grids.'],
    ],
  ],
  [
    'read-sol-i74', 'Why Writing Clear Project Handoffs Saves Colleagues From Holiday Stress', 'B1', 'Team Reliability', 3,
    [
      'Everyone deserves a genuinely disconnected two-week vacation — yet leaving behind vague out-of-office notes like "Ask Sam if anything breaks!" guarantees anxious midnight messages while you are sitting beside the sea.',
      'Dependable teammates draft a crisp one-page handoff brief two days before leaving: active deliverables with direct cloud links, exact backup decision-makers for each client, pending deadlines, and clear instructions on what can calmly wait until you return.',
      'A thirty-minute handoff review on Thursday morning protects teammates from stressful guesswork and lets you switch off completely with a light conscience.',
    ],
    [
      ['handoff', '/ˈhænd.ɒf/', 'noun', 'A clear transfer of active tasks and files to colleagues while you step away.', 'A tidy one-page handoff keeps every project smooth during holidays.'],
      ['deliverable', '/dɪˈlɪv.ər.ə.bəl/', 'noun', 'A specific finished report, design, or item promised to a team or client.', 'List active deliverables with direct links so nobody hunts through folders.'],
      ['conscience', '/ˈkɒn.ʃəns/', 'noun', 'Inner peace of mind knowing you left responsibilities cleanly handled.', 'Thorough preparation lets you unplug with a completely light conscience.'],
      ['pending', '/ˈpen.dɪŋ/', 'adj', 'Currently waiting for a reply, sign-off, or upcoming deadline.', 'Flag every pending invoice due within the next ten days clearly.'],
    ],
    [
      ['What kind of hasty out-of-office note almost guarantees holiday interruptions?', ['Vague notes like "Ask Sam if anything breaks!"', 'Listing direct file links', 'Naming exact backups', 'Reviewing tasks early'], 0, 'Paragraph 1 cites vague notes like "Ask Sam if anything breaks!"'],
      ['How far ahead of vacation does paragraph 2 suggest drafting a crisp one-page handoff?', ['Five minutes before boarding', 'Two days before leaving', 'Two months early', 'After arriving'], 1, 'Paragraph 2 suggests two days before leaving.'],
      ['What thoughtful section saves colleagues from panicking over minor tasks?', ['Extra reading lists', 'Old meeting slides', 'Clear notes on what can calmly wait until you return', 'Personal travel maps'], 2, 'Paragraph 2 highlights clarifying what can calmly wait until your return.'],
      ['How long a Thursday morning review usually settles every question smoothly?', ['Four hours', 'All afternoon', 'One week', 'Thirty minutes'], 3, 'Paragraph 3 mentions a thirty-minute handoff review on Thursday morning.'],
    ],
  ],
  [
    'read-sol-i75', 'How Floating Seagrass Meadows Quietly Shield Coastlines and Store Carbon', 'B2', 'Marine Ecology', 3,
    [
      'Coral reefs and tropical rainforests rightly claim glossy magazine covers, yet shallow underwater meadows of flowering seagrass — quietly swaying along Mediterranean, Baltic, and Pacific bays — rank among Earth’s hardest-working climate ecosystems.',
      'Healthy seagrass blades slow incoming storm waves before they erode sandy beaches, shelter juvenile crabs and seahorses, filter cloudy harbor sediment, and lock carbon deep inside seafloor roots up to thirty times faster per hectare than many terrestrial forests.',
      'Marine restoration volunteers now sew tiny hessian sandbags filled with native seagrass seeds and drop them gently onto scarred anchor beds, watching lush green ribbons return within two calm summers.',
    ],
    [
      ['juvenile', '/ˈdʒuː.və.naɪl/', 'adj', 'Young and still growing safely inside sheltered nursery waters.', 'Underwater seagrass meadows shelter thousands of juvenile fish and crabs.'],
      ['sediment', '/ˈsed.ɪ.mənt/', 'noun', 'Fine suspended mud or sand particles that cloud coastal harbor water.', 'Dense seagrass blades trap floating sediment, keeping bay water crystal clear.'],
      ['terrestrial', '/təˈres.tri.əl/', 'adj', 'Growing on dry land rather than beneath ocean waters.', 'Coastal meadows lock carbon faster per hectare than many terrestrial forests.'],
      ['scarred', '/skɑːrd/', 'adj', 'Damaged or scraped bare by heavy boat anchors or dredging.', 'Volunteers replant scarred harbor floors with native seed bags.'],
    ],
    [
      ['How quickly can seagrass meadows lock carbon per hectare compared with many land forests?', ['Up to thirty times faster', 'Half as fast', 'Only in winter', 'Never'], 0, 'Paragraph 2 states up to thirty times faster per hectare than many terrestrial forests.'],
      ['Which coastal protection service do swaying seagrass blades perform during storms?', ['Warming cold tides', 'Slowing incoming storm waves before they erode sandy beaches', 'Blocking ships', 'Creating salt'], 1, 'Paragraph 2 notes slowing storm waves before they erode beaches.'],
      ['How are volunteers replanting scarred anchor beds underwater?', ['Pouring cement', 'Building metal walls', 'Dropping tiny biodegradable hessian sandbags packed with native seeds', 'Installing bright lights'], 2, 'Paragraph 3 describes tiny hessian sandbags filled with native seagrass seeds.'],
      ['How soon can lush green seagrass ribbons begin returning to restored seabeds?', ['After fifty years', 'After ten winters', 'In two days', 'Within two calm summers'], 3, 'Paragraph 3 says lush green ribbons return within two calm summers.'],
    ],
  ],
  [
    'read-sol-i76', 'Why Learning to Read Nutrition Labels Beyond Front-of-Box Claims Pays Off', 'B1', 'Everyday Health', 3,
    [
      'Bright breakfast cereal cartons and snack bars cheerfully shout "Natural Grains!", "Low Fat!", and "Energy Boost!" across bold front labels — yet flipping the box over often tells a startlingly different story.',
      'Marketing slogans sit on the front, while real nutritional truth lives in two quiet boxes on the back: the ingredient list (ordered strictly from heaviest to lightest) and grams of added sugar per serving. Many "healthy" yogurts and granola bars quietly pack three full teaspoons of syrup right near the top.',
      'Taking ten calm seconds to read the first five ingredients lets shoppers spot honest whole foods effortlessly without falling for shiny health buzzwords.',
    ],
    [
      ['startlingly', '/ˈstɑːr.tlɪŋ.li/', 'adv', 'Surprisingly and noticeably different from first appearances.', 'Checking back labels often reveals startlingly high added syrup.'],
      ['serving', '/ˈsɜːr.vɪŋ/', 'noun', 'The standard portion size listed on a food nutrition panel.', 'Check grams of added sugar per realistic serving rather than tiny samples.'],
      ['slogan', '/ˈsloʊ.ɡən/', 'noun', 'A catchy promotional phrase printed prominently to attract quick buyers.', 'Front-of-box slogans are marketing, while ingredient order shows real content.'],
      ['whole food', '/hoʊl fuːd/', 'phrase', 'Simple, minimally processed ingredients recognizable straight from nature.', 'Oats, almonds, and dried figs make honest whole-food snacks.'],
    ],
    [
      ['How are ingredients strictly ordered on the back of packaged food labels?', ['From heaviest weight to lightest', 'Alphabetically', 'By color', 'From cheapest to dearest'], 0, 'Paragraph 2 explains the ingredient list is ordered strictly from heaviest to lightest.'],
      ['What hidden ingredient often sits near the top of "healthy" snack bars and yogurts?', ['Sea salt', 'Three full teaspoons of added syrup or sugar', 'Fresh mint', 'Olive oil'], 1, 'Paragraph 2 notes many pack three full teaspoons of syrup near the top.'],
      ['How many opening ingredients does paragraph 3 suggest scanning in ten seconds?', ['Every scientific code', 'Only the final line', 'The first five ingredients', 'Just the brand name'], 2, 'Paragraph 3 recommends reading the first five ingredients.'],
      ['Where does marketing live versus real nutritional truth on a cereal box?', ['Truth is on the front', 'Neither side is reliable', 'Inside coupons', 'Marketing sits on the front while nutritional truth lives on the back'], 3, 'Paragraph 2 contrasts front slogans with the two quiet boxes on the back.'],
    ],
  ],
  [
    'read-sol-i77', 'How Regional Night Markets Built Culinary Bridges Across Southeast Asia', 'B2', 'Food & Heritage', 3,
    [
      'Stroll past glowing woks along Penang’s Chulia Street or Singapore’s historic hawker centers, and every steaming plate tells centuries of maritime trade and warm cultural blending.',
      'Malay spice pastes meet Hokkien noodle techniques, South Indian crisp flatbreads sit beside fragrant pandan sweets, and third-generation stall owners often dedicate forty quiet years to perfecting a single signature broth or char kway teow.',
      'UNESCO’s recognition of Singapore’s hawker culture celebrated far more than affordable delicious meals: open communal tables where bankers, taxi drivers, and grandparents share benches embody everyday civic democracy.',
    ],
    [
      ['hawker', '/ˈhɔː.kər/', 'noun', 'A dedicated regional street-food specialist running a small open-air cooking stall.', 'Third-generation hawker chefs often perfect a single beloved noodle recipe.'],
      ['signature', '/ˈsɪɡ.nə.tʃər/', 'adj', 'Most famous, distinctive, and lovingly perfected by one specific cook.', 'His stall serves only one signature prawn broth brewed since dawn.'],
      ['communal', '/kəˈmjuː.nəl/', 'adj', 'Shared openly by every resident regardless of background or income.', 'Open communal tables bring every layer of city life warmly together.'],
      ['embody', '/ɪmˈbɒd.i/', 'verb', 'To express a deep cultural value vividly in everyday living form.', 'Shared neighborhood food halls embody lively civic equality.'],
    ],
    [
      ['Which two renowned culinary cities are featured in paragraph 1?', ['Penang and Singapore', 'Tokyo and Kyoto', 'Rome and Venice', 'Paris and Nice'], 0, 'Paragraph 1 highlights Penang’s Chulia Street and Singapore’s hawker centers.'],
      ['How do many third-generation hawker chefs achieve extraordinary flavor?', ['Offering eighty dishes', 'Dedicating decades to perfecting one single signature dish', 'Hiring giant teams', 'Changing menus daily'], 1, 'Paragraph 2 notes dedicating forty years to perfecting a single signature broth or noodle dish.'],
      ['Which global cultural body formally recognized Singapore’s hawker heritage?', ['The World Bank', 'Olympic Committee', 'UNESCO', 'Maritime Union'], 2, 'Paragraph 3 cites UNESCO’s recognition.'],
      ['What civic value do shared open hawker tables vividly represent?', ['Luxury exclusivity', 'Silent privacy', 'Fast takeout', 'Everyday civic democracy shared across all professions and ages'], 3, 'Paragraph 3 notes communal tables embody everyday civic democracy.'],
    ],
  ],
  [
    'read-sol-i78', 'Why Keeping a Small Home First-Draft Tool Roll Empowers Apartment Renters', 'B1', 'DIY Confidence', 3,
    [
      'Apartment renters rarely need giant red garage chests packed with circular saws, yet owning zero tools means waiting three days for maintenance just to tighten one wobbling dining chair or hang a framed print.',
      'A neat canvas tool roll tucked inside one hall drawer covers ninety percent of everyday flats’ needs: a ratchet screwdriver with interchangeable bits, a steel tape measure, small needle-nose pliers, a mini spirit level, and a pack of removable wall hooks.',
      'Handling small fixes calmly in five minutes saves security deposits, builds practical confidence, and turns any rented flat into a personalized home.',
    ],
    [
      ['wobbling', '/ˈwɒb.lɪŋ/', 'adj', 'Shaking or rocking unsteadily from a loose screw or uneven leg.', 'Two turns of a hex bit steadied the wobbling dining chair immediately.'],
      ['spirit level', '/ˈspɪr.ɪt ˌlev.əl/', 'noun', 'A short bar with a centered liquid bubble tube showing if frames hang perfectly straight.', 'Use a mini spirit level so gallery frames never tilt sideways.'],
      ['interchangeable', '/ˌɪn.tərˈtʃeɪn.dʒə.bəl/', 'adj', 'Easily swapped in and out to fit different screw shapes cleanly.', 'One handle with interchangeable bits replaces six bulky screwdrivers.'],
      ['security deposit', '/sɪˈkjʊr.ə.ti dɪˌpɒz.ɪt/', 'phrase', 'Refundable money held by a landlord to cover wall damage or repairs.', 'Removable picture hooks protect smooth plaster walls and security deposits.'],
    ],
    [
      ['What percentage of everyday apartment fixes can one small canvas tool roll handle?', ['Roughly ninety percent', 'Ten percent', 'Half', 'Only electrical work'], 0, 'Paragraph 2 estimates covering ninety percent of everyday needs.'],
      ['Which small tool keeps framed artwork hanging perfectly straight?', ['Pliers', 'A mini spirit level', 'A hammer', 'Sandpaper'], 1, 'Paragraph 2 includes a mini spirit level.'],
      ['What space-saving feature lets one compact screwdriver handle many bolt shapes?', ['Long handles', 'Heavy wood grips', 'Interchangeable bits', 'Extra paint'], 2, 'Paragraph 2 cites a ratchet screwdriver with interchangeable bits.'],
      ['How do removable wall hooks benefit apartment renters financially?', ['They lower heating bills', 'They cut rent', 'They double shelf width', 'They protect smooth walls and safeguard refundable security deposits'], 3, 'Paragraph 3 notes saving security deposits while personalizing rented flats.'],
    ],
  ],
  [
    'read-sol-i79', 'How Public Transit Quiet Zones Support Neurodivergent Commuters', 'B2', 'Inclusive Design', 3,
    [
      'Fluorescent glare, shrieking station speakers, and overlapping phone videos turn routine train rides into sensory gauntlets for many autistic, migraine-prone, and older commuters.',
      'Forward-thinking transit authorities in Ireland, Japan, and Canada are piloting calm "sensory-friendly" station hours and clearly marked low-stimulation train carriages featuring warm dimmed lighting, acoustic ceiling panels, visual arrival screens replacing sharp buzzers, and peaceful waiting alcoves.',
      'Just like dropped sidewalk curbs originally designed for wheelchairs ended up helping parents with strollers and rolling suitcases too, calmer transit spaces make everyday travel noticeably gentler for every single rider.',
    ],
    [
      ['gauntlet', '/ˈɡɔːnt.lət/', 'noun', 'A stressful exhausting obstacle course endured from start to finish.', 'Harsh speakers and glare make busy terminals a sensory gauntlet.'],
      ['alcove', '/ˈæl.koʊv/', 'noun', 'A quiet recessed seating nook sheltered away from rushing hallway crowds.', 'Waiting inside a warm acoustic alcove lowers pre-boarding stress immediately.'],
      ['migraine-prone', '/ˈmaɪ.ɡreɪn proʊn/', 'adj', 'Easily triggered into painful throbbing headaches by harsh light or shrill noise.', 'Dimmed station lighting relieves migraine-prone passengers immediately.'],
      ['low-stimulation', '/ˌloʊ stɪm.jəˈleɪ.ʃən/', 'adj', 'Designed with gentle light and soft acoustics to prevent sensory overload.', 'Low-stimulation carriages welcome commuters needing quiet focus.'],
    ],
    [
      ['Which three commuter groups especially struggle with harsh glare and loud overlapping noise?', ['Autistic, migraine-prone, and older commuters', 'Only night cyclists', 'Only tourists', 'Train mechanics'], 0, 'Paragraph 1 names autistic, migraine-prone, and older commuters.'],
      ['Which three countries are piloting sensory-friendly transit stations and carriages?', ['Brazil, Italy, and Spain', 'Ireland, Japan, and Canada', 'Greece, Egypt, and Peru', 'Norway and Finland'], 1, 'Paragraph 2 cites Ireland, Japan, and Canada.'],
      ['What gentle visual feature replaces sharp platform buzzers in calm zones?', ['Flashing sirens', 'Paper signs', 'Clear visual arrival screens', 'Megaphones'], 2, 'Paragraph 2 notes visual arrival screens replacing sharp buzzers.'],
      ['What classic inclusive-design example illustrates how accessibility helps everyone?', ['Tall stairs', 'Turnstiles', 'Narrow doors', 'Dropped sidewalk curbs that ended up helping strollers and suitcases too'], 3, 'Paragraph 3 cites dropped sidewalk curbs originally designed for wheelchairs.'],
    ],
  ],
  [
    'read-sol-i80', 'Why Listening to Oral Histories Preserves Neighborhood Memory Better Than Dates', 'B1', 'Local History', 3,
    [
      'Official municipal chronicles neatly list the year a harbor bridge opened or when the old tram line closed, yet dry plaques rarely capture what Saturday bakery queues smelled like or which neighborhood corner hosted summer open-air cinema in 1968.',
      'Community oral-history projects invite local teenagers and librarians to record relaxed forty-minute audio interviews with elderly shoemakers, ferry captains, and retired teachers right on neighborhood benches. Indexed carefully inside free town archives, those lively voices capture local slang, laughter, and resilient warmth.',
      'Listening to a grandparent describe her first bicycle ride across cobblestone lanes makes history feel breathing, intimate, and deeply personal.',
    ],
    [
      ['chronicle', '/ˈkrɒn.ɪ.kəl/', 'noun', 'An official written historical timeline of major public dates and buildings.', 'Official chronicles record dates, while oral histories capture human warmth.'],
      ['plaque', '/plæk/', 'noun', 'A small engraved bronze or stone marker mounted on historic walls.', 'Dry street plaques rarely tell the funny stories locals cherish most.'],
      ['index', '/ˈɪn.deks/', 'verb', 'To organize and label recorded interviews clearly so anyone can search topics easily.', 'Librarians indexed eighty neighborhood voice recordings by street name.'],
      ['resilient', '/rɪˈzɪl.jənt/', 'adj', 'Strong, adaptable, and able to bounce back warmly through tough decades.', 'Elders’ stories shine with resilient humor and neighborly kindness.'],
    ],
    [
      ['What lively everyday memories do official city date plaques usually leave out?', ['What Saturday bakeries smelled like and where summer street cinemas met', 'Exact bridge lengths', 'Mayors’ titles', 'Opening years'], 0, 'Paragraph 1 cites Saturday bakery smells and 1968 open-air street cinema.'],
      ['Who teams up to record relaxed forty-minute audio interviews with local elders?', ['Radio stars', 'Local teenagers and librarians', 'Foreign journalists', 'Architects'], 1, 'Paragraph 2 mentions local teenagers and librarians.'],
      ['Where are the indexed neighborhood voice recordings preserved for everyone to hear?', ['Private bank vaults', 'Paid podcasts', 'Free town digital and public library archives', 'Closed schools'], 2, 'Paragraph 2 states indexed carefully inside free town archives.'],
      ['What charming details besides facts do voice recordings uniquely preserve?', ['Exact tax tables', 'Map borders', 'Weather graphs', 'Local slang, genuine laughter, and resilient warmth'], 3, 'Paragraph 2 notes capturing local slang, laughter, and resilient warmth.'],
    ],
  ],
  [
    'read-sol-i81', 'How Learning One New Skill Slowly Beats Ten Abandoned New Year Resolutions', 'B1', 'Personal Growth', 3,
    [
      'Every January second, millions write heroic lists vowing simultaneously to run marathons, speak fluent Italian, cook every meal from scratch, read sixty books, and wake at five-thirty. By February twelfth, guilt replaces excitement and nearly every goal stalls.',
      'Habit researchers call this "ambition overload." Picking a single meaningful quarter-long theme — say, practicing conversational English twenty minutes daily from January through March — concentrates all your willpower cleanly onto one clear groove until it becomes effortless.',
      'Stacking four steady seasonal skills across one quiet year builds genuine mastery that frantic January lists never touch.',
    ],
    [
      ['vow', '/vaʊ/', 'verb', 'To promise earnestly with big opening enthusiasm.', 'Many people vow to transform five habits overnight on New Year’s Day.'],
      ['stall', '/stɔːl/', 'verb', 'To lose forward speed and stop completely partway through.', 'Overloaded resolutions usually stall cleanly by mid-February.'],
      ['groove', '/ɡruːv/', 'noun', 'A smooth, natural everyday rhythm that requires less effort once formed.', 'Twenty daily minutes builds a steady study groove within three weeks.'],
      ['willpower', '/ˈwɪl.paʊ.ər/', 'noun', 'Limited mental energy needed to start difficult new routines consciously.', 'Focusing willpower on one seasonal skill prevents early exhaustion.'],
    ],
    [
      ['What do habit researchers call trying to overhaul five major habits simultaneously in January?', ['Ambition overload', 'Seasonal pause', 'Goal drift', 'Morning rush'], 0, 'Paragraph 2 names it "ambition overload."'],
      ['By roughly what calendar date do overloaded New Year lists usually stall?', ['December first', 'February twelfth', 'July fourth', 'May first'], 1, 'Paragraph 1 notes by February twelfth guilt replaces excitement.'],
      ['What calmer alternative timeframe does paragraph 2 recommend?', ['One single weekend', 'Five full years', 'One focused quarter-long seasonal theme at a time', 'One hour weekly'], 2, 'Paragraph 2 suggests picking one meaningful quarter-long theme.'],
      ['How many solid new skills can you realistically stack over a calm year with this rhythm?', ['Twenty', 'One half', 'Twelve', 'Four steady seasonal skills'], 3, 'Paragraph 3 highlights stacking four steady seasonal skills across one year.'],
    ],
  ],
  [
    'read-sol-i82', 'Why Traditional Clay Pots Still Outshine Plastic Planters in Warm Climates', 'B1', 'Horticulture', 3,
    [
      'Glossy plastic garden pots are lightweight and cheap, yet on sunny Mediterranean or summer city balconies, sealed synthetic walls bake plant roots mercilessly and trap soggy excess water at the bottom.',
      'Unglazed terracotta clay behaves almost like living skin. Microscopic pores breathe gently across the entire pot wall: excess moisture evaporates cleanly through the clay, cooling tender rosemary and citrus roots naturally while warning gardeners visually the instant dry pale terracotta signals thirst.',
      'Though heavier to carry upstairs once, sturdy fired clay ages gracefully with mossy silver patina and never flakes into microplastics under harsh UV rays.',
    ],
    [
      ['unglazed', '/ʌnˈɡleɪzd/', 'adj', 'Fired natural clay left without shiny glass-like paint so air and water breathe through.', 'Unglazed terracotta keeps Mediterranean herbs happy and rot-free.'],
      ['patina', '/ˈpæt.ɪ.nə/', 'noun', 'A gentle attractive weathered mineral surface developed gracefully with age.', 'Aged clay pots earn a handsome silver-green garden patina.'],
      ['mercilessly', '/ˈmɜːr.sɪ.ləs.li/', 'adv', 'Intensely and harshly without relief.', 'Dark plastic walls bake delicate plant roots mercilessly in July sun.'],
      ['microplastic', '/ˌmaɪ.kroʊˈplæs.tɪk/', 'noun', 'Tiny crumbling synthetic fragments shed as sun degrades old plastic tubs.', 'Natural clay lasts decades without shedding harmful microplastics.'],
    ],
    [
      ['What two problems affect sealed plastic planters on scorching summer balconies?', ['They bake roots mercilessly and trap soggy excess water inside', 'They freeze quickly', 'They float away', 'They drain too fast'], 0, 'Paragraph 1 cites baking roots mercilessly and trapping soggy excess water.'],
      ['How does unglazed terracotta naturally cool roots on hot afternoons?', ['By reflecting moonlight', 'Through gentle evaporation of moisture across microscopic clay pores', 'By absorbing ice', 'By spinning'], 1, 'Paragraph 2 explains excess moisture evaporates through microscopic pores, cooling roots.'],
      ['What helpful visual cue tells gardeners a terracotta pot needs watering?', ['It starts buzzing', 'It cracks loudly', 'Its clay color turns noticeably pale and dry', 'Leaves turn blue'], 2, 'Paragraph 2 notes dry pale terracotta visually signals thirst.'],
      ['What long-term environmental advantage does fired clay hold over cheap plastic?', ['Lighter weight', 'Brighter neon colors', 'Zero soil needed', 'It never flakes into microplastics under harsh UV sunlight'], 3, 'Paragraph 3 concludes clay never flakes into microplastics under UV rays.'],
    ],
  ],
  [
    'read-sol-i83', 'How Restoring Quiet Alleyways Reinvents Dense Historic Districts', 'B2', 'Urban Renewal', 3,
    [
      'In densely built historic centers from Melbourne and Kyoto to Istanbul’s Karaköy, narrow service lanes tucked behind main commercial boulevards were once lined strictly with overflowing dumpsters and delivery vans.',
      'Smart neighborhood associations discovered that simply moving trash pickups to scheduled dawn windows, repaving cobblestones level, stringing warm overhead café lights, and inviting tiny independent printmakers, roasteries, and tailors into ground-floor doors turned dead back alleys into the city’s most treasured walking streets.',
      'Intimate three-meter-wide lanes naturally shade passersby from summer heat and let small creative artisans thrive at rents far below main-street retail chains.',
    ],
    [
      ['dumpster', '/ˈdʌmp.stər/', 'noun', 'A large heavy metal street trash container.', 'Moving commercial dumpsters to dawn windows transformed the back lane.'],
      ['roastery', '/ˈroʊ.stər.i/', 'noun', 'A small neighborhood workshop roasting fresh craft coffee beans.', 'A tiny specialty roastery opened right beside the stone archway.'],
      ['intimate', '/ˈɪn.tɪ.mət/', 'adj', 'Human-scaled, cozy, and pleasantly sheltered rather than vast and windy.', 'Narrow intimate lanes shelter walkers from both sun and loud traffic.'],
      ['ground-floor', '/ˌɡraʊndˈflɔːr/', 'adj', 'Opening directly onto the street level so passersby step right in.', 'Lively ground-floor workshops breathe warmth into quiet side alleys.'],
    ],
    [
      ['Which three global urban areas are cited for revitalizing narrow back alleys?', ['Melbourne, Kyoto, and Istanbul’s Karaköy', 'Paris, Rome, and Oslo', 'Cairo, Lima, and Dallas', 'Vienna and Bern'], 0, 'Paragraph 1 names Melbourne, Kyoto, and Istanbul’s Karaköy.'],
      ['What practical logistics change cleared smelly clutter from service lanes?', ['Banning deliveries', 'Moving trash pickups cleanly to scheduled dawn windows', 'Building tall fences', 'Closing shops'], 1, 'Paragraph 2 cites moving trash pickups to scheduled dawn windows.'],
      ['Why can independent printmakers and tailors afford narrow side alleys?', ['Free city utilities', 'Zero taxes', 'Rents stay far lower than glossy main-street retail chains', 'No doors needed'], 2, 'Paragraph 3 notes rents stay far below main-street retail chains.'],
      ['What pleasant summer microclimate benefit do narrow three-meter lanes provide?', ['Cooler ocean waves', 'Snow drifts', 'Faster breezes only', 'Natural shade shielding pedestrians from intense summer sun'], 3, 'Paragraph 3 highlights naturally shading passersby from summer heat.'],
    ],
  ],
  [
    'read-sol-i84', 'Why Recording Short Weekly Voice Reflections Boosts Spoken Fluency', 'B1', 'Speaking Confidence', 3,
    [
      'Many self-taught English learners living in non-English-speaking cities struggle to find daily conversation partners, assuming spoken fluency must wait until they move abroad.',
      'A surprisingly effective solo technique takes barely three minutes every evening: open your phone’s basic voice recorder and describe one genuine highlight from your day — a great film, a puzzling recipe, or a conversation on the tram — completely unscripted without stopping for perfect grammar.',
      'Listening back once a month reveals something deeply encouraging: hesitation pauses shrink noticeably, natural connectors like "on the other hand" flow automatically, and your own spoken voice starts sounding genuinely comfortable.',
    ],
    [
      ['unscripted', '/ʌnˈskrɪp.tɪd/', 'adj', 'Spoken naturally off the cuff without reading prepared sentences.', 'Two unscripted minutes daily train fast real-time word retrieval.'],
      ['connector', '/kəˈnek.tər/', 'noun', 'A smooth linking phrase like "meanwhile" or "on the other hand."', 'Natural connectors glue everyday spoken stories together gracefully.'],
      ['hesitation', '/ˌhez.ɪˈteɪ.ʃən/', 'noun', 'A nervous pause while searching mentally for the next word.', 'Monthly playback shows hesitation pauses shrinking week by week.'],
      ['highlight', '/ˈhaɪ.laɪt/', 'noun', 'The most enjoyable, funny, or memorable moment of your day.', 'Summarizing one daily highlight keeps solo speaking fresh and real.'],
    ],
    [
      ['What obstacle makes solo English learners think fluency must wait?', ['Difficulty finding daily live conversation partners locally', 'Lack of textbooks', 'Short days', 'Expensive notebooks'], 0, 'Paragraph 1 cites struggling to find daily conversation partners locally.'],
      ['How long a daily unscripted voice note does paragraph 2 recommend?', ['Forty minutes', 'Barely three minutes every evening', 'Half an hour', 'Ten seconds'], 1, 'Paragraph 2 suggests barely three minutes every evening.'],
      ['Should you pause and restart whenever you make a tiny grammar slip?', ['Yes, restart every time', 'Write a script first', 'No — keep talking unscripted without stopping for perfection', 'Whisper slowly'], 2, 'Paragraph 2 advises speaking completely unscripted without stopping for perfect grammar.'],
      ['What encouraging progress becomes obvious when listening back once a month?', ['Voice volume drops', 'Accents vanish completely', 'Stories get shorter', 'Hesitation pauses shrink and natural connectors flow automatically'], 3, 'Paragraph 3 notes shrinking hesitation pauses and automatic natural connectors.'],
    ],
  ],
  [
    'read-sol-i85', 'How Floating Solar Canals Save Both Land and Precious Drinking Water', 'B2', 'Clean Energy', 3,
    [
      'Covering sunny open farmland with sprawling solar arrays sometimes triggers tension between food growers and clean-energy planners. In India’s Gujarat state and California’s Central Valley, engineers tested a remarkably clever third space: mounting solar panels cleanly over existing concrete irrigation canals.',
      'The pairing creates a genuine win-win physics loop. Shaded canal water below loses far less precious drinking and crop moisture to scorching summer evaporation, while cool moving water gently lowers panel temperatures above, lifting solar electricity output by up to five percent.',
      'Using infrastructure corridors already cleared and wired avoids disturbing wild habitats while stretching scarce dry-season water miles farther downstream.',
    ],
    [
      ['evaporation', '/ɪˌvæp.əˈreɪ.ʃən/', 'noun', 'Water turning into invisible vapor and escaping into dry hot air.', 'Solar canal roofs prevent millions of liters of summer evaporation.'],
      ['win-win', '/ˌwɪnˈwɪn/', 'adj', 'Benefiting both connected systems simultaneously with zero trade-off.', 'Shading canals with solar panels creates a clean physical win-win.'],
      ['array', '/əˈreɪ/', 'noun', 'A neatly aligned row of photovoltaic solar panels generating power.', 'Canopy solar arrays fit neatly across existing concrete canal walls.'],
      ['scarce', '/skers/', 'adj', 'Limited and precious during dry hot growing seasons.', 'Protecting scarce irrigation water helps valley orchards thrive.'],
    ],
    [
      ['What land-use tension do canal-top solar projects gracefully avoid?', ['Competing with productive open farmland or wild habitats', 'Blocking shipping lanes', 'Cooling oceans', 'Slowing trains'], 0, 'Paragraphs 1 and 3 highlight avoiding conflict with open farmland and wild habitats.'],
      ['Which two sunny regions are cited for pioneering solar-covered irrigation canals?', ['Norway and Chile', 'India’s Gujarat state and California’s Central Valley', 'Scotland and Ireland', 'Japan and Korea'], 1, 'Paragraph 1 names Gujarat in India and California’s Central Valley.'],
      ['How does cool flowing canal water directly improve the solar panels overhead?', ['By washing glass', 'By spinning turbines', 'By lowering panel temperatures and lifting electricity output up to five percent', 'By reflecting wind'], 2, 'Paragraph 2 explains cool water lowers panel temperature and boosts output up to five percent.'],
      ['What huge agricultural benefit happens in the shaded canal water below?', ['Water freezes', 'Fish double overnight', 'Canals widen', 'Far less precious water vanishes to scorching summer evaporation'], 3, 'Paragraph 2 notes losing far less water to scorching summer evaporation.'],
    ],
  ],
  [
    'read-sol-i86', 'Why Public Tool-Repair Manuals Matter More Than Flashy Product Ads', 'B1', 'Consumer Literacy', 3,
    [
      'Glossy appliance ads show sleek espresso makers and blenders gleaming inside minimalist sunlit kitchens, yet rarely mention whether a simple rubber gasket or power switch can actually be replaced three years later.',
      'Thoughtful shoppers now run a crisp thirty-second durability test before buying any kitchen or household machine: search the exact model number plus "spare parts diagram." Brands proud of honest engineering publish clear exploded diagrams and stock affordable replacement gaskets right online.',
      'Rewarding transparent makers saves households hundreds of dollars in early replacements and sends an unmistakable market vote against throwaway design.',
    ],
    [
      ['gasket', '/ˈɡæs.kɪt/', 'noun', 'A replaceable flexible rubber sealing ring inside coffee makers or pressure pots.', 'Replacing a four-dollar rubber gasket restores tight espresso pressure cleanly.'],
      ['exploded diagram', '/ɪkˈsploʊ.dɪd ˈdaɪ.ə.ɡræm/', 'phrase', 'A clear technical drawing displaying every inner part separated neatly with numbers.', 'An exploded diagram proves a maker truly expects owners to maintain its gear.'],
      ['throwaway', '/ˈθroʊ.ə.weɪ/', 'adj', 'Cheaply built to be discarded as soon as one minor part wears out.', 'Checking spare-part lists pushes companies away from throwaway design.'],
      ['transparent', '/trænˈspær.ənt/', 'adj', 'Open, honest, and helpful in sharing real repair information.', 'Transparent appliance makers build fierce multi-decade customer loyalty.'],
    ],
    [
      ['What crisp thirty-second check should buyers run before purchasing a kitchen appliance?', ['Search the exact model number plus "spare parts diagram"', 'Watch ten flashy commercials', 'Check box weight only', 'Ask social influencers'], 0, 'Paragraph 2 recommends searching the model number plus "spare parts diagram."'],
      ['What tiny affordable wearable part is mentioned as keeping espresso makers working for years?', ['A steel boiler', 'A replaceable rubber gasket', 'A glass screen', 'A wooden lid'], 1, 'Paragraphs 1 and 2 highlight a simple rubber gasket.'],
      ['What does publishing clear exploded parts drawings signal about a manufacturer?', ['The machine breaks constantly', 'Parts are expensive', 'Honest engineering built to be maintained rather than discarded', 'Warranty is void'], 2, 'Paragraph 2 notes brands proud of honest engineering publish exploded diagrams.'],
      ['What broader message do shoppers send when choosing transparent repairable brands?', ['Lower ad budgets', 'Smaller kitchens', 'Simpler packaging', 'An unmistakable market vote against throwaway design'], 3, 'Paragraph 3 states it sends an unmistakable vote against throwaway design.'],
    ],
  ],
  [
    'read-sol-i87', 'How Neighborhood Story Walks Get Reluctant Young Readers Excited', 'B1', 'Education', 3,
    [
      'Sitting quietly on carpet squares indoors does not suit every energetic seven-year-old learning to read. Public libraries across Vermont, Scotland, and Australia found a joyous way to blend reading straight into fresh park air: the StoryWalk.',
      'Laminated pages from an illustrated children’s picture book are mounted sequentially atop twenty low wooden signposts winding along a gentle park meadow trail. Kids jog eagerly ahead to the next wooden stand to discover what happens to the fox or sailboat next, reading sentences aloud with parents as they move.',
      'Linking literacy with playful outdoor movement transforms reading from a quiet desk task into an unforgettable Saturday adventure.',
    ],
    [
      ['reluctant', '/rɪˈlʌk.tənt/', 'adj', 'Hesitant or not yet eager to sit down for traditional reading.', 'Outdoor StoryWalks spark joyful curiosity in reluctant young readers.'],
      ['laminated', '/ˈlæm.ɪ.neɪ.tɪd/', 'adj', 'Sealed inside clear waterproof film to withstand rain and sun outdoors.', 'Laminated book pages stay crisp right through autumn showers.'],
      ['sequentially', '/sɪˈkwen.ʃəl.i/', 'adv', 'Arranged neatly in page-by-page story order along a walking path.', 'Twenty wooden stands display the story sequentially across the meadow.'],
      ['literacy', '/ˈlɪt.ər.ə.si/', 'noun', 'Confident reading and storytelling skill nurtured early in childhood.', 'Blending movement with books builds joyful lifelong literacy.'],
    ],
    [
      ['How does a park StoryWalk display a children’s picture book outdoors?', ['Laminated pages mounted sequentially atop wooden trail signposts', 'Projected onto clouds', 'Played on speakers', 'Painted on benches'], 0, 'Paragraph 2 describes laminated pages mounted sequentially atop twenty low wooden signposts.'],
      ['Which three places are mentioned as embracing StoryWalk park trails?', ['Japan, Brazil, and Egypt', 'Vermont, Scotland, and Australia', 'Italy, Greece, and Peru', 'Norway and Finland'], 1, 'Paragraph 1 names Vermont, Scotland, and Australia.'],
      ['What motivates energetic kids to keep reading eagerly from stand to stand?', ['Gold medals', 'Candy prizes', 'Jogging ahead to discover what happens next in the story', 'Timed quizzes'], 2, 'Paragraph 2 notes kids jog eagerly ahead to discover what happens next.'],
      ['What core shift makes StoryWalks work so well for active seven-year-olds?', ['Shorter sentences', 'Bigger print', 'Indoor snacks', 'Blending literacy with playful outdoor movement instead of desk sitting'], 3, 'Paragraph 3 says linking literacy with playful outdoor movement transforms reading into adventure.'],
    ],
  ],
  [
    'read-sol-i88', 'Why Keeping a Small "Done List" Boosts Morale Better Than Endless To-Dos', 'B1', 'Productivity', 3,
    [
      'Ordinary to-do lists carry a quiet psychological trap: no matter how steadily you work from nine to five, new tasks keep landing at the bottom faster than you cross old ones off, leaving you feeling perpetually behind.',
      'Keeping a simple parallel "Done List" — jotting down every genuine step you actually completed, including unplanned fires put out and helpful peer reviews — flips your closing perspective cleanly.',
      'Scanning eight real finished contributions at five-fifteen gives your brain honest closure, steadies motivation for tomorrow, and silences that nagging voice insisting you did not do enough.',
    ],
    [
      ['perpetually', '/pərˈpetʃ.u.ə.li/', 'adv', 'Constantly, endlessly, without ever feeling caught up.', 'Infinite task lists leave diligent workers feeling perpetually behind.'],
      ['morale', '/məˈræl/', 'noun', 'Cheerful confidence, energy, and pride in steady daily progress.', 'Logging real completed wins lifts end-of-week morale noticeably.'],
      ['closure', '/ˈkloʊ.ʒər/', 'noun', 'A clean satisfying sense that today’s chapter is solidly finished.', 'Reviewing a Done List delivers honest closure before logging off.'],
      ['nagging', '/ˈnæɡ.ɪŋ/', 'adj', 'Quietly persistent and faintly stressful in the back of your mind.', 'Concrete wins quiet that nagging doubt about whether you worked hard enough.'],
    ],
    [
      ['What subtle psychological trap hides inside standard infinite to-do lists?', ['New tasks arrive constantly at the bottom, making you feel perpetually behind', 'Paper runs out', 'Ink smudges', 'Lists get too short'], 0, 'Paragraph 1 notes new tasks land faster than old ones finish, leaving you perpetually behind.'],
      ['What valuable unplanned work belongs on a parallel "Done List"?', ['Future wishes', 'Unplanned fires put out and helpful peer reviews', 'Weekend movies', 'Shopping ads'], 1, 'Paragraph 2 includes unplanned fires put out and helpful peer reviews.'],
      ['When does scanning your eight finished wins deliver its strongest payoff?', ['At sunrise', 'During lunch', 'At five-fifteen before closing the workday', 'On Sunday midnight'], 2, 'Paragraph 3 cites scanning eight finished contributions at five-fifteen.'],
      ['What mental gift does honest end-of-day closure give for tomorrow?', ['More tasks', 'Longer hours', 'Fewer meetings', 'Steadier motivation and freedom from nagging self-doubt'], 3, 'Paragraph 3 highlights steadying motivation and silencing nagging doubt.'],
    ],
  ],
  [
    'read-sol-i89', 'How Traditional Dry-Stone Walls Shelter Wildlife Across Rural Hillsides', 'B2', 'Heritage & Ecology', 3,
    [
      'Winding for thousands of kilometers across Yorkshire dales, Dalmatian islands, and Aegean olive terraces, dry-stone walls stand proudly for centuries without a single trowel of cement mortar holding them upright.',
      'Master wallers fit local limestone blocks purely by gravity, friction, and crisp interlocking geometry, tilting top coping stones tightly so frost heaves flex smoothly rather than snapping solid concrete. Even better, thousands of tiny shadowed crevices between unmortared stones act like miniature apartment towers for sun-warming lizards, nesting wrens, wild thyme, and native bumblebees.',
      'UNESCO’s protection of dry-stone craft honors a rare human structure that literally enriches hillside biodiversity rather than sealing earth under lifeless gray concrete.',
    ],
    [
      ['mortar', '/ˈmɔːr.tər/', 'noun', 'Cement paste used to glue modern bricks together rigidly.', 'Dry-stone walls stand firm for centuries without cement mortar.'],
      ['crevice', '/ˈkrev.ɪs/', 'noun', 'A narrow sheltered nook between fitted natural stones.', 'Tiny stone crevices house basking lizards and wild nesting bees.'],
      ['frost heave', '/frɒst hiːv/', 'phrase', 'Winter ground expansion caused when wet soil freezes and pushes upward.', 'Flexible dry-stone courses survive winter frost heave without cracking.'],
      ['interlocking', '/ˌɪn.tərˈlɒk.ɪŋ/', 'adj', 'Fitted snugly against neighboring stones like a three-dimensional puzzle.', 'Interlocking limestone geometry stays stable through mountain gales.'],
    ],
    [
      ['What holds historic dry-stone hillside walls standing solidly for centuries without cement?', ['Gravity, friction, and crisp interlocking stone geometry', 'Hidden steel pins', 'Tree glue', 'Iron wire'], 0, 'Paragraph 2 credits gravity, friction, and crisp interlocking geometry.'],
      ['Why do unmortared dry-stone walls resist winter frost heave better than rigid concrete?', ['They melt ice', 'Loose interlocking stones flex gently rather than cracking solid', 'They stay indoors', 'They weigh nothing'], 1, 'Paragraph 2 explains dry-stone courses flex smoothly rather than snapping rigid concrete.'],
      ['Which wildlife residents shelter inside the tiny unmortared stone crevices?', ['Deer and bears', 'Frogs and ducks', 'Sun-warming lizards, nesting wrens, wild thyme, and native bumblebees', 'Mountain goats'], 2, 'Paragraph 2 names lizards, nesting wrens, wild thyme, and native bumblebees.'],
      ['Which three iconic landscapes open paragraph 1?', ['Arctic tundra and deserts', 'Prairies and swamps', 'Jungle deltas', 'Yorkshire dales, Dalmatian islands, and Aegean olive terraces'], 3, 'Paragraph 1 lists Yorkshire dales, Dalmatian islands, and Aegean olive terraces.'],
    ],
  ],
  [
    'read-sol-i90', 'Why Listening to Instrumental Film Scores Can Elevate Evening Study', 'B1', 'Study Environment', 3,
    [
      'Complete dead silence in a tiny studio flat can paradoxically amplify every distant refrigerator hum and upstairs footstep, pulling attention straight off grammar exercises.',
      'Classic orchestral film and video-game soundtracks are crafted specifically by composers to sustain steady emotional momentum while keeping listeners deeply focused on unfolding tasks without distracting sung lyrics. Think of gentle solo piano suites, warm cello motifs, or serene ambient woodwinds.',
      'Curating one dedicated forty-five-minute study soundtrack creates a subtle Pavlovian anchor: the instant track one starts softly, your mind recognizes it is focus hour.',
    ],
    [
      ['paradoxically', '/ˌpær.əˈdɒk.sɪ.kli/', 'adv', 'In a surprising way that seems opposite to common expectation.', 'Total silence can paradoxically make tiny fridge hums feel louder.'],
      ['motif', '/moʊˈtiːf/', 'noun', 'A recurring gentle musical phrase weaving calmly through a score.', 'Warm cello motifs keep study energy smooth without jarring surprises.'],
      ['sustain', '/səˈsteɪn/', 'verb', 'To keep focus or steady momentum flowing gently over time.', 'Game soundtracks are specifically composed to sustain steady flow.'],
      ['curate', '/kjʊˈreɪt/', 'verb', 'To assemble a clean, intentional playlist carefully tailored to one purpose.', 'Curate one dedicated forty-five-minute album strictly for English study.'],
    ],
    [
      ['Why can total dead silence sometimes hurt concentration inside an apartment?', ['It makes tiny household hums and footsteps stand out sharply', 'It causes drowsiness instantly', 'Books feel heavier', 'Lamps flicker'], 0, 'Paragraph 1 notes dead silence paradoxically amplifies fridge hums and footsteps.'],
      ['Why are video-game and orchestral film scores uniquely well suited for study?', ['They have loud choruses', 'Composers craft them to sustain focus and flow without distracting lyrics', 'They last five seconds', 'They change volume wildly'], 1, 'Paragraph 2 explains they are composed to sustain steady momentum without distracting lyrics.'],
      ['How long a dedicated playlist does paragraph 3 recommend curating?', ['Ten minutes', 'Six hours', 'Forty-five minutes', 'Two hours'], 2, 'Paragraph 3 suggests one dedicated forty-five-minute study soundtrack.'],
      ['What psychological benefit happens when you always play the same playlist exclusively for study?', ['You memorize sheet music', 'Speakers last longer', 'Pages turn faster', 'Track one becomes an instant mental cue signaling focus hour'], 3, 'Paragraph 3 calls it a Pavlovian anchor signaling focus hour immediately.'],
    ],
  ],
  [
    'read-sol-i91', 'How Coastal Oyster Reefs Act as Living Water Filters and Storm Buffers', 'B2', 'Marine Restoration', 3,
    [
      'Two centuries ago, towering wild oyster reefs lined Atlantic and European estuaries so thickly that sailing captains charted them carefully on navigation maps. Overharvesting and industrial silt nearly erased those living barriers within four generations.',
      'Today, projects like New York Harbor’s Billion Oyster Project collect empty oyster shells from local restaurants, cure them cleanly outdoors, seed them with millions of microscopic larvae, and return living reef cages straight into urban bays. One single adult oyster quietly filters up to two hundred liters of cloudy harbor water every single day.',
      'As living reefs knit back together across muddy seafloors, sunlight reaches deeper water again, striped bass return to hunt, and jagged reef ridges blunt fierce autumn storm surges before they slam waterfront neighborhoods.',
    ],
    [
      ['estuary', '/ˈes.tʃu.er.i/', 'noun', 'The wide tidal mouth where a freshwater river meets salty ocean tides.', 'Healthy oyster beds once anchored nearly every Atlantic estuary.'],
      ['larvae', '/ˈlɑːr.viː/', 'noun', 'Tiny newborn shellfish that settle cleanly onto recycled shells to grow.', 'Hatcheries attach millions of oyster larvae onto cured restaurant shells.'],
      ['blunt', '/blʌnt/', 'verb', 'To soften and reduce the destructive punch of incoming storm waves.', 'Living reef ridges blunt dangerous coastal storm surges naturally.'],
      ['silt', '/sɪlt/', 'noun', 'Fine murky soil washed off cities and farms into tidal harbors.', 'Filtering oysters clear heavy silt so sunlight reaches seafloors again.'],
    ],
    [
      ['Up to how much cloudy harbor water can one single adult oyster filter daily?', ['Two hundred liters', 'Two cups', 'Five liters', 'Fifty drops'], 0, 'Paragraph 2 states one adult oyster filters up to two hundred liters daily.'],
      ['Where do New York’s restoration teams source empty shells for seeding new oyster larvae?', ['From mountain quarries', 'Collected directly from local restaurants', 'Imported factories', 'Plastic molds'], 1, 'Paragraph 2 explains collecting empty shells from local restaurants.'],
      ['What two historical forces nearly erased wild harbor oyster reefs?', ['Cold winters and whales', 'Tides and wind', 'Overharvesting and industrial silt', 'Bridge building only'], 2, 'Paragraph 1 cites overharvesting and industrial silt.'],
      ['Besides cleaner water and returning fish, how do restored reefs shield coastal towns?', ['By warming winter air', 'By generating power', 'By raising beaches', 'By blunting fierce autumn storm surges before they hit waterfronts'], 3, 'Paragraph 3 notes reef ridges blunt fierce storm surges.'],
    ],
  ],
  [
    'read-sol-i92', 'Why Writing Clear Agendas Turns Awkward One-on-One Check-Ins Into Growth Tools', 'B1', 'Career Communication', 3,
    [
      'Many weekly manager one-on-one meetings drift awkwardly into ten minutes of hurried status recitals — "I finished report A, now starting B" — wasting rare private time on updates that already live neatly inside shared task boards.',
      'Treating a one-on-one as the employee’s own shared document transforms the whole conversation. Adding three thoughtful topics twenty-four hours ahead — one tricky blocker needing advice, one skill you want stretch experience in, and one honest feedback check — turns routine check-ins into genuine career mentoring.',
      'Managers arrive prepared to unlock doors instead of guessing how to help, and employees gain clear ownership over their own growth path.',
    ],
    [
      ['recital', '/rɪˈsaɪ.təl/', 'noun', 'A dry repetitive list of completed chores that adds little insight.', 'Skip dry task recitals when updates already sit on shared boards.'],
      ['blocker', '/ˈblɒk.ər/', 'noun', 'A stubborn snag or decision delay slowing down project progress.', 'Use one-on-one time to untangle tricky blockers together.'],
      ['stretch', '/stretʃ/', 'adj', 'Challenging slightly beyond your current comfort zone to build fresh skill.', 'Ask openly for one stretch assignment that builds presentation poise.'],
      ['ownership', '/ˈoʊ.nər.ʃɪp/', 'noun', 'Proactive calm responsibility for steering your own learning and goals.', 'Bringing a short agenda shows thoughtful career ownership.'],
    ],
    [
      ['Why is reciting a list of finished tasks a poor use of weekly one-on-one meetings?', ['Routine status updates already live neatly inside shared task boards', 'Managers hate listening', 'Meetings are too long', 'Tasks vanish'], 0, 'Paragraph 1 notes status updates already live neatly on shared task boards.'],
      ['How far ahead should employees add three topics to the shared agenda document?', ['Five minutes after starting', 'Twenty-four hours ahead', 'One month ahead', 'Never'], 1, 'Paragraph 2 suggests twenty-four hours ahead.'],
      ['Which three topic types turn routine check-ins into genuine career mentoring?', ['Lunch menus, news, and weather', 'Complaints only', 'One tricky blocker, one desired stretch skill, and one honest feedback check', 'Budget spreadsheets only'], 2, 'Paragraph 2 lists a blocker, a stretch skill, and an honest feedback check.'],
      ['How does seeing topics a day early help your manager?', ['Lets them cancel early', 'Shortens salaries', 'Adds paperwork', 'Allows them to arrive prepared to genuinely advise and unlock doors'], 3, 'Paragraph 3 says managers arrive prepared to unlock doors rather than guessing.'],
    ],
  ],
  [
    'read-sol-i93', 'How Urban Cargo Bikes Are Quietly Replacing Delivery Vans Downtown', 'B2', 'Green Logistics', 3,
    [
      'Narrow medieval quarters in Amsterdam, Paris, and Copenhagen were never built for ten-meter diesel delivery trucks double-parking across crosswalks while engines idle beside sidewalk cafés.',
      'Electric pedal-assist cargo trikes carrying up to two hundred fifty kilograms of neatly stacked parcels now zip smoothly from edge-of-town micro-hubs straight through bike lanes right to customer doors. Studies across London and Berlin confirm cargo bikes actually complete dense central parcel routes up to sixty percent faster than vans stuck in bumper-to-bumper gridlock.',
      'Fewer giant trucks squeezing down residential alleys mean quieter streets, cleaner air for children walking to school, and safer sightlines at every corner.',
    ],
    [
      ['idle', '/ˈaɪ.dəl/', 'verb', 'To leave a noisy diesel engine running continuously while parked still.', 'Double-parked vans idling outside bakeries pollute narrow lanes rapidly.'],
      ['micro-hub', '/ˈmaɪ.kroʊ hʌb/', 'noun', 'A compact urban transfer station where big freight shifts onto nimble cargo bikes.', 'Parcels arrive overnight at edge-of-town micro-hubs for clean morning rounds.'],
      ['sightline', '/ˈsaɪt.laɪn/', 'noun', 'A clear unobstructed line of vision at street corners for pedestrians and cyclists.', 'Removing parked box trucks restores safe corner sightlines for kids.'],
      ['pedal-assist', '/ˈped.əl əˈsɪst/', 'adj', 'Boosted smoothly by a quiet electric battery motor whenever a rider pedals.', 'Pedal-assist cargo trikes climb bridges effortlessly with heavy crates.'],
    ],
    [
      ['How much cargo weight can modern electric delivery trikes comfortably carry?', ['Up to two hundred fifty kilograms', 'Ten kilograms', 'Five tons', 'Twenty pounds'], 0, 'Paragraph 2 states up to two hundred fifty kilograms.'],
      ['How much faster can cargo bikes complete dense downtown parcel loops compared with vans?', ['Ten percent slower', 'Up to sixty percent faster', 'Identical speed', 'Twice as slow'], 1, 'Paragraph 2 cites completing central routes up to sixty percent faster than vans.'],
      ['Where do bulk highway shipments transfer neatly onto electric cargo trikes?', ['Inside living rooms', 'At sea ports only', 'At compact edge-of-town micro-hubs', 'On highway medians'], 2, 'Paragraph 2 mentions edge-of-town micro-hubs.'],
      ['What safety improvement do children walking to school gain when big vans leave narrow lanes?', ['Longer school bells', 'Higher curbs', 'Faster traffic', 'Cleaner air and clearer, safer corner sightlines'], 3, 'Paragraph 3 notes quieter streets, cleaner air, and safer sightlines.'],
    ],
  ],
  [
    'read-sol-i94', 'Why Keeping Curiosity Journals Helps Adults Stay Creative After Thirty', 'B1', 'Creativity & Wonder', 3,
    [
      'Young children ask roughly two hundred "why" questions a day without a trace of self-consciousness. By thirty-five, efficient work routines quietly train adults to stick strictly to answers they already know.',
      'Writers, scientists, and curious travelers keep a small pocket "commonplace book" — a centuries-old tradition revived today as a simple curiosity log. Whenever you notice an unusual architectural arch, a vivid overheard phrase on a ferry, or a strange question like "Why do swallows nest under highway bridges?", jot it down immediately.',
      'Re-reading a single quirky page weeks later routinely sparks unexpected connections, lively dinner conversations, and fresh creative breakthroughs.',
    ],
    [
      ['commonplace book', '/ˈkɒm.ən.pleɪs bʊk/', 'phrase', 'A personal notebook gathering intriguing quotes, puzzles, and everyday observations.', 'Keeping a pocket commonplace book keeps adult curiosity vividly alive.'],
      ['self-consciousness', '/ˌselfˈkɒn.ʃəs.nəs/', 'noun', 'Shy worry about looking silly when asking simple open questions.', 'Children ask brave questions without a trace of adult self-consciousness.'],
      ['quirky', '/ˈkwɜːr.ki/', 'adj', 'Delightfully unusual, unexpected, and charmingly original.', 'Quirky overheard phrases often inspire wonderful stories later.'],
      ['breakthrough', '/ˈbreɪk.θruː/', 'noun', 'A sudden crisp fresh insight linking two ideas together cleanly.', 'Cross-pollinating random notes frequently sparks unexpected creative breakthroughs.'],
    ],
    [
      ['Roughly how many "why" questions do curious young children ask daily?', ['Roughly two hundred', 'Five', 'Ten', 'Twenty'], 0, 'Paragraph 1 cites roughly two hundred "why" questions a day.'],
      ['What historic name describes a personal notebook of quotes, puzzles, and curiosities?', ['A ledger sheet', 'A commonplace book', 'A travel log only', 'A calendar'], 1, 'Paragraph 2 names it a "commonplace book."'],
      ['What kinds of everyday sparks belong inside a curiosity log?', ['Only work passwords', 'Grocery receipts', 'Unusual arches, vivid overheard phrases, and odd wondering questions', 'Bank balances'], 2, 'Paragraph 2 lists architectural arches, overheard ferry phrases, and odd questions.'],
      ['What unexpected reward comes from flipping back through old notes weeks later?', ['Faster typing', 'Lower bills', 'Longer naps', 'Unexpected connections, lively dinner talks, and creative breakthroughs'], 3, 'Paragraph 3 cites unexpected connections, lively dinner talks, and breakthroughs.'],
    ],
  ],
  [
    'read-sol-i95', 'How Small Town Independent Radio Stations Still Build Civic Trust', 'B1', 'Community Media', 3,
    [
      'While global social algorithms feed neighbors wildly different headlines depending on past clicks, tiny regional community radio stations across rural valleys and coastal towns still broadcast one shared everyday soundtrack.',
      'Between local folk recordings and regional jazz, volunteer hosts announce Saturday farmers-market berry harvests, interview high-school robotics teams, read harbor tide alerts, and gently remind drivers when mountain pass snowplows head out.',
      'During winter windstorms when fiber internet flickers out, a battery-powered FM radio tuned to a calm familiar local voice remains the warmest, most trustworthy link in town.',
    ],
    [
      ['algorithm', '/ˈæl.ɡə.rɪ.ðəm/', 'noun', 'Automated ranking software sorting social feeds individually for every screen.', 'Local radio unites towns that personalized social algorithms split apart.'],
      ['soundtrack', '/ˈsaʊnd.træk/', 'noun', 'Shared background music and voices weaving smoothly through everyday life.', 'Independent stations give coastal towns a warm shared morning soundtrack.'],
      ['snowplow', '/ˈsnoʊ.plaʊ/', 'noun', 'A heavy winter truck clearing deep mountain pass snow off roads.', 'Local announcers share timely snowplow updates during early blizzards.'],
      ['flicker out', '/ˈflɪk.ər aʊt/', 'phrase', 'To drop offline unexpectedly during storms or power failures.', 'Simple FM signals stay steady even when fiber internet flickers out.'],
    ],
    [
      ['How do local radio broadcasts differ from personalized social media algorithms?', ['They give neighbors one shared everyday soundtrack and common facts', 'They require faster Wi-Fi', 'They hide weather news', 'They cost monthly fees'], 0, 'Paragraph 1 contrasts individual algorithmic silos against one shared soundtrack.'],
      ['Who keeps tiny regional community radio stations lively on air?', ['Automated bots', 'Local volunteer hosts', 'Overseas studios', 'Corporate ads'], 1, 'Paragraph 2 credits volunteer hosts.'],
      ['Which four practical local items do volunteer hosts mix between music sets?', ['Stock tips only', 'National sports only', 'Berry harvests, student interviews, harbor tide alerts, and snowplow updates', 'Celebrity gossip'], 2, 'Paragraph 2 lists berry harvests, robotics teams, tide alerts, and snowplow updates.'],
      ['When does a humble battery-powered FM radio prove uniquely indispensable?', ['During sunny picnics', 'At noon shopping', 'On airplanes', 'During winter windstorms when fiber internet flickers out'], 3, 'Paragraph 3 highlights winter storms when fiber internet flickers out.'],
    ],
  ],
  [
    'read-sol-i96', 'Why Learning to Give Specific Praise Elevates Every Team Culture', 'B1', 'Leadership & Kindness', 3,
    [
      'Tossing out a quick "Good job, everyone!" at the end of a hectic month sounds friendly enough, yet vague blanket applause rarely teaches anyone which exact choices actually made the project shine.',
      'Specific praise works like high-precision sunshine: "Maya, the two-minute FAQ slide you added ahead of the client call prevented twenty minutes of confusion and helped them sign off right away." Naming both the concrete action and its real downstream impact feels deeply sincere.',
      'Teams that celebrate exact thoughtful habits reproduce them naturally — lifting overall standards far faster than criticism alone ever achieves.',
    ],
    [
      ['blanket', '/ˈblæŋ.kɪt/', 'adj', 'Broad, general, and applied vaguely to everyone without specific detail.', 'Vague blanket praise carries far less warmth than noticing exact effort.'],
      ['downstream', '/ˈdaʊn.striːm/', 'adj', 'Happening later as a direct helpful ripple effect of an earlier choice.', 'Highlight the real downstream impact a colleague’s care created.'],
      ['reproduce', '/ˌriː.prəˈdjuːs/', 'verb', 'To repeat helpful winning behaviors naturally on future projects.', 'Specific recognition helps teammates reproduce smart habits voluntarily.'],
      ['elevate', '/ˈel.ɪ.veɪt/', 'verb', 'To lift quality, morale, and collaboration smoothly higher.', 'Authentic, concrete appreciation elevates any team culture quickly.'],
    ],
    [
      ['Why does vague praise like "Good job, everyone!" fall slightly short?', ['It rarely clarifies which exact actions actually drove the great outcome', 'It sounds rude', 'It takes too long', 'Managers hate applause'], 0, 'Paragraph 1 notes vague applause rarely teaches which exact choices made work shine.'],
      ['What two concrete pieces make specific recognition genuinely powerful?', ['A gift card and a trophy', 'Naming the exact helpful action plus its real downstream impact', 'Loud clapping and emails', 'Long speeches'], 1, 'Paragraph 2 specifies naming both the concrete action and its real downstream impact.'],
      ['In the example, what smart move did Maya make ahead of the client call?', ['Ordering coffee', 'Canceling slides', 'Adding a crisp two-minute FAQ slide that prevented confusion', 'Shortening the room'], 2, 'Paragraph 2 praises Maya’s two-minute FAQ slide preventing twenty minutes of confusion.'],
      ['How does celebrating exact thoughtful habits compare with criticism alone?', ['It lowers quality', 'It wastes hours', 'It creates laziness', 'It lifts team standards far faster as people naturally reproduce great habits'], 3, 'Paragraph 3 states specific praise lifts standards far faster than criticism alone.'],
    ],
  ],
];

export const SOLSTICE_INTERMEDIATE_READINGS_D: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'intermediate',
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
