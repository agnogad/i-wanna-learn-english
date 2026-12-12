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
    'read-sol-b01', 'Why Five Minutes of Sunlight Changes Your Morning', 'A1', 'Daily Habits', 2,
    [
      'Many people reach for strong coffee the second they wake up, yet stepping onto a bright balcony or standing beside an open window for five minutes wakes the brain even faster.',
      'Natural daylight sends a gentle wake-up signal behind your eyes, helping your body lower leftover sleep hormones naturally. Even cloudy morning sky is far brighter than indoor kitchen lamps.',
      'Pairing those five sunny minutes with a tall glass of cool water makes your first hour at work noticeably steadier and calmer.',
    ],
    [
      ['leftover', '/ˈleftˌoʊ.vər/', 'adj', 'Remaining after an earlier time or event has ended.', 'Fresh morning light clears away leftover sleepiness quickly.'],
      ['cloudy', '/ˈklaʊ.di/', 'adj', 'Covered with clouds so direct sunshine is hidden.', 'Even on cloudy mornings, outdoor daylight helps you wake up.'],
      ['steadier', '/ˈsted.i.ər/', 'adj', 'More even, calm, and consistent.', 'A calm breakfast gives you steadier energy until noon.'],
      ['balcony', '/ˈbæl.kə.ni/', 'noun', 'A small outdoor platform built outside an upper-floor window.', 'He drinks his morning tea on the sunny apartment balcony.'],
    ],
    [
      ['What simple habit wakes the brain even faster than coffee alone?', ['Checking late emails', 'Standing in natural daylight for five minutes', 'Closing all bedroom blinds', 'Skipping breakfast'], 1, 'Paragraph 1 highlights five minutes of morning daylight beside a window or balcony.'],
      ['How does cloudy outdoor sky compare with indoor kitchen lamps?', ['It is darker', 'It is far brighter', 'It is identical', 'It causes sleep'], 1, 'Paragraph 2 explains that even cloudy sky is far brighter than indoor lamps.'],
      ['What does morning daylight help the body reduce?', ['Muscle strength', 'Leftover sleep hormones', 'Appetite for water', 'Walking speed'], 1, 'Paragraph 2 notes daylight helps lower leftover sleep hormones.'],
      ['What drink is recommended alongside morning light?', ['Energy soda', 'A tall glass of cool water', 'Sweet milkshake', 'Hot chocolate'], 1, 'Paragraph 3 suggests pairing sunlight with cool water.'],
    ],
  ],
  [
    'read-sol-b02', 'How a Small Repair Basket Saves Favorite Clothes', 'A1', 'Home Skills', 2,
    [
      'A loose shirt button or tiny seam tear often sends a perfectly good jacket to the back of the closet for months. Most people mean to fix it later, then forget where their needle went.',
      'Keeping one tiny tin box on a bedroom shelf with two needles, small scissors, safety pins, and black, white, and navy thread solves the problem in seconds.',
      'When repairs take three minutes during an evening podcast, clothes last years longer and favorite coats stay ready for rainy mornings.',
    ],
    [
      ['seam', '/siːm/', 'noun', 'The line where two pieces of cloth are sewn together.', 'She stitched a small tear along the coat pocket seam.'],
      ['thread', '/θred/', 'noun', 'Thin cotton or nylon string used for sewing.', 'Keep spools of white and navy thread in one box.'],
      ['tin', '/tɪn/', 'noun', 'A small light metal container with a lid.', 'Grandma kept spare buttons inside a blue biscuit tin.'],
      ['loose', '/luːs/', 'adj', 'Not firmly attached or held tight.', 'Sew that loose cuff button before it falls off on the bus.'],
    ],
    [
      ['Why do lightly damaged clothes often sit unworn for months?', ['Shops stop selling coats', 'People delay fixing them and misplace needles', 'Soap ruins every button', 'Closets are too bright'], 1, 'Paragraph 1 notes people mean to fix small tears later and lose track of needles.'],
      ['Which three thread colors are recommended for a basic tin?', ['Red, yellow, and green', 'Black, white, and navy', 'Gold, silver, and pink', 'Purple, brown, and orange'], 1, 'Paragraph 2 lists black, white, and navy thread.'],
      ['About how long do simple button repairs take when tools are ready?', ['Three minutes', 'Two hours', 'An entire weekend', 'Half a day'], 0, 'Paragraph 3 mentions repairs take three minutes.'],
      ['What is the main long-term benefit mentioned?', ['Clothes last years longer', 'You buy twice as many coats', 'Podcasts sound louder', 'Closets stay warmer'], 0, 'Paragraph 3 notes clothes last years longer.'],
    ],
  ],
  [
    'read-sol-b03', 'Why Locals Love Early-Morning Bakeries', 'A1', 'Food & Culture', 2,
    [
      'Long before office towers open at nine, neighborhood bakeries glow with warm yellow light at six-thirty. The sweet smell of toasted sesame and crusty sourdough drifts half a block down the street.',
      'Regular customers greet the baker by first name while picking up warm rolls for school lunches or a flaky pastry to share with coworkers.',
      'Buying bread from a corner oven turns a rushed weekday errand into a cheerful five-minute pause that anchors the whole neighborhood.',
    ],
    [
      ['crusty', '/ˈkrʌs.ti/', 'adj', 'Having a crisp, firm outer layer.', 'Nothing beats crusty sourdough straight from a stone oven.'],
      ['flaky', '/ˈfleɪ.ki/', 'adj', 'Breaking easily into thin, light baked layers.', 'She ordered a flaky almond croissant with black coffee.'],
      ['errand', '/ˈer.ənd/', 'noun', 'A short everyday trip to buy or drop off something.', 'Stopping at the bakery is my favorite weekday errand.'],
      ['drift', '/drɪft/', 'verb', 'To float gently through air or water.', 'Warm cinnamon scents drifted down the quiet avenue.'],
    ],
    [
      ['Around what time do neighborhood bakeries glow open in paragraph 1?', ['Nine-thirty', 'Six-thirty', 'Noon', 'Midnight'], 1, 'Paragraph 1 opens with bakeries glowing at six-thirty.'],
      ['Which smells drift down the street?', ['Paint and rain', 'Toasted sesame and crusty sourdough', 'Fresh grass and roses', 'Grilled fish'], 1, 'Paragraph 1 mentions toasted sesame and crusty sourdough.'],
      ['How do regular customers interact with the baker?', ['They send formal letters', 'They greet the baker by first name', 'They wait silently outside', 'They phone from home'], 1, 'Paragraph 2 notes regulars greet the baker by first name.'],
      ['What does stopping at a corner bakery do for a weekday morning?', ['Slows work down badly', 'Turns a rushed errand into a cheerful pause', 'Makes lunch cold', 'Blocks the street'], 1, 'Paragraph 3 calls it a cheerful five-minute pause that anchors the neighborhood.'],
    ],
  ],
  [
    'read-sol-b04', 'Packing Smart for a Two-Day Train Trip', 'A1', 'Travel Tips', 2,
    [
      'Rolling a giant hard-shell suitcase down narrow train aisles quickly turns a short weekend visit into hard exercise. For two nights away, a light soft backpack leaves both hands free for tickets and coffee.',
      'Pack one warm sweater, two clean shirts, spare socks, a toothbrush, and comfortable walking shoes you already trust. Wearing your heaviest jacket on the train saves half your bag space immediately.',
      'When your luggage weighs under six kilos, climbing station stairs feels effortless and you step out onto new streets ready to explore right away.',
    ],
    [
      ['aisle', '/aɪl/', 'noun', 'The narrow walkway between rows of seats on a train or plane.', 'Keep backpacks clear of the train aisle so passengers can pass.'],
      ['spare', '/sper/', 'adj', 'Extra and kept ready in case needed.', 'Always pack a spare pair of dry wool socks.'],
      ['effortless', '/ˈef.ərt.ləs/', 'adj', 'Done smoothly without hard struggle.', 'Carrying one light backpack makes station transfers effortless.'],
      ['luggage', '/ˈlʌɡ.ɪdʒ/', 'noun', 'Bags and suitcases carried while traveling.', 'Overhead racks easily hold compact weekend luggage.'],
    ],
    [
      ['Why is a soft backpack better than a giant suitcase for a two-day train trip?', ['It costs more', 'It leaves both hands free and fits narrow aisles easily', 'Trains ban all wheels', 'It holds twenty coats'], 1, 'Paragraph 1 explains a light backpack handles narrow aisles and frees both hands.'],
      ['How can travelers save half their bag space immediately?', ['Leave socks behind', 'Wear their heaviest jacket on the train', 'Buy clothes at the station', 'Carry two umbrellas'], 1, 'Paragraph 2 recommends wearing your heaviest jacket on board.'],
      ['What weight target makes station stairs feel effortless?', ['Under six kilos', 'Twenty-five kilos', 'Exactly fifteen kilos', 'Over thirty kilos'], 0, 'Paragraph 3 specifies under six kilos.'],
      ['What kind of walking shoes should you bring?', ['Brand-new stiff boots', 'Comfortable shoes you already trust', 'High dress heels', 'Wet running shoes'], 1, 'Paragraph 2 advises packing comfortable shoes you already trust.'],
    ],
  ],
  [
    'read-sol-b05', 'Why Handwritten Grocery Lists Cut Food Waste', 'A1', 'Smart Living', 2,
    [
      'Walking into a bright supermarket while hungry almost guarantees extra snacks and forgotten cooking basics. Five minutes spent checking your refrigerator before leaving home changes everything.',
      'Write a short paper list grouped by fresh produce, dairy, and pantry staples. Crossing out each item as it enters your basket keeps your focus sharp and stops you from buying a third jar of mustard.',
      'Shoppers who stick to a clear list save noticeable money every month and throw away far fewer wilted vegetables on Sunday night.',
    ],
    [
      ['produce', '/ˈproʊ.duːs/', 'noun', 'Fresh fruits and vegetables sold in a market.', 'We stopped at the produce aisle for crisp apples and spinach.'],
      ['staple', '/ˈsteɪ.pəl/', 'noun', 'A basic everyday food item kept regularly at home.', 'Olive oil, oats, and lentils are useful pantry staples.'],
      ['wilted', '/ˈwɪl.tɪd/', 'adj', 'Soft, limp, and no longer fresh (especially leaves).', 'Planning meals prevents finding wilted lettuce in the crisper.'],
      ['stick to', '/stɪk tuː/', 'phrase', 'To follow a plan or rule carefully without drifting away.', 'If we stick to our list, checkout takes ten minutes.'],
    ],
    [
      ['What mistake makes shoppers buy unnecessary snacks?', ['Going with a friend', 'Shopping while hungry without checking the fridge', 'Using cloth bags', 'Reading labels'], 1, 'Paragraph 1 notes walking in hungry leads to extra snacks and forgotten basics.'],
      ['How does paragraph 2 recommend organizing the list?', ['Alphabetically by brand', 'Grouped by produce, dairy, and pantry staples', 'By price from high to low', 'On four separate notebooks'], 1, 'Paragraph 2 suggests grouping by produce, dairy, and pantry staples.'],
      ['What silly duplicate purchase does a list help prevent?', ['A third jar of mustard', 'Fresh bread', 'Bottled water', 'Apples'], 0, 'Paragraph 2 gives the example of avoiding a third jar of mustard.'],
      ['What two benefits come from following a list?', ['Faster driving and bigger carts', 'Saving money and throwing away fewer wilted vegetables', 'Free store coupons', 'Cooking without heat'], 1, 'Paragraph 3 highlights saving money and cutting food waste.'],
    ],
  ],
  [
    'read-sol-b06', 'Learning Your Neighborhood by Taking One New Street', 'A2', 'City Exploration', 2,
    [
      'Most city residents walk the exact same route between home, transit stops, and grocery stores for years without noticing what sits two blocks sideways.',
      'Once a week, try turning down one unfamiliar side street just ten minutes before reaching home. You might discover a tiny pocket park with stone benches, an independent bookshop, or a quiet shady courtyard.',
      'These tiny detours cost nothing, refresh your afternoon mood, and slowly turn a blank street grid into a place that truly feels like yours.',
    ],
    [
      ['sideways', '/ˈsaɪd.weɪz/', 'adv', 'Off to one side rather than straight ahead.', 'A quiet bakery sat just two blocks sideways from our main road.'],
      ['courtyard', '/ˈkɔːrt.jɑːrd/', 'noun', 'An open outdoor space surrounded by walls or buildings.', 'Sunflowers bloomed inside the peaceful brick courtyard.'],
      ['detour', '/ˈdiː.tʊr/', 'noun', 'A slightly different or longer route taken along a journey.', 'A five-minute detour through the park cleared my head.'],
      ['shady', '/ˈʃeɪ.di/', 'adj', 'Protected from hot direct sun by trees or roofs.', 'We sat on a shady stone bench to read after lunch.'],
    ],
    [
      ['What common habit do most city residents fall into?', ['Moving houses every month', 'Walking the exact same daily route for years', 'Avoiding grocery stores', 'Taking taxis everywhere'], 1, 'Paragraph 1 states most residents repeat the same route for years.'],
      ['How often does the author suggest taking a new side street?', ['Every single hour', 'Once a week', 'Once a decade', 'Only during storms'], 1, 'Paragraph 2 recommends trying an unfamiliar street once a week.'],
      ['Which hidden spot is mentioned as a possible discovery?', ['An airport runway', 'A tiny pocket park or quiet shady courtyard', 'A highway tollbooth', 'A factory warehouse'], 1, 'Paragraph 2 lists a pocket park, an independent bookshop, or a shady courtyard.'],
      ['How do small weekly detours change how a city feels?', ['They make it feel more expensive', 'They turn a blank grid into a place that feels like yours', 'They make commutes twice as stressful', 'They confuse bus drivers'], 1, 'Paragraph 3 notes detours make the street grid feel truly yours.'],
    ],
  ],
  [
    'read-sol-b07', 'Why Soup Tastes Even Better the Next Day', 'A2', 'Cooking Science', 2,
    [
      'Home cooks everywhere notice a pleasant kitchen secret: a pot of lentil stew or vegetable soup almost always tastes richer on Tuesday than it did fresh off the stove on Monday night.',
      'As soup cools slowly in the refrigerator overnight, flavors from roasted garlic, thyme, tomatoes, and broth gently blend into every bean and carrot slice. Tiny starch molecules also thicken the liquid slightly.',
      'Making a double batch on Sunday gives you fast, comforting weekday lunches that improve naturally while you sleep.',
    ],
    [
      ['broth', '/brɔːθ/', 'noun', 'Savory flavored liquid made by simmering vegetables, herbs, or meat.', 'Warm vegetable broth forms the base of the winter soup.'],
      ['blend', '/blend/', 'verb', 'To mix together smoothly until flavors combine evenly.', 'Overnight cooling lets herbs and garlic blend deeply.'],
      ['batch', '/bætʃ/', 'noun', 'A quantity of food cooked or baked at one time.', 'We cooked a double batch of lentil soup for busy weekdays.'],
      ['comforting', '/ˈkʌm.fər.tɪŋ/', 'adj', 'Warm, soothing, and reassuring.', 'A steaming bowl of tomato soup feels comforting on rainy evenings.'],
    ],
    [
      ['What kitchen secret does paragraph 1 describe?', ['Soup spoils in one hour', 'Soup and stew taste richer the next day', 'Carrots never soften', 'Garlic loses flavor when cooled'], 1, 'Paragraph 1 states soup tastes richer the next day.'],
      ['What happens to flavors while soup cools overnight?', ['They separate completely', 'Herbs, garlic, and broth blend into every ingredient', 'Salt disappears', 'Water turns sweet'], 1, 'Paragraph 2 explains flavors gently blend into every bean and carrot slice.'],
      ['What makes the liquid feel slightly thicker on day two?', ['Extra butter', 'Tiny starch molecules', 'Cold spoons', 'Open lids'], 1, 'Paragraph 2 notes tiny starch molecules thicken the liquid slightly.'],
      ['When does paragraph 3 suggest cooking a double batch?', ['Sunday', 'Friday midnight', 'Thursday morning', 'Never'], 0, 'Paragraph 3 recommends making a double batch on Sunday.'],
    ],
  ],
  [
    'read-sol-b08', 'How a Library Card Unlocks More Than Paper Books', 'A2', 'Community Life', 2,
    [
      'Many adults remember public libraries only as quiet rooms packed with dusty encyclopedias, yet modern branch libraries have quietly become vibrant neighborhood hubs.',
      'With one free card, members can download audiobooks for evening walks, stream classic films, practice new languages online, and even borrow sewing machines, cake pans, or museum passes.',
      'Visiting your local branch once a month supports shared public spaces while saving hundreds of dollars every year on entertainment and learning.',
    ],
    [
      ['branch', '/bræntʃ/', 'noun', 'A local office or building belonging to a larger network.', 'Our neighborhood library branch stays open until eight on Thursdays.'],
      ['hub', '/hʌb/', 'noun', 'An active central place where people and services meet.', 'The renovated hall has become a lively community hub.'],
      ['stream', '/striːm/', 'verb', 'To watch or listen to digital media live over the internet.', 'Members can stream documentary films free with their card.'],
      ['pass', '/pæs/', 'noun', 'A ticket or card allowing free or easy entry to a place.', 'We borrowed a free science museum pass for Saturday afternoon.'],
    ],
    [
      ['What outdated image of libraries do many adults still hold?', ['Loud sports arenas', 'Quiet rooms filled only with dusty encyclopedias', 'Expensive cafés', 'Empty train halls'], 1, 'Paragraph 1 mentions quiet rooms packed with dusty encyclopedias.'],
      ['Which unexpected physical item can some modern libraries lend?', ['Car engines', 'Sewing machines, cake pans, or museum passes', 'Apartment keys', 'Fresh groceries'], 1, 'Paragraph 2 lists sewing machines, cake pans, and museum passes.'],
      ['What digital service helps people during evening walks?', ['Downloadable audiobooks', 'Printing posters', 'Fixing laptops', 'Mailing parcels'], 0, 'Paragraph 2 notes downloading audiobooks for evening walks.'],
      ['How much does a standard public library card cost according to paragraph 2?', ['Fifty dollars monthly', 'It is free', 'Ten dollars per book', 'Five dollars daily'], 1, 'Paragraph 2 opens with "With one free card."'],
    ],
  ],
  [
    'read-sol-b09', 'Why Stretching for Six Minutes Helps Desk Workers', 'A2', 'Health & Posture', 2,
    [
      'Sitting leaned toward a bright laptop for six straight hours tightens neck muscles, rounds the upper back, and leaves ankles stiff by late afternoon.',
      'You do not need gym clothes or a yoga mat to feel better. Standing up every ninety minutes to roll your shoulders backward, reach tall toward the ceiling, and gently stretch your calves restores blood flow immediately.',
      'Coworkers who take brief movement breaks report fewer evening headaches and sharper concentration during the last two hours of work.',
    ],
    [
      ['tighten', '/ˈtaɪ.tən/', 'verb', 'To become stiff, tense, or less flexible.', 'Hours of typing can tighten the muscles across your shoulders.'],
      ['calf', '/kæf/', 'noun', 'The muscle at the back of the lower leg below the knee.', 'Stretch each calf gently against the wall after a long walk.'],
      ['restore', '/rɪˈstɔːr/', 'verb', 'To bring back to a healthy or normal level.', 'Standing up briefly helps restore steady blood flow.'],
      ['stiff', '/stɪf/', 'adj', 'Hard to bend or move comfortably.', 'My knees felt stiff after sitting through a three-hour flight.'],
    ],
    [
      ['What physical problem results from leaning toward a laptop for six hours?', ['Stronger wrists', 'Tight neck muscles, rounded upper back, and stiff ankles', 'Better night sleep', 'Faster running'], 1, 'Paragraph 1 lists tight neck muscles, rounded upper back, and stiff ankles.'],
      ['How often does paragraph 2 suggest standing up to stretch?', ['Every five minutes', 'Every ninety minutes', 'Once a week', 'Only at bedtime'], 1, 'Paragraph 2 recommends standing up every ninety minutes.'],
      ['What special equipment is required for these desk stretches?', ['Heavy dumbbells', 'None — no gym clothes or mat needed', 'A swimming pool', 'Running spikes'], 1, 'Paragraph 2 states you do not need gym clothes or a yoga mat.'],
      ['What benefit do coworkers notice during the final two hours of work?', ['Fewer headaches and sharper concentration', 'Longer meetings', 'Colder offices', 'Slower typing'], 0, 'Paragraph 3 reports fewer evening headaches and sharper focus.'],
    ],
  ],
  [
    'read-sol-b10', 'The Simple Charm of Postcards From Real Places', 'A2', 'Communication', 2,
    [
      'Travelers today send hundreds of crisp vacation photos through chat apps in seconds, yet those bright images usually vanish up the screen by dinner time.',
      'Choosing a printed card at a harbor kiosk, finding a colorful local stamp, and writing four honest lines by hand slows a trip down in the nicest way. You notice the blue tiles on a café wall or the salt breeze on the pier.',
      'Weeks later, finding that slightly bent postcard waiting in a home mailbox delights friends far more than another quick thumbs-up notification.',
    ],
    [
      ['vanish', '/ˈvæn.ɪʃ/', 'verb', 'To disappear quickly from sight or attention.', 'Quick chat photos often vanish up a busy message feed.'],
      ['kiosk', '/ˈkiː.ɒsk/', 'noun', 'A small open-fronted street booth selling cards, papers, or snacks.', 'I bought three watercolor postcards at the harbor kiosk.'],
      ['pier', '/pɪr/', 'noun', 'A wooden or stone walkway extending out over water.', 'Fishermen stood along the stone pier watching the evening ferries.'],
      ['delight', '/dɪˈlaɪt/', 'verb', 'To bring genuine joy and pleasant surprise to someone.', 'Receiving a handwritten card from Lisbon delighted my grandmother.'],
    ],
    [
      ['What usually happens to vacation photos sent via chat apps?', ['They get framed on walls', 'They vanish up the screen by dinner time', 'They never load', 'They turn into stamps'], 1, 'Paragraph 1 observes chat photos usually vanish up the screen quickly.'],
      ['How many handwritten lines does paragraph 2 suggest writing?', ['Forty pages', 'Four honest lines', 'One single letter', 'Zero words'], 1, 'Paragraph 2 suggests writing four honest lines by hand.'],
      ['What does pausing to write a postcard help a traveler notice?', ['Airport Wi-Fi speeds', 'Small details like café tiles and salt breeze', 'Hotel bills', 'Bus delays'], 1, 'Paragraph 2 highlights noticing blue tiles and the salt breeze.'],
      ['Why does a real postcard feel special to the friend receiving it?', ['It arrives weeks later as a tactile surprise in the mailbox', 'It vibrates loudly', 'It costs fifty dollars', 'It plays loud music'], 0, 'Paragraph 3 notes finding a slightly bent card in the mailbox delights friends.'],
    ],
  ],
  [
    'read-sol-b11', 'How Night Markets Keep Warm-Weather Cities Alive', 'A2', 'World Culture', 2,
    [
      'In humid summer cities across Taipei, Bangkok, and Marrakech, daytime heat pushes residents indoors until late afternoon. Once sunset cools the stone lanes, colorful night markets spring brightly to life.',
      'Vendors light warm hanging bulbs over steaming soup kettles, sizzling skewers, sweet mango stalls, and tables stacked with hand-painted ceramics and cotton scarves.',
      'Families stroll unhurriedly after dinner, sharing tiny plates from four different stalls while neighbors catch up under the stars.',
    ],
    [
      ['humid', '/ˈhjuː.mɪd/', 'adj', 'Warm and damp with heavy moisture in the air.', 'Evening breezes bring relief after a hot, humid afternoon.'],
      ['skewer', '/ˈskjuː.ər/', 'noun', 'A thin wooden or metal stick holding grilled pieces of food.', 'We shared two sizzling vegetable skewers at the corner stall.'],
      ['stroll', '/stroʊl/', 'verb', 'To walk slowly in a relaxed, enjoyable way.', 'Locals stroll through the lantern-lit lanes after nine o’clock.'],
      ['vendor', '/ˈven.dər/', 'noun', 'A person selling food or goods at a street stall.', 'The friendly fruit vendor sliced fresh mango right before us.'],
    ],
    [
      ['Why do night markets become lively after sunset in these cities?', ['Shops have no roofs', 'Daytime heat keeps people indoors until evening cools the lanes', 'Buses only run at midnight', 'Lamps fail in daylight'], 1, 'Paragraph 1 links daytime heat with evening cooling bringing markets alive.'],
      ['Which three cities are named in paragraph 1?', ['London, Oslo, and Dublin', 'Taipei, Bangkok, and Marrakech', 'Rome, Vienna, and Berlin', 'Toronto, Boston, and Lima'], 1, 'Paragraph 1 names Taipei, Bangkok, and Marrakech.'],
      ['Besides food, what goods are sold at market tables?', ['Winter snow tires', 'Hand-painted ceramics and cotton scarves', 'Office printers', 'Steel girders'], 1, 'Paragraph 2 mentions hand-painted ceramics and cotton scarves.'],
      ['How do families typically eat while strolling through the market?', ['By ordering one giant banquet', 'By sharing tiny plates from several stalls', 'By eating silently indoors', 'By skipping dinner'], 1, 'Paragraph 3 notes sharing tiny plates from four different stalls.'],
    ],
  ],
  [
    'read-sol-b12', 'Keeping Houseplants Alive When You Travel for a Week', 'A2', 'Home & Plants', 2,
    [
      'Returning from a happy seven-day holiday to find droopy ferns and crispy basil leaves is a common disappointment for apartment gardeners.',
      'Before locking your front door, move potted plants a meter back from blazing south-facing glass so they lose moisture slowly. Water each pot thoroughly, then cluster all your greenery together on a kitchen tray lined with damp pebbles.',
      'Grouped plants create their own gentle pocket of humidity, keeping leaves glossy and healthy until you unpack your suitcase.',
    ],
    [
      ['droopy', '/ˈdruː.pi/', 'adj', 'Hanging downward weakly from lack of water.', 'After a thorough drink, the droopy peace lily perked up.'],
      ['thoroughly', '/ˈθɜːr.oʊ.li/', 'adv', 'Completely and with careful attention.', 'Water the soil thoroughly until drops appear in the saucer.'],
      ['pebble', '/ˈpeb.əl/', 'noun', 'A small smooth rounded stone.', 'A tray of damp pebbles gently raises humidity around ferns.'],
      ['cluster', '/ˈklʌs.tər/', 'verb', 'To gather items close together in a small group.', 'Cluster your small pots together on a shady table before leaving.'],
    ],
    [
      ['Why should you move plants a meter back from sunny windows before traveling?', ['To hide them from neighbors', 'So they lose moisture more slowly', 'To help them grow flowers', 'To clean the carpet'], 1, 'Paragraph 2 explains moving them back slows moisture loss.'],
      ['What should line the kitchen tray beneath the grouped pots?', ['Dry newspaper', 'Damp pebbles', 'Ice cubes', 'Salt'], 1, 'Paragraph 2 recommends damp pebbles on a tray.'],
      ['What helpful effect does clustering plants together create?', ['Faster wind', 'A gentle pocket of shared humidity', 'Brighter artificial light', 'Colder roots'], 1, 'Paragraph 3 states grouped plants create their own pocket of humidity.'],
      ['How long a trip is this simple method designed for?', ['A seven-day holiday', 'Six whole months', 'Three hours', 'Two years'], 0, 'Paragraph 1 sets the scenario as a seven-day holiday.'],
    ],
  ],
  [
    'read-sol-b13', 'Why Learning Five Local Phrases Wins Warm Smiles Abroad', 'A1', 'Language & Travel', 2,
    [
      'Even when hotel clerks and café waiters speak fluent English, starting a conversation immediately in English can sometimes feel abrupt to local hosts.',
      'Learning just five polite words before boarding your plane — "hello," "please," "thank you," "excuse me," and "delicious" — shows sincere curiosity and respect. Nobody expects perfect accent or grammar from a visitor.',
      'Those five simple words often unlock warmer service, helpful menu tips, and genuine laughter across every border.',
    ],
    [
      ['abrupt', '/əˈbrʌpt/', 'adj', 'Sudden and slightly impolite or hurried.', 'Jumping straight into demands without greeting feels abrupt.'],
      ['sincere', '/sɪnˈsɪr/', 'adj', 'Honest, genuine, and meant from the heart.', 'A sincere thank-you in the local tongue always brightens faces.'],
      ['fluent', '/ˈfluː.ənt/', 'adj', 'Able to speak a language smoothly and easily.', 'Many young museum guides speak fluent English and Spanish.'],
      ['unlock', '/ʌnˈlɒk/', 'verb', 'To open up access to something rewarding.', 'Small polite gestures often unlock warm local recommendations.'],
    ],
    [
      ['How many polite local phrases does paragraph 2 advise learning before flying?', ['Fifty', 'Five', 'Two hundred', 'None'], 1, 'Paragraph 2 lists five polite words.'],
      ['Which food-related word is included in the five recommended phrases?', ['Expensive', 'Delicious', 'Cold', 'Spicy'], 1, 'Paragraph 2 includes "delicious."'],
      ['What do local hosts expect from visitors trying their language?', ['Perfect grammar and accent', 'Sincere effort and respect, not perfection', 'Long speeches', 'Written essays'], 1, 'Paragraph 2 reassures travelers nobody expects perfect accent or grammar.'],
      ['What pleasant outcome often follows using those local phrases?', ['Higher restaurant prices', 'Warmer service, menu tips, and genuine laughter', 'Longer queues', 'Lost luggage'], 1, 'Paragraph 3 lists warmer service, menu tips, and genuine laughter.'],
    ],
  ],
  [
    'read-sol-b14', 'How Rainy Afternoons Become Great Tidy-Up Sessions', 'A1', 'Home Life', 2,
    [
      'When grey clouds roll in on a Saturday afternoon and cancel outdoor plans, it is tempting to scroll endlessly on the sofa until dark. Yet rainy weather is secretly the best excuse for one small home reset.',
      'Put on a favorite upbeat album, set a kitchen timer for twenty-five minutes, and pick just one messy corner — a shoe rack, a junk drawer, or a crowded coat hook.',
      'Stopping the moment the bell rings keeps chores light and cheerful, leaving you with a tidy room and a hot mug of tea to enjoy the storm.',
    ],
    [
      ['tempting', '/ˈtemp.tɪŋ/', 'adj', 'Very attractive or easy to give in to.', 'Staying under a warm blanket all day is tempting during rain.'],
      ['upbeat', '/ˈʌp.biːt/', 'adj', 'Cheerful, energetic, and lively.', 'An upbeat playlist makes folding laundry pass quickly.'],
      ['chore', '/tʃɔːr/', 'noun', 'A routine household job such as tidying or washing dishes.', 'Doing one small chore at a time feels far easier.'],
      ['messy', '/ˈmes.i/', 'adj', 'Untidy and cluttered.', 'Ten minutes cleared the messy hallway shoe rack completely.'],
    ],
    [
      ['How long should you set the kitchen timer according to paragraph 2?', ['Five hours', 'Twenty-five minutes', 'Two minutes', 'Ninety minutes'], 1, 'Paragraph 2 suggests setting a timer for twenty-five minutes.'],
      ['How much of the house should you try to clean in one session?', ['Every single room', 'Just one messy corner', 'Only the roof', 'The entire yard'], 1, 'Paragraph 2 advises picking just one messy corner.'],
      ['What should you do the moment the timer bell rings?', ['Keep scrubbing for two more hours', 'Stop cleanly so chores stay light and cheerful', 'Start painting walls', 'Turn off all lights'], 1, 'Paragraph 3 notes stopping when the bell rings keeps chores cheerful.'],
      ['What small reward ends the rainy afternoon session?', ['A hot mug of tea and a tidy room', 'A long traffic jam', 'More paperwork', 'Cold rain outside'], 0, 'Paragraph 3 ends with a tidy room and a hot mug of tea.'],
    ],
  ],
  [
    'read-sol-b15', 'Why Drinking Water Before Tea Matters in Winter', 'A2', 'Health & Wellness', 2,
    [
      'During hot July afternoons, thirst reminds everyone to refill their water bottle constantly. In crisp January weather, however, indoor heaters quietly dry the air while our natural thirst signal drops sharply.',
      'Many people feel sluggish at three in the afternoon and reach straight for another strong espresso or sweet biscuit, not realizing mild winter dehydration is the real cause.',
      'Keeping a simple habit — drinking one full glass of room-temperature water before every mug of coffee or tea — keeps skin comfortable and afternoons bright.',
    ],
    [
      ['sluggish', '/ˈslʌɡ.ɪʃ/', 'adj', 'Slow, tired, and lacking normal energy.', 'Dry office air can leave you feeling sluggish by mid-afternoon.'],
      ['dehydration', '/ˌdiː.haɪˈdreɪ.ʃən/', 'noun', 'A state of not having enough water in the body.', 'Mild dehydration often feels surprisingly similar to tiredness.'],
      ['signal', '/ˈsɪɡ.nəl/', 'noun', 'A physical sign or message sent by the body.', 'Cold weather weakens the body’s natural thirst signal.'],
      ['refill', '/ˌriːˈfɪl/', 'verb', 'To fill an empty bottle or glass again.', 'Refill your glass each time you walk past the kitchen sink.'],
    ],
    [
      ['Why do people often forget to drink enough water in winter?', ['Water freezes indoors', 'Natural thirst signals drop while heaters dry the air', 'Bottles are heavier', 'Tea is banned'], 1, 'Paragraph 1 notes indoor heaters dry air while thirst drops.'],
      ['What do tired afternoon workers often reach for instead of water?', ['Fresh carrots', 'Another espresso or sweet biscuit', 'Cold soup', 'Extra sweaters'], 1, 'Paragraph 2 mentions espresso or a sweet biscuit.'],
      ['What simple rule does paragraph 3 suggest?', ['Never drink tea again', 'Drink one full glass of water before every coffee or tea', 'Drink only ice water at midnight', 'Skip lunch'], 1, 'Paragraph 3 advises one glass of room-temperature water before every hot drink.'],
      ['What temperature of water is suggested in paragraph 3?', ['Boiling hot', 'Room-temperature', 'Frozen solid', 'Sparkling salty'], 1, 'Paragraph 3 specifies room-temperature water.'],
    ],
  ],
  [
    'read-sol-b16', 'The Clever Design of Folding Pocket Umbrellas', 'A2', 'Everyday Design', 2,
    [
      'Heavy wooden walking-stick umbrellas look elegant in old black-and-white films, yet nobody enjoys carrying a meter-long pole onto a crowded subway train on a partly sunny morning.',
      'Modern folding umbrellas use flexible fiberglass ribs that bend smoothly in sudden gusts instead of snapping permanently. Tucked inside a waterproof sleeve, they weigh less than an apple.',
      'Leaving one small umbrella permanently inside your work tote guarantees that unexpected spring showers turn into pleasant walks rather than soaked dashes.',
    ],
    [
      ['gust', '/ɡʌst/', 'noun', 'A sudden strong rush of wind.', 'A sudden gust along the avenue turned two old umbrellas inside out.'],
      ['flexible', '/ˈflek.sə.bəl/', 'adj', 'Able to bend easily without breaking.', 'Flexible fiberglass ribs survive windy corner crossings well.'],
      ['soaked', '/soʊkt/', 'adj', 'Completely wet through.', 'Without a coat, we arrived home completely soaked.'],
      ['sleeve', '/sliːv/', 'noun', 'A fitted cloth cover protecting an object.', 'Slide the damp umbrella back into its waterproof sleeve before boarding.'],
    ],
    [
      ['Why are long wooden umbrellas inconvenient for daily commuters?', ['They leak immediately', 'Carrying a meter-long pole on crowded trains is awkward', 'They weigh ten kilos', 'Subways forbid wood'], 1, 'Paragraph 1 points out the awkwardness of a meter-long pole on crowded subways.'],
      ['What material helps modern folding ribs survive sudden wind gusts?', ['Brittle glass', 'Flexible fiberglass', 'Soft wax', 'Heavy iron'], 1, 'Paragraph 2 credits flexible fiberglass ribs.'],
      ['About how much does a modern pocket umbrella weigh?', ['Less than an apple', 'As much as a brick', 'Five kilograms', 'As much as a bicycle'], 0, 'Paragraph 2 compares its weight to less than an apple.'],
      ['Where does paragraph 3 suggest keeping a small umbrella?', ['In the refrigerator', 'Permanently inside your work tote', 'Under the bed', 'At the dry cleaner'], 1, 'Paragraph 3 advises leaving one permanently inside your work tote.'],
    ],
  ],
  [
    'read-sol-b17', 'Why Cooking One New Dish a Month Builds Confidence', 'A2', 'Life Skills', 2,
    [
      'Most busy households rotate the same seven or eight reliable dinners every week because weeknights leave little energy for complicated cooking experiments.',
      'Choosing just one relaxed Sunday each month to try a single new recipe — perhaps Thai coconut curry, Greek lemon potatoes, or homemade flatbread — keeps kitchen skills growing without stress.',
      'Even if a dish needs an extra pinch of salt the first time, by December you quietly gain twelve delicious meals you can share proudly with friends.',
    ],
    [
      ['rotate', '/ˈroʊ.teɪt/', 'verb', 'To repeat a set of choices in regular turns.', 'Most families rotate about eight familiar weeknight dinners.'],
      ['pinch', '/pɪntʃ/', 'noun', 'The tiny amount of salt or spice held between thumb and finger.', 'Add a pinch of dried oregano before roasting the potatoes.'],
      ['flatbread', '/ˈflæt.bred/', 'noun', 'Simple thin bread baked in a skillet or hot oven.', 'Warm skillet flatbread pairs wonderfully with hummus and herbs.'],
      ['proudly', '/ˈpraʊd.li/', 'adv', 'With warm satisfaction in what you have made.', 'He proudly served his first homemade lemon tart to guests.'],
    ],
    [
      ['About how many familiar dinners do most busy households repeat?', ['Two', 'Seven or eight', 'Forty', 'One hundred'], 1, 'Paragraph 1 notes most households rotate seven or eight dinners.'],
      ['How often does the author recommend trying a new recipe?', ['Every single night', 'One relaxed Sunday each month', 'Once every five years', 'Only on holidays'], 1, 'Paragraph 2 advises one relaxed Sunday each month.'],
      ['Which three dishes are mentioned as inspiring examples?', ['Ice cream, cake, and pie', 'Thai coconut curry, Greek lemon potatoes, and flatbread', 'Burgers, fries, and shakes', 'Oatmeal and toast'], 1, 'Paragraph 2 lists those exact three dishes.'],
      ['How many new meals can you master over a full year with this pace?', ['Three', 'Twelve', 'Fifty', 'One'], 1, 'Paragraph 3 notes gaining twelve meals by December.'],
    ],
  ],
  [
    'read-sol-b18', 'How Window Boxes Bring Birds and Color to City Streets', 'A2', 'Nature in Cities', 2,
    [
      'Tall concrete avenues can feel gray and silent in mid-summer, yet a row of painted flower boxes along second-floor railings transforms an entire block overnight.',
      'Bright geraniums, trailing ivy, and sweet purple lavender give tired city bees safe stops for nectar high above passing traffic. Small songbirds also perch on sunny ledges to rest.',
      'Watering those cheerful blooms for two minutes each evening gives apartment residents a miniature garden and brightens the walk for every stranger below.',
    ],
    [
      ['railing', '/ˈreɪ.lɪŋ/', 'noun', 'A metal or wooden barrier along a balcony or staircase.', 'Red flower boxes hung neatly along the iron balcony railing.'],
      ['nectar', '/ˈnek.tər/', 'noun', 'Sweet liquid inside flowers collected by bees and butterflies.', 'Lavender blossoms offer rich summer nectar for honeybees.'],
      ['perch', '/pɜːrtʃ/', 'verb', 'To land and rest briefly on a narrow edge or branch.', 'A tiny sparrow perched on the sunny windowsill to chirp.'],
      ['miniature', '/ˈmɪn.ə.tʃər/', 'adj', 'Very small compared with normal full size.', 'Three window boxes created a miniature summer garden.'],
    ],
    [
      ['Which three plants are recommended for city window boxes?', ['Cactus, bamboo, and oak', 'Geraniums, trailing ivy, and purple lavender', 'Corn, wheat, and pumpkins', 'Seaweed and moss'], 1, 'Paragraph 2 names geraniums, trailing ivy, and lavender.'],
      ['What do flowers on upper balconies offer city bees?', ['Loud shelter', 'Safe stops for nectar above street traffic', 'Cold shade only', 'Dry soil'], 1, 'Paragraph 2 notes safe stops for nectar high above traffic.'],
      ['How much daily watering time is mentioned in paragraph 3?', ['Two minutes each evening', 'An entire hour every morning', 'Three hours on Sundays', 'No water ever'], 0, 'Paragraph 3 mentions two minutes each evening.'],
      ['Who else benefits besides the apartment resident?', ['Only mail carriers', 'Every stranger walking below', 'Subway drivers', 'Pilots'], 1, 'Paragraph 3 highlights brightening the walk for every stranger below.'],
    ],
  ],
  [
    'read-sol-b19', 'Why Asking a Clarifying Question Saves Everyone Time', 'A2', 'Workplace Habits', 2,
    [
      'In fast-moving offices, new team members often nod politely during meetings even when one deadline or file name sounds fuzzy, worrying that asking might look inexperienced.',
      'In reality, experienced managers appreciate a calm ten-second check right away: "Just to make sure I have it right, should the draft go to Maya by Thursday noon?"',
      'That one clear sentence prevents two days of wasted effort and quickly builds a reputation for thoughtful, reliable work.',
    ],
    [
      ['fuzzy', '/ˈfʌz.i/', 'adj', 'Unclear or not sharply defined.', 'The handover instructions felt fuzzy until we checked the dates.'],
      ['inexperienced', '/ˌɪn.ɪkˈspɪr.i.ənst/', 'adj', 'Having little past practice in a role.', 'Asking smart questions shows care rather than making you look inexperienced.'],
      ['reputation', '/ˌrep.jəˈteɪ.ʃən/', 'noun', 'The general opinion others hold about your reliability or character.', 'Checking details early builds a reputation for dependable work.'],
      ['clarifying', '/ˈklær.ə.faɪ.ɪŋ/', 'adj', 'Making something clearer and removing confusion.', 'One brief clarifying question saved the design team hours.'],
    ],
    [
      ['Why do new employees sometimes avoid asking questions in meetings?', ['Meetings have no chairs', 'They worry asking might look inexperienced', 'Managers forbid speaking', 'They never take notes'], 1, 'Paragraph 1 notes they worry asking might seem inexperienced.'],
      ['How do experienced managers actually view a brief clarifying check?', ['They resent it', 'They appreciate it right away', 'They ignore it', 'They cancel the project'], 1, 'Paragraph 2 states experienced managers appreciate a calm ten-second check.'],
      ['What costly mistake does one clear question prevent?', ['Slow elevators', 'Two days of wasted effort', 'Missing coffee mugs', 'Lost badges'], 1, 'Paragraph 3 notes it prevents two days of wasted effort.'],
      ['What professional reputation does clarifying early build?', ['Thoughtful and reliable work', 'Working the longest nights', 'Speaking the loudest', 'Writing the longest emails'], 0, 'Paragraph 3 highlights a reputation for thoughtful, reliable work.'],
    ],
  ],
  [
    'read-sol-b20', 'How Quiet Book Cafés Offer a Screen-Free Evening', 'A2', 'Urban Leisure', 2,
    [
      'After eight hours staring at glowing spreadsheets and chat windows, many young professionals want somewhere social to unwind without noisy bar music or bright television screens.',
      'Cozy evening book cafés answer that wish gracefully. Soft warm lamps glow over wooden tables stocked with herbal tea, toasted walnut cake, and shelves of novels and travel magazines.',
      'Even reading silently beside strangers feels warmly companionable, and guests head home genuinely rested instead of overstimulated.',
    ],
    [
      ['unwind', '/ʌnˈwaɪnd/', 'verb', 'To relax gently after a busy or stressful day.', 'Herbal tea and thirty pages of a novel help me unwind.'],
      ['companionable', '/kəmˈpæn.jə.nə.bəl/', 'adj', 'Friendly and pleasantly comfortable to share space with.', 'The quiet café had a warm, companionable hush.'],
      ['overstimulated', '/ˌoʊ.vərˈstɪm.jə.leɪ.tɪd/', 'adj', 'Tired or restless from too much noise, light, or digital input.', 'Bright TV screens left us feeling overstimulated after work.'],
      ['glow', '/ɡloʊ/', 'verb', 'To give off soft, steady, comforting light.', 'Brass desk lamps glowed gently over every oak reading table.'],
    ],
    [
      ['What do many professionals want to avoid after a full day at screens?', ['Warm tea', 'Noisy bar music and bright TV screens', 'Soft lamps', 'Travel magazines'], 1, 'Paragraph 1 mentions avoiding noisy music and bright television screens.'],
      ['What refreshments are described at these book cafés?', ['Energy drinks and fries', 'Herbal tea and toasted walnut cake', 'Ice cream cones', 'Cold soda'], 1, 'Paragraph 2 lists herbal tea and toasted walnut cake.'],
      ['How does reading silently near strangers feel according to paragraph 3?', ['Lonely and awkward', 'Warmly companionable', 'Stressful', 'Competitive'], 1, 'Paragraph 3 describes it as warmly companionable.'],
      ['How do guests feel when heading home afterward?', ['Genuinely rested', 'Exhausted and loud', 'Hungry', 'Rushed'], 0, 'Paragraph 3 notes guests leave genuinely rested.'],
    ],
  ],
  [
    'read-sol-b21', 'Why Keeping Shoes by the Door Protects Your Home', 'A1', 'Home Habits', 2,
    [
      'Across Japan, Scandinavia, and Turkey, guests naturally slip off outdoor shoes on a small entryway mat before stepping into the living room.',
      'Outdoor soles carry rain mud, street dust, and tiny gravel stones that scratch wooden floors and darken pale rugs surprisingly quickly. Setting out a tidy low bench and two pairs of soft cotton slippers makes the habit effortless for visitors.',
      'Homes with shoe-free hallways stay cleaner twice as long and immediately feel calmer the second your toes touch warm flooring.',
    ],
    [
      ['entryway', '/ˈen.tri.weɪ/', 'noun', 'The small hall or space just inside a front door.', 'A woven mat and low bench kept the entryway neat.'],
      ['sole', '/soʊl/', 'noun', 'The flat bottom part of a shoe that touches the ground.', 'Wipe muddy shoe soles carefully before stepping indoors.'],
      ['gravel', '/ˈɡræv.əl/', 'noun', 'Tiny rough stones found on paths and streets.', 'Little bits of street gravel can scratch polished oak boards.'],
      ['slip off', '/slɪp ɒf/', 'phrase', 'To take off shoes or a jacket quickly and easily.', 'Please slip off your wet boots on the front mat.'],
    ],
    [
      ['Which regions are mentioned where removing shoes indoors is a normal custom?', ['Japan, Scandinavia, and Turkey', 'Only mountain cabins', 'Desert camps only', 'Train stations'], 0, 'Paragraph 1 cites Japan, Scandinavia, and Turkey.'],
      ['What outdoor debris do shoe soles bring onto wooden floors?', ['Fresh herbs', 'Rain mud, street dust, and tiny gravel stones', 'Paper clips', 'Warm soap'], 1, 'Paragraph 2 lists rain mud, street dust, and tiny gravel stones.'],
      ['What two items make taking shoes off easy for visiting guests?', ['A tall ladder and towels', 'A low bench and soft cotton slippers', 'Heavy boxes', 'Plastic bags'], 1, 'Paragraph 2 recommends a low bench and soft slippers.'],
      ['How much longer do shoe-free hallways tend to stay clean?', ['Twice as long', 'Five minutes longer', 'The same length', 'Half as long'], 0, 'Paragraph 3 states they stay cleaner twice as long.'],
    ],
  ],
  [
    'read-sol-b22', 'How Sunset Birdwatching Works in Any City Park', 'A2', 'Nature & Hobbies', 2,
    [
      'You do not need expensive binoculars or a mountain cabin to enjoy watching wild birds. Even a busy downtown pond attracts ducks, herons, swifts, and singing blackbirds during the calm hour before sunset.',
      'Find a quiet wooden bench near tall trees, silence your phone, and stay still for five minutes. Birds quickly ignore motionless visitors and return to hunting insects or skimming the water.',
      'Learning to recognize just five local bird songs turns ordinary evening park walks into a free daily concert.',
    ],
    [
      ['binoculars', '/bɪˈnɒk.jə.lərz/', 'noun', 'A handheld pair of lenses used to view distant objects closely.', 'Compact binoculars are handy, though you can start with bare eyes.'],
      ['motionless', '/ˈmoʊ.ʃən.ləs/', 'adj', 'Completely still without moving.', 'Wild birds quickly relax around quiet, motionless bench sitters.'],
      ['skim', '/skɪm/', 'verb', 'To glide lightly just above a surface.', 'Swallows skimmed across the golden pond catching evening insects.'],
      ['recognize', '/ˈrek.əɡ.naɪz/', 'verb', 'To know and identify something heard or seen before.', 'Within two weeks, she could recognize six neighborhood bird calls.'],
    ],
    [
      ['What time of day is highlighted as calm for city park birdwatching?', ['Noon rush hour', 'The calm hour before sunset', 'Midnight', 'During loud parades'], 1, 'Paragraph 1 highlights the calm hour before sunset.'],
      ['Why should you stay still for five minutes on a park bench?', ['To fall asleep', 'So birds ignore you and return to natural activity', 'To count passing cars', 'To save battery'], 1, 'Paragraph 2 notes birds quickly ignore motionless visitors.'],
      ['Is expensive equipment required to start birdwatching?', ['Yes, a huge telescope', 'No — even bare eyes at a city pond work well', 'Yes, a private boat', 'Yes, special boots'], 1, 'Paragraph 1 states you do not need expensive binoculars or a mountain cabin.'],
      ['What does learning five local bird songs turn evening walks into?', ['A quiet test', 'A free daily concert', 'A crowded race', 'A heavy chore'], 1, 'Paragraph 3 calls it a free daily concert.'],
    ],
  ],
  [
    'read-sol-b23', 'Why Writing One Sentence in a Notebook Beats Endless Photos', 'A2', 'Memory & Travel', 2,
    [
      'Camera rolls easily collect three thousand weekend photos that rarely get opened again. While pictures capture how a harbor looked, they often miss the funniest line a friend said or how warm the bakery bread smelled.',
      'Carrying a pocket notebook and jotting down just two short lines before bed keeps memories vivid for years: "Ate grilled figs by the pier; ferry horn echoed across pink water."',
      'Reading those brief notes on a cold winter evening brings back the whole trip far more warmly than scrolling past fifty nearly identical sunset snapshots.',
    ],
    [
      ['jot down', '/dʒɒt daʊn/', 'phrase', 'To write a brief note quickly before you forget it.', 'Jot down the café name so we can recommend it later.'],
      ['vivid', '/ˈvɪv.ɪd/', 'adj', 'Clear, lively, and strong in the mind.', 'Two honest lines keep travel memories surprisingly vivid.'],
      ['echo', '/ˈek.oʊ/', 'verb', 'To bounce back as a repeated sound across open space.', 'The evening ferry horn echoed softly across the bay.'],
      ['snapshot', '/ˈsnæp.ʃɒt/', 'noun', 'A quick casual photograph.', 'One written sentence often beats fifty identical phone snapshots.'],
    ],
    [
      ['What important parts of a trip do phone photos often miss?', ['Building heights', 'Funny remarks and sensory details like warm smells', 'Exact clock times', 'Shoe colors'], 1, 'Paragraph 1 mentions a friend’s funny line and warm smells.'],
      ['When does paragraph 2 suggest jotting down two short lines?', ['Before bed', 'Only next summer', 'During boarding security', 'Never'], 0, 'Paragraph 2 suggests writing two short lines before bed.'],
      ['What food appears in the sample journal note?', ['Cold soup', 'Grilled figs by the pier', 'Plain crackers', 'Fried fish'], 1, 'Paragraph 2 quotes "Ate grilled figs by the pier."'],
      ['Why is a small pocket notebook rewarding months later?', ['It sells for money', 'Reading brief notes brings trips back warmly on winter evenings', 'It stores passwords', 'It charges phones'], 1, 'Paragraph 3 notes winter rereading brings the whole trip back warmly.'],
    ],
  ],
  [
    'read-sol-b24', 'How Sharing a Weekend Walk Deepens Old Friendships', 'A2', 'Relationships', 2,
    [
      'Catching up with an old friend across a noisy restaurant table can feel oddly formal, with waiters interrupting every ten minutes and loud clattering plates drowning out quiet stories.',
      'Inviting that friend for a relaxed forty-minute loop through a riverside park or botanical garden changes the rhythm completely. Walking side by side removes awkward pauses and makes honest talk flow naturally.',
      'Ending the loop with two paper cups of hot cider or coffee costs half as much as dinner and leaves both friends feeling refreshed and close.',
    ],
    [
      ['clattering', '/ˈklæt.ər.ɪŋ/', 'adj', 'Making sharp, noisy knocking sounds together.', 'Loud clattering dishes made quiet conversation difficult.'],
      ['drown out', '/draʊn aʊt/', 'phrase', 'To cover a quieter sound with a much louder noise.', 'Traffic sirens nearly drowned out the street musician’s guitar.'],
      ['loop', '/luːp/', 'noun', 'A walking path that circles smoothly back to its start.', 'We walked a peaceful forty-minute loop around the lake.'],
      ['catch up', '/kætʃ ʌp/', 'phrase', 'To talk with a friend and share news since you last met.', 'Let’s meet Saturday morning to walk and catch up properly.'],
    ],
    [
      ['Why can restaurant catch-ups sometimes feel awkward or tiring?', ['Food arrives too fast', 'Noisy plates and frequent interruptions break quiet stories', 'Chairs are too soft', 'Parks close early'], 1, 'Paragraph 1 notes interruptions and loud clattering plates.'],
      ['How long a park loop does paragraph 2 suggest?', ['Five minutes', 'Forty minutes', 'Four hours', 'Ten seconds'], 1, 'Paragraph 2 suggests a relaxed forty-minute loop.'],
      ['What makes side-by-side walking especially good for honest talk?', ['It removes awkward pauses and lets talk flow naturally', 'It prevents listening', 'It requires loud shouting', 'It ends quickly'], 0, 'Paragraph 2 explains walking side by side removes awkward pauses.'],
      ['How does the cost of a walk and hot drinks compare with dinner?', ['Twice as expensive', 'Half as much as dinner', 'Exactly the same', 'Free flights included'], 1, 'Paragraph 3 notes it costs half as much as dinner.'],
    ],
  ],
];

export const SOLSTICE_BEGINNER_READINGS_A: ReadingPassage[] = ROWS.map(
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
