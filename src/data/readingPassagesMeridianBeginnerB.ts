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
    'read-mr-b25', 'How Listening to Short Podcasts Transforms Commutes', 'A2', 'Learning & Media', 2,
    [
      'Standing on a crowded metro for twenty-five minutes twice a day adds up to more than four hours every single week.',
      'Downloading two clear ten-minute English podcasts over home Wi-Fi turns dead travel time into calm listening practice. Because your eyes stay free, you never feel motion-sick like reading on a bus.',
      'Replaying the same episode once on Tuesday and once on Friday trains your ear to catch connected words effortlessly without adding a single extra task to your evening.',
    ],
    [
      ['dead time', '/ded taɪm/', 'phrase', 'Waiting or travel minutes that usually go unused.', 'Short audio lessons turn dead commute time into calm growth.'],
      ['motion-sick', '/ˈmoʊ.ʃən sɪk/', 'adj', 'Feeling slightly dizzy from reading in a moving vehicle.', 'Listening to audio prevents feeling motion-sick on winding roads.'],
      ['replay', '/ˌriːˈpleɪ/', 'verb', 'To listen to or play a recording again.', 'Replaying a five-minute clip doubles how many phrases stick.'],
      ['connected', '/kəˈnek.tɪd/', 'adj', 'Linked smoothly together in natural speech.', 'Native speakers blend connected words quickly.'],
    ],
    [
      ['How much weekly time does a 25-minute round-trip commute total?', ['Over four hours every week', 'Thirty minutes', 'Ten minutes', 'Twenty hours'], 0, 'Paragraph 1 notes over four hours weekly.'],
      ['Why is audio often nicer than reading on moving buses?', ['It avoids motion sickness while keeping eyes free', 'Audio is always silent', 'Buses ban paper books', 'Headphones are heavy'], 0, 'Paragraph 2 explains eyes stay free without motion sickness.'],
      ['Why should you download episodes over home Wi-Fi?', ['So they play smoothly underground without signal drops', 'To delete podcasts', 'To spend more money', 'To turn off audio'], 0, 'Paragraph 2 suggests downloading over home Wi-Fi for travel.'],
      ['What simple technique helps phrases stick better?', ['Replaying the same episode twice in one week', 'Listening once at double speed', 'Skipping every episode', 'Reading transcripts silently only'], 0, 'Paragraph 3 advises replaying on Tuesday and Friday.'],
    ],
  ],
  [
    'read-mr-b26', 'Why Wooden Cutting Boards Last Longer Than Plastic Ones', 'A2', 'Kitchen Craft', 3,
    [
      'Many home cooks assume thin plastic mats are easiest to care for, yet deep knife grooves quickly trap stains and make plastic boards bend after hot dishwasher cycles.',
      'A sturdy maple or walnut cutting board feels steady under a chef’s knife, protects sharp blades from dulling quickly, and ages gracefully over decades.',
      'Simply wash it by hand with warm soapy water, dry it upright so air reaches both sides, and rub a spoonful of mineral oil onto the wood once a month.',
    ],
    [
      ['groove', '/ɡruːv/', 'noun', 'A narrow cut or scratch line made in a surface.', 'Deep grooves on old plastic boards trap stubborn stains.'],
      ['dull', '/dʌl/', 'verb', 'To make a sharp knife blade lose its crisp edge.', 'Glass counters dull kitchen knives almost immediately.'],
      ['upright', '/ˈʌp.raɪt/', 'adv', 'Standing straight up vertically rather than flat.', 'Dry wooden boards upright so moisture evaporates evenly.'],
      ['gracefully', '/ˈɡreɪs.fəl.i/', 'adv', 'Smoothly and attractively over time.', 'Well-oiled hardwood ages gracefully for twenty years.'],
    ],
    [
      ['What happens to thin plastic boards after repeated hot washes?', ['Deep grooves trap stains and boards bend', 'They turn into wood', 'They sharpen knives', 'They last fifty years'], 0, 'Paragraph 1 mentions trapped stains and bending.'],
      ['How does hardwood help kitchen knives?', ['It keeps blades from dulling quickly', 'It paints handles', 'It melts steel', 'It cuts automatically'], 0, 'Paragraph 2 notes protecting blades from dulling.'],
      ['How should you dry a wooden cutting board?', ['Stand it upright so air reaches both sides', 'Put it in a boiling dishwasher', 'Leave it soaking overnight', 'Bury it in salt'], 0, 'Paragraph 3 instructs drying upright.'],
      ['How often should you oil the wood?', ['Once a month', 'Every ten minutes', 'Never', 'Once every ten years'], 0, 'Paragraph 3 recommends mineral oil once a month.'],
    ],
  ],
  [
    'read-mr-b27', 'Planning a Calm Weekend Day Trip by Regional Train', 'A2', 'Travel & Leisure', 2,
    [
      'You do not need two weeks of vacation or an expensive flight to feel genuinely refreshed. Often a single Saturday morning regional train ninety minutes out of town works wonders.',
      'Pick a walkable coastal village or historic river town with one small museum, a bakery square, and a scenic path. Leave your schedule loose so you can linger wherever afternoon sunlight feels nicest.',
      'Heading home on the seven o’clock evening train with rosy cheeks and a paper bag of local pastries makes Sunday feel twice as long.',
    ],
    [
      ['refreshed', '/rɪˈfreʃt/', 'adj', 'Feeling rested and full of calm fresh energy.', 'A quiet day near the sea left everyone feeling refreshed.'],
      ['scenic', '/ˈsiː.nɪk/', 'adj', 'Offering lovely natural views.', 'We followed the scenic cliff path above the harbor.'],
      ['linger', '/ˈlɪŋ.ɡər/', 'verb', 'To stay somewhere longer simply because you enjoy it.', 'We lingered over warm tea as the afternoon sun faded.'],
      ['rosy', '/ˈroʊ.zi/', 'adj', 'Warm pink and healthy-looking from fresh outdoor air.', 'Sea air gave everyone rosy cheeks by evening.'],
    ],
    [
      ['How far away does a refreshing train day trip need to be?', ['Around ninety minutes by regional train', 'Ten hours by plane', 'Three continents away', 'Inside the airport'], 0, 'Paragraph 1 mentions ninety minutes out of town.'],
      ['What three features make a great day-trip town?', ['A small museum, bakery square, and scenic path', 'Six highways and malls', 'No sidewalks', 'Only nightclubs'], 0, 'Paragraph 2 lists those three simple elements.'],
      ['Why should your day-trip schedule stay loose?', ['So you can linger wherever feels nicest', 'So you miss every train', 'So shops close early', 'So you spend more'], 0, 'Paragraph 2 advises leaving room to linger.'],
      ['What effect does a Saturday trip have on Sunday?', ['Makes the weekend feel twice as long', 'Cancels Monday', 'Erases sleep', 'Creates traffic'], 0, 'Paragraph 3 notes Sunday feels twice as long.'],
    ],
  ],
  [
    'read-mr-b28', 'Why Keeping a Five-Line Evening Journal Works', 'A2', 'Personal Growth', 3,
    [
      'Writing three full pages in a diary every night sounds inspiring in January, yet most tired adults abandon thick blank notebooks before February ends.',
      'A five-line evening journal removes all pressure. Before turning off your bedside lamp, jot down one small win, one moment that drained your energy, and one thing you appreciate today.',
      'Ninety seconds is short enough to repeat every single night—and reading back over thirty brief pages reveals clear patterns in your mood, habits, and friendships.',
    ],
    [
      ['abandon', '/əˈbæn.dən/', 'verb', 'To give up or stop doing something halfway.', 'Overly long routines are easy to abandon when busy.'],
      ['jot down', '/dʒɒt daʊn/', 'phrase', 'To write something quickly and briefly.', 'Jot down three short thoughts before switching off the light.'],
      ['drain', '/dreɪn/', 'verb', 'To slowly use up your physical or mental energy.', 'Back-to-back noisy calls can drain afternoon energy.'],
      ['pattern', '/ˈpæt.ərn/', 'noun', 'A repeated trend that becomes clear over time.', 'Short daily notes reveal helpful patterns in sleep and mood.'],
    ],
    [
      ['Why do many adults quit long diary writing by February?', ['Writing three pages nightly feels heavy when tired', 'Pens run out of ink', 'Notebooks are illegal', 'Evenings are too bright'], 0, 'Paragraph 1 explains thick pages feel tiring for busy adults.'],
      ['How long does a five-line journal entry take?', ['About ninety seconds', 'Forty-five minutes', 'Two hours', 'Half a day'], 0, 'Paragraph 3 states ninety seconds.'],
      ['What three things can you jot down?', ['A small win, an energy drain, and one appreciation', 'Stock charts only', 'Grocery receipts', 'Work passwords'], 0, 'Paragraph 2 gives those exact three prompts.'],
      ['What happens when you read back over thirty short entries?', ['Clear patterns in mood and habits appear', 'You forget every date', 'The ink vanishes', 'You feel stressed'], 0, 'Paragraph 3 highlights clear patterns across a month.'],
    ],
  ],
  [
    'read-mr-b29', 'How Community Gardens Turn Empty Corners Into Green Oases', 'A2', 'Urban Nature', 3,
    [
      'Across crowded apartment districts, tiny unused lots between brick buildings are quietly turning into thriving neighborhood vegetable gardens.',
      'Residents build raised wooden beds filled with rich compost, share watering hoses, and grow cherry tomatoes, green beans, and sunflowers side by side.',
      'Children learn where real food comes from, older neighbors pass down pruning wisdom, and the entire street feels cooler and friendlier throughout hot July afternoons.',
    ],
    [
      ['thriving', '/ˈθraɪ.vɪŋ/', 'adj', 'Growing strong, healthy, and full of life.', 'A thriving community garden anchors our quiet street.'],
      ['compost', '/ˈkɒm.pɒst/', 'noun', 'Rich natural soil made from decayed leaves and kitchen scraps.', 'Compost feeds young tomato seedlings naturally.'],
      ['prune', '/pruːn/', 'verb', 'To trim dead or extra branches so plants grow healthier.', 'Our retired neighbor showed us how to prune rosemary gently.'],
      ['oasis', '/oʊˈeɪ.sɪs/', 'noun', 'A calm, green refuge inside a busy city.', 'The corner garden feels like a peaceful summer oasis.'],
    ],
    [
      ['Where are many urban community gardens created?', ['On tiny unused lots between apartment buildings', 'Inside highway tunnels', 'On airport runways', 'Inside offices'], 0, 'Paragraph 1 mentions unused lots between brick buildings.'],
      ['What do residents build to grow vegetables cleanly?', ['Raised wooden beds with rich compost', 'Concrete walls', 'Steel cages', 'Glass pools'], 0, 'Paragraph 2 describes raised wooden beds and compost.'],
      ['How do older neighbors contribute?', ['By passing down practical pruning wisdom', 'By locking the gate', 'By paving paths', 'By charging rent'], 0, 'Paragraph 3 notes older neighbors sharing pruning wisdom.'],
      ['How does the garden affect the street in July?', ['It makes the street cooler and friendlier', 'It blocks sunlight', 'It brings traffic', 'It dries out wells'], 0, 'Paragraph 3 states cooler and friendlier afternoons.'],
    ],
  ],
  [
    'read-mr-b30', 'Why Choosing Neutral Travel Shoes Saves Luggage Space', 'A2', 'Smart Packing', 2,
    [
      'Shoes are the heaviest, bulkiest items inside any travel bag. Packing four pairs for a short trip leaves almost no room for gifts or warm sweaters.',
      'Seasoned weekend travelers wear their sturdiest pair on the train or plane and pack just one lightweight backup inside a cloth shoe bag.',
      'Picking a clean, weather-resistant sneaker or soft leather walking shoe in dark brown or navy matches both museum days and nice evening dinners effortlessly.',
    ],
    [
      ['bulky', '/ˈbʌl.ki/', 'adj', 'Large, thick, and hard to fit into tight spaces.', 'Leave bulky boots at home during mild spring trips.'],
      ['seasoned', '/ˈsiː.zənd/', 'adj', 'Experienced and practiced from doing something often.', 'Seasoned travelers rarely pack more than two pairs of shoes.'],
      ['weather-resistant', '/ˈweð.ər rɪˈzɪs.tənt/', 'adj', 'Able to handle light rain without soaking through.', 'Weather-resistant leather keeps feet dry on wet streets.'],
      ['match', '/mætʃ/', 'verb', 'To look neat and harmonious alongside other clothes.', 'Dark navy walking shoes match almost every outfit.'],
    ],
    [
      ['Why do extra shoes cause packing trouble?', ['They are heavy and bulky', 'Airlines ban walking shoes', 'Shoes weigh less than socks', 'Bags have no zippers'], 0, 'Paragraph 1 notes shoes are heaviest and bulkiest.'],
      ['Where should you wear your sturdiest pair of shoes?', ['While riding the train or plane', 'Only inside the hotel room', 'Inside a gift box', 'Never'], 0, 'Paragraph 2 advises wearing the sturdiest pair in transit.'],
      ['How many backup pairs do experienced weekend travelers pack?', ['Just one lightweight pair', 'Five heavy pairs', 'Four boots', 'Zero clothes'], 0, 'Paragraph 2 recommends just one lightweight backup.'],
      ['Which colors work easily for both museums and nice dinners?', ['Dark brown or navy', 'Neon orange only', 'Bright yellow boots', 'Transparent plastic'], 0, 'Paragraph 3 suggests dark brown or navy.'],
    ],
  ],
  [
    'read-mr-b31', 'How Simple Desk Ergonomics Prevent Afternoon Neck Stiffness', 'A2', 'Remote Health', 3,
    [
      'Working on a laptop flat on a kitchen table forces your chin downward for six hours straight, quietly straining neck and upper-back muscles by four o’clock.',
      'You do not need an expensive office setup to fix this. Stack your laptop on two sturdy hardcover books so the top of the screen sits level with your eyes, and plug in a compact external keyboard.',
      'Pair that free height boost with a gentle two-minute shoulder stretch every hour, and evening headaches fade remarkably fast.',
    ],
    [
      ['strain', '/streɪn/', 'verb', 'To tire or hurt a muscle through poor posture or effort.', 'Looking down all day strains neck muscles steadily.'],
      ['hardcover', '/ˈhɑːrdˌkʌv.ər/', 'adj', 'Having stiff protective cardboard covers (of a book).', 'Two thick hardcover books make a sturdy free laptop stand.'],
      ['eye level', '/ˈaɪ ˌlev.əl/', 'phrase', 'At the exact height of your eyes when sitting upright.', 'Place your screen top at comfortable eye level.'],
      ['fade', '/feɪd/', 'verb', 'To gradually weaken and disappear.', 'Once posture improves, tension headaches fade quickly.'],
    ],
    [
      ['What posture problem happens when typing on a flat laptop all day?', ['Your chin tilts downward, straining neck muscles', 'Your arms grow longer', 'Your chair gets taller', 'The keyboard locks'], 0, 'Paragraph 1 explains downward tilt strains neck and upper back.'],
      ['What free household item can raise your laptop screen?', ['Two sturdy hardcover books', 'Soft pillows', 'Glass plates', 'Empty cups'], 0, 'Paragraph 2 suggests stacking two hardcover books.'],
      ['What should you plug in once the laptop sits higher?', ['A compact external keyboard', 'A second monitor only', 'A heavy printer', 'Two lamps'], 0, 'Paragraph 2 recommends a compact external keyboard.'],
      ['What hourly habit supports better posture?', ['A gentle two-minute shoulder stretch', 'Drinking cold soda', 'Closing curtains', 'Typing faster'], 0, 'Paragraph 3 advises a two-minute hourly shoulder stretch.'],
    ],
  ],
  [
    'read-mr-b32', 'Why Local Bakeries Use Sourdough Starters Years Old', 'A2', 'Food & Tradition', 3,
    [
      'Unlike quick supermarket bread made with factory yeast in two hours, traditional sourdough relies on a living mixture of flour and water called a starter.',
      'Bakers feed their starter daily with fresh flour and cool water, keeping wild natural yeasts active for five, twenty, or even fifty years. Each bakery’s starter develops its own gentle tang.',
      'Slow fermentation not only builds rich flavor and chewy texture—it also keeps loaves naturally fresh on a kitchen counter for days without artificial preservatives.',
    ],
    [
      ['starter', '/ˈstɑːr.tər/', 'noun', 'A living fermented flour-and-water culture used to raise bread.', 'The neighborhood bakery has tended its starter for twelve years.'],
      ['tang', '/tæŋ/', 'noun', 'A pleasant, slightly sharp or lively flavor.', 'Good sourdough carries a subtle, comforting tang.'],
      ['chewy', '/ˈtʃuː.i/', 'adj', 'Pleasantly firm and springy when bitten.', 'Slow dough creates a golden crust and chewy interior.'],
      ['preservative', '/prɪˈzɜːr.və.tɪv/', 'noun', 'A chemical added to food to stop spoiling.', 'Natural sourdough stays fresh without artificial preservatives.'],
    ],
    [
      ['What simple ingredients make up a sourdough starter?', ['Flour, water, and wild natural yeast', 'Sugar and butter only', 'Milk and salt only', 'Frozen dough'], 0, 'Paragraphs 1–2 describe living flour, water, and wild yeast.'],
      ['How often do bakers feed a living starter?', ['Daily', 'Once a decade', 'Only in winter', 'Never'], 0, 'Paragraph 2 states bakers feed it daily.'],
      ['How long can a well-cared-for starter stay active?', ['Five, twenty, or even fifty years', 'Two hours only', 'Three days', 'One afternoon'], 0, 'Paragraph 2 mentions up to fifty years.'],
      ['What shelf-life benefit does slow fermentation offer?', ['Loaves stay fresh naturally without artificial preservatives', 'Loaves turn hard in one hour', 'Loaves must be frozen immediately', 'Crusts disappear'], 0, 'Paragraph 3 notes staying naturally fresh for days.'],
    ],
  ],
  [
    'read-mr-b33', 'How Learning Three Polite Restaurant Phrases Transforms Travel', 'A2', 'Travel Etiquette', 2,
    [
      'You never need fluent local grammar to earn warm smiles in a foreign café or family restaurant. Simply mastering "Good evening," "Please," and "That was delicious" in the local tongue works magic.',
      'Servers immediately notice when a visitor makes a genuine effort instead of pointing silently at a menu or speaking louder in English.',
      'Practice those three phrases aloud twice on the train before arriving, and ordinary meals quickly turn into warm cultural exchanges.',
    ],
    [
      ['tongue', '/tʌŋ/', 'noun', 'A spoken language (especially a local or native language).', 'Greeting hosts in their local tongue shows immediate respect.'],
      ['genuine', '/ˈdʒen.ju.ɪn/', 'adj', 'Real, sincere, and heartfelt.', 'Even a tiny genuine effort brings warm hospitality.'],
      ['aloud', '/əˈlaʊd/', 'adv', 'Spoken out loud so it can be heard.', 'Saying new phrases aloud builds smooth mouth memory.'],
      ['exchange', '/ɪksˈtʃeɪndʒ/', 'noun', 'A friendly back-and-forth moment between people.', 'A cheerful greeting sparks a warm human exchange.'],
    ],
    [
      ['Which three local phrases are suggested for dining abroad?', ['Good evening, please, and that was delicious', 'Full grammar textbooks', 'Prices and taxes', 'Street numbers'], 0, 'Paragraph 1 lists those exact three phrases.'],
      ['What impolite habit does paragraph 2 warn against?', ['Pointing silently or speaking louder in English', 'Smiling warmly', 'Checking the bill', 'Drinking water'], 0, 'Paragraph 2 contrasts genuine effort with silent pointing or louder English.'],
      ['When is a great time to rehearse those phrases?', ['Aloud twice on the train before arriving', 'Only after flying home', 'Never aloud', 'During sleep'], 0, 'Paragraph 3 suggests rehearsing aloud on the train.'],
      ['What result does this tiny effort create?', ['Turns ordinary meals into warm cultural exchanges', 'Lowers the room temperature', 'Doubles waiting time', 'Changes the menu'], 0, 'Paragraph 3 notes warm cultural exchanges.'],
    ],
  ],
  [
    'read-mr-b34', 'Why Reading Slightly Easy English Books Builds Faster Fluency', 'A2', 'Language Learning', 3,
    [
      'Many learners pick up thick classic novels where they must stop to check twenty unfamiliar words on every single page. Within ten minutes, reading feels like heavy dictionary labor.',
      'Language teachers recommend choosing enjoyable stories or modern articles where you already recognize about ninety-five percent of the words. That comfort zone lets you follow the plot smoothly.',
      'Seeing everyday expressions repeated across hundreds of relaxed pages quietly teaches your brain natural word order far faster than fighting through painful paragraphs.',
    ],
    [
      ['labor', '/ˈleɪ.bər/', 'noun', 'Hard, tiring work.', 'Checking twenty words per page turns reading into tiring labor.'],
      ['recognize', '/ˈrek.əɡ.naɪz/', 'verb', 'To know a word immediately when you see it.', 'Aim for books where you recognize ninety-five percent of words.'],
      ['plot', '/plɒt/', 'noun', 'The main story events in a novel or film.', 'An engaging plot keeps you turning pages effortlessly.'],
      ['repeated', '/rɪˈpiː.tɪd/', 'adj', 'Seen again and again in natural contexts.', 'Repeated exposure locks common phrases into memory.'],
    ],
    [
      ['Why do dense classic novels often frustrate intermediate learners?', ['Checking twenty words per page turns reading into labor', 'Classics have no chapters', 'Pages are blank', 'Dictionaries are free'], 0, 'Paragraph 1 explains constant lookups drain enjoyment.'],
      ['Roughly what percentage of words should feel familiar for smooth reading?', ['About ninety-five percent', 'Ten percent', 'Forty percent', 'Zero percent'], 0, 'Paragraph 2 cites ninety-five percent recognition.'],
      ['How does relaxed extensive reading improve grammar?', ['Repeated natural word order settles into memory quietly', 'It deletes grammar rules', 'It stops speaking', 'It requires memorizing charts'], 0, 'Paragraph 3 notes natural word order sticks through repetition.'],
      ['What is the main message of the passage?', ['Enjoyable slightly easier books accelerate real fluency', 'Always pick the hardest book possible', 'Never read novels', 'Read only dictionaries'], 0, 'The entire passage advocates comfortable, enjoyable reading.'],
    ],
  ],
  [
    'read-mr-b35', 'How Morning Stretching Loosens Stiff Shoulders in Four Minutes', 'A2', 'Daily Wellness', 2,
    [
      'After seven hours curled under a blanket, joints and neck muscles naturally wake up slightly tight—especially on cool autumn mornings.',
      'Before checking messages or sitting down at a computer, take four calm minutes beside your window: roll your shoulders slowly backward, reach both arms overhead, and twist gently side to side.',
      'Breathe steadily through your nose during each move; your posture opens right up and your coffee tastes even better afterward.',
    ],
    [
      ['joint', '/dʒɔɪnt/', 'noun', 'A place where two bones meet so the body bends.', 'Gentle circles warm stiff shoulder joints safely.'],
      ['reach', '/riːtʃ/', 'verb', 'To stretch your arms upward or outward.', 'Reach tall toward the ceiling while inhaling slowly.'],
      ['posture', '/ˈpɒs.tʃər/', 'noun', 'The way you hold your back and shoulders.', 'Four minutes of stretching keeps posture open all day.'],
      ['steadily', '/ˈsted.ə.li/', 'adv', 'Calmly and evenly without rushing.', 'Breathe steadily while holding each easy stretch.'],
    ],
    [
      ['Why do muscles often feel tight right after waking?', ['From lying still curled under blankets for hours', 'From drinking water', 'From opening curtains', 'From smiling'], 0, 'Paragraph 1 notes seven hours curled under a blanket.'],
      ['How long is the suggested morning routine?', ['Four calm minutes', 'Fifty minutes', 'Two hours', 'Five seconds'], 0, 'Paragraph 2 specifies four calm minutes.'],
      ['Which three gentle movements are described?', ['Shoulder rolls, overhead reach, and gentle side twists', 'Heavy jumping', 'Sprinting upstairs', 'Lifting desks'], 0, 'Paragraph 2 lists those exact three stretches.'],
      ['How should you breathe during each stretch?', ['Steadily through your nose', 'Hold your breath tightly', 'Gasp rapidly', 'Cough loudly'], 0, 'Paragraph 3 advises breathing steadily through your nose.'],
    ],
  ],
  [
    'read-mr-b36', 'Making the Most of a Quiet Sunday Afternoon Rainstorm', 'A2', 'Lifestyle', 2,
    [
      'Canceled outdoor picnics can feel disappointing at first glance, yet a steady Sunday afternoon rainstorm is actually a hidden gift in a busy modern week.',
      'With nobody expecting you to run errands or drive across town, you finally get permission to slow down: put a pot of lentil soup on the stove, light a warm lamp, and open a book you bought months ago.',
      'Listening to soft rain tap against the glass while the apartment smells of toasted garlic and thyme leaves you genuinely rested for Monday.',
    ],
    [
      ['canceled', '/ˈkæn.səld/', 'adj', 'Called off so it will not take place.', 'A canceled park picnic opened up a cozy afternoon indoors.'],
      ['permission', '/pərˈmɪʃ.ən/', 'noun', 'Feeling allowed or free to do something without guilt.', 'Rainy Sundays give busy adults quiet permission to rest.'],
      ['stove', '/stoʊv/', 'noun', 'The kitchen appliance with burners for cooking pots.', 'A warm pot of soup simmered gently on the stove.'],
      ['genuinely', '/ˈdʒen.ju.ɪn.li/', 'adv', 'Truly and deeply.', 'He returned on Monday feeling genuinely rested.'],
    ],
    [
      ['How does paragraph 1 reframe a rainy Sunday afternoon?', ['As a hidden gift in a busy week', 'As a total disaster', 'As a reason to buy umbrellas', 'As a work meeting'], 0, 'Paragraph 1 calls it a hidden gift.'],
      ['What quiet indoor activities does paragraph 2 suggest?', ['Cooking soup, lighting a lamp, and reading a waiting book', 'Cleaning highways', 'Washing cars outdoors', 'Running sprints'], 0, 'Paragraph 2 lists soup, a warm lamp, and reading.'],
      ['What cozy kitchen scents are mentioned?', ['Toasted garlic and thyme', 'Paint and soap', 'Cold metal', 'Wet grass'], 0, 'Paragraph 3 mentions toasted garlic and thyme.'],
      ['How does this slow afternoon prepare you for Monday?', ['Leaves you genuinely rested', 'Makes you late', 'Exhausts your eyes', 'Spoils dinner'], 0, 'Paragraph 3 states genuinely rested for Monday.'],
    ],
  ],
  [
    'read-mr-b37', 'Why Labeling Leftover Containers Saves Dinner Stress', 'A2', 'Home Organization', 2,
    [
      'Opening the freezer to discover four identical frosted plastic boxes with zero labels turns weeknight dinner into a guessing game nobody enjoys.',
      'Keep one roll of plain paper masking tape and a dark marker right inside your top kitchen drawer. Before freezing soup, stew, or roasted sauce, write the dish name and month in five seconds.',
      'When a rainy Wednesday leaves you too tired to chop vegetables, spotting "Red Lentil Soup — Oct" feels like receiving a thoughtful gift from your past self.',
    ],
    [
      ['identical', '/aɪˈden.tɪ.kəl/', 'adj', 'Looking completely the same.', 'Four identical frosted boxes look mysterious without labels.'],
      ['masking tape', '/ˈmæs.kɪŋ teɪp/', 'noun', 'Easy-peel paper tape you can write on cleanly.', 'Paper masking tape peels off glass jars cleanly before washing.'],
      ['marker', '/ˈmɑːr.kər/', 'noun', 'A thick felt-tip pen that writes clearly.', 'Keep a dark marker beside the tape roll.'],
      ['thoughtful', '/ˈθɔːt.fəl/', 'adj', 'Kind and carefully planned ahead.', 'Freezing labeled soup is a thoughtful favor to your future self.'],
    ],
    [
      ['What problem happens when freezer boxes have no labels?', ['Dinner becomes an annoying guessing game', 'The freezer warms up', 'Boxes break', 'Soup turns sweet'], 0, 'Paragraph 1 describes a guessing game nobody enjoys.'],
      ['What two simple supplies should live in the top kitchen drawer?', ['Masking tape and a dark marker', 'Glue and paint', 'Scissors and nails', 'Chalk and string'], 0, 'Paragraph 2 names masking tape and a dark marker.'],
      ['What two details should you write on the tape?', ['The dish name and the month', 'A full recipe book', 'Your home address', 'Store prices'], 0, 'Paragraph 2 specifies dish name and month.'],
      ['How long does labeling take?', ['Five seconds', 'Ten minutes', 'Half an hour', 'One hour'], 0, 'Paragraph 2 notes five seconds.'],
    ],
  ],
  [
    'read-mr-b38', 'How Friendly Neighborhood Cafés Build Local Belonging', 'A2', 'City Life', 3,
    [
      'Sociologists use the phrase "third place" to describe welcoming everyday spots outside both home and office—like corner espresso bars, bakeries, and tea gardens.',
      'Even when you sit quietly reading alone for twenty minutes, exchanging a warm "Good morning!" with the barista and nodding to familiar neighbors creates gentle social belonging.',
      'You do not need deep personal conversations every day; simply being recognized with a smile on your street makes big cities feel warmer and far less lonely.',
    ],
    [
      ['third place', '/θɜːrd pleɪs/', 'phrase', 'A friendly public gathering spot separate from home and work.', 'Neighborhood cafés serve as vital everyday third places.'],
      ['familiar', '/fəˈmɪl.jər/', 'adj', 'Often seen and easily recognized.', 'Seeing familiar faces each morning warms up a city block.'],
      ['belonging', '/bɪˈlɒŋ.ɪŋ/', 'noun', 'The comfortable feeling of being part of a community.', 'Small daily greetings quietly grow local belonging.'],
      ['recognize', '/ˈrek.əɡ.naɪz/', 'verb', 'To know someone by sight when you see them.', 'The corner baker recognizes regular customers by smile.'],
    ],
    [
      ['What does the term "third place" mean?', ['A welcoming public spot outside home and work', 'A third bedroom', 'A parking lot', 'An airport gate'], 0, 'Paragraph 1 defines it cleanly.'],
      ['Do you need long conversations to benefit from a corner café?', ['No, even brief greetings and nods build belonging', 'Yes, two-hour speeches are required', 'Only on holidays', 'Only with ten friends'], 0, 'Paragraphs 2–3 show brief greetings already boost belonging.'],
      ['What examples of third places are listed?', ['Corner espresso bars, bakeries, and tea gardens', 'Highways and garages', 'Private vaults', 'Empty warehouses'], 0, 'Paragraph 1 gives those three examples.'],
      ['How do these spots change life in large cities?', ['Make cities feel warmer and less lonely', 'Raise rent automatically', 'Eliminate home cooking', 'Stop trains'], 0, 'Paragraph 3 notes warmer and less lonely cities.'],
    ],
  ],
  [
    'read-mr-b39', 'Why Taking Photos Mindfully Makes Travel Memories Stronger', 'A2', 'Travel & Mindfulness', 3,
    [
      'With a camera inside every pocket, it is tempting to snap forty nearly identical pictures of every cathedral square before you have even looked up with your own eyes.',
      'Try a calmer habit on your next trip: spend three quiet minutes absorbing the light, street music, and local scents first, and then take just two thoughtful photos.',
      'Not only will your phone album stay tidy and enjoyable to revisit—you will actually remember how that sunny square felt years later.',
    ],
    [
      ['snap', '/snæp/', 'verb', 'To take a quick casual photograph.', 'Do not snap fifty hurried shots before truly looking around.'],
      ['absorb', '/əbˈzɔːrb/', 'verb', 'To take in sights, sounds, and feelings deeply.', 'Pause three minutes to absorb the evening harbor light.'],
      ['tidy', '/ˈtaɪ.di/', 'adj', 'Clean, neat, and easy to look through.', 'Taking fewer intentional photos keeps your album tidy.'],
      ['revisit', '/ˌriːˈvɪz.ɪt/', 'verb', 'To look back at memories or places again later.', 'Curated travel albums are joyful to revisit with friends.'],
    ],
    [
      ['What rushed habit do many smartphone travelers fall into?', ['Snapping dozens of identical photos before really looking', 'Leaving cameras at home', 'Drawing maps', 'Talking to guides'], 0, 'Paragraph 1 describes snapping forty identical shots first.'],
      ['How long should you simply observe before shooting?', ['Three quiet minutes', 'Two seconds', 'Five hours', 'One day'], 0, 'Paragraph 2 suggests three quiet minutes first.'],
      ['How many thoughtful photos does paragraph 2 suggest per scene?', ['Just two', 'One hundred', 'Zero', 'Sixty'], 0, 'Paragraph 2 recommends just two thoughtful photos.'],
      ['What double reward does mindful photography bring?', ['A tidy album and stronger real memories', 'Larger phone files', 'Faster flights', 'More notifications'], 0, 'Paragraph 3 highlights a tidy album and lasting memory.'],
    ],
  ],
  [
    'read-mr-b40', 'How Simple Potted Houseplants Brighten Small Apartments', 'A2', 'Home & Nature', 2,
    [
      'You do not need a sunny garden terrace to bring living green calm indoors. Hardy plants like pothos, snake plants, and peace lilies thrive comfortably even in modest apartment light.',
      'Adding just two ceramic pots near a study desk softens straight wooden edges, adds quiet visual rest for tired eyes, and makes small rooms feel noticeably fresher.',
      'Checking the soil once every Sunday morning with one fingertip takes ten seconds and turns plant care into a peaceful weekly ritual.',
    ],
    [
      ['hardy', '/ˈhɑːr.di/', 'adj', 'Strong and able to survive easily without fussy care.', 'Snake plants are wonderfully hardy for busy beginners.'],
      ['modest', '/ˈmɒd.ɪst/', 'adj', 'Small or moderate rather than extreme.', 'Pothos grows smoothly even in modest indoor light.'],
      ['fingertip', '/ˈfɪŋ.ɡər.tɪp/', 'noun', 'The very tip of a finger.', 'Test soil dryness with one fingertip before watering.'],
      ['ritual', '/ˈrɪtʃ.u.əl/', 'noun', 'A calm, pleasant routine repeated regularly.', 'Sunday watering became a relaxing weekly ritual.'],
    ],
    [
      ['Which three easy indoor plants are recommended?', ['Pothos, snake plants, and peace lilies', 'Giant oak trees', 'Apple orchards', 'Wild roses only'], 0, 'Paragraph 1 lists those three hardy varieties.'],
      ['Where does paragraph 2 suggest placing two ceramic pots?', ['Near a study desk', 'Inside a dark fridge', 'Under a mattress', 'On the roof'], 0, 'Paragraph 2 mentions near a study desk.'],
      ['How can you quickly tell if soil needs water?', ['Check it once a week with one fingertip', 'Weigh the sofa', 'Guess from outside', 'Water every hour'], 0, 'Paragraph 3 suggests a ten-second Sunday fingertip check.'],
      ['What visual effect do indoor plants add to a room?', ['Soften sharp edges and rest tired eyes', 'Make rooms darker', 'Add loud noise', 'Block doorways'], 0, 'Paragraph 2 notes softening edges and visual rest.'],
    ],
  ],
  [
    'read-mr-b41', 'Why Learning to Cook One Great Soup Changes Busy Weeks', 'A2', 'Cooking & Health', 3,
    [
      'When evening work runs late and rain hits the windows, ordering greasy takeout feels tempting—yet leaves you sluggish and spends triple what home cooking costs.',
      'Mastering one simple thirty-minute soup—such as red lentil with lemon, or roasted tomato and basil—gives you an effortless safety net every winter week.',
      'Cook a generous pot on Sunday evening, store two jars in the fridge, and warm a nourishing bowl in five minutes whenever weeknights turn hectic.',
    ],
    [
      ['sluggish', '/ˈslʌɡ.ɪʃ/', 'adj', 'Slow, heavy, and low on energy.', 'Heavy late-night takeout often leaves people feeling sluggish.'],
      ['safety net', '/ˈseɪf.ti net/', 'phrase', 'A reliable backup plan when things get busy.', 'Two jars of homemade soup act as a great weeknight safety net.'],
      ['generous', '/ˈdʒen.ər.əs/', 'adj', 'Large and plentiful.', 'Make a generous pot so leftovers last two lunches.'],
      ['nourishing', '/ˈnɜːr.ɪ.ʃɪŋ/', 'adj', 'Healthy, warm, and genuinely good for the body.', 'A nourishing bowl of lentil soup warms cold evenings fast.'],
    ],
    [
      ['What two downsides of frequent late takeout are mentioned?', ['Leaves you sluggish and costs triple', 'Takes five hours to arrive', 'Has no salt', 'Requires washing ten pots'], 0, 'Paragraph 1 notes feeling sluggish and spending triple.'],
      ['How long does the simple soup described take to cook?', ['Thirty minutes', 'Four hours', 'Two days', 'Three minutes'], 0, 'Paragraph 2 specifies a thirty-minute soup.'],
      ['Which two easy soups are given as examples?', ['Red lentil with lemon, or roasted tomato and basil', 'Lobster bisque', 'Ice soup', 'Cold cucumber only'], 0, 'Paragraph 2 names both soups.'],
      ['How fast can a stored jar be warmed on a hectic night?', ['In five minutes', 'In two hours', 'Overnight', 'In forty minutes'], 0, 'Paragraph 3 states five minutes.'],
    ],
  ],
  [
    'read-mr-b42', 'How Quiet Reading Rooms Help You Finish Hard Tasks', 'A2', 'Study & Focus', 2,
    [
      'Even people who love working from home occasionally notice that household chores—laundry piles, half-washed mugs, buzzing doorbells—silently pull attention away from tricky projects.',
      'Spending two focused hours inside a quiet public reading room changes the mental setting instantly. Surrounded by other calm readers tapping notebooks softly, starting feels natural.',
      'Leaving your chores behind at home lets you finish a whole report or chapter cleanly, and walking back afterward feels genuinely earned.',
    ],
    [
      ['chore', '/tʃɔːr/', 'noun', 'A routine household task like laundry or dishes.', 'Unfinished chores silently distract remote workers at home.'],
      ['setting', '/ˈset.ɪŋ/', 'noun', 'The physical place and atmosphere around you.', 'Changing your work setting refreshes focus right away.'],
      ['surrounded by', '/səˈraʊn.dɪd baɪ/', 'phrase', 'Having people or things calmly all around you.', 'Being surrounded by quiet readers motivates steady effort.'],
      ['earned', '/ɜːrnd/', 'adj', 'Deserved after honest focused work.', 'Walking home after finishing a chapter feels well earned.'],
    ],
    [
      ['What home distractions are listed in paragraph 1?', ['Laundry, half-washed mugs, and buzzing doorbells', 'Loud trains', 'Public speeches', 'Snowstorms'], 0, 'Paragraph 1 lists those three household pulls.'],
      ['Why does starting feel easier inside a reading room?', ['Seeing other calm readers creates shared quiet focus', 'Wi-Fi plays loud music', 'Desks lock doors', 'Staff write your report'], 0, 'Paragraph 2 describes the motivating calm of fellow readers.'],
      ['How long a reading-room block does paragraph 2 suggest?', ['Two focused hours', 'Ten seconds', 'Twelve hours', 'One week'], 0, 'Paragraph 2 mentions two focused hours.'],
      ['How does returning home afterward feel?', ['Genuinely earned and clear-headed', 'Exhausting', 'Confusing', 'Boring'], 0, 'Paragraph 3 says walking back feels genuinely earned.'],
    ],
  ],
  [
    'read-mr-b43', 'Why Saying "Thank You" Specifically Means Twice as Much', 'A2', 'Communication', 2,
    [
      'A quick "Thanks!" at the end of a chat message is polite, yet it fades almost immediately because people read dozens of generic thank-yous every day.',
      'Adding just one concrete detail—"Thank you for showing me those two spreadsheet shortcuts; they cut my reporting time in half!"—shows you genuinely noticed their kindness.',
      'Specific gratitude takes ten extra seconds to type, brightens a colleague’s or friend’s entire afternoon, and builds lasting trust effortlessly.',
    ],
    [
      ['generic', '/dʒəˈner.ɪk/', 'adj', 'Ordinary and general rather than personal.', 'Generic one-word replies are easily forgotten.'],
      ['concrete', '/ˈkɒŋ.kriːt/', 'adj', 'Clear, real, and specific.', 'One concrete detail makes appreciation feel heartfelt.'],
      ['gratitude', '/ˈɡræt.ɪ.tjuːd/', 'noun', 'Warm thankfulness for someone’s help.', 'Expressing sincere gratitude strengthens every friendship.'],
      ['lasting', '/ˈlɑː.stɪŋ/', 'adj', 'Continuing strong for a long time.', 'Small kind notes build lasting professional trust.'],
    ],
    [
      ['Why do quick one-word "Thanks!" notes fade quickly?', ['People receive dozens of generic ones daily', 'They are impolite', 'They are too long', 'Phones hide them'], 0, 'Paragraph 1 notes people see dozens of generic thank-yous daily.'],
      ['What makes a thank-you note genuinely memorable?', ['Naming one specific detail of how they helped', 'Using capital letters only', 'Sending a blank card', 'Waiting six months'], 0, 'Paragraph 2 shows adding one concrete detail.'],
      ['How much extra time does specific gratitude take?', ['About ten extra seconds', 'Twenty minutes', 'Two hours', 'An entire weekend'], 0, 'Paragraph 3 specifies ten extra seconds.'],
      ['What long-term effect does specific appreciation build?', ['Lasting trust', 'Longer meetings', 'More emails', 'Higher costs'], 0, 'Paragraph 3 highlights lasting trust.'],
    ],
  ],
  [
    'read-mr-b44', 'Discovering Quiet Early-Morning Walks in Tourist Cities', 'A2', 'Travel Tips', 3,
    [
      'Famous squares in Venice, Prague, or Kyoto can feel shoulder-to-shoulder by eleven o’clock as tour groups stream off buses with raised umbrellas.',
      'Setting your alarm just once for six-thirty reveals an entirely different city. Soft pink light catches stone bridges, delivery boats glide gently down empty canals, and shopkeepers sweep front steps calmly.',
      'Grabbing a warm pastry from an early bakery before crowds awake gives you the finest memories of the entire trip—and you can always nap briefly after lunch!',
    ],
    [
      ['shoulder-to-shoulder', '/ˌʃoʊl.dər tə ˈʃoʊl.dər/', 'phrase', 'Extremely crowded with people standing close together.', 'Popular squares turn shoulder-to-shoulder by late morning.'],
      ['glide', '/ɡlaɪd/', 'verb', 'To move smoothly and quietly without effort.', 'Small wooden boats glided quietly across the misty canal.'],
      ['sweep', '/swiːp/', 'verb', 'To clean a floor or step with a broom.', 'Shopkeepers swept stone steps before opening their shutters.'],
      ['nap', '/næp/', 'verb', 'To sleep lightly for twenty or thirty minutes in the daytime.', 'An early sunrise walk pairs nicely with a short afternoon nap.'],
    ],
    [
      ['When do famous squares typically grow very crowded?', ['By eleven o’clock in the morning', 'At six in the morning', 'At midnight', 'Only on Mondays'], 0, 'Paragraph 1 mentions eleven o’clock.'],
      ['What alarm time does paragraph 2 suggest trying once?', ['Six-thirty', 'Ten-thirty', 'Noon', 'Four in the afternoon'], 0, 'Paragraph 2 recommends six-thirty.'],
      ['What peaceful sights appear early in the morning?', ['Pink light on bridges, quiet boats, and sweeping shopkeepers', 'Traffic jams', 'Tour buses', 'Closed streets'], 0, 'Paragraph 2 paints those exact quiet morning scenes.'],
      ['How does the author suggest balancing the early wake-up?', ['Take a brief nap after lunch', 'Skip sleep all week', 'Leave the city early', 'Drink six espressos'], 0, 'Paragraph 3 suggests a brief post-lunch nap.'],
    ],
  ],
  [
    'read-mr-b45', 'Why Keeping a Small Travel First-Aid Pouch Pays Off', 'A2', 'Travel Prep', 2,
    [
      'Trying to explain a mild blister or afternoon headache in an unfamiliar pharmacy at nine o’clock at night adds avoidable stress to any trip.',
      'A tiny zip pouch weighing less than a deck of cards fits effortlessly inside every backpack: four fabric bandages, basic pain tablets, motion-sickness lozenges, and antiseptic wipes.',
      'Nine trips out of ten you may barely open it—yet on the tenth trip, having calm relief right at your fingertips feels priceless.',
    ],
    [
      ['blister', '/ˈblɪs.tər/', 'noun', 'A small painful bubble on skin caused by shoe rubbing.', 'A soft bandage saved my heel from a walking blister.'],
      ['avoidable', '/əˈvɔɪ.də.bəl/', 'adj', 'Able to be prevented with simple planning.', 'A small pouch removes avoidable evening pharmacy hunts.'],
      ['lozenge', '/ˈlɒz.ɪndʒ/', 'noun', 'A small medicated sweet dissolved slowly in the mouth.', 'Ginger lozenges settle mild seasickness quickly.'],
      ['priceless', '/ˈpraɪs.ləs/', 'adj', 'So helpful or valuable that money cannot measure it.', 'Having bandages on a mountain trail feels priceless.'],
    ],
    [
      ['When does a minor ache become especially stressful abroad?', ['Searching for an unfamiliar pharmacy late at night', 'At home on Sunday', 'Before packing', 'On a sunny beach'], 0, 'Paragraph 1 notes trying to explain symptoms at nine PM abroad.'],
      ['How heavy is the tiny travel pouch described?', ['Less than a deck of cards', 'Five kilograms', 'Heavier than boots', 'Two suitcases'], 0, 'Paragraph 2 compares its weight to a deck of cards.'],
      ['Which items are recommended inside the pouch?', ['Bandages, pain tablets, lozenges, and wipes', 'Heavy blankets', 'Cooking pans', 'Three umbrellas'], 0, 'Paragraph 2 lists those four compact supplies.'],
      ['Why is carrying it worthwhile even if rarely opened?', ['Relief is immediately ready on the trip you truly need it', 'Airlines require it', 'It holds passports', 'It replaces water'], 0, 'Paragraph 3 explains its value on the tenth trip.'],
    ],
  ],
  [
    'read-mr-b46', 'How Reading Restaurant Menus Slowly Avoids Ordering Surprises', 'A2', 'Dining & English', 2,
    [
      'When you are hungry in a lively restaurant, skimming a foreign menu too quickly can lead to ordering something far spicier—or twice as large—as you expected.',
      'Take one unhurried minute to notice helpful English kitchen words: "grilled" and "steamed" are light, "braised" means slow-cooked tender, and "shared plates" are meant for the whole table.',
      'Never feel shy about asking your server one warm question like "Is this dish mild or spicy?"—good kitchens genuinely love helping guests enjoy their meal.',
    ],
    [
      ['skim', '/skɪm/', 'verb', 'To read very quickly without noticing details.', 'Skimming menus too fast often leads to spicy surprises.'],
      ['braised', '/breɪzd/', 'adj', 'Cooked slowly in a covered pot with flavorful broth.', 'Slow-braised lamb turns wonderfully tender.'],
      ['mild', '/maɪld/', 'adj', 'Gentle in flavor and not hot or spicy.', 'The lentil soup is warm and mild rather than fiery.'],
      ['shy', '/ʃaɪ/', 'adj', 'Nervous or hesitant about speaking up.', 'Never feel shy asking how big a shared dish is.'],
    ],
    [
      ['What can happen when hungry diners skim a menu too fast?', ['Ordering something far spicier or larger than expected', 'Paying less money', 'Getting food faster', 'Missing dessert'], 0, 'Paragraph 1 mentions unexpected spice or portion size.'],
      ['What does the cooking word "braised" mean?', ['Slow-cooked until tender', 'Served frozen raw', 'Deep-fried rapidly', 'Uncooked salad'], 0, 'Paragraph 2 defines braised as slow-cooked tender.'],
      ['Which two cooking methods are described as light?', ['Grilled and steamed', 'Fried and frosted', 'Sugared and salted', 'Baked in oil'], 0, 'Paragraph 2 names grilled and steamed.'],
      ['How do good restaurants feel when guests ask about spice or size?', ['They genuinely love helping guests enjoy their meal', 'They feel annoyed', 'They cancel orders', 'They charge extra'], 0, 'Paragraph 3 reassures that good kitchens love helping.'],
    ],
  ],
  [
    'read-mr-b47', 'Why Walking Without Headphones Once a Week Clears Your Head', 'A2', 'Mindful Living', 3,
    [
      'Podcasts and playlists make daily errands lively, yet filling every single outdoor minute with constant audio leaves very little room for your own quiet thoughts.',
      'Try leaving your earbuds at home for just one twenty-minute walk every week. Notice ordinary details you usually tune out: wind brushing plane trees, distant church bells, and footsteps on stone.',
      'Many adults are surprised how quickly creative ideas and calm solutions pop up the moment external noise finally takes a short break.',
    ],
    [
      ['tune out', '/tjuːn aʊt/', 'phrase', 'To stop noticing background sounds around you.', 'Headphones make us tune out everyday neighborhood sounds.'],
      ['ordinary', '/ˈɔːr.dɪn.er.i/', 'adj', 'Simple, familiar, and part of daily life.', 'Ordinary street sounds feel strangely soothing in silence.'],
      ['pop up', '/pɒp ʌp/', 'phrase', 'To appear suddenly and naturally in your mind.', 'Fresh solutions often pop up during quiet walks.'],
      ['external', '/ɪkˈstɜːr.nəl/', 'adj', 'Coming from outside yourself.', 'Taking a break from external audio rests busy minds.'],
    ],
    [
      ['What downside comes from wearing headphones on every single walk?', ['Leaves little room for your own quiet thoughts', 'Drains shoes faster', 'Makes streets longer', 'Stops exercise'], 0, 'Paragraph 1 explains constant audio crowds out quiet thought.'],
      ['How often does paragraph 2 suggest walking without earbuds?', ['Just once a week for twenty minutes', 'Every waking hour', 'Never', 'Only indoors'], 0, 'Paragraph 2 recommends one twenty-minute walk weekly.'],
      ['What ordinary sounds might you notice?', ['Wind in trees, church bells, and footsteps on stone', 'Loud car alarms only', 'Silence only', 'Airplanes only'], 0, 'Paragraph 2 lists those exact calm sounds.'],
      ['What pleasant surprise do many adults report afterward?', ['Creative ideas and calm solutions appear naturally', 'They forget their route', 'They stop liking music', 'They run slower'], 0, 'Paragraph 3 highlights creative ideas popping up.'],
    ],
  ],
  [
    'read-mr-b48', 'How Sharing Weekend Meals Builds Stronger Friendships', 'A2', 'Social Life', 2,
    [
      'In packed adult schedules, months can slip past with friends exchanging only quick thumbs-up icons on chat screens instead of sitting across a real table.',
      'Hosting dinner does not require spotless magazine rooms or complicated three-course feasts. A simple big pot of pasta, crusty bakery bread, and a crisp green salad is more than enough.',
      'When friends know they are invited into a relaxed, imperfect kitchen rather than a formal performance, everyone laughs easier and says yes far more often.',
    ],
    [
      ['slip past', '/slɪp pɑːst/', 'phrase', 'To pass by quickly almost without being noticed.', 'Busy months slip past fast if we never set a date.'],
      ['feast', '/fiːst/', 'noun', 'A huge, elaborate special meal.', 'Friendly weeknight dinners never need an elaborate feast.'],
      ['crusty', '/ˈkrʌs.ti/', 'adj', 'Having a crisp, hearty baked outer shell.', 'Warm crusty bread pairs cleanly with any simple soup.'],
      ['imperfect', '/ɪmˈpɜːr.fɪkt/', 'adj', 'Natural and relaxed rather than spotless or staged.', 'An imperfect kitchen makes guests feel instantly welcome.'],
    ],
    [
      ['What often replaces real visits during busy adult months?', ['Quick chat icons instead of sitting together', 'Handwritten letters daily', 'Long train trips', 'Weekly concerts'], 0, 'Paragraph 1 notes quick thumbs-up icons on screens.'],
      ['What simple menu does paragraph 2 suggest for easy hosting?', ['A pot of pasta, crusty bread, and green salad', 'Five formal courses', 'Only cold water', 'Expensive catering'], 0, 'Paragraph 2 lists pasta, crusty bread, and salad.'],
      ['Why do guests relax more in an imperfect kitchen?', ['It feels warm and genuine rather than a stiff performance', 'The food is cold', 'Dinner ends early', 'Nobody speaks'], 0, 'Paragraph 3 contrasts relaxed warmth with formal performance.'],
      ['What is the main takeaway of this short passage?', ['Simple, relaxed shared meals keep adult friendships alive', 'Never invite friends unless your house is spotless', 'Only meet in restaurants', 'Texting replaces dinner'], 0, 'The passage champions low-pressure shared meals.'],
    ],
  ],
];

export const MERIDIAN_BEGINNER_READINGS_B: ReadingPassage[] = ROWS.map(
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
