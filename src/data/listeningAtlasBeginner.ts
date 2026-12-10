import type { ListeningVideoLesson } from '../types';

type RawQ = [string, [string, string, string, string], number, string, number];
type RawVideo = [
  string, // id
  string, // title
  string, // channel
  string, // cefr
  string, // topic
  'American (US)' | 'British (UK)' | 'International',
  string, // durationLabel
  string, // youtubeId (verified in codebase)
  string, // summary
  string, // listeningTip
  [string, string, string][], // keyVocab: [term, meaning, example]
  RawQ[], // 4 questions
];

function buildBeginnerListening(rows: RawVideo[]): ListeningVideoLesson[] {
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

const RAW_BEGINNER_LISTENING: RawVideo[] = [
  [
    'list-atl-b1', 'Daily Routine — Time Markers & Habit Verbs Clinic', 'BBC Learning English', 'A1', 'Time & Routines', 'British (UK)', '5 min', 'bq6GBbh3uhU',
    'A focused second listen to everyday British routine descriptions, training your ear to catch time expressions ("in the morning", "at half past seven") and everyday verb collocations.',
    'Listen specifically for prepositions attached to times of day: "in" with morning/afternoon, "at" with clock times, and "on" with days.',
    [['have a shower', 'wash under a shower (common UK phrasing instead of "take")', 'I usually have a shower right after my run.'], ['half past seven', '7:30 on a clock', 'The commuter train leaves at half past seven.'], ['wind down', 'relax gradually at the end of the day', 'Reading a chapter helps me wind down before bed.']],
    [
      ['Which preposition pairs naturally with specific clock times like 7:30?', ['in', 'on', 'at', 'by'], 2, 'Exact clock times always take "at" ("at 7:30", "at noon").', 35],
      ['How do British speakers often phrase washing in the morning?', ['make a shower', 'have a shower', 'do a shower', 'put a shower'], 1, 'British English frequently uses "have a shower" alongside American "take a shower".', 72],
      ['Why does the speaker use Present Simple rather than Present Continuous throughout?', ['Because they are describing temporary emergencies', 'Because Present Simple expresses repeated daily habits', 'Because they are talking about last year', 'Because Present Simple is only for work'], 1, 'Routines and recurring habits are anchored in Present Simple.', 118],
      ['Which adverb best fits an activity done four or five weekdays out of five?', ['never', 'usually', 'rarely', 'hardly ever'], 1, '"Usually" signals a strong, regular habit with occasional exceptions.', 164],
    ],
  ],
  [
    'list-atl-b2', 'Restaurant Ordering — Polite Modals & Follow-Up Questions', 'Everyday English Dialogues', 'A1', 'Dining Out', 'American (US)', '6 min', 'bgfdqVmVjfk',
    'Zoom in on the subtle service phrases servers use ("Are you ready to order?", "How would you like that cooked?") and the politest ways diners respond.',
    'Notice how "Could I get..." and "I’ll have..." sound far warmer than "I want..." even when spoken quickly.',
    [['for the table', 'ordered to share among everyone seated together', 'Let’s get a basket of warm bread for the table.'], ['on the side', 'served in a separate small dish rather than poured on top', 'Could I have the dressing on the side, please?'], ['all set', 'finished and needing nothing else right now', 'We’re all set for drinks, thank you!']],
    [
      ['What does a server mean when asking "Still or sparkling?"', ['Hot or iced tea', 'Plain water or carbonated water', 'Small or large glass', 'With or without lemon'], 1, '"Still" means flat non-carbonated water; "sparkling" means fizzy water.', 42],
      ['If you want sauce in a separate small bowl, what phrase should you use?', ['on the side', 'on the roof', 'at the back', 'in the middle'], 0, '"On the side" politely asks the kitchen not to pour sauce directly over the dish.', 95],
      ['Which response sounds most natural when the server asks if you need anything else?', ['I finish.', 'We’re all set, thank you!', 'Go away please.', 'Nothing exists.'], 1, '"We’re all set, thank you" is standard friendly North American dining English.', 152],
      ['Why is "Could I get the grilled chicken?" preferred over "Give me the grilled chicken"?', ['It is shorter', 'Modal "Could I" softens a request into polite service English', 'It uses past tense', 'It avoids mentioning the dish'], 1, 'Modals like "Could I..." or "I’d like..." keep service conversations courteous.', 205],
    ],
  ],
  [
    'list-atl-b3', 'Street Directions — Landmarks & Distance Estimates', 'Everyday Navigation English', 'A1–A2', 'City Navigation', 'American (US)', '5 min', 'DPYJQSA-x50',
    'Train your ear to separate turn instructions ("take a right", "go two blocks") from reassuring landmarks ("across from the bank", "right on the corner").',
    'Whenever you hear a direction sequence, picture the intersection visually: block count first, landmark second, turn third.',
    [['two blocks down', 'past two street intersections ahead', 'The pharmacy is two blocks down on your left.'], ['across from', 'directly on the opposite side of the street', 'The bus stop sits right across from the post office.'], ['you can’t miss it', 'it is very large or obvious and easy to spot', 'Look for the blue glass roof—you can’t miss it.']],
    [
      ['What does "head straight for two blocks" instruct you to do?', ['Turn around immediately', 'Walk forward past two street corners', 'Cross a river twice', 'Wait for two minutes'], 1, 'In city grids, one "block" is the distance between two adjacent street intersections.', 28],
      ['If a café is "across from the station", where is it located?', ['Inside the train tracks', 'On the opposite side of the road facing the station', 'Three miles away', 'Behind the roof'], 1, '"Across from" indicates facing something from the other side of the street.', 84],
      ['What does the encouraging phrase "You can’t miss it" tell a traveler?', ['The building is hidden', 'The landmark is big and easy to recognize', 'The road is closed', 'You need a ticket'], 1, 'Locals add "you can’t miss it" when a destination stands out visually.', 136],
      ['Which polite phrase best confirms you understood a stranger’s directions?', ['So left at the bank, then straight one block—got it, thanks!', 'Repeat slower.', 'I do not know.', 'Walk with me.'], 0, 'Repeating the key landmark back verifies accuracy and expresses gratitude.', 182],
    ],
  ],
  [
    'list-atl-b4', 'Clothes Shopping — Sizing, Fit & Fabric Vocabulary', 'BBC Learning English', 'A2', 'Shopping', 'British (UK)', '5 min', '2mnL9jPVzsk',
    'A closer listen to retail conversations in British English, spotlighting how shoppers ask about changing rooms, fabric care, and sizing adjustments.',
    'Pay attention to UK-specific retail words like "changing room" (US: "fitting room") and "jumper" (US: "sweater").',
    [['try it on', 'put clothing on briefly in a shop to check fit', 'Could I try this jacket on in a medium?'], ['fits a bit snug', 'feels slightly too tight across shoulders or waist', 'The small fits a bit snug around the cuffs.'], ['in stock', 'currently available in the store to buy', 'Do you have these boots in size nine in stock?']],
    [
      ['What do British shoppers usually call the area where you test clothes?', ['changing room', 'living room', 'waiting hall', 'office'], 0, 'UK English typically uses "changing room" while US English prefers "fitting room".', 40],
      ['If a coat "fits a bit snug", what should you ask the assistant?', ['For a smaller size', 'Whether they have the next size up', 'For a shoebox', 'Whether it is raining'], 1, '"Snug" gently describes clothing that feels slightly tight.', 88],
      ['What does a clerk mean by "I’ll check out back"?', ['They are going home', 'They will look in the stockroom for extra sizes', 'They want to close the shop', 'They are asking for cash'], 1, '"Out back" refers to the shop’s storage stockroom.', 140],
      ['Which phrase politely tells a helpful clerk you are only looking right now?', ['Go away please.', 'Just browsing for the moment, thanks!', 'I have no money.', 'Do not talk.'], 1, '"Just browsing, thanks!" is polite, warm, and universally understood.', 188],
    ],
  ],
  [
    'list-atl-b5', 'Weekend Recaps — Past Simple Rhythm & Irregular Verbs', 'British English Listening', 'A2', 'Storytelling', 'British (UK)', '5 min', 'kTf0V4HyFtM',
    'Practice catching common irregular past forms ("went", "caught", "met", "spent") and friendly follow-up questions that keep Monday morning small talk flowing.',
    'Notice how native speakers drop weak vowels in "did you" (often sounding like "didja") in casual weekend questions.',
    [['catch up with', 'meet a friend you have not seen recently to share news', 'I caught up with my college roommate on Saturday.'], ['take it easy', 'relax without a busy schedule', 'After a long week, I just took it easy on Sunday.'], ['sound lovely', 'warm British response showing interest in someone’s plans', 'A coastal walk sounds lovely!']],
    [
      ['What does "I caught up with an old friend" mean?', ['I raced them down the street', 'I met them to chat and hear their recent news', 'I lost their phone number', 'I lent them a book'], 1, '"Catch up with" means reconnecting and sharing updates.', 34],
      ['Which phrase naturally describes a calm, restful Sunday at home?', ['took it easy', 'made it hard', 'ran the office', 'pushed the clock'], 0, '"Take it easy" is an everyday idiom for resting and avoiding stress.', 82],
      ['In fast spoken English, how does "What did you do?" often link together?', ['What-didja do?', 'What does do?', 'Where did?', 'Who do you?'], 0, 'Connected speech frequently blends "did you" into a smooth /dɪdʒə/ glide.', 128],
      ['Which follow-up question keeps a Monday chat warmly engaging?', ['Oh nice—how was the weather out there?', 'Okay.', 'Work now.', 'I do not care.'], 0, 'Asking a brief detail question shows genuine conversational interest.', 175],
    ],
  ],
  [
    'list-atl-b6', 'Tea & Hospitality — Everyday British Pragmatics', 'BBC Real Easy English', 'A2', 'Culture & Habits', 'British (UK)', '6 min', 'KLf25wR7bNQ',
    'Listen closely to how two British hosts joke gently about tea habits, milk order, and polite offers when welcoming guests into a home or office.',
    'Listen for softeners like "just a splash", "quite strong", and "if you don’t mind"—hallmarks of polite British understatement.',
    [['just a splash', 'a very small amount of milk or water', 'Tea with just a splash of oat milk, please.'], ['put the kettle on', 'boil water to make hot tea or coffee', 'Sit down—I’ll put the kettle on right away.'], ['strong brew', 'tea steeped longer for a bold flavor', 'He likes a strong brew first thing in the morning.']],
    [
      ['What is someone offering when they say "Let me put the kettle on"?', ['To cook a full roast dinner', 'To boil water for a hot cup of tea or coffee', 'To turn on the radio', 'To wash the dishes'], 1, '"Putting the kettle on" is the quintessential British hospitality phrase.', 30],
      ['If you ask for "just a splash of milk", how much milk do you want?', ['Half the mug', 'A tiny drop', 'No milk at all', 'Warm frothy milk only'], 1, '"A splash" signals a small, light pour.', 96],
      ['Why do the hosts speak slightly slower yet still use natural contractions?', ['To sound robotic', 'To model authentic everyday speech clearly for learners', 'Because they forgot the script', 'Because it is a formal lecture'], 1, 'Real Easy English keeps authentic phrasing while keeping articulation crisp.', 158],
      ['Which response politely declines a second cup?', ['No more tea ever.', 'I’m fine for now, thank you—that first cup hit the spot!', 'Stop asking.', 'Water only.'], 1, 'Adding a warm compliment ("hit the spot") keeps hospitality graceful.', 220],
    ],
  ],
  [
    'list-atl-b7', 'Embarrassing Moments — Storytelling Tone & Reactions', 'BBC Real Easy English', 'A2', 'Everyday Stories', 'British (UK)', '6 min', '60DxmhYEyHI',
    'Follow natural conversational storytelling as speakers share minor everyday slip-ups—forgetting names or waving at the wrong stranger—and notice empathetic listener reactions.',
    'Listen for short active-listening responses ("Oh no!", "Really?", "Same here!") that keep two-way dialogue lively.',
    [['go bright red', 'blush visibly from shyness or embarrassment', 'I went bright red when I realized I waved at a stranger.'], ['laugh it off', 'respond to a small mistake with light humor instead of stress', 'The easiest way past a minor slip is to laugh it off.'], ['mind goes blank', 'suddenly forget a familiar word or name', 'My mind went completely blank during the introduction.']],
    [
      ['What happens when someone says "my mind went completely blank"?', ['They fell asleep instantly', 'They temporarily forgot what they meant to say', 'They finished a puzzle', 'They changed jobs'], 1, '"Mind goes blank" describes sudden temporary forgetfulness under pressure.', 44],
      ['What healthy strategy do speakers recommend after a minor social slip?', ['Hiding indoors for a week', 'Laughing it off lightly and moving on', 'Pretending nobody exists', 'Arguing loudly'], 1, '"Laughing it off" turns awkward moments into relatable humor.', 112],
      ['Which short reaction shows empathy while a friend tells an awkward story?', ['Oh no, I’ve done that too!', 'That is boring.', 'Speak faster.', 'Incorrect.'], 0, 'Sharing "I’ve done that too!" immediately makes a speaker feel understood.', 174],
      ['What does "go bright red" describe physically?', ['Putting on a red coat', 'Blushing in the face', 'Getting sunburned at the beach', 'Painting a wall'], 1, 'In British and American English, going red describes blushing.', 232],
    ],
  ],
  [
    'list-atl-b8', 'Mastering "Get" — Meaning Shifts in Context', 'BBC Learning English', 'A2', 'Core Verbs', 'British (UK)', '5 min', 'qF47EKWgspk',
    'Sharpen your instinct for English’s most versatile everyday verb: hear how "get" smoothly replaces "receive", "become", "arrive", and "understand" in natural speech.',
    'Instead of translating "get" with one fixed dictionary word, always listen to the word right after it (adjective = become, place = arrive, object = receive/buy).',
    [['get the hang of', 'gradually learn how to do something smoothly', 'After two weeks, I finally got the hang of riding in traffic.'], ['get dark', 'become dark as evening arrives', 'It gets dark before five o’clock in December.'], ['get there', 'arrive at a destination', 'Call me as soon as you get there safely.']],
    [
      ['In "It’s getting cold outside", what does "getting" mean?', ['buying', 'becoming', 'receiving', 'understanding'], 1, '"Get + adjective" always expresses a change of state ("becoming").', 36],
      ['In "What time did you get to the airport?", what verb does "get to" replace?', ['arrive at', 'paint', 'forget', 'sell'], 0, '"Get to + place" is everyday spoken English for "arrive at".', 88],
      ['In "Did you get my email this morning?", what does "get" mean?', ['write', 'receive', 'delete', 'print'], 1, '"Get + message/parcel" means receive.', 140],
      ['In "Oh, now I get it!", what does the speaker mean?', ['Now I buy it', 'Now I understand it', 'Now I drop it', 'Now I leave'], 1, '"Get it" is a universal informal way to say "understand".', 196],
    ],
  ],
  [
    'list-atl-b9', 'English Sentence Architecture — Word Order Ear Training', 'English Grammar Listening', 'A1–A2', 'Sentence Clarity', 'British (UK)', '6 min', 'jul2urONzOQ',
    'Train your ear to expect core English Subject–Verb–Object rhythm and notice where time and place phrases naturally anchor at the end of spoken clauses.',
    'Remember the natural end-of-sentence rhythm: Place before Time ("We met at the café yesterday", not "We met yesterday at the café").',
    [['word order', 'the sequence in which words appear in a sentence', 'Clear word order keeps English meaning unambiguous.'], ['time marker', 'a word or phrase showing when something happens', 'Adding a clear time marker helps listeners follow your story.'], ['main clause', 'the core complete thought carrying subject and verb', 'Always keep the main clause clear and direct.']],
    [
      ['Which sequence represents standard English statement order?', ['Verb–Subject–Object', 'Subject–Verb–Object', 'Object–Verb–Subject', 'Time–Object–Verb'], 1, 'English relies heavily on Subject–Verb–Object word order to show who does what.', 32],
      ['When both place and time appear at the end of a sentence, which usually comes first?', ['Time before Place', 'Place before Time', 'Verb after Time', 'Adjective after Time'], 1, 'Natural rhythm puts Place before Time: "She worked in Dublin last year."', 94],
      ['Where do single-word frequency adverbs like "always" go with ordinary main verbs?', ['Before the main verb', 'After the object', 'At the very start of every clause', 'Between "to" and "the"'], 0, 'Frequency adverbs precede main verbs ("He always checks his notes") and follow "be".', 152],
      ['Why is clean word order especially important in English compared with heavily inflected languages?', ['English nouns rarely change endings to show subject vs. object', 'English has no verbs', 'English never uses prepositions', 'English only has short words'], 0, 'Because English nouns do not take case endings, position tells us who acted on whom.', 210],
    ],
  ],
  [
    'list-atl-b10', 'Everyday Small Talk — Question Rhythm & Warm Responses', 'American English Practice', 'A2', 'Social Fluency', 'American (US)', '8 min', 'henIVlCPVIY',
    'Tune into smooth everyday American dialogues across shops, parks, and workplaces, focusing on rising vs. falling intonation in natural questions.',
    'Listen closely to pitch at the end of questions: Yes/No questions typically rise in pitch, while Wh- questions ("Where are you from?") usually fall smoothly.',
    [['how’s it going', 'casual, friendly American greeting meaning "How are you?"', 'Hey Sam, how’s it going this week?'], ['not too bad', 'modest, friendly way of saying things are going well', 'Busy morning, but not too bad—how about you?'], ['catch you later', 'warm informal way to say goodbye', 'Great seeing you—catch you later!']],
    [
      ['How does intonation typically move at the end of a Yes/No question like "Are you free Friday?"', ['It rises gently', 'It stays flat and whispered', 'It drops sharply like a command', 'It stops mid-word'], 0, 'Rising intonation signals an open Yes/No check in natural English.', 48],
      ['What is a natural, casual response to "Hey, how’s it going?"', ['I am going to the bank.', 'Pretty good, thanks—how about you?', 'Going is fine.', 'No thank you.'], 1, '"How’s it going?" asks how you are doing, not your literal travel destination.', 118],
      ['How does intonation usually finish on a Wh- question like "What time does it start?"', ['It falls smoothly at the end', 'It shouts the last word', 'It pauses for ten seconds', 'It always rises high'], 0, 'Information (Wh-) questions normally end with falling intonation.', 196],
      ['Why do fluent speakers return a greeting with "How about you?"', ['To test grammar', 'To keep the conversation balanced and reciprocal', 'To end the chat fast', 'To change the subject awkwardly'], 1, 'Reciprocating shows warmth and invites the other person to speak.', 268],
    ],
  ],
  [
    'list-atl-b11', 'Language Learning Secrets — Polyglot Habit Analysis', 'TED — Lýdia Machová', 'A2', 'Study Strategy', 'International', '10 min', 'o_XVt5rdpFY',
    'Revisit polyglot Lýdia Machová’s celebrated talk with an ear for practical learning vocabulary—discovering how enjoyment, daily systems, and patience beat mythical "talent".',
    'Lýdia speaks crisp, international English—ideal training for real-world global meetings where most speakers are confident multilingual professionals.',
    [['polyglot', 'someone who speaks several languages comfortably', 'Every polyglot she interviewed used a different enjoyable method.'], ['enjoy the process', 'find fun daily activities rather than forcing boring drills', 'Learners stick with English longest when they enjoy the process.'], ['spaced repetition', 'reviewing words right before you would naturally forget them', 'Ten minutes of spaced repetition beats cramming once a month.']],
    [
      ['What single surprise united all the polyglots Lýdia interviewed?', ['They all used the exact same textbook', 'They all found enjoyable ways to engage with languages every day', 'They all studied eight hours on Sundays only', 'They all grew up in five countries'], 1, 'Methods varied wildly, but daily enjoyment was universal.', 120],
      ['What four pillars does she highlight for turning enjoyment into fluency?', ['Talent, luck, speed, and perfection', 'Enjoyment, effective methods, a daily system, and patience', 'Grammar charts only', 'Translating word-by-word silently'], 1, 'She summarizes success as Enjoyment + Methods + System + Patience.', 340],
      ['Why does she recommend watching shows or reading topics you already love?', ['Because interest keeps you coming back daily without willpower fatigue', 'Because difficult books are banned', 'Because subtitles are illegal', 'Because TV replaces all speaking'], 0, 'Intrinsic curiosity turns study into a sustainable lifestyle habit.', 445],
      ['What practical shift turns good intentions into real weekly progress?', ['Waiting until you feel inspired', 'Scheduling small, fixed daily pockets into your routine', 'Buying twenty apps at once', 'Studying only before exams'], 1, 'Building a predictable daily system ensures consistency even on busy weeks.', 510],
    ],
  ],
  [
    'list-atl-b12', 'Six-Month Fluency Principles — Active Listening Breakdown', 'TEDx — Chris Lonsdale', 'A2', 'Learning Science', 'International', '12 min', 'd0yGdNEWdn0',
    'Listen closely to Chris Lonsdale’s five principles and seven actions for rapid language acquisition, focusing on comprehensible input and treating language as a tool rather than a school subject.',
    'Notice how he signals core takeaways with numbered lists ("Principle number one...")—great practice for following structured presentations.',
    [['relevant to you', 'directly connected to your real goals and daily life', 'Your brain remembers vocabulary that feels immediately relevant to you.'], ['brain soaking', 'surrounding yourself with the sound rhythm of a language', 'Twenty minutes of podcast brain soaking builds natural rhythm.'], ['language parent', 'a patient partner who focuses on meaning rather than correcting every slip', 'Speaking with a supportive language parent builds real confidence.']],
    [
      ['According to Lonsdale, what makes the human brain lock onto new words quickly?', ['Random alphabetical lists', 'Information directly relevant to your personal goals and survival', 'Memorizing rare words you never use', 'Reading silently without audio'], 1, 'Attention follows relevance—when meaning matters to you, retention leaps.', 185],
      ['What does he compare learning a new language to?', ['Memorizing phone numbers', 'Learning a physical skill like riding a bike or playing a sport', 'Solving a math proof once', 'Watching paint dry'], 1, 'Fluency is a motor and listening skill built through live use, not passive theory.', 310],
      ['Why does he emphasize listening to the rhythm and melody even before catching every word?', ['To train your ear to recognize natural sound patterns automatically', 'Because vocabulary does not matter', 'To fall asleep faster', 'To avoid reading forever'], 0, 'Early auditory immersion tunes the brain to stress, pauses, and word boundaries.', 460],
      ['How does a good "language parent" react when you make a small grammar slip?', ['Interrupts every three seconds with red ink', 'Confirms what you meant naturally so conversation keeps flowing', 'Refuses to answer', 'Switches back immediately'], 1, 'Focusing on meaning first lets learners build speaking courage and fluency.', 620],
    ],
  ],
  [
    'list-atl-b13', '30-Day Challenges — Imperatives & Action Verbs Practice', 'TED — Matt Cutts', 'A2', 'Personal Habits', 'American (US)', '3 min', 'JnfBXjWm7hc',
    'A sharp, high-value three-minute listen focusing on Matt Cutts’s warm humor, clear past-tense anecdotes, and inspiring final call to action.',
    'Short talks under four minutes are perfect for repeating twice: first without pausing for the big picture, second catching every humorous aside.',
    [['stuck in a rut', 'repeating the same routine without fresh energy or growth', 'A tiny 30-day experiment can pull you out of feeling stuck in a rut.'], ['sustainable change', 'a small habit easy enough to keep long after day thirty', 'Small sustainable changes often outlast dramatic resolutions.'], ['give it a shot', 'try something new without fear of failing', 'Thirty days is short enough to give any healthy habit a shot.']],
    [
      ['What unexpected side effect did Matt notice during his 30-day photo challenge?', ['He became far more mindful and remembered each day vividly', 'He forgot where he lived', 'He stopped sleeping', 'He broke three cameras'], 0, 'Taking one photo a day anchored clear memories instead of letting months blur together.', 52],
      ['What did he discover about small changes vs. huge ambitious changes?', ['Huge changes always stick effortlessly', 'Small, sustainable changes were far more likely to stick long-term', 'Neither works at all', 'Only yearly plans matter'], 1, 'Gentle, realistic adjustments blend smoothly into daily life and last.', 112],
      ['How did doing quirky 30-day experiments affect his self-confidence?', ['It made him more hesitant', 'It steadily grew his confidence to tackle bigger challenges like hiking Kilimanjaro', 'It had zero effect', 'It made him dislike travel'], 1, 'Keeping tiny promises to yourself builds momentum for bold goals.', 144],
      ['What memorable closing thought does he leave the audience with?', ['Wait five years for the perfect month', 'The next 30 days will pass anyway—why not try something you always wanted?', 'Never change your routine', 'Only experts should try hobbies'], 1, 'Time passes regardless, making the next thirty days a natural laboratory.', 172],
    ],
  ],
  [
    'list-atl-b14', 'Brain Plasticity — Explaining Science in Everyday Words', 'TEDx — Dr. Lara Boyd', 'A2', 'Brain & Learning', 'American (US)', '14 min', 'LNHBMFCzznE',
    'Practice following clear popular-science explanations as neuroscientist Lara Boyd unpacks how daily practice physically reshapes adult brains through neuroplasticity.',
    'Notice how skilled science speakers define technical terms right after introducing them ("neuroplasticity—your brain’s ability to rewire").',
    [['rewire itself', 'form new neural connections through repeated experience', 'Every speaking session helps your brain rewire itself for English.'], ['chemical vs. structural', 'short-term signal shifts versus lasting physical pathways', 'Short cramming triggers chemical shifts, whereas steady practice builds structural memory.'], ['tailored to you', 'customized around your personal pace and learning style', 'The best study routine is tailored to your energy and goals.']],
    [
      ['What old scientific myth about the adult brain does Dr. Boyd overturn early on?', ['That brains stop changing after childhood', 'That sleep helps memory', 'That exercise boosts mood', 'That reading uses vision'], 0, 'Neuroscience now proves the adult brain remains remarkably adaptable throughout life.', 115],
      ['Why does last-minute cramming often fade within days?', ['It relies mostly on brief chemical signaling rather than durable structural rewiring', 'Books disappear overnight', 'Brains reject new facts after 8 PM', 'Memory only stores numbers'], 0, 'Lasting structural pathways require spaced repetition and active struggle over time.', 310],
      ['What does she identify as the single strongest driver of positive brain change?', ['Passive daydreaming', 'Active, effortful daily behavior and practice', 'Buying expensive gadgets', 'Listening only while exhausted'], 1, 'Nothing reshapes the brain as powerfully as what you actively practice each day.', 540],
      ['Why is there no single one-size-fits-all study formula?', ['Because every person’s brain wiring and learning trajectory is unique', 'Because science has not started studying memory', 'Because everyone learns identically', 'Because practice never works'], 0, 'Understanding how *your* brain responds lets you design smarter daily habits.', 720],
    ],
  ],
  [
    'list-atl-b15', 'Ambitious Goals — Cause & Effect Language Practice', 'TEDx — Stephen Duneier', 'A2', 'Goal Setting', 'American (US)', '15 min', 'TQMbvJNRpLE',
    'Follow Stephen Duneier’s engaging stories about breaking intimidating ambitions into tiny, laughably easy micro-decisions anyone can start today.',
    'Listen for contrast markers like "instead of...", "rather than...", and "all it took was..."—they spotlight his core mindset shift.',
    [['marginal improvement', 'a tiny, realistic upgrade that compounds over time', 'Marginal daily improvements add up to astonishing results over a year.'], ['break it down', 'split a big daunting goal into bite-sized actions', 'Break a 500-page book down into ten calm pages each morning.'], ['decision point', 'a small daily moment where choosing action beats procrastination', 'Putting your walking shoes by the door simplifies your morning decision point.']],
    [
      ['How did Duneier manage to read dozens of books a year despite a hectic finance career?', ['He quit sleeping', 'He replaced idle commute and waiting minutes with audiobooks', 'He only read picture captions', 'He hired someone to summarize them'], 1, 'Reclaiming small daily pockets of dead time added up to dozens of books effortlessly.', 210],
      ['Why do huge resolutions often collapse within two weeks?', ['Because people aim for massive overnight leaps instead of tiny manageable steps', 'Because January is too short', 'Because goals are unhelpful', 'Because libraries close'], 0, 'Intimidating leaps trigger avoidance, while tiny steps feel effortless to begin.', 435],
      ['What is the core secret behind achieving extraordinary-looking goals?', ['Pure superhuman willpower', 'Breaking big dreams into tiny, repeatable daily decisions', 'Waiting for a sudden stroke of luck', 'Working twenty hours straight once a month'], 1, 'Extraordinary outcomes are simply ordinary tiny actions repeated reliably.', 640],
      ['How can an English learner apply his method tonight?', ['Commit to five hours of grammar immediately', 'Pick one tiny five-minute daily action—like shadowing three sentences with coffee', 'Wait until next year', 'Memorize the entire dictionary in one weekend'], 1, 'Small friction-free anchors build unstoppable daily consistency.', 790],
    ],
  ],
  [
    'list-atl-b16', 'Positive Mindset at Work — Humor & Pacing Training', 'TED — Shawn Achor', 'A2', 'Wellbeing & Work', 'American (US)', '12 min', 'fLJsdqxnZb0',
    'Enjoy Shawn Achor’s energetic storytelling while training your ear for faster-paced American humor and practical daily gratitude habits.',
    'Shawn speaks briskly when telling jokes—focus on his calm summary sentences right after the audience laughs, where he states each research insight clearly.',
    [['reverse the formula', 'flip the common order of cause and effect', 'We need to reverse the formula so happiness fuels better work.'], ['ripple effect', 'small positive habits spreading naturally to people around you', 'One thoughtful thank-you note creates a quiet ripple effect across a team.'], ['train your brain', 'build a new mental reflex through two minutes of daily repetition', 'Writing three brief gratitudes trains your brain to spot opportunities.']],
    [
      ['What common formula about happiness and success does Shawn say is backwards?', ['Thinking hard work pays off', 'Believing you must achieve big success first before allowing yourself to feel happy', 'Sleeping eight hours a night', 'Taking notes in meetings'], 1, 'When happiness sits beyond the next goal, every achievement simply moves the goalpost further away.', 245],
      ['What happens to cognitive performance when a brain operates in a positive, calm state?', ['It slows down', 'Creativity, resilience, and problem-solving all rise measurably', 'It ignores deadlines', 'It forgets basic facts'], 1, 'A calm, optimistic brain accesses broader memory and sharper creativity.', 410],
      ['Which simple two-minute daily habit does he suggest for rewiring attention?', ['Checking work email at midnight', 'Jotting down three specific new things you feel grateful for each day', 'Comparing yourself to strangers online', 'Skipping breaks'], 1, 'Listing three fresh daily gratitudes trains the mind to scan for progress rather than threat.', 590],
      ['What does writing one brief thank-you message to a colleague or friend build?', ['Social connection, which predicts lasting resilience and happiness', 'Extra inbox clutter only', 'Awkward silence', 'Longer meetings'], 0, 'Expressing specific appreciation strengthens your strongest buffer against stress: social support.', 680],
    ],
  ],
  [
    'list-atl-b17', '8 Secrets of Success — Connected Speech & Verb Collocations', 'TED — Richard St. John', 'A2', 'Listening Fluency', 'International', '4 min', 'Y6bbMQXQ180',
    'A precision vocabulary and collocation clinic built around Richard St. John’s compact three-minute classic—spotting natural verb pairings like "come up with", "push through", and "focus on".',
    'Re-listen specifically for phrasal verbs and short imperatives; try pausing after each secret and repeating his punchline aloud.',
    [['come up with', 'invent or discover a fresh idea', 'Curiosity helps teams come up with practical solutions.'], ['focus on', 'direct attention cleanly toward one priority', 'Focus on one core skill at a time rather than ten simultaneously.'], ['serve something of value', 'offer work that genuinely helps other people', 'Lasting careers serve something of real value to others.']],
    [
      ['What phrasal verb does speakers use for generating new ideas?', ['come up with', 'fall out of', 'turn away from', 'put down on'], 0, '"Come up with an idea" is essential everyday work and study English.', 110],
      ['In his "Ideas" secret, what everyday habit helps people spot great ideas?', ['Never asking questions', 'Listening closely, observing carefully, and staying curious', 'Avoiding every problem', 'Working in isolation forever'], 1, 'Curiosity and paying close attention to real frustrations spark useful ideas.', 128],
      ['What does "Push" encourage shy or hesitant learners to do?', ['Push past self-doubt and fear of small mistakes', 'Push people in hallways', 'Avoid speaking aloud', 'Quit after one try'], 0, 'Gently pushing past initial awkwardness unlocks real growth.', 102],
      ['Why is a 3–4 minute talk ideal for active shadowing practice?', ['You can repeat the entire arc multiple times without fatigue', 'Long talks have no vocabulary', 'Short talks skip all grammar', 'Because four minutes is a legal rule'], 0, 'Compact talks allow deep repetition of rhythm, stress, and collocations.', 185],
    ],
  ],
  [
    'list-atl-b18', 'Happy Life Philosophy — Signposting & Values Vocabulary', 'TEDx — Sam Berns', 'A2', 'Mindset & Clarity', 'American (US)', '12 min', '36m1o-tM05g',
    'Listen a second time to Sam Berns’s moving talk, studying how he uses clean signposts, concrete personal stories, and uplifting everyday phrasing to explain his philosophy.',
    'Pay attention to how Sam introduces each rule first in one plain sentence, then illustrates it with a memorable real-life example (comics, marching band, family).',
    [['waste energy on', 'spend valuable attention on things you cannot change', 'He refused to waste energy feeling sorry for himself.'], ['keep moving forward', 'always have a fun project or goal to look forward to', 'Having a book or trip ahead helps you keep moving forward.'], ['never miss a party', 'stay open to celebrating milestones with people you love', 'His bonus rule reminded everyone to savor joyful moments together.']],
    [
      ['What role did designing a custom drum harness play in Sam’s story?', ['It showed how creativity can turn an obstacle into a solvable engineering puzzle', 'It proved music is impossible', 'It was a joke he never tried', 'It replaced school entirely'], 0, 'Collaborating to build a lightweight harness turned a barrier into a triumph.', 315],
      ['Why does Sam recommend always having something small to look forward to?', ['Because anticipation keeps your mood energized and moving forward', 'Because planning prevents resting', 'Because hobbies cost too much', 'Because calendars look busy'], 0, 'Whether big or small, a next step keeps curiosity and hope alive.', 495],
      ['What does Sam mean by his second principle about the people around you?', ['Stay completely isolated', 'Choose supportive, high-quality friendships that lift each other up', 'Only talk to celebrities', 'Never listen to advice'], 1, 'Surrounding yourself with kind, encouraging people enriches every season of life.', 410],
      ['What extra "bonus" rule does Sam add with a smile near the end?', ['Never miss a party if you can help it', 'Never eat dessert', 'Never play music outdoors', 'Never read comic books'], 0, 'His playful bonus rule encourages showing up fully for moments of joy and community.', 645],
    ],
  ],
  [
    'list-atl-b19', 'Small Daily Habits — Routine Anchors & Imperative Phrasing', 'Daily Growth Listening', 'A2', 'Habits & Productivity', 'American (US)', '7 min', 'pxBQLFLei70',
    'Focus on practical action verbs and morning-anchor phrasing in this crisp routine talk, capturing how tiny environmental cues outperform sheer willpower.',
    'Catch the simple "When X, then Y" habit sentences—this conditional pattern is one of the clearest ways to describe personal systems in English.',
    [['anchor habit', 'a reliable existing routine you attach a new habit onto', 'Attach five minutes of listening right onto your morning coffee anchor habit.'], ['remove friction', 'make a good habit physically easy to start right away', 'Leaving your notebook open on the desk removes friction.'], ['consistency beats intensity', 'steady small daily effort wins over rare intense bursts', 'In language learning, consistency always beats intensity.']],
    [
      ['What does "removing friction" mean when building an English habit?', ['Making it effortless to start—like keeping your study app or book within reach', 'Hiding your books in a closet', 'Studying only on holidays', 'Buying five heavy textbooks'], 0, 'Lower startup effort dramatically increases how often you follow through.', 78],
      ['How does an "anchor habit" help you remember daily practice?', ['You pair your new habit directly after something you already do every day, like brewing tea', 'You write a reminder once a year', 'You rely strictly on sudden inspiration', 'You skip breakfast'], 0, 'Linking a new behavior to an existing daily ritual makes it automatic.', 165],
      ['Why does consistency beat occasional intense marathons for memory?', ['Frequent brief retrieval strengthens neural recall far better than rare cramming', 'Short sessions avoid learning vocabulary', 'Marathons are banned', 'Intensity never teaches anything'], 0, 'Spaced daily touchpoints let sleep consolidate memory smoothly.', 245],
      ['Which sentence cleanly describes a realistic daily anchor?', ['After I pour my morning coffee, I read one short passage aloud.', 'Someday I might study for six straight hours.', 'Maybe next autumn I will start.', 'I will wait until I feel 100% fluent.'], 0, 'A specific "After [existing habit], I [tiny action]" rule turns goals into reality.', 330],
    ],
  ],
];

export const ATLAS_BEGINNER_LISTENING: ListeningVideoLesson[] = buildBeginnerListening(RAW_BEGINNER_LISTENING);
