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
    'read-sol-i49', 'How Public Piano Projects Turn Busy Terminals Into Spontaneous Concerts', 'B1', 'Urban Culture', 3,
    [
      'Step off an afternoon commuter train at London’s St Pancras International or Amsterdam Centraal, and you may hear crisp Chopin nocturnes or joyful ragtime floating smoothly across soaring Victorian iron arches.',
      'Unlocked upright pianos painted by local art students sit open for anyone — retired conservatory teachers, shy teenagers, or traveling construction workers in steel-toed boots — to sit down and play for five minutes between departures.',
      'Commuters slow their hurried stride, strangers exchange delighted smiles over unexpected harmonies, and sterile concrete concourses bloom into warm civic stages.',
    ],
    [
      ['spontaneous', '/spɒnˈteɪ.ni.əs/', 'adj', 'Happening naturally on cheerful impulse without formal tickets or planning.', 'Spontaneous piano recitals brighten gloomy Monday railway halls.'],
      ['soaring', '/ˈsɔːr.ɪŋ/', 'adj', 'Rising grandly and gracefully high overhead.', 'Warm notes echoed beneath the station’s soaring glass vault.'],
      ['sterile', '/ˈster.aɪl/', 'adj', 'Cold, overly tidy, and lacking human warmth.', 'Live music instantly softens a sterile marble concourse.'],
      ['concourse', '/ˈkɒŋ.kɔːrs/', 'noun', 'The wide central hall where train platforms and shops meet.', 'Dozens paused across the sunny station concourse to listen.'],
    ],
    [
      ['Which two European railway stations are mentioned in paragraph 1?', ['St Pancras International and Amsterdam Centraal', 'Rome Termini and Madrid Atocha', 'Zurich HB and Oslo Sentral', 'Vienna and Prague'], 0, 'Paragraph 1 names London’s St Pancras International and Amsterdam Centraal.'],
      ['Who is allowed to play these unlocked station pianos?', ['Licensed soloists only', 'Anyone passing through between departures', 'Station managers only', 'Music students with passes'], 1, 'Paragraph 2 emphasizes they sit open for anyone passing through.'],
      ['Who decorated the upright pianos described in paragraph 2?', ['Train conductors', 'Professional galleries', 'Local art students', 'Advertising agencies'], 2, 'Paragraph 2 mentions pianos painted by local art students.'],
      ['How do sudden live melodies change commuter behavior across the concourse?', ['Trains leave early', 'People walk faster', 'Shops close', 'Commuters slow their stride and exchange delighted smiles'], 3, 'Paragraph 3 notes commuters slow their stride and share delighted smiles.'],
    ],
  ],
  [
    'read-sol-i50', 'Why Listening Carefully Matters More Than Having Quick Replies', 'B1', 'Communication', 3,
    [
      'During heated team brainstorms or personal disagreements, many people spend their partner’s entire turn mentally rehearsing their own clever rebuttal rather than genuinely hearing what is being shared.',
      'Skilled mediators practice active paraphrasing instead: once the other person finishes, summarize their core concern plainly — "So your main worry is that shifting launch up by five days squeezes QA testing, right?" — before introducing your own point.',
      'When speakers feel unmistakably heard, defensive armor drops within seconds and real creative compromise becomes remarkably smooth.',
    ],
    [
      ['rebuttal', '/rɪˈbʌt.əl/', 'noun', 'A sharp counter-argument prepared immediately to knock down another view.', 'Mentally drafting a rebuttal stops you from truly hearing colleagues.'],
      ['mediator', '/ˈmiː.di.eɪ.tər/', 'noun', 'A calm facilitator who helps disagreeing sides reach fair common ground.', 'Good mediators pause and paraphrase before proposing solutions.'],
      ['paraphrase', '/ˈpær.ə.freɪz/', 'verb', 'To restate someone’s key concern warmly in your own plain words.', 'Paraphrasing confirms shared understanding before debating next steps.'],
      ['armor', '/ˈɑːr.mər/', 'noun', 'Emotional defensiveness that makes people guard their stance rigidly.', 'Feeling truly heard melts interpersonal armor almost instantly.'],
    ],
    [
      ['What common habit stops people from truly hearing others during disagreements?', ['Rehearsing their own rebuttal while the other person is still speaking', 'Taking slow notes', 'Asking clear questions', 'Sitting calmly'], 0, 'Paragraph 1 cites mentally rehearsing a clever rebuttal during someone’s turn.'],
      ['What practical habit do skilled mediators use before giving their own opinion?', ['Changing the subject', 'Summarizing the speaker’s core concern plainly first', 'Speaking louder', 'Ending the call'], 1, 'Paragraph 2 describes active paraphrasing of the core concern first.'],
      ['What happens emotionally when a speaker realizes they have been genuinely understood?', ['They talk for another hour', 'They walk out', 'Defensive armor drops within seconds so compromise flows', 'They forget their point'], 2, 'Paragraph 3 notes defensive armor drops within seconds.'],
      ['In the workplace example, what was the colleague’s core concern?', ['Office snacks', 'Logo fonts', 'Travel budgets', 'That moving launch up five days squeezes QA testing'], 3, 'Paragraph 2 quotes worrying that shifting launch up squeezes QA testing.'],
    ],
  ],
  [
    'read-sol-i51', 'How Adaptive Reuse Saves History While Cutting Construction Carbon', 'B2', 'Sustainable Architecture', 3,
    [
      'Demolishing a sturdy 1920s brick textile mill to pour a shiny new glass apartment block throws away vast "embodied carbon" already locked inside seasoned masonry, timber beams, and steel trusses.',
      'Adaptive reuse architects celebrate working inside historic bones instead. Across Manchester, Istanbul, and Boston, former flour warehouses, power stations, and maritime depots now house sunlit design studios, neighborhood libraries, and energy-efficient loft homes outfitted with modern heat pumps and triple-glazed windows.',
      'Preserving rugged brickwork preserves neighborhood identity while avoiding up to sixty percent of the emissions generated by ground-up demolition and rebuilding.',
    ],
    [
      ['embodied carbon', '/ɪmˈbɒd.id ˈkɑːr.bən/', 'phrase', 'Total greenhouse emissions already spent manufacturing and transporting existing building materials.', 'Renovating sturdy masonry protects huge stores of embodied carbon.'],
      ['truss', '/trʌs/', 'noun', 'A strong triangulated timber or steel roof support frame.', 'Restored iron roof trusses gave the old warehouse dramatic character.'],
      ['adaptive reuse', '/əˈdæp.tɪv ˌriːˈjuːz/', 'phrase', 'Creative conversion of historic industrial buildings for modern community purposes.', 'Adaptive reuse marries heritage brick with modern clean-energy comfort.'],
      ['triple-glazed', '/ˈtrɪp.əl ɡleɪzd/', 'adj', 'Built with three panes of insulating glass to lock indoor warmth cleanly.', 'Triple-glazed frames bring historic lofts up to crisp winter efficiency.'],
    ],
    [
      ['What hidden environmental cost is wasted when demolishing a sturdy historic warehouse?', ['Vast embodied carbon already locked inside existing masonry and steel', 'Paint supplies', 'Garden dirt', 'Street signs'], 0, 'Paragraph 1 highlights throwing away embodied carbon locked in masonry, timber, and steel.'],
      ['Which three cities are cited for creative industrial conversions?', ['Oslo, Bern, and Lima', 'Manchester, Istanbul, and Boston', 'Cairo, Seoul, and Sydney', 'Madrid and Athens'], 1, 'Paragraph 2 names Manchester, Istanbul, and Boston.'],
      ['Which two modern upgrades keep converted lofts comfortable year-round?', ['Extra fireplaces', 'Thin shutters', 'Modern heat pumps and triple-glazed windows', 'Coal stoves'], 2, 'Paragraph 2 mentions modern heat pumps and triple-glazed windows.'],
      ['Up to what share of rebuilding emissions can adaptive reuse avoid?', ['Five percent', 'Ten percent', 'Twenty percent', 'Up to sixty percent'], 3, 'Paragraph 3 cites avoiding up to sixty percent of emissions.'],
    ],
  ],
  [
    'read-sol-i52', 'Why Keeping a Small Home First-Draft Budget Removes Financial Anxiety', 'B1', 'Personal Finance', 3,
    [
      'Many capable adults avoid looking closely at monthly bank statements because traditional budgeting advice sounds like punishment — tracking every single two-dollar coffee on an endless spreadsheet until frustration wins.',
      'Financial coaches increasingly favor a calm three-bucket outline instead: fixed essentials (rent, groceries, bills), steady future goals (emergency savings and investments moved automatically on payday), and guilt-free everyday enjoyment.',
      'Once automatic transfers protect rent and savings on day one, spending your remaining enjoyment bucket on weekend books or concert tickets feels genuinely relaxed rather than anxious.',
    ],
    [
      ['punishment', '/ˈpʌn.ɪʃ.mənt/', 'noun', 'Something overly strict and unpleasant that makes people give up quickly.', 'Rigid penny-tracking spreadsheets often feel like joyless punishment.'],
      ['guilt-free', '/ˌɡɪltˈfriː/', 'adj', 'Enjoyed peacefully without nagging worry or regret.', 'Automating savings turns remaining fun money into guilt-free spending.'],
      ['bucket', '/ˈbʌk.ɪt/', 'noun', 'A simple clear category dividing income into major purposeful shares.', 'A three-bucket monthly system takes ten minutes to maintain.'],
      ['payday', '/ˈpeɪ.deɪ/', 'noun', 'The regular date each month when salary arrives in your bank account.', 'Schedule automatic savings transfers right on payday morning.'],
    ],
    [
      ['Why do many adults quit rigid penny-by-penny budgeting spreadsheets?', ['Tracking every tiny coffee feels exhausting and punitive', 'Spreadsheets cost too much', 'Banks hide totals', 'Math is impossible'], 0, 'Paragraph 1 notes tracking every two-dollar coffee feels like punishment.'],
      ['What are the three simple financial buckets outlined in paragraph 2?', ['Travel, gifts, and clothes', 'Fixed essentials, automatic future goals, and guilt-free enjoyment', 'Cash, coins, and cards', 'Food, rent, and tax only'], 1, 'Paragraph 2 defines fixed essentials, steady future goals, and guilt-free enjoyment.'],
      ['When should savings transfers happen to make the system effortless?', ['At the end of the year', 'Whenever leftovers appear', 'Automatically right on payday', 'Only in summer'], 2, 'Paragraph 2 notes moving savings automatically on payday.'],
      ['How does protecting essentials and savings upfront change everyday leisure spending?', ['Eliminates fun forever', 'Makes books pricey', 'Forces strict coupons', 'Makes weekend books or concerts feel relaxed and guilt-free'], 3, 'Paragraph 3 notes spending the enjoyment bucket feels genuinely relaxed.'],
    ],
  ],
  [
    'read-sol-i53', 'How Micro-Forests Grow Dense Native Woodland Inside Tight City Lots', 'B2', 'Urban Forestry', 3,
    [
      'Standard park lawns look tidy, yet clipped grass hosts very few native insects and absorbs modest rainwater. Japanese botanist Akira Miyawaki pioneered a remarkable alternative: packing thirty diverse native tree and shrub species densely into plots no larger than a tennis court.',
      'Because saplings compete gently for skyward sun while sharing underground fungal networks, "Miyawaki mini-forests" shoot upward up to ten times faster than conventional spaced plantations and become self-sustaining thickets within three short years.',
      'Across the Netherlands, India, and France, schoolyards and industrial verges transformed into mini-forests now buzz with songbirds, cool surrounding classrooms, and teach kids ecology right outside their windows.',
    ],
    [
      ['botanist', '/ˈbɒt.ə.nɪst/', 'noun', 'A plant scientist studying native trees, soils, and forest ecosystems.', 'Japanese botanist Akira Miyawaki created the dense urban mini-forest method.'],
      ['thicket', '/ˈθɪk.ɪt/', 'noun', 'A lush, dense cluster of thriving young trees and flowering shrubs.', 'Within three years, the vacant gravel lot grew into a thriving woodland thicket.'],
      ['verge', '/vɜːrdʒ/', 'noun', 'A narrow unused strip of ground bordering a highway, rail line, or schoolyard.', 'Volunteers planted native oaks along the dusty industrial verge.'],
      ['self-sustaining', '/ˌself.səˈsteɪ.nɪŋ/', 'adj', 'Thriving independently without ongoing irrigation or chemical fertilizers.', 'Mature mini-forests become self-sustaining after three years of care.'],
    ],
    [
      ['About how small a lot can hold a dense Miyawaki urban mini-forest?', ['No larger than a single tennis court', 'At least fifty acres', 'Three city blocks', 'Half a province'], 0, 'Paragraph 1 notes plots no larger than a tennis court.'],
      ['How much faster can densely planted native mini-forests grow than conventional plantations?', ['Slightly slower', 'Up to ten times faster', 'Twice as slow', 'At identical speed'], 1, 'Paragraph 2 cites shooting upward up to ten times faster.'],
      ['Within how many years do these mini-forests usually become self-sustaining?', ['Thirty years', 'Twelve years', 'Three short years', 'Ten months'], 2, 'Paragraph 2 states self-sustaining thickets within three short years.'],
      ['Which three countries are highlighted as adopting schoolyard mini-forests?', ['Brazil, Chile, and Peru', 'Norway, Sweden, and Iceland', 'Canada, Mexico, and Spain', 'The Netherlands, India, and France'], 3, 'Paragraph 3 cites the Netherlands, India, and France.'],
    ],
  ],
  [
    'read-sol-i54', 'Why Great Hosts Prep One Simple Make-Ahead Dish Before Guests Arrive', 'B1', 'Hospitality', 3,
    [
      'Nothing makes dinner guests feel slightly uneasy faster than watching their host sweat frantically over four smoking skillets in the kitchen while everyone sits awkwardly alone in the living room.',
      'Relaxed hosts design menus backward from calm presence: pick one fragrant make-ahead centerpiece — a slow-braised chickpea tagine, roasted herb lasagna, or crisp lemon-rosemary chicken — that finishes serenely in the oven while you actually sit with friends over olives and sparkling water.',
      'Guests rarely remember whether appetizers had three fancy sauces; they always remember feeling genuinely unhurried and welcomed.',
    ],
    [
      ['centerpiece', '/ˈsen.tər.piːs/', 'noun', 'The main memorable dish anchoring a shared dinner table.', 'A fragrant oven-baked lasagna makes an effortless dinner centerpiece.'],
      ['braise', '/breɪz/', 'verb', 'To simmer slowly in a covered pot until flavors grow rich and tender.', 'Slow-braised Mediterranean vegetables taste even richer prepared early.'],
      ['serenely', '/səˈriːn.li/', 'adv', 'Calmly and steadily with zero frantic last-minute scrambling.', 'Oven mains bubble serenely while hosts chat comfortably with friends.'],
      ['appetizer', '/ˈæp.ə.taɪ.zər/', 'noun', 'A light savory bite served before the main meal.', 'Simple olives, roasted nuts, and warm bread make effortless appetizers.'],
    ],
    [
      ['What makes dinner guests feel subtly uncomfortable at a home gathering?', ['Watching their host stress frantically alone over smoking skillets', 'Sitting on wooden chairs', 'Eating warm bread', 'Drinking water'], 0, 'Paragraph 1 notes guests feel uneasy watching their host sweat over four skillets.'],
      ['What smart menu principle do relaxed hosts follow?', ['Cooking six courses from scratch at seven', 'Choosing one make-ahead centerpiece that finishes calmly in the oven', 'Ordering only cold salads', 'Skipping dinner'], 1, 'Paragraph 2 highlights one fragrant make-ahead oven centerpiece.'],
      ['Which three welcoming main dishes are listed in paragraph 2?', ['Burgers, tacos, and sushi', 'Soup, cereal, and toast', 'Chickpea tagine, roasted herb lasagna, and lemon-rosemary chicken', 'Steak and fries'], 2, 'Paragraph 2 lists chickpea tagine, roasted herb lasagna, and lemon-rosemary chicken.'],
      ['What do guests actually remember weeks after a great dinner?', ['Exact sauce recipes', 'Plate brands', 'Room paint colors', 'Feeling genuinely unhurried, relaxed, and warmly welcomed'], 3, 'Paragraph 3 concludes guests remember feeling genuinely unhurried and welcomed.'],
    ],
  ],
  [
    'read-sol-i55', 'How Citizen Science Apps Turn Casual Walkers Into Wildlife Trackers', 'B2', 'Science & Community', 3,
    [
      'Professional ecologists cannot possibly monitor every hedgerow, coastal tidepool, and city balcony across entire continents simultaneously. Yet millions of curious hikers and gardeners already carry sharp pocket cameras everywhere they walk.',
      'Platforms such as iNaturalist and eBird let ordinary residents snap a two-second photo of an unusual blue dragonfly, early migrating swift, or rare meadow orchid. Community naturalists verify species identifications, feeding verified timestamped coordinates straight into open global biodiversity databases.',
      'Those crowd-sourced sightings have already documented shifting butterfly migrations, rediscovered rare mountain frogs, and guided local park rangers toward fragile nesting sites.',
    ],
    [
      ['hedgerow', '/ˈhedʒ.roʊ/', 'noun', 'A natural row of wild bushes and small trees bordering rural fields and lanes.', 'Wild hedgerows shelter dozens of songbirds and native beetles.'],
      ['timestamped', '/ˈtaɪm.stæmpt/', 'adj', 'Marked automatically with the exact calendar date and hour recorded.', 'Verified timestamped photos help ecologists map spring migration shifts.'],
      ['crowd-sourced', '/ˈkraʊd.sɔːrst/', 'adj', 'Gathered collaboratively from thousands of everyday volunteer contributors.', 'Crowd-sourced sightings spotted early monarch arrivals weeks ahead of forecasts.'],
      ['tidepool', '/ˈtaɪd.puːl/', 'noun', 'A shallow rocky seawater pool left behind along shores at low tide.', 'Schoolchildren photographed sea stars inside coastal tidepools for the survey.'],
    ],
    [
      ['Why do professional ecologists increasingly welcome observations from everyday walkers?', ['Scientists cannot physically watch every hedgerow and park across continents alone', 'Cameras are too expensive', 'Parks close early', 'Birds hide from labs'], 0, 'Paragraph 1 notes scientists cannot monitor every habitat across continents simultaneously.'],
      ['Which two citizen-science platforms are cited in paragraph 2?', ['Maps and Weather', 'iNaturalist and eBird', 'Wiki and Docs', 'Audio and Lens'], 1, 'Paragraph 2 names iNaturalist and eBird.'],
      ['How is scientific accuracy maintained on volunteer wildlife photos?', ['Computer guessing only', 'Unchecked uploads', 'Community naturalists review and verify species identifications', 'Paid inspectors visit homes'], 2, 'Paragraph 2 notes community naturalists verify species identifications.'],
      ['What real conservation impacts have volunteer sightings already achieved?', ['Building new roads', 'Selling postcards', 'Closing beaches', 'Documenting shifting migrations, rediscovering rare frogs, and protecting nests'], 3, 'Paragraph 3 lists shifting butterfly migrations, rare frogs, and guiding rangers to nests.'],
    ],
  ],
  [
    'read-sol-i56', 'Why Learning to Say "No" Politely Protects Your Best Work', 'B1', 'Boundaries & Focus', 3,
    [
      'Eager, generous colleagues often say yes to every side committee, quick slide polish, and extra brainstorming call out of sincere team spirit — until their core quarterly project slips behind and evening burnout sets in.',
      'Clear professionals recognize that saying yes to an unscheduled favor silently means saying no to deep focus on work that truly matters. A graceful decline stays warm and concrete: "I’d love to help with the brochure, though wrapping up Friday’s client audit has me at full capacity — could we revisit next Wednesday?"',
      'Respectful boundaries earn far greater long-term trust than overpromising cheerfully and delivering rushed results.',
    ],
    [
      ['burnout', '/ˈbɜːrn.aʊt/', 'noun', 'Deep mental and physical exhaustion caused by prolonged overcommitment.', 'Honest calendar boundaries prevent gradual team burnout.'],
      ['capacity', '/kəˈpæs.ə.ti/', 'noun', 'The realistic maximum workload you can handle well without dropping quality.', 'Be transparent when current deadlines leave you at full capacity.'],
      ['decline', '/dɪˈklaɪn/', 'noun', 'A polite, respectful refusal of an extra request.', 'A warm, specific decline protects both your schedule and goodwill.'],
      ['overpromise', '/ˌoʊ.vərˈprɒm.ɪs/', 'verb', 'To commit cheerfully to more tasks than you can reliably finish well.', 'Reliable colleagues never overpromise just to avoid brief awkwardness.'],
    ],
    [
      ['Why do helpful employees frequently overcommit at work?', ['Out of sincere team spirit, saying yes to every extra favor and committee', 'Because they have nothing to do', 'To avoid promotions', 'Because emails force them'], 0, 'Paragraph 1 credits sincere team spirit leading to saying yes to every side task.'],
      ['What hidden trade-off happens whenever you accept an unscheduled side favor?', ['You silently say no to deep focus on your core work', 'You earn double pay', 'Deadlines disappear', 'Meetings end sooner'], 1, 'Paragraph 2 notes saying yes silently means saying no to work that truly matters.'],
      ['What helpful alternative closes the polite sample refusal in paragraph 2?', ['Hanging up quickly', 'Sending a blank note', 'Offering to revisit the task next Wednesday once the audit wraps up', 'Blaming coworkers'], 2, 'Paragraph 2 quotes "could we revisit next Wednesday?"'],
      ['What earns stronger long-term workplace trust according to paragraph 3?', ['Working past midnight daily', 'Agreeing instantly to everything', 'Ignoring messages', 'Clear, respectful boundaries rather than overpromising and rushing'], 3, 'Paragraph 3 contrasts respectful boundaries against overpromising and rushed results.'],
    ],
  ],
  [
    'read-sol-i57', 'How Bookbinding Workshops Are Reviving Tactile Craft Among Digital Workers', 'B1', 'Hands-On Hobbies', 3,
    [
      'When your entire nine-to-five workday consists of shifting invisible pixels, clicking digital folders, and sending cloud links, it is surprisingly easy to end Friday feeling as though your hands never truly made anything real.',
      'Evening craft studios offering letterpress printing, Japanese stab bookbinding, stoneware pottery, and woodcarving are experiencing long waitlists among software engineers, analysts, and nurses alike. Folding crisp cotton signatures with a bone folder and stitching waxed linen thread produces a finished notebook you can open and smell in two hours.',
      'Engaging physical fingers in slow tactile craft restores calm focus and delivers a grounding sense of completion that digital tabs rarely match.',
    ],
    [
      ['signature', '/ˈsɪɡ.nə.tʃər/', 'noun', 'A neatly folded group of paper sheets ready to be sewn into a handmade book.', 'She pressed six cotton paper signatures flat before stitching the spine.'],
      ['waitlist', '/ˈweɪt.lɪst/', 'noun', 'A queue of eager students waiting for spots in a popular workshop.', 'Weekend bookbinding and ceramics courses often carry month-long waitlists.'],
      ['grounding', '/ˈɡraʊn.dɪŋ/', 'adj', 'Calmly reconnecting mind and body to solid physical reality.', 'Working with real linen thread and paper feels deeply grounding.'],
      ['completion', '/kəmˈpliː.ʃən/', 'noun', 'The deep satisfaction of holding a finished work cleanly in your hands.', 'Handmade crafts offer concrete completion rarely felt in endless email threads.'],
    ],
    [
      ['Why do many knowledge workers feel subtly unsatisfied at the end of a digital workweek?', ['Shifting invisible pixels leaves them feeling their hands made nothing tangible', 'Offices are too loud', 'Chairs are uncomfortable', 'Screens break'], 0, 'Paragraph 1 notes feeling as though your hands never truly made anything real.'],
      ['Which four evening crafts are experiencing strong waitlists in paragraph 2?', ['Coding, typing, filing, and accounting', 'Letterpress printing, Japanese bookbinding, pottery, and woodcarving', 'Sailing, skiing, running, and golf', 'Cooking only'], 1, 'Paragraph 2 lists letterpress, Japanese stab bookbinding, stoneware pottery, and woodcarving.'],
      ['How long does stitching a finished handmade notebook take in the workshop described?', ['Two weeks', 'Six days', 'Two hours', 'Ten minutes'], 2, 'Paragraph 2 says producing a finished notebook in two hours.'],
      ['What emotional quality do physical crafts provide that open browser tabs rarely deliver?', ['Faster Wi-Fi', 'Higher salaries', 'Louder rooms', 'A grounding sense of concrete physical completion'], 3, 'Paragraph 3 highlights a grounding sense of completion.'],
    ],
  ],
  [
    'read-sol-i58', 'Why Acoustic Wood Panelling Is Returning to Modern Cafés and Offices', 'B2', 'Interior Design', 3,
    [
      'Over the past fifteen years, minimalist industrial interiors — polished concrete floors, exposed brick walls, and towering ceiling glass — looked crisp in architectural magazines yet turned lively bistros into exhausting echo chambers.',
      'When every surface bounces sound sharply, diners raise their voices just to be heard across a small table, triggering the "Lombard effect" where room volume climbs in an unstoppable upward spiral.',
      'Designers now weave slatted oak ceiling baffles, wool felt acoustic wall panels, and heavy linen curtains invisibly into clean contemporary rooms, cutting reverberation dramatically so conversations stay warm and effortless even at full capacity.',
    ],
    [
      ['echo chamber', '/ˈek.oʊ ˌtʃeɪm.bər/', 'phrase', 'A hard-surfaced room where voices bounce sharply and blur into tiring din.', 'Unbroken concrete and glass easily turn trendy bistros into echo chambers.'],
      ['reverberation', '/rɪˌvɜːr.bəˈreɪ.ʃən/', 'noun', 'Lingering bounced sound waves that muddy clear speech indoors.', 'Wool felt baffles absorb harsh reverberation across open offices.'],
      ['baffle', '/ˈbæf.əl/', 'noun', 'A suspended ceiling panel designed specifically to soak up excess room noise.', 'Slatted oak acoustic baffles look sculptural while calming noisy cafés.'],
      ['spiral', '/ˈspaɪr.əl/', 'noun', 'A self-feeding loop that escalates steadily upward.', 'Soft textiles break the noisy Lombard spiral before headaches start.'],
    ],
    [
      ['What acoustic flaw made minimalist concrete-and-glass bistros tiring to dine inside?', ['Hard surfaces bounced every voice sharply into loud echo chambers', 'Tables sat too far apart', 'Kitchens had no doors', 'Music stopped'], 0, 'Paragraph 1 blames polished concrete, brick, and glass creating echo chambers.'],
      ['What is the "Lombard effect" described in paragraph 2?', ['People leaving early', 'Diners unconsciously raising voices over noise, causing an upward volume spiral', 'Sound disappearing outdoors', 'Echoes stopping at night'], 1, 'Paragraph 2 explains diners raise voices to be heard, sparking an upward volume spiral.'],
      ['Which three sound-softening materials are designers integrating into modern rooms?', ['Steel tiles, mirrors, and marble', 'Plastic blinds and vinyl', 'Slatted oak baffles, wool felt wall panels, and heavy linen curtains', 'Aluminum sheets'], 2, 'Paragraph 3 lists slatted oak baffles, wool felt panels, and heavy linen curtains.'],
      ['What pleasant result follows cutting indoor reverberation properly?', ['Rooms look darker', 'Food cooks faster', 'Seats shrink', 'Conversations stay warm and effortless even when completely full'], 3, 'Paragraph 3 says conversations stay warm and effortless even at full capacity.'],
    ],
  ],
  [
    'read-sol-i59', 'How Public Transit Pass Integration Encourages Car-Free Weekends', 'B1', 'Smart Cities', 3,
    [
      'Even travelers eager to leave cars behind often give up when visiting a new region requires downloading four incompatible ticket apps, deciphering three zone charts, and carrying exact metal coins for rural buses.',
      'Austria’s KlimaTicket, Germany’s flat monthly Deutschlandticket, and Switzerland’s seamless integrated pass network proved how powerfully simplicity shifts human habits. One single tap card or phone pass unlocks local trams, regional express trains, lake ferries, and mountain village buses across entire countries.',
      'When switching from subway to mountain trailhead requires zero extra math or paperwork, weekend rail ridership surges organically.',
    ],
    [
      ['incompatible', '/ˌɪn.kəmˈpæt.ə.bəl/', 'adj', 'Unable to work together smoothly inside one shared system.', 'Four incompatible regional ticket apps quickly frustrate casual riders.'],
      ['decipher', '/dɪˈsaɪ.fər/', 'verb', 'To struggle to make sense of complex confusing charts or codes.', 'Flat nationwide passes spare tourists from deciphering confusing zone maps.'],
      ['trailhead', '/ˈtreɪl.hed/', 'noun', 'The starting point where a hiking path enters forest or hills.', 'Regional mountain buses drop walkers right beside scenic trailheads.'],
      ['surge', '/sɜːrdʒ/', 'verb', 'To rise sharply and enthusiastically in numbers.', 'Simplified flat passes caused weekend rail ridership to surge.'],
    ],
    [
      ['What practical friction discourages many travelers from taking public transit on weekends?', ['Juggling multiple incompatible apps, confusing zone maps, and exact coin rules', 'Seats are too wide', 'Trains move too fast', 'Windows stay shut'], 0, 'Paragraph 1 cites four incompatible apps, three zone charts, and exact coins.'],
      ['Which three European countries are highlighted for seamless integrated pass networks?', ['Italy, Greece, and Spain', 'Austria, Germany, and Switzerland', 'Ireland, France, and Belgium', 'Poland and Czechia'], 1, 'Paragraph 2 cites Austria, Germany, and Switzerland.'],
      ['What four transit modes can one unified regional pass unlock seamlessly?', ['Taxis, planes, bikes, and scooters', 'Cars, tolls, vans, and ferries', 'Local trams, regional trains, lake ferries, and mountain village buses', 'Subways only'], 2, 'Paragraph 2 lists trams, regional express trains, lake ferries, and mountain buses.'],
      ['What happens to weekend rail ridership when extra ticket math disappears?', ['It drops steadily', 'It stays flat', 'Trains get canceled', 'It surges organically'], 3, 'Paragraph 3 notes weekend rail ridership surges organically.'],
    ],
  ],
  [
    'read-sol-i60', 'Why Storytelling Outperforms Raw Statistics in Persuasive Writing', 'B2', 'Rhetoric & Writing', 3,
    [
      'Drop a dense column of twelve regional percentages onto page one of a funding proposal, and even well-meaning readers glance briefly before their attention glazes over.',
      'Behavioral psychologists refer to this quirk as "psychic numbing": human minds evolved to feel deep empathy for one vivid, concrete person navigating a real dilemma, while abstract multi-digit aggregates blur effortlessly into wallpaper.',
      'Strong persuasive writers pair both halves gracefully — opening with one grounded human story to earn emotional clarity, then backing that real portrait with two crisp, indisputable statistics that prove the scale of the need.',
    ],
    [
      ['glaze over', '/ɡleɪz ˈoʊ.vər/', 'phrase', 'To lose sharp attention and stop absorbing information actively.', 'Listeners’ eyes glaze over during slides packed with raw spreadsheets.'],
      ['aggregate', '/ˈæɡ.rɪ.ɡət/', 'noun', 'A large combined numerical total stripped of individual human faces.', 'Huge abstract aggregates rarely spark action without human grounding.'],
      ['indisputable', '/ˌɪn.dɪˈspjuː.tə.bəl/', 'adj', 'Solid, verified, and impossible to dismiss lightly.', 'Pair one honest story with two crisp, indisputable facts.'],
      ['persuasive', '/pərˈsweɪ.sɪv/', 'adj', 'Clear and compelling enough to inspire thoughtful agreement or support.', 'Balanced writing blends vivid narrative with disciplined evidence.'],
    ],
    [
      ['What psychological concept explains why huge raw numbers fail to move readers emotionally?', ['Psychic numbing', 'Memory overload', 'Visual glare', 'Social drift'], 0, 'Paragraph 2 introduces "psychic numbing."'],
      ['What are human brains naturally wired to feel deep empathy toward?', ['Long spreadsheets', 'One vivid, concrete person navigating a real dilemma', 'Bar charts', 'Pie slices'], 1, 'Paragraph 2 explains human minds evolved to feel empathy for one concrete person.'],
      ['Does paragraph 3 recommend abandoning statistics altogether?', ['Yes, never use numbers', 'Only in science', 'No — pair one grounded human story with two crisp, indisputable statistics', 'Only on the final page'], 2, 'Paragraph 3 advocates pairing one grounded story with two crisp statistics.'],
      ['What specific role do crisp statistics play once a story earns emotional attention?', ['Replacing the conclusion', 'Stretching page count', 'Hiding weak logic', 'Proving the broader real-world scale of the need'], 3, 'Paragraph 3 states statistics prove the scale of the need.'],
    ],
  ],
  [
    'read-sol-i61', 'How Learning Basic Bike Maintenance Frees Urban Riders From Shop Delays', 'B1', 'Practical Skills', 3,
    [
      'Every sunny April weekend, neighborhood bicycle shops quickly accumulate two-week repair queues simply because hundreds of riders roll in simultaneously for flat inner tubes, dry squeaky chains, and slipping gear cables.',
      'Mastering three simple twenty-minute skills at home — patching a punctured tube with plastic tire levers, wiping and lubing a drive chain monthly, and centering rubbing brake pads with one hex key — keeps a commuter bike whispering silently all season.',
      'Beyond saving eighty dollars a year, knowing how every bolt works turns nervous commuters into confident independent riders on longer weekend country lanes.',
    ],
    [
      ['accumulate', '/əˈkjuː.mjə.leɪt/', 'verb', 'To build up steadily into a long backlog.', 'Spring sunshine makes bike workshops accumulate two-week repair queues.'],
      ['punctured', '/ˈpʌŋk.tʃərd/', 'adj', 'Pierced with a tiny sharp pinhole that lets tire air escape.', 'Swapping a punctured inner tube roadside takes barely ten minutes.'],
      ['hex key', '/heks kiː/', 'noun', 'A small L-shaped six-sided steel wrench used on nearly all modern bike bolts.', 'One pocket multi-tool hex key adjusts most saddles and brakes.'],
      ['whisper', '/ˈwɪs.pər/', 'verb', 'To run smoothly and silently with zero rattling or dry squeaks.', 'Fresh chain oil makes gears whisper cleanly up steep hills.'],
    ],
    [
      ['Why do neighborhood bicycle shops build long repair queues every April?', ['Hundreds of riders bring in routine flat tubes, dry chains, and cable slips at once', 'Shops close in spring', 'Parts vanish', 'Tires expire yearly'], 0, 'Paragraph 1 cites simultaneous spring flats, squeaky chains, and slipping cables.'],
      ['Which three basic home maintenance tasks are recommended in paragraph 2?', ['Welding frames, painting rims, and weaving spokes', 'Patching tubes, wiping/lubing chains, and centering brake pads', 'Building hubs and carving wood', 'Replacing forks'], 1, 'Paragraph 2 lists patching a tube, wiping/lubing the chain, and centering brake pads.'],
      ['What simple compact tool handles centering rubbing brake pads?', ['A heavy hammer', 'Scissors', 'One simple hex key', 'Pliers only'], 2, 'Paragraph 2 specifies one hex key.'],
      ['What confidence boost accompanies basic home bike care?', ['Never needing helmets', 'Riding twice as fast', 'Free shop tires', 'Feeling independent and ready for longer weekend country rides'], 3, 'Paragraph 3 notes turning nervous commuters into confident independent riders.'],
    ],
  ],
  [
    'read-sol-i62', 'Why Shared Community Kitchens Help Food Entrepreneurs Launch Safely', 'B2', 'Local Economy', 3,
    [
      'Dreaming up a standout spiced hazelnut granola or small-batch fermented hot sauce at your apartment stove is joyful — yet commercial food-safety laws rightly forbid selling home-cooked jars to supermarkets without a licensed industrial kitchen.',
      'Renting and equipping a private stainless-steel bakery costs tens of thousands of dollars upfront. Shared incubator kitchens flip that barrier cleanly: dozens of emerging makers rent certified commercial ovens, cold walk-in coolers, and packaging tables strictly by the hour.',
      'Beyond slashing startup risk, bakers trade supplier tips across neighboring prep tables, helping vibrant regional flavors reach neighborhood grocers without crushing bank debt.',
    ],
    [
      ['incubator', '/ˈɪŋ.kjə.beɪ.tər/', 'noun', 'A shared supportive workshop space helping small new businesses get started safely.', 'Community kitchen incubators let local bakers test recipes affordably.'],
      ['upfront', '/ˌʌpˈfrʌnt/', 'adv', 'Paid immediately at the very beginning before earning any sales.', 'Hourly kitchen rentals remove huge upfront construction costs.'],
      ['certified', '/ˈsɜːr.tɪ.faɪd/', 'adj', 'Officially inspected and approved to meet public health standards.', 'Every jar must be sealed inside a certified commercial prep room.'],
      ['crushing', '/ˈkrʌʃ.ɪŋ/', 'adj', 'So heavy and overwhelming that small founders struggle to recover.', 'Shared equipment launches bold flavors without crushing bank loans.'],
    ],
    [
      ['Why can’t home cooks legally sell apartment-made sauces directly to supermarkets?', ['Commercial food-safety laws require licensed certified prep kitchens', 'Jars are scarce', 'Grocers forbid glass', 'Labels cost too much'], 0, 'Paragraph 1 notes food-safety laws require a licensed industrial kitchen.'],
      ['How do shared incubator kitchens eliminate huge upfront costs?', ['By giving free trucks', 'By renting certified ovens, coolers, and prep tables strictly by the hour', 'By selling ingredients', 'By skipping inspections'], 1, 'Paragraph 2 explains makers rent certified equipment strictly by the hour.'],
      ['What warm informal advantage happens across neighboring prep tables?', ['Loud competition', 'Free advertising', 'Emerging makers trade supplier tips and practical know-how', 'Shared bank accounts'], 2, 'Paragraph 3 notes bakers trade supplier tips across neighboring tables.'],
      ['Which two sample artisan food products open paragraph 1?', ['Canned corn and soda', 'White bread and ice', 'Pasta and salt', 'Spiced hazelnut granola and small-batch fermented hot sauce'], 3, 'Paragraph 1 cites spiced hazelnut granola and small-batch fermented hot sauce.'],
    ],
  ],
  [
    'read-sol-i63', 'How Learning Foreign Idioms Reveals Cultural Humor and Values', 'B1', 'Language & Culture', 3,
    [
      'Translating everyday English idioms strictly word-for-word can produce hilarious mental cartoons — imagine literally "spilling the beans," "biting the bullet," or feeling "under the weather."',
      'Yet exploring where idioms came from opens a vivid window onto history and humor. Maritime English gave landlocked speakers "learning the ropes" and "clean slate," while baking and rural craft gifted "piece of cake" and "hit the nail on the head."',
      'Comparing colorful English expressions alongside playful Turkish, French, or Japanese equivalents turns vocabulary study into cultural storytelling that sticks far longer than bare synonym lists.',
    ],
    [
      ['landlocked', '/ˈlænd.lɒkt/', 'adj', 'Living completely inland far away from any ocean coastline.', 'Even landlocked city speakers use old maritime phrases like "learning the ropes."'],
      ['equivalent', '/ɪˈkwɪv.ə.lənt/', 'noun', 'A lively matching idiom carrying the same spirit in another language.', 'Comparing cultural equivalents makes learning new phrases memorable.'],
      ['maritime', '/ˈmær.ɪ.taɪm/', 'adj', 'Originating from historic sailing ships, ports, and ocean trade.', 'English borrows dozens of brisk metaphors from maritime life.'],
      ['bare', '/ber/', 'adj', 'Plain, stripped-down, and lacking memorable vivid context.', 'Vivid stories stick far better than bare dictionary synonym lists.'],
    ],
    [
      ['Which historic profession gave everyday English the phrase "learning the ropes"?', ['Maritime sailing', 'Coal mining', 'Clockmaking', 'Railroads'], 0, 'Paragraph 2 traces "learning the ropes" to maritime English.'],
      ['Which idiom in paragraph 2 came from carpentry and everyday rural craft?', ['Under the weather', 'Hit the nail on the head', 'Spill the beans', 'Clean slate'], 1, 'Paragraph 2 links "hit the nail on the head" to rural craft.'],
      ['What happens if you translate colorful idioms strictly word-for-word?', ['Grammar improves', 'Accents vanish', 'You get hilarious literal mental cartoons rather than real meaning', 'Sentences shorten'], 2, 'Paragraph 1 notes producing hilarious mental cartoons.'],
      ['How does comparing English idioms with expressions from your native tongue help learning?', ['It adds extra work', 'It slows speaking', 'It replaces verbs', 'It turns vocabulary into vivid cultural storytelling that sticks longer'], 3, 'Paragraph 3 notes cultural storytelling sticks far longer than bare synonym lists.'],
    ],
  ],
  [
    'read-sol-i64', 'Why Sleeper Ferries Across Coastal Seas Remain Beloved by Locals', 'B1', 'Maritime Travel', 3,
    [
      'Between Athens and Crete, Helsinki and Stockholm, or Naples and Palermo, gleaming overnight passenger ferries quietly carry commuters, students, and touring cyclists across calm starlit seas every single night.',
      'Unlike tight airline rows where knees bump tray tables for hours, ferry travelers stroll open breezy decks at twilight, eat hot grilled fish in bright cafeterias, read quietly in cozy window cabins, and glide into an island harbor just as dawn breaks over stone bell towers.',
      'Traveling by sea preserves the magical physical sense of crossing real distance rather than teleporting drowsily between identical concrete airport lounges.',
    ],
    [
      ['gleaming', '/ˈɡliː.mɪŋ/', 'adj', 'Clean, bright, and shining softly in harbor light.', 'Gleaming white passenger ferries depart the stone quay every evening at nine.'],
      ['twilight', '/ˈtwaɪ.laɪt/', 'noun', 'The calm deep-blue glow right after sunset while stars appear.', 'Travelers lingered along the breezy upper deck through violet twilight.'],
      ['teleport', '/ˈtel.ɪ.pɔːrt/', 'verb', 'To arrive abruptly with zero physical feel of crossing the miles between.', 'Flights feel like teleporting drowsily between identical concrete lounges.'],
      ['gliding', '/ˈɡlaɪ.dɪŋ/', 'adj', 'Slipping quietly and smoothly into port across calm dawn waves.', 'Waking up gliding into Palermo harbor at sunrise is unforgettable.'],
    ],
    [
      ['Which three overnight Mediterranean and Nordic ferry routes are named in paragraph 1?', ['Athens–Crete, Helsinki–Stockholm, and Naples–Palermo', 'London–Paris and Rome–Milan', 'Tokyo–Osaka and Seoul–Busan', 'Lisbon–Madrid'], 0, 'Paragraph 1 lists Athens–Crete, Helsinki–Stockholm, and Naples–Palermo.'],
      ['How does space aboard an overnight ferry compare with cramped airline cabins?', ['Ferry seats are narrower', 'Riders can stroll breezy decks, dine comfortably, and sleep in cabins', 'Passengers stay buckled', 'Windows stay shut'], 1, 'Paragraph 2 highlights strolling open decks, hot meals, and cozy cabins.'],
      ['Around what scenic time of day do these overnight boats enter island ports?', ['Midnight', 'High noon', 'Just as dawn breaks over stone bell towers', 'Late afternoon'], 2, 'Paragraph 2 says just as dawn breaks over stone bell towers.'],
      ['What deeper travel pleasure does sea travel preserve compared with flying?', ['Lower luggage limits', 'Faster check-in', 'Free internet', 'A genuine physical sense of crossing real distance across water'], 3, 'Paragraph 3 celebrates preserving the magical physical sense of crossing distance.'],
    ],
  ],
  [
    'read-sol-i65', 'How Quiet Ergonomic Tweaks Rescue Home Desks Without Expensive Chairs', 'B1', 'Home Office', 3,
    [
      'Remote workers battling tight shoulders often assume the only cure is buying a twelve-hundred-dollar designer ergonomic chair — while overlooking three free posture glitches staring right across their dining table.',
      'First, raise laptop screens to natural eye level atop two thick hardcover dictionaries and plug in an inexpensive external keyboard so your chin stays parallel to the floor instead of drooping downward for eight hours. Second, slide a folded bath towel behind your lower back if your wooden chair feels flat. Third, rest your feet solidly flat on a low box rather than dangling.',
      'Those five-minute household tweaks align neck, spine, and wrists cleanly and relieve stubborn shoulder ache within days.',
    ],
    [
      ['glitch', '/ɡlɪtʃ/', 'noun', 'A small easily fixed mistake or flaw in your setup.', 'Three tiny posture glitches cause most home-office neck strain.'],
      ['droop', '/druːp/', 'verb', 'To bend heavily downward and forward out of natural alignment.', 'Low laptop screens make heads droop forward for hours daily.'],
      ['parallel', '/ˈpær.ə.lel/', 'adj', 'Level and straight across rather than tilted awkwardly down or up.', 'Raise your screen until your chin rests cleanly parallel to the floor.'],
      ['align', '/əˈlaɪn/', 'verb', 'To bring bones and posture smoothly into balanced natural line.', 'Simple desk props align neck, spine, and wrists effortlessly.'],
    ],
    [
      ['What free household item can raise a laptop screen to proper eye level?', ['Two thick hardcover dictionaries', 'Soft pillows', 'Glass bowls', 'Small plates'], 0, 'Paragraph 2 recommends stacking two thick hardcover dictionaries.'],
      ['What inexpensive accessory should pair with a raised laptop?', ['A second lamp', 'An external keyboard', 'New headphones', 'A desk rug'], 1, 'Paragraph 2 advises plugging in an inexpensive external keyboard.'],
      ['What simple home item adds comfortable lower-back support to a flat wooden chair?', ['A thin magazine', 'Cold water bottles', 'A neatly folded bath towel', 'Extra coats'], 2, 'Paragraph 2 suggests sliding a folded bath towel behind your lower back.'],
      ['How should your feet rest while working at a table?', ['Tucked under wheels', 'Dangling freely', 'Crossed tightly', 'Solidly flat on the floor or a low box'], 3, 'Paragraph 2 recommends resting feet solidly flat on a low box.'],
    ],
  ],
  [
    'read-sol-i66', 'Why Municipal Tool-Free Repair Laws Are Helping Historic Clocks Tick Again', 'B2', 'Craft Preservation', 3,
    [
      'High atop town halls and medieval guild squares, mechanical turret clocks kept urban rhythms faithfully for four centuries — until shrinking municipal craft budgets left dozens silent or replaced by dull electric motors.',
      'A growing movement of European heritage guilds now pairs master horologists with young vocational apprentices to restore hand-forged iron escapements, clean brass gear trains, and publish open digital repair manuals for every historic mechanism.',
      'Hearing an authentic hand-wound chime ring steadily across a sunlit market square reminds citizens that patient maintenance is an art every generation owes to the next.',
    ],
    [
      ['turret', '/ˈtɜːr.ɪt/', 'noun', 'A tall narrow stone tower crowning a historic civic hall or castle.', 'Restored iron gears now turn smoothly inside the old turret clock.'],
      ['horologist', '/hɒˈrɒl.ə.dʒɪst/', 'noun', 'A skilled master craftsperson who builds and restores mechanical clocks.', 'Master horologists are training fresh young apprentices across Europe.'],
      ['escapement', '/ɪˈskeɪp.mənt/', 'noun', 'The precision ticking heart inside a mechanical clock that regulates steady time.', 'Cleaning the hand-forged escapement restored accurate hourly chimes.'],
      ['vocational', '/voʊˈkeɪ.ʃən.əl/', 'adj', 'Focused on practical hands-on skilled trade training.', 'Vocational apprenticeships keep irreplaceable restoration skills alive.'],
    ],
    [
      ['Why did dozens of historic mechanical town-hall clocks fall silent in recent decades?', ['Shrinking municipal craft budgets and replacements with dull electric motors', 'Bells vanished', 'Towers collapsed', 'Electricity failed'], 0, 'Paragraph 1 cites shrinking craft budgets and dull electric replacements.'],
      ['How are heritage guilds passing fragile clockmaking expertise to younger generations?', ['Online quizzes only', 'Pairing master horologists directly with young vocational apprentices', 'Closing towers', 'Selling parts'], 1, 'Paragraph 2 highlights pairing master horologists with young vocational apprentices.'],
      ['What open resource are restoration teams publishing for future caretakers?', ['Paid novels', 'Postcards', 'Open digital repair manuals for every historic mechanism', 'Radio shows'], 2, 'Paragraph 2 mentions open digital repair manuals for every mechanism.'],
      ['What civic lesson closes paragraph 3?', ['Build taller towers', 'Buy smartwatches', 'Avoid brass gears', 'Patient maintenance is an art every generation owes to the next'], 3, 'Paragraph 3 states patient maintenance is an art every generation owes to the next.'],
    ],
  ],
  [
    'read-sol-i67', 'How Learning Active Reading Margin Symbols Sharpens Retention', 'B1', 'Study Craft', 3,
    [
      'Gliding passively from page one to page forty with a smooth coffee mug often leaves students struggling to locate key evidence two weeks later when writing an essay or preparing for a seminar.',
      'Experienced readers keep a sharp graphite pencil in hand and mark light margin codes as they go: a crisp star beside core theses, a question mark beside claims that need checking, and two underlined words summarizing each page at the top corner.',
      'Transforming reading from passive viewing into a brisk pencil conversation cuts exam review time in half and builds sharp critical thinking.',
    ],
    [
      ['margin', '/ˈmɑːr.dʒɪn/', 'noun', 'The clean blank border running alongside printed text on a book page.', 'Light pencil symbols in the margin make key arguments effortless to find.'],
      ['thesis', '/ˈθiː.sɪs/', 'noun', 'The central main claim an author argues across a chapter or essay.', 'Mark a crisp star right beside the author’s core thesis.'],
      ['seminar', '/ˈsem.ɪ.nɑːr/', 'noun', 'A lively small university or workshop discussion class.', 'Margin summaries help you contribute sharply during weekly seminars.'],
      ['retention', '/rɪˈten.ʃən/', 'noun', 'The lasting ability to remember and apply what you studied.', 'Active pencil annotation doubles long-term reading retention.'],
    ],
    [
      ['What simple tool turns passive page-turning into active dialogue?', ['A sharp graphite pencil for light margin symbols', 'Four colored markers', 'A ruler', 'Sticky tape'], 0, 'Paragraph 2 recommends keeping a sharp graphite pencil in hand.'],
      ['What does drawing a light question mark in the margin signal?', ['Favorite quote', 'A claim that needs extra checking or questioning', 'Chapter ending', 'Easy vocabulary'], 1, 'Paragraph 2 assigns a question mark to claims needing verification.'],
      ['What brief habit at the top corner of each page speeds up later review?', ['Writing the date', 'Drawing doodles', 'Jotting two words summarizing that page’s core point', 'Counting sentences'], 2, 'Paragraph 2 suggests two words summarizing each page at the top corner.'],
      ['By how much can active margin coding trim exam review time?', ['Zero change', 'Ten percent', 'Five minutes', 'Roughly in half'], 3, 'Paragraph 3 notes it cuts exam review time in half.'],
    ],
  ],
  [
    'read-sol-i68', 'Why Public Urban Orchards Are Sprouting Across European Parks', 'B1', 'Urban Greening', 3,
    [
      'Traditional civic parks planted mostly ornamental hedges and clipped grass lawns that look neat yet feed neither people nor local birds. Across Bristol, Vienna, and Berlin, community groups are quietly weaving edible fruit trees right back into shared parkland.',
      'Volunteers plant hardy heirloom apples, juicy Conference pears, figs, and tart cherries along sunny park edges, marked with friendly brass signs noting harvest months so families pick fruit only when truly sweet and ripe.',
      'In late September, neighbors arrive with canvas bags and wooden fruit-pickers, turning municipal greenery into delicious free neighborhood abundance.',
    ],
    [
      ['ornamental', '/ˌɔːr.nəˈmen.təl/', 'adj', 'Planted purely to look tidy rather than yielding food or rich wildlife habitat.', 'Cities are replacing plain ornamental shrubs with hardy fruit trees.'],
      ['edible', '/ˈed.ə.bəl/', 'adj', 'Safe, fresh, and delicious to harvest and eat.', 'Edible public parks reconnect city children with real seasonal fruit.'],
      ['tart', '/tɑːrt/', 'adj', 'Pleasantly crisp, bright, and gently sour rather than cloying.', 'Tart summer cherries bake into unforgettable neighborhood pies.'],
      ['sprout', '/spraʊt/', 'verb', 'To spring up energetically across new places.', 'Community orchards have sprouted across dozens of European suburbs.'],
    ],
    [
      ['Which three cities are highlighted for weaving edible fruit trees into public parks?', ['Bristol, Vienna, and Berlin', 'Athens, Rome, and Madrid', 'Oslo, Bern, and Dublin', 'Paris and Lyon'], 0, 'Paragraph 1 names Bristol, Vienna, and Berlin.'],
      ['How do friendly brass signs beside public fruit trees prevent unripe picking?', ['By charging fines', 'By noting exact harvest months so families pick when truly ripe', 'By banning bags', 'By locking gates'], 1, 'Paragraph 2 notes signs list harvest months so fruit is picked ripe.'],
      ['Which four fruits are planted in the example community orchards?', ['Bananas, mangoes, dates, and limes', 'Grapes, olives, lemons, and melons', 'Heirloom apples, Conference pears, figs, and tart cherries', 'Peaches only'], 2, 'Paragraph 2 names apples, Conference pears, figs, and tart cherries.'],
      ['During what season do neighbors gather with canvas bags and fruit-pickers?', ['Mid-January', 'Early March', 'Hot July', 'Late September'], 3, 'Paragraph 3 pictures late September harvests.'],
    ],
  ],
  [
    'read-sol-i69', 'How Calm Debrief Rituals Help Creative Teams Learn Without Blame', 'B2', 'Leadership', 3,
    [
      'Whenever a software launch hits a late-night snag or an event runs twenty minutes behind schedule, anxious teams often swing between two unhelpful extremes: brushing the slip completely under the rug, or hunting tensely for one person to blame.',
      'High-trust engineering and design studios run crisp thirty-minute "blameless retrospectives" forty-eight hours later instead. Everyone examines timeline facts together — "Where did our checklist stay vague? What warning sign appeared at noon?" — treating system gaps as shared puzzles rather than personal flaws.',
      'Teams that feel safe naming honest mistakes openly catch small risks weeks earlier next quarter and build durable mutual loyalty.',
    ],
    [
      ['snag', '/snæɡ/', 'noun', 'An unexpected hitch or technical problem during a launch.', 'A calm checklist helped the crew resolve the payment snag swiftly.'],
      ['retrospective', '/ˌret.rəˈspek.tɪv/', 'noun', 'A structured team review session reflecting honestly on what worked and what to improve.', 'Forty-eight hours after launch, we hold a brisk blameless retrospective.'],
      ['under the rug', '/ˈʌn.dər ðə rʌɡ/', 'phrase', 'Hidden away quietly to avoid uncomfortable yet useful review.', 'Sweeping small glitches under the rug ensures they repeat next month.'],
      ['loyalty', '/ˈlɔɪ.əl.ti/', 'noun', 'Deep steady mutual trust and support among colleagues.', 'Blameless learning builds lasting loyalty across busy product teams.'],
    ],
    [
      ['What two unhelpful extremes do anxious teams fall into after a launch hitch?', ['Ignoring the slip completely or hunting tensely for one person to blame', 'Taking a vacation or hiring', 'Writing books or emails', 'Delaying lunch'], 0, 'Paragraph 1 contrasts brushing slips under the rug with hunting for blame.'],
      ['When do high-trust studios schedule their thirty-minute blameless retrospective?', ['Two months later', 'Forty-eight hours after the event', 'Five seconds after', 'Once a year'], 1, 'Paragraph 2 specifies forty-eight hours later.'],
      ['How do blameless retrospectives frame mistakes during discussion?', ['As career failures', 'As secret jokes', 'As shared system and checklist puzzles rather than personal flaws', 'As legal breaches'], 2, 'Paragraph 2 states treating system gaps as shared puzzles rather than personal flaws.'],
      ['What positive habit grows when teammates feel safe admitting honest errors?', ['Longer meetings', 'Fewer deadlines', 'Slower launches', 'Catching small risks weeks earlier next quarter with stronger loyalty'], 3, 'Paragraph 3 notes catching risks weeks earlier and building mutual loyalty.'],
    ],
  ],
  [
    'read-sol-i70', 'Why Acoustic Instruments Still Anchor Live Storytelling Nights', 'B1', 'Performing Arts', 3,
    [
      'Massive stadium concerts dazzle spectators with towering video walls and chest-rattling bass, yet tiny candlelit storytelling rooms holding forty chairs sell out weeks ahead in cities across the world.',
      'With nothing between performer and listener except one unamplified cello, an acoustic guitar, and an honest human voice, every quiet breath and subtle laugh travels cleanly across bare pine floorboards.',
      'In an era saturated with polished studio filters, audiences deeply crave raw, unrepeatable live warmth shared face to face in a single room.',
    ],
    [
      ['dazzle', '/ˈdæz.əl/', 'verb', 'To overwhelm audiences with bright flashy spectacle and grand scale.', 'Stadium laser shows dazzle crowds while intimate rooms move hearts deeply.'],
      ['unamplified', '/ˌʌnˈæm.plɪ.faɪd/', 'adj', 'Played purely with natural wooden resonance without electronic loudspeakers.', 'An unamplified cello filled the small timber loft effortlessly.'],
      ['saturated', '/ˈsætʃ.ə.reɪ.tɪd/', 'adj', 'Completely packed full of polished digital media everywhere you look.', 'Audiences saturated with flawless filters crave genuine live presence.'],
      ['unrepeatable', '/ˌʌn.rɪˈpiː.tə.bəl/', 'adj', 'Happening uniquely once in that exact shared evening moment.', 'Every acoustic storytelling night holds an unrepeatable human magic.'],
    ],
    [
      ['Roughly how many chairs fill the intimate storytelling rooms described in paragraph 1?', ['Forty chairs', 'Four thousand seats', 'Five hundred rows', 'Ten benches'], 0, 'Paragraph 1 pictures tiny candlelit rooms holding forty chairs.'],
      ['Which two natural acoustic instruments are pictured beside the storyteller’s voice?', ['Drums and horns', 'An unamplified cello and an acoustic guitar', 'Electric keyboards', 'Brass tubas'], 1, 'Paragraph 2 mentions one unamplified cello and an acoustic guitar.'],
      ['Why do modern audiences increasingly cherish small unamplified nights?', ['Tickets are free', 'Stadiums closed', 'Living amidst glossy digital filters makes people crave raw live warmth', 'Rooms have air conditioning'], 2, 'Paragraph 3 notes living in an era saturated with filters fuels craving for raw live warmth.'],
      ['What delicate details carry cleanly across bare wooden floors in tiny venues?', ['Loud bass waves', 'Video subtitles', 'Traffic echoes', 'Every quiet breath and subtle laugh'], 3, 'Paragraph 2 notes every quiet breath and subtle laugh travels cleanly.'],
    ],
  ],
  [
    'read-sol-i71', 'How Keeping a Small Emergency Power Kit Turns Storms Into Calm Evenings', 'B1', 'Preparedness', 3,
    [
      'When freezing winter gusts knock down neighborhood power lines at seven in the evening, most households spend the first anxious twenty minutes hunting blindly through kitchen drawers for dead flashlights and half-charged phones.',
      'Keeping one compact shoebox-sized kit tucked cleanly on a hall shelf turns sudden blackouts into cozy, stress-free nights: one rechargeable LED lantern, a fully charged portable power bank, a deck of playing cards, two liters of drinking water, and a tin of spiced biscuits.',
      'Checking batteries twice a year when clocks change takes three minutes and ensures storms become candlelit card evenings instead of frantic scrambles.',
    ],
    [
      ['blackout', '/ˈblæk.aʊt/', 'noun', 'A sudden temporary loss of household electric power across a district.', 'A compact shelf kit makes winter power blackouts remarkably calm.'],
      ['compact', '/kəmˈpækt/', 'adj', 'Neatly sized to fit easily inside one small box without clutter.', 'Every essential fits cleanly inside one compact shoebox-sized bin.'],
      ['power bank', '/ˈpaʊ.ər bæŋk/', 'phrase', 'A pocket-sized rechargeable battery used to charge phones without wall outlets.', 'Keep one portable power bank topped up for sudden storm outages.'],
      ['outage', '/ˈaʊ.tɪdʒ/', 'noun', 'A stretch of hours when neighborhood electricity or internet stays down.', 'Playing cards turned a four-hour storm outage into cheerful family fun.'],
    ],
    [
      ['What panicked scene happens in unprepared homes when evening power cuts out?', ['Hunting blindly through drawers for dead flashlights and low phones', 'Going straight to sleep', 'Cooking banquets', 'Cleaning rugs'], 0, 'Paragraph 1 notes hunting blindly for dead flashlights and half-charged phones.'],
      ['About how large is the tidy emergency box recommended in paragraph 2?', ['A full closet', 'Shoebox-sized', 'A garage shelf', 'A suitcase'], 1, 'Paragraph 2 describes one compact shoebox-sized kit.'],
      ['When does paragraph 3 suggest checking and topping up kit batteries?', ['Every Monday', 'Never', 'Twice a year whenever clocks change', 'Only during storms'], 2, 'Paragraph 3 recommends checking twice a year when clocks change.'],
      ['What cheerful non-electronic item helps pass storm hours pleasantly?', ['A toaster', 'A heavy clock', 'Extra cords', 'A deck of playing cards and spiced biscuits'], 3, 'Paragraph 2 lists a deck of playing cards and a tin of spiced biscuits.'],
    ],
  ],
  [
    'read-sol-i72', 'Why Slow Journalism Weeklies Are Winning Back Tired News Readers', 'B2', 'Media Literacy', 3,
    [
      'Checking twenty-four-hour breaking-news push alerts twelve times before lunch floods nervous systems with half-verified fragments while rarely deepening anyone’s real grasp of how the world actually works.',
      'In response, thoughtfully edited weekly print and digital magazines — often called "slow journalism" — are enjoying loyal subscriber growth. Reporters take three full weeks to interview local experts, trace root historical context, and present calm long-form essays with clean maps instead of breathless ten-word headlines.',
      'Stepping back from minute-by-minute outrage to read one deeply reported Sunday morning journal leaves readers markedly better informed and far more peaceful.',
    ],
    [
      ['fragment', '/ˈfræɡ.mənt/', 'noun', 'A small disconnected snippet of breaking news lacking full context.', 'Constant push alerts feed anxious fragments instead of clear insight.'],
      ['long-form', '/ˈlɒŋ.fɔːrm/', 'adj', 'In-depth, richly reported essays exploring root causes calmly.', 'Weekend long-form journalism replaces noise with genuine clarity.'],
      ['breathless', '/ˈbreθ.ləs/', 'adj', 'Overly urgent and sensationalized to grab hurried clicks.', 'Slow editors replace breathless breaking banners with verified facts.'],
      ['outrage', '/ˈaʊt.reɪdʒ/', 'noun', 'Heated reactive anger stirred up rapidly by social feeds.', 'Stepping back from minute-by-minute outrage protects calm judgment.'],
    ],
    [
      ['What downside comes from checking breaking-news push alerts constantly before lunch?', ['It floods readers with anxious half-verified fragments without real depth', 'Phones charge slower', 'Magazines close', 'Headlines vanish'], 0, 'Paragraph 1 notes flooding systems with half-verified fragments while rarely deepening grasp.'],
      ['How long might a slow-journalism reporter spend preparing one balanced feature?', ['Thirty minutes', 'Three full weeks interviewing local experts and tracing context', 'One afternoon', 'Ten seconds'], 1, 'Paragraph 2 states reporters take three full weeks to interview experts and trace context.'],
      ['What visual aid often accompanies calm weekend long-form essays?', ['Flashing ads', 'Pop-up polls', 'Clean explanatory maps', 'Tiny banners'], 2, 'Paragraph 2 mentions clean maps alongside long-form essays.'],
      ['How do subscribers generally feel after trading live outrage alerts for one Sunday journal?', ['Out of touch', 'More stressed', 'Bored immediately', 'Markedly better informed and far more peaceful'], 3, 'Paragraph 3 concludes readers feel markedly better informed and far more peaceful.'],
    ],
  ],
];

export const SOLSTICE_INTERMEDIATE_READINGS_C: ReadingPassage[] = ROWS.map(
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
