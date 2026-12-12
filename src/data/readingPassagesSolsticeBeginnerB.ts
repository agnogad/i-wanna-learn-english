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
    'read-sol-b25', 'Why Keeping a Small Bike Pump Saves Weekend Rides', 'A1', 'Cycling & Care', 2,
    [
      'Many city cyclists wonder why their bicycle suddenly feels heavy after sitting in a hallway for three weeks. Usually nothing is broken — the tires have simply lost air slowly through their rubber tubes.',
      'Checking tire firmness with your thumb every Sunday morning takes ten seconds. Five quick strokes with a simple floor pump restore crisp speed and help protect inner tubes from sharp curb bumps.',
      'Properly inflated tires make every uphill stretch easier and cut unexpected roadside flat tires nearly in half.',
    ],
    [
      ['firmness', '/ˈfɜːrm.nəs/', 'noun', 'How solid and tight something feels when pressed.', 'Check tire firmness before riding to the station.'],
      ['stroke', '/stroʊk/', 'noun', 'One full push-and-pull motion of a hand or floor pump.', 'Six quick strokes brought the front tire back to full pressure.'],
      ['curb', '/kɜːrb/', 'noun', 'The raised stone edge between a street and a sidewalk.', 'Slow down smoothly before riding over a low street curb.'],
      ['inflated', '/ɪnˈfleɪ.tɪd/', 'adj', 'Filled firmly with air.', 'Well-inflated tires roll much faster on smooth cycle paths.'],
    ],
    [
      ['Why does a bicycle often feel heavy after sitting unused for weeks?', ['The metal rusts overnight', 'Tires slowly lose air through their rubber tubes', 'The chain stretches', 'Brakes lock permanently'], 1, 'Paragraph 1 notes tires naturally lose air over time.'],
      ['How can you quickly check tire pressure on Sunday morning?', ['With a bathroom scale', 'By pressing the tire with your thumb', 'By pouring cold water', 'By removing the wheel'], 1, 'Paragraph 2 suggests checking tire firmness with your thumb.'],
      ['What do firm tires protect inner tubes from?', ['Sunlight', 'Sharp curb bumps', 'Heavy rain', 'Loud traffic'], 1, 'Paragraph 2 explains inflated tires protect tubes from curb bumps.'],
      ['How do properly inflated tires affect uphill riding?', ['They make it harder', 'They make every uphill stretch easier', 'They slow the pedals', 'They have no effect'], 1, 'Paragraph 3 states they make uphill stretches easier.'],
    ],
  ],
  [
    'read-sol-b26', 'How Wooden Cutting Boards Stay Clean for Years', 'A1', 'Kitchen Care', 2,
    [
      'A good maple or walnut chopping board quickly becomes a home cook’s closest helper, yet putting wood into a hot dishwasher warps and splits the grain within weeks.',
      'Instead, rinse the board with warm soapy water right after slicing onions or herbs, wipe it dry with a clean cotton towel, and stand it upright so both sides breathe evenly.',
      'Once a month, rub a teaspoon of food-safe mineral oil over the surface. That tiny ritual keeps wood smooth, water-resistant, and handsome for twenty years.',
    ],
    [
      ['warp', '/wɔːrp/', 'verb', 'To bend or twist out of its flat shape due to heat or water.', 'Hot steam from a dishwasher can warp solid wood boards.'],
      ['upright', '/ˈʌp.raɪt/', 'adv', 'Standing straight up vertically rather than lying flat.', 'Stand damp wooden boards upright so air dries both sides.'],
      ['ritual', '/ˈrɪtʃ.u.əl/', 'noun', 'A pleasant small habit repeated regularly.', 'Oiling wooden spoons once a month is a calm kitchen ritual.'],
      ['grain', '/ɡreɪn/', 'noun', 'The natural lines and texture running through a piece of wood.', 'Always wipe mineral oil smoothly along the wood grain.'],
    ],
    [
      ['What happens if you wash a wooden cutting board in a hot dishwasher?', ['It shines brighter', 'The heat warps and splits the wood grain', 'It gets softer', 'It smells like lemon'], 1, 'Paragraph 1 warns that hot dishwashers warp and split wooden boards.'],
      ['How should you position a freshly washed wooden board to dry?', ['Flat on a wet counter', 'Standing upright so both sides breathe', 'Inside a closed oven', 'Under heavy pots'], 1, 'Paragraph 2 advises standing it upright.'],
      ['How often does paragraph 3 recommend applying mineral oil?', ['Every hour', 'Once a month', 'Once every five years', 'Only in winter'], 1, 'Paragraph 3 suggests rubbing mineral oil once a month.'],
      ['Roughly how long can a well-cared-for wooden board last?', ['Two months', 'Twenty years', 'One week', 'Three days'], 1, 'Paragraph 3 notes it stays handsome for twenty years.'],
    ],
  ],
  [
    'read-sol-b27', 'Why Listening to Short Stories Helps New Language Learners', 'A2', 'Learning Tips', 2,
    [
      'Studying isolated vocabulary cards teaches single meanings well, yet real spoken English flows in complete rhythms, warm pauses, and connected phrases.',
      'Listening to one ten-minute graded audio story while folding laundry or riding the tram trains your ear without feeling like heavy homework. Even if you miss three unfamiliar words, context carries you right through the plot.',
      'Replaying the same chapter twice in one week lets natural sentence patterns sink in smoothly until you catch yourself using them aloud.',
    ],
    [
      ['isolated', '/ˈaɪ.sə.leɪ.tɪd/', 'adj', 'Standing alone, separated from surrounding sentences or context.', 'Single isolated words are easier to forget than vivid stories.'],
      ['context', '/ˈkɒn.tekst/', 'noun', 'The surrounding story or situation that clarifies an unfamiliar word.', 'Story context often reveals a new word’s meaning naturally.'],
      ['sink in', '/sɪŋk ɪn/', 'phrase', 'To become fully understood and remembered over time.', 'Replaying an audio chapter helps natural phrasing sink in.'],
      ['plot', '/plɒt/', 'noun', 'The main sequence of events in a story.', 'An engaging mystery plot keeps learners listening closely.'],
    ],
    [
      ['What do isolated vocabulary cards leave out compared with stories?', ['Correct spelling', 'Natural spoken rhythm and connected phrases', 'Capital letters', 'Page numbers'], 1, 'Paragraph 1 notes real speech flows in rhythms, pauses, and connected phrases.'],
      ['When does paragraph 2 suggest listening to a ten-minute audio story?', ['While folding laundry or riding the tram', 'During live job interviews', 'Only before exams', 'While swimming'], 0, 'Paragraph 2 recommends listening while folding laundry or riding the tram.'],
      ['What helps learners follow a story even if they miss a few words?', ['Stopping immediately', 'Surrounding context and plot', 'Translating every comma', 'Turning off audio'], 1, 'Paragraph 2 notes context carries listeners right through the plot.'],
      ['How many times per week does paragraph 3 suggest replaying the same chapter?', ['Ten times daily', 'Twice in one week', 'Never replay it', 'Once a year'], 1, 'Paragraph 3 advises replaying the same chapter twice in one week.'],
    ],
  ],
  [
    'read-sol-b28', 'The Everyday Joy of Neighborhood Tool Libraries', 'A2', 'Shared Economy', 2,
    [
      'Most apartment households own a power drill that gets used for roughly twelve minutes a year, then sits silently in a hall closet collecting dust beside a rusty hand saw.',
      'Neighborhood tool libraries offer a smarter alternative. For a modest annual membership, neighbors can borrow ladders, tile cutters, electric sanders, camping tents, and pressure washers for up to a week.',
      'Volunteers also give friendly five-minute safety demos at pickup, saving money, closet space, and factory waste across the whole street.',
    ],
    [
      ['modest', '/ˈmɒd.ɪst/', 'adj', 'Small, reasonable, and affordable.', 'A modest yearly fee covers borrowing hundreds of shared tools.'],
      ['sander', '/ˈsæn.dər/', 'noun', 'A handheld machine that smooths rough wooden surfaces.', 'He borrowed an electric sander to refinish an old dining chair.'],
      ['demo', '/ˈdem.oʊ/', 'noun', 'A short practical demonstration showing how something works.', 'The volunteer gave a clear five-minute safety demo before checkout.'],
      ['rusty', '/ˈrʌs.ti/', 'adj', 'Covered with orange-brown decay from dampness on iron or steel.', 'Clean and dry garden shears so they never turn rusty.'],
    ],
    [
      ['Roughly how long is an average home drill used each year according to paragraph 1?', ['Twelve hours', 'Twelve minutes', 'Every afternoon', 'Fifty days'], 1, 'Paragraph 1 estimates roughly twelve minutes a year.'],
      ['How long can members usually borrow items from a tool library?', ['One hour', 'Up to a week', 'Two full years', 'Ten minutes'], 1, 'Paragraph 2 mentions borrowing for up to a week.'],
      ['What helpful extra service do volunteers offer at pickup?', ['Free home painting', 'Friendly five-minute safety demos', 'Lunch delivery', 'Car washes'], 1, 'Paragraph 3 highlights friendly five-minute safety demos.'],
      ['What three savings are listed at the end of the passage?', ['Time, speed, and paper', 'Money, closet space, and factory waste', 'Rent, electricity, and gas', 'Paint, glue, and tape'], 1, 'Paragraph 3 lists money, closet space, and factory waste.'],
    ],
  ],
  [
    'read-sol-b29', 'Why Evening Streetlights Feel Warmer in Old Town Squares', 'A2', 'Urban Atmosphere', 2,
    [
      'Step from a wide modern highway under harsh white floodlights into a historic cobblestone square lit by soft amber lanterns, and your shoulders drop almost immediately.',
      'City lighting designers explain that warm golden bulbs imitate late sunset light, keeping neighborhood squares welcoming for families strolling after dinner without glaring into upstairs bedroom windows.',
      'Well-aimed gentle street lighting protects night skies, saves electricity, and turns historic plazas into favorite evening gathering rooms.',
    ],
    [
      ['harsh', '/hɑːrʃ/', 'adj', 'Too bright, strong, or uncomfortable to look at.', 'Harsh blue-white bulbs made the parking lot feel cold.'],
      ['amber', '/ˈæm.bər/', 'adj', 'Warm golden-orange in color.', 'Soft amber lanterns glowed warmly along the stone arches.'],
      ['glare', '/ɡler/', 'verb', 'To shine uncomfortably bright light directly into someone’s eyes.', 'Shielded streetlights brighten sidewalks without glaring into windows.'],
      ['plaza', '/ˈplɑː.zə/', 'noun', 'An open public town square surrounded by cafés and shops.', 'Musicians played gentle acoustic guitar across the evening plaza.'],
    ],
    [
      ['How do people typically feel stepping into an amber-lit square from harsh floodlights?', ['More stressed', 'Noticeably more relaxed as shoulders drop', 'Sleepy immediately', 'Confused'], 1, 'Paragraph 1 notes shoulders drop almost immediately.'],
      ['What natural light do warm golden street bulbs imitate?', ['Midday glare', 'Late sunset light', 'Lightning flashes', 'Winter noon'], 1, 'Paragraph 2 says they imitate late sunset light.'],
      ['What annoyance do well-aimed warm lights avoid for upstairs residents?', ['Noisy bells', 'Glaring into bedroom windows', 'Blocking stairs', 'Heating roofs'], 1, 'Paragraph 2 notes they avoid glaring into upstairs bedroom windows.'],
      ['Which environmental benefit is mentioned in paragraph 3?', ['Protects night skies and saves electricity', 'Melts winter snow', 'Waters trees', 'Filters traffic'], 0, 'Paragraph 3 mentions protecting night skies and saving electricity.'],
    ],
  ],
  [
    'read-sol-b30', 'How Folding a Paper Map Still Beats a Dying Phone Battery', 'A2', 'Travel Readiness', 2,
    [
      'Smartphone navigation makes finding a hidden café effortless — right until chilly mountain wind drains your last six percent of battery at dusk.',
      'Picking up a free pocket paper map at a train station tourist desk weighs less than a postcard and never loses signal inside thick stone alleys. Spreading the full sheet open on a café table also reveals how neighborhoods truly connect.',
      'Many seasoned travelers use phone routing for quick turns while keeping a folded paper map tucked safely inside a coat pocket as a calm backup.',
    ],
    [
      ['dusk', '/dʌsk/', 'noun', 'The dim twilight period just after sunset.', 'Street lanterns flickered on at dusk across the harbor.'],
      ['drain', '/dreɪn/', 'verb', 'To empty power or liquid steadily until little remains.', 'Cold weather and bright screens drain phone batteries rapidly.'],
      ['alley', '/ˈæl.i/', 'noun', 'A narrow walking passage between older buildings.', 'GPS signals often bounce weakly inside narrow stone alleys.'],
      ['backup', '/ˈbæk.ʌp/', 'noun', 'A reliable spare plan or tool ready if the primary one fails.', 'Keep a paper boarding pass as a simple backup when flying.'],
    ],
    [
      ['What sudden problem can interrupt smartphone maps while sightseeing?', ['Paper tearing', 'Cold wind draining the last few percent of battery', 'Too many benches', 'Bright postcards'], 1, 'Paragraph 1 cites chilly wind draining the final six percent of battery.'],
      ['Where can visitors pick up a free pocket map?', ['At a train station tourist desk', 'At a shoe repair shop', 'Inside a bakery oven', 'On a city bus roof'], 0, 'Paragraph 2 notes train station tourist desks offer free maps.'],
      ['What unique perspective does spreading a full paper map open offer?', ['Live bus counts', 'Seeing clearly how whole neighborhoods connect', 'Restaurant prices', 'Weather radar'], 1, 'Paragraph 2 highlights seeing how neighborhoods truly connect.'],
      ['How do experienced travelers combine both tools?', ['Phones for quick turns and paper maps as a pocket backup', 'Paper maps only while driving', 'Neither tool', 'Two tablets at once'], 0, 'Paragraph 3 describes using phone routing plus a folded paper backup.'],
    ],
  ],
  [
    'read-sol-b31', 'Why Growing Tomatoes in Buckets Works on Sunny Patios', 'A2', 'Urban Gardening', 2,
    [
      'Sweet cherry tomatoes straight off a warm vine taste miles ahead of winter supermarket fruit shipped in cold trucks, and you do not need a backyard lawn to grow them.',
      'A single deep twenty-liter pot filled with rich potting mix, a sturdy bamboo stake, and six hours of direct summer sun are all one cherry tomato plant needs to produce dozens of bright red clusters.',
      'Watering deeply each morning at the soil base keeps leaves healthy and rewards apartment dwellers with crisp salad toppings from July right through September.',
    ],
    [
      ['vine', '/vaɪn/', 'noun', 'A climbing or trailing green stem that carries tomatoes or grapes.', 'Sun-warmed tomatoes taste sweetest straight from the vine.'],
      ['stake', '/steɪk/', 'noun', 'A strong wooden or bamboo stick pushed into soil to support a tall plant.', 'Tie the tall tomato stem loosely to a sturdy bamboo stake.'],
      ['cluster', '/ˈklʌs.tər/', 'noun', 'A tight bunch of fruit or flowers growing together on one stem.', 'Bright red clusters of cherry tomatoes ripened every week.'],
      ['patio', '/ˈpæt.i.oʊ/', 'noun', 'A paved outdoor seating space beside a house or apartment.', 'We placed three large terracotta pots across our sunny patio.'],
    ],
    [
      ['How many hours of direct sun does a cherry tomato plant need daily?', ['One hour', 'Six hours', 'Twelve midnight hours', 'Zero sun'], 1, 'Paragraph 2 specifies six hours of direct summer sun.'],
      ['What supports the growing tomato stem upright?', ['Thin wire only', 'A sturdy bamboo stake', 'Paper tape', 'Glass jars'], 1, 'Paragraph 2 lists a sturdy bamboo stake.'],
      ['Where should you pour morning water to keep leaves healthy?', ['All over the top leaves', 'Deeply at the soil base', 'Onto the patio stones', 'Into a spray mist'], 1, 'Paragraph 3 recommends watering deeply at the soil base.'],
      ['During which months can patio gardeners expect fresh harvests?', ['January to March', 'July through September', 'November only', 'April only'], 1, 'Paragraph 3 gives July right through September.'],
    ],
  ],
  [
    'read-sol-b32', 'How Quiet Commuter Trains Become Reading Sanctuaries', 'A2', 'Daily Commute', 2,
    [
      'Driving forty minutes through stop-and-go highway lanes demands constant attention and leaves shoulders tight before the morning even starts. Riding a regional train offers a completely different rhythm.',
      'Many European and Japanese trains include clearly marked "quiet cars" where ringtones stay muted and passengers keep conversations whispered. Riders open paperback novels, sketch landscapes, or listen calmly to podcasts.',
      'Turning an unavoidable daily commute into forty peaceful pages of reading transforms travel time from wasted stress into a treasured personal hour.',
    ],
    [
      ['sanctuary', '/ˈsæŋk.tʃu.er.i/', 'noun', 'A peaceful safe place where you can rest away from noise.', 'The quiet train coach became her favorite morning sanctuary.'],
      ['muted', '/ˈmjuː.tɪd/', 'adj', 'Turned completely silent with no sound.', 'Keep phone notifications muted inside designated quiet cars.'],
      ['unavoidable', '/ˌʌn.əˈvɔɪ.də.bəl/', 'adj', 'Impossible to skip or avoid.', 'Reading turns an unavoidable commute into a rewarding habit.'],
      ['treasured', '/ˈtreʒ.ərd/', 'adj', 'Deeply valued and fondly protected.', 'Those thirty quiet morning minutes became a treasured daily ritual.'],
    ],
    [
      ['What rule applies inside "quiet cars" on regional trains?', ['No reading allowed', 'Ringtones stay muted and voices remain whispered', 'Passengers must stand', 'Windows stay shut'], 1, 'Paragraph 2 explains ringtones stay muted and talk stays whispered.'],
      ['Which quiet activities are riders described enjoying?', ['Making loud calls', 'Reading novels, sketching, or listening to podcasts', 'Cooking meals', 'Playing drums'], 1, 'Paragraph 2 mentions paperback novels, sketching, and podcasts.'],
      ['Why does highway driving feel more tiring than train commuting?', ['Roads are shorter', 'Stop-and-go lanes demand constant tense attention', 'Cars lack windows', 'Trains never stop'], 1, 'Paragraph 1 notes stop-and-go traffic demands constant attention.'],
      ['How does reading change the feeling of a forty-minute commute?', ['Makes it feel slower', 'Turns travel time into a treasured personal hour', 'Causes missed stops', 'Costs extra fares'], 1, 'Paragraph 3 says it transforms stress into a treasured personal hour.'],
    ],
  ],
  [
    'read-sol-b33', 'Why Swapping One Soda for Sparkling Water With Lemon Works', 'A1', 'Healthy Habits', 2,
    [
      'Giving up sweet afternoon sodas altogether often fails because people miss the crisp cold fizz just as much as the sugary taste.',
      'Pouring chilled sparkling water over ice with a generous squeeze of fresh lemon, lime, or two crushed mint leaves delivers the exact same refreshing sparkle with zero added sugar.',
      'Making that one simple afternoon swap saves dozens of spoonfuls of sugar every month and leaves your energy smooth rather than crashing at five o’clock.',
    ],
    [
      ['fizz', '/fɪz/', 'noun', 'The lively tiny bubbles inside sparkling drinks.', 'Cold mineral water gives the same crisp fizz without heavy syrup.'],
      ['generous', '/ˈdʒen.ər.əs/', 'adj', 'Ample, plentiful, and not stingy.', 'Add a generous squeeze of fresh lime over crushed ice.'],
      ['swap', '/swɒp/', 'noun', 'A simple trade of one choice for a healthier or better one.', 'Swapping sweet soda for lemon water is an easy lunch habit.'],
      ['crash', '/kræʃ/', 'verb', 'To drop suddenly in energy or alertness.', 'Sugary drinks often make afternoon energy crash an hour later.'],
    ],
    [
      ['Why do many people struggle when quitting sweet sodas suddenly?', ['Soda is hard to open', 'They miss the cold crisp fizz as much as the sugar', 'Water costs too much', 'Ice melts too fast'], 1, 'Paragraph 1 notes people miss the crisp cold fizz as much as sweetness.'],
      ['What fresh ingredients are recommended to flavor sparkling water?', ['Salt and pepper', 'Fresh lemon, lime, or crushed mint leaves', 'Thick cream', 'Brown sugar'], 1, 'Paragraph 2 suggests fresh lemon, lime, or two crushed mint leaves.'],
      ['How much added sugar is in lemon sparkling water?', ['Five teaspoons', 'Zero added sugar', 'Half a cup', 'Two grams'], 1, 'Paragraph 2 specifies zero added sugar.'],
      ['What afternoon problem does this drink swap help prevent?', ['Crashing in energy at five o’clock', 'Feeling too cold', 'Waking up late', 'Missing lunch'], 0, 'Paragraph 3 notes avoiding a five-o’clock energy crash.'],
    ],
  ],
  [
    'read-sol-b34', 'How Secondhand Bookshops Hide Little Pieces of History', 'A2', 'Books & Culture', 2,
    [
      'Walking into a narrow secondhand bookshop feels very different from browsing an online catalog. Shelves reach the ceiling, paper smells faintly of vanilla, and narrow ladders slide smoothly along brass rails.',
      'Every pre-owned paperback carries tiny clues about past readers: a 1984 train ticket used as a bookmark, a birthday dedication written in neat fountain pen, or a favorite poem underlined lightly in pencil.',
      'Buying a three-dollar classic from a neighborhood shop keeps paper circulating sustainably and lets you step into a quiet conversation across decades.',
    ],
    [
      ['faintly', '/ˈfeɪnt.li/', 'adv', 'Softly and gently, barely noticeable.', 'Old stitched pages smelled faintly of cedar and vanilla.'],
      ['dedication', '/ˌded.ɪˈkeɪ.ʃən/', 'noun', 'A warm personal message written inside a book given as a gift.', 'Inside the front page sat a sweet 1978 birthday dedication.'],
      ['circulate', '/ˈsɜːr.kjə.leɪt/', 'verb', 'To pass smoothly from one person to another over time.', 'Used shops keep great novels circulating among new readers.'],
      ['underlined', '/ˌʌn.dərˈlaɪnd/', 'adj', 'Marked with a horizontal line drawn beneath key words.', 'A previous reader had lightly underlined two wise sentences.'],
    ],
    [
      ['What pleasant scent does paragraph 1 associate with older bookshops?', ['Fresh paint', 'Faintly of vanilla', 'Strong soap', 'Wet concrete'], 1, 'Paragraph 1 notes paper smells faintly of vanilla.'],
      ['Which personal clue might you find tucked inside a used novel?', ['A 1984 train ticket or birthday dedication', 'A car key', 'A credit card bill', 'A grocery coupon from today'], 0, 'Paragraph 2 lists a 1984 train ticket, a birthday dedication, or underlined lines.'],
      ['What environmental benefit comes from buying secondhand books?', ['Uses twice as much ink', 'Keeps paper circulating sustainably', 'Requires new trees', 'Creates plastic boxes'], 1, 'Paragraph 3 notes keeping paper circulating sustainably.'],
      ['What hardware helps shoppers reach the highest wooden shelves?', ['Elevators', 'Narrow ladders on brass rails', 'Long poles', 'Ropes'], 1, 'Paragraph 1 describes narrow ladders sliding along brass rails.'],
    ],
  ],
  [
    'read-sol-b35', 'Why Labeling Freezer Containers Saves Dinner Stress', 'A1', 'Smart Kitchen', 2,
    [
      'Almost every kitchen freezer hides two mysterious frosted tubs whose contents nobody can identify — is it tomato pasta sauce, red lentil soup, or strawberry jam?',
      'Keeping one roll of painter’s tape and a thick black marker right beside the freezer door ends the guessing game forever. Before putting any leftover chili or broth away, scribble the dish name and date in five seconds.',
      'On tired Wednesday evenings when cooking feels impossible, clear labels hand you an instant homemade meal instead of a frozen mystery.',
    ],
    [
      ['frosted', '/ˈfrɒs.tɪd/', 'adj', 'Covered with a thin white layer of frozen ice crystals.', 'We pulled two mysterious frosted tubs from the back shelf.'],
      ['scribble', '/ˈskrɪb.əl/', 'verb', 'To write something quickly and casually by hand.', 'Scribble the soup name and date on tape before freezing.'],
      ['leftover', '/ˈleftˌoʊ.vər/', 'adj', 'Extra food remaining after a meal that can be saved for later.', 'Leftover vegetable curry tastes great reheated on Thursday.'],
      ['mystery', '/ˈmɪs.tər.i/', 'noun', 'Something unknown or puzzling to identify.', 'Simple tape labels turn frozen mysteries into easy dinners.'],
    ],
    [
      ['What funny freezer problem does paragraph 1 describe?', ['Freezers melting overnight', 'Unlabeled frosted tubs nobody can identify', 'Too many ice cubes', 'Broken door handles'], 1, 'Paragraph 1 describes mysterious frosted tubs nobody can identify.'],
      ['What two simple items should live right beside the freezer door?', ['Scissors and glue', 'Painter’s tape and a thick black marker', 'Extra spoons and plates', 'Soap and sponges'], 1, 'Paragraph 2 recommends painter’s tape and a thick black marker.'],
      ['What two details should you scribble on every container?', ['Price and weight', 'Dish name and date', 'Calories and shop name', 'Cooking temperature only'], 1, 'Paragraph 2 specifies the dish name and date.'],
      ['When are clear freezer labels especially welcome?', ['On tired Wednesday evenings', 'At sunrise picnics', 'During supermarket trips', 'Before breakfast'], 0, 'Paragraph 3 highlights tired Wednesday evenings.'],
    ],
  ],
  [
    'read-sol-b36', 'How Urban Farmers Markets Teach Children Where Food Grows', 'A2', 'Community & Food', 2,
    [
      'When vegetables always appear wrapped neatly in clear plastic trays under supermarket lamps, young city children can easily think carrots grow already peeled and washed.',
      'Visiting a Saturday farmers market changes that picture immediately. Kids spot purple heirloom potatoes dusted with dark farm soil, smell crisp green dill bunches, and chat directly with orchard growers handing out sweet apple slices.',
      'Children who help choose fresh berries and ask growers how honeybees work almost always feel much more excited to eat colorful salads at dinner.',
    ],
    [
      ['heirloom', '/ˈer.luːm/', 'adj', 'An older traditional variety of vegetable or fruit grown for flavor.', 'The farmer laid out golden and purple heirloom tomatoes.'],
      ['bunch', '/bʌntʃ/', 'noun', 'A group of herbs, flowers, or vegetables tied neatly together.', 'She bought a bright green bunch of fresh parsley and dill.'],
      ['orchard', '/ˈɔːr.tʃərd/', 'noun', 'A piece of farmland planted with fruit trees.', 'Family orchards bring crisp autumn pears straight into town.'],
      ['dusted', '/ˈdʌs.tɪd/', 'adj', 'Lightly covered with a fine layer of soil, flour, or powder.', 'Freshly dug carrots arrived still lightly dusted with rich soil.'],
    ],
    [
      ['What misconception can plastic-wrapped supermarket produce create for kids?', ['That vegetables come from oceans', 'That carrots grow already peeled and washed', 'That apples are blue', 'That bread grows on trees'], 1, 'Paragraph 1 notes children might imagine carrots grow pre-peeled and washed.'],
      ['Who hands out sweet apple slices at the Saturday market?', ['Bus drivers', 'Orchard growers', 'Librarians', 'Cashiers'], 1, 'Paragraph 2 mentions orchard growers handing out apple slices.'],
      ['What detail on heirloom potatoes shows they came straight from the earth?', ['Bright stickers', 'A dusting of dark farm soil', 'Heavy wax coating', 'Plastic nets'], 1, 'Paragraph 2 notes purple potatoes dusted with dark farm soil.'],
      ['How does visiting the market affect kids at dinner time?', ['They refuse all greens', 'They feel much more excited to eat colorful salads', 'They only want candy', 'They skip dinner'], 1, 'Paragraph 3 notes children feel more excited to eat salads.'],
    ],
  ],
  [
    'read-sol-b37', 'Why Keeping One Small Sketchbook Sharpens Observation', 'A2', 'Creativity', 2,
    [
      'Many adults stop drawing around age twelve because they decide their sketches do not look like museum paintings. Yet drawing was never meant only for gallery artists.',
      'Spending five relaxed minutes sketching a crooked espresso cup, an oak leaf, or an old balcony rail forces your eyes to notice tiny angles, shadows, and textures you normally rush straight past.',
      'Whether your lines look tidy or playfully wobbly, keeping a tiny pocket sketchbook trains calm patience and makes ordinary afternoons look unexpectedly rich.',
    ],
    [
      ['crooked', '/ˈkrʊk.ɪd/', 'adj', 'Slightly bent, uneven, or not straight.', 'He sketched the crooked little chimney across the rooftop.'],
      ['wobbly', '/ˈwɒb.li/', 'adj', 'Slightly shaky or uneven in line.', 'Charming wobbly ink lines give travel sketches warm personality.'],
      ['texture', '/ˈteks.tʃər/', 'noun', 'The visual or physical feel of a surface, rough or smooth.', 'Drawing bark up close helps you see its deep layered texture.'],
      ['observation', '/ˌɒb.zərˈveɪ.ʃən/', 'noun', 'Careful noticing of details in the world around you.', 'Five minutes of daily sketching sharpens visual observation.'],
    ],
    [
      ['Why do many adults stop drawing around age twelve?', ['Paper becomes scarce', 'They feel their drawings do not look like museum paintings', 'Pencils hurt hands', 'Schools ban ink'], 1, 'Paragraph 1 states they decide their sketches lack museum polish.'],
      ['How long does paragraph 2 suggest spending on a quick sketch?', ['Three full hours', 'Five relaxed minutes', 'An entire weekend', 'Thirty seconds only'], 1, 'Paragraph 2 suggests five relaxed minutes.'],
      ['What everyday details does sketching train your eyes to notice?', ['Shop prices', 'Tiny angles, shadows, and textures', 'Bus timetables', 'Email counts'], 1, 'Paragraph 2 mentions tiny angles, shadows, and textures.'],
      ['Do sketchbook lines need to be perfectly straight to be rewarding?', ['Yes, rulers are mandatory', 'No — even playfully wobbly lines train calm patience', 'Yes, or tear the page', 'Only in color'], 1, 'Paragraph 3 reassures that even wobbly lines build patience and richness.'],
    ],
  ],
  [
    'read-sol-b38', 'How Proper Lighting Protects Eyes During Evening Reading', 'A2', 'Eye Comfort', 2,
    [
      'Reading a great novel in bed while relying only on a dim hallway glow or a harsh overhead ceiling fixture makes eye muscles strain far harder than necessary.',
      'Optometrists suggest placing a shaded warm-white reading lamp slightly behind and beside your shoulder so light falls evenly onto the page without reflecting bright glare straight back at you.',
      'Every twenty minutes, glance away from the print toward a distant doorway or dark window for twenty seconds. That effortless pause keeps your vision crisp and comfortable right until lights-out.',
    ],
    [
      ['strain', '/streɪn/', 'verb', 'To work too hard and become tired or sore.', 'Dim lighting forces eye muscles to strain unnecessarily.'],
      ['fixture', '/ˈfɪks.tʃər/', 'noun', 'A light or lamp permanently attached to a wall or ceiling.', 'A harsh ceiling fixture creates uncomfortable shadows on book pages.'],
      ['shaded', '/ˈʃeɪ.dɪd/', 'adj', 'Covered with a lamp shade that softens and directs light.', 'A warm shaded bedside lamp makes late-night reading restful.'],
      ['glance', '/ɡlæns/', 'verb', 'To look briefly and lightly in a direction.', 'Glance toward a distant window every twenty minutes to relax your eyes.'],
    ],
    [
      ['Where should a bedside reading lamp be positioned according to optometrists?', ['Directly in front of your face', 'Slightly behind and beside your shoulder', 'Under the mattress', 'Out in the hallway'], 1, 'Paragraph 2 advises slightly behind and beside your shoulder.'],
      ['Why is that lamp position recommended?', ['It saves bulbs', 'Light falls evenly onto pages without direct glare', 'It warms the bed', 'It blocks doorways'], 1, 'Paragraph 2 notes even page light without glare reflecting back.'],
      ['How often should readers look away toward a distant spot?', ['Every two hours', 'Every twenty minutes', 'Once per week', 'Only at dawn'], 1, 'Paragraph 3 recommends glancing away every twenty minutes.'],
      ['How long should that eye-rest glance last?', ['Twenty seconds', 'Twenty minutes', 'One second', 'Five hours'], 0, 'Paragraph 3 specifies twenty seconds.'],
    ],
  ],
  [
    'read-sol-b39', 'Why Local Weather Apps Still Miss Microclimates', 'A2', 'Everyday Science', 2,
    [
      'Have you ever stepped outside trusting a sunny phone forecast, only to meet chilly harbor mist three blocks from your front door?',
      'City weather forecasts usually measure air temperature at one open airport runway ten kilometers away. Meanwhile, breezy river valleys, shady brick canyons, and sunny hilltop parks each create their own tiny microclimate.',
      'Checking the actual sky out your window and carrying a light windbreaker layer works far more reliably than trusting a single digital icon.',
    ],
    [
      ['mist', '/mɪst/', 'noun', 'A light cloud of tiny cool water droplets floating near the ground.', 'Cool morning mist drifted quietly off the harbor water.'],
      ['microclimate', '/ˈmaɪ.kroʊˌklaɪ.mət/', 'noun', 'Local weather conditions in one small area that differ from surrounding areas.', 'Tall trees and a creek give the park its own cool microclimate.'],
      ['windbreaker', '/ˈwɪndˌbreɪ.kər/', 'noun', 'A thin, lightweight jacket designed to block chilly wind.', 'Packing a folded windbreaker saved us on the breezy pier.'],
      ['rely', '/rɪˈlaɪ/', 'verb', 'To depend on or trust something to work properly.', 'Never rely solely on a tiny icon when clouds gather quickly.'],
    ],
    [
      ['Where do city weather forecasts often measure their main readings?', ['Inside subway stations', 'At an open airport runway kilometers away', 'Inside shopping malls', 'On backyard balconies'], 1, 'Paragraph 2 explains forecasts often measure at an airport runway ten kilometers away.'],
      ['What creates tiny local microclimates across a city?', ['Bus ticket prices', 'River valleys, shady brick streets, and hilltop parks', 'Street signs', 'Shop hours'], 1, 'Paragraph 2 names river valleys, shady brick canyons, and sunny hilltops.'],
      ['What practical clothing advice does paragraph 3 give?', ['Wear three winter coats', 'Carry a light windbreaker layer', 'Always bring snow boots', 'Leave jackets home'], 1, 'Paragraph 3 recommends carrying a light windbreaker layer.'],
      ['What quick habit beats staring only at a digital icon?', ['Checking the actual sky outside your window', 'Refreshing the app ten times', 'Calling the airport', 'Staying indoors'], 0, 'Paragraph 3 suggests checking the actual sky out your window.'],
    ],
  ],
  [
    'read-sol-b40', 'The Calm Pleasure of Baking Simple Banana Bread', 'A1', 'Home Cooking', 2,
    [
      'Spotted brown bananas sitting in a kitchen fruit bowl often look past their prime, yet bakers know they are pure gold for sweet, tender weekend loaves.',
      'Unlike fussy layered cakes requiring electric mixers, classic banana bread comes together in one wooden bowl using a simple fork, melted butter, brown sugar, one egg, flour, and a pinch of cinnamon.',
      'Within fifty minutes, the whole apartment smells warm and welcoming, and leftover slices toast wonderfully with morning yogurt all week.',
    ],
    [
      ['past its prime', '/pæst ɪts praɪm/', 'phrase', 'Slightly older than its peak freshness.', 'Overripe bananas past their prime bake into the sweetest bread.'],
      ['fussy', '/ˈfʌs.i/', 'adj', 'Overly complicated and demanding too many small steps.', 'Simple one-bowl recipes feel far nicer than fussy desserts.'],
      ['tender', '/ˈten.dər/', 'adj', 'Soft, moist, and easy to bite.', 'Ripe mashed fruit keeps the baked crumb warm and tender.'],
      ['loaf', '/loʊf/', 'noun', 'A rectangular or rounded whole baked piece of bread.', 'She sliced a warm walnut banana loaf to share with neighbors.'],
    ],
    [
      ['Why do bakers love spotted brown bananas?', ['They cost extra', 'They make sweet, tender banana bread', 'They stay hard', 'They never peel'], 1, 'Paragraph 1 calls them pure gold for sweet, tender weekend loaves.'],
      ['What special electric machine does classic banana bread require?', ['A heavy stand mixer', 'None — one bowl and a simple fork work fine', 'A food processor', 'A blender'], 1, 'Paragraph 2 notes it comes together in one bowl using a simple fork.'],
      ['How long does baking take according to paragraph 3?', ['Ten minutes', 'Within fifty minutes', 'Three hours', 'All night'], 1, 'Paragraph 3 mentions within fifty minutes.'],
      ['How can leftover slices be enjoyed during the week?', ['Frozen raw', 'Toasted with morning yogurt', 'Boiled in soup', 'Mixed in coffee'], 1, 'Paragraph 3 suggests toasting slices with morning yogurt.'],
    ],
  ],
  [
    'read-sol-b41', 'How Learning Basic First Aid Builds Everyday Calm', 'A2', 'Practical Skills', 2,
    [
      'When someone twists an ankle on a trail or suffers a kitchen burn, bystanders often freeze simply because they are unsure what helps first and what makes things worse.',
      'A single Saturday community first-aid workshop covers clear, practical basics: cooling minor burns under gentle running water, wrapping a clean bandage evenly, and knowing when to call emergency responders promptly.',
      'People who practice these simple steps once report feeling much steadier at home, on hikes, and around young children.',
    ],
    [
      ['bystander', '/ˈbaɪˌstæn.dər/', 'noun', 'A person who happens to be nearby when an incident occurs.', 'Calm bystanders can offer helpful support right away.'],
      ['minor', '/ˈmaɪ.nər/', 'adj', 'Small and not dangerously severe.', 'Cool minor kitchen burns under gentle tap water immediately.'],
      ['promptly', '/ˈprɒmpt.li/', 'adv', 'Right away without slow delay.', 'Call emergency services promptly if an injury looks serious.'],
      ['bandage', '/ˈbæn.dɪdʒ/', 'noun', 'A clean cloth strip wrapped neatly around an injury.', 'Keep fresh adhesive strips and a rolled bandage in your daypack.'],
    ],
    [
      ['Why do bystanders often hesitate during minor accidents?', ['They dislike parks', 'They are unsure which steps help and which hurt', 'Workshops are illegal', 'Bandages are heavy'], 1, 'Paragraph 1 notes people freeze because they are unsure what helps first.'],
      ['How long does a practical community first-aid workshop usually take?', ['A single Saturday', 'Two full years', 'Six months', 'Five minutes'], 0, 'Paragraph 2 describes a single Saturday workshop.'],
      ['What is the right immediate care for a minor kitchen burn?', ['Putting butter on it', 'Cooling it under gentle running water', 'Wrapping it in wool', 'Ignoring it'], 1, 'Paragraph 2 specifies cooling minor burns under gentle running water.'],
      ['How do graduates of a basic course feel afterward?', ['More worried', 'Steadier at home, on hikes, and around children', 'Exhausted', 'Less careful'], 1, 'Paragraph 3 reports feeling steadier across daily life.'],
    ],
  ],
  [
    'read-sol-b42', 'Why Quiet Morning Cafés Help Writers Start Easily', 'A2', 'Work & Focus', 2,
    [
      'Facing a blank page at a quiet home desk can sometimes feel strangely heavy, with laundry baskets and unread kitchen mail silently competing for your attention.',
      'Stepping into a sunlit neighborhood café at eight in the morning provides a helpful gentle hum. The soft hiss of the espresso steamer, warm mugs, and two other focused readers nearby create light social momentum.',
      'Even forty-five minutes of writing before the mid-morning rush often produces cleaner drafts than three distracted hours at home.',
    ],
    [
      ['competing', '/kəmˈpiː.tɪŋ/', 'adj', 'Pulling for your focus at the same time as your main task.', 'Chores at home can feel like competing demands during work.'],
      ['hum', '/hʌm/', 'noun', 'A low, steady, pleasant background sound.', 'The gentle hum of a morning café helps many people focus.'],
      ['momentum', '/moʊˈmen.təm/', 'noun', 'Smooth forward energy that keeps progress moving easily.', 'Seeing others quietly reading builds calm creative momentum.'],
      ['draft', '/dræft/', 'noun', 'An early written version of an article, letter, or story.', 'She finished a crisp first draft before ten o’clock.'],
    ],
    [
      ['What home distractions are mentioned in paragraph 1?', ['Loud neighbors', 'Laundry baskets and unread kitchen mail', 'Broken chairs', 'Cold windows'], 1, 'Paragraph 1 cites laundry baskets and unread kitchen mail.'],
      ['What background sounds create a helpful atmosphere in a morning café?', ['Blaring sirens', 'The soft hiss of the espresso steamer and warm mugs', 'Construction drills', 'Loud sports TV'], 1, 'Paragraph 2 notes the soft espresso steamer and warm mugs.'],
      ['How long a morning café session can beat three distracted home hours?', ['Forty-five minutes', 'Six full hours', 'Three minutes', 'All afternoon'], 0, 'Paragraph 3 cites forty-five minutes before the rush.'],
      ['Around what hour does paragraph 2 suggest arriving?', ['Eight in the morning', 'Two in the afternoon', 'Eleven at night', 'Noon'], 0, 'Paragraph 2 mentions stepping in at eight in the morning.'],
    ],
  ],
  [
    'read-sol-b43', 'How Reusable Mesh Produce Bags Tidy Shopping Trips', 'A1', 'Green Living', 2,
    [
      'Every grocery trip used to end with six thin disposable plastic bags knotted tightly around lemons, green beans, and apples, all heading straight to the kitchen bin within five minutes.',
      'Lightweight washable mesh bags solve that annoyance effortlessly. They weigh almost nothing on checkout scales, fold neatly inside your canvas tote, and let crisp vegetables breathe inside the fridge drawer.',
      'One five-dollar set replaces hundreds of flimsy single-use bags over a single year and keeps kitchen drawers tidy.',
    ],
    [
      ['mesh', '/meʃ/', 'noun', 'Light open net fabric that lets air pass through easily.', 'Cotton mesh bags keep fresh greens crisp and airy.'],
      ['knotted', '/ˈnɒt.ɪd/', 'adj', 'Tied tightly in hard-to-open loops.', 'Thin plastic bags always arrive knotted too tightly to open easily.'],
      ['flimsy', '/ˈflɪm.zi/', 'adj', 'Thin, weak, and easily torn.', 'Flimsy disposable sacks rip the moment a sharp stem pokes them.'],
      ['scale', '/skeɪl/', 'noun', 'A small weighing platform at a market counter.', 'The mesh bag barely registers on the produce checkout scale.'],
    ],
    [
      ['What happens to most thin supermarket produce bags right after shopping?', ['They get framed', 'They head straight to the kitchen bin in minutes', 'They hold books', 'They get mailed'], 1, 'Paragraph 1 notes they head straight to the bin within five minutes.'],
      ['Why are cotton mesh bags great inside refrigerator drawers?', ['They freeze food faster', 'They let crisp vegetables breathe', 'They turn dark', 'They add salt'], 1, 'Paragraph 2 explains mesh lets vegetables breathe inside the drawer.'],
      ['How do mesh bags affect weight on checkout scales?', ['They weigh half a kilo', 'They weigh almost nothing', 'They break scales', 'They double the cost'], 1, 'Paragraph 2 notes they weigh almost nothing on checkout scales.'],
      ['How many disposable bags can one small set replace in a year?', ['Two', 'Hundreds', 'Five', 'Ten'], 1, 'Paragraph 3 mentions replacing hundreds of single-use bags.'],
    ],
  ],
  [
    'read-sol-b44', 'Why Calling a Friend for Five Minutes Beats Endless Texting', 'A2', 'Connection', 2,
    [
      'Planning a simple Saturday coffee over chat apps can mysteriously stretch into twenty-four messages across three days, filled with polite misunderstandings and slow typing.',
      'Picking up the phone for a warm three-minute voice call settles the time, place, and train stop immediately — and lets you hear genuine laughter and tone that flat text bubbles never carry.',
      'A quick unscheduled call once a week keeps friendships lively and saves twenty minutes of thumb-typing.',
    ],
    [
      ['misunderstanding', '/ˌmɪs.ʌn.dərˈstæn.dɪŋ/', 'noun', 'A small confusion about what someone meant.', 'Short hurried texts easily cause avoidable misunderstandings.'],
      ['settle', '/ˈset.əl/', 'verb', 'To decide and agree clearly on a plan.', 'A two-minute phone call settled our weekend train time easily.'],
      ['tone', '/toʊn/', 'noun', 'The warm emotional sound of someone’s voice.', 'Hearing a friend’s cheerful tone always lifts the day.'],
      ['unscheduled', '/ʌnˈskedʒ.uːld/', 'adj', 'Spontaneous and not planned days ahead.', 'A brief unscheduled call from an old classmate felt lovely.'],
    ],
    [
      ['What silly problem can planning a simple coffee via text create?', ['Phones shut off', 'Twenty-four messages stretched across three days', 'Cafés close', 'Friends move away'], 1, 'Paragraph 1 cites twenty-four messages across three days.'],
      ['How long a voice call settles the same plan easily?', ['Forty-five minutes', 'Three minutes', 'Two hours', 'Half a day'], 1, 'Paragraph 2 notes a warm three-minute call settles everything.'],
      ['What human elements do voice calls carry that text bubbles miss?', ['Exact font sizes', 'Genuine laughter and warm vocal tone', 'Photo filters', 'Emoji counts'], 1, 'Paragraph 2 highlights genuine laughter and tone.'],
      ['How much thumb-typing time can a quick weekly call save?', ['Twenty minutes', 'Ten seconds', 'Six hours', 'None'], 0, 'Paragraph 3 mentions saving twenty minutes of thumb-typing.'],
    ],
  ],
  [
    'read-sol-b45', 'How Small Town Clock Towers Still Anchor Public Squares', 'A2', 'Heritage', 2,
    [
      'Every commuter wears a smartwatch or checks a phone screen fifty times a day, yet stone clock towers still stand proudly at the center of old European and Anatolian market squares.',
      'Centuries ago, before pocket watches existed, a clear bronze chime every hour told bakers, farmers, and schoolteachers when markets opened and when dusk approached. Today those mellow bells still give bustling streets a steady heartbeat.',
      'Looking up from glowing screens to hear four resonant evening chimes reminds busy pedestrians to slow their stride for a moment.',
    ],
    [
      ['chime', '/tʃaɪm/', 'noun', 'A clear musical ringing note from a bell or tower clock.', 'The six-o’clock bronze chime echoed across the stone plaza.'],
      ['mellow', '/ˈmel.oʊ/', 'adj', 'Soft, warm, and rich rather than sharp or harsh.', 'Mellow bell notes floated calmly above the evening traffic.'],
      ['resonant', '/ˈrez.ə.nənt/', 'adj', 'Deep, full, and ringing clearly across open space.', 'Resonant tower bells carried smoothly down the narrow lanes.'],
      ['stride', '/straɪd/', 'noun', 'A person’s steady walking pace or step.', 'Hearing the evening chime made him ease his hurried stride.'],
    ],
    [
      ['Why were public clock towers essential centuries ago?', ['For radio news', 'Before pocket watches, hourly chimes coordinated work and markets', 'To charge lamps', 'To block wind'], 1, 'Paragraph 2 explains hourly chimes told townspeople when markets opened and dusk neared.'],
      ['Which two regions are specifically mentioned in paragraph 1?', ['Arctic and desert towns', 'European and Anatolian market squares', 'Island resorts only', 'Modern suburbs'], 1, 'Paragraph 1 cites old European and Anatolian market squares.'],
      ['How does paragraph 2 describe the sound of the tower bells?', ['Shrill and annoying', 'Mellow bells giving streets a steady heartbeat', 'Barely audible', 'Metallic bangs'], 1, 'Paragraph 2 describes mellow bells giving streets a steady heartbeat.'],
      ['What gentle effect can looking up to hear the chimes have on pedestrians?', ['Makes them run faster', 'Reminds them to slow their stride for a moment', 'Makes them late', 'Confuses tourists'], 1, 'Paragraph 3 notes it reminds busy pedestrians to slow their stride.'],
    ],
  ],
  [
    'read-sol-b46', 'Why Cleaning Camera Lenses Improves Every Phone Photo', 'A1', 'Everyday Tech', 2,
    [
      'Many people blame their three-year-old smartphone whenever evening dinner photos look foggy, hazy, or streaked with weird glowing lines around streetlamps.',
      'Before shopping for an expensive new handset, glance at the tiny glass lens on the back. Pocket lint, sunscreen, and accidental thumbprints smear across that glass every single day.',
      'One gentle two-second wipe with a soft cotton shirt hem or eyeglass cloth restores razor-sharp night photos immediately for zero dollars.',
    ],
    [
      ['hazy', '/ˈheɪ.zi/', 'adj', 'Slightly cloudy, blurred, or not crisp.', 'A greasy fingerprint made every sunny beach photo look hazy.'],
      ['streaked', '/striːkt/', 'adj', 'Marked with thin smeared lines across light or glass.', 'Streetlights looked streaked until I wiped the tiny back lens.'],
      ['lint', '/lɪnt/', 'noun', 'Tiny soft bits of cloth fiber collected inside pockets.', 'Coat pocket lint quickly settles around phone camera rings.'],
      ['hem', '/hem/', 'noun', 'The folded sewn bottom edge of a shirt or skirt.', 'She polished her eyeglasses with the clean cotton hem of her shirt.'],
    ],
    [
      ['What do people often blame when night photos look foggy and streaked?', ['The restaurant chef', 'Their three-year-old smartphone hardware', 'The streetlamp bulbs', 'The weather'], 1, 'Paragraph 1 notes people blame their older phone.'],
      ['What three everyday substances smudge phone camera lenses?', ['Paint, ink, and oil', 'Pocket lint, sunscreen, and thumbprints', 'Rain, snow, and mud', 'Sugar, salt, and flour'], 1, 'Paragraph 2 lists pocket lint, sunscreen, and accidental thumbprints.'],
      ['How long does the simple fix take?', ['Twenty minutes', 'Two seconds', 'An hour', 'All morning'], 1, 'Paragraph 3 calls it a gentle two-second wipe.'],
      ['What safe cloth does paragraph 3 suggest using?', ['Rough sandpaper', 'A soft cotton shirt hem or eyeglass cloth', 'A wet sponge', 'A steel brush'], 1, 'Paragraph 3 recommends a soft cotton shirt hem or eyeglass cloth.'],
    ],
  ],
  [
    'read-sol-b47', 'How Learning Three Basic Knots Helps Around Home and Travel', 'A2', 'Handy Skills', 2,
    [
      'Most people tie everything — from laundry lines and camping tarps to trunk luggage — with one giant tangled pile of random loops that jams solid when you later try to undo it.',
      'Learning just three classic knots in ten minutes changes that completely: the square knot for neat parcels, the bowline for a strong loop that never slips tight, and the taut-line hitch for tightening tent cords smoothly.',
      'Once your fingers memorize those three clean shapes, tying down a beach umbrella or packing a moving box feels crisp, reliable, and easy to untie.',
    ],
    [
      ['tangled', '/ˈtæŋ.ɡəld/', 'adj', 'Twisted together in messy knots that are hard to separate.', 'Random loops always turn into a stubborn, tangled mess.'],
      ['tarp', '/tɑːrp/', 'noun', 'A sturdy waterproof sheet stretched for shelter outdoors.', 'We tied a light tarp above the picnic table before the shower.'],
      ['jam', '/dʒæm/', 'verb', 'To lock stuck tightly so it will not move or open.', 'Poor knots jam solid under tension and have to be cut.'],
      ['reliable', '/rɪˈlaɪ.ə.bəl/', 'adj', 'Dependable and working cleanly every time.', 'A bowline is one of the most reliable loops in sailing.'],
    ],
    [
      ['What goes wrong with random tangled loops under weight?', ['They fall open instantly', 'They jam solid and become hard to undo later', 'They grow longer', 'They turn wet'], 1, 'Paragraph 1 notes random piles jam solid when you try to undo them.'],
      ['Which knot makes a strong loop that never slips tight?', ['The square knot', 'The bowline', 'A shoe bow', 'A half twist'], 1, 'Paragraph 2 defines the bowline as a strong loop that never slips tight.'],
      ['What is the taut-line hitch best used for?', ['Wrapping birthday boxes', 'Tightening tent cords smoothly', 'Sewing buttons', 'Tying neckties'], 1, 'Paragraph 2 assigns the taut-line hitch to tightening tent cords.'],
      ['How long does learning all three basic knots take?', ['Ten minutes', 'Three weeks', 'Six months', 'Two full days'], 0, 'Paragraph 2 states learning all three takes ten minutes.'],
    ],
  ],
  [
    'read-sol-b48', 'Why Keeping a Spare-Key Plan Prevents Locked-Out Evenings', 'A1', 'Smart Habits', 2,
    [
      'Few moments feel more frustrating than hearing your heavy front door click shut behind you while taking out recycling — right as you realize your house keys are resting peacefully on the kitchen table.',
      'Calling an evening locksmith costs steep emergency fees and wastes two cold hours on the steps. Leaving one plain unmarked spare key with a trusted neighbor across the hall or a nearby family member solves the worry forever.',
      'Never tuck keys under the welcome mat or inside the nearest flowerpot; that is the very first place uninvited strangers check.',
    ],
    [
      ['locksmith', '/ˈlɒk.smɪθ/', 'noun', 'A skilled technician who makes keys and opens locked doors.', 'An after-hours locksmith visit can cost over a hundred dollars.'],
      ['steep', '/stiːp/', 'adj', 'Expensive or higher than ordinary prices.', 'Emergency late-night callouts carry steep service fees.'],
      ['unmarked', '/ʌnˈmɑːrkt/', 'adj', 'Without any name or apartment address written on it.', 'Give your friend an unmarked spare key for extra safety.'],
      ['uninvited', '/ˌʌn.ɪnˈvaɪ.tɪd/', 'adj', 'Arriving without permission or welcome.', 'Avoid hiding spare keys where uninvited strangers look first.'],
    ],
    [
      ['What everyday chore often triggers accidental lockouts in paragraph 1?', ['Washing windows', 'Taking out recycling', 'Baking bread', 'Watering plants'], 1, 'Paragraph 1 uses taking out recycling as the classic moment.'],
      ['What safe backup plan does paragraph 2 recommend?', ['Keeping the door unlocked', 'Leaving an unmarked spare key with a trusted neighbor or relative', 'Breaking a window', 'Carrying ten copies'], 1, 'Paragraph 2 suggests leaving an unmarked spare with a trusted neighbor or relative.'],
      ['Why should you avoid hiding keys under a welcome mat or flowerpot?', ['Rain rusts them', 'They are the very first spots strangers check', 'Cats carry them away', 'Mats slip easily'], 1, 'Paragraph 3 warns those are the very first places uninvited strangers check.'],
      ['What two downsides come with calling an evening locksmith?', ['Steep emergency fees and two cold hours waiting', 'Damaged carpets and loud alarms', 'Lost mail and late dinners', 'New door paint'], 0, 'Paragraph 2 cites steep emergency fees and two cold hours on the steps.'],
    ],
  ],
];

export const SOLSTICE_BEGINNER_READINGS_B: ReadingPassage[] = ROWS.map(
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
