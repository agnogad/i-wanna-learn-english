import type { ListeningVideoLesson } from '../types';

type RawQ = [string, [string, string, string, string], number, string, number];
type RawVideo = [
  string,
  string,
  string,
  string,
  string,
  'American (US)' | 'British (UK)' | 'International',
  string,
  string,
  string,
  string,
  [string, string, string][],
  RawQ[],
];

function buildListening(rows: RawVideo[]): ListeningVideoLesson[] {
  return rows.map(
    ([id, title, channel, cefr, topic, accent, durationLabel, youtubeId, summary, listeningTip, keyVocab, qs]) => ({
      id,
      title,
      channel,
      level: 'beginner',
      cefr,
      topic,
      accent,
      durationLabel,
      youtubeId,
      summary,
      listeningTip,
      keyVocab: keyVocab.map(([term, meaning, example]) => ({ term, meaning, example })),
      questions: qs.map(([prompt, options, answerIndex, explanation, timestampSec], i) => ({
        id: `${id}-q${i + 1}`,
        prompt,
        options,
        answerIndex,
        explanation,
        timestampSec,
      })),
    }),
  );
}

const RAW: RawVideo[] = [
  [
    'vid-mr-b01', 'Morning & Evening Routine Connectors (Listening Lab)', 'BBC Learning English', 'A1', 'Daily Routines', 'British (UK)', '5:40', 'bq6GBbh3uhU',
    'Practice catching everyday time markers like "first thing," "afterwards," and "before bed" as natural British speakers describe ordinary weekday habits.',
    'Listen for unstressed time prepositions ("at seven," "in the evening") that link smoothly into the next word.',
    [['first thing', 'The very first action you do after waking up.', 'I drink a tall glass of water first thing in the morning.'], ['wind down', 'Relax gradually at the end of a busy day.', 'Reading ten pages helps me wind down before sleep.'], ['weekday', 'Monday through Friday working days.', 'My weekday breakfast is much quicker than Sunday brunch.']],
    [
      ['Which tense do speakers mostly use when describing repeated daily habits?', ['Past Continuous', 'Present Simple', 'Future Perfect', 'Past Perfect'], 1, 'Repeated everyday routines naturally use Present Simple.', 35],
      ['What is the purpose of sequencers like "then" and "afterwards" in routine stories?', ['To show the order of daily steps clearly', 'To express regret', 'To ask polite questions', 'To compare two cities'], 0, 'Time connectors guide listeners smoothly from morning to evening.', 95],
      ['Which preposition pairs naturally with exact clock times like "7:30"?', ['in', 'on', 'at', 'by'], 2, 'Clock times always take "at" ("at 7:30").', 160],
      ['What does "wind down" mean near the end of a daily schedule?', ['Start exercising intensely', 'Relax calmly before going to sleep', 'Run late for the bus', 'Clean the whole house'], 1, '"Wind down" means easing out of work mode into rest.', 245],
    ],
  ],
  [
    'vid-mr-b02', 'Polite Café & Bistro Ordering Phrases', 'Easy English', 'A1', 'Dining Out', 'American (US)', '6:15', 'bgfdqVmVjfk',
    'Focus on polite American restaurant requests—"Could I have," "I’ll go with," and "for here or to go"—during realistic table-side exchanges.',
    'Notice how "Could I" blends quickly into /kʊdaɪ/ in natural American speech.',
    [['I’ll go with', 'Friendly, natural way to choose a menu item.', 'I’ll go with the grilled salmon and roasted potatoes.'], ['on the side', 'Served in a separate small dish rather than mixed in.', 'Could I get the lemon dressing on the side, please?'], ['check', 'Common US word for the restaurant bill.', 'Whenever you have a minute, could we grab the check?']],
    [
      ['Which opener sounds most natural and polite to an American server?', ['Give me soup right now.', 'Could I get the tomato soup, please?', 'Bring soup to me.', 'Soup is mine.'], 1, '"Could I get... please?" is warm, idiomatic everyday US dining English.', 40],
      ['What does asking for sauce "on the side" mean?', ['Pouring extra sauce over everything', 'Serving the sauce separately in a small bowl', 'Removing the side salad', 'Splitting the dish in half'], 1, '"On the side" keeps sauces or dressings separate.', 120],
      ['What is the standard US word used when asking to pay at the end of a meal?', ['receipt note', 'the check', 'the paper', 'the menu'], 1, 'In American English, diners ask for "the check" (UK: "the bill").', 210],
      ['How do servers politely ask whether you are dining inside or taking food away?', ['Inside or street?', 'For here or to go?', 'Stay or leave?', 'Eat now or never?'], 1, '"For here or to go?" is the universal café phrasing.', 290],
    ],
  ],
  [
    'vid-mr-b03', 'Street Landmarks & Turn-by-Turn Listening Drill', 'Easy English', 'A1', 'City Navigation', 'American (US)', '5:50', 'DPYJQSA-x50',
    'Train your ear to catch core spatial phrases—"two blocks down," "right across from," and "on the corner"—while locals give clear street directions.',
    'Don’t freeze on street names; anchor on verbs ("turn," "cross," "pass") and numbers ("second left").',
    [['two blocks down', 'Two city intersections further along the same street.', 'Walk two blocks down and turn right at the bakery.'], ['across from', 'Directly opposite on the other side of the road.', 'The pharmacy is right across from the post office.'], ['can’t miss it', 'So visible that it is easy to spot.', 'It has a bright blue awning—you can’t miss it.']],
    [
      ['Which words carry the strongest stress when someone gives directions?', ['The small articles "a" and "the"', 'Action verbs, numbers, and landmarks ("second left," "bank")', 'Polite fillers only', 'Silent pronouns'], 1, 'English stresses directional verbs, numbers, and key landmarks.', 45],
      ['If a café is "across from" the station, where should you look?', ['Inside the station basement', 'On the opposite side of the street facing the station', 'Three miles away', 'Behind the ticket machine'], 1, '"Across from" means directly opposite across the road.', 135],
      ['What does a local mean by adding "you can’t miss it"?', ['The bus arrives late', 'The building is large or clearly marked so you’ll spot it easily', 'The street is closed', 'You need a map app'], 1, 'It reassures you that the destination stands out clearly.', 225],
      ['Which phrase politely asks a stranger for walking directions?', ['Tell me bank location.', 'Excuse me, could you tell me how to get to the train station?', 'Where is station fast?', 'Show me road now.'], 1, '"Excuse me, could you tell me how to get to..." is polite and clear.', 300],
    ],
  ],
  [
    'vid-mr-b04', 'Sizing, Fit & Fitting-Room English', 'BBC Learning English', 'A2', 'Shopping', 'British (UK)', '6:05', '2mnL9jPVzsk',
    'Listen closely to British retail vocabulary—"fitting room," "try it on," "loose," and "tight"—to handle clothing stores smoothly.',
    'Watch for British-vs-American vocabulary pairs like "jumper" (sweater) and "trainers" (sneakers).',
    [['try on', 'Put clothes on temporarily to check size and look.', 'Mind if I try this linen jacket on?'], ['fitting room', 'Private booth in a shop for testing clothes.', 'The fitting rooms are just behind the coats.'], ['true to size', 'Fits as expected for the printed label size.', 'These boots run true to size, so pick your usual number.']],
    [
      ['What does "try on" mean inside a clothing shop?', ['Buy immediately without checking', 'Put an item on to test whether it fits well', 'Wash a shirt at home', 'Return a damaged receipt'], 1, '"Try on" means testing fit and appearance before purchasing.', 50],
      ['In British English, what are "trainers"?', ['Gym instructors only', 'Casual athletic sneakers', 'Winter wool coats', 'Leather belts'], 1, 'UK "trainers" corresponds to US "sneakers."', 140],
      ['If a jacket feels "a bit snug across the shoulders," what should you ask for?', ['A smaller size', 'The next size up', 'A brighter color', 'A shorter sleeve'], 1, '"Snug" means slightly tight, so trying a size up helps.', 220],
      ['Which polite phrase tells a helpful clerk you are only looking for now?', ['Go away please.', 'I’m just browsing, thanks!', 'Don’t sell to me.', 'Nothing here is good.'], 1, '"I’m just browsing, thanks!" is warm, natural shop etiquette.', 295],
    ],
  ],
  [
    'vid-mr-b05', 'Past Simple Stories: Talking About Last Weekend', 'BBC Learning English', 'A2', 'Social Small Talk', 'British (UK)', '5:30', 'kTf0V4HyFtM',
    'Tune into irregular past verbs ("went," "met," "caught") and friendly follow-up questions ("How was it?", "Did you enjoy it?") in weekend recaps.',
    'Pay attention to final "-ed" endings: /t/ in "walked," /d/ in "played," and /ɪd/ in "visited."',
    [['catch up with', 'Meet a friend you haven’t seen recently to share news.', 'I caught up with an old university friend on Saturday.'], ['nothing fancy', 'Simple, relaxed, and casual.', 'We cooked pasta at home—nothing fancy, just relaxing.'], ['worth the trip', 'Enjoyable enough to justify the travel time.', 'The coastal museum was definitely worth the trip.']],
    [
      ['Why do speakers often start Monday small talk with "How was your weekend?"', ['To inspect work hours', 'As a friendly, universal bridge into casual conversation', 'To report errors', 'To check the weather forecast'], 1, 'Weekend check-ins are a classic low-pressure English social opener.', 30],
      ['Which past-tense verb is pronounced with an extra syllable /ɪd/?', ['walked', 'cooked', 'visited', 'played'], 2, 'Verbs ending in /t/ or /d/ sounds add an extra syllable: vis-it-ed.', 115],
      ['What does "catch up with a friend" mean?', ['Chase someone down a street', 'Spend time talking and sharing recent updates', 'Borrow money quickly', 'Send a formal letter'], 1, '"Catch up" means reconnecting and sharing news.', 200],
      ['How does a listener keep a weekend chat flowing naturally?', ['Say "Okay" and look away', 'Ask a warm follow-up like "Oh nice—what did you see there?"', 'Correct every grammar slip', 'Change the topic immediately'], 1, 'Short curious follow-up questions invite genuine back-and-forth.', 275],
    ],
  ],
  [
    'vid-mr-b06', 'British Tea Culture & Everyday Preferences', 'BBC Learning English', 'A2', 'Cultural Customs', 'British (UK)', '6:20', 'KLf25wR7bNQ',
    'Catch subtle British phrasing for everyday drinks and hospitality—"a splash of milk," "builder’s tea," and "no sugar for me, thanks."',
    'Notice how British speakers often soften requests with "just a tiny bit" or "if you don’t mind."',
    [['a splash of', 'A small dash or pour of liquid like milk or lemon.', 'I take black tea with just a splash of oat milk.'], ['put the kettle on', 'Boil water to make hot tea or coffee for guests.', 'Sit down and relax—I’ll put the kettle on!'], ['take your tea', 'How you prefer your tea prepared (milk, sugar, strength).', 'How do you take your tea—milk or plain?']],
    [
      ['What does the question "How do you take your tea?" ask?', ['Which mug color you own', 'Whether you prefer milk, lemon, or sugar in your cup', 'How much tea costs', 'Which store sells teabags'], 1, '"How do you take..." asks how you customize a hot drink.', 40],
      ['What does "put the kettle on" signal in British hospitality?', ['Time to wash dishes', 'A welcoming offer to brew tea and chat', 'The stove is broken', 'Dinner is canceled'], 1, 'Putting the kettle on is a classic warm British welcome.', 130],
      ['If someone asks for "just a splash of milk," how much milk should you pour?', ['Half the mug', 'A very small dash', 'Zero milk', 'Two full cups'], 1, '"A splash" means only a small drop or dash.', 215],
      ['Which tone do British hosts typically use when offering refreshments?', ['Direct commands', 'Warm, understated, polite offers', 'Formal legal language', 'Silent gestures only'], 1, 'Hospitality English leans on gentle, welcoming offers.', 305],
    ],
  ],
  [
    'vid-mr-b07', 'Everyday Feelings: Laughing Off Embarrassing Moments', 'BBC Learning English', 'A2', 'Emotions & Stories', 'British (UK)', '6:10', '60DxmhYEyHI',
    'Listen to real speakers recount harmless everyday slip-ups using natural adjectives ("awkward," "blushing," "mortified") and reassuring responses.',
    'Notice the difference between "-ed" (how a person feels: "embarrassed") and "-ing" (what causes it: "embarrassing").',
    [['laugh it off', 'Respond to a minor mistake with humor instead of stress.', 'I called my manager "Mom" once, so I just laughed it off.'], ['turn bright red', 'Blush visibly from embarrassment.', 'He turned bright red when he tripped on the café step.'], ['happens to everyone', 'Warm phrase reassuring someone not to worry.', 'Don’t stress about spilling coffee—it happens to everyone!']],
    [
      ['Which adjective correctly describes how YOU feel after forgetting someone’s name?', ['embarrassing', 'embarrassed', 'embarrass', 'embarrassment'], 1, 'Use "-ed" ("embarrassed") for personal feelings and "-ing" for situations.', 45],
      ['What does "laugh it off" suggest doing after a harmless slip-up?', ['Hide indoors for a week', 'Treat it lightly with a smile and move on', 'Blame a coworker', 'Apologize ten times'], 1, '"Laugh it off" means keeping perspective with good humor.', 140],
      ['Which supportive phrase immediately puts a nervous friend at ease?', ['You should feel terrible.', 'Honestly, it happens to the best of us!', 'That was very unprofessional.', 'Why did you do that?'], 1, 'Reassuring phrases normalize small human mistakes warmly.', 230],
      ['What does "blushing" physically mean?', ['Speaking loudly', 'Cheeks turning pink or red from shyness or embarrassment', 'Walking quickly', 'Forgetting keys'], 1, 'Blushing is the natural flush of color on the face.', 310],
    ],
  ],
  [
    'vid-mr-b08', 'Mastering High-Frequency Meanings of "Get"', 'BBC Learning English', 'A2', 'Core Vocabulary', 'British (UK)', '5:55', 'qF47EKWgspk',
    'Unlock six everyday meanings of the chameleon verb "get"—receive, buy, arrive, become, understand, and fetch—through clear spoken examples.',
    'Look immediately at the word AFTER "get" (noun, adjective, or place) to decode its exact meaning instantly.',
    [['get home', 'Arrive back at your house or apartment.', 'Text me when you get home safely tonight.'], ['get tired', 'Gradually become fatigued.', 'I usually get tired around ten after a long hike.'], ['get the joke', 'Understand why a remark is funny.', 'It took me five seconds to get the pun!']],
    [
      ['In "We got to the station at eight," what does "got" mean?', ['purchased', 'arrived', 'became', 'understood'], 1, '"Get + to + place" means arrive at that destination.', 55],
      ['In "It’s getting dark outside," what meaning does "get" express?', ['receiving a parcel', 'becoming / changing state', 'catching a bus', 'fetching coffee'], 1, '"Get + adjective" describes a gradual change of state ("become").', 145],
      ['When someone says "Sorry, I didn’t quite get that," what are they asking?', ['They want to buy something', 'They didn’t hear or understand and want a quick repeat', 'They arrived late', 'They lost their wallet'], 1, '"Didn’t get that" is a friendly way to say "didn’t catch/understand."', 225],
      ['Why is "get" so essential for listening to natural spoken English?', ['It only appears in textbooks', 'Native speakers substitute it constantly for formal verbs like obtain, arrive, and become', 'It never changes tense', 'It is used only in formal legal speech'], 1, 'Everyday spoken English uses "get" across dozens of common contexts.', 300],
    ],
  ],
  [
    'vid-mr-b09', 'Clear Word Order in Everyday English Sentences', 'Oxford Online English', 'A1', 'Grammar & Listening', 'British (UK)', '8:10', 'jul2urONzOQ',
    'Follow Oxford Online English’s crisp breakdown of Subject–Verb–Object word order and where time and place phrases sit naturally.',
    'Remember the smooth rhythm: WHO + ACTION + WHAT + WHERE + WHEN.',
    [['word order', 'The standard sequence of subject, verb, object, and adverbs.', 'Clear English word order puts the subject before the main verb.'], ['time phrase', 'Words stating when something occurs, like "every Monday."', 'Place time phrases cleanly at the end or start of a sentence.'], ['clause', 'A group of words containing a subject and a verb.', 'Short, well-ordered clauses make spoken English effortless to follow.']],
    [
      ['Which sentence follows natural English Place-before-Time order?', ['I saw yesterday my friend at the station.', 'I saw my friend at the station yesterday.', 'Yesterday saw I my friend station.', 'I at the station saw yesterday my friend.'], 1, 'English normally places WHERE ("at the station") before WHEN ("yesterday").', 75],
      ['In a basic English statement, where does the subject belong?', ['Always at the very end', 'Right before the main verb', 'Between the verb and object', 'After the time expression'], 1, 'Standard English uses Subject–Verb–Object (SVO) order.', 170],
      ['Why shouldn’t you insert an adverb like "very much" between a verb and its direct object?', ['It breaks the tight Verb + Object bond ("I like jazz very much," not "I like very much jazz")', 'Adverbs cannot appear at the end', 'Verbs have no objects', 'Jazz is uncountable'], 0, 'Keep Verb + Object tightly together, putting "very much" after the object.', 280],
      ['Where can a time phrase like "on Fridays" sit for extra emphasis?', ['Right between "do" and "work"', 'Either at the very beginning or the very end of the sentence', 'Between "the" and a noun', 'Nowhere in a statement'], 1, '"On Fridays, we cook together" and "We cook together on Fridays" are both natural.', 390],
    ],
  ],
  [
    'vid-mr-b10', 'Small Talk & Friendly Introductions Practice', 'English Easy Practice', 'A1', 'Everyday Conversation', 'American (US)', '7:20', 'henIVlCPVIY',
    'Build ear familiarity with natural American greetings, job questions, and friendly closing lines across everyday social encounters.',
    'Listen for contractions like "What’ve you been up to?" and "Nice to meet you" spoken as one smooth chunk.',
    [['what do you do', 'Standard polite question asking about someone’s job or work.', 'What do you do for a living? — I’m a civil engineer.'], ['been up to', 'Recent activities or news since you last met.', 'Hey! What have you been up to this summer?'], ['keep in touch', 'Stay connected by message or coffee later.', 'It was great meeting you—let’s definitely keep in touch!']],
    [
      ['When an American asks "What do you do?", what are they asking about?', ['What you are holding in your hand', 'Your job, profession, or main daily work', 'Where you live', 'How old you are'], 1, '"What do you do?" is the everyday idiom for asking someone’s occupation.', 60],
      ['Which response matches the friendly greeting "How’s it going?" naturally?', ['I am going to the bank.', 'Pretty good, thanks—how about you?', 'Going is fine.', 'Yes, it goes.'], 1, '"How’s it going?" means "How are you?" and invites a brief warm reply.', 150],
      ['What does "Let’s keep in touch!" express at the end of a conversation?', ['Hold hands immediately', 'Stay connected in the future', 'Touch the table', 'Finish working faster'], 1, 'It signals warmth and openness to staying connected.', 260],
      ['Why is mirroring a brief question ("And how about you?") so effective in small talk?', ['It keeps conversation balanced and shows genuine interest', 'It ends the chat immediately', 'It replaces greetings', 'It sounds formal'], 0, 'Passing the question back creates natural, two-way rhythm.', 350],
    ],
  ],
  [
    'vid-mr-b11', '30-Day Mini-Habits: Listening for Simple Goals', 'TED-Ed · Matt Cutts', 'A2', 'Personal Habits', 'American (US)', '3:27', 'UNP03fDSj1U',
    'Follow Matt Cutts’s clear, humorous short talk to practice catching numbers, timeframes, and simple cause-and-effect language.',
    'Short three-minute talks are ideal for double listening: first for the main story, second for exact transition words.',
    [['stick with', 'Continue doing a new habit without quitting early.', 'Thirty days is just long enough for a simple habit to stick.'], ['take a photo', 'Capture one daily moment as a visual memory.', 'Taking one photo a day helped him remember every week clearly.'], ['give it a shot', 'Try something new without worrying about perfection.', 'If you’ve always wanted to write a short story, give it a shot!']],
    [
      ['How long does Matt Cutts suggest testing a brand-new small habit?', ['Seven days', 'Thirty days', 'Six full months', 'Two full years'], 1, 'His entire experiment centers on manageable 30-day challenges.', 25],
      ['What simple creative habit helped him remember every day of the month vividly?', ['Memorizing phone numbers', 'Taking one photograph every single day', 'Buying new notebooks', 'Waking up at noon'], 1, 'One daily photograph anchored where he was and what he felt each day.', 75],
      ['What unexpected confidence boost did small 30-day challenges give him?', ['He stopped working entirely', 'He went from desk-bound nerd to climbing Mount Kilimanjaro', 'He forgot how to ride a bike', 'He moved to Antarctica'], 1, 'Small consistent wins built enough confidence to tackle bigger adventures.', 130],
      ['Which type of changes did he find actually lasted past day thirty?', ['Massive exhausting overhauls', 'Small, sustainable daily changes', 'Expensive luxury hobbies', 'One-time weekend sprints'], 1, 'Small, sustainable changes were far more likely to stick long-term.', 175],
    ],
  ],
  [
    'vid-mr-b12', 'How Sleep Refreshes Your Memory (A2 Listening Guide)', 'TED-Ed · Shai Marcu', 'A2', 'Health & Study', 'American (US)', '4:45', 'gedoSfZvBgE',
    'Practice catching clear science vocabulary ("memory," "rest," "focus," "brain") while learning why sleep helps new English words stick.',
    'Use the clear visual metaphors in TED-Ed animations to guess unfamiliar science terms from context.',
    [['pull an all-nighter', 'Stay awake all night studying before a deadline.', 'Pulling an all-nighter actually weakens memory recall the next day.'], ['lock in', 'Store new learning firmly in long-term memory.', 'Deep sleep helps lock in vocabulary you reviewed before bed.'], ['alert', 'Awake, clear-headed, and able to concentrate.', 'Eight hours of rest leaves you far more alert at work.']],
    [
      ['What happens to new vocabulary and facts while you sleep deeply?', ['Your brain erases them completely', 'Your brain organizes and locks them into long-term memory', 'Only math skills remain', 'Sleep has zero effect on memory'], 1, 'Sleep consolidates short-term study into durable long-term memory.', 55],
      ['Why does studying all night without sleeping usually backfire on exams?', ['Coffee stops working', 'Without sleep, the brain struggles to recall and connect new information', 'Libraries close early', 'Exams start too late'], 1, 'Sleep deprivation sharply impairs both recall and creative reasoning.', 130],
      ['Which everyday phrase describes staying awake all night to cram?', ['sleeping in', 'pulling an all-nighter', 'taking a nap', 'waking early'], 1, '"Pulling an all-nighter" is the common idiom for staying up all night.', 195],
      ['What is a practical study habit supported by this video?', ['Reviewing words briefly before a full night’s sleep', 'Skipping sleep twice a week', 'Studying only once a month', 'Listening to loud alarms'], 0, 'Reviewing material and getting solid rest lets sleep strengthen recall.', 245],
    ],
  ],
  [
    'vid-mr-b13', 'Simple 20-Hour Skill Practice (A2 Listening Focus)', 'TEDx · Josh Kaufman', 'A2', 'Learning Skills', 'American (US)', '10:30', '5MgBikgcWnY',
    'Listen for clear numbered steps ("first," "second," "third," "fourth") as Josh Kaufman explains how focused daily practice beats perfectionism.',
    'Speakers often signpost numbered lists clearly—catch the four short steps as anchors for the whole talk.',
    [['break down', 'Divide a big skill into small, manageable pieces.', 'Break English speaking down into simple daily micro-skills.'], ['remove distractions', 'Turn off alerts and interruptions while practicing.', 'Removing phone distractions doubles what you learn in 45 minutes.'], ['get past', 'Move beyond the awkward beginner feeling.', 'Twenty focused hours help you get past early frustration.']],
    [
      ['How many focused hours does Josh Kaufman recommend to reach basic competence in a new skill?', ['Two hours', 'Twenty hours', 'Ten thousand hours', 'Five hundred hours'], 1, 'He argues 20 hours of deliberate practice (~45 minutes a day for a month) gets you surprisingly far.', 90],
      ['What is the very first step in his four-part practice method?', ['Buying expensive gear', 'Breaking the big skill down into smaller useful sub-skills', 'Watching ten movies', 'Waiting for weekends'], 1, 'Deconstructing the skill lets you practice the highest-impact pieces first.', 210],
      ['Why is "removing practice barriers" so helpful for adult learners?', ['It eliminates small distractions like phone notifications before you start', 'It makes skills effortless', 'It avoids speaking aloud', 'It shortens days'], 0, 'Lowering friction and silencing alerts keeps 45-minute sessions focused.', 360],
      ['What usually stops beginners in the first few hours of a new skill?', ['Lack of dictionaries', 'Feeling silly or frustrated before reaching twenty hours', 'Finishing too quickly', 'Too many teachers'], 1, 'Committing to 20 hours helps learners push calmly past early awkwardness.', 510],
    ],
  ],
  [
    'vid-mr-b14', 'Everyday Gratitude & Simple Happiness Habits', 'Kurzgesagt – In a Nutshell', 'A2', 'Well-Being', 'International', '10:05', 'WPPPFqsECz0',
    'Enjoy crystal-clear international narration exploring how jotting down three small good moments shifts everyday mood and attention.',
    'Kurzgesagt speaks at a calm, articulate pace—ideal for shadowing clear rhythm and consonant endings.',
    [['take for granted', 'Stop noticing good things because they feel routine.', 'It is easy to take good health and calm mornings for granted.'], ['journal', 'Write brief personal notes regularly in a notebook.', 'Keeping a two-minute gratitude journal trains positive notice.'], ['pay attention to', 'Focus deliberately on something specific.', 'Paying attention to small kindnesses brightens busy weeks.']],
    [
      ['What does "taking something for granted" mean?', ['Paying double price', 'Forgetting to appreciate everyday blessings because they feel ordinary', 'Writing a thank-you letter', 'Planning a vacation'], 1, 'Routine comforts fade into the background unless we notice them actively.', 80],
      ['What tiny weekly habit does the video recommend trying?', ['Buying gifts daily', 'Writing down a few specific things you feel grateful for', 'Working longer hours', 'Moving to another city'], 1, 'Noting specific small moments rewires attention toward daily positives.', 240],
      ['How does practicing gratitude affect social friendships?', ['It makes chats awkward', 'Expressing genuine thanks strengthens warmth and mutual trust', 'It stops conversations', 'It replaces listening'], 1, 'Sharing sincere appreciation deepens everyday relationships.', 410],
      ['Why is Kurzgesagt’s narration especially helpful for A2–B1 learners?', ['It uses slang only', 'Clear enunciation, steady pacing, and visual context support comprehension', 'It has no pauses', 'It whispers softly'], 1, 'Steady tempo and crisp diction help ears lock onto phrase boundaries.', 530],
    ],
  ],
  [
    'vid-mr-b15', 'Small Daily Habits That Set the Tone for Your Day', 'UT Austin · William McRaven', 'A2', 'Daily Discipline', 'American (US)', '6:00', 'pxBQLFLei70',
    'Follow a clear, memorable commencement story explaining why completing one tiny morning task creates steady momentum.',
    'Listen for rhythmic repetition ("If you want to...") which gives speeches a clear, easy-to-follow beat.',
    [['make your bed', 'Neatly straighten sheets and pillows after waking up.', 'Making your bed takes sixty seconds and starts the day tidy.'], ['small win', 'A modest completed task that builds positive energy.', 'Finishing one short lesson before coffee gives you an early small win.'], ['little things', 'Ordinary everyday details that add up over time.', 'Doing the little things well prepares you for bigger goals.']],
    [
      ['What simple first task of the morning does the speaker highlight?', ['Running ten miles', 'Making your bed neatly every morning', 'Checking email in bed', 'Cooking a banquet'], 1, 'Making your bed gives you the very first completed task of the day.', 45],
      ['How does finishing one tiny morning task affect the rest of the day?', ['It creates calm pride and encourages finishing the next task too', 'It uses up all your energy', 'It cancels meetings', 'It replaces breakfast'], 0, 'One completed action sparks momentum for subsequent tasks.', 135],
      ['If you happen to have a tough day, what comfort awaits you at night?', ['A neatly made bed waiting for you at home', 'Extra homework', 'A crowded bus', 'A noisy alarm'], 0, 'Returning home to a tidy room offers quiet encouragement for tomorrow.', 230],
      ['What broader lesson does the speech emphasize about "the little things"?', ['Tiny details never matter', 'Mastering small daily habits builds the foundation for big achievements', 'Only huge breakthroughs count', 'Routines should change daily'], 1, 'Reliable small habits compound into larger capability.', 310],
    ],
  ],
  [
    'vid-mr-b16', 'Joyful Mindset: Simple Principles for a Happy Life', 'TEDx · Sam Berns', 'A2', 'Positive Mindset', 'American (US)', '12:40', '36m1o-tM05g',
    'Listen to Sam Berns’s warm, heartfelt American English as he shares three straightforward principles for focusing on what you CAN do.',
    'Pay attention to warm conversational connectors like "first of all," "so," and "moving forward."',
    [['be okay with', 'Accept calmly what you cannot control.', 'Be okay with what you can’t do so you focus on what you can.'], ['surround yourself with', 'Choose to spend time around supportive, kind people.', 'Surround yourself with friends who cheer your progress.'], ['keep moving forward', 'Stay optimistic and look ahead to the next meaningful step.', 'Even after a tough week, keep moving forward steadily.']],
    [
      ['What is Sam Berns’s very first life principle?', ['Worry about every obstacle', 'Be okay with what you ultimately cannot do, because there is so much you CAN do', 'Never ask for help', 'Avoid playing music'], 1, 'Accepting real limits frees energy for everything possible.', 140],
      ['Who does he recommend surrounding yourself with?', ['People who complain constantly', 'High-quality, supportive family and friends', 'Strangers on the internet', 'Only strict critics'], 1, 'Positive, caring communities make daily life richer and stronger.', 360],
      ['What does "keep moving forward" mean in his philosophy?', ['Walk faster on sidewalks', 'Always keep something positive to look forward to next', 'Never take a rest day', 'Forget old memories'], 1, 'Having upcoming projects and moments keeps energy bright.', 540],
      ['Which clear emotional tone makes this talk memorable for learners?', ['Angry and fast', 'Warm, hopeful, humorous, and clear', 'Cold and academic', 'Quiet and hesitant'], 1, 'Clear heartfelt delivery keeps listeners engaged effortlessly.', 680],
    ],
  ],
  [
    'vid-mr-b17', 'Five Practical Ways to Listen Better Every Day', 'TED · Julian Treasure', 'A2', 'Listening Skills', 'British (UK)', '7:40', 'cSohjlYQI2A',
    'Practice British English clarity as sound expert Julian Treasure introduces simple daily ear exercises like three minutes of quiet and RASA.',
    'Notice how clear pauses between ideas make British English remarkably easy to segment.',
    [['pay close attention', 'Listen actively without planning your reply early.', 'Pay close attention to tone as well as exact words.'], ['summarize', 'Briefly repeat the main point in your own words.', 'Summarizing a colleague’s idea shows you truly listened.'], ['quiet moment', 'A few peaceful minutes free of background noise.', 'Three minutes of quiet resets your ears for focused listening.']],
    [
      ['How many minutes of daily silence does Julian Treasure suggest to reset your ears?', ['Thirty seconds', 'Three minutes', 'Two full hours', 'Forty-five minutes'], 1, 'Three minutes of daily silence helps recalibrate tired ears.', 180],
      ['In his simple listening acronym RASA, what does the final "A" stand for?', ['Argue loudly', 'Ask thoughtful follow-up questions', 'Always interrupt', 'Avoid eye contact'], 1, 'RASA stands for Receive, Appreciate, Summarize, Ask.', 310],
      ['Why does he say modern humans often miss subtle spoken cues?', ['We live in noisy environments and rush to reply instead of receiving', 'Voices are quieter today', 'English lost half its vowels', 'Phones have no speakers'], 0, 'Constant background noise and distraction blunt attentive listening.', 95],
      ['Which RASA step means giving small nods or "mm-hmm" cues while someone speaks?', ['Receive', 'Appreciate', 'Summarize', 'Ask'], 1, '"Appreciate" means giving encouraging listening signals.', 275],
    ],
  ],
  [
    'vid-mr-b18', 'Fun Ways Polyglots Enjoy Learning New Languages', 'TED · Lýdia Machová', 'A2', 'Language Learning', 'International', '10:35', 'o_XVt5rdpFY',
    'Listen to crystal-clear international English as polyglot Lýdia Machová reveals why enjoyment, simple daily systems, and patience beat talent.',
    'Listen for clean, well-enunciated syllables from a fluent non-native speaker—great confidence booster for learners!',
    [['figure out', 'Discover a practical method that works for you.', 'Every learner can figure out enjoyable ways to practice daily.'], ['little by little', 'Gradually, through steady small daily steps.', 'Vocabulary grows naturally little by little over months.'], ['enjoy the process', 'Choose topics and media you genuinely like.', 'Watching series you love helps you enjoy the learning process.']],
    [
      ['What single secret did all the polyglots Lýdia interviewed share?', ['They all had genius memories', 'They found genuinely enjoyable ways to practice every single day', 'They lived in ten countries', 'They memorized entire dictionaries'], 1, 'Turning study into genuinely fun daily activities kept them consistent.', 120],
      ['Instead of studying five hours only on Sunday, what schedule works far better?', ['Never studying on weekends', 'Short enjoyable daily sessions of 15 to 30 minutes', 'One marathon day a month', 'Waiting until summer'], 1, 'Small daily contact keeps memory fresh without burnout.', 340],
      ['What practical example does she give for making reading fun early on?', ['Reading legal contracts', 'Re-reading a favorite familiar book in your target language', 'Skipping stories completely', 'Reading backward'], 1, 'Knowing the plot already lets you absorb new words naturally.', 460],
      ['Which four pillars summarize her language-learning system?', ['Luck, speed, pressure, cost', 'Enjoyment, effective methods, a daily system, and patience', 'Grammar tests only', 'Silence and flashcards'], 1, 'Fun + methods + consistent system + patience reliably yield fluency.', 590],
    ],
  ],
  [
    'vid-mr-b19', 'How Daily Movement Boosts Mood & Focus', 'TED · Wendy Suzuki', 'A2', 'Health & Energy', 'American (US)', '13:00', 'BHY0FxzoKZE',
    'Catch accessible health vocabulary ("mood," "energy," "walk," "focus") as neuroscientist Wendy Suzuki explains how brisk movement lifts brain power.',
    'Listen for energetic American intonation—key words rise slightly in pitch so main takeaways pop out clearly.',
    [['right away', 'Immediately, without waiting weeks.', 'A single brisk walk improves mood and attention right away.'], ['work out', 'Do physical exercise to build strength or stamina.', 'She started working out three mornings a week before writing.'], ['long-term', 'Lasting over many years into the future.', 'Regular walking brings strong long-term benefits for memory.']],
    [
      ['How quickly can a single brisk workout improve your mood and attention?', ['Only after two years', 'Immediately afterward ("right away")', 'Only on weekends', 'Never'], 1, 'Even one exercise session releases mood-lifting neurotransmitters right away.', 165],
      ['What simple minimum weekly routine does Wendy Suzuki recommend starting with?', ['Running a marathon weekly', 'Three to four sessions of thirty minutes of brisk aerobic movement', 'Lifting heavy weights daily', 'Walking five hours nightly'], 1, 'Three to four 30-minute sessions a week delivers measurable brain gains.', 480],
      ['Which everyday activity counts as helpful aerobic movement if you dislike gyms?', ['Sitting at a desk', 'Power walking around your neighborhood or vacuuming energetically', 'Watching sports on TV', 'Checking messages'], 1, 'Anything that raises your heart rate counts—even lively walking!', 560],
      ['Which brain skill strengthened noticeably when she added regular movement?', ['Only singing', 'Focus, mood resilience, and long-term memory protection', 'Typing speed alone', 'Reading in the dark'], 1, 'Exercise supports focus, mood stability, and hippocampus memory health.', 690],
    ],
  ],
];

export const MERIDIAN_BEGINNER_LISTENING_A: ListeningVideoLesson[] = buildListening(RAW);
