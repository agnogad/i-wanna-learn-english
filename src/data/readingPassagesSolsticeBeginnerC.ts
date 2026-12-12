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
    'read-sol-b49', 'Why Brewing Loose-Leaf Tea Takes Barely More Time Than Bags', 'A1', 'Food & Drink', 2,
    [
      'Many tea drinkers stick to plain paper tea bags simply because loose leaves look ceremonial and complicated. Yet brewing whole-leaf Earl Grey, green sencha, or dried chamomile requires only one small stainless-steel basket strainer.',
      'Scoop a single teaspoon of whole leaves into the mesh basket, pour hot water gently over the rim, and let the leaves unfurl freely for three minutes. Whole leaves keep natural aromatic oils that crushed bag dust loses months earlier.',
      'Rinsing the tiny metal strainer takes five seconds, creates zero bleached paper waste, and delivers noticeably richer flavor in every mug.',
    ],
    [
      ['unfurl', '/ʌnˈfɜːrl/', 'verb', 'To open out gently and spread flat as leaves soak in hot water.', 'Whole green tea leaves slowly unfurl inside the warm glass mug.'],
      ['strainer', '/ˈstreɪ.nər/', 'noun', 'A fine mesh basket used to hold tea leaves while water flows through.', 'Drop one teaspoon of chamomile into the steel strainer.'],
      ['aromatic', '/ˌær.əˈmæt.ɪk/', 'adj', 'Having a rich, pleasant natural scent.', 'Whole dried leaves hold far more aromatic essential oil.'],
      ['ceremonial', '/ˌser.ɪˈmoʊ.ni.əl/', 'adj', 'Formal and elaborate like a special traditional ritual.', 'Daily loose-leaf brewing is simple rather than ceremonial.'],
    ],
    [
      ['What simple tool is all you need to brew loose-leaf tea in one mug?', ['A giant kettle stand', 'One small stainless-steel basket strainer', 'Three clay teapots', 'Paper filters'], 1, 'Paragraph 1 notes only one small basket strainer is needed.'],
      ['Why do whole tea leaves taste fuller than crushed bag dust?', ['They hold natural aromatic oils longer', 'They contain added sugar', 'They boil hotter', 'They dissolve completely'], 0, 'Paragraph 2 explains whole leaves retain natural aromatic oils.'],
      ['How long does paragraph 2 suggest steeping the leaves?', ['Thirty seconds', 'Three minutes', 'Twenty minutes', 'One hour'], 1, 'Paragraph 2 recommends letting leaves unfurl for three minutes.'],
      ['What waste does switching to a metal strainer eliminate?', ['Glass cups', 'Bleached paper waste', 'Tap water', 'Metal spoons'], 1, 'Paragraph 3 notes it creates zero bleached paper waste.'],
    ],
  ],
  [
    'read-sol-b50', 'How Morning Stretches Help Your Feet After Long Shifts', 'A2', 'Everyday Health', 2,
    [
      'Nurses, retail clerks, teachers, and kitchen cooks spend eight hours standing on hard tile floors, often waking up the next morning with tender heels and tight arches.',
      'Before rushing straight to the shower, sit on the edge of the bed and gently roll a chilled rubber tennis ball under each bare foot for sixty seconds. Follow with ten slow ankle circles in both directions.',
      'Those three relaxed minutes soften tight plantar fibers and make every morning step across the hallway feel light and springy.',
    ],
    [
      ['arch', '/ɑːrtʃ/', 'noun', 'The curved middle underside of the human foot.', 'Rolling a soft ball eases tension along a sore foot arch.'],
      ['tender', '/ˈten.dər/', 'adj', 'Sore or slightly sensitive when pressed.', 'Long shifts on stone tiles can leave heels feeling tender.'],
      ['springy', '/ˈsprɪŋ.i/', 'adj', 'Light, bouncy, and comfortable when stepping.', 'Gentle stretches leave tired feet feeling light and springy.'],
      ['chilled', '/tʃɪld/', 'adj', 'Pleasantly cool after resting in a refrigerator.', 'A chilled rubber ball soothes sore muscles comfortably.'],
    ],
    [
      ['Which workers are mentioned as spending eight hours on hard floors?', ['Pilots and writers', 'Nurses, retail clerks, teachers, and kitchen cooks', 'Drivers and swimmers', 'Painters only'], 1, 'Paragraph 1 names nurses, retail clerks, teachers, and kitchen cooks.'],
      ['What simple household item is rolled under each bare foot?', ['A glass jar', 'A chilled rubber tennis ball', 'A wooden spoon', 'A rolled towel'], 1, 'Paragraph 2 suggests rolling a chilled rubber tennis ball.'],
      ['How long should you roll each foot?', ['Sixty seconds', 'Ten minutes', 'Five seconds', 'Half an hour'], 0, 'Paragraph 2 specifies sixty seconds per foot.'],
      ['What quick follow-up movement finishes the routine?', ['Fifty jump squats', 'Ten slow ankle circles in both directions', 'Running upstairs', 'Standing on tiptoes for ten minutes'], 1, 'Paragraph 2 recommends ten slow ankle circles in both directions.'],
    ],
  ],
  [
    'read-sol-b51', 'Why Quiet Train Stations Often Have Grand Public Bookcases', 'A2', 'Travel & Culture', 2,
    [
      'Waiting twenty-five minutes for a regional connection at a small European railway hall used to mean pacing beside cold vending machines. Today, many stations tuck tall oak bookcases right inside the main waiting room.',
      'Travelers who finish a paperback novel on the morning express leave it neatly on the shelf and pick up a biography, short-story collection, or mystery thriller for the return leg.',
      'Nobody scans barcodes or charges late fees — trust keeps the shelves full and turns station waits into pleasant browsing stops.',
    ],
    [
      ['connection', '/kəˈnek.ʃən/', 'noun', 'A second train or flight you transfer onto during a trip.', 'We had a twenty-minute wait before our northern train connection.'],
      ['pace', '/peɪs/', 'verb', 'To walk restlessly back and forth while waiting.', 'Browsing free shelves beats pacing beside vending machines.'],
      ['return leg', '/rɪˈtɜːrn leɡ/', 'phrase', 'The homeward part of a round-trip journey.', 'She grabbed a short mystery novel for her evening return leg.'],
      ['browsing', '/ˈbraʊ.zɪŋ/', 'noun', 'Looking casually through books or displays for pleasure.', 'Quiet browsing turns dull delays into a calm pause.'],
    ],
    [
      ['Where are the free oak bookcases placed inside regional railway stations?', ['On top of locomotives', 'Right inside the main waiting room', 'Locked in ticket vaults', 'Out on rainy tracks'], 1, 'Paragraph 1 notes tall oak bookcases sit inside the main waiting room.'],
      ['How do travelers keep the shelves stocked?', ['By paying library fines', 'By leaving finished books and picking up another', 'By mailing boxes weekly', 'By buying new sets'], 1, 'Paragraph 2 explains riders leave finished paperbacks and pick up new ones.'],
      ['What keeps the system running smoothly without barcodes or late fees?', ['Security gates', 'Mutual trust among travelers', 'Strict timers', 'Paid guards'], 1, 'Paragraph 3 states trust keeps the shelves full.'],
      ['What dull habit do station bookcases replace?', ['Missing trains', 'Pacing restlessly beside cold vending machines', 'Buying tickets', 'Checking luggage'], 1, 'Paragraph 1 contrasts pacing beside vending machines with browsing.'],
    ],
  ],
  [
    'read-sol-b52', 'How Choosing One Color Palette Simplifies Weekend Packing', 'A2', 'Style & Travel', 2,
    [
      'Overpacking usually happens when travelers toss in five bright shirts that clash with three different pairs of trousers, forcing them to pack extra jackets and shoes just to make outfits match.',
      'A classic travel trick is choosing two quiet neutral colors — such as navy and cream, or charcoal and olive — plus one bright scarf or cardigan for cheerful accent.',
      'Suddenly every single top pairs effortlessly with every pair of pants, shrinking a heavy suitcase into one light cabin bag without ever repeating the exact same look.',
    ],
    [
      ['clash', '/klæʃ/', 'verb', 'To look mismatched or unpleasant when worn together.', 'Bright orange pants can clash with patterned pink sweaters.'],
      ['neutral', '/ˈnjuː.trəl/', 'adj', 'Calm basic shades like navy, cream, gray, or olive that match easily.', 'Neutral basics mix cleanly across an entire five-day trip.'],
      ['accent', '/ˈæk.sent/', 'noun', 'A small pop of bright color that livens up a simple outfit.', 'A warm terracotta scarf adds a cheerful accent to navy wool.'],
      ['shrink', '/ʃrɪŋk/', 'verb', 'To reduce something in size or bulk.', 'Matching two neutral tones shrinks a heavy trunk to a small bag.'],
    ],
    [
      ['What usually causes travelers to overpack extra shoes and jackets?', ['Tossing in clashing colors that do not mix well', 'Small closets', 'Cold hotels', 'Heavy soap'], 0, 'Paragraph 1 blames packing clashing shirts and trousers.'],
      ['How many neutral base colors does paragraph 2 recommend picking?', ['Six bright neon tones', 'Two quiet neutral colors', 'Ten patterns', 'Only white'], 1, 'Paragraph 2 suggests choosing two quiet neutral colors.'],
      ['What small item can add a lively pop of color easily?', ['Three winter coats', 'One bright scarf or cardigan', 'Extra boots', 'A large hatbox'], 1, 'Paragraph 2 recommends one bright scarf or cardigan.'],
      ['What is the main luggage benefit of a coordinated palette?', ['Every top matches every bottom, shrinking bags to cabin size', 'Clothes never wrinkle', 'Bags become waterproof', 'Flights get cheaper'], 0, 'Paragraph 3 highlights shrinking a heavy suitcase into one light cabin bag.'],
    ],
  ],
  [
    'read-sol-b53', 'Why Washing Fresh Berries Right Before Eating Keeps Them Sweet', 'A1', 'Kitchen Tips', 2,
    [
      'Bringing home a bright basket of ripe strawberries or raspberries often tempts people to wash the entire box under the tap immediately before storing it in the refrigerator.',
      'Unfortunately, delicate berry skins absorb extra surface water quickly, causing them to soften and turn fuzzy inside cold drawers within forty-eight hours.',
      'Store unwashed berries loosely in a container lined with one dry paper towel, and rinse only the small handful you plan to eat right at the table. Your fruit will stay crisp and fragrant twice as long.',
    ],
    [
      ['delicate', '/ˈdel.ɪ.kət/', 'adj', 'Soft, fragile, and easily bruised or spoiled.', 'Raspberries have delicate skins that bruise under strong water streams.'],
      ['absorb', '/əbˈzɔːrb/', 'verb', 'To soak up moisture slowly.', 'Washed fruit absorbs leftover droplets and spoils much sooner.'],
      ['handful', '/ˈhænd.fʊl/', 'noun', 'The small amount of berries or nuts that fits comfortably in one palm.', 'Rinse just one handful of blueberries for morning oats.'],
      ['fragrant', '/ˈfreɪ.ɡrənt/', 'adj', 'Having a sweet, fresh, inviting aroma.', 'Dry storage keeps summer strawberries firm and fragrant.'],
    ],
    [
      ['What happens when you wash an entire box of berries before refrigerating them?', ['They taste sweeter', 'They soften and spoil within forty-eight hours', 'They turn crunchy', 'They last a month'], 1, 'Paragraph 2 explains extra moisture makes berries soften and spoil within 48 hours.'],
      ['What should line the storage container for unwashed berries?', ['Wet foil', 'One dry paper towel', 'Ice cubes', 'Plastic wrap'], 1, 'Paragraph 3 advises lining the container with one dry paper towel.'],
      ['When is the best moment to rinse berries?', ['Right before eating a small handful', 'At the market stall', 'Two days earlier', 'After freezing'], 0, 'Paragraph 3 recommends rinsing only the handful you plan to eat.'],
      ['How much longer does fruit stay crisp with this dry storage method?', ['Twice as long', 'Ten minutes longer', 'Half as long', 'One year'], 0, 'Paragraph 3 states fruit stays crisp and fragrant twice as long.'],
    ],
  ],
  [
    'read-sol-b54', 'How Public Drinking Fountains Make Summer Cities Walkable', 'A2', 'Civic Life', 2,
    [
      'Strolling through Rome, Vienna, or Zurich on a blazing August afternoon reveals one charming civic feature on almost every corner: cast-iron or carved stone fountains streaming crisp, cool mountain drinking water free of charge.',
      'Locals and tourists simply hold a reusable steel bottle under the arched spout for ten seconds instead of buying expensive single-use plastic bottles at corner kiosks.',
      'Clean public water stations keep elderly walkers cool, save millions of disposable bottles yearly, and remind everyone that basic comfort belongs to the whole city.',
    ],
    [
      ['blazing', '/ˈbleɪ.zɪŋ/', 'adj', 'Intensely sunny and hot.', 'Shade trees and cool fountains make blazing summer afternoons bearable.'],
      ['spout', '/spaʊt/', 'noun', 'A narrow metal pipe or curved mouth through which water pours.', 'Hold your bottle neatly beneath the bronze fountain spout.'],
      ['reusable', '/ˌriːˈjuː.zə.bəl/', 'adj', 'Made to be refilled and used hundreds of times.', 'Carrying one reusable flask saves money and street litter.'],
      ['civic', '/ˈsɪv.ɪk/', 'adj', 'Belonging to a city and shared openly by all citizens.', 'Public drinking fountains are a welcoming civic tradition.'],
    ],
    [
      ['Which three European cities are cited for free street drinking fountains?', ['Paris, Oslo, and Madrid', 'Rome, Vienna, and Zurich', 'Dublin, Prague, and Lisbon', 'Athens, Warsaw, and Brussels'], 1, 'Paragraph 1 names Rome, Vienna, and Zurich.'],
      ['What wasteful habit do public fountains help reduce?', ['Buying single-use plastic water bottles', 'Walking slowly', 'Wearing hats', 'Carrying maps'], 0, 'Paragraph 2 notes refilling steel bottles replaces single-use plastic bottles.'],
      ['Who especially benefits from cool public water during summer heat?', ['Subway mechanics', 'Elderly walkers and everyone out strolling', 'Car dealers', 'Indoor clerks only'], 1, 'Paragraph 3 specifically mentions keeping elderly walkers cool.'],
      ['How much does it cost to refill a bottle at these carved fountains?', ['Two euros', 'Free of charge', 'Fifty cents', 'A monthly pass'], 1, 'Paragraph 1 explicitly states "free of charge."'],
    ],
  ],
  [
    'read-sol-b55', 'Why Keeping One Blank Evening Each Week Restores Joy', 'A2', 'Balance & Rest', 2,
    [
      'Calendars fill up faster than anyone notices: gym classes on Monday, team drinks on Tuesday, dentist visits on Wednesday, and errands stacked through Friday night. Soon even fun plans start feeling like exhausting appointments.',
      'Reserving just one completely unscheduled evening each week — perhaps Wednesday after six — gives your mind space to breathe. You decide in the moment whether to cook pasta slowly, read on the rug, or simply watch clouds drift by.',
      'Protecting one blank evening stops busy weeks from blurring together and makes every social dinner on other nights far more joyful.',
    ],
    [
      ['stacked', '/stækt/', 'adj', 'Piled closely one right after another with no gap.', 'Back-to-back errands stacked every evening leave zero calm.'],
      ['blur', '/blɜːr/', 'verb', 'To blend together quickly so individual days are hard to remember.', 'Without quiet pauses, hectic months blur together rapidly.'],
      ['reserve', '/rɪˈzɜːrv/', 'verb', 'To keep a block of time purposely protected for rest.', 'Reserve one quiet evening weekly with zero obligations.'],
      ['appointment', '/əˈpɔɪnt.mənt/', 'noun', 'A fixed scheduled meeting or duty at a set hour.', 'Even hobbies lose charm when packed like tight appointments.'],
    ],
    [
      ['What happens when even fun social plans fill every night of the week?', ['People save money', 'They start feeling like exhausting appointments', 'Sleep improves', 'Work disappears'], 1, 'Paragraph 1 notes fun plans start feeling like exhausting appointments.'],
      ['When does paragraph 2 suggest keeping a completely unscheduled slot?', ['Perhaps Wednesday after six', 'Only on New Year’s Eve', 'Every morning at five', 'During lunch'], 0, 'Paragraph 2 suggests perhaps Wednesday after six.'],
      ['How should you decide what to do on your blank evening?', ['Book tickets six months ahead', 'Decide freely in the moment', 'Follow a strict spreadsheet', 'Ask your boss'], 1, 'Paragraph 2 advises deciding in the moment.'],
      ['How does one quiet night affect your other social plans that week?', ['Makes them far more joyful', 'Cancels them all', 'Makes them longer', 'Causes guilt'], 0, 'Paragraph 3 says it makes social dinners on other nights far more joyful.'],
    ],
  ],
  [
    'read-sol-b56', 'How Cast-Iron Skillets Improve With Every Meal You Cook', 'A2', 'Kitchen Craft', 2,
    [
      'Most modern nonstick frying pans begin peeling after two or three years of weekday omelets and head straight to the landfill. A heavy cast-iron skillet works in the exact opposite direction.',
      'Each time you sauté onions, sear crisp potatoes, or bake golden cornbread in a drop of oil, heat bonds a thin glossy seasoning layer straight onto the iron. The pan actually becomes smoother and naturally nonstick every decade.',
      'Many families still fry Sunday pancakes on cast-iron skillets passed down happily from their grandparents sixty years ago.',
    ],
    [
      ['peel', '/piːl/', 'verb', 'To flake or lift away in thin worn strips.', 'Thin synthetic pan coatings often peel after two years.'],
      ['sear', '/sɪr/', 'verb', 'To brown food quickly over crisp high heat.', 'A preheated iron skillet sears mushrooms evenly without sticking.'],
      ['seasoning', '/ˈsiː.zən.ɪŋ/', 'noun', 'A smooth baked-on protective layer of oil that coats cast iron.', 'Gentle daily cooking builds a dark, glossy seasoning layer.'],
      ['pass down', '/pæs daʊn/', 'phrase', 'To hand an heirloom tool or recipe to younger family members.', 'This heavy skillet was passed down from my grandfather’s kitchen.'],
    ],
    [
      ['What usually happens to cheap nonstick pans after two or three years?', ['They get smoother', 'Their coating begins peeling and they are thrown out', 'They double in value', 'They turn to iron'], 1, 'Paragraph 1 notes coatings peel and head to the landfill.'],
      ['What happens to a cast-iron skillet over years of regular cooking?', ['It grows rougher', 'Oil bonds into a smoother, naturally nonstick surface', 'It stops heating', 'It shrinks'], 1, 'Paragraph 2 explains heat bonds a glossy seasoning layer that improves over decades.'],
      ['Which baked comfort food is mentioned in paragraph 2?', ['Golden cornbread', 'Ice cream pie', 'Cold jelly', 'Sponge cake'], 0, 'Paragraph 2 mentions baking golden cornbread.'],
      ['How old are some family skillets still used for Sunday pancakes?', ['Sixty years old', 'Two weeks old', 'Five months old', 'Two years old'], 0, 'Paragraph 3 notes skillets passed down from grandparents sixty years ago.'],
    ],
  ],
  [
    'read-sol-b57', 'Why Greeting Bus Drivers Brightens Everyone’s Morning Commute', 'A1', 'Kindness', 2,
    [
      'Stepping onto a crowded seven-thirty morning bus, most commuters stare straight down at their transit cards or headphones, barely glancing at the person steering forty passengers safely through icy intersections.',
      'A simple cheerful "Good morning!" when tapping your card — and a quick "Thank you!" when stepping off at the rear door — costs zero effort and visibly lifts the mood inside the whole cabin.',
      'Drivers often smile back, hold doors two extra seconds for running riders, and carry that small warmth down the entire morning route.',
    ],
    [
      ['steer', '/stɪr/', 'verb', 'To guide a bus, boat, or bicycle safely along its path.', 'The driver steered smoothly through narrow rain-slick streets.'],
      ['intersection', '/ˌɪn.tərˈsek.ʃən/', 'noun', 'A busy place where two or more roads cross each other.', 'Always pause and look both ways at crowded intersections.'],
      ['visibly', '/ˈvɪz.ə.bli/', 'adv', 'In a clear way that anyone watching can easily notice.', 'His tired shoulders visibly relaxed after two cheerful greetings.'],
      ['rear', '/rɪr/', 'adj', 'Located at the back end of a bus or building.', 'Passengers thanked the driver loudly before exiting the rear door.'],
    ],
    [
      ['What do most commuters stare at while boarding early buses?', ['Out the back glass', 'Down at transit cards or headphones', 'At street signs', 'At ceiling clocks'], 1, 'Paragraph 1 notes riders stare at transit cards or headphones.'],
      ['What two simple phrases does paragraph 2 recommend using?', ['"Hurry up" and "Watch out"', '"Good morning!" and "Thank you!"', '"Nice weather" and "Goodbye"', '"Move back" and "Stop"'], 1, 'Paragraph 2 suggests "Good morning!" and "Thank you!"'],
      ['How do drivers often respond to warm greetings from passengers?', ['They ignore everyone', 'They smile back and hold doors for running riders', 'They drive past stops', 'They turn off lights'], 1, 'Paragraph 3 notes smiling back and holding doors two extra seconds.'],
      ['Around how many passengers might one bus driver guide safely?', ['Forty passengers', 'Three passengers', 'Two hundred', 'One'], 0, 'Paragraph 1 mentions steering forty passengers safely.'],
    ],
  ],
  [
    'read-sol-b58', 'How Storing Spices Away From Stove Heat Keeps Them Bold', 'A2', 'Cooking Tips', 2,
    [
      'Many home kitchens proudly display neat spice racks right above the boiling stovetop so paprika, cumin, and dried oregano stay within arm’s reach while cooking.',
      'Unfortunately, rising steam, heat, and bright window sunlight quickly bleach vibrant red paprika into pale tasteless dust within just a few months.',
      'Moving your spice jars inside one cool, dark cupboard just two steps away keeps aromas punchy for over a year and makes simple weeknight soups taste far more vibrant.',
    ],
    [
      ['bleach', '/bliːtʃ/', 'verb', 'To fade bright color and strength away through sunlight or heat.', 'Direct afternoon sun can bleach red paprika pale within weeks.'],
      ['punchy', '/ˈpʌn.tʃi/', 'adj', 'Rich, bright, and lively in flavor or aroma.', 'Fresh toasted cumin gives lentil stew a warm, punchy aroma.'],
      ['cupboard', '/ˈkʌb.ərd/', 'noun', 'A closed kitchen cabinet with shelves for jars and dishes.', 'Store olive oil and dried herbs inside a cool dark cupboard.'],
      ['arm’s reach', '/ɑːrmz riːtʃ/', 'phrase', 'Close enough to grab easily without stepping away.', 'Keep salt within arm’s reach, but tuck delicate spices out of steam.'],
    ],
    [
      ['Where do many home cooks mistakenly display their spice racks?', ['Inside the fridge', 'Right above the hot steaming stovetop', 'Under the sink', 'On the balcony'], 1, 'Paragraph 1 notes placing spice racks right above the boiling stovetop.'],
      ['What three forces ruin spices quickly?', ['Cold air, dark lids, and spoons', 'Rising steam, heat, and bright sunlight', 'Paper labels and glass', 'Wooden shelves'], 1, 'Paragraph 2 lists rising steam, heat, and bright window sunlight.'],
      ['Where should spices live instead?', ['Inside one cool, dark cupboard nearby', 'On a sunny windowsill', 'Beside the oven door', 'In open bowls'], 0, 'Paragraph 3 advises a cool, dark cupboard two steps away.'],
      ['How long do properly stored spices stay punchy and aromatic?', ['Two days', 'Over a year', 'One week', 'Ten minutes'], 1, 'Paragraph 3 states aromas stay punchy for over a year.'],
    ],
  ],
  [
    'read-sol-b59', 'Why Listening to Podcasts at Normal Speed Aids English Fluency', 'A2', 'Language Learning', 2,
    [
      'Busy listeners sometimes speed up audiobooks or podcasts to 1.75× so they can finish twice as many episodes during a weekday commute. For native speakers skimming news, that trick saves minutes — yet for English learners, speeding up often backfires.',
      'At natural 1.0× speed, your ear catches subtle linking sounds, gentle pauses between clauses, and warm rising intonation that tells you whether a speaker feels amused, skeptical, or thrilled.',
      'Slowing down to natural pace lets your brain absorb real cadence rather than racing through flattened robotic chatter.',
    ],
    [
      ['backfire', '/ˌbækˈfaɪər/', 'verb', 'To produce the opposite of the helpful result you wanted.', 'Speeding up English audio too fast can backfire on listening growth.'],
      ['intonation', '/ˌɪn.təˈneɪ.ʃən/', 'noun', 'The natural rise and fall of a speaker’s voice pitch.', 'Rising intonation often signals curiosity or gentle surprise.'],
      ['cadence', '/ˈkeɪ.dəns/', 'noun', 'The smooth natural rhythm and flow of spoken sentences.', 'Listening at normal speed trains your ear to natural English cadence.'],
      ['skeptical', '/ˈskep.tɪ.kəl/', 'adj', 'Mildly doubtful or not immediately convinced.', 'Her subtle tone sounded gently skeptical of the claim.'],
    ],
    [
      ['Why do some commuters speed up podcasts to 1.75×?', ['To hear clearer accents', 'To finish twice as many episodes quickly', 'To save battery', 'Because speakers are silent'], 1, 'Paragraph 1 notes trying to finish twice as many episodes.'],
      ['What subtle details do learners catch at natural 1.0× speed?', ['Only loud nouns', 'Linking sounds, gentle pauses, and emotional intonation', 'Background traffic only', 'Written captions'], 1, 'Paragraph 2 highlights linking sounds, pauses, and rising intonation.'],
      ['How does paragraph 3 describe heavily sped-up audio?', ['Crystal clear', 'Flattened robotic chatter', 'Warm music', 'Easy to repeat'], 1, 'Paragraph 3 calls it flattened robotic chatter.'],
      ['What key musical quality of English does natural pace help your brain absorb?', ['Real cadence', 'Dictionary spelling', 'Font size', 'Long footnotes'], 0, 'Paragraph 3 says natural pace lets your brain absorb real cadence.'],
    ],
  ],
  [
    'read-sol-b60', 'How Community Fruit Swaps Share Backyard Abundance', 'A2', 'Neighborhoods', 2,
    [
      'Every August, one healthy backyard fig tree or plum branch suddenly drops forty kilos of sweet ripe fruit in a single week — far too much for one family to bake into jam before it spoils.',
      'In suburban towns from Melbourne to Portland, neighbors now gather on Sunday morning at a shady corner park with wicker baskets and simple folding tables. Someone with twenty extra zucchinis trades happily for sweet backyard lemons, rosemary bundles, or crisp green apples.',
      'Zero money changes hands, fresh food stays off compost heaps, and quiet neighbors leave trading family pie recipes.',
    ],
    [
      ['abundance', '/əˈbʌn.dəns/', 'noun', 'A joyful, generous plenty of something.', 'Late summer brought an abundance of sweet purple figs.'],
      ['wicker', '/ˈwɪk.ər/', 'adj', 'Woven neatly out of light natural reeds or willow twigs.', 'Neighbors carried bright lemons in sturdy wicker baskets.'],
      ['compost', '/ˈkɒm.pɒst/', 'noun', 'Decayed kitchen scraps and garden leaves turned back into soil.', 'Sharing surplus fruit keeps ripe plums off the compost pile.'],
      ['suburban', '/səˈbɜːr.bən/', 'adj', 'Located in residential neighborhoods outside a busy city center.', 'Many suburban streets have generous backyard citrus trees.'],
    ],
    [
      ['What happy seasonal problem do backyard fruit tree owners face in August?', ['Trees lose all leaves', 'One tree drops far more ripe fruit than one family can eat', 'Pies stop baking', 'Markets close'], 1, 'Paragraph 1 notes forty kilos of ripe fruit in a single week is too much for one family.'],
      ['How much money changes hands at these Sunday neighborhood swaps?', ['Ten dollars per basket', 'Zero — everything is traded freely', 'Half supermarket cost', 'Five dollars entry'], 1, 'Paragraph 3 explicitly notes zero money changes hands.'],
      ['Which two cities are named as hosting backyard produce swaps?', ['Melbourne and Portland', 'Cairo and Seoul', 'Madrid and Milan', 'Oslo and Bern'], 0, 'Paragraph 2 mentions Melbourne to Portland.'],
      ['What warm extra bonus do neighbors take home besides fresh fruit?', ['Plastic coupons', 'Family pie recipes and warmer friendships', 'Store receipts', 'Empty bags'], 1, 'Paragraph 3 notes neighbors leave trading family pie recipes.'],
    ],
  ],
  [
    'read-sol-b61', 'Why Keeping a Small Rain Gauge Fascinates Balcony Gardeners', 'A2', 'Everyday Science', 2,
    [
      'After a dramatic ten-minute summer thunderstorm, most apartment gardeners assume their patio herbs got soaked thoroughly and skip watering for three days — only to find bone-dry roots by Thursday.',
      'Placing a simple ten-centimeter clear plastic rain gauge beside your balcony pots reveals the real story. Quick noisy showers often drop barely two millimeters of water, while a quiet steady overnight drizzle can soak soil deeply.',
      'Glancing at those tiny blue lines takes two seconds and teaches you to read real local weather like an observant farmer.',
    ],
    [
      ['gauge', '/ɡeɪdʒ/', 'noun', 'A simple marked measuring tube or dial.', 'Our tiny balcony rain gauge showed only three millimeters last night.'],
      ['drizzle', '/ˈdrɪz.əl/', 'noun', 'Soft, light, steady rain made of fine droplets.', 'A gentle overnight drizzle soaked the flower beds thoroughly.'],
      ['bone-dry', '/ˌboʊnˈdraɪ/', 'adj', 'Completely dry with zero leftover moisture.', 'Under the bushy leaves, the potting soil stayed bone-dry.'],
      ['observant', '/əbˈzɜːr.vənt/', 'adj', 'Quick to notice small accurate clues in nature.', 'Tracking rainfall makes any balcony gardener more observant.'],
    ],
    [
      ['What common mistake do balcony gardeners make after a loud brief thunderstorm?', ['Over-fertilizing', 'Assuming pots are soaked and skipping watering too long', 'Bringing pots indoors', 'Trimming stems'], 1, 'Paragraph 1 notes they assume herbs are soaked and skip watering.'],
      ['How much rain do noisy ten-minute showers often actually drop?', ['Fifty millimeters', 'Barely two millimeters', 'Half a meter', 'Ten centimeters'], 1, 'Paragraph 2 says quick showers often drop barely two millimeters.'],
      ['Which type of rain actually soaks soil more deeply?', ['A quiet steady overnight drizzle', 'Loud thunder with dry wind', 'Two minutes of hail', 'Hot mist'], 0, 'Paragraph 2 notes a quiet steady overnight drizzle soaks soil deeply.'],
      ['How long does it take to read a balcony rain gauge?', ['Ten minutes', 'Two seconds', 'Half an hour', 'All morning'], 1, 'Paragraph 3 mentions two seconds.'],
    ],
  ],
  [
    'read-sol-b62', 'How Quiet Museum Mornings Change the Way You See Art', 'A2', 'Arts & Leisure', 2,
    [
      'Visiting a famous national art museum on a packed Saturday afternoon often means peering over tall shoulders and shuffling slowly down crowded rooms behind guided tour flags.',
      'Arriving fifteen minutes after opening doors on a Tuesday or Wednesday morning feels like stepping into another world. Galleries echo softly, velvet benches stand empty, and you can spend five quiet minutes admiring one painting up close.',
      'Looking deeply at just six artworks in calm silence leaves a far sharper memory than rushing past two hundred canvases in a noisy crowd.',
    ],
    [
      ['peer', '/pɪr/', 'verb', 'To look closely or stretch to see past an obstacle.', 'Crowds forced visitors to peer over shoulders to glimpse the portrait.'],
      ['shuffle', '/ˈʃʌf.əl/', 'verb', 'To walk very slowly in small steps inside a tight crowd.', 'Groups shuffled past famous paintings barely pausing for ten seconds.'],
      ['canvas', '/ˈkæn.vəs/', 'noun', 'A stretched cloth painting framed on a gallery wall.', 'Seeing brush strokes on an oil canvas up close is unforgettable.'],
      ['velvet', '/ˈvel.vət/', 'noun', 'Soft, plush woven fabric often covering museum benches.', 'We sat quietly on the wide velvet bench studying the harbor seascape.'],
    ],
    [
      ['When does paragraph 2 recommend visiting a major art museum?', ['Saturday at two', 'Fifteen minutes after opening on Tuesday or Wednesday morning', 'Five minutes before closing', 'Holiday afternoons'], 1, 'Paragraph 2 recommends arriving right after opening on Tuesday or Wednesday.'],
      ['What unpleasant crowd habit happens on busy Saturday afternoons?', ['Free snacks run out', 'Peering over shoulders and shuffling behind tour flags', 'Lights dim completely', 'Paintings get moved'], 1, 'Paragraph 1 describes peering over shoulders and shuffling behind flags.'],
      ['How many artworks does paragraph 3 suggest studying deeply?', ['Two hundred', 'Just six', 'One thousand', 'One only'], 1, 'Paragraph 3 recommends looking deeply at just six artworks.'],
      ['Why is quiet, slower museum viewing more rewarding?', ['Tickets are free', 'It leaves a far sharper memory than rushing past hundreds', 'You finish faster', 'Cafés stay closed'], 1, 'Paragraph 3 says it leaves a far sharper memory.'],
    ],
  ],
  [
    'read-sol-b63', 'Why Cleaning Out Your Coat Pockets Every Sunday Feels Great', 'A1', 'Tidy Living', 2,
    [
      'By Friday evening, everyday winter coat pockets mysteriously collect crumpled tram receipts, three stray coins, dried mint wrappers, a forgotten lip balm, and half a parking stub.',
      'Taking thirty seconds on Sunday evening to empty every jacket pocket onto a small entryway dish clears away tiny clutter before Monday starts. You instantly rescue missing keys or transit passes before the morning rush.',
      'Slipping your hands into crisp, empty pockets on a chilly Monday morning feels surprisingly calm and orderly.',
    ],
    [
      ['crumpled', '/ˈkrʌm.pəld/', 'adj', 'Crushed and wrinkled into messy folds.', 'He pulled four crumpled bakery receipts from his jacket pocket.'],
      ['stray', '/streɪ/', 'adj', 'Loose, scattered, or separated from where it belongs.', 'Drop stray coins into a small ceramic dish by the door.'],
      ['stub', '/stʌb/', 'noun', 'The small torn half of a ticket kept after entry.', 'A month-old cinema stub surfaced in my raincoat lining.'],
      ['orderly', '/ˈɔːr.dər.li/', 'adj', 'Neat, calm, and sensibly organized.', 'Starting Monday with empty pockets feels refreshingly orderly.'],
    ],
    [
      ['How long does the Sunday coat-pocket check take?', ['Twenty minutes', 'Thirty seconds', 'Ten minutes', 'One hour'], 1, 'Paragraph 2 says it takes thirty seconds.'],
      ['What useful items does clearing pockets help rescue before Monday?', ['Missing keys or transit passes', 'Extra scarves', 'Grocery bags', 'Old umbrellas'], 0, 'Paragraph 2 notes rescuing missing keys or transit passes.'],
      ['Where should loose coins and items be placed while emptying pockets?', ['Inside shoes', 'Onto a small entryway dish', 'On the bed', 'In the trash'], 1, 'Paragraph 2 suggests a small entryway dish.'],
      ['How does slipping hands into empty pockets feel on Monday morning?', ['Cold and bare', 'Surprisingly calm and orderly', 'Strange', 'Heavy'], 1, 'Paragraph 3 calls it surprisingly calm and orderly.'],
    ],
  ],
  [
    'read-sol-b64', 'How Local Repair Cafés Save Toasters and Lamps From Landfills', 'A2', 'Sustainability', 2,
    [
      'When a faithful desk lamp flickers out or a kitchen toaster stops popping, many shops simply say repairing costs almost as much as buying a brand-new plastic model.',
      'Once a month, volunteer electricians, tailors, and bike mechanics host free "Repair Cafés" inside community halls. Residents bring broken kettles, torn backpacks, or wobbly wooden chairs and sit right beside a skilled neighbor to fix them together.',
      'Guests sip hot coffee while learning how a five-cent fuse works, leaving with a working heirloom and far less electronic waste.',
    ],
    [
      ['flicker', '/ˈflɪk.ər/', 'verb', 'To blink weakly or unevenly before going out.', 'A loose cord made our vintage brass reading lamp flicker.'],
      ['tailor', '/ˈteɪ.lər/', 'noun', 'A skilled person who sews, mends, or adjusts clothing.', 'Volunteer tailors helped replace jammed winter jacket zippers.'],
      ['fuse', '/fjuːz/', 'noun', 'A tiny inexpensive safety part inside electrical plugs or appliances.', 'Swapping one five-cent fuse brought the old toaster back to life.'],
      ['electronic waste', '/ɪˌlekˈtrɒn.ɪk weɪst/', 'phrase', 'Discarded broken gadgets and household appliances.', 'Community repair nights cut neighborhood electronic waste noticeably.'],
    ],
    [
      ['How often do volunteer Repair Cafés usually gather according to paragraph 2?', ['Once a month', 'Every midnight', 'Once every five years', 'Only in July'], 0, 'Paragraph 2 mentions once a month.'],
      ['What makes Repair Cafés educational rather than a drop-off shop?', ['Residents sit right beside skilled volunteers and fix items together', 'Guests watch long videos', 'Repairs cost extra', 'Items get mailed away'], 0, 'Paragraph 2 notes residents sit beside a skilled neighbor to fix items together.'],
      ['Which inexpensive electrical part is mentioned in paragraph 3?', ['A five-cent fuse', 'A gold motor', 'A glass screen', 'A heavy battery'], 0, 'Paragraph 3 mentions learning how a five-cent fuse works.'],
      ['Which three kinds of volunteer specialists are named in paragraph 2?', ['Chefs, pilots, and poets', 'Electricians, tailors, and bike mechanics', 'Painters, drivers, and bankers', 'Doctors and actors'], 1, 'Paragraph 2 names electricians, tailors, and bike mechanics.'],
    ],
  ],
  [
    'read-sol-b65', 'Why Walking After Dinner Aids Calm Digestion and Sleep', 'A2', 'Evening Habits', 2,
    [
      'Finishing a warm evening meal and collapsing straight onto the living-room couch feels cozy for ten minutes, yet sitting completely still often leaves people feeling heavy and restless later at bedtime.',
      'In Italy and Spain, generations have cherished the gentle evening stroll — a relaxed fifteen-minute loop around the neighborhood right after dinner. Light walking helps stomach digestion gently and eases natural blood-sugar spikes.',
      'Stepping back indoors after fresh night air leaves your mind pleasantly quiet and helps you drift off smoothly an hour later.',
    ],
    [
      ['collapse', '/kəˈlæps/', 'verb', 'To drop heavily onto a chair or sofa from tiredness.', 'Resisting the urge to collapse onto the couch pays off at bedtime.'],
      ['cherish', '/ˈtʃer.ɪʃ/', 'verb', 'To love and keep a warm tradition alive over generations.', 'Mediterranean towns cherish their unhurried after-dinner stroll.'],
      ['digestion', '/daɪˈdʒes.tʃən/', 'noun', 'The natural process by which the body breaks down food.', 'Fifteen minutes of easy walking supports comfortable digestion.'],
      ['drift off', '/drɪft ɒf/', 'phrase', 'To fall asleep gently and peacefully.', 'Cool evening air helps many adults drift off much more easily.'],
    ],
    [
      ['Which two countries are cited for a long tradition of evening walks?', ['Norway and Iceland', 'Italy and Spain', 'Canada and Finland', 'Japan and Peru'], 1, 'Paragraph 2 mentions Italy and Spain.'],
      ['How long is the gentle after-dinner loop recommended in paragraph 2?', ['Fifteen minutes', 'Two full hours', 'Three minutes', 'Ninety minutes'], 0, 'Paragraph 2 describes a relaxed fifteen-minute loop.'],
      ['What two physical benefits does light post-dinner walking support?', ['Faster sprinting and louder voice', 'Gentle digestion and steadier blood sugar', 'Stronger eyesight', 'Colder hands'], 1, 'Paragraph 2 notes gentle digestion and easing blood-sugar spikes.'],
      ['How does returning from cool night air affect bedtime?', ['Makes you wide awake', 'Leaves your mind quiet so you drift off smoothly', 'Causes hunger', 'Delays sleep'], 1, 'Paragraph 3 notes it helps you drift off smoothly.'],
    ],
  ],
  [
    'read-sol-b66', 'How Reading One Recipe Thoroughly Before Turning On the Stove Saves Dinners', 'A1', 'Cooking Basics', 2,
    [
      'Every beginner cook knows the sudden panic of reading step four — "simmer with chopped fresh ginger and lemon zest" — only to realize the garlic is already burning while the ginger is still unpeeled across the kitchen.',
      'Professional chefs rely on a calm two-minute habit before lighting any burner: read the entire recipe top to bottom once, chop your vegetables first, and line up spices beside the pan.',
      'Once the stove turns on, cooking flows like smooth choreography instead of a frantic sprint across the counter.',
    ],
    [
      ['zest', '/zest/', 'noun', 'The finely grated bright yellow or green outer peel of citrus fruit.', 'Fresh lemon zest adds bright fragrance to roast chicken.'],
      ['burner', '/ˈbɜːr.nər/', 'noun', 'The heating ring on top of a kitchen stove.', 'Prep your garlic and herbs before turning on the front burner.'],
      ['choreography', '/ˌkɒr.iˈɒɡ.rə.fi/', 'noun', 'Smooth, well-timed coordinated movement.', 'Preparing ingredients early makes weeknight cooking calm choreography.'],
      ['frantic', '/ˈfræn.tɪk/', 'adj', 'Hurried, stressed, and chaotic.', 'Reading the full recipe prevents frantic last-minute chopping.'],
    ],
    [
      ['What stressful kitchen mishap does paragraph 1 describe?', ['Running out of water', 'Garlic burning while ginger is still unpeeled', 'Dropping a plate', 'Forgetting salt'], 1, 'Paragraph 1 depicts garlic burning while ginger remains unpeeled.'],
      ['How long does the chef’s calm prep check take before turning on the stove?', ['Two minutes to read top to bottom plus chopping first', 'Two full hours', 'Ten seconds', 'Half a day'], 0, 'Paragraph 2 advises a calm two-minute full read before lighting any burner, then chopping first.'],
      ['Where should spices be placed before heating the pan?', ['Inside high cupboards', 'Lined up neatly beside the pan', 'On the dining table', 'In the fridge'], 1, 'Paragraph 2 advises lining up spices beside the pan.'],
      ['What metaphor does paragraph 3 use for well-prepared cooking?', ['A noisy race', 'Smooth choreography', 'A loud orchestra', 'A winter storm'], 1, 'Paragraph 3 compares it to smooth choreography.'],
    ],
  ],
  [
    'read-sol-b67', 'Why Keeping Indoor Air Fresh Matters Even in Chilly Months', 'A2', 'Home Wellness', 2,
    [
      'When frost covers outside glass in January, keeping every apartment window tightly latched for five straight days feels sensible for saving heat. Yet trapped indoor air quietly grows stale and heavy with carbon dioxide.',
      'Northern European households practice a crisp five-minute trick called shock ventilation: open two opposite windows wide for just five minutes every morning and evening while shutting radiators briefly.',
      'Fresh cool oxygen sweeps straight through the rooms without chilling solid walls, leaving bedrooms bright, odor-free, and far easier to focus inside.',
    ],
    [
      ['latched', '/lætʃt/', 'adj', 'Closed tightly with a metal catch or lock.', 'Windows stay tightly latched all winter unless aired briefly.'],
      ['stale', '/steɪl/', 'adj', 'Stuffy, tired, and no longer fresh to breathe.', 'Stale indoor air often makes afternoon reading feel drowsy.'],
      ['ventilation', '/ˌven.tɪˈleɪ.ʃən/', 'noun', 'The steady movement of fresh outside air through an indoor room.', 'Brief daily ventilation keeps winter apartments crisp and healthy.'],
      ['radiator', '/ˈreɪ.di.eɪ.tər/', 'noun', 'A metal wall heater warmed by hot water or steam.', 'Turn radiators down briefly while airing out the living room.'],
    ],
    [
      ['What builds up inside tightly sealed winter rooms over several days?', ['Fresh oxygen', 'Stale air and heavy carbon dioxide', 'Morning dew', 'Sweet pollen'], 1, 'Paragraph 1 mentions stale air heavy with carbon dioxide.'],
      ['How does Northern European "shock ventilation" work?', ['Cracking one window slightly all day', 'Opening two opposite windows wide for just five minutes', 'Running fans in closed closets', 'Opening doors at midnight'], 1, 'Paragraph 2 explains opening two opposite windows wide for five minutes.'],
      ['Why does brief wide airing keep heating bills reasonable?', ['Fresh air sweeps through quickly without chilling solid walls', 'Walls generate heat', 'Sun warms frost', 'Radiators double output'], 0, 'Paragraph 3 notes fresh air exchanges without chilling solid walls.'],
      ['How often does paragraph 2 suggest doing the five-minute airing?', ['Every morning and evening', 'Once a month', 'Only on Sundays', 'Every hour'], 0, 'Paragraph 2 suggests every morning and evening.'],
    ],
  ],
  [
    'read-sol-b68', 'How Friendly Neighborhood Noticeboards Connect Local Talent', 'A2', 'Community', 2,
    [
      'Tucked right beside the milk fridge in corner bakeries or outside town libraries, humble cork noticeboards still quietly knit neighborhoods together far better than anonymous online classifieds.',
      'Pinned neatly with colorful thumbtacks sit handwritten cards from a retired violinist offering gentle beginner lessons, a college student happy to walk golden retrievers, and flyers for Saturday choir rehearsals.',
      'Because every poster lives just blocks away, calls feel warmer, trust builds faster, and real local skills stay right in the neighborhood.',
    ],
    [
      ['cork', '/kɔːrk/', 'noun', 'Soft light natural bark board used for pinning paper notes.', 'The bakery cork noticeboard overflowed with local concert flyers.'],
      ['thumbtack', '/ˈθʌm.tæk/', 'noun', 'A short flat-headed pin pressed in by thumb to hold paper on a board.', 'She pinned her guitar-lesson flyer with two red thumbtacks.'],
      ['anonymous', '/əˈnɒn.ɪ.məs/', 'adj', 'Without a known face, identity, or personal link.', 'Local corkboards feel warmer than anonymous online listings.'],
      ['rehearsal', '/rɪˈhɜːr.səl/', 'noun', 'A group practice session preparing for a music or stage performance.', 'Community choir rehearsals welcome friendly beginners every Saturday.'],
    ],
    [
      ['Where are humble neighborhood corkboards often found?', ['Inside airport vaults', 'Beside bakery milk fridges or outside town libraries', 'On highway bridges', 'Inside subway tunnels'], 1, 'Paragraph 1 mentions corner bakeries and town libraries.'],
      ['Which three local offerings are pictured pinned to the board?', ['Car sales, loans, and flights', 'Violin lessons, dog walking, and choir rehearsals', 'Roofing, banking, and law', 'Hotel rooms'], 1, 'Paragraph 2 lists violin lessons, dog walking, and Saturday choir rehearsals.'],
      ['Why do calls from neighborhood corkboards feel warmer than online classifieds?', ['Posters live just blocks away, building faster trust', 'They cost extra money', 'Phones sound louder', 'Cards use larger ink'], 0, 'Paragraph 3 explains everyone lives just blocks away so trust builds faster.'],
      ['What tool holds the handwritten cards onto the corkboard?', ['Heavy nails', 'Colorful thumbtacks', 'Wet paste', 'Thick wire'], 1, 'Paragraph 2 notes colorful thumbtacks.'],
    ],
  ],
  [
    'read-sol-b69', 'Why Organizing Your Desk for Two Minutes Ends the Workday Cleanly', 'A1', 'Work Rhythm', 2,
    [
      'Logging off at five-thirty while sticky notes, half-empty water glasses, and stray chargers cover your desk guarantees a stressful sigh the very next morning.',
      'Borrowing two calm minutes before closing your laptop transforms tomorrow’s start. Carry mugs to the kitchen sink, stack notebooks squarely on one corner, and jot tomorrow’s very first tiny task onto a single clean card.',
      'Walking back to a clear wooden surface at nine feels like receiving a thoughtful gift from yesterday’s calmer self.',
    ],
    [
      ['log off', '/lɒɡ ɒf/', 'phrase', 'To close work software and finish your computer session.', 'Always clear two stray notes before you log off at five-thirty.'],
      ['squarely', '/ˈskwer.li/', 'adv', 'Neatly aligned with straight even edges.', 'Stack closed notebooks squarely beside the desk lamp.'],
      ['sigh', '/saɪ/', 'noun', 'A long tired breath let out when feeling stressed.', 'A cluttered workspace often triggers an immediate morning sigh.'],
      ['surface', '/ˈsɜːr.fɪs/', 'noun', 'The flat top area of a table or desk.', 'Starting on a clean wooden surface makes focus arrive naturally.'],
    ],
    [
      ['How long does the end-of-day desk reset take?', ['Twenty minutes', 'Two calm minutes', 'Half an hour', 'One second'], 1, 'Paragraph 2 specifies two calm minutes.'],
      ['What three quick actions are part of closing down cleanly?', ['Wash walls, mop floors, and dust blinds', 'Carry mugs to the sink, stack notebooks, and write tomorrow’s first task', 'Rewrite ten emails', 'Unplug the internet'], 1, 'Paragraph 2 lists carrying mugs, stacking notebooks, and jotting tomorrow’s first task.'],
      ['What feeling does an untidy desk trigger the next morning?', ['Sudden excitement', 'A stressful sigh', 'Faster typing', 'Extra energy'], 1, 'Paragraph 1 notes it guarantees a stressful sigh next morning.'],
      ['How does paragraph 3 describe arriving at a tidy desk at nine?', ['Like a thoughtful gift from yesterday’s calmer self', 'Like an empty hotel', 'Like wasted effort', 'Like extra chores'], 0, 'Paragraph 3 calls it a thoughtful gift from yesterday’s calmer self.'],
    ],
  ],
  [
    'read-sol-b70', 'How Cold Water Rinses Keep Everyday Clothes Looking New', 'A2', 'Garment Care', 2,
    [
      'Many people automatically turn washing-machine dials to hot cycles out of habit, yet modern liquid detergents are engineered to lift everyday dust and sweat cleanly in cool twenty-degree water.',
      'Hot washes fade dark jeans quickly, shrink soft wool sweaters, and consume nearly ninety percent of a laundry machine’s electricity purely heating water.',
      'Switching routine loads to cold gentle cycles cuts utility bills, protects bright colors twice as long, and keeps favorite T-shirts fitting comfortably year after year.',
    ],
    [
      ['detergent', '/dɪˈtɜːr.dʒənt/', 'noun', 'Liquid or powder soap made specifically for washing clothes.', 'Modern liquid detergents dissolve smoothly in cool tap water.'],
      ['fade', '/feɪd/', 'verb', 'To lose rich bright color gradually after repeated hot washes.', 'Cold washes stop dark indigo jeans from fading quickly.'],
      ['consume', '/kənˈsuːm/', 'verb', 'To use up electricity, fuel, or energy.', 'Heating wash water consumes nearly ninety percent of laundry power.'],
      ['utility bill', '/juːˈtɪl.ə.ti bɪl/', 'phrase', 'A regular monthly household bill for electricity, gas, or water.', 'Cold laundry loads trim monthly electricity utility bills easily.'],
    ],
    [
      ['At what cool water temperature do modern detergents already clean well?', ['Ninety degrees', 'Twenty degrees', 'Boiling hot', 'Zero degrees'], 1, 'Paragraph 1 cites cool twenty-degree water.'],
      ['Roughly how much of a washing machine’s power goes solely to heating water?', ['Ten percent', 'Nearly ninety percent', 'Five percent', 'Half'], 1, 'Paragraph 2 states nearly ninety percent of electricity goes purely to heating water.'],
      ['What two clothing problems do hot wash cycles cause?', ['Brightening jeans and stretching socks', 'Fading dark jeans and shrinking soft sweaters', 'Softening buttons', 'Ironing collars'], 1, 'Paragraph 2 warns hot washes fade dark jeans and shrink wool sweaters.'],
      ['How much longer do colors stay bright with cold gentle washes?', ['Twice as long', 'One week longer', 'No difference', 'Half as long'], 0, 'Paragraph 3 states bright colors last twice as long.'],
    ],
  ],
  [
    'read-sol-b71', 'Why Growing Mint Always Belongs in Its Own Separate Pot', 'A2', 'Gardening Tips', 2,
    [
      'Fresh spearmint makes iced lemon water, yogurt dips, and summer fruit salads sing, so enthusiastic new gardeners often tuck one tiny mint seedling right into a wide balcony planter beside basil and parsley.',
      'Within six warm weeks, mint sends strong white underground runners straight across the entire box, cheerfully crowding out gentler neighbors until nothing remains except an unstoppable green forest of mint.',
      'Giving mint its own cheerful terracotta pot lets it flourish happily while keeping tender herbs safe and thriving right beside it.',
    ],
    [
      ['seedling', '/ˈsiːd.lɪŋ/', 'noun', 'A very young small plant grown from a seed.', 'We bought one healthy spearmint seedling at the Saturday stall.'],
      ['runner', '/ˈrʌn.ər/', 'noun', 'A fast-spreading creeping stem that grows new roots across soil.', 'Mint spreads rapidly through tough underground white runners.'],
      ['crowd out', '/kraʊd aʊt/', 'phrase', 'To push aside neighboring plants by taking over all space and water.', 'Fast-growing herbs can easily crowd out slower delicate basil.'],
      ['thriving', '/ˈθraɪ.vɪŋ/', 'adj', 'Growing lushly, strongly, and in bright health.', 'Separate pots keep parsley, basil, and mint thriving side by side.'],
    ],
    [
      ['What happens if you plant mint in the same shared planter as basil and parsley?', ['Mint dies quickly', 'Mint spreads underground runners and crowds out neighboring herbs', 'Basil eats the mint', 'Nothing grows'], 1, 'Paragraph 2 explains mint’s underground runners crowd out gentler neighbors.'],
      ['How quickly can mint take over a shared box in warm weather?', ['Within six warm weeks', 'Over ten years', 'In two hours', 'Never'], 0, 'Paragraph 2 says within six warm weeks.'],
      ['What is the easy fix recommended in paragraph 3?', ['Never grow mint', 'Give mint its own separate terracotta pot', 'Cut all roots daily', 'Keep it in dark closets'], 1, 'Paragraph 3 recommends giving mint its own pot.'],
      ['Which three summer uses of fresh spearmint are named in paragraph 1?', ['Soups, pies, and steaks', 'Iced lemon water, yogurt dips, and fruit salads', 'Bread, butter, and jam', 'Coffee and oats'], 1, 'Paragraph 1 lists iced lemon water, yogurt dips, and summer fruit salads.'],
    ],
  ],
  [
    'read-sol-b72', 'How Quiet Weekend Libraries Make Rainy Sundays Shine', 'A1', 'City Pleasures', 2,
    [
      'Sunday afternoon rain often makes cramped studio apartments feel smaller than usual, yet many large city libraries keep sunlit reading rooms open until five every weekend.',
      'Step inside with a warm scarf, choose a wide oak table overlooking wet chestnut trees, and browse architecture magazines, world atlases, or a new mystery novel without spending a single cent.',
      'Two peaceful hours surrounded by soft page-turning and calm strangers refresh your spirit far better than crowded shopping malls.',
    ],
    [
      ['cramped', '/kræmpt/', 'adj', 'Small and slightly tight on moving space.', 'A rainy afternoon can make a cramped studio apartment feel close.'],
      ['overlooking', '/ˌoʊ.vərˈlʊk.ɪŋ/', 'adj', 'Having a clear wide window view above trees or streets.', 'She claimed a quiet corner chair overlooking the wet park trees.'],
      ['atlas', '/ˈæt.ləs/', 'noun', 'A large illustrated book of detailed maps of the world.', 'Flipping through a huge world atlas sparked three travel ideas.'],
      ['refresh', '/rɪˈfreʃ/', 'verb', 'To restore calm energy and brighten a tired mood.', 'Two quiet hours among books refresh your spirit gently.'],
    ],
    [
      ['Until what hour do many large city libraries stay open on Sundays according to paragraph 1?', ['Noon', 'Five o’clock', 'Midnight', 'Two o’clock'], 1, 'Paragraph 1 mentions open until five every weekend.'],
      ['How much does browsing magazines and atlases there cost?', ['Ten dollars', 'Not a single cent (free)', 'Five dollars per hour', 'A café order'], 1, 'Paragraph 2 emphasizes without spending a single cent.'],
      ['What quiet atmosphere replaces crowded shopping malls?', ['Loud announcements', 'Soft page-turning and calm strangers', 'Bright neon sales', 'Traffic noise'], 1, 'Paragraph 3 notes soft page-turning and calm strangers.'],
      ['What three kinds of printed materials are mentioned in paragraph 2?', ['Menus, bills, and flyers', 'Architecture magazines, world atlases, and mystery novels', 'Phone books and receipts', 'Comic strips only'], 1, 'Paragraph 2 lists architecture magazines, world atlases, and mystery novels.'],
    ],
  ],
];

export const SOLSTICE_BEGINNER_READINGS_C: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'beginner',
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
