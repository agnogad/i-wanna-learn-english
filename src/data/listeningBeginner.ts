import type { ListeningVideoLesson } from '../types';

export const BEGINNER_LISTENING_VIDEOS: ListeningVideoLesson[] = [
  {
    id: 'list-b1',
    title: 'How to Talk About Your Daily Routine',
    channel: 'BBC Learning English',
    level: 'beginner',
    cefr: 'A1',
    topic: 'Daily Habits',
    accent: 'British (UK)',
    durationLabel: '6 min',
    youtubeId: 'bq6GBbh3uhU',
    summary:
      'Two BBC presenters discuss their typical morning and evening habits, demonstrating present simple verbs, time expressions, and adverbs of frequency like usually, sometimes, and never.',
    listeningTip:
      'Listen for time markers ("in the morning", "at night") and frequency words ("always", "usually", "often") that tell you how regularly someone does an activity.',
    keyVocab: [
      {
        term: 'daily routine',
        meaning: 'the regular activities you do almost every day',
        example: 'My daily routine starts with a walk before breakfast.',
      },
      {
        term: 'wake up',
        meaning: 'stop sleeping and open your eyes',
        example: 'I usually wake up at seven o’clock on weekdays.',
      },
      {
        term: 'usually',
        meaning: 'in most cases; most days',
        example: 'She usually makes tea right after getting out of bed.',
      },
    ],
    questions: [
      {
        id: 'lb1-q1',
        prompt: 'What is the main focus of this Easy English Conversation episode?',
        options: [
          'Describing everyday routines and regular habits',
          'Booking a hotel room for a business trip',
          'Comparing different types of public transportation',
          'Talking about favorite holiday destinations',
        ],
        answerIndex: 0,
        explanation:
          'The presenters model natural beginner phrases for describing what you do from morning to night in a typical day.',
        timestampSec: 10,
      },
      {
        id: 'lb1-q2',
        prompt: 'Which verb tense is primarily used when talking about daily routines in English?',
        options: [
          'Past continuous',
          'Present simple',
          'Future perfect',
          'Present perfect continuous',
        ],
        answerIndex: 1,
        explanation:
          'We use the present simple (e.g., "I wake up", "I go to work", "I have dinner") for repeated habits and schedules.',
        timestampSec: 65,
      },
      {
        id: 'lb1-q3',
        prompt: 'Which sentence correctly uses an adverb of frequency for a routine?',
        options: [
          'I drink usually coffee at eight.',
          'Usually I am drink coffee at eight.',
          'I usually drink coffee at eight.',
          'I drink coffee at usually eight.',
        ],
        answerIndex: 2,
        explanation:
          'Frequency adverbs like "usually", "always", and "often" go directly before the main verb in present simple sentences.',
        timestampSec: 130,
      },
      {
        id: 'lb1-q4',
        prompt: 'Which question is the most natural way to ask someone about their typical morning?',
        options: [
          'What did you wake up tomorrow?',
          'What time do you usually get up?',
          'How much time are you sleeping daily?',
          'When do you waking up every morning?',
        ],
        answerIndex: 1,
        explanation:
          '"What time do you usually get up?" uses the auxiliary "do" + base verb "get up" naturally for everyday routines.',
        timestampSec: 210,
      },
    ],
  },
  {
    id: 'list-b2',
    title: 'Ordering Food at the Restaurant',
    channel: 'Easy English',
    level: 'beginner',
    cefr: 'A1',
    topic: 'Food & Dining',
    accent: 'American (US)',
    durationLabel: '5 min',
    youtubeId: 'bgfdqVmVjfk',
    summary:
      'Follow clear animated restaurant conversations showing how to greet a waiter, ask for a table, order starters, main courses, and drinks, and request the bill politely.',
    listeningTip:
      'Notice polite request frames like "Can I have...", "I’d like...", and "Could we get the check?" instead of direct commands.',
    keyVocab: [
      {
        term: 'menu',
        meaning: 'the list of food and drinks you can order at a restaurant',
        example: 'Could we look at the dessert menu, please?',
      },
      {
        term: 'I’d like...',
        meaning: 'polite spoken contraction of "I would like" used for ordering',
        example: 'I’d like the grilled chicken salad and a glass of water.',
      },
      {
        term: 'bill / check',
        meaning: 'the paper showing how much you need to pay for your meal',
        example: 'Excuse me, could we have the check when you have a moment?',
      },
    ],
    questions: [
      {
        id: 'lb2-q1',
        prompt: 'What is the very first thing customers usually do when entering a sit-down restaurant?',
        options: [
          'Ask the host for a table for their group size',
          'Pay the bill at the front counter immediately',
          'Go into the kitchen to pick their ingredients',
          'Order dessert before looking at the main menu',
        ],
        answerIndex: 0,
        explanation:
          'Restaurant conversations begin at the entrance by saying how many people are dining, such as "A table for two, please."',
        timestampSec: 15,
      },
      {
        id: 'lb2-q2',
        prompt: 'Which expression is the most polite and natural way to order a meal?',
        options: [
          'Give me pasta right now.',
          'I’d like the pasta with tomato sauce, please.',
          'You bring me pasta quickly.',
          'I am wanting one pasta.',
        ],
        answerIndex: 1,
        explanation:
          '"I’d like..." (or "Could I have...") sounds friendly and polite in cafés and restaurants.',
        timestampSec: 75,
      },
      {
        id: 'lb2-q3',
        prompt: 'What does a waiter mean when asking "Are you ready to order?"',
        options: [
          'Have you finished paying for your dinner?',
          'Would you like to leave the restaurant now?',
          'Have you decided what food and drinks you want?',
          'Do you need directions to the nearest café?',
        ],
        answerIndex: 2,
        explanation:
          'Waiters ask "Are you ready to order?" to check if you have finished reading the menu and chosen your dishes.',
        timestampSec: 120,
      },
      {
        id: 'lb2-q4',
        prompt: 'How do you politely ask to pay at the end of the meal?',
        options: [
          'Could we have the bill, please?',
          'Where is the food list?',
          'Can I book a table for tonight?',
          'What is today’s soup special?',
        ],
        answerIndex: 0,
        explanation:
          '"Could we have the bill, please?" (UK) or "Could we get the check, please?" (US) is the standard closing request.',
        timestampSec: 200,
      },
    ],
  },
  {
    id: 'list-b3',
    title: 'Asking for and Giving Directions',
    channel: 'Easy English',
    level: 'beginner',
    cefr: 'A1–A2',
    topic: 'Travel & City',
    accent: 'American (US)',
    durationLabel: '5 min',
    youtubeId: 'DPYJQSA-x50',
    summary:
      'Everyday city dialogues teaching how to politely stop a passerby, ask where a landmark is located, and follow street directions like turning left, going straight, and crossing intersections.',
    listeningTip:
      'Picture a small map in your head while listening—track every movement verb ("go straight", "turn right", "walk past") in sequence.',
    keyVocab: [
      {
        term: 'go straight ahead',
        meaning: 'continue walking forward without turning',
        example: 'Go straight ahead for two blocks until you see the bank.',
      },
      {
        term: 'on the corner',
        meaning: 'at the point where two streets meet',
        example: 'The bakery is right on the corner next to the pharmacy.',
      },
      {
        term: 'across from',
        meaning: 'directly on the opposite side of the street',
        example: 'The museum is across from the central park.',
      },
    ],
    questions: [
      {
        id: 'lb3-q1',
        prompt: 'How should you politely start a conversation when asking a stranger for directions?',
        options: [
          'Listen to me now!',
          'Excuse me, could you tell me how to get to...?',
          'Tell me the street immediately.',
          'Why is the station far away?',
        ],
        answerIndex: 1,
        explanation:
          'Starting with "Excuse me" followed by "could you tell me..." or "how do I get to..." is polite and universally understood.',
        timestampSec: 15,
      },
      {
        id: 'lb3-q2',
        prompt: 'If someone tells you to "walk past the library", what should you do?',
        options: [
          'Enter the library and stay inside',
          'Stop before reaching the library and turn back',
          'Continue walking beyond the library without stopping',
          'Cross into the library parking garage',
        ],
        answerIndex: 2,
        explanation:
          '"Walk past" means to go alongside a landmark and keep moving forward beyond it.',
        timestampSec: 85,
      },
      {
        id: 'lb3-q3',
        prompt: 'What does "It’s on your left, opposite the post office" tell you?',
        options: [
          'The building is on the left side of the road facing the post office.',
          'The post office is closed for the afternoon.',
          'You need to take a bus to reach the post office.',
          'The building is behind the train tracks.',
        ],
        answerIndex: 0,
        explanation:
          '"Opposite" means facing across the street, and "on your left" tells you which side to look toward.',
        timestampSec: 150,
      },
      {
        id: 'lb3-q4',
        prompt: 'Which phrase means a place is easy to find on foot?',
        options: [
          'It’s completely out of order.',
          'You can’t miss it.',
          'It’s already sold out.',
          'Please hold the line.',
        ],
        answerIndex: 1,
        explanation:
          'Speakers often end directions with "You can’t miss it" to reassure you that the landmark is large or obvious.',
        timestampSec: 215,
      },
    ],
  },
  {
    id: 'list-b4',
    title: 'Talking About Clothes Shopping',
    channel: 'BBC Learning English',
    level: 'beginner',
    cefr: 'A2',
    topic: 'Shopping',
    accent: 'British (UK)',
    durationLabel: '6 min',
    youtubeId: '2mnL9jPVzsk',
    summary:
      'In this BBC Easy English Conversations episode, hosts chat about buying clothes, checking sizes, trying outfits on in changing rooms, and talking about prices and style preferences.',
    listeningTip:
      'Listen for useful phrasal verbs like "try on" and adjectives describing fit such as "tight", "loose", and "comfortable".',
    keyVocab: [
      {
        term: 'try on',
        meaning: 'put on clothes in a shop to check if they fit well',
        example: 'Can I try on this jacket in a larger size?',
      },
      {
        term: 'fitting room',
        meaning: 'a small private area in a clothing store where you change',
        example: 'The fitting rooms are right next to the shoe section.',
      },
      {
        term: 'bargain',
        meaning: 'something bought for a much lower price than usual',
        example: 'I found a warm winter coat on sale—it was a real bargain.',
      },
    ],
    questions: [
      {
        id: 'lb4-q1',
        prompt: 'What everyday situation is discussed in this BBC episode?',
        options: [
          'Buying clothes and sharing shopping habits',
          'Preparing for a university science exam',
          'Renting a bicycle at the beach',
          'Cooking traditional soup for a family dinner',
        ],
        answerIndex: 0,
        explanation:
          'The episode focuses on practical vocabulary and casual conversation about shopping for clothes.',
        timestampSec: 12,
      },
      {
        id: 'lb4-q2',
        prompt: 'What do you ask a shop assistant when a shirt is too small?',
        options: [
          'Do you have this in a bigger size?',
          'Can I borrow your shopping bag forever?',
          'Where did you buy your lunch?',
          'What time does the bus leave?',
        ],
        answerIndex: 0,
        explanation:
          'Asking "Do you have this in a bigger size?" (or "in a medium/large") is the key retail phrase for finding the right fit.',
        timestampSec: 95,
      },
      {
        id: 'lb4-q3',
        prompt: 'What does "try something on" mean in a clothing store?',
        options: [
          'Return an item for a full refund',
          'Put the clothing on to see how it looks and fits',
          'Wash the clothing before leaving the store',
          'Ask a friend to pay for your item',
        ],
        answerIndex: 1,
        explanation:
          'You "try on" clothes in the changing/fitting room before deciding whether to buy them.',
        timestampSec: 160,
      },
      {
        id: 'lb4-q4',
        prompt: 'If a customer says "I’m just looking, thanks", what do they mean?',
        options: [
          'They have lost their sunglasses inside the store.',
          'They want to buy everything on the front rack.',
          'They are browsing and do not need help right now.',
          'They are asking where the cashier is located.',
        ],
        answerIndex: 2,
        explanation:
          '"I’m just looking, thanks" is a polite way to reply to "Can I help you?" when you prefer to browse on your own.',
        timestampSec: 230,
      },
    ],
  },
  {
    id: 'list-b5',
    title: 'Talk About What You Did Last Weekend',
    channel: 'BBC Learning English',
    level: 'beginner',
    cefr: 'A2',
    topic: 'Past Stories',
    accent: 'British (UK)',
    durationLabel: '6 min',
    youtubeId: 'kTf0V4HyFtM',
    summary:
      'Practice listening to natural weekend catch-ups using past simple verbs—both regular (-ed) and common irregular forms like went, saw, ate, and had.',
    listeningTip:
      'Pay close attention to past-tense verbs ("went", "met", "stayed", "watched") and follow-up questions ("Did you enjoy it?").',
    keyVocab: [
      {
        term: 'catch up',
        meaning: 'talk with someone you haven’t seen recently to hear their news',
        example: 'I met my sister on Sunday to catch up over lunch.',
      },
      {
        term: 'stay in',
        meaning: 'remain at home instead of going out',
        example: 'It rained all Saturday, so we decided to stay in and watch a movie.',
      },
      {
        term: 'hang out',
        meaning: 'spend relaxed free time with friends',
        example: 'We hung out at the park for a couple of hours.',
      },
    ],
    questions: [
      {
        id: 'lb5-q1',
        prompt: 'Which tense do speakers use most when describing last weekend’s activities?',
        options: [
          'Past simple',
          'Future continuous',
          'Present continuous',
          'Future with going to',
        ],
        answerIndex: 0,
        explanation:
          'Completed actions at a specific past time ("last weekend", "on Saturday") always use the past simple.',
        timestampSec: 20,
      },
      {
        id: 'lb5-q2',
        prompt: 'Which question is grammatically correct for asking about a friend’s weekend?',
        options: [
          'Did you went anywhere nice?',
          'Where did you go over the weekend?',
          'What were you did on Sunday?',
          'Have you went to the cinema yesterday?',
        ],
        answerIndex: 1,
        explanation:
          'After the auxiliary "did", the main verb returns to its base form: "Where did you go?" (never "did you went").',
        timestampSec: 85,
      },
      {
        id: 'lb5-q3',
        prompt: 'If someone says they "stayed in" on Sunday, what did they do?',
        options: [
          'They stayed at home and relaxed indoors.',
          'They checked into a five-star hotel.',
          'They went hiking in the mountains.',
          'They worked an extra shift at the office.',
        ],
        answerIndex: 0,
        explanation:
          '"Stay in" is the everyday opposite of "go out"—it means spending time comfortably at home.',
        timestampSec: 155,
      },
      {
        id: 'lb5-q4',
        prompt: 'Which reply sounds like a warm, natural follow-up when a friend shares a good weekend story?',
        options: [
          'That sounds lovely! Did you have a good time?',
          'When will yesterday happen again?',
          'I am never listening to weekends.',
          'Please repeat your passport number.',
        ],
        answerIndex: 0,
        explanation:
          'Reacting warmly ("That sounds lovely / fun / relaxing!") and asking a follow-up question keeps casual English conversations flowing.',
        timestampSec: 240,
      },
    ],
  },
  {
    id: 'list-b6',
    title: 'How Do You Take Your Tea? (Real Easy English)',
    channel: 'BBC Learning English',
    level: 'beginner',
    cefr: 'A1–A2',
    topic: 'British Culture & Drinks',
    accent: 'British (UK)',
    durationLabel: '6 min',
    youtubeId: 'KLf25wR7bNQ',
    summary:
      'In this Real Easy English episode, presenters have a relaxed, clear conversation about making tea, milk and sugar preferences, and everyday phrases for offering guests a hot drink.',
    listeningTip:
      'Listen for how the speakers describe preferences gently ("a splash of milk", "no sugar for me", "strong or weak").',
    keyVocab: [
      {
        term: 'How do you take your tea?',
        meaning: 'How do you like your tea prepared (with milk, sugar, lemon, etc.)?',
        example: 'I’m putting the kettle on—how do you take your tea?',
      },
      {
        term: 'put the kettle on',
        meaning: 'boil water to make tea or coffee',
        example: 'Come sit down while I put the kettle on for us.',
      },
      {
        term: 'a splash of milk',
        meaning: 'just a very small amount of milk poured in',
        example: 'I like black tea with just a splash of milk and no sugar.',
      },
    ],
    questions: [
      {
        id: 'lb6-q1',
        prompt: 'What does the question "How do you take your tea?" ask?',
        options: [
          'Which shop you buy tea bags from',
          'How you like your tea served (e.g., with milk or sugar)',
          'How many cups you own in your kitchen',
          'What time tea is harvested in spring',
        ],
        answerIndex: 1,
        explanation:
          'In everyday English, "How do you take your tea/coffee?" asks whether you want milk, sugar, oat milk, or it black.',
        timestampSec: 15,
      },
      {
        id: 'lb6-q2',
        prompt: 'If someone asks for "just a splash of milk", how much milk do they want?',
        options: [
          'A whole glass of warm milk',
          'Half milk and half water',
          'Only a small amount of milk',
          'No milk at all',
        ],
        answerIndex: 2,
        explanation:
          '"A splash of milk" is a common idiomatic expression meaning a tiny, light pour.',
        timestampSec: 95,
      },
      {
        id: 'lb6-q3',
        prompt: 'What does "put the kettle on" mean in British everyday conversation?',
        options: [
          'Turn on the electric kettle to boil water for a hot drink',
          'Wash all the dishes after dinner',
          'Go outside to check the weather',
          'Order iced coffee from a delivery app',
        ],
        answerIndex: 0,
        explanation:
          'Putting the kettle on is a classic hospitable phrase used right before making tea or coffee for yourself or guests.',
        timestampSec: 165,
      },
      {
        id: 'lb6-q4',
        prompt: 'Which answer naturally responds to "Would you like a cup of tea?"',
        options: [
          'Yes, please—milk and one sugar would be great.',
          'I am taking three buses to the tea station.',
          'My kettle is walking outside.',
          'No, I already drank yesterday’s chair.',
        ],
        answerIndex: 0,
        explanation:
          'Saying "Yes, please" followed by your milk/sugar preference is the clearest, friendliest response.',
        timestampSec: 230,
      },
    ],
  },
  {
    id: 'list-b7',
    title: 'Do You Get Embarrassed Easily? (Real Easy English)',
    channel: 'BBC Learning English',
    level: 'beginner',
    cefr: 'A2',
    topic: 'Feelings & Stories',
    accent: 'British (UK)',
    durationLabel: '6 min',
    youtubeId: '60DxmhYEyHI',
    summary:
      'Listen to BBC hosts share funny, relatable stories about awkward everyday moments and learn the difference between -ed feelings ("embarrassed") and -ing descriptions ("embarrassing").',
    listeningTip:
      'Pay attention to the endings: "-ed" describes how a person feels ("I felt embarrassed"), while "-ing" describes the situation ("It was embarrassing").',
    keyVocab: [
      {
        term: 'embarrassed',
        meaning: 'feeling shy, awkward, or uncomfortable after a mistake',
        example: 'I felt so embarrassed when I waved at someone waving behind me.',
      },
      {
        term: 'go red / blush',
        meaning: 'when your face turns pink or red because you feel shy',
        example: 'Whenever I forget someone’s name, I go completely red.',
      },
      {
        term: 'laugh it off',
        meaning: 'smile or joke about an awkward moment so it feels less stressful',
        example: 'He tripped on the stairs, laughed it off, and kept walking.',
      },
    ],
    questions: [
      {
        id: 'lb7-q1',
        prompt: 'What is the difference between "embarrassed" and "embarrassing"?',
        options: [
          '"Embarrassed" describes how a person feels; "embarrassing" describes the situation.',
          '"Embarrassed" is only used for past tense; "embarrassing" is only for future tense.',
          'They are unrelated words with completely different topics.',
          '"Embarrassing" describes how a person feels inside.',
        ],
        answerIndex: 0,
        explanation:
          'Participial adjectives work this way across English: a situation is embarrassing/boring/exciting, and a person feels embarrassed/bored/excited.',
        timestampSec: 30,
      },
      {
        id: 'lb7-q2',
        prompt: 'Which sentence is grammatically accurate?',
        options: [
          'I was very embarrassing when I dropped my phone.',
          'That was such an embarrassed mistake.',
          'I felt really embarrassed when I called my teacher "Mom".',
          'She gets very embarrassing in front of crowds.',
        ],
        answerIndex: 2,
        explanation:
          'Use "felt embarrassed" for a person’s emotion and "an embarrassing mistake" for the event.',
        timestampSec: 110,
      },
      {
        id: 'lb7-q3',
        prompt: 'What does it mean to "laugh something off"?',
        options: [
          'Get angry and refuse to talk about what happened',
          'Treat a small mistake lightly with humor instead of worrying',
          'Cancel your plans for the rest of the week',
          'Forget how to tell a joke in English',
        ],
        answerIndex: 1,
        explanation:
          'Laughing off an awkward moment helps everyone relax and move past the small slip.',
        timestampSec: 190,
      },
      {
        id: 'lb7-q4',
        prompt: 'Why is sharing funny small mistakes helpful in everyday English conversation?',
        options: [
          'It builds warmth and makes people feel comfortable talking together.',
          'It proves you never make pronunciation errors.',
          'It replaces the need to learn past-tense verbs.',
          'It is only used in formal legal contracts.',
        ],
        answerIndex: 0,
        explanation:
          'Relatable everyday stories are a natural icebreaker in friendly conversations across cultures.',
        timestampSec: 250,
      },
    ],
  },
  {
    id: 'list-b8',
    title: '6 Everyday Ways to Use "Get"',
    channel: 'BBC Learning English',
    level: 'beginner',
    cefr: 'A2',
    topic: 'High-Frequency Verbs',
    accent: 'British (UK)',
    durationLabel: '5 min',
    youtubeId: 'qF47EKWgspk',
    summary:
      'Discover why "get" is one of the most versatile words in spoken English—covering meanings like receive, buy, arrive, become, understand, and fetch.',
    listeningTip:
      'Notice the word right after "get": get + noun often means buy/receive ("get a coffee"), while get + adjective means become ("get tired").',
    keyVocab: [
      {
        term: 'get home',
        meaning: 'arrive back at your house or apartment',
        example: 'Text me as soon as you get home safely.',
      },
      {
        term: 'get tired / get dark',
        meaning: 'become tired or become dark (change of state)',
        example: 'In winter it gets dark before five o’clock.',
      },
      {
        term: 'I get it',
        meaning: 'casual spoken way to say "I understand"',
        example: 'Oh, now I get it—that rule makes complete sense!',
      },
    ],
    questions: [
      {
        id: 'lb8-q1',
        prompt: 'In the sentence "What time did you get to the airport?", what does "get" mean?',
        options: ['Buy', 'Arrive', 'Understand', 'Become'],
        answerIndex: 1,
        explanation:
          '"Get to + place" (and "get home / get here") means to arrive at a destination.',
        timestampSec: 40,
      },
      {
        id: 'lb8-q2',
        prompt: 'What does "get" mean in "It’s getting cold outside—grab a coat"?',
        options: ['Receiving', 'Purchasing', 'Becoming', 'Fetching'],
        answerIndex: 2,
        explanation:
          '"Get + adjective" (get cold, get hungry, get better) expresses a gradual change of state, meaning "become".',
        timestampSec: 110,
      },
      {
        id: 'lb8-q3',
        prompt: 'If a friend explains a rule and you reply "Oh, I get it now!", what are you saying?',
        options: [
          'You want to buy the rule.',
          'You understand the explanation.',
          'You arrived at the classroom late.',
          'You lost your notebook.',
        ],
        answerIndex: 1,
        explanation:
          '"I get it" or "Do you get what I mean?" uses "get" as a natural everyday synonym for "understand".',
        timestampSec: 175,
      },
      {
        id: 'lb8-q4',
        prompt: 'Which sentence uses "get" to mean "buy" or "obtain"?',
        options: [
          'I need to get some bread on my way back.',
          'She gets nervous before speaking in public.',
          'We got to the museum right before closing.',
          'Did you get the joke he told?',
        ],
        answerIndex: 0,
        explanation:
          '"Get some bread" is the everyday spoken equivalent of "buy some bread".',
        timestampSec: 225,
      },
    ],
  },
  {
    id: 'list-b9',
    title: 'English Sentence Structure Basics',
    channel: 'Oxford Online English',
    level: 'beginner',
    cefr: 'A1–A2',
    topic: 'Clear Speaking & Grammar',
    accent: 'British (UK)',
    durationLabel: '12 min',
    youtubeId: 'jul2urONzOQ',
    summary:
      'A step-by-step spoken guide explaining how English builds simple, compound, and complex sentences cleanly—starting from Subject + Verb + Object and adding time and place details naturally.',
    listeningTip:
      'Listen to how the teacher expands one short core sentence step by step by adding adjectives, place phrases, and linking words.',
    keyVocab: [
      {
        term: 'clause',
        meaning: 'a group of words containing a subject and a verb',
        example: 'Every complete sentence needs at least one independent clause.',
      },
      {
        term: 'conjunction',
        meaning: 'a linking word like "and", "but", "so", or "because"',
        example: 'Use a conjunction to join two simple ideas smoothly.',
      },
      {
        term: 'word order',
        meaning: 'the standard sequence in which words appear in a sentence',
        example: 'English normally puts place before time at the end of a sentence.',
      },
    ],
    questions: [
      {
        id: 'lb9-q1',
        prompt: 'What are the two essential parts every complete basic English sentence requires?',
        options: [
          'An adverb and a preposition',
          'A subject and a verb',
          'Two adjectives and a question mark',
          'A place phrase and a date',
        ],
        answerIndex: 1,
        explanation:
          'At minimum, a complete English statement needs a subject (who/what) and a verb (action/state), such as "Birds fly."',
        timestampSec: 35,
      },
      {
        id: 'lb9-q2',
        prompt: 'Which sentence follows standard English word order for place and time?',
        options: [
          'I studied yesterday English at the library.',
          'I at the library studied English yesterday.',
          'I studied English at the library yesterday.',
          'Yesterday I English studied at the library.',
        ],
        answerIndex: 2,
        explanation:
          'English follows Subject + Verb + Object + Place + Time: "I studied English at the library yesterday."',
        timestampSec: 180,
      },
      {
        id: 'lb9-q3',
        prompt: 'How do you turn two short sentences into a smooth compound sentence?',
        options: [
          'Remove all verbs from the second sentence',
          'Connect them with a conjunction like "and", "but", or "so"',
          'Put all adjectives at the very end',
          'Delete the subject from both sentences',
        ],
        answerIndex: 1,
        explanation:
          'Coordinating conjunctions ("and", "but", "or", "so") link two complete thoughts cleanly.',
        timestampSec: 360,
      },
      {
        id: 'lb9-q4',
        prompt: 'Why does the instructor recommend starting with short, accurate sentences before building longer ones?',
        options: [
          'Because longer sentences are forbidden in spoken English',
          'Because mastering core structure prevents word-order mistakes when adding detail',
          'Because English does not use linking words',
          'Because short sentences never require verbs',
        ],
        answerIndex: 1,
        explanation:
          'Once your core Subject-Verb-Object frame is solid, layering on extra phrases and clauses stays clear and natural.',
        timestampSec: 520,
      },
    ],
  },
  {
    id: 'list-b10',
    title: 'Everyday English Conversation Practice',
    channel: 'English Easy Practice',
    level: 'beginner',
    cefr: 'A1–A2',
    topic: 'Everyday Dialogues',
    accent: 'American (US)',
    durationLabel: '8 min',
    youtubeId: 'henIVlCPVIY',
    summary:
      'Immerse yourself in clear, slow-paced everyday English dialogues covering introductions, hobbies, family, work, and making simple plans with friends.',
    listeningTip:
      'Watch the first 5–8 minutes carefully, focus on natural greetings and short answers ("Yes, I do", "Sounds great!"), and notice how questions recycle the speaker’s words.',
    keyVocab: [
      {
        term: 'free time',
        meaning: 'hours when you are not working or studying',
        example: 'What do you enjoy doing in your free time?',
      },
      {
        term: 'sounds great',
        meaning: 'a friendly way to agree to an idea or invitation',
        example: 'Coffee at three o’clock? Sounds great, see you then!',
      },
      {
        term: 'keep in touch',
        meaning: 'continue messaging or calling someone regularly',
        example: 'It was lovely meeting you—let’s keep in touch!',
      },
    ],
    questions: [
      {
        id: 'lb10-q1',
        prompt: 'What kind of speaking practice is featured in this video?',
        options: [
          'Clear everyday conversations for building listening fluency',
          'Fast academic lectures on quantum physics',
          'Legal courtroom cross-examinations',
          'Old Shakespearean theater monologues',
        ],
        answerIndex: 0,
        explanation:
          'The video focuses on practical daily dialogues designed to train beginners’ ears for natural everyday speech.',
        timestampSec: 15,
      },
      {
        id: 'lb10-q2',
        prompt: 'Which response best answers "What do you do in your free time?"',
        options: [
          'I am twenty-four years old.',
          'I like reading novels and cycling in the park.',
          'It is half past four right now.',
          'Turn left at the traffic light.',
        ],
        answerIndex: 1,
        explanation:
          'Asking about free time invites you to share hobbies using "I like + -ing" or "I enjoy + -ing".',
        timestampSec: 120,
      },
      {
        id: 'lb10-q3',
        prompt: 'When someone says "Nice to meet you!", what is the natural reply?',
        options: [
          'Nice to meet you too!',
          'You are welcome yesterday.',
          'How much does it cost?',
          'I don’t think it will rain.',
        ],
        answerIndex: 0,
        explanation:
          'Adding "too" ("Nice to meet you too!" or "Lovely to meet you too!") is the standard warm response to an introduction.',
        timestampSec: 210,
      },
      {
        id: 'lb10-q4',
        prompt: 'Why is listening to short repeated dialogues especially effective at A1–A2 level?',
        options: [
          'It trains you to recognize common question-and-answer patterns automatically.',
          'It teaches rare Latin medical terminology.',
          'It eliminates the need to ever speak aloud.',
          'It only works if you memorize dictionary pages in order.',
        ],
        answerIndex: 0,
        explanation:
          'Hearing everyday question-and-response pairs in context builds automatic comprehension and speaking reflexes.',
        timestampSec: 320,
      },
    ],
  },
];
