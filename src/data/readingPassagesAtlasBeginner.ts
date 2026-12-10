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
    'read-at-b01', 'Why Neighborhood Bakeries Still Open at Dawn', 'A2', 'Daily Culture', 3,
    [
      'Long before buses start rolling down quiet residential streets, small local bakeries already have warm ovens glowing. Bakers arrive around four in the morning to shape dough that rested slowly overnight.',
      'That patient fermentation gives sourdough bread its crisp crust and gentle flavor without needing commercial shortcuts. By seven o’clock, the scent of fresh loaves and roasted coffee drifts onto the pavement and greets early commuters.',
      'Even in cities filled with large supermarkets, neighbors keep returning to corner bakeries because knowing the person who baked your morning loaf makes an ordinary weekday feel warmer.',
    ],
    [
      ['dough', '/doʊ/', 'noun', 'A soft mixture of flour, water, and yeast used to bake bread.', 'She let the bread dough rest in a cool bowl overnight.'],
      ['crust', '/krʌst/', 'noun', 'The firm, crisp outer layer of baked bread.', 'Fresh loaves come out of the oven with a golden crust.'],
      ['pavement', '/ˈpeɪv.mənt/', 'noun', 'The paved path along a street where people walk (sidewalk).', 'Raindrops glistened on the stone pavement outside the shop.'],
      ['ordinary', '/ˈɔːr.dɪn.er.i/', 'adj', 'Normal, everyday, not special or unusual.', 'A kind greeting brightens even an ordinary Monday morning.'],
    ],
    [
      ['Around what time do local bakers usually arrive to start shaping dough?', ['At seven in the evening', 'Around four in the morning', 'Right after lunch', 'Only on weekends'], 1, 'Paragraph 1 states bakers arrive around four in the morning.'],
      ['What makes sourdough develop a crisp crust and gentle flavor?', ['Adding heavy sugar', 'Patient overnight fermentation', 'Freezing the loaves', 'Baking at low heat for ten minutes'], 1, 'Paragraph 2 explains that patient fermentation builds crust and flavor without shortcuts.'],
      ['Who first enjoys the scent of fresh loaves at seven o’clock?', ['Early commuters walking past', 'Late-night drivers', 'Factory inspectors', 'Tour buses only'], 0, 'Paragraph 2 notes the aroma drifts onto the pavement and greets early commuters.'],
      ['Why do residents keep visiting corner bakeries despite big supermarkets?', ['Supermarkets never sell bread', 'Personal warmth and craft brighten ordinary weekdays', 'Corner shops stay open at midnight', 'Loaves are always free'], 1, 'Paragraph 3 highlights personal connection and warmth.'],
    ],
  ],
  [
    'read-at-b02', 'Packing One Carry-On Bag for a Five-Day Trip', 'A2', 'Practical Travel', 3,
    [
      'Dragging a heavy suitcase up metro stairs can turn a joyful city break into an exhausting workout. Experienced travelers solve this problem by fitting everything for a five-day trip into one light cabin backpack.',
      'The secret is choosing three matching base colors—such as navy, cream, and charcoal—so every shirt works with every pair of trousers. Rolling soft clothes tightly instead of folding saves space and reduces deep wrinkles.',
      'Traveling light lets you skip long airport baggage belts, hop straight onto the city train, and keep both hands free for a coffee or a paper map.',
    ],
    [
      ['exhausting', '/ɪɡˈzɔː.stɪŋ/', 'adj', 'Making you feel extremely tired.', 'Carrying two giant suitcases through three transfers is exhausting.'],
      ['wrinkle', '/ˈrɪŋ.kəl/', 'noun', 'A small unwanted crease or fold in fabric.', 'Rolling cotton shirts neatly helps prevent wrinkles.'],
      ['baggage belt', '/ˈbæɡ.ɪdʒ belt/', 'noun', 'The moving conveyor where checked suitcases arrive at an airport.', 'With only a cabin bag, we walked straight past the baggage belt.'],
      ['cabin', '/ˈkæb.ɪn/', 'noun', 'The passenger seating area inside an aircraft.', 'Check your airline’s cabin bag size limit before packing.'],
    ],
    [
      ['What main problem does packing one carry-on bag solve?', ['Missing hotel breakfast', 'Exhausting travel with heavy suitcases on stairs', 'Forgetting your passport', 'Paying for train maps'], 1, 'Paragraph 1 notes heavy suitcases turn stairs and transfers into an exhausting workout.'],
      ['Why do seasoned travelers pick three matching base colors?', ['Airlines require dark colors', 'Every top matches every pair of trousers easily', 'Bright colors weigh more', 'Laundry costs less'], 1, 'Paragraph 2 explains that neutral matching colors let items mix easily.'],
      ['How does the article suggest packing soft clothes?', ['Hanging them separately', 'Rolling them tightly instead of folding', 'Stuffing them loosely on top', 'Buying new ones daily'], 1, 'Paragraph 2 recommends rolling soft clothes tightly to save space and prevent wrinkles.'],
      ['What advantage awaits you upon landing with only a carry-on?', ['A free hotel upgrade', 'Skipping baggage belts and boarding the city train immediately', 'Longer airport layovers', 'Extra checked luggage fees'], 1, 'Paragraph 3 highlights skipping baggage belts and boarding the city train quickly.'],
    ],
  ],
  [
    'read-at-b03', 'The Calm Power of a Twenty-Minute Evening Walk', 'A2', 'Health & Routine', 3,
    [
      'After eight hours staring at bright screens, many adults collapse onto the sofa hoping to rest, yet still feel restless inside. A short twenty-minute walk after dinner often restores energy much faster than scrolling on a phone.',
      'Gentle walking aids digestion, loosens tight shoulders, and lets your eyes focus on distant trees and streetlights instead of a close glass display. Leaving headphones at home—or playing one calm audio lesson—turns the stroll into a peaceful daily reset.',
      'Even better, stepping outside at dusk signals to your body that the workday is truly finished, making it easier to fall asleep deeply later that night.',
    ],
    [
      ['restless', '/ˈrest.ləs/', 'adj', 'Unable to relax or stay calm.', 'Staying indoors all day often makes people feel restless.'],
      ['digestion', '/daɪˈdʒes.tʃən/', 'noun', 'The body’s process of breaking down food.', 'A gentle twenty-minute walk after dinner supports digestion.'],
      ['stroll', '/stroʊl/', 'noun', 'A slow, relaxed walk taken for pleasure.', 'We took a quiet evening stroll along the canal.'],
      ['dusk', '/dʌsk/', 'noun', 'The soft twilight hour just after sunset.', 'Street lamps glowed gently across the square at dusk.'],
    ],
    [
      ['Why do many adults still feel restless after collapsing onto the sofa?', ['Dinner was too small', 'Screens keep the mind stimulated after eight hours of desk work', 'Sofas are always uncomfortable', 'Walking takes two hours'], 1, 'Paragraph 1 contrasts screen fatigue with a genuinely restorative walk.'],
      ['How does an evening walk help your eyes?', ['It lets them focus on distant objects rather than a close screen', 'It blocks all outdoor light', 'It replaces reading glasses', 'It speeds up phone scrolling'], 0, 'Paragraph 2 notes looking at distant trees and streetlights relaxes eye focus.'],
      ['What does the article suggest doing with headphones?', ['Blasting loud news alerts', 'Leaving them at home or listening to one calm audio lesson', 'Wearing two pairs', 'Buying expensive speakers'], 1, 'Paragraph 2 suggests quiet walking or one calm audio lesson.'],
      ['What sleep benefit does walking at dusk bring?', ['It makes you stay awake later', 'It signals that work is finished and promotes deeper sleep', 'It replaces an hour of sleep', 'It wakes up neighbors'], 1, 'Paragraph 3 explains that dusk walks mark the end of work and aid deeper sleep.'],
    ],
  ],
  [
    'read-at-b04', 'How Public Libraries Became Modern Workspaces', 'A2', 'Community Life', 3,
    [
      'Fifty years ago, people visited a public library mainly to borrow novels or look up facts in heavy encyclopedias. Today, neighborhood libraries serve a much wider role for adults of every age.',
      'Walk into a bright city library on a weekday morning and you will see freelance designers sketching beside retirees reading morning newspapers and language learners practicing quietly in study booths. Free Wi-Fi, clean power outlets, and calm silence make libraries welcoming without demanding a single purchase.',
      'Many branches even lend audiobooks, board games, and museum passes—proving that shared civic spaces grow more valuable in a busy digital world.',
    ],
    [
      ['encyclopedia', '/ɪnˌsaɪ.kləˈpiː.di.ə/', 'noun', 'A reference book series giving information on many subjects.', 'Before search engines, students checked printed encyclopedias.'],
      ['retiree', '/rɪˌtaɪəˈriː/', 'noun', 'A person who has finished their career and retired from work.', 'Several retirees meet at the library reading room every Tuesday.'],
      ['branch', '/bræntʃ/', 'noun', 'A local office or building belonging to a larger network.', 'Our neighborhood library branch opens at nine each morning.'],
      ['civic', '/ˈsɪv.ɪk/', 'adj', 'Relating to a city, community, or shared public life.', 'Parks and libraries are treasured civic spaces.'],
    ],
    [
      ['What was the main reason people visited libraries fifty years ago?', ['To borrow novels and consult encyclopedias', 'To buy espresso and pastries', 'To rent bicycles', 'To attend concerts'], 0, 'Paragraph 1 contrasts historic book/encyclopedia visits with modern uses.'],
      ['Who uses modern city libraries on weekday mornings?', ['Only elementary students', 'Freelancers, retirees, and adult learners sharing quiet space', 'Only full-time librarians', 'Tourists buying souvenirs'], 1, 'Paragraph 2 describes freelancers, retirees, and language learners together.'],
      ['Why do libraries feel uniquely welcoming compared with shops?', ['They stay open 24 hours', 'They offer light, Wi-Fi, and calm space without requiring a purchase', 'They serve free lunch', 'They play loud background music'], 1, 'Paragraph 2 emphasizes zero purchase pressure.'],
      ['Which unexpected items do many modern branches lend?', ['Cars and luggage', 'Audiobooks, board games, and museum passes', 'Fresh groceries', 'Hotel keys'], 1, 'Paragraph 3 lists audiobooks, board games, and museum passes.'],
    ],
  ],
  [
    'read-at-b05', 'Keeping Houseplants Alive in Small Apartments', 'A2', 'Home & Living', 3,
    [
      'Adding two or three green plants immediately softens a small city apartment, yet many beginners accidentally harm new plants by watering them far too often. Most indoor herbs and foliage actually prefer soil that dries slightly between waterings.',
      'Before reaching for the watering can, press one finger two centimeters into the potting soil. If it still feels cool and damp, wait another couple of days. Placing pots near indirect window light—rather than harsh midday sun—keeps leaves bright and healthy.',
      'Sturdy plants like snake plants, pothos, and rosemary forgive busy travel schedules while bringing calm natural color indoors all winter.',
    ],
    [
      ['foliage', '/ˈfoʊ.li.ɪdʒ/', 'noun', 'The green leaves of plants and trees collectively.', 'Rich green foliage brightens a plain white windowsill.'],
      ['damp', '/dæmp/', 'adj', 'Slightly wet or moist.', 'Wait to water the fern if the soil still feels damp.'],
      ['indirect', '/ˌɪn.dəˈrekt/', 'adj', 'Gentle light reflected into a room rather than shining straight down.', 'Most indoor ferns thrive in bright indirect light.'],
      ['sturdy', '/ˈstɜːr.di/', 'adj', 'Strong, resilient, and able to handle minor neglect.', 'Rosemary is a sturdy kitchen herb that survives busy weeks.'],
    ],
    [
      ['What is the most common mistake beginners make with apartment plants?', ['Giving them too little soil', 'Watering them far too often', 'Playing music near them', 'Using ceramic pots'], 1, 'Paragraph 1 notes many beginners harm plants by overwatering.'],
      ['How can you check whether a plant actually needs water?', ['Look at the calendar only', 'Press a finger two centimeters into the soil to feel for dampness', 'Weigh the pot every morning', 'Spray the leaves hourly'], 1, 'Paragraph 2 explains the simple finger soil check.'],
      ['What kind of light suits most indoor leaves best?', ['Harsh direct midday sun', 'Total dark closets', 'Bright indirect window light', 'Blue neon lamps'], 2, 'Paragraph 2 recommends indirect window light over harsh direct sun.'],
      ['Which plants are named as forgiving choices for busy schedules?', ['Orchids and roses', 'Snake plants, pothos, and rosemary', 'Cactus trees only', 'Tomatoes and corn'], 1, 'Paragraph 3 highlights snake plants, pothos, and rosemary.'],
    ],
  ],
  [
    'read-at-b06', 'Why Learning Five Words a Day Beats Fifty', 'A2', 'Study Habits', 3,
    [
      'When people feel excited to improve their English, they often write down fifty new words on Monday night—and forget forty-five of them by Thursday. The human brain builds durable language memory in small, repeated steps rather than giant bursts.',
      'Choosing just five practical words each morning lets you hear each pronunciation clearly, read one natural example sentence, and use at least two of them in a short note later that day. Because the load feels light, you rarely skip busy weekdays.',
      'Five words a day adds up to 150 active words every month and more than 1,800 words in a single calm year.',
    ],
    [
      ['durable', '/ˈdʊr.ə.bəl/', 'adj', 'Long-lasting and strong over time.', 'Daily review builds durable vocabulary recall.'],
      ['burst', '/bɜːrst/', 'noun', 'A short sudden period of intense activity.', 'Short intense bursts rarely beat calm daily routines.'],
      ['load', '/loʊd/', 'noun', 'The amount of work or study you carry at once.', 'Keeping your daily study load light prevents burnout.'],
      ['active', '/ˈæk.tɪv/', 'adj', 'Ready to use naturally when speaking or writing, not merely recognized.', 'Turning passive words into active speech takes real sentences.'],
    ],
    [
      ['What usually happens when learners try to memorize fifty words in one night?', ['They keep all fifty forever', 'They forget almost all of them within a few days', 'They finish B2 in a week', 'Their listening doubles overnight'], 1, 'Paragraph 1 notes learners often forget 45 out of 50 words by Thursday.'],
      ['What should you do with each of your five daily words?', ['Copy each word 100 times silently', 'Hear its audio, read an example, and use it in a short note', 'Avoid pronouncing it aloud', 'Only study nouns'], 1, 'Paragraph 2 recommends audio, natural context, and active use.'],
      ['Why does a light five-word routine work so well on busy weekdays?', ['It takes zero minutes', 'Low mental friction makes you far less likely to skip days', 'It requires no reading', 'Only beginners need it'], 1, 'Paragraph 2 explains light loads prevent skipped days.'],
      ['How many words does five per day add up to over one year?', ['About 300 words', 'Roughly 600 words', 'More than 1,800 words', 'Exactly 500 words'], 2, 'Paragraph 3 calculates 150 per month and over 1,800 per year.'],
    ],
  ],
  [
    'read-at-b07', 'Seasonal Farmers’ Markets and Smarter Grocery Shopping', 'A2', 'Food & Life', 3,
    [
      'Shopping at a Saturday morning farmers’ market is not only pleasant—it also simplifies cooking all week. Because growers bring whatever ripened naturally that week, tomatoes taste sweet in August and squashes shine in October.',
      'Bring a sturdy canvas tote and a short list of four core meals so you avoid buying extra produce that spoils in the fridge. Asking a vendor how they like to roast a new vegetable often yields a three-minute recipe you will keep for years.',
      'Planning around fresh seasonal produce lowers food waste and makes simple twenty-minute weekday dinners taste noticeably brighter.',
    ],
    [
      ['ripen', '/ˈraɪ.pən/', 'verb', 'To grow fully mature and ready to eat.', 'Peaches ripen naturally under late-summer sunshine.'],
      ['produce', '/ˈprɒd.juːs/', 'noun', 'Fresh fruits and vegetables grown on farms.', 'The corner stall sells crisp regional produce every Saturday.'],
      ['spoil', '/spɔɪl/', 'verb', 'To become stale or no longer fresh enough to eat.', 'A short meal plan keeps extra greens from spoiling.'],
      ['vendor', '/ˈven.dər/', 'noun', 'A person or stall selling goods at a market.', 'The cheese vendor offered a small slice to taste.'],
    ],
    [
      ['Why does seasonal market food taste noticeably brighter?', ['Growers harvest what ripened naturally that week', 'Everything is imported by air', 'Vendors freeze all vegetables', 'It contains extra salt'], 0, 'Paragraph 1 links flavor to natural seasonal ripening.'],
      ['Why should you bring a short list of four meals?', ['Markets forbid buying more than four items', 'It prevents buying extra produce that later spoils', 'Cashiers require written menus', 'Canvas bags only hold four items'], 1, 'Paragraph 2 explains meal lists prevent fridge waste.'],
      ['What bonus comes from chatting briefly with a market vendor?', ['Free delivery home', 'Simple, tested cooking tips for unfamiliar vegetables', 'Double weight for free', 'Printed textbooks'], 1, 'Paragraph 2 mentions vendors sharing simple cooking ideas.'],
      ['What overall benefit does seasonal planning offer on weekdays?', ['Hours of extra kitchen prep', 'Lower food waste and tastier twenty-minute dinners', 'Higher grocery bills', 'Skipping dinner entirely'], 1, 'Paragraph 3 highlights lower waste and brighter quick dinners.'],
    ],
  ],
  [
    'read-at-b08', 'Riding Night Trains Across Europe', 'A2', 'Travel & Culture', 3,
    [
      'After decades of fading quietly into history, overnight sleeper trains are making a warm comeback across Europe. Travelers can board in Vienna or Zurich after dinner, read in a cozy compartment, and step onto a sunlit platform in Rome or Amsterdam by morning.',
      'Unlike dawn flights that require a four-o’clock alarm and two security lines, a night train combines travel and hotel rest into one smooth journey. Packing earplugs and a light bottle of water makes sleeping to the gentle rhythm of the rails surprisingly easy.',
      'For eco-minded travelers and unhurried professionals alike, waking up in a new country without jet lag feels like travel magic.',
    ],
    [
      ['comeback', '/ˈkʌm.bæk/', 'noun', 'A return to popularity or success after a decline.', 'Sleeper trains and vinyl records have both enjoyed a lively comeback.'],
      ['compartment', '/kəmˈpɑːrt.mənt/', 'noun', 'A small enclosed cabin inside a passenger train coach.', 'We booked a quiet two-bed sleeper compartment for the trip.'],
      ['rhythm', '/ˈrɪð.əm/', 'noun', 'A steady, repeated pattern of sound or motion.', 'The gentle rhythm of train wheels lulled everyone to sleep.'],
      ['eco-minded', '/ˈiː.koʊˌmaɪn.dɪd/', 'adj', 'Thoughtful about protecting the natural environment.', 'Eco-minded commuters often favor regional electric rail.'],
    ],
    [
      ['What is happening to overnight sleeper trains in Europe?', ['They are shutting down everywhere', 'They are making a popular comeback', 'They only carry freight now', 'They cost ten times more than planes'], 1, 'Paragraph 1 opens by noting their warm comeback.'],
      ['How does a night train compare with an early-morning flight?', ['It requires waking at 4:00 AM', 'It combines travel and overnight rest without airport lines', 'It stops at every village airport', 'It forbids reading on board'], 1, 'Paragraph 2 contrasts dawn alarms and security lines with restful rail travel.'],
      ['Which two small items help you sleep comfortably on board?', ['Heavy boots and two laptops', 'Earplugs and a light bottle of water', 'A loud alarm clock and coffee', 'Extra paper maps'], 1, 'Paragraph 2 recommends earplugs and a bottle of water.'],
      ['How do passengers typically feel stepping off in the morning?', ['Exhausted from security queues', 'Rested and free of airport jet lag', 'Hungry for two days', 'Lost outside the city'], 1, 'Paragraph 3 emphasizes waking up calmly without jet lag.'],
    ],
  ],
  [
    'read-at-b09', 'How a Simple Desk Reset Improves Monday Focus', 'A2', 'Work & Habits', 3,
    [
      'Most people end Friday afternoon by shutting their laptop quickly and leaving mugs, sticky notes, and loose cables scattered across the desk. Returning on Monday morning to visual clutter instantly raises stress before you even open your inbox.',
      'Spending just three minutes on Friday at five o’clock changes everything. Wash your coffee mug, file loose receipts, coil your charger neatly, and write down the first small task you want to start Monday morning.',
      'When Monday arrives, sitting down at a calm, clear table removes hesitation and lets you begin the week with quiet momentum.',
    ],
    [
      ['scattered', '/ˈskæt.ərd/', 'adj', 'Spread carelessly in different directions.', 'Loose papers were scattered across the studio table.'],
      ['clutter', '/ˈklʌt.ər/', 'noun', 'Untidy piles of unnecessary objects filling a space.', 'Clearing desk clutter helps your mind settle quickly.'],
      ['coil', '/kɔɪl/', 'verb', 'To wind a cable or rope into neat loops.', 'Coil your charging cable before placing it in your pouch.'],
      ['hesitation', '/ˌhez.ɪˈteɪ.ʃən/', 'noun', 'A brief pause caused by uncertainty or reluctance.', 'Knowing your first Monday task removes morning hesitation.'],
    ],
    [
      ['What effect does Monday-morning desk clutter have?', ['It sparks creativity immediately', 'It raises subtle stress before work even begins', 'It saves five minutes', 'It makes laptops faster'], 1, 'Paragraph 1 notes visual clutter instantly raises stress on Monday.'],
      ['How long does the recommended Friday reset take?', ['Forty-five minutes', 'Just three minutes', 'Two full hours', 'Half a workday'], 1, 'Paragraph 2 suggests spending just three minutes at five o’clock.'],
      ['What should you write down before leaving on Friday?', ['Every goal for the entire year', 'The first small task to start Monday morning', 'Twenty emails to send on Sunday', 'A grocery receipt'], 1, 'Paragraph 2 recommends noting your first small Monday task.'],
      ['What is the payoff on Monday morning?', ['Starting calmly with immediate momentum', 'Skipping the first meeting', 'Working twice as late', 'Buying a new desk'], 0, 'Paragraph 3 highlights calm focus and immediate momentum.'],
    ],
  ],
  [
    'read-at-b10', 'Why Listening to Podcasts at 0.9x Speed Helps Learners', 'A2', 'Language Tips', 3,
    [
      'Native speakers often talk much faster than classroom textbooks prepare you for, linking three or four small words into a single smooth beat. Trying to jump straight into rapid comedy podcasts can feel discouraging at A2 or B1 level.',
      'A remarkably simple trick is tapping the playback speed button to 0.85x or 0.9x. Unlike slow robotic speech, a gentle ten-percent reduction keeps natural intonation intact while giving your ear just enough breathing room to catch endings and prepositions.',
      'After listening to one episode comfortably at 0.9x, replay your favorite three minutes at normal 1.0x speed—you will be amazed how clear it suddenly sounds.',
    ],
    [
      ['discouraging', '/dɪsˈkɜːr.ɪ.dʒɪŋ/', 'adj', 'Making you lose confidence or enthusiasm.', 'Jumping into overly fast audio can feel discouraging at first.'],
      ['playback', '/ˈpleɪ.bæk/', 'noun', 'The act of playing recorded sound or video.', 'Most audio apps let you adjust playback speed smoothly.'],
      ['intact', '/ɪnˈtækt/', 'adj', 'Complete and undamaged; kept in its natural state.', 'Gentle 0.9x speed keeps natural speaker melody intact.'],
      ['amazed', '/əˈmeɪzd/', 'adj', 'Very pleasantly surprised.', 'You will be amazed how clear normal speed feels on a second listen.'],
    ],
    [
      ['Why can fast native podcasts feel tough right after textbook study?', ['Textbooks have no grammar', 'Native speakers link multiple words into fast rhythmic beats', 'Podcasts use outdated words', 'Audio players lack volume controls'], 1, 'Paragraph 1 notes native connected speech links words rapidly.'],
      ['Why is 0.9x speed better than robotic slow speech?', ['It keeps natural intonation intact while adding breathing room', 'It translates every sentence automatically', 'It skips hard adjectives', 'It cuts episodes in half'], 0, 'Paragraph 2 highlights preserving melody while catching endings.'],
      ['What should you do after finishing an episode comfortably at 0.9x?', ['Delete the app', 'Replay three favorite minutes at normal 1.0x speed', 'Switch to 2.0x speed immediately', 'Never listen again'], 1, 'Paragraph 3 recommends replaying a short section at normal 1.0x speed.'],
      ['What usually surprises learners on that second pass at 1.0x?', ['How much clearer the exact same speech suddenly sounds', 'That the speaker changed accent', 'That subtitles disappeared', 'That the episode got shorter'], 0, 'Paragraph 3 notes learners are amazed by the sudden clarity.'],
    ],
  ],
  [
    'read-at-b11', 'Repair Cafés: Fixing Everyday Items Together', 'A2', 'Community & Craft', 3,
    [
      'When a toaster stops heating or a favorite jacket zipper splits, many households assume buying a brand-new replacement is the only option. Across hundreds of European towns, volunteer Repair Cafés are quietly changing that habit.',
      'Once a month, skilled retired electricians, tailors, and bike mechanics set up tables inside a community hall with screwdrivers, soldering irons, and hot tea. Neighbors bring broken lamps or wobbling chairs and sit beside a volunteer to learn how the repair actually works.',
      'Most visits cost nothing beyond a small coffee donation, keep useful objects out of landfills, and spark warm friendships across generations.',
    ],
    [
      ['volunteer', '/ˌvɒl.ənˈtɪər/', 'noun', 'Someone who offers their time and skill freely without pay.', 'Local volunteers repaired twelve lamps last Saturday.'],
      ['wobbling', '/ˈwɒb.lɪŋ/', 'adj', 'Shaking unsteadily from side to side.', 'Tightening two wooden screws fixed the wobbling dining chair.'],
      ['donation', '/doʊˈneɪ.ʃən/', 'noun', 'Money or goods given voluntarily to support a community cause.', 'Visitors can leave a small donation for tea and spare parts.'],
      ['landfill', '/ˈlænd.fɪl/', 'noun', 'A large site where household waste is buried.', 'Repairing small appliances keeps tons of plastic out of landfills.'],
    ],
    [
      ['What habit are Repair Cafés helping communities rethink?', ['Drinking tea at home', 'Throwing away fixable items and buying new ones automatically', 'Riding bicycles on weekends', 'Visiting public libraries'], 1, 'Paragraph 1 contrasts automatic replacement with repair.'],
      ['What makes Repair Cafés educational as well as practical?', ['Visitors sit beside volunteers and learn how the fix works', 'They hand out university diplomas', 'They charge high workshop fees', 'Volunteers work behind closed doors'], 0, 'Paragraph 2 notes neighbors watch and learn directly alongside volunteers.'],
      ['How much does a typical Repair Café visit cost?', ['Fifty euros per hour', 'Nothing beyond an optional small donation', 'Half the price of a new toaster', 'An annual club fee'], 1, 'Paragraph 3 notes visits are free beyond a small voluntary donation.'],
      ['What social bonus happens inside these monthly halls?', ['Warm friendships grow across different generations', 'Shops close permanently', 'Everyone buys identical tools', 'Neighbors stop talking'], 0, 'Paragraph 3 highlights cross-generational friendships.'],
    ],
  ],
  [
    'read-at-b12', 'How to Order Confidently at Any Local Market Abroad', 'A2', 'Travel English', 3,
    [
      'Stepping up to a lively street market stall in another country can feel intimidating when you worry about exact vocabulary. Fortunately, four polite phrases cover nearly every food or craft purchase you will ever make.',
      'Start with a warm smile and "Hello, could I have..." followed by pointing gently if you forget a fruit’s English name. Asking "What do you recommend today?" shows friendly respect for the seller’s expertise, and finishing with "Could I pay by card, or do you prefer cash?" avoids any checkout awkwardness.',
      'Locals almost never expect textbook perfection—warm courtesy and curiosity carry a conversation much further than flawless grammar.',
    ],
    [
      ['intimidating', '/ɪnˈtɪm.ɪ.deɪ.tɪŋ/', 'adj', 'Slightly frightening or making you feel nervous.', 'Busy street markets feel less intimidating with four simple phrases.'],
      ['purchase', '/ˈpɜːr.tʃəs/', 'noun', 'Something you buy, or the act of buying it.', 'She tucked her pastry purchase into a paper bag.'],
      ['expertise', '/ˌek.spɜːrˈtiːz/', 'noun', 'Deep practical knowledge or skill in a specific craft.', 'Asking what is freshest respects the farmer’s expertise.'],
      ['courtesy', '/ˈkɜːr.tə.si/', 'noun', 'Polite, respectful, and considerate behavior.', 'Simple courtesy always earns a warm smile abroad.'],
    ],
    [
      ['How many core phrases cover most market interactions according to the text?', ['Forty-five phrases', 'Four polite phrases', 'Only one word', 'Twenty grammar rules'], 1, 'Paragraph 1 notes four polite phrases cover nearly every purchase.'],
      ['What is fine to do if you forget the exact English name of a fruit?', ['Leave the stall silently', 'Start with "Could I have..." and point gently with a smile', 'Speak loudly in anger', 'Guess random technical words'], 1, 'Paragraph 2 reassures travelers that pointing gently with a polite opener works well.'],
      ['Why is asking "What do you recommend today?" effective?', ['It lowers the price by half', 'It shows friendly respect for the seller’s local knowledge', 'It speeds up the line', 'It avoids paying cash'], 1, 'Paragraph 2 explains it honors the vendor’s expertise.'],
      ['What matters more to locals than flawless textbook grammar?', ['Speaking extremely fast', 'Warm courtesy and genuine curiosity', 'Memorizing a dictionary', 'Never asking questions'], 1, 'Paragraph 3 concludes courtesy and curiosity carry conversations furthest.'],
    ],
  ],
  [
    'read-at-b13', 'The Simple Joy of Writing Postcards Again', 'A2', 'Culture & Life', 3,
    [
      'Instant messaging lets us share fifty holiday photos in two seconds, yet most digital messages scroll out of sight by the next morning. Sending a real paper postcard slows a trip down into one thoughtful moment.',
      'Choosing a card at a museum shop, buying a local stamp, and writing six honest lines at a quiet café table asks you to notice what actually moved you—the cool sea breeze, a warm street musician, or a bowl of roasted figs.',
      'Weeks later, finding a handwritten postcard waiting in the mailbox feels far more personal than any quick screen notification.',
    ],
    [
      ['postage stamp', '/ˈpoʊs.tɪdʒ stæmp/', 'noun', 'A small printed paper sticker proving mailing payment.', 'We picked up three international stamps at the corner kiosk.'],
      ['handwritten', '/ˌhændˈrɪt.ən/', 'adj', 'Written by hand with a pen rather than typed.', 'A handwritten card immediately feels warm and personal.'],
      ['breeze', '/briːz/', 'noun', 'A light, pleasant gentle wind.', 'A cool evening breeze drifted off the Mediterranean bay.'],
      ['notification', '/ˌnoʊ.tɪ.fɪˈkeɪ.ʃən/', 'noun', 'An alert message popping up on a phone or computer.', 'Paper mail feels calmer than dozens of phone notifications.'],
    ],
    [
      ['What drawback of instant holiday messaging does paragraph 1 note?', ['It costs too much', 'Digital messages scroll out of sight almost immediately', 'Photos cannot be saved', 'Friends never own phones'], 1, 'Paragraph 1 contrasts fleeting messages with lasting paper cards.'],
      ['What does writing six short lines on a postcard encourage you to do?', ['Take more selfies', 'Pause and notice specific sensory details that moved you', 'Write a five-page report', 'Skip sightseeing'], 1, 'Paragraph 2 highlights noticing real moments like sea air or music.'],
      ['Where does the article picture writing the postcard?', ['While sprinting to a gate', 'At a quiet café table', 'During a loud concert', 'In a crowded elevator'], 1, 'Paragraph 2 mentions sitting at a quiet café table.'],
      ['Why do recipients treasure paper postcards weeks later?', ['Because they arrive instantly', 'Because a handwritten note feels genuinely personal', 'Because stamps are expensive', 'Because they replace phone calls'], 1, 'Paragraph 3 emphasizes the personal warmth of handwritten mail.'],
    ],
  ],
  [
    'read-at-b14', 'Choosing Good Lighting for Evening Reading', 'A2', 'Home & Health', 3,
    [
      'Many adults complain that reading in English after dinner makes their eyes tired within ten minutes. Often the real culprit is not the vocabulary—it is harsh blue-white overhead lighting or a dim room with a bright phone screen.',
      'Optometrists suggest placing a warm, soft desk lamp slightly behind your shoulder so light falls evenly onto your book or e-reader without reflecting glare back into your eyes. Switching phone displays to warm night tones after eight o’clock also helps your mind relax.',
      'A cozy pool of warm reading light turns evening study from a tiring chore into a calm ritual you genuinely look forward to.',
    ],
    [
      ['culprit', '/ˈkʌl.prɪt/', 'noun', 'The real cause of a problem or fault.', 'Glare from overhead bulbs is often the hidden culprit behind eye strain.'],
      ['glare', '/ɡler/', 'noun', 'Strong, uncomfortable bright light reflecting off a surface.', 'Matte paper prevents distracting glare under desk lamps.'],
      ['ritual', '/ˈrɪtʃ.u.əl/', 'noun', 'A calming, meaningful regular habit.', 'Tea and twenty pages of reading became her favorite nightly ritual.'],
      ['dim', '/dɪm/', 'adj', 'Not bright; dimly lit with weak light.', 'Reading tiny print in a dim room strains your eyes quickly.'],
    ],
    [
      ['What is often the true cause of evening reading fatigue?', ['English spelling rules', 'Harsh blue-white glare or poor room lighting', 'Sitting in a chair', 'Reading paper books'], 1, 'Paragraph 1 identifies harsh lighting and glare as the hidden culprit.'],
      ['Where should you place a warm reading lamp?', ['Directly facing into your eyes', 'Slightly behind your shoulder aimed evenly at the page', 'On the floor across the room', 'Inside a closed cabinet'], 1, 'Paragraph 2 recommends placing warm light behind your shoulder.'],
      ['What screen adjustment helps after eight o’clock?', ['Turning brightness to maximum', 'Enabling warm night tones', 'Flashing bright alerts', 'Shrinking font size'], 1, 'Paragraph 2 advises switching screens to warm night tones.'],
      ['How does comfortable lighting change evening study?', ['It turns study into a calm, enjoyable nightly ritual', 'It doubles reading speed immediately', 'It eliminates the need for sleep', 'It makes rooms colder'], 0, 'Paragraph 3 notes it transforms a chore into a welcoming ritual.'],
    ],
  ],
  [
    'read-at-b15', 'Why Keeping a Small Pocket Notebook Sparks Better Ideas', 'A2', 'Productivity', 3,
    [
      'Great phrases, helpful idioms, and smart work ideas rarely arrive while you are sitting formally at a desk. They pop up while waiting for a ferry, cooking soup, or walking past a bookshop window.',
      'Carrying a slim pocket notebook and pen lets you capture a new English expression in five seconds without unlocking your phone and getting pulled into messages. Flipping back through those handwritten pages on Sunday afternoon reinforces memory naturally.',
      'Over a single season, one modest notebook becomes a personal dictionary of the exact English you actually live and use.',
    ],
    [
      ['capture', '/ˈkæp.tʃər/', 'verb', 'To record or write down a fleeting thought quickly.', 'Jot new idioms down promptly to capture them before they fade.'],
      ['flip through', '/flɪp θruː/', 'verb', 'To turn pages quickly to review or browse.', 'Flipping through your notes on Sunday reinforces recall.'],
      ['modest', '/ˈmɒd.ɪst/', 'adj', 'Simple, compact, and unassuming.', 'A modest pocket notebook costs little and lasts all season.'],
      ['reinforce', '/ˌriː.ɪnˈfɔːrs/', 'verb', 'To make a memory or skill stronger through repetition.', 'Seeing a word in your own handwriting reinforces memory.'],
    ],
    [
      ['When do useful phrases and ideas often pop up?', ['Only during formal exams', 'During everyday moments like walking or waiting for a ferry', 'Never on weekends', 'Only after midnight'], 1, 'Paragraph 1 notes ideas arise during ordinary off-desk moments.'],
      ['What advantage does a paper notebook have over a phone?', ['It translates fifty languages automatically', 'It lets you jot notes without getting distracted by messages', 'It glows in the dark', 'It connects to Wi-Fi'], 1, 'Paragraph 2 highlights avoiding phone message distractions.'],
      ['When does the article suggest flipping back through your pages?', ['Every five minutes', 'On Sunday afternoon', 'Once every two years', 'Never after writing'], 1, 'Paragraph 2 suggests a relaxed Sunday afternoon review.'],
      ['What does a pocket notebook turn into after one season?', ['A heavy textbook', 'A personal dictionary of the real English you actually use', 'An empty stack of paper', 'A shopping catalog'], 1, 'Paragraph 3 calls it a personal dictionary of lived English.'],
    ],
  ],
  [
    'read-at-b16', 'Brewing Better Tea Without Fancy Equipment', 'A2', 'Food & Culture', 3,
    [
      'Many people think great tea requires expensive teapots or complicated ceremonies. In reality, two simple details—water temperature and steeping time—make ninety percent of the difference.',
      'Boiling water is ideal for robust black tea and herbal infusions, yet pouring boiling water straight onto delicate green tea leaves makes them taste sharply bitter. Letting the kettle cool for two minutes before pouring keeps green tea smooth, sweet, and fragrant.',
      'Setting a simple three-minute timer instead of leaving the tea bag in forever turns an ordinary afternoon cup into a quiet pleasure.',
    ],
    [
      ['steep', '/stiːp/', 'verb', 'To soak tea leaves in hot water to release flavor.', 'Let green tea steep gently for two to three minutes.'],
      ['robust', '/roʊˈbʌst/', 'adj', 'Rich, full-bodied, and strong in flavor.', 'Robust Assam black tea pairs warmly with milk or lemon.'],
      ['bitter', '/ˈbɪt.ər/', 'adj', 'Having a sharp, slightly harsh, unsweet taste.', 'Over-steeping green tea leaves makes the cup bitter.'],
      ['fragrant', '/ˈfreɪ.ɡrənt/', 'adj', 'Having a pleasant, fresh, delicate aroma.', 'Jasmine blossoms make the evening tea wonderfully fragrant.'],
    ],
    [
      ['Which two details account for most of a tea’s flavor?', ['Teapot color and spoon size', 'Water temperature and steeping time', 'Cup weight and sugar brand', 'Room temperature only'], 1, 'Paragraph 1 names water temperature and steeping time.'],
      ['What happens if you pour fully boiling water onto delicate green tea?', ['It turns sweet immediately', 'It becomes sharply bitter', 'It loses all color', 'It cools down too fast'], 1, 'Paragraph 2 warns boiling water makes green tea taste bitter.'],
      ['How long should you let the kettle cool before pouring green tea?', ['Twenty minutes', 'About two minutes', 'Zero seconds', 'One full hour'], 1, 'Paragraph 2 recommends letting the kettle cool for two minutes.'],
      ['What small habit prevents over-steeping?', ['Setting a simple three-minute timer', 'Using cold tap water', 'Doubling the tea bags', 'Drinking without water'], 0, 'Paragraph 3 recommends a quick three-minute timer.'],
    ],
  ],
  [
    'read-at-b17', 'How Urban Trees Cool Busy City Streets', 'A2', 'Environment', 3,
    [
      'On a hot July afternoon, stepping from a sunlit asphalt avenue onto a tree-lined residential street feels like entering another climate. Shade from mature trees can cool pavement temperatures by more than ten degrees Celsius.',
      'Trees do not merely block direct sunshine; their leaves also release tiny amounts of cool moisture into the air while trapping airborne dust. In heavy rainstorms, tree roots soak up rainwater steadily and help prevent neighborhood street flooding.',
      'Planting hardy local trees along bus stops and walking paths is one of the smartest, calmest upgrades any city can make.',
    ],
    [
      ['asphalt', '/ˈæs.fɔːlt/', 'noun', 'Dark paved road surface that absorbs heat quickly.', 'Summer sunlight heats open asphalt avenues rapidly.'],
      ['mature', '/məˈtʃʊər/', 'adj', 'Fully grown and well established.', 'Mature oak trees provide generous summer shade.'],
      ['moisture', '/ˈmɔɪs.tʃər/', 'noun', 'Small amounts of water vapor or dampness in the air.', 'Leaves release cooling moisture into dry summer air.'],
      ['hardy', '/ˈhɑːr.di/', 'adj', 'Tough enough to survive harsh weather or dry summers.', 'Cities favor hardy local trees that need minimal watering.'],
    ],
    [
      ['By how much can tree shade cool hot city pavement?', ['By one degree', 'By more than ten degrees Celsius', 'Not at all', 'Only at midnight'], 1, 'Paragraph 1 cites more than ten degrees Celsius of cooling.'],
      ['Besides creating shade, how else do leaves cool and clean city air?', ['By releasing light moisture and trapping airborne dust', 'By blowing cold wind fans', 'By absorbing rain clouds', 'By reflecting street noise'], 0, 'Paragraph 2 explains moisture release and dust trapping.'],
      ['How do urban tree roots help during heavy rainstorms?', ['They block drains completely', 'They soak up rainwater steadily and reduce flooding', 'They dry out the asphalt', 'They stop wind'], 1, 'Paragraph 2 notes roots absorb rainwater and reduce street flooding.'],
      ['Where does the passage suggest planting hardy local trees?', ['Inside subway tunnels', 'Along bus stops and walking paths', 'On highway medians only', 'Inside parking garages'], 1, 'Paragraph 3 highlights bus stops and walking paths.'],
    ],
  ],
  [
    'read-at-b18', 'Learning From Mistakes Without Feeling Embarrassed', 'A2', 'Mindset', 3,
    [
      'Many adult learners stay silent during English meetings because they want every sentence to be grammatically spotless before they speak. Ironically, waiting for perfection slows fluency down far more than making occasional slips.',
      'Think about how you react when a polite visitor speaks your native language with a slight accent or mixes up a verb ending: you listen warmly for their meaning and admire their effort. English speakers feel the exact same way when you talk with them.',
      'Treat every small slip as helpful data—smile, note the smoother phrase afterward, and keep the conversation flowing.',
    ],
    [
      ['spotless', '/ˈspɒt.ləs/', 'adj', 'Completely free of flaws, marks, or errors.', 'Nobody speaks spotless sentences on every single try.'],
      ['slip', '/slɪp/', 'noun', 'A minor, harmless accidental mistake.', 'A tiny verb slip rarely blocks clear understanding.'],
      ['admire', '/ədˈmaɪər/', 'verb', 'To look upon someone’s effort or skill with warm respect.', 'Listeners admire the courage of anyone speaking a second language.'],
      ['flowing', '/ˈfloʊ.ɪŋ/', 'adj', 'Moving forward smoothly without stiff stops.', 'Warm curiosity keeps conversations flowing naturally.'],
    ],
    [
      ['Why do many adult learners hesitate to speak in English meetings?', ['They have no opinions', 'They wait for every sentence to be grammatically spotless', 'Meetings ban questions', 'They forget their native language'], 1, 'Paragraph 1 explains perfectionism silences many adults.'],
      ['How do people usually react when a polite visitor makes minor errors in their language?', ['They laugh harshly', 'They focus on meaning and admire the visitor’s effort', 'They end the conversation immediately', 'They hand out grammar tests'], 1, 'Paragraph 2 points out listeners react warmly and focus on meaning.'],
      ['How does waiting for perfection affect real fluency?', ['It slows progress far more than occasional mistakes do', 'It guarantees C2 speed in a month', 'It removes accents automatically', 'It doubles vocabulary'], 0, 'Paragraph 1 notes waiting for perfection slows fluency down.'],
      ['How should you treat a small speaking slip?', ['Stop speaking for a week', 'View it calmly as useful data and keep talking', 'Hide your notes', 'Translate word for word'], 1, 'Paragraph 3 advises treating slips as helpful learning data.'],
    ],
  ],
  [
    'read-at-b19', 'Why Ferries Are a Peaceful Way to Commute', 'A2', 'Urban Mobility', 3,
    [
      'In waterfront cities such as Istanbul, Sydney, and Stockholm, commuter ferries offer a daily experience few highways can match. Stepping onto an open deck with cool sea air turns a routine crossing into a miniature holiday.',
      'Instead of gripping a steering wheel in stop-and-go traffic, ferry passengers can sip hot tea, watch seagulls glide beside the hull, or listen to a ten-minute English dialogue. Even when water crossings take the same minutes as a tunnel drive, riders arrive noticeably less tense.',
      'Modern electric ferries are now making harbor transit even quieter and cleaner for coastal neighborhoods.',
    ],
    [
      ['waterfront', '/ˈwɔː.tər.frʌnt/', 'noun', 'The area of a city bordering a harbor, bay, or river.', 'Cafés along the stone waterfront stay lively all evening.'],
      ['deck', '/dek/', 'noun', 'The flat open floor surface of a boat or ship.', 'Passengers stood on the upper deck enjoying the morning sun.'],
      ['hull', '/hʌl/', 'noun', 'The main watertight outer body of a ship or boat.', 'Gentle waves tapped softly against the ferry’s white hull.'],
      ['tense', '/tens/', 'adj', 'Feeling stressed, tight, or anxious.', 'Arriving by ferry feels far less tense than bumper-to-bumper traffic.'],
    ],
    [
      ['Which three waterfront cities are cited for commuter ferries?', ['Paris, Madrid, and Bern', 'Istanbul, Sydney, and Stockholm', 'Denver, Vienna, and Prague', 'Cairo, Rome, and Milan'], 1, 'Paragraph 1 names Istanbul, Sydney, and Stockholm.'],
      ['What can passengers do during a ferry ride instead of fighting traffic?', ['Repair engines', 'Sip tea, enjoy harbor air, or listen to an audio lesson', 'Drive faster', 'Skip boarding'], 1, 'Paragraph 2 lists sipping tea, watching gulls, or listening to English.'],
      ['How do ferry riders feel even when crossing time equals driving time?', ['More exhausted', 'Noticeably calmer and less tense', 'Always seasick', 'Late for work'], 1, 'Paragraph 2 highlights arriving noticeably less tense.'],
      ['How are new electric ferries improving harbor travel?', ['By making crossings quieter and cleaner', 'By doubling noise levels', 'By removing passenger decks', 'By running only in winter'], 0, 'Paragraph 3 notes electric ferries are quieter and cleaner.'],
    ],
  ],
  [
    'read-at-b20', 'How to Remember Names Easily at Social Events', 'A2', 'Everyday Skills', 3,
    [
      'Almost everyone has shaken hands with someone new at a workshop and forgotten their name ten seconds later. Usually the problem is not weak memory—we were simply busy thinking about what to say next instead of truly listening.',
      'Three friendly habits fix this quickly. First, repeat the person’s name naturally right away: "Great to meet you, Clara." Second, link the name mentally to one warm detail—like her green scarf or her city. Third, use her name once more when saying goodbye.',
      'Remembering someone’s name shows genuine warmth and immediately turns a brief introduction into a memorable connection.',
    ],
    [
      ['shake hands', '/ʃeɪk hændz/', 'verb', 'To greet someone politely by clasping right hands.', 'Both colleagues smiled and shook hands at reception.'],
      ['mentally', '/ˈmen.təl.i/', 'adv', 'Inside your mind without speaking aloud.', 'She mentally linked his name to the bookshop he owned.'],
      ['genuine', '/ˈdʒen.ju.ɪn/', 'adj', 'Sincere, real, and heartfelt.', 'Remembering a name signals genuine attention.'],
      ['introduction', '/ˌɪn.trəˈdʌk.ʃən/', 'noun', 'The first polite meeting between two people.', 'A warm introduction sets an easy tone for the evening.'],
    ],
    [
      ['Why do most people forget a new name within ten seconds?', ['Names are always too long', 'They are thinking about what to say next instead of listening', 'Workshops are too quiet', 'Memory stops after age twenty'], 1, 'Paragraph 1 blames distraction rather than weak memory.'],
      ['What is the first habit suggested to lock in a name?', ['Spell it out loud five times', 'Repeat it naturally in your greeting ("Great to meet you, Clara")', 'Write it on your hand', 'Avoid eye contact'], 1, 'Paragraph 2 recommends repeating the name warmly right away.'],
      ['When should you use the person’s name a second time?', ['Every three seconds', 'Once more when saying goodbye', 'Only by email next year', 'Never again'], 1, 'Paragraph 2 suggests using it once more at farewell.'],
      ['What impression does remembering someone’s name create?', ['It shows genuine warmth and builds real connection', 'It looks overly formal', 'It ends the chat quickly', 'It causes embarrassment'], 0, 'Paragraph 3 emphasizes warmth and memorable connection.'],
    ],
  ],
  [
    'read-at-b21', 'Small Coastal Museums Worth Visiting Off-Season', 'A2', 'Travel & Culture', 3,
    [
      'Major capital museums are rightly famous, yet summer lines can leave visitors rushing past masterpieces shoulder to shoulder. Visiting a small regional museum during autumn or spring offers a completely different kind of pleasure.',
      'In quiet maritime, textile, or ceramic museums along the coast, you can stand unhurriedly beside centuries-old maps and hand-carved wooden boats while hearing rain tap on the skylight. Curators often have time to chat and point out hidden stories behind local objects.',
      'Exploring modest off-season museums supports small towns and leaves you with far clearer, calmer travel memories.',
    ],
    [
      ['masterpiece', '/ˈmæs.tər.piːs/', 'noun', 'An extraordinary work of art or craft.', 'Crowds sometimes rush visitors past famous masterpieces.'],
      ['off-season', '/ˈɒfˌsiː.zən/', 'adj', 'During the quieter months outside peak tourist summer.', 'Off-season coastal trips offer lower fares and calmer galleries.'],
      ['curator', '/kjʊəˈreɪ.tər/', 'noun', 'A specialist who cares for and explains a museum collection.', 'The friendly curator told us the story of the brass compass.'],
      ['skylight', '/ˈskaɪ.laɪt/', 'noun', 'A window built into a roof to let natural daylight inside.', 'Soft autumn light poured through the gallery skylight.'],
    ],
    [
      ['What downside of famous capital museums in summer is noted?', ['They close every July', 'Long lines and heavy crowds rush visitors past exhibits', 'They display no paintings', 'Tickets are banned'], 1, 'Paragraph 1 notes crowded summer halls leave visitors rushing.'],
      ['When does the article suggest visiting small regional museums?', ['Only on August holidays', 'During autumn or spring off-season months', 'Late at midnight', 'During heavy snow closures'], 1, 'Paragraph 1 recommends autumn or spring off-season visits.'],
      ['What pleasant surprise often happens in quieter local museums?', ['Curators have time to chat and share hidden local stories', 'Visitors can take artifacts home', 'Rooms have no lights', 'Maps are blank'], 0, 'Paragraph 2 highlights personal conversations with curators.'],
      ['What wider benefit comes from visiting small-town museums?', ['It supports local communities and leaves calmer memories', 'It speeds up flights', 'It raises capital ticket prices', 'It replaces reading'], 0, 'Paragraph 3 notes supporting small towns and clearer memories.'],
    ],
  ],
  [
    'read-at-b22', 'How Reading Aloud Strengthens Your Spoken English', 'A2', 'Speaking Tips', 3,
    [
      'Many self-taught learners understand written English articles easily, yet feel their tongue stumble the moment they speak in a live call. Silent reading trains your eyes, whereas speaking requires physical coordination across your lips, jaw, and breath.',
      'Reading just one short paragraph aloud every evening bridges that gap effortlessly. Because the words are already printed in front of you, you do not have to hunt for grammar—you can focus purely on smooth breathing, crisp endings, and relaxed rhythm.',
      'After two weeks of five-minute read-aloud practice, your own English voice starts sounding familiar and steady.',
    ],
    [
      ['stumble', '/ˈstʌm.bəl/', 'verb', 'To trip slightly over words while speaking.', 'Reading aloud keeps your tongue from stumbling over clusters.'],
      ['coordination', '/koʊˌɔːr.dɪˈneɪ.ʃən/', 'noun', 'Smooth teamwork among muscles or moving parts.', 'Clear pronunciation relies on relaxed mouth coordination.'],
      ['bridge a gap', '/brɪdʒ ə ɡæp/', 'verb', 'To connect two separate skills or areas cleanly.', 'Daily shadowing bridges the gap between reading and speaking.'],
      ['steady', '/ˈsted.i/', 'adj', 'Even, calm, and confident rather than shaky.', 'Within two weeks, her spoken pace felt steady and natural.'],
    ],
    [
      ['Why can silent readers still feel stiff when speaking aloud?', ['Silent reading trains eyes, not mouth and breath coordination', 'Written English uses different alphabets', 'Speaking uses no grammar', 'Reading hurts vocabulary'], 0, 'Paragraph 1 contrasts visual reading with physical speech coordination.'],
      ['Why is reading a printed paragraph aloud easier than improvised speech?', ['You skip difficult words', 'The words are already provided so you focus purely on rhythm and sound', 'It takes no breath', 'You never pronounce endings'], 1, 'Paragraph 2 explains printed text frees you to focus on sound and breath.'],
      ['How long does the suggested daily read-aloud habit take?', ['One hour', 'About five minutes each evening', 'Half a day', 'Only on exams'], 1, 'Paragraph 3 mentions five-minute practice over two weeks.'],
      ['What shifts after two weeks of reading aloud?', ['Your own English voice begins sounding familiar and steady', 'You stop needing to read', 'You memorize every idiom', 'Meetings disappear'], 0, 'Paragraph 3 notes your voice starts feeling familiar and steady.'],
    ],
  ],
  [
    'read-at-b23', 'Simple Ways to Cut Paper Waste in a Home Office', 'A2', 'Work & Living', 3,
    [
      'Working from home makes it surprisingly easy to pile up printed receipts, outdated drafts, and shipping envelopes. Trimming paper clutter saves desk space, lowers supply costs, and helps the environment at the same time.',
      'Start by switching bank and utility statements to digital PDFs saved cleanly in one dated folder on your computer. When you truly need a paper copy for proofreading, print double-sided and reuse clean scrap backs for quick phone jottings.',
      'Keeping one slim inbox tray for active mail ensures important bills never hide underneath old flyers.',
    ],
    [
      ['outdated', '/ˌaʊtˈdeɪ.tɪd/', 'adj', 'Old and no longer current or useful.', 'Recycle outdated drafts once the final report is approved.'],
      ['statement', '/ˈsteɪt.mənt/', 'noun', 'A monthly official summary of bank or utility charges.', 'Digital bank statements are easy to search later.'],
      ['double-sided', '/ˌdʌb.əlˈsaɪ.dɪd/', 'adj', 'Printed on both the front and back of a sheet of paper.', 'Double-sided printing immediately cuts paper usage in half.'],
      ['scrap', '/skræp/', 'noun', 'Leftover clean piece of paper reused for quick notes.', 'Keep a small stack of scrap sheets beside your phone.'],
    ],
    [
      ['What three benefits come from trimming home-office paper clutter?', ['Faster Wi-Fi, louder audio, and bigger screens', 'More desk space, lower supply costs, and less waste', 'Longer meetings, extra postage, and heavy files', 'New furniture every year'], 1, 'Paragraph 1 lists space, lower costs, and environmental care.'],
      ['What is the first practical step recommended?', ['Throwing away every folder', 'Switching bank and utility statements to organized digital PDFs', 'Buying two printers', 'Stopping all writing'], 1, 'Paragraph 2 recommends switching recurring statements to digital PDFs.'],
      ['How can you reduce waste when printing a draft for proofreading?', ['Print double-sided and reuse clean backs for quick notes', 'Use tiny unreadable fonts', 'Print five copies at once', 'Never proofread'], 0, 'Paragraph 2 advises double-sided printing and scrap reuse.'],
      ['Why is one slim tray helpful for incoming mail?', ['It hides old flyers', 'It keeps active bills visible so nothing gets lost', 'It replaces email', 'It locks automatically'], 1, 'Paragraph 3 notes a single tray keeps important bills visible.'],
    ],
  ],
  [
    'read-at-b24', 'Why Short Breaks Make Long Study Days More Effective', 'A2', 'Study Habits', 3,
    [
      'When an exam or presentation approaches, sitting nonstop at your desk for four hours feels responsible. Yet after forty-five focused minutes, concentration dips sharply and you start rereading the same line three times without absorbing it.',
      'Taking a real five-minute break every hour resets attention far better than pushing through fatigue. Stand up, stretch your shoulders, pour a glass of water, and look out a window—avoiding social feeds that scatter your thoughts.',
      'Three rested forty-minute sessions consistently produce sharper memory and cleaner writing than one exhausted three-hour marathon.',
    ],
    [
      ['nonstop', '/ˌnɒnˈstɒp/', 'adv', 'Continuously without pausing or resting.', 'Working nonstop for four hours drains attention fast.'],
      ['dip', '/dɪp/', 'verb', 'To drop slightly or decrease for a period.', 'Mental focus naturally dips after forty-five minutes.'],
      ['absorb', '/əbˈzɔːrb/', 'verb', 'To take in and truly understand new information.', 'Tired eyes scan pages without absorbing key points.'],
      ['scatter', '/ˈskæt.ər/', 'verb', 'To break focus apart into many directions.', 'Quick social-media checks scatter your calm concentration.'],
    ],
    [
      ['What happens after about forty-five minutes of nonstop desk study?', ['Memory doubles automatically', 'Concentration dips and you reread lines without absorbing them', 'Writing speed triples', 'You finish every book'], 1, 'Paragraph 1 describes attention dipping after 45 minutes.'],
      ['What kind of five-minute break restores focus best?', ['Scrolling loud social feeds', 'Standing, stretching, drinking water, and looking out a window', 'Checking fifty work emails', 'Starting a video game'], 1, 'Paragraph 2 recommends physical rest and avoiding social feeds.'],
      ['Why should you skip social feeds during short study breaks?', ['Phones stop charging', 'They scatter your thoughts instead of resting your mind', 'They slow down Wi-Fi', 'They delete your notes'], 1, 'Paragraph 2 warns social feeds scatter attention.'],
      ['What beats one exhausted three-hour study marathon?', ['Skipping study completely', 'Three rested forty-minute focused sessions', 'Studying at midnight only', 'Reading without breaks'], 1, 'Paragraph 3 concludes three rested sessions outperform marathons.'],
    ],
  ],
];

export const ATLAS_BEGINNER_READINGS: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'beginner',
    cefr,
    topic,
    readTimeMin,
    paragraphs,
    glossary: glossary.map(([term, ipa, pos, definition, example]) => ({
      term,
      ipa,
      pos,
      definition,
      example,
    })),
    questions: questions.map(([prompt, options, answerIndex, explanation], idx) => ({
      id: `${id}-q${idx + 1}`,
      prompt,
      options,
      answerIndex,
      explanation,
    })),
  }),
);
