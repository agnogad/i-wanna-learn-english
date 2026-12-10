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
    'read-mr-b01', 'Why Growing Herbs on a Small Balcony Is Surprisingly Easy', 'A1', 'Home & Plants', 2,
    [
      'You do not need a large backyard to grow fresh cooking herbs at home. Even a sunny apartment windowsill or narrow balcony can hold three small clay pots of rosemary, mint, and basil.',
      'Each plant simply likes slightly different care. Basil and mint enjoy damp soil and regular gentle watering, while rosemary prefers dry soil between waterings and plenty of direct morning light.',
      'Snipping a few green leaves right before cooking soup or pasta saves money at the supermarket and fills your kitchen with crisp, natural fragrance all summer.',
    ],
    [
      ['windowsill', '/ˈwɪn.doʊ.sɪl/', 'noun', 'The narrow flat ledge at the bottom of a window.', 'She keeps three small terracotta pots on her kitchen windowsill.'],
      ['damp', '/dæmp/', 'adj', 'Slightly wet or moist.', 'Keep the basil soil damp during warm summer weeks.'],
      ['snip', '/snɪp/', 'verb', 'To cut quickly with small scissors.', 'Snip fresh parsley over the soup just before serving.'],
      ['fragrance', '/ˈfreɪ.ɡrəns/', 'noun', 'A pleasant natural smell.', 'Crushed rosemary leaves release a warm, woody fragrance.'],
    ],
    [
      ['What space is enough to grow fresh cooking herbs at home?', ['A large farm field', 'A sunny windowsill or small balcony', 'A dark basement room', 'Only a public park'], 1, 'Paragraph 1 notes a sunny windowsill or narrow balcony is enough.'],
      ['Which herb prefers slightly drier soil between waterings?', ['Mint', 'Basil', 'Rosemary', 'Parsley'], 2, 'Paragraph 2 states rosemary prefers dry soil between waterings.'],
      ['When should you snip leaves according to paragraph 3?', ['Right before cooking soup or pasta', 'Only in winter', 'Two days ahead', 'Never'], 0, 'Paragraph 3 recommends snipping leaves right before cooking.'],
      ['What are two benefits mentioned at the end?', ['Saves money and fills the kitchen with fragrance', 'Requires zero light and never grows', 'Replaces every meal', 'Cools the apartment'], 0, 'Paragraph 3 highlights saving money and natural fragrance.'],
    ],
  ],
  [
    'read-mr-b02', 'How Quiet Commuter Ferries Beat Rush-Hour Bridges', 'A2', 'Urban Travel', 2,
    [
      'In coastal cities such as Istanbul, Sydney, and Lisbon, morning commuters can choose between jammed highway bridges or smooth wooden-bench ferries crossing open water.',
      'While cars creep forward bumper to bumper, ferry passengers step onto the breezy upper deck with a hot cup of tea. Seagulls glide beside the wake, and the whole crossing takes barely twenty minutes.',
      'Arriving at the office after twenty minutes of fresh sea air instead of honking traffic starts the workday calmly and leaves riders noticeably less tired.',
    ],
    [
      ['jammed', '/dʒæmd/', 'adj', 'Packed tightly so movement is blocked.', 'Highway bridges are often jammed at eight in the morning.'],
      ['breezy', '/ˈbriː.zi/', 'adj', 'Having a pleasant light wind.', 'The upper deck feels wonderfully breezy on warm days.'],
      ['wake', '/weɪk/', 'noun', 'The trail of disturbed water behind a moving boat.', 'White seagulls followed the ferry’s foaming wake.'],
      ['honking', '/ˈhɒŋ.kɪŋ/', 'noun', 'Loud car horn noises in traffic.', 'Quiet sea air felt far nicer than honking horns.'],
    ],
    [
      ['Which cities are mentioned as having commuter ferries?', ['Paris and Madrid', 'Istanbul, Sydney, and Lisbon', 'Vienna and Prague', 'Zurich and Bern'], 1, 'Paragraph 1 lists Istanbul, Sydney, and Lisbon.'],
      ['About how long does the typical crossing described take?', ['Barely twenty minutes', 'Over two hours', 'Five seconds', 'Half a day'], 0, 'Paragraph 2 mentions barely twenty minutes.'],
      ['What do passengers often enjoy on the upper deck?', ['Loud engine repairs', 'Hot tea and fresh sea air', 'Standing in highway lanes', 'Packing heavy boxes'], 1, 'Paragraph 2 describes tea on the breezy upper deck.'],
      ['How does taking a ferry affect riders arriving at work?', ['They arrive calmer and less tired', 'They arrive angrier', 'They miss every meeting', 'They forget their keys'], 0, 'Paragraph 3 notes they start the day calmly and less tired.'],
    ],
  ],
  [
    'read-mr-b03', 'Why Paper Index Cards Still Help Busy Adults Focus', 'A2', 'Daily Habits', 2,
    [
      'Many adults download five different planning apps hoping to stay organized, only to feel overwhelmed by red notification badges and endless overdue task lists.',
      'A plain paper index card offers a surprisingly calm alternative. Because the card is small, it physically limits you to writing down just three main priorities for the day.',
      'Crossing off each completed line with a real ink pen gives clear satisfaction, and leaving unfinished notes calmly for tomorrow keeps evenings peaceful and clutter-free.',
    ],
    [
      ['overwhelmed', '/ˌoʊ.vərˈwelmd/', 'adj', 'Feeling stressed by having too much to handle at once.', 'Long overdue lists leave many people feeling overwhelmed.'],
      ['alternative', '/ɔːlˈtɜːr.nə.tɪv/', 'noun', 'A different choice or option.', 'A simple card is a calm alternative to noisy apps.'],
      ['cross off', '/krɒs ɒf/', 'phrase', 'To draw a line through a finished item on a list.', 'She smiled as she crossed off her final Friday task.'],
      ['clutter-free', '/ˈklʌt.ər friː/', 'adj', 'Tidy and free of unnecessary mess.', 'Keeping a clutter-free desk helps my mind stay clear.'],
    ],
    [
      ['Why do multiple planning apps often frustrate users?', ['They never open', 'Badges and endless overdue lists feel overwhelming', 'They cost ten thousand dollars', 'They delete all words'], 1, 'Paragraph 1 cites red badges and endless overdue lists.'],
      ['What practical advantage does the small size of an index card offer?', ['It limits you to three clear priorities', 'It sends loud alerts', 'It holds fifty tasks', 'It charges your phone'], 0, 'Paragraph 2 explains the physical limit keeps lists to three priorities.'],
      ['What small action brings clear satisfaction?', ['Deleting an app', 'Crossing off completed lines with a real pen', 'Buying more folders', 'Staying awake late'], 1, 'Paragraph 3 notes crossing off lines with a real ink pen.'],
      ['How should unfinished items be treated according to the passage?', ['Moved calmly to tomorrow', 'Finished at midnight', 'Thrown in panic', 'Hidden forever'], 0, 'Paragraph 3 advises leaving them calmly for tomorrow.'],
    ],
  ],
  [
    'read-mr-b04', 'Inside a Neighborhood Tool-Lending Library', 'A2', 'Community Life', 3,
    [
      'Most apartment residents own a heavy electric drill that sits unused in a hall closet for eleven months of the year. Buying duplicate tools for every home wastes both money and shelf space.',
      'To solve this, many neighborhoods now run community tool libraries inside local centers. With a free library card, members can borrow ladders, drills, clamps, or sewing machines for seven days.',
      'Volunteers check every returned item, oil moving parts, and share simple safety tips. Neighbors save hundreds of euros each year while meeting friendly people on their own street.',
    ],
    [
      ['duplicate', '/ˈduː.plɪ.kət/', 'adj', 'Exact extra copies of something already owned nearby.', 'Twenty neighbors do not need twenty duplicate ladders.'],
      ['clamp', '/klæmp/', 'noun', 'A tool that holds pieces of wood tightly together.', 'He borrowed two wood clamps to fix a loose chair leg.'],
      ['volunteer', '/ˌvɒl.ənˈtɪər/', 'noun', 'A person who freely helps without being paid.', 'Friendly volunteers inspect tools every Saturday morning.'],
      ['safety tip', '/ˈseɪf.ti tɪp/', 'phrase', 'Practical advice to prevent accidents.', 'The host shared two quick safety tips before lending the saw.'],
    ],
    [
      ['What problem do many apartment dwellers share regarding power drills?', ['Drills break every week', 'They sit unused in closets most of the year', 'Drills are illegal in flats', 'Nobody knows what drills do'], 1, 'Paragraph 1 notes drills sit unused eleven months of the year.'],
      ['How long can members typically borrow items from a tool library?', ['One hour', 'Seven days', 'Six months', 'Two years'], 1, 'Paragraph 2 states members borrow tools for seven days.'],
      ['Who maintains and checks returned tools?', ['Local volunteers', 'Airport staff', 'Bus drivers', 'Hotel chefs'], 0, 'Paragraph 3 explains volunteers check and oil returned items.'],
      ['What social benefit does the tool library create?', ['Neighbors meet friendly people on their street', 'Everyone moves away', 'Hardware stores close', 'Rent doubles'], 0, 'Paragraph 3 highlights meeting friendly neighbors while saving money.'],
    ],
  ],
  [
    'read-mr-b05', 'How Slow Jogging Helps Beginners Enjoy Running', 'A2', 'Health & Fitness', 3,
    [
      'Many people try running once, sprint far too fast for four minutes, feel out of breath, and decide running simply is not for them.',
      'Sports coaches recommend a much gentler approach called slow jogging. You move at a relaxed pace where you can still speak comfortably in full sentences without gasping.',
      'Alternating two minutes of easy jogging with two minutes of brisk walking builds heart strength steadily. Within six calm weeks, most beginners jog twenty-five minutes nonstop and look forward to morning air.',
    ],
    [
      ['sprint', '/sprɪnt/', 'verb', 'To run at maximum speed for a short distance.', 'Do not sprint at the start of a long park loop.'],
      ['out of breath', '/aʊt əv breθ/', 'phrase', 'Breathing hard and struggling for air after effort.', 'Climbing five flights fast left me out of breath.'],
      ['gasp', '/ɡæsp/', 'verb', 'To catch your breath sharply with difficulty.', 'If you are gasping, simply slow your pace slightly.'],
      ['nonstop', '/ˌnɒnˈstɒp/', 'adv', 'Continuously without pausing.', 'After six weeks, she jogged twenty-five minutes nonstop.'],
    ],
    [
      ['Why do many first-time runners quit after one attempt?', ['They start far too fast and feel out of breath', 'Parks are always closed', 'Running shoes are too light', 'Mornings are silent'], 0, 'Paragraph 1 explains sprinting too fast exhausts beginners quickly.'],
      ['How can you tell your slow-jogging pace is right?', ['You can speak comfortably in full sentences', 'You cannot breathe at all', 'You run faster than bicycles', 'You never move your arms'], 0, 'Paragraph 2 defines the pace by conversational breathing.'],
      ['What interval pattern does paragraph 3 suggest?', ['Two minutes jogging and two minutes brisk walking', 'One hour sprinting', 'Ten minutes sitting only', 'Only walking indoors'], 0, 'Paragraph 3 recommends two-minute jog/walk intervals.'],
      ['What can most beginners do after six steady weeks?', ['Jog twenty-five minutes nonstop', 'Run an Olympic marathon', 'Stop walking forever', 'Skip warmups'], 0, 'Paragraph 3 states most jog twenty-five minutes nonstop.'],
    ],
  ],
  [
    'read-mr-b06', 'Why Public Libraries Welcome Everyone for Free', 'A2', 'Civic Life', 3,
    [
      'In modern cities, almost every warm indoor place expects you to buy a coffee, a meal, or a movie ticket just to sit down for an hour.',
      'Neighborhood public libraries are a rare, wonderful exception. Students, retirees, remote workers, and parents with young children can all read, study, or stay warm indoors completely free of charge.',
      'Beyond lending printed books, today’s libraries offer free Wi-Fi, quiet study rooms, digital audiobooks, and weekly conversation clubs where newcomers make friends.',
    ],
    [
      ['exception', '/ɪkˈsep.ʃən/', 'noun', 'Something different from the usual rule.', 'Public libraries are a generous exception to paid indoor spaces.'],
      ['retiree', '/rɪˌtaɪəˈriː/', 'noun', 'A person who has stopped working after reaching retirement age.', 'Many retirees read morning newspapers near the sunlit window.'],
      ['free of charge', '/friː əv tʃɑːrdʒ/', 'phrase', 'Costing no money at all.', 'All community reading rooms are open free of charge.'],
      ['newcomer', '/ˈnjuː.kʌm.ər/', 'noun', 'Someone who has recently arrived in a place.', 'Conversation clubs help newcomers feel at home quickly.'],
    ],
    [
      ['What makes public libraries unusual in modern cities?', ['You can sit, read, and stay warm without buying anything', 'They only sell expensive coffee', 'They open only at midnight', 'They charge entry fees'], 0, 'Paragraphs 1–2 contrast libraries with commercial indoor spots.'],
      ['Who uses neighborhood libraries according to paragraph 2?', ['Students, retirees, remote workers, and parents', 'Only university professors', 'Only tourists', 'Only book authors'], 0, 'Paragraph 2 lists all four groups.'],
      ['Which extra modern services do libraries provide?', ['Free Wi-Fi, study rooms, audiobooks, and clubs', 'Car rentals', 'Hotel rooms', 'Airline tickets'], 0, 'Paragraph 3 enumerates these modern civic offerings.'],
      ['How do weekly conversation clubs help newcomers?', ['They help them make friends in town', 'They give out plane passes', 'They sell furniture', 'They silence visitors'], 0, 'Paragraph 3 notes clubs help newcomers make friends.'],
    ],
  ],
  [
    'read-mr-b07', 'The Simple Secret to Cooking Crisp Roasted Vegetables', 'A2', 'Food & Cooking', 2,
    [
      'Many home cooks wonder why restaurant roasted carrots and broccoli turn sweet and crisp while home trays sometimes come out soft and soggy.',
      'The answer usually comes down to spacing and oven heat. When vegetables pile on top of each other, trapped steam cooks them soft instead of browning their edges.',
      'Spread chopped pieces in a single flat layer with a light coat of olive oil and a pinch of salt, then roast hot at two hundred degrees until the corners turn golden brown.',
    ],
    [
      ['soggy', '/ˈsɒɡ.i/', 'adj', 'Unpleasantly wet and soft.', 'Crowding the tray traps steam and makes vegetables soggy.'],
      ['steam', '/stiːm/', 'noun', 'Hot water vapor rising from cooking food.', 'Leave room between carrots so steam can escape easily.'],
      ['pinch', '/pɪntʃ/', 'noun', 'A tiny amount held between thumb and finger.', 'Finish the roasted tray with a pinch of flaky sea salt.'],
      ['golden brown', '/ˌɡoʊl.dən ˈbraʊn/', 'phrase', 'Lightly toasted to a warm, appetizing color.', 'Bake until the potato edges turn crisp and golden brown.'],
    ],
    [
      ['Why do home-roasted vegetables often turn soggy?', ['Piling them together traps steam', 'Using olive oil', 'Washing them first', 'Using a large oven'], 0, 'Paragraph 2 explains crowded trays trap steam instead of browning.'],
      ['How should chopped pieces be arranged on the baking tray?', ['In one single flat layer', 'Stacked three layers high', 'Inside a closed jar', 'Frozen together'], 0, 'Paragraph 3 specifies a single flat layer.'],
      ['What oven temperature does paragraph 3 suggest?', ['Two hundred degrees', 'Fifty degrees', 'Ninety degrees', 'Cold air only'], 0, 'Paragraph 3 recommends roasting hot at two hundred degrees.'],
      ['What visual cue shows the vegetables are ready?', ['The corners turn golden brown', 'The tray fills with water', 'The carrots stay cold', 'The salt disappears'], 0, 'Paragraph 3 notes golden-brown corners.'],
    ],
  ],
  [
    'read-mr-b08', 'Why Charging Your Phone in the Hallway Improves Sleep', 'A2', 'Well-Being', 2,
    [
      'Keeping a glowing smartphone on your bedside table seems convenient when you use it as a morning alarm. Unfortunately, late-night notifications and quick scrolling easily steal an hour of restful sleep.',
      'Buying a simple ten-dollar bedside alarm clock lets you plug your phone into a hallway outlet before brushing your teeth.',
      'Within one week, most people fall asleep faster, stop waking up to bright news alerts, and enjoy a calmer, unhurried first thirty minutes each morning.',
    ],
    [
      ['bedside table', '/ˈbed.saɪd ˈteɪ.bəl/', 'noun', 'A small table placed right beside a bed.', 'Only a lamp and a paperback novel sit on her bedside table.'],
      ['convenient', '/kənˈviː.ni.ənt/', 'adj', 'Easy and practical to use.', 'Using a phone alarm feels convenient but hurts sleep.'],
      ['outlet', '/ˈaʊt.let/', 'noun', 'A wall socket where electrical plugs connect.', 'He plugged his charger into the hallway wall outlet.'],
      ['unhurried', '/ʌnˈhʌr.id/', 'adj', 'Relaxed and done without rushing.', 'Unhurried mornings start with quiet coffee instead of headlines.'],
    ],
    [
      ['Why do most people keep their phone beside their bed?', ['To use it as a morning alarm', 'Because hallways have no walls', 'To heat the pillow', 'To listen to sirens'], 0, 'Paragraph 1 notes using it as an alarm feels convenient.'],
      ['What cheap item solves the problem?', ['A simple ten-dollar bedside alarm clock', 'A second smartphone', 'A larger television', 'A bright floodlight'], 0, 'Paragraph 2 recommends a simple bedside alarm clock.'],
      ['Where should the phone charge overnight?', ['In a hallway outlet', 'Under the pillow', 'Inside the fridge', 'On the balcony'], 0, 'Paragraph 2 suggests plugging it into a hallway outlet.'],
      ['What changes within one week for most people?', ['Faster sleep and calmer first thirty minutes', 'Missing work daily', 'Losing all contacts', 'Waking at three AM'], 0, 'Paragraph 3 cites faster sleep and unhurried mornings.'],
    ],
  ],
  [
    'read-mr-b09', 'A Closer Look at Thursday Night Fridge Resets', 'A2', 'Smart Living', 3,
    [
      'Almost every household throws away forgotten herbs, wrinkling peppers, or half-empty jars tucked behind larger boxes in the refrigerator.',
      'A practical habit called a Thursday fridge reset takes only twenty minutes before weekend grocery shopping. You pull out anything getting soft and turn it into that evening’s hot soup, stir-fry, or baked egg frittata.',
      'Not only does this quick routine cut food waste and lower monthly bills, it also clears space so fresh Saturday market produce stays neatly visible all week.',
    ],
    [
      ['tuck', '/tʌk/', 'verb', 'To push or place neatly into a small hidden spot.', 'Old jars often get tucked behind milk cartons and forgotten.'],
      ['produce', '/ˈprɒd.juːs/', 'noun', 'Fresh fruits and vegetables grown on farms.', 'Saturday market produce tastes bright and crisp.'],
      ['frittata', '/frɪˈtɑː.tə/', 'noun', 'A savory Italian baked egg dish mixed with vegetables.', 'We tossed spinach and peppers into a warm baked frittata.'],
      ['visible', '/ˈvɪz.ə.bəl/', 'adj', 'Easy to see clearly.', 'Keeping berries visible at eye level ensures we eat them.'],
    ],
    [
      ['Where does most household produce get forgotten?', ['Tucked behind larger items in the fridge', 'On the dining chair', 'In the mailbox', 'At the train station'], 0, 'Paragraph 1 explains items get tucked behind larger boxes.'],
      ['How long does a Thursday fridge reset take?', ['Only twenty minutes', 'Three full hours', 'All weekend', 'Two seconds'], 0, 'Paragraph 2 states it takes twenty minutes.'],
      ['What dishes are suggested for using softening vegetables?', ['Soup, stir-fry, or baked frittata', 'Ice cream and cake', 'Cold cereal', 'Dry toast'], 0, 'Paragraph 2 names soup, stir-fry, and baked egg frittata.'],
      ['What extra benefit helps Saturday shopping?', ['Fresh market produce stays neatly visible', 'You buy twice as much', 'You stop cooking', 'The fridge turns colder'], 0, 'Paragraph 3 highlights clearing space so fresh produce stays visible.'],
    ],
  ],
  [
    'read-mr-b10', 'How Handwritten Notes Keep Independent Bookshops Alive', 'A2', 'Culture & Reading', 3,
    [
      'Step inside a small independent bookshop and you will notice something algorithms rarely recreate: tiny paper cards taped right beneath wooden shelves.',
      'On each card, a bookseller writes three honest sentences in ink explaining why a quiet memoir, history book, or translated mystery moved them. Instead of pushing only loud bestsellers, staff share hidden gems.',
      'Readers love trusting a real neighbor’s taste, which turns picking out a weekend novel into a warm personal conversation rather than endless scrolling.',
    ],
    [
      ['bookseller', '/ˈbʊkˌsel.ər/', 'noun', 'A person who runs or works in a bookstore.', 'The friendly bookseller recommended two short travel essays.'],
      ['memoir', '/ˈmem.wɑːr/', 'noun', 'A book written by someone about their own life memories.', 'She enjoyed a quiet memoir about coastal cooking.'],
      ['hidden gem', '/ˌhɪd.ən ˈdʒem/', 'phrase', 'Something wonderful that few people know about.', 'Small bookshops specialize in surfacing literary hidden gems.'],
      ['scroll', '/skroʊl/', 'verb', 'To move continuously through digital screens.', 'Browsing wooden shelves feels calmer than scrolling lists.'],
    ],
    [
      ['What special touch do independent bookshops tape beneath shelves?', ['Short handwritten staff recommendation cards', 'Price coupons only', 'Weather forecasts', 'Bus maps'], 0, 'Paragraph 1–2 describe tiny handwritten cards written in ink.'],
      ['How long is each staff note usually?', ['About three honest sentences', 'Ten full chapters', 'One single letter', 'Fifty pages'], 0, 'Paragraph 2 mentions three honest sentences.'],
      ['What kinds of books do staff notes often spotlight?', ['Quiet memoirs, history, and translated mysteries', 'Only loud bestsellers', 'Only blank notebooks', 'Phone directories'], 0, 'Paragraph 2 lists memoirs, history, and translated mysteries.'],
      ['How do staff notes change the experience of buying a book?', ['They make it feel like a warm personal conversation', 'They make books heavier', 'They slow checkout lines', 'They ban paperbacks'], 0, 'Paragraph 3 highlights warm personal conversation.'],
    ],
  ],
  [
    'read-mr-b11', 'Why Five Minutes of Morning Sunlight Wakes Up Your Brain', 'A2', 'Science & Health', 3,
    [
      'Reaching for a third cup of coffee at nine o’clock is not always the smartest way to shake off morning grogginess. Your eyes actually respond even faster to natural outdoor daylight.',
      'Stepping onto a balcony or walking around the block for five minutes sends a clear daytime signal to your internal clock, even when the sky looks lightly cloudy.',
      'That brief outdoor signal boosts morning alertness right away and quietly helps your body feel naturally sleepy again fourteen hours later at bedtime.',
    ],
    [
      ['grogginess', '/ˈɡrɒɡ.i.nəs/', 'noun', 'A sleepy, slow, foggy feeling after waking up.', 'Cool morning air clears grogginess faster than extra caffeine.'],
      ['internal clock', '/ɪnˈtɜːr.nəl klɒk/', 'phrase', 'The body’s natural daily cycle of sleep and wakefulness.', 'Morning daylight resets your internal clock every day.'],
      ['alertness', '/əˈlɜːrt.nəs/', 'noun', 'The state of being wide awake and sharply focused.', 'A short walk boosts alertness before work begins.'],
      ['cloudy', '/ˈklaʊ.di/', 'adj', 'Covered with clouds rather than bright direct sun.', 'Outdoor light still helps even on cool cloudy mornings.'],
    ],
    [
      ['What wakes up the brain even faster than extra coffee?', ['Natural outdoor daylight', 'Sitting in a dark room', 'Skipping breakfast', 'Checking emails in bed'], 0, 'Paragraph 1 notes eyes respond faster to natural outdoor daylight.'],
      ['How many minutes outdoors are enough to send a daytime signal?', ['Five minutes', 'Three hours', 'Forty-five minutes minimum', 'Zero minutes'], 0, 'Paragraph 2 specifies five minutes on a balcony or around the block.'],
      ['Does morning daylight still work when the sky is cloudy?', ['Yes, even lightly cloudy outdoor light works', 'No, only desert heat works', 'Only in July', 'Never'], 0, 'Paragraph 2 explicitly mentions lightly cloudy skies.'],
      ['What evening benefit does morning sunlight provide?', ['Helps the body feel naturally sleepy at bedtime', 'Keeps you awake at midnight', 'Stops dreams', 'Replaces dinner'], 0, 'Paragraph 3 notes it helps natural sleepiness fourteen hours later.'],
    ],
  ],
  [
    'read-mr-b12', 'How to Ask Polite Questions at a Foreign Train Station', 'A2', 'Travel English', 2,
    [
      'Busy international rail stations can feel intimidating when announcements echo quickly and departure boards change platforms at the last minute.',
      'Using one calm polite opener—such as "Excuse me, could you point me toward Platform nine?"—immediately relaxes the interaction. Speaking slightly slower and naming your destination city avoids confusion.',
      'Always double-check whether your coach sits near the front or back of the train by pointing at your ticket, and thank staff warmly before heading to the escalator.',
    ],
    [
      ['intimidating', '/ɪnˈtɪm.ɪ.deɪ.tɪŋ/', 'adj', 'Making you feel slightly nervous or overwhelmed.', 'Huge rail halls look intimidating at first glance.'],
      ['departure board', '/dɪˈpɑːr.tʃər bɔːrd/', 'noun', 'The large screen listing train times and platform numbers.', 'Check the departure board ten minutes before boarding.'],
      ['coach', '/koʊtʃ/', 'noun', 'One passenger carriage of a train.', 'Our reserved seats are inside Coach C near the front.'],
      ['double-check', '/ˌdʌb.əl ˈtʃek/', 'verb', 'To check a detail a second time to be certain.', 'Always double-check your platform number before running.'],
    ],
    [
      ['Why can large international rail stations feel intimidating?', ['Echoing announcements and last-minute platform changes', 'Trains have no windows', 'Tickets have no numbers', 'Staff never speak'], 0, 'Paragraph 1 mentions echoing announcements and platform changes.'],
      ['What helps relax a quick question to station staff?', ['Using a calm polite opener and naming your destination', 'Shouting rapidly', 'Waving luggage', 'Standing silently'], 0, 'Paragraph 2 recommends a calm polite opener and clear destination.'],
      ['Why should you check where your coach sits?', ['To know whether to walk toward the front or back', 'To buy a new suitcase', 'To change cities', 'To tip the driver'], 0, 'Paragraph 3 advises checking front vs. back coach position.'],
      ['What simple gesture helps prevent misunderstanding?', ['Pointing cleanly at your ticket', 'Hiding your ticket', 'Speaking twice as fast', 'Leaving the station'], 0, 'Paragraph 3 notes pointing at your ticket.'],
    ],
  ],
  [
    'read-mr-b13', 'Why Learning Basic Clothing Repairs Saves Real Money', 'A2', 'Practical Craft', 3,
    [
      'A loose coat button or a tiny seam opening often sends an otherwise sturdy jacket straight to the back of a closet for years.',
      'Learning three basic hand-sewing stitches takes less than half an hour online and needs only a needle, dark thread, and small scissors stored in a pocket tin.',
      'Fixing small tears promptly doubles the life of favorite shirts and wool sweaters while giving you the quiet pride of caring for things you already own.',
    ],
    [
      ['seam', '/siːm/', 'noun', 'The stitched line where two pieces of fabric join.', 'A five-minute stitch neatly closed the small sleeve seam.'],
      ['stitch', '/stɪtʃ/', 'noun', 'One single loop of thread passed through cloth with a needle.', 'Simple running stitches hold loose hems firmly.'],
      ['promptly', '/ˈprɒmpt.li/', 'adv', 'Quickly without delaying.', 'Mending tiny holes promptly stops them from spreading.'],
      ['pride', '/praɪd/', 'noun', 'A quiet satisfied feeling from doing something well.', 'Repairing your own wool coat brings genuine pride.'],
    ],
    [
      ['What minor problem often sends good clothes to the back of a closet?', ['A loose button or tiny seam opening', 'Washing them once', 'Hanging them neatly', 'Wearing them outdoors'], 0, 'Paragraph 1 names a loose button or tiny seam opening.'],
      ['How long does learning three basic stitches take?', ['Less than half an hour', 'Six months of college', 'Two full weeks', 'Ten years'], 0, 'Paragraph 2 says less than half an hour.'],
      ['What simple items belong in a repair tin?', ['A needle, thread, and small scissors', 'A heavy drill', 'Three irons', 'Glue bottles'], 0, 'Paragraph 2 lists needle, thread, and small scissors.'],
      ['How does prompt repair affect favorite clothes?', ['It doubles their life', 'It shrinks them', 'It ruins the color', 'It makes them heavier'], 0, 'Paragraph 3 notes fixing tears promptly doubles garment life.'],
    ],
  ],
  [
    'read-mr-b14', 'What Makes a Neighborhood Farmers Market Worth Waking Early For', 'A2', 'Food & Community', 2,
    [
      'Setting an alarm for eight o’clock on Saturday sounds tough after a tiring workweek, yet early birds at open-air farmers markets get the best reward.',
      'Growers set out crates of sun-ripened tomatoes, crisp greens, and warm seeded loaves before midday heat softens delicate leaves. You can ask farmers directly which peaches are sweetest tonight.',
      'Walking home with a heavy cloth tote bag and a paper cup of hot coffee turns a routine grocery errand into the brightest hour of the weekend.',
    ],
    [
      ['early bird', '/ˌɜːr.li ˈbɜːrd/', 'phrase', 'Someone who wakes up or arrives early.', 'Early birds at the market get the warmest sourdough loaves.'],
      ['crate', '/kreɪt/', 'noun', 'A sturdy wooden or plastic box for carrying produce.', 'Wooden crates overflowed with ripe peaches and mint.'],
      ['delicate', '/ˈdel.ɪ.kət/', 'adj', 'Easily damaged by heat or rough handling.', 'Buy delicate salad leaves early before afternoon sun hits.'],
      ['errand', '/ˈer.ənd/', 'noun', 'A short routine trip to buy or do something practical.', 'Farmers markets turn weekly errands into a pleasure.'],
    ],
    [
      ['Why is arriving early at a farmers market rewarding?', ['Produce is freshest before midday heat softens leaves', 'Everything is closed later', 'Prices double at nine', 'Only coffee is sold'], 0, 'Paragraph 2 explains early arrival avoids midday heat.'],
      ['Who can shoppers ask about which fruit is ripest?', ['The growers directly', 'Bus drivers', 'Bank clerks', 'Tour guides'], 0, 'Paragraph 2 notes asking farmers directly.'],
      ['What do shoppers typically carry produce home in?', ['A sturdy cloth tote bag', 'A metal suitcase', 'Glass bowls', 'Briefcases'], 0, 'Paragraph 3 mentions a cloth tote bag.'],
      ['How does the passage describe the overall feeling of the visit?', ['The brightest hour of the weekend', 'A stressful chore', 'A noisy traffic jam', 'A wasted morning'], 0, 'Paragraph 3 calls it the brightest hour of the weekend.'],
    ],
  ],
  [
    'read-mr-b15', 'Why Drinking Water Before Your Morning Coffee Matters', 'A2', 'Everyday Health', 2,
    [
      'While you sleep for seven or eight hours, your body quietly loses water with every slow breath. Waking up slightly dehydrated is completely normal—and often explains that foggy early-morning yawn.',
      'Drinking one tall glass of plain room-temperature water before turning on the coffee maker wakes up your digestion gently without a sudden caffeine jolt.',
      'Leaving an empty glass beside the kettle each night makes the habit effortless: you pour, sip, and then enjoy your morning brew feeling noticeably clearer.',
    ],
    [
      ['dehydrated', '/ˌdiː.haɪˈdreɪ.tɪd/', 'adj', 'Lacking enough water in the body.', 'Even mild dehydration makes mornings feel sluggish.'],
      ['digestion', '/daɪˈdʒes.tʃən/', 'noun', 'The body’s process of breaking down food and drink.', 'Room-temperature water wakes digestion gently.'],
      ['jolt', '/dʒoʊlt/', 'noun', 'A sudden sharp burst or shock of energy.', 'Hydrating first softens the sudden caffeine jolt.'],
      ['effortless', '/ˈef.ərt.ləs/', 'adj', 'Requiring almost no conscious effort.', 'Visual cues make healthy habits almost effortless.'],
    ],
    [
      ['Why do most people wake up mildly dehydrated?', ['The body loses water overnight through breathing', 'Coffee evaporates', 'Beds are too soft', 'Alarms ring loudly'], 0, 'Paragraph 1 explains water loss during seven to eight hours of sleep.'],
      ['What kind of water does paragraph 2 suggest drinking first?', ['A tall glass of plain room-temperature water', 'Icy soda', 'Salty broth', 'Sweet juice'], 0, 'Paragraph 2 specifies plain room-temperature water.'],
      ['What simple cue makes the habit easy to remember?', ['Leaving an empty glass beside the kettle at night', 'Setting six alarms', 'Writing a five-page note', 'Hiding the coffee'], 0, 'Paragraph 3 recommends placing an empty glass by the kettle.'],
      ['Does the article tell readers to quit coffee?', ['No, enjoy coffee right after hydrating', 'Yes, ban all coffee forever', 'Drink only at midnight', 'Switch to cold milk only'], 0, 'Paragraph 3 says you enjoy your brew right afterward.'],
    ],
  ],
  [
    'read-mr-b16', 'Packing Smart Layers for Unpredictable Autumn Travel', 'A2', 'Travel Tips', 3,
    [
      'October trips across coastal and European cities are famous for four seasons in one day: crisp sunshine at nine, breezy clouds at noon, and light rain by dinner.',
      'Instead of packing one thick winter parka that takes up half your bag, build three light layers: a breathable cotton shirt, a warm wool sweater, and a packable waterproof shell.',
      'Layering lets you adjust effortlessly as you move between chilly train platforms, sunny café terraces, and warm indoor museums without carrying extra weight.',
    ],
    [
      ['unpredictable', '/ˌʌn.prɪˈdɪk.tə.bəl/', 'adj', 'Changing suddenly in ways hard to forecast.', 'Autumn coastal weather can be wonderfully unpredictable.'],
      ['breathable', '/ˈbriː.ðə.bəl/', 'adj', 'Allowing air to pass through fabric comfortably.', 'Choose breathable cotton or merino wool for long travel days.'],
      ['packable', '/ˈpæk.ə.bəl/', 'adj', 'Easy to fold tightly into a small pouch or bag.', 'A packable rain shell fits neatly inside any daypack.'],
      ['adjust', '/əˈdʒʌst/', 'verb', 'To change slightly to fit new conditions.', 'Light layers let you adjust quickly as temperatures drop.'],
    ],
    [
      ['Why can October city travel feel tricky to pack for?', ['Weather shifts rapidly from sun to breeze and rain', 'Airports ban coats', 'Museums have no roofs', 'Trains stop running'], 0, 'Paragraph 1 describes four seasons in one day.'],
      ['What problem does one bulky winter parka create?', ['It fills half your bag and lacks flexibility', 'It weighs nothing', 'It attracts rain', 'It costs less'], 0, 'Paragraph 2 notes a thick parka takes up half the bag.'],
      ['What are the three recommended layers?', ['Cotton shirt, wool sweater, and packable waterproof shell', 'Three heavy parkas', 'Only two scarves', 'Shorts and sandals'], 0, 'Paragraph 2 lists all three light layers.'],
      ['Where does layering help most during the day?', ['Moving between cool platforms, sunny terraces, and warm museums', 'Sleeping on beaches', 'Swimming indoors', 'Driving trucks'], 0, 'Paragraph 3 gives those exact transitions.'],
    ],
  ],
  [
    'read-mr-b17', 'How a Short Walk After Lunch Sharpens Afternoon Energy', 'A2', 'Workplace Wellness', 2,
    [
      'Many office and remote workers hit an invisible wall around two-thirty in the afternoon, staring at the same email line three times without absorbing a word.',
      'Rather than grabbing a sugary snack, try stepping outside for a relaxed twelve-minute walk right after lunch. Gentle movement steadies blood sugar and sends fresh oxygen straight to your brain.',
      'Leaving your phone tucked inside your pocket lets your eyes rest on distant trees and rooftops, so you return to your desk awake and ready to finish the day cleanly.',
    ],
    [
      ['hit a wall', '/hɪt ə wɔːl/', 'phrase', 'To suddenly feel completely out of energy or focus.', 'I usually hit a wall at two-thirty if I sit nonstop.'],
      ['absorb', '/əbˈzɔːrb/', 'verb', 'To take in and understand information.', 'Tired minds struggle to absorb dense spreadsheets.'],
      ['steady', '/ˈsted.i/', 'verb', 'To keep calm and balanced without sudden drops.', 'A brief post-lunch stroll helps steady energy smoothly.'],
      ['distant', '/ˈdɪs.tənt/', 'adj', 'Far away in space.', 'Looking at distant rooftops relaxes screen-tired eyes.'],
    ],
    [
      ['When do many workers feel an afternoon energy dip?', ['Around two-thirty in the afternoon', 'At six in the morning', 'At midnight', 'Only on Sundays'], 0, 'Paragraph 1 pinpoints two-thirty PM.'],
      ['How long is the suggested post-lunch walk?', ['About twelve minutes', 'Ninety minutes', 'Two hours', 'Ten seconds'], 0, 'Paragraph 2 recommends a relaxed twelve-minute walk.'],
      ['How does gentle walking help the body physically?', ['Steadies blood sugar and boosts fresh oxygen', 'Replaces lunch', 'Causes drowsiness', 'Raises stress'], 0, 'Paragraph 2 mentions steady blood sugar and oxygen.'],
      ['Why should your phone stay in your pocket during the walk?', ['So eyes can rest on distant trees and rooftops', 'Because streets have no signal', 'To save battery only', 'To lose steps'], 0, 'Paragraph 3 explains letting screen-tired eyes rest on distant sights.'],
    ],
  ],
  [
    'read-mr-b18', 'Discovering Free Public Botanical Conservatories in Winter', 'A2', 'City Leisure', 3,
    [
      'When gray January rain keeps parks muddy and bare, many cities hide a warm tropical secret behind century-old glass doors: a free public botanical conservatory.',
      'Step inside and humid air smelling of cedar, ferns, and lemon blossoms instantly warms your coat. Tall palm fronds arch overhead while quiet stone benches sit beside trickling koi ponds.',
      'Bring a pocket notebook or an easy novel on a rainy Sunday morning, and you get an hour of summer calm without ever buying a plane ticket.',
    ],
    [
      ['conservatory', '/kənˈsɜːr.və.tɔːr.i/', 'noun', 'A large glass greenhouse where plants grow year-round.', 'The glass conservatory stays bright and warm all January.'],
      ['humid', '/ˈhjuː.mɪd/', 'adj', 'Warm and pleasantly moist in the air.', 'Tropical ferns thrive inside the humid glass hall.'],
      ['frond', '/frɒnd/', 'noun', 'A large divided leaf of a palm or fern.', 'Sunlight filtered softly through tall green palm fronds.'],
      ['trickling', '/ˈtrɪk.lɪŋ/', 'adj', 'Flowing softly in a gentle thin stream.', 'The sound of trickling water calmed the entire hall.'],
    ],
    [
      ['When are public glass conservatories especially refreshing to visit?', ['On gray, rainy January days', 'Only during heatwaves', 'At three in the morning', 'Never'], 0, 'Paragraph 1 contrasts gray January rain with warm glass halls.'],
      ['What scents greet visitors stepping inside?', ['Cedar, ferns, and lemon blossoms', 'Gasoline and asphalt', 'Cold snow', 'Paint fumes'], 0, 'Paragraph 2 lists cedar, ferns, and lemon blossoms.'],
      ['How much does entry usually cost in the passage?', ['It is completely free', 'Fifty euros per hour', 'A flight ticket', 'Annual membership only'], 0, 'Paragraph 1 specifies a free public conservatory.'],
      ['What calm activity does paragraph 3 suggest bringing?', ['A pocket notebook or an easy novel', 'A loud speaker', 'A bicycle', 'Camping tents'], 0, 'Paragraph 3 suggests a pocket notebook or novel.'],
    ],
  ],
  [
    'read-mr-b19', 'Why Asking Friendly Neighbors for Local Tips Beats Guidebooks', 'A2', 'Travel & Culture', 2,
    [
      'Glossy travel guidebooks are helpful for opening hours and museum maps, yet they often send every visitor on the planet to the exact same three crowded cafés.',
      'Striking up a polite two-minute chat with a local baker, bookseller, or guesthouse host almost always unlocks quieter treasures just two streets away.',
      'Ask one specific question—like "Where do you grab lunch on a rainy Tuesday?"—and you will discover warm family kitchens that never appear on top-ten tourist lists.',
    ],
    [
      ['glossy', '/ˈɡlɒs.i/', 'adj', 'Printed on smooth, shiny paper.', 'Glossy guidebooks rarely mention tiny corner eateries.'],
      ['strike up', '/straɪk ʌp/', 'phrase', 'To start a friendly conversation naturally.', 'She struck up a warm chat with the corner baker.'],
      ['treasure', '/ˈtreʒ.ər/', 'noun', 'Something rare, special, and deeply appreciated.', 'The quiet garden café was a real neighborhood treasure.'],
      ['specific', '/spəˈsɪf.ɪk/', 'adj', 'Clear and exact rather than vague.', 'Asking a specific question earns much better local advice.'],
    ],
    [
      ['What limitation do popular travel guidebooks often have?', ['They send everyone to the same crowded cafés', 'They have no maps', 'They contain no words', 'They are unreadable'], 0, 'Paragraph 1 points out crowded repeat recommendations.'],
      ['Who often gives the finest local dining tips?', ['Bakers, booksellers, and guesthouse hosts', 'Airport billboards', 'Empty buses', 'Hotel vending machines'], 0, 'Paragraph 2 lists local bakers, booksellers, and hosts.'],
      ['What kind of question earns the best answer?', ['A specific everyday question like rainy Tuesday lunch', 'A vague "what is good?"', 'Asking for free food', 'Reading a list aloud'], 0, 'Paragraph 3 suggests one specific question.'],
      ['Where are those quieter spots often located?', ['Just two streets away from tourist hubs', 'In another country', 'Inside airports', 'Under highways'], 0, 'Paragraph 2 notes just two streets away.'],
    ],
  ],
  [
    'read-mr-b20', 'How Keeping a Spare Umbrella by the Door Saves Wet Mornings', 'A2', 'Everyday Life', 2,
    [
      'Few small frustrations spoil a morning commute faster than stepping outside into unexpected drizzle while wearing nice work shoes and realizing your umbrella sits at the office.',
      'A tiny hallway station right beside the front door fixes this for good: one compact hook for keys, a small tray for your transit card, and a slim umbrella stand tucked behind the door.',
      'Spending sixty seconds resetting that spot each evening turns rushed searches into calm exits, rain or shine.',
    ],
    [
      ['drizzle', '/ˈdrɪz.əl/', 'noun', 'Light, steady fine rain.', 'A light gray drizzle fell across the cobblestones.'],
      ['spoil', '/spɔɪl/', 'verb', 'To ruin the pleasant quality of something.', 'Wet socks can easily spoil a morning walk.'],
      ['slim', '/slɪm/', 'adj', 'Narrow and neatly compact.', 'A slim ceramic stand fits easily behind narrow doors.'],
      ['rain or shine', '/reɪn ɔːr ʃaɪn/', 'phrase', 'No matter what the weather is like.', 'Our Saturday market opens at seven, rain or shine.'],
    ],
    [
      ['What common morning annoyance does paragraph 1 describe?', ['Stepping into surprise drizzle without an umbrella', 'Eating warm toast', 'Catching an early train', 'Reading a newspaper'], 0, 'Paragraph 1 cites stepping into unexpected drizzle.'],
      ['What three items belong at a small front-door station?', ['Key hook, transit-card tray, and slim umbrella stand', 'A dining table and sofa', 'Three bicycles', 'A washing machine'], 0, 'Paragraph 2 lists those three items.'],
      ['How long does resetting the hallway spot take each evening?', ['Sixty seconds', 'Forty minutes', 'Two hours', 'All Sunday'], 0, 'Paragraph 3 states sixty seconds.'],
      ['What does the phrase "rain or shine" mean?', ['Regardless of the weather', 'Only in summer', 'Never outdoors', 'Only at noon'], 0, 'It means in all weather conditions.'],
    ],
  ],
  [
    'read-mr-b21', 'Why Short Daily English Practice Beats Weekend Cramming', 'A2', 'Learning Habits', 3,
    [
      'Many busy adults skip English practice from Monday to Friday and then try to memorize eighty vocabulary words in one exhausting Sunday afternoon session.',
      'Memory science shows that brains remember far more when learning arrives in small, repeated visits. Fifteen relaxed minutes over morning coffee gives your mind time to connect new phrases while you sleep.',
      'Over a single month, fifteen daily minutes adds up to seven and a half calm hours—building real spoken ease without ever feeling like dull homework.',
    ],
    [
      ['cramming', '/ˈkræm.ɪŋ/', 'noun', 'Trying to force lots of study into one hurried session.', 'Weekend cramming feels busy yet fades fast by Wednesday.'],
      ['repeated', '/rɪˈpiː.tɪd/', 'adj', 'Happening again and again over time.', 'Repeated short visits strengthen long-term memory.'],
      ['add up to', '/æd ʌp tuː/', 'phrase', 'To reach a surprising total over time.', 'Ten daily minutes add up to sixty hours a year.'],
      ['ease', '/iːz/', 'noun', 'Calm comfort and natural confidence.', 'Daily shadowing builds quiet ease in conversation.'],
    ],
    [
      ['What ineffective habit do many busy adults fall into?', ['Skipping weekdays and cramming on Sunday', 'Listening to short clips daily', 'Speaking with friends', 'Reading easy stories'], 0, 'Paragraph 1 describes weekday skips plus Sunday cramming.'],
      ['How many daily minutes does paragraph 2 recommend?', ['Fifteen relaxed minutes', 'Four straight hours', 'Two seconds', 'Ten hours'], 0, 'Paragraph 2 suggests fifteen relaxed minutes over coffee.'],
      ['What total do fifteen daily minutes reach over one month?', ['Seven and a half hours', 'Thirty minutes', 'One hour', 'Fifty hours'], 0, 'Paragraph 3 calculates seven and a half hours.'],
      ['Why does small daily practice work better for memory?', ['Sleep and repetition help the brain connect phrases', 'Books get shorter', 'Words disappear', 'Weekends have no hours'], 0, 'Paragraph 2 explains repeated visits plus sleep consolidate memory.'],
    ],
  ],
  [
    'read-mr-b22', 'How Warm Tea Rituals Slow Down Busy Afternoons', 'A2', 'Daily Culture', 2,
    [
      'Across cultures—from Turkish tulip glasses to Japanese clay teapots and British kitchen mugs—pausing mid-afternoon for hot tea does far more than quench thirst.',
      'Waiting three quiet minutes for the kettle to boil and leaves to steep forces your hands off the keyboard and gives your eyes a natural rest from bright monitors.',
      'Sharing a freshly poured pot with a coworker or neighbor opens space for easy laughter before diving back into the final stretch of the day.',
    ],
    [
      ['quench', '/kwentʃ/', 'verb', 'To satisfy thirst completely.', 'Cool water with lemon quickly quenches summer thirst.'],
      ['steep', '/stiːp/', 'verb', 'To soak tea leaves in hot water to release flavor.', 'Let loose black tea leaves steep for three minutes.'],
      ['monitor', '/ˈmɒn.ɪ.tər/', 'noun', 'A computer display screen.', 'Step away from your desk monitor once every hour.'],
      ['final stretch', '/ˌfaɪ.nəl ˈstretʃ/', 'phrase', 'The last part of a workday or journey.', 'A short break keeps energy steady for the final stretch.'],
    ],
    [
      ['Which tea traditions are mentioned in paragraph 1?', ['Turkish, Japanese, and British', 'Only Arctic camps', 'Only cafés', 'Only iced bottles'], 0, 'Paragraph 1 cites Turkish glasses, Japanese clay pots, and British mugs.'],
      ['How long does waiting for tea to steep typically take?', ['About three quiet minutes', 'Forty-five minutes', 'Two hours', 'Zero seconds'], 0, 'Paragraph 2 mentions three quiet minutes.'],
      ['What screen-related benefit does making tea offer?', ['Gives eyes a natural rest from bright monitors', 'Makes screens brighter', 'Speeds typing', 'Charges laptops'], 0, 'Paragraph 2 highlights resting eyes from monitors.'],
      ['What social benefit comes from sharing a pot of tea?', ['Opens space for easy laughter with coworkers or neighbors', 'Cancels all work', 'Creates noise', 'Delays trains'], 0, 'Paragraph 3 notes easy laughter before the final stretch.'],
    ],
  ],
  [
    'read-mr-b23', 'Renting City Bicycles Safely on Your First Visit', 'A2', 'Active Travel', 3,
    [
      'Exploring a flat coastal or canal city by bicycle lets you cover three times the ground of walking while still stopping freely at tiny bakeries and bridge viewpoints.',
      'Before pedaling away from a rental shop, spend sixty seconds checking three simple things: saddle height so your leg nearly straightens, firm hand brakes, and a clear bell for shared paths.',
      'Stick to painted bike lanes, signal turns early with your hand, and lock both the frame and front wheel whenever you pause for coffee.',
    ],
    [
      ['cover ground', '/ˈkʌv.ər ɡraʊnd/', 'phrase', 'To travel across a wide area.', 'Cycling lets visitors cover much more ground comfortably.'],
      ['brake', '/breɪk/', 'noun', 'The mechanism that slows or stops a bicycle.', 'Always squeeze both hand brakes before leaving the shop.'],
      ['signal', '/ˈsɪɡ.nəl/', 'verb', 'To show your intended turn clearly with your hand.', 'Signal early with your left arm before turning across a lane.'],
      ['frame', '/freɪm/', 'noun', 'The main metal body of a bicycle.', 'Thread the cable lock through the metal frame and rack.'],
    ],
    [
      ['What advantage does cycling offer over walking in flat cities?', ['Covers three times the ground while stopping freely', 'Costs more than flights', 'Prevents coffee breaks', 'Requires highways'], 0, 'Paragraph 1 notes covering three times the ground freely.'],
      ['Which three checks should riders do before leaving the shop?', ['Saddle height, hand brakes, and bell', 'Paint color, mirror, and horn', 'Bag weight and map', 'Weather only'], 0, 'Paragraph 2 lists saddle height, firm brakes, and bell.'],
      ['How should cyclists indicate turns on shared streets?', ['Signal early with their hand', 'Shout loudly', 'Stop suddenly', 'Wave helmets'], 0, 'Paragraph 3 advises signaling early with your hand.'],
      ['What two parts should you lock when parking?', ['Both the frame and front wheel', 'Only the bell', 'Only the basket', 'Only the saddle'], 0, 'Paragraph 3 specifies both frame and front wheel.'],
    ],
  ],
  [
    'read-mr-b24', 'Why Swapping Books With Neighbors Builds Warm Streets', 'A2', 'Community Life', 2,
    [
      'On quiet tree-lined sidewalks in hundreds of cities, tiny wooden cabinets on posts invite passersby to "Take a book, leave a book."',
      'What starts as a clever way to clear crowded bedroom shelves quickly becomes a cheerful neighborhood link. Parents drop off picture books, commuters share crisp mysteries, and retirees leave classic histories.',
      'Finding a friendly pencil note inside a front cover—"Loved this on a rainy Sunday!"—reminds busy city dwellers that warm neighbors live just doors away.',
    ],
    [
      ['passerby', '/ˌpɑː.sərˈbaɪ/', 'noun', 'A person who happens to walk past a place.', 'Smiling passersby often pause to browse the little book box.'],
      ['cabinet', '/ˈkæb.ɪ.nət/', 'noun', 'A small wooden cupboard with a glass or wood door.', 'A painted blue wooden cabinet holds thirty neighborhood books.'],
      ['front cover', '/frʌnt ˈkʌv.ər/', 'noun', 'The outside opening page of a book.', 'She tucked a warm thank-you bookmark inside the front cover.'],
      ['city dweller', '/ˈsɪt.i ˌdwel.ər/', 'phrase', 'Someone who lives in a city.', 'Little street libraries connect busy city dwellers warmly.'],
    ],
    [
      ['What simple rule sits on sidewalk book cabinets?', ['Take a book, leave a book', 'Pay ten euros per page', 'Keep doors locked', 'Return in one hour'], 0, 'Paragraph 1 quotes "Take a book, leave a book."'],
      ['What practical household problem do street book boxes help solve?', ['Clearing crowded bedroom bookshelves', 'Fixing leaks', 'Cooking dinner', 'Packing suitcases'], 0, 'Paragraph 2 mentions clearing crowded shelves.'],
      ['Who contributes books according to paragraph 2?', ['Parents, commuters, and retirees', 'Only shop owners', 'Only librarians', 'Only tourists'], 0, 'Paragraph 2 lists all three neighbor groups.'],
      ['What small surprise makes borrowed neighborhood books feel personal?', ['A friendly pencil note inside the front cover', 'A heavy padlock', 'Missing chapters', 'Blank pages'], 0, 'Paragraph 3 highlights a warm pencil note inside the cover.'],
    ],
  ],
];

export const MERIDIAN_BEGINNER_READINGS_A: ReadingPassage[] = ROWS.map(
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
