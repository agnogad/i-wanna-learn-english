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
    'read-sol-b73', 'Why Writing Thank-You Notes After Small Favors Means So Much', 'A1', 'Everyday Etiquette', 2,
    [
      'When a neighbor waters your porch ferns while you visit family, or a colleague spends twenty minutes fixing a tricky spreadsheet formula, a quick "thanks" in passing is polite — yet a short handwritten card lasts far longer.',
      'You do not need poetic sentences. Just three honest lines mentioning the exact favor — "Thank you so much for rescuing my basil in that heatwave!" — shows genuine attention and warmth.',
      'People keep thoughtful little cards pinned on office corkboards for years, remembering how appreciated they felt.',
    ],
    [
      ['in passing', '/ɪn ˈpæs.ɪŋ/', 'phrase', 'Briefly and casually while hurrying past someone.', 'A quick word in passing is nice, while a note feels extra warm.'],
      ['heatwave', '/ˈhiːt.weɪv/', 'noun', 'A stretch of several days of unusually hot summer weather.', 'Our balcony herbs survived the August heatwave thanks to Lena.'],
      ['appreciated', '/əˈpriː.ʃi.eɪ.tɪd/', 'adj', 'Feeling warmly valued and recognized for your kindness.', 'A three-line card makes helpful neighbors feel truly appreciated.'],
      ['porch', '/pɔːrtʃ/', 'noun', 'A covered wooden or stone entryway area outside a house door.', 'Two leafy ferns shaded the front porch all July.'],
    ],
    [
      ['How long does a warm thank-you card need to be according to paragraph 2?', ['Three full pages', 'Just three honest lines', 'One whole chapter', 'Twenty sentences'], 1, 'Paragraph 2 states just three honest lines are plenty.'],
      ['What detail makes a short note feel especially sincere?', ['Fancy calligraphy', 'Mentioning the exact favor clearly', 'Expensive perfume', 'Mailing it anonymously'], 1, 'Paragraph 2 recommends mentioning the exact favor.'],
      ['Where do people often keep thoughtful thank-you cards?', ['Inside kitchen freezers', 'Pinned on office corkboards for years', 'In coat pockets', 'In trash bins'], 1, 'Paragraph 3 notes people pin them on office corkboards for years.'],
      ['Which two helpful favors are used as examples in paragraph 1?', ['Driving to airports and baking', 'Watering porch ferns and fixing a spreadsheet formula', 'Painting rooms and walking dogs', 'Fixing bikes'], 1, 'Paragraph 1 cites watering porch ferns and fixing a spreadsheet formula.'],
    ],
  ],
  [
    'read-sol-b74', 'How Storing Bread in Cloth Bags Keeps Crusts Crisp', 'A1', 'Kitchen Wisdom', 2,
    [
      'Fresh bakery sourdough starts out crackly and golden at ten in the morning, yet sealing it tightly inside an airtight plastic bag makes that crisp crust turn rubbery and damp by dinner.',
      'Bakers across France and Germany store fresh loaves inside breathable linen or cotton bread bags, or set the cut side flat against a wooden chopping board inside a vented breadbox.',
      'Gentle airflow keeps the crust pleasantly snappy for two days, and any leftover slices freeze cleanly for crisp weekday morning toast.',
    ],
    [
      ['crackly', '/ˈkræk.li/', 'adj', 'Crisp and making a light snapping sound when sliced.', 'Warm bakery sourdough arrived with a golden crackly crust.'],
      ['rubbery', '/ˈrʌb.ər.i/', 'adj', 'Soft, chewy, and slightly tough instead of crisp.', 'Trapped moisture inside sealed plastic turns bread crust rubbery.'],
      ['breathable', '/ˈbriː.ðə.bəl/', 'adj', 'Allowing light air and moisture to pass gently through cloth.', 'Breathable linen bags protect loaves without trapping steam.'],
      ['snappy', '/ˈsnæp.i/', 'adj', 'Pleasantly crisp and firm when broken.', 'Proper airflow keeps artisan crusts snappy through Tuesday.'],
    ],
    [
      ['What ruins a fresh sourdough loaf’s crisp crust by dinnertime?', ['A wooden board', 'Sealing it tightly inside an airtight plastic bag', 'Linen cloth', 'A bread knife'], 1, 'Paragraph 1 explains airtight plastic traps moisture and makes crusts rubbery.'],
      ['What fabric bags do French and German bakers recommend instead?', ['Vinyl and foil', 'Breathable linen or cotton bags', 'Wool blankets', 'Paper napkins'], 1, 'Paragraph 2 suggests breathable linen or cotton bags.'],
      ['How should you position a sliced loaf on a wooden chopping board?', ['Cut side facing straight up', 'Cut side resting flat against the board', 'Standing on one corner', 'Inside the fridge'], 1, 'Paragraph 2 notes setting the cut side flat against a wooden board.'],
      ['What is the best way to save extra slices beyond two days?', ['Leave them in sunlight', 'Freeze them cleanly for weekday toast', 'Soak them in water', 'Seal them warm in foil'], 1, 'Paragraph 3 advises freezing leftover slices for morning toast.'],
    ],
  ],
  [
    'read-sol-b75', 'Why Learning Neighbor Names Makes Apartment Buildings Friendlier', 'A2', 'Community Life', 2,
    [
      'In big apartment towers, dozens of people ride the exact same elevator every morning staring politely at illuminated floor numbers without ever learning who lives just four meters across the corridor.',
      'Introducing yourself warmly once — "Hi, I’m Deniz in 4B, nice to finally meet you!" — breaks months of shy silence effortlessly. Suddenly hallway nods become real smiles, misplaced parcels get tucked inside safely, and borrowing a cup of olive oil feels completely natural.',
      'Knowing just three neighbors’ names turns a tall concrete building into a genuinely supportive little village.',
    ],
    [
      ['illuminated', '/ɪˈluː.mɪ.neɪ.tɪd/', 'adj', 'Lit up softly from behind with small bulbs.', 'Commuters stared silently at the illuminated elevator buttons.'],
      ['corridor', '/ˈkɒr.ɪ.dɔːr/', 'noun', 'A shared indoor hallway linking apartment doors.', 'Warm greetings quickly transformed our quiet fourth-floor corridor.'],
      ['misplaced', '/ˌmɪsˈpleɪst/', 'adj', 'Delivered to the wrong doorstep or temporarily lost.', 'Friendly neighbors always look out for misplaced delivery parcels.'],
      ['supportive', '/səˈpɔːr.tɪv/', 'adj', 'Kind, helpful, and willing to lend a hand.', 'Just three friendly introductions build a supportive building.'],
    ],
    [
      ['What do silent apartment neighbors usually stare at inside elevators?', ['Each other’s shoes', 'Illuminated floor numbers', 'Ceiling mirrors', 'Wall maps'], 1, 'Paragraph 1 notes staring politely at illuminated floor numbers.'],
      ['What practical favors become easy once you know your neighbors?', ['Sharing car payments', 'Holding misplaced parcels and borrowing cooking staples', 'Redecorating lobbies', 'Painting roofs'], 1, 'Paragraph 2 cites rescuing misplaced parcels and borrowing olive oil.'],
      ['How many neighbors’ names can turn a building into a supportive village?', ['All four hundred', 'Just three', 'Fifty', 'Twenty'], 1, 'Paragraph 3 says knowing just three neighbors’ names transforms a building.'],
      ['What breaks months of shy hallway silence effortlessly?', ['Posting strict flyers', 'A warm one-sentence self-introduction', 'Calling building management', 'Knocking at midnight'], 1, 'Paragraph 2 gives a friendly one-sentence self-introduction.'],
    ],
  ],
  [
    'read-sol-b76', 'How Evening Stretch Music Signals Your Brain It Is Time to Rest', 'A2', 'Sleep Hygiene', 2,
    [
      'Jumping straight from bright late-night laptops into dark bedroom sheets often leaves your mind racing through half-finished emails for forty frustrated minutes.',
      'Creating a gentle ten-minute wind-down cue works like magic. Dim the living-room lamps at ten o’clock, put on the exact same calm acoustic guitar or piano playlist every night, and do five slow shoulder rolls.',
      'Within two weeks, your nervous system links those soft opening notes straight with peaceful rest, helping sleep arrive almost effortlessly.',
    ],
    [
      ['wind-down', '/ˈwaɪnd.daʊn/', 'noun', 'A calm transition period that slows down body and mind before bed.', 'A steady ten-minute wind-down eases restless work thoughts.'],
      ['cue', '/kjuː/', 'noun', 'A familiar sound or signal that triggers a helpful habit automatically.', 'Soft evening piano notes become a clear sleep cue for the brain.'],
      ['dim', '/dɪm/', 'verb', 'To lower indoor light brightness gently.', 'Dim overhead lamps an hour before heading to sleep.'],
      ['acoustic', '/əˈkuː.stɪk/', 'adj', 'Played gently on natural wooden instruments without electric amplifiers.', 'Warm acoustic guitar melodies soothe busy evening nerves.'],
    ],
    [
      ['What problem occurs when jumping straight from bright laptops into bed?', ['Falling asleep in five seconds', 'A racing mind replaying emails for forty minutes', 'Cold pillows', 'Waking up early'], 1, 'Paragraph 1 mentions a racing mind for forty frustrated minutes.'],
      ['How long is the calming wind-down cue suggested in paragraph 2?', ['Ten minutes', 'Ninety minutes', 'Two hours', 'Thirty seconds'], 0, 'Paragraph 2 recommends a gentle ten-minute wind-down cue.'],
      ['Why does playing the exact same quiet playlist every night help?', ['It saves phone storage', 'Within two weeks, your nervous system links those notes straight with rest', 'It blocks sirens', 'It charges faster'], 1, 'Paragraph 3 explains your nervous system links those opening notes with peaceful rest.'],
      ['Which two instruments are suggested for the calm playlist?', ['Drums and trumpets', 'Acoustic guitar or piano', 'Electric violins and horns', 'Bells'], 1, 'Paragraph 2 suggests calm acoustic guitar or piano.'],
    ],
  ],
  [
    'read-sol-b77', 'Why Making Your Bed Takes Sixty Seconds and Steadies the Room', 'A1', 'Daily Order', 2,
    [
      'Smoothing a duvet and fluffing two pillows before breakfast might sound like an old-fashioned chore, yet interior organizers call it the highest-impact sixty-second habit in any small apartment.',
      'Because a bed fills nearly half the visual space of a bedroom, straightening the quilt immediately makes the whole room look calm and tidy — even if laundry still waits neatly in a corner basket.',
      'Returning home after a long wet commute to crisp, welcoming sheets feels instantly soothing at the end of a busy day.',
    ],
    [
      ['duvet', '/duːˈveɪ/', 'noun', 'A soft quilted bed cover filled with light down or cotton.', 'Smoothing the linen duvet takes barely half a minute.'],
      ['fluff', '/flʌf/', 'verb', 'To shake and pat pillows lightly so they look full and soft.', 'Fluff both cotton pillows right after airing the room.'],
      ['visual', '/ˈvɪʒ.u.əl/', 'adj', 'Relating to what your eyes immediately take in when entering a space.', 'A tidy bed calms almost half the visual area of a room.'],
      ['soothing', '/ˈsuː.ðɪŋ/', 'adj', 'Calm, gentle, and reassuring after a tiring day.', 'Climbing into crisp, smoothed sheets feels deeply soothing.'],
    ],
    [
      ['Why does making the bed have such a big effect on how a bedroom looks?', ['Blankets are colorful', 'The bed fills nearly half the visual space of the room', 'Windows stay cleaner', 'Floors shine'], 1, 'Paragraph 2 explains a bed fills nearly half the room’s visual space.'],
      ['About how long does straightening a duvet and two pillows take?', ['Sixty seconds', 'Fifteen minutes', 'Half an hour', 'Ten minutes'], 0, 'Paragraph 1 calls it a sixty-second habit.'],
      ['Does every other item in the room need to be spotless for this habit to help?', ['Yes, zero clutter allowed', 'No — even with corner laundry waiting, the room feels calmer', 'Only on weekends', 'Only in large houses'], 1, 'Paragraph 2 notes it calms the room even if laundry waits in a basket.'],
      ['When is the emotional payoff felt most strongly?', ['At noon lunch', 'Returning home after a long wet commute to crisp sheets', 'During breakfast', 'On holiday'], 1, 'Paragraph 3 highlights returning home after a long wet commute.'],
    ],
  ],
  [
    'read-sol-b78', 'How Visiting Local Hardware Shops Teaches Practical Home Care', 'A2', 'Neighborhood Shops', 2,
    [
      'Ordering a tiny cabinet screw from a giant warehouse website often means buying a plastic bag of fifty wrong-sized pieces and waiting three days for delivery.',
      'Stepping into an old-fashioned corner hardware store with your broken hinge right in your palm is an entirely different experience. The shopkeeper measures the metal thread in three seconds, pulls one exact brass screw from a wooden wall drawer, and charges fifteen cents.',
      'Many staff also gladly sketch simple repair steps on a scrap of paper, turning intimidating home fixes into easy ten-minute victories.',
    ],
    [
      ['hinge', '/hɪndʒ/', 'noun', 'The small jointed metal piece that lets a door or cabinet swing open.', 'Bring the loose brass cupboard hinge directly to the counter.'],
      ['intimidating', '/ɪnˈtɪm.ɪ.deɪ.tɪŋ/', 'adj', 'Seeming difficult or scary before you learn how simple it is.', 'Plumbing washers look intimidating until someone explains them kindly.'],
      ['scrap', '/skræp/', 'noun', 'A small leftover piece of paper for quick sketches or notes.', 'The friendly clerk drew a clear wiring diagram on a scrap of paper.'],
      ['victory', '/ˈvɪk.tər.i/', 'noun', 'A satisfying small success you feel proud of completing.', 'Fixing a squeaky pantry door yourself feels like a real victory.'],
    ],
    [
      ['What annoyance happens when ordering one tiny screw from a huge warehouse website?', ['Screws arrive painted', 'You often buy fifty wrong-sized pieces and wait days', 'Websites only sell wood', 'Shipping is too fast'], 1, 'Paragraph 1 notes buying fifty wrong-sized pieces and waiting three days.'],
      ['What smart thing should you bring inside a local hardware shop?', ['A photo from memory', 'The actual broken hinge or part in your palm', 'A giant toolbox', 'A receipt from last year'], 1, 'Paragraph 2 recommends bringing the broken hinge right in your palm.'],
      ['How much did the exact brass screw cost in paragraph 2?', ['Fifteen dollars', 'Fifteen cents', 'Five dollars', 'Free'], 1, 'Paragraph 2 mentions charging fifteen cents.'],
      ['How do helpful local clerks make repairs less scary?', ['By coming to your house free', 'By sketching clear steps on a scrap of paper', 'By selling books', 'By locking drawers'], 1, 'Paragraph 3 notes they sketch simple steps on a scrap of paper.'],
    ],
  ],
  [
    'read-sol-b79', 'Why Listening to Birds Beats Loud Alarms on Weekends', 'A1', 'Gentle Mornings', 2,
    [
      'Most weekday mornings begin with a sharp electronic siren that jolts sleepers straight out of deep rest with a pounding heart.',
      'On Saturday and Sunday, swapping that piercing beep for a gradual rising chime — or even cracking the bedroom window slightly so morning sparrows and soft daylight wake you naturally — changes the tone of the whole weekend.',
      'Waking gently without sudden shock leaves your shoulders loose and makes slow pancake mornings taste twice as good.',
    ],
    [
      ['jolt', '/dʒoʊlt/', 'verb', 'To shake or wake someone suddenly and uncomfortably.', 'Harsh electronic alarms jolt sleepers out of calm dreams.'],
      ['piercing', '/ˈpɪr.sɪŋ/', 'adj', 'Sharp, loud, and unpleasant to the ears.', 'Replace that piercing beep with gentle harp chimes.'],
      ['gradual', '/ˈɡrædʒ.u.əl/', 'adj', 'Rising slowly and smoothly step by step.', 'A gradual morning melody wakes your brain comfortably.'],
      ['crack', '/kræk/', 'verb', 'To open a window just a narrow couple of centimeters for air and sound.', 'Crack the bedroom window slightly on mild spring nights.'],
    ],
    [
      ['How does a sharp electronic alarm affect sleepers according to paragraph 1?', ['Leaves them peaceful', 'Jolts them out of rest with a pounding heart', 'Helps them dream longer', 'Improves appetite'], 1, 'Paragraph 1 describes being jolted awake with a pounding heart.'],
      ['What two gentler weekend wake-up options does paragraph 2 suggest?', ['Two louder bells', 'A gradual rising chime or a cracked window for birds and daylight', 'Turning on bright TVs', 'Setting three alarms'], 1, 'Paragraph 2 suggests a gradual chime or cracking the window for sparrows and light.'],
      ['How does waking gently affect the body?', ['Leaves shoulders loose and calm', 'Makes mornings rush past', 'Causes headaches', 'Delays breakfast'], 0, 'Paragraph 3 notes it leaves shoulders loose.'],
      ['What cheerful weekend breakfast is mentioned at the end?', ['Cold cereal', 'Slow pancake mornings', 'Quick protein bars', 'Dry toast'], 1, 'Paragraph 3 closes with slow pancake mornings.'],
    ],
  ],
  [
    'read-sol-b80', 'How Ferry Terminals Become Beloved City Meeting Points', 'A2', 'Harbor Life', 2,
    [
      'In waterfront cities such as Seattle, Hong Kong, and Izmir, wooden ferry piers serve as far more than quick commuter docks — they are lively open-air living rooms for the entire town.',
      'Before sunset, friends gather along the painted railings holding paper cones of roasted chestnuts or warm simit, watching white passenger boats glide cleanly into harbor slips while orange sky reflects off gentle waves.',
      'Even people with nowhere special to travel stroll down to the pier simply to feel sea salt breeze and watch neighbors come home.',
    ],
    [
      ['slip', '/slɪp/', 'noun', 'A narrow docking lane between piers where a ferry ties up safely.', 'The evening boat glided smoothly into its wooden harbor slip.'],
      ['glide', '/ɡlaɪd/', 'verb', 'To move across water smoothly and effortlessly.', 'White ferries glided quietly past the anchored sailboats.'],
      ['reflect', '/rɪˈflekt/', 'verb', 'To mirror sky color or light across a calm water surface.', 'Amber sunset clouds reflected clearly across the bay waves.'],
      ['waterfront', '/ˈwɔː.tər.frʌnt/', 'noun', 'The lively edge of a town bordering a sea, bay, or river.', 'Families gathered along the breezy stone waterfront at dusk.'],
    ],
    [
      ['Which three waterfront cities are cited in paragraph 1?', ['Seattle, Hong Kong, and Izmir', 'Denver, Vienna, and Prague', 'Zurich, Madrid, and Bern', 'Paris, Milan, and Warsaw'], 0, 'Paragraph 1 names Seattle, Hong Kong, and Izmir.'],
      ['What warm snacks do friends hold along the railings at sunset?', ['Ice pops and chips', 'Roasted chestnuts or warm simit', 'Cold salads', 'Boxed pasta'], 1, 'Paragraph 2 mentions roasted chestnuts or warm simit.'],
      ['Why do locals without travel plans still stroll down to ferry piers?', ['To check ticket prices', 'To feel sea breeze and watch neighbors come home', 'To buy cars', 'To avoid parks'], 1, 'Paragraph 3 highlights sea salt breeze and watching neighbors return.'],
      ['What warm metaphor does paragraph 1 use for ferry piers?', ['Busy factories', 'Open-air living rooms for the entire town', 'Silent museums', 'Shopping halls'], 1, 'Paragraph 1 calls them open-air living rooms.'],
    ],
  ],
  [
    'read-sol-b81', 'Why Keeping a Small Notebook by the Bed Quiets Racing Thoughts', 'A2', 'Mindful Rest', 2,
    [
      'Just when you turn off the bedside lamp at eleven, your brain suddenly remembers three urgent chores: buy dentist floss, reply to Aunt Nadia, and locate the blue umbrella before rain hits tomorrow.',
      'Trying to memorize those tasks in the dark keeps your mind wide awake out of fear you will forget them by morning. Reaching over to scribble three quick words on a tiny paper pad beside your clock immediately lets your brain let go.',
      'Knowing every reminder sits safely on paper allows peaceful sleep to return within minutes.',
    ],
    [
      ['let go', '/let ɡoʊ/', 'phrase', 'To stop worrying or clinging mentally to a stressful thought.', 'Writing reminders down helps a tired mind finally let go.'],
      ['locate', '/ˈloʊ.keɪt/', 'verb', 'To find where an object has been placed.', 'We needed to locate the folding umbrella before Tuesday rain.'],
      ['reminder', '/rɪˈmaɪn.dər/', 'noun', 'A brief written note ensuring you do not forget an action later.', 'A three-word bedside reminder beats lying awake worrying.'],
      ['urgent', '/ˈɜːr.dʒənt/', 'adj', 'Needing attention soon and hard to ignore.', 'Tiny chores always feel surprisingly urgent at eleven at night.'],
    ],
    [
      ['Why does trying to memorize late-night reminders keep people awake?', ['Beds get noisy', 'Your mind stays alert fearing you will forget them by morning', 'Lamps stay bright', 'Clocks tick loudly'], 1, 'Paragraph 2 explains the mind stays awake fearing it will forget them.'],
      ['Where should the tiny paper pad be kept?', ['In the kitchen drawer', 'Right beside your bedside clock', 'In your coat pocket', 'Under the sofa'], 1, 'Paragraph 2 suggests beside your clock.'],
      ['How long a note is needed to relax your brain?', ['A full diary page', 'Just three quick words', 'Ten full sentences', 'A budget sheet'], 1, 'Paragraph 2 says scribble three quick words.'],
      ['How quickly does calm sleep often return once tasks are on paper?', ['Within minutes', 'After three hours', 'Only at dawn', 'Never'], 0, 'Paragraph 3 notes peaceful sleep returns within minutes.'],
    ],
  ],
  [
    'read-sol-b82', 'How Learning Basic Coffee Ratios Saves Money Every Morning', 'A2', 'Daily Craft', 2,
    [
      'Buying one specialty café latte every weekday morning feels tiny at four or five dollars, yet across a full working year that routine quietly climbs past twelve hundred dollars.',
      'Brewing genuinely delicious café-grade coffee at home takes three minutes and needs no expensive chrome machine. A simple glass pour-over cone, freshly ground beans, hot water just off the boil, and a balanced ratio of one tablespoon of coffee per mug deliver sweet, smooth richness every single time.',
      'Saving café visits for leisurely Saturday mornings makes them feel like a real treat while keeping a thousand dollars in your pocket.',
    ],
    [
      ['ratio', '/ˈreɪ.ʃi.oʊ/', 'noun', 'The balanced proportion comparing two ingredients such as coffee and water.', 'Using a clean coffee-to-water ratio avoids bitter cups.'],
      ['pour-over', '/ˈpɔːrˌoʊ.vər/', 'noun', 'A simple cone filter where hot water drips slowly through ground coffee.', 'A ceramic pour-over cone brews crisp coffee in three minutes.'],
      ['leisurely', '/ˈliː.ʒər.li/', 'adj', 'Unhurried, relaxed, and savored slowly.', 'Saving cafés for leisurely Saturday mornings feels genuinely special.'],
      ['off the boil', '/ɒf ðə bɔɪl/', 'phrase', 'Allowed to cool for thirty seconds right after boiling so it does not scorch coffee.', 'Let kettle water rest thirty seconds off the boil before pouring.'],
    ],
    [
      ['Roughly how much can one weekday specialty latte add up to over a year?', ['Two hundred dollars', 'Over twelve hundred dollars', 'Fifty dollars', 'Ten thousand dollars'], 1, 'Paragraph 1 notes it quietly climbs past twelve hundred dollars.'],
      ['What affordable brewing tool is recommended in paragraph 2?', ['A three-thousand-dollar espresso bar', 'A simple glass pour-over cone', 'A microwave bowl', 'A giant urn'], 1, 'Paragraph 2 recommends a simple glass pour-over cone.'],
      ['What simple home coffee ratio does paragraph 2 suggest?', ['One tablespoon of freshly ground coffee per mug', 'Half a cup per mug', 'One pinch per pot', 'Ten spoons'], 0, 'Paragraph 2 specifies one tablespoon per mug.'],
      ['When does paragraph 3 suggest still enjoying neighborhood cafés?', ['Never again', 'On leisurely Saturday mornings as a real treat', 'Every evening', 'Only when traveling'], 1, 'Paragraph 3 suggests saving café visits for leisurely Saturday mornings.'],
    ],
  ],
  [
    'read-sol-b83', 'Why Rotating Pantry Jars Stops Forgotten Expired Food', 'A1', 'Smart Kitchen', 2,
    [
      'Deep kitchen shelves hide a sneaky habit: whenever you return from shopping with a fresh can of chickpeas or a new bag of brown rice, you naturally push it right in front of older boxes.',
      'Restaurant kitchens prevent waste with one clear three-word rule: "First in, first out." Simply slide older cans forward to the front row and tuck brand-new groceries neatly behind them.',
      'That ten-second habit guarantees every grain, spice, and tomato jar gets eaten fresh instead of expiring quietly in the dark back corner.',
    ],
    [
      ['sneaky', '/ˈsniː.ki/', 'adj', 'Quietly happening without you noticing right away.', 'Pushing new cans to the front is a sneaky cause of kitchen waste.'],
      ['expire', '/ɪkˈspaɪər/', 'verb', 'To pass the fresh best-by date on a food package.', 'Rotating jars stops oats and beans from expiring forgotten in back.'],
      ['chickpea', '/ˈtʃɪk.piː/', 'noun', 'A small round creamy bean used in hummus, curries, and stews.', 'Always check older chickpea cans before opening new ones.'],
      ['pantry', '/ˈpæn.tri/', 'noun', 'A cool cupboard or small closet storing dry foods and jars.', 'A tidy pantry makes planning weeknight soups effortless.'],
    ],
    [
      ['What common shopping habit causes food to expire in the back of shelves?', ['Buying too little', 'Placing new groceries directly in front of older items', 'Cooking daily', 'Reading dates'], 1, 'Paragraph 1 notes naturally pushing new items right in front of older boxes.'],
      ['What three-word rule do restaurant kitchens use to prevent waste?', ['Buy twice daily', 'First in, first out', 'Always cook cold', 'Keep jars dark'], 1, 'Paragraph 2 quotes "First in, first out."'],
      ['Where should brand-new cans be placed when unpacking grocery bags?', ['Right at the very front', 'Neatly behind older cans', 'On the dining table', 'Inside the oven'], 1, 'Paragraph 2 advises tucking brand-new items behind older ones.'],
      ['How long does sliding older cans forward take?', ['Ten minutes', 'Ten seconds', 'Half an hour', 'Two days'], 1, 'Paragraph 3 calls it a ten-second habit.'],
    ],
  ],
  [
    'read-sol-b84', 'How Public Botanical Conservatories Brighten Gray Winter Days', 'A2', 'City Escapes', 2,
    [
      'By late February, weeks of bare gray tree branches and chilly drizzle can drain everyone’s cheer. Fortunately, many northern cities house grand Victorian glasshouses right inside public parks.',
      'Step through heavy wooden doors out of freezing wind, and instantly you stand beneath towering banana palms, fragrant blooming orchids, mossy stone waterfalls, and warm humid air smelling of rich tropical earth.',
      'An hour spent sketching ferns or reading on a warm stone bench inside a conservatory restores bright summer optimism for barely the price of a bus ticket.',
    ],
    [
      ['conservatory', '/kənˈsɜːr.və.tɔːr.i/', 'noun', 'A grand sunlit glass building housing exotic plants year-round.', 'The park’s Victorian glass conservatory stays lush even in January snow.'],
      ['orchid', '/ˈɔːr.kɪd/', 'noun', 'A graceful tropical flower prized for vivid petals and gentle scent.', 'Hundreds of purple and white orchids bloomed above the warm mist.'],
      ['mossy', '/ˈmɒs.i/', 'adj', 'Covered softly with tiny green velvet-like moss.', 'Cool streams trickled over mossy stone rocks inside the fern room.'],
      ['optimism', '/ˈɒp.tɪ.mɪ.zəm/', 'noun', 'A bright, hopeful, cheerful outlook.', 'An hour among lush tropical leaves restores winter optimism quickly.'],
    ],
    [
      ['Which winter month is described as especially gray and dreary in paragraph 1?', ['Late February', 'June', 'August', 'October'], 0, 'Paragraph 1 starts with late February.'],
      ['What awaits visitors right behind the glasshouse doors?', ['Ice skating rinks', 'Banana palms, blooming orchids, mossy waterfalls, and warm earth air', 'Silent book stacks', 'Cold marble statues'], 1, 'Paragraph 2 describes banana palms, orchids, mossy waterfalls, and warm humid air.'],
      ['How expensive is visiting a public park conservatory according to paragraph 3?', ['Hundreds of dollars', 'Barely the price of a bus ticket', 'Members only', 'Requires flights'], 1, 'Paragraph 3 says barely the price of a bus ticket.'],
      ['What quiet activities does paragraph 3 suggest enjoying inside?', ['Playing loud sports', 'Sketching ferns or reading on a warm stone bench', 'Cooking lunch', 'Making business calls'], 1, 'Paragraph 3 suggests sketching ferns or reading on a stone bench.'],
    ],
  ],
  [
    'read-sol-b85', 'Why Wearing Layers Beats One Giant Heavy Winter Coat', 'A1', 'Smart Dressing', 2,
    [
      'Stepping onto a heated commuter subway wearing one giant puffy parka often means sweating uncomfortably underground, then stepping back into freezing street wind completely chilled.',
      'Experienced cold-weather locals rely on three smart thin layers instead: a soft breathable cotton or wool base shirt, a warm mid-layer sweater, and a light windproof outer shell.',
      'Unzipping or slipping off one light cardigan indoors takes five seconds and keeps you comfortable smoothly from icy sidewalks straight to cozy cafés.',
    ],
    [
      ['parka', '/ˈpɑːr.kə/', 'noun', 'A very thick heavy winter coat with an insulated hood.', 'A giant parka feels stifling inside warm crowded train cars.'],
      ['windproof', '/ˈwɪnd.pruːf/', 'adj', 'Woven tightly so cold chilly breezes cannot pass through.', 'A light windproof shell blocks harbor gusts remarkably well.'],
      ['chilled', '/tʃɪld/', 'adj', 'Cold and shivering slightly after sudden temperature shifts.', 'Sweating on the subway leaves you chilled back on snowy streets.'],
      ['base layer', '/beɪs ˈleɪ.ər/', 'phrase', 'The soft thin first shirt worn closest to your skin for warmth.', 'A fine merino wool base layer stays cozy without bulky weight.'],
    ],
    [
      ['What problem occurs when wearing one giant heavy parka on heated subways?', ['It tears easily', 'You sweat underground and then get chilled outside', 'It blocks doors', 'It turns wet'], 1, 'Paragraph 1 explains sweating indoors and then getting chilled in icy wind.'],
      ['How many smart thin layers do experienced winter locals wear?', ['One thick layer', 'Three thin layers', 'Six sweaters', 'Two coats'], 1, 'Paragraph 2 recommends three smart thin layers.'],
      ['What are the three recommended layers?', ['Silk, fur, and plastic', 'A breathable base shirt, a warm mid-layer sweater, and a windproof outer shell', 'Three denim jackets', 'Two vests and a cape'], 1, 'Paragraph 2 lists base shirt, mid-layer sweater, and windproof outer shell.'],
      ['How quickly can you adjust comfort indoors with layered clothes?', ['In five seconds', 'In ten minutes', 'Not at all', 'Only at home'], 0, 'Paragraph 3 says unzipping or removing one light cardigan takes five seconds.'],
    ],
  ],
  [
    'read-sol-b86', 'How Short Midday Walks Break Afternoon Brain Fog', 'A2', 'Focus & Energy', 2,
    [
      'Around two-thirty every workday afternoon, many office workers feel a heavy wave of "brain fog" where reading the same paragraph three times still barely makes sense.',
      'Instead of pouring a third shaky cup of espresso, try stepping outside without headphones for twelve crisp minutes around two city blocks. Natural daylight, rhythmic footsteps, and shifting distant views wake up tired attention networks far faster than caffeine.',
      'Returning to your desk with rosy cheeks and clear eyes often doubles productivity across the rest of the afternoon.',
    ],
    [
      ['brain fog', '/breɪn fɒɡ/', 'phrase', 'A sluggish, fuzzy mental feeling that makes focusing hard.', 'A brisk walk outside clears stubborn mid-afternoon brain fog.'],
      ['shaky', '/ˈʃeɪ.ki/', 'adj', 'Slightly jittery or nervous from too much caffeine.', 'Skipping that third shaky espresso keeps evenings calm.'],
      ['rhythmic', '/ˈrɪð.mɪk/', 'adj', 'Moving in a steady, regular, natural beat.', 'Rhythmic brisk footsteps boost steady blood flow to the brain.'],
      ['rosy', '/ˈroʊ.zi/', 'adj', 'Warm, healthy pink from cool fresh outdoor air.', 'Cool autumn air brought rosy color back to our cheeks.'],
    ],
    [
      ['Around what afternoon time does workplace "brain fog" commonly hit?', ['Nine-thirty', 'Two-thirty', 'Five-fifty', 'Eleven'], 1, 'Paragraph 1 pinpoints around two-thirty every workday.'],
      ['How long an outdoor walk does paragraph 2 suggest?', ['Twelve crisp minutes', 'One full hour', 'Two minutes', 'Forty-five minutes'], 0, 'Paragraph 2 suggests twelve crisp minutes around two blocks.'],
      ['What gadget does paragraph 2 suggest leaving behind during the walk?', ['Glasses', 'Headphones', 'Keys', 'Shoes'], 1, 'Paragraph 2 specifies stepping outside without headphones.'],
      ['What three natural elements wake up tired attention during the walk?', ['Coffee, loud music, and cold water', 'Natural daylight, rhythmic footsteps, and shifting distant views', 'Elevators and stairs', 'Sweet snacks'], 1, 'Paragraph 2 lists daylight, rhythmic footsteps, and shifting distant views.'],
    ],
  ],
  [
    'read-sol-b87', 'Why Keeping a Small Sewing Chalk Pencil Helps Simple Hemming', 'A2', 'Practical Craft', 2,
    [
      'Buying a great pair of cotton trousers that happen to drag two centimeters below your heels does not always require an expensive boutique tailor.',
      'With a tiny white tailor’s chalk pencil, two straight pins, and a simple blind stitch learned from a five-minute clip, anyone can mark a straight hem neatly while standing in front of a mirror. Chalk marks brush completely clean with one swipe of a dry cloth.',
      'Knowing how to shorten a cuff or mend a pocket gives you quiet independence and opens up wonderful finds at vintage clothing shops.',
    ],
    [
      ['drag', '/dræɡ/', 'verb', 'To hang too long and scrape along the ground as you walk.', 'Hem long trousers quickly so the cuffs never drag on wet streets.'],
      ['hem', '/hem/', 'verb', 'To fold and sew the bottom edge of trousers or a skirt neatly.', 'She hemmed two pairs of linen pants in twenty minutes.'],
      ['swipe', '/swaɪp/', 'noun', 'One quick light brushing motion with a hand or cloth.', 'White tailor’s chalk disappears with one dry cloth swipe.'],
      ['independence', '/ˌɪn.dɪˈpen.dəns/', 'noun', 'Calm self-reliance in handling everyday tasks yourself.', 'Basic mending skills build practical everyday independence.'],
    ],
    [
      ['What makes tailor’s chalk better than ink pens for marking trouser hems?', ['It glows in the dark', 'Chalk marks brush completely clean with one dry cloth swipe', 'It stays permanent', 'It glues fabric'], 1, 'Paragraph 2 notes chalk marks brush completely clean with one dry swipe.'],
      ['About how long does learning a simple blind stitch take?', ['Three weeks', 'A five-minute clip', 'Two full courses', 'One month'], 1, 'Paragraph 2 mentions learning from a five-minute clip.'],
      ['What fun shopping benefit comes with basic hemming skills?', ['Free shipping', 'Unlocking great finds at vintage clothing shops', 'Store discounts', 'Faster checkouts'], 1, 'Paragraph 3 notes opening up wonderful finds at vintage shops.'],
      ['Where should you stand while pinning and marking trouser length?', ['In front of a mirror', 'On a kitchen chair', 'In a dark closet', 'Outdoors'], 0, 'Paragraph 2 mentions standing in front of a mirror.'],
    ],
  ],
  [
    'read-sol-b88', 'How City Pocket Parks Turn Unused Corners Into Calm Oases', 'A2', 'Urban Design', 2,
    [
      'Great urban green space does not always require huge hundred-acre royal gardens. Sometimes a tiny triangular corner lot no wider than two parked buses transforms a busy commercial street completely.',
      'Landscape architects plant three fast-growing shade trees, add four curved timber benches, place one quiet trickling stone fountain to soften street hum, and border the lot with fragrant rosemary bushes.',
      'Delivery riders eat peaceful lunches there, toddlers watch pigeons safely, and tired shoppers rest their feet in green shade right downtown.',
    ],
    [
      ['oasis', '/oʊˈeɪ.sɪs/', 'noun', 'A calm, green, refreshing refuge in the middle of a noisy city.', 'A corner pocket park creates a cool green oasis downtown.'],
      ['trickling', '/ˈtrɪk.lɪŋ/', 'adj', 'Flowing gently in a thin soothing stream of water.', 'Soft trickling fountain water masks distant avenue traffic nicely.'],
      ['border', '/ˈbɔːr.dər/', 'verb', 'To edge neatly around the outside rim of a garden or path.', 'Low rosemary bushes bordered the little brick plaza warmly.'],
      ['commercial', '/kəˈmɜːr.ʃəl/', 'adj', 'Filled with busy shops, offices, and daily street business.', 'Even tight commercial avenues feel friendlier with small trees.'],
    ],
    [
      ['About how narrow can a helpful city pocket park be?', ['Two kilometers wide', 'No wider than two parked buses', 'The size of an airport', 'Ten blocks square'], 1, 'Paragraph 1 says no wider than two parked buses.'],
      ['Why do designers often add a small trickling fountain in pocket parks?', ['For washing cars', 'To gently soften noisy street hum', 'To grow fish', 'To light paths'], 1, 'Paragraph 2 notes a trickling fountain softens street hum.'],
      ['What fragrant herb borders the example lot in paragraph 2?', ['Garlic', 'Rosemary bushes', 'Corn', 'Mint only'], 1, 'Paragraph 2 mentions fragrant rosemary bushes.'],
      ['Which three groups are pictured enjoying the pocket park?', ['Pilots, sailors, and chefs', 'Delivery riders, toddlers, and tired shoppers', 'Mechanics and bankers', 'Tour buses'], 1, 'Paragraph 3 lists delivery riders, toddlers, and tired shoppers.'],
    ],
  ],
  [
    'read-sol-b89', 'Why Keeping One Small First-Meal Ingredient Ready Saves Busy Mornings', 'A1', 'Morning Ease', 2,
    [
      'Rushing out the apartment door on an empty stomach almost always leads to sluggish focus by ten-thirty and an expensive impulse pastry from the nearest station kiosk.',
      'Spending two quiet minutes before bedtime preparing "overnight oats" changes weekday mornings completely. Stir half a cup of rolled oats, milk or yogurt, a drizzle of honey, and a pinch of cinnamon inside a clean glass jar, then chill overnight.',
      'By seven in the morning, the oats are creamy, tender, and ready to top with fresh apple slices in ten seconds flat.',
    ],
    [
      ['impulse', '/ˈɪm.pʌls/', 'adj', 'Bought suddenly without planning because of hunger or rush.', 'Prepared breakfasts eliminate pricey impulse station snacks.'],
      ['rolled oats', '/roʊld oʊts/', 'phrase', 'Flat steamed oat grains that soften smoothly overnight.', 'Half a cup of rolled oats keeps morning energy steady until noon.'],
      ['drizzle', '/ˈdrɪz.əl/', 'noun', 'A light thin stream of honey or olive oil poured over food.', 'Top chilled oats with sliced apples and a light drizzle of honey.'],
      ['creamy', '/ˈkriː.mi/', 'adj', 'Smooth, rich, and pleasantly soft in texture.', 'Soaking oats overnight turns them wonderfully creamy by sunrise.'],
    ],
    [
      ['When does paragraph 2 recommend preparing overnight oats?', ['At noon', 'For two quiet minutes before bedtime', 'Five minutes before the bus', 'On Friday afternoon'], 1, 'Paragraph 2 advises two quiet minutes before bedtime.'],
      ['What common weekday mistake does prepared breakfast prevent?', ['Missing dinner', 'Sluggish mid-morning focus and pricey impulse pastries', 'Sleeping too long', 'Forgetting coats'], 1, 'Paragraph 1 cites sluggish ten-thirty focus and impulse pastries.'],
      ['How long does topping and grabbing the jar take at seven in the morning?', ['Twenty minutes', 'Ten seconds flat', 'Half an hour', 'Five minutes'], 1, 'Paragraph 3 notes topping with apple slices takes ten seconds flat.'],
      ['What sweet natural topping is mixed inside the glass jar?', ['White frosting', 'A drizzle of honey and a pinch of cinnamon', 'Chocolate syrup', 'Butter'], 1, 'Paragraph 2 lists a drizzle of honey and a pinch of cinnamon.'],
    ],
  ],
  [
    'read-sol-b90', 'How Small Town Weekend Markets Keep Traditional Crafts Alive', 'A2', 'Craft & Culture', 2,
    [
      'In an era of identical factory-stamped mugs shipped across oceans, strolling through a small town weekend craft market feels refreshingly human.',
      'Under white canvas tents, local woodturners polish smooth olive-wood salad spoons, potters arrange slightly speckled stoneware teacups, and textile weavers display soft hand-dyed linen napkins.',
      'Buying one handmade mug directly from the artisan who shaped it supports regional workshops and turns everyday morning coffee into a small tactile pleasure.',
    ],
    [
      ['speckled', '/ˈspek.əld/', 'adj', 'Dotted naturally with tiny warm mineral flecks across clay or glaze.', 'She picked two warm speckled stoneware tea mugs at the craft fair.'],
      ['artisan', '/ˈɑːr.tɪ.zən/', 'noun', 'A skilled craftsperson who shapes objects carefully by hand.', 'Chatting directly with local artisans makes every piece memorable.'],
      ['tactile', '/ˈtæk.taɪl/', 'adj', 'Pleasant and rewarding to touch and hold in your hands.', 'Handmade ceramic rims give morning tea a warm tactile joy.'],
      ['identical', '/aɪˈden.tɪ.kəl/', 'adj', 'Exactly the same with zero individual warmth or variation.', 'Hand-thrown pottery feels warmer than identical factory dishes.'],
    ],
    [
      ['What three kinds of local makers are featured under the canvas tents?', ['Bakers, tailors, and mechanics', 'Woodturners, potters, and textile weavers', 'Painters, pilots, and builders', 'Jewelers only'], 1, 'Paragraph 2 names woodturners, potters, and textile weavers.'],
      ['What wood are the smooth salad spoons carved from?', ['Pine', 'Olive wood', 'Balsa', 'Plywood'], 1, 'Paragraph 2 mentions smooth olive-wood salad spoons.'],
      ['What makes buying directly from an artisan special?', ['Zero waiting', 'It supports regional workshops and adds tactile pleasure to daily routines', 'Mugs never break', 'Items are free'], 1, 'Paragraph 3 highlights supporting workshops and everyday tactile pleasure.'],
      ['What do weekend craft stalls contrast with in paragraph 1?', ['Libraries', 'Identical factory-stamped mugs shipped across oceans', 'Grocery shops', 'Parks'], 1, 'Paragraph 1 contrasts them with identical factory-stamped goods.'],
    ],
  ],
  [
    'read-sol-b91', 'Why Reviewing Three New English Words Before Sleep Locks Them In', 'A2', 'Memory & Study', 2,
    [
      'Cramming fifty unfamiliar vocabulary flashcards during a rushed lunchtime rarely leaves more than four or five words intact by Friday afternoon.',
      'Memory researchers highlight a calmer strategy: choose just three genuinely useful new words you met today, read each example sentence aloud once before turning off your bedside lamp, and picture a real moment where you would say it.',
      'While you sleep peacefully overnight, your brain quietly sorts and strengthens those three recent memories so they pop right out effortlessly in real conversation.',
    ],
    [
      ['cram', '/kræm/', 'verb', 'To try forcing far too many facts into memory in one hurried session.', 'Cramming fifty cards at lunch rarely builds lasting recall.'],
      ['intact', '/ɪnˈtækt/', 'adj', 'Whole, solid, and still clearly remembered later.', 'Slow daily review keeps new phrases intact for months.'],
      ['strengthen', '/ˈstreŋ.θən/', 'verb', 'To make memory links firmer and quicker to recall.', 'Deep overnight sleep naturally strengthens freshly reviewed words.'],
      ['pop out', '/pɒp aʊt/', 'phrase', 'To come naturally and smoothly to mind while speaking.', 'Well-practiced collocations pop out effortlessly in chat.'],
    ],
    [
      ['What happens when learners try cramming fifty flashcards at lunch?', ['They remember all fifty', 'Barely four or five remain intact by Friday', 'They sleep faster', 'They lose their cards'], 1, 'Paragraph 1 notes rarely more than four or five stay intact by Friday.'],
      ['How many new words does paragraph 2 suggest reviewing before sleep?', ['Twenty-five', 'Just three genuinely useful words', 'One hundred', 'Ten idioms'], 1, 'Paragraph 2 advises choosing just three useful words.'],
      ['What active mental step accompanies reading each example sentence aloud?', ['Copying it twenty times', 'Picturing a real moment where you would say it', 'Translating it twice', 'Closing your ears'], 1, 'Paragraph 2 recommends picturing a real moment where you would say it.'],
      ['When does the brain quietly strengthen those freshly reviewed memories?', ['During peaceful overnight sleep', 'During loud commutes', 'While scrolling phones', 'Only on Mondays'], 0, 'Paragraph 3 explains sleep sorts and strengthens recent memories.'],
    ],
  ],
  [
    'read-sol-b92', 'How Quiet Courtyard Gardens Cool Down Hot Apartment Blocks', 'A2', 'Green Cities', 2,
    [
      'Wide bare asphalt parking lots soak up scorching July sunlight all afternoon and radiate trapped heat straight back into open apartment windows until midnight.',
      'Older Mediterranean and Central European apartment blocks solved that problem centuries ago with shared green interior courtyards. Tall linden trees cast deep cool shade across pale paving stones, climbing ivy wraps warm brick walls, and hanging laundry catches gentle evening drafts.',
      'Residents living around planted courtyards enjoy indoor rooms up to four degrees cooler without cranking noisy air conditioners all night.',
    ],
    [
      ['scorching', '/ˈskɔːr.tʃɪŋ/', 'adj', 'Extremely hot and baking under intense summer sun.', 'Bare dark asphalt traps scorching July sunlight until midnight.'],
      ['radiate', '/ˈreɪ.di.eɪt/', 'verb', 'To send stored warmth slowly outward into surrounding air.', 'Sun-baked concrete continues to radiate heat long after dusk.'],
      ['draft', '/dræft/', 'noun', 'A light cool stream of moving evening air.', 'Courtyard windows catch gentle cool evening drafts naturally.'],
      ['crank', '/kræŋk/', 'verb', 'To run a heater or air conditioner loudly at maximum power.', 'Shade trees save families from cranking loud cooling units all night.'],
    ],
    [
      ['Why do wide dark asphalt lots make nearby apartments hotter at night?', ['They block wind', 'They soak up sun all afternoon and radiate heat until midnight', 'They reflect snow', 'They attract noise'], 1, 'Paragraph 1 explains dark asphalt radiates trapped heat until midnight.'],
      ['Which tree is mentioned casting cool shade across older courtyards?', ['Tall linden trees', 'Palm saplings', 'Apple shrubs', 'Cactus'], 0, 'Paragraph 2 names tall linden trees.'],
      ['How much cooler can rooms facing planted courtyards stay?', ['Up to four degrees cooler', 'Twenty degrees cooler', 'Half a degree', 'No difference'], 0, 'Paragraph 3 notes rooms stay up to four degrees cooler.'],
      ['What noisy household appliance do cool courtyards help residents use less?', ['Dishwashers', 'Air conditioners', 'Toasters', 'Blenders'], 1, 'Paragraph 3 mentions avoiding cranking noisy air conditioners all night.'],
    ],
  ],
  [
    'read-sol-b93', 'Why Keeping One Extra Pair of Dry Socks Transforms Rainy Trips', 'A1', 'Travel Smarts', 2,
    [
      'Unexpected autumn downpours rarely ruin a weekend walking tour by themselves — rain jackets keep shoulders dry easily. What truly steals all cheer is squelching around a museum in icy, soaked cotton socks for four hours.',
      'Experienced day-trippers tuck one rolled pair of warm dry merino wool socks inside a tiny sealed pouch at the bottom of their backpack. It weighs sixty grams and takes less space than a folded map.',
      'Ducking into a warm café to change into fresh dry socks turns a miserable soggy afternoon back into a cozy adventure in thirty seconds.',
    ],
    [
      ['downpour', '/ˈdaʊn.pɔːr/', 'noun', 'A sudden heavy burst of pouring rain.', 'A sudden autumn downpour caught tourists without umbrellas.'],
      ['squelch', '/skweltʃ/', 'verb', 'To make wet, soggy sucking sounds inside soaked shoes while walking.', 'Nobody enjoys squelching across museum marble in wet sneakers.'],
      ['pouch', '/paʊtʃ/', 'noun', 'A small soft zippered or sealed bag for keeping items dry.', 'Keep spare wool socks dry inside a tiny waterproof pouch.'],
      ['soggy', '/ˈsɒɡ.i/', 'adj', 'Uncomfortably heavy and wet from rain.', 'Dry socks rescue any soggy autumn sightseeing afternoon.'],
    ],
    [
      ['What actually ruins a rainy walking tour more than rain on a jacket?', ['Late buses', 'Walking for hours in icy, soaked cotton socks', 'Crowded shops', 'Closed parks'], 1, 'Paragraph 1 notes squelching in icy, soaked socks steals all cheer.'],
      ['What sock fabric does paragraph 2 recommend packing as a spare?', ['Thin nylon', 'Warm dry merino wool', 'Heavy rubber', 'Paper liners'], 1, 'Paragraph 2 suggests merino wool socks.'],
      ['About how much does a spare pair of rolled socks weigh?', ['Five hundred grams', 'Sixty grams', 'Two kilos', 'One kilo'], 1, 'Paragraph 2 says sixty grams.'],
      ['How quickly can changing socks in a warm café turn the mood around?', ['In thirty seconds', 'In two hours', 'By next day', 'After lunch'], 0, 'Paragraph 3 notes it turns the afternoon around in thirty seconds.'],
    ],
  ],
  [
    'read-sol-b94', 'How Public Chess Tables Bring Generations Together in City Parks', 'A2', 'Civic Life', 2,
    [
      'Along shaded gravel walkways from New York’s Washington Square to neighborhood parks in Belgrade and Baku, sturdy stone tables inlaid with black-and-white chessboards draw lively rings of onlookers every mild afternoon.',
      'A seventeen-year-old university student sits quietly opposite a seventy-eight-year-old retired clockmaker. Neither needs to share the exact same hometown or generation — sixty-four squares provide an instant universal language.',
      'Friendly murmurs of admiration greet clever knight moves, reminding everyone how easily simple public games bridge wide age gaps.',
    ],
    [
      ['inlaid', '/ˌɪnˈleɪd/', 'adj', 'Set neatly flush into stone or wood in a decorative pattern.', 'Permanent stone tables feature inlaid black-and-white boards.'],
      ['onlooker', '/ˈɒnˌlʊk.ər/', 'noun', 'A friendly passerby who pauses to watch a game or street performance.', 'A quiet ring of smiling onlookers gathered around the final match.'],
      ['murmur', '/ˈmɜːr.mər/', 'noun', 'A soft, gentle ripple of admiring voices.', 'Soft murmurs of admiration followed the bold queen sacrifice.'],
      ['bridge', '/brɪdʒ/', 'verb', 'To connect two very different groups smoothly together.', 'Outdoor chess tables effortlessly bridge wide age gaps.'],
    ],
    [
      ['Which three cities or parks are mentioned for outdoor chess tables?', ['Washington Square (New York), Belgrade, and Baku', 'London, Tokyo, and Cairo', 'Oslo, Lima, and Sydney', 'Rome and Athens'], 0, 'Paragraph 1 mentions New York’s Washington Square, Belgrade, and Baku.'],
      ['What two generations are pictured playing together in paragraph 2?', ['Two toddlers', 'A seventeen-year-old student and a seventy-eight-year-old retired clockmaker', 'Two office managers', 'A chef and pilot'], 1, 'Paragraph 2 pictures a 17-year-old student and a 78-year-old retired clockmaker.'],
      ['What provides an instant universal language between players?', ['Loud rules', 'The sixty-four squares of the chessboard', 'Printed guides', 'Phone translators'], 1, 'Paragraph 2 calls the sixty-four squares an instant universal language.'],
      ['How do onlookers react to clever moves?', ['By shouting loudly', 'With friendly murmurs of admiration', 'By leaving', 'By clapping drums'], 1, 'Paragraph 3 notes friendly murmurs of admiration.'],
    ],
  ],
  [
    'read-sol-b95', 'Why Keeping Fresh Lemons on Hand Rescues Almost Any Weeknight Meal', 'A1', 'Cooking Basics', 2,
    [
      'Sometimes a homemade pot of lentil soup, roasted broccoli, or pan-seared fish tastes completely fine yet strangely flat — even after you have already added plenty of sea salt.',
      'Professional cooks know the quiet missing spark is almost always bright acidity. Squeezing half a fresh yellow lemon over the hot dish right before serving wakes up hidden herbs, balances rich olive oil, and makes simple vegetables taste restaurant-bright immediately.',
      'Keeping four firm lemons in the fridge crisper costs pennies and elevates humble weeknight cooking all week long.',
    ],
    [
      ['flat', '/flæt/', 'adj', 'Lacking bright lively flavor even when properly salted.', 'A squeeze of fresh citrus instantly lifts flat vegetable soup.'],
      ['acidity', '/əˈsɪd.ə.ti/', 'noun', 'Bright, crisp, tangy freshness from lemon, lime, or vinegar.', 'A touch of gentle acidity balances rich roasted olive oil.'],
      ['crisper', '/ˈkrɪs.pər/', 'noun', 'The bottom clear drawer inside a refrigerator that keeps produce firm.', 'Lemons stay firm and juicy for weeks inside the fridge crisper.'],
      ['elevate', '/ˈel.ɪ.veɪt/', 'verb', 'To lift a simple everyday dish to a noticeably brighter level.', 'Fresh herbs and lemon zest elevate simple baked fish easily.'],
    ],
    [
      ['When a salted dish still tastes slightly flat, what missing element do cooks add?', ['More butter', 'Bright acidity such as fresh lemon juice', 'Extra flour', 'Cold milk'], 1, 'Paragraph 2 identifies bright acidity from half a fresh lemon.'],
      ['When should you squeeze lemon juice over the hot dish?', ['Two hours before cooking', 'Right before serving', 'After refrigerating', 'Only in desserts'], 1, 'Paragraph 2 recommends squeezing it right before serving.'],
      ['Where should firm lemons be stored to last well all week?', ['Above the hot stove', 'In the fridge crisper drawer', 'In a dark closet', 'In the freezer'], 1, 'Paragraph 3 mentions keeping four firm lemons in the fridge crisper.'],
      ['What three everyday foods are mentioned as benefiting from fresh lemon?', ['Cake, oats, and tea', 'Lentil soup, roasted broccoli, and pan-seared fish', 'Bread, jam, and yogurt', 'Rice and sugar'], 1, 'Paragraph 1 names lentil soup, roasted broccoli, and pan-seared fish.'],
    ],
  ],
  [
    'read-sol-b96', 'How Taking Five Quiet Breaths Before Answering Eases Difficult Chats', 'A2', 'Communication', 2,
    [
      'When a stressed coworker sends a sharp message or a hurried clerk speaks impatiently, our instant human reflex is firing back an equally prickly reply within two seconds.',
      'Pausing quietly to take five slow breaths — counting four seconds in and four seconds out — gives your calmer thinking brain just enough time to catch up with your racing pulse. Most sharp moments look far less personal once ten calm seconds pass.',
      'Answering in a steady, warm voice almost always melts tension immediately and leaves you proud of how gracefully you handled the moment.',
    ],
    [
      ['reflex', '/ˈriː.fleks/', 'noun', 'An automatic quick reaction made without pausing to think.', 'Resisting an angry reflex saves friendships and work peace.'],
      ['prickly', '/ˈprɪk.li/', 'adj', 'Slightly sharp, defensive, or easily irritated in tone.', 'Replying gently cools down even the most prickly email.'],
      ['melt', '/melt/', 'verb', 'To soften and dissolve tension smoothly away.', 'A warm, steady voice melts awkward workplace tension quickly.'],
      ['gracefully', '/ˈɡreɪs.fəl.i/', 'adv', 'With calm dignity, patience, and polite composure.', 'Pausing briefly lets you handle stressful moments gracefully.'],
    ],
    [
      ['What is our automatic human reflex when someone speaks impatiently?', ['Smiling calmly', 'Firing back an equally prickly reply within two seconds', 'Taking a nap', 'Writing a poem'], 1, 'Paragraph 1 notes firing back an equally prickly reply in two seconds.'],
      ['What breathing rhythm does paragraph 2 recommend during the brief pause?', ['Ten quick gasps', 'Four seconds in and four seconds out for five slow breaths', 'Holding breath for one minute', 'Two rapid breaths'], 1, 'Paragraph 2 suggests five slow breaths counting four in and four out.'],
      ['How do sharp comments usually look once ten calm seconds pass?', ['Twice as insulting', 'Far less personal', 'Completely forgotten', 'More urgent'], 1, 'Paragraph 2 observes most sharp moments look far less personal.'],
      ['What effect does answering in a steady, warm voice usually have?', ['Increases arguments', 'Melts tension immediately', 'Ends the project', 'Confuses listeners'], 1, 'Paragraph 3 notes a steady, warm voice melts tension immediately.'],
    ],
  ],
];

export const SOLSTICE_BEGINNER_READINGS_D: ReadingPassage[] = ROWS.map(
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
