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
    'vid-mr-b20', 'Eight Simple Keys to Doing Work You Love', 'TED · Richard St. John', 'A2', 'Career & Goals', 'International', '3:30', 'Y6bbMQXQ180',
    'Catch eight crisp, one-word success habits—"passion," "work," "focus," "push," "serve"—in one of the shortest, punchiest talks ever filmed.',
    'Great warm-up video: repeat each of the eight one-word themes aloud right after the speaker.',
    [['serve others', 'Create real value that genuinely helps people.', 'Great careers grow when your craft serves others well.'], ['persist', 'Keep going calmly despite small setbacks.', 'Persisting past early mistakes separates steady learners from quitters.'], ['stay focused', 'Put energy into one clear goal at a time.', 'Staying focused on one chapter beats skimming five books.']],
    [
      ['What inspired Richard St. John to spend years interviewing successful people?', ['A question from a curious high-school student on a plane', 'A newspaper contest', 'A university exam', 'A radio quiz'], 0, 'A teenager sitting beside him on a flight asked what truly leads to success.', 25],
      ['Which habit reminds learners that good ideas mean little without steady effort?', ['luck', 'hard work (with fun)', 'waiting quietly', 'buying books'], 1, 'He emphasizes working hard consistently while enjoying the craft.', 75],
      ['What does "serve" mean in his eight-point summary?', ['Working only in cafés', 'Offering something genuinely valuable to other people', 'Giving orders', 'Saving receipts'], 1, 'Lasting success comes from helping others solve real needs.', 140],
      ['Why is "persist" placed near the very end of the list?', ['Because setbacks, criticism, and bad days happen to everyone before results arrive', 'Because nobody makes mistakes', 'Because success happens overnight', 'Because practice stops early'], 0, 'Persisting through rejection and slow weeks turns skill into mastery.', 185],
    ],
  ],
  [
    'vid-mr-b21', 'Building Quiet Self-Confidence Through Practice', 'TEDx · Dr. Ivan Joseph', 'A2', 'Confidence', 'International', '13:15', 'w-HYZv6HzAs',
    'Follow soccer coach Dr. Ivan Joseph’s warm storytelling about treating self-confidence as a practical everyday skill you train like any muscle.',
    'Listen for encouraging everyday coaching phrases like "keep at it" and "talk yourself up."',
    [['self-talk', 'The quiet inner voice you use when encouraging yourself.', 'Kind, realistic self-talk steadies nerves before speaking English.'], ['repetition', 'Practicing a move or phrase steadily until it feels natural.', 'Confident pronunciation grows through calm daily repetition.'], ['believe in yourself', 'Trust your own ability to learn and improve.', 'Believing in your growth keeps you showing up each week.']],
    [
      ['How does Dr. Ivan Joseph define self-confidence?', ['A rare gift you are born with or without', 'A trainable skill built through steady repetition and positive self-talk', 'Talking louder than everyone else', 'Never making a mistake'], 1, 'He frames confidence as a learnable skill strengthened by practice.', 110],
      ['What practical daily tool does he say shapes confidence before big moments?', ['Negative self-criticism', 'Intentional, encouraging self-talk and affirmations', 'Avoiding every challenge', 'Comparing yourself to experts'], 1, 'Replacing harsh inner doubt with calm, encouraging self-talk changes performance.', 340],
      ['Why does he compare confidence to kicking a soccer ball ten thousand times?', ['Because steady repetition builds real reliability under pressure', 'Because soccer is required for jobs', 'Because only athletes feel nervous', 'Because practice never helps'], 0, 'Real confidence comes from earned familiarity through repetition.', 225],
      ['How should we respond when a friend or teammate feels nervous before speaking?', ['Point out every tiny flaw', 'Offer genuine encouragement and celebrate specific progress', 'Tell them to quit', 'Stay completely silent'], 1, 'Encouraging feedback builds lasting confidence in others too.', 620],
    ],
  ],
  [
    'vid-mr-b22', 'How Bilingual Brains Switch Gears Smoothly', 'TED-Ed · Mia Nacamulli', 'A2', 'Bilingualism', 'American (US)', '5:00', 'MMmOLN5zBLY',
    'Catch approachable vocabulary about language learning ("active," "passive," "workout," "switch") explaining why learning a second language as an adult still benefits your brain.',
    'Notice contrasting pairs like "reading and listening" vs. "speaking and writing" to follow the structure easily.',
    [['active skills', 'Speaking and writing—producing language yourself.', 'Short daily voice notes train your active speaking skills.'], ['passive skills', 'Reading and listening—understanding language you take in.', 'Podcasts and articles build strong passive comprehension.'], ['mental workout', 'Challenging brain activity that keeps thinking sharp.', 'Switching between two languages gives your mind a healthy workout.']],
    [
      ['What are the two "active" language skills mentioned in the video?', ['Listening and reading', 'Speaking and writing', 'Sleeping and walking', 'Memorizing and guessing'], 1, 'Speaking and writing require actively producing language.', 45],
      ['Does learning English as an adult still bring cognitive benefits?', ['No, only toddlers benefit', 'Yes—adults still gain stronger executive focus and flexible thinking', 'Only for musicians', 'Only if you know five languages'], 1, 'Adult language learning still builds mental flexibility and focus.', 175],
      ['What makes learning a second language like a "workout" for the brain?', ['Switching attention between two vocabulary and grammar systems strengthens focus', 'Carrying heavy textbooks', 'Talking nonstop for hours', 'Writing faster'], 0, 'Managing two linguistic systems exercises attention and problem-solving.', 230],
      ['Why is it normal for learners to understand more than they can speak at first?', ['Passive recognition develops slightly ahead of active production', 'Listening is useless', 'Speaking needs zero practice', 'Dictionaries hide spoken words'], 0, 'Understanding input naturally outpaces spontaneous speaking early on.', 110],
    ],
  ],
  [
    'vid-mr-b23', 'Simple Ways to Have Warmer Everyday Conversations', 'TED · Celeste Headlee', 'A2', 'Communication', 'American (US)', '11:40', 'R1vskiVDwl4',
    'Tune into radio host Celeste Headlee’s crystal-clear advice on asking open questions ("How did that feel?") and staying present when people talk.',
    'Watch for strong imperative verbs ("Be brief," "Stay out of the weeds," "Listen") that mark each of her ten tips.',
    [['open-ended question', 'A question starting with who, what, where, why, or how instead of yes/no.', 'Open-ended questions invite interesting stories instead of one-word replies.'], ['go with the flow', 'Let a conversation move naturally without clinging to an old thought.', 'Let stray thoughts pass and go with the flow of the chat.'], ['be brief', 'Share your point clearly without rambling on too long.', 'Keeping anecdotes brief leaves room for both voices.']],
    [
      ['What simple type of question invites much richer answers than "Were you happy?"', ['A yes-or-no quiz', 'An open-ended question like "What was that moment like?"', 'A silent stare', 'A rhetorical lecture'], 1, 'Questions starting with what/how let people share vivid details.', 215],
      ['Why does she advise against multitasking during a conversation?', ['Phones use too much data', 'Half-listening makes the other person feel ignored and breaks real connection', 'Talking burns calories', 'People speak too slowly'], 1, 'Being truly present shows respect and helps you catch real meaning.', 120],
      ['What does "stay out of the weeds" mean when telling a story?', ['Avoid walking in parks', 'Skip tiny unimportant details like exact dates or cousins’ names', 'Never tell stories', 'Speak softly'], 1, 'Skipping trivial background keeps listeners engaged in the main point.', 485],
      ['What is the honest, confident reply when you don’t know a fact during a chat?', ['Invent a guess quickly', 'Simply say "I’m not sure—tell me more!"', 'Change the subject angrily', 'Walk away'], 1, 'Honesty builds far more trust than pretending to know everything.', 380],
    ],
  ],
  [
    'vid-mr-b24', 'Why Small Steps Beat Huge New Year Resolutions', 'TEDx · Stephen Duneier', 'A2', 'Goal Setting', 'American (US)', '14:30', 'TQMbvJNRpLE',
    'Follow clear everyday examples of turning big dreams—like learning a language or reading fifty books—into tiny, painless ten-minute daily choices.',
    'Listen for everyday numbers ("five minutes," "one chapter," "ten words") showing how small actions add up.',
    [['marginal adjustment', 'A tiny, realistic tweak to an everyday routine.', 'Swapping ten minutes of scrolling for flashcards is a smart adjustment.'], ['add up', 'Accumulate into an impressive total over time.', 'Fifteen minutes a day adds up to over ninety hours a year!'], ['manageable', 'Small and easy enough to finish without stress.', 'Keep daily study targets manageable so you never skip days.']],
    [
      ['How did Stephen Duneier start reading dozens of books a year despite a busy job?', ['He quit his job immediately', 'He listened to audiobooks during everyday commutes and walks', 'He stopped sleeping', 'He read only two-page books'], 1, 'Turning ordinary commute minutes into listening time unlocked massive progress.', 190],
      ['Why do giant all-or-nothing goals frequently fail in week two?', ['Because they feel overwhelming and clash with busy schedules', 'Because notebooks run out', 'Because goals are bad', 'Because weekends are short'], 0, 'Huge leaps trigger procrastination, whereas tiny steps feel effortless to begin.', 350],
      ['What happens when you practice English for just 15 minutes every single day for a year?', ['Nothing noticeable', 'It adds up to more than 90 focused hours of real progress', 'You forget your native language', 'You finish in one week'], 1, 'Consistent daily micro-steps compound dramatically over 365 days.', 510],
      ['What is the key question when shrinking a scary big goal?', ['How can I do it all tonight?', 'What is the smallest simple step I can finish cleanly today?', 'Who can do it for me?', 'Should I wait until January?'], 1, 'Making the next step tiny removes hesitation immediately.', 640],
    ],
  ],
  [
    'vid-mr-b25', 'How Everyday Memories Form and Fade', 'TED-Ed · Catharine Young', 'A2', 'Memory & Study', 'American (US)', '4:40', 'yOgAbKJGrTA',
    'Practice catching clear study-relevant vocabulary ("repeat," "connect," "recall," "fade") explaining how spaced review keeps words alive.',
    'Pay attention to transition words like "however" and "over time" that introduce key turning points.',
    [['fade away', 'Disappear gradually if not revisited.', 'Unused words fade away unless you review them occasionally.'], ['active recall', 'Testing yourself gently instead of just re-reading notes.', 'Active recall strengthens memory pathways far faster than passive skimming.'], ['link to', 'Connect a new word to a personal image or story.', 'Link new English verbs to real moments from your week.']],
    [
      ['Why do newly learned words fade quickly if you only read them once?', ['Your brain trims unused connections unless you revisit them', 'Dictionaries change weekly', 'Ears stop working', 'Paper ink fades'], 0, 'Memory strengthens when pathways are reactivated over spaced intervals.', 75],
      ['Which review habit helps vocabulary stick much longer?', ['Re-reading a list ten times silently without looking away', 'Testing yourself actively across spaced days', 'Highlighting every line yellow', 'Studying once per year'], 1, 'Active recall over spaced intervals locks words into long-term storage.', 165],
      ['How do emotions and personal stories help memory?', ['They confuse your brain', 'Connecting new words to personal experiences creates stronger recall cues', 'They slow down reading', 'They replace sleep'], 1, 'Personal associations give the brain multiple paths back to a word.', 215],
      ['What lifestyle basics quietly protect everyday memory?', ['Skipping meals', 'Quality sleep, regular movement, and low chronic stress', 'Drinking five espressos at midnight', 'Multitasking constantly'], 1, 'Healthy sleep and movement keep memory formation crisp.', 255],
    ],
  ],
  [
    'vid-mr-b26', 'Learning a New Language in Six Months: Core Principles', 'TEDx · Chris Lonsdale', 'A2', 'Study Methods', 'International', '18:20', 'd0yGdNEWdn0',
    'Extract straightforward, beginner-friendly rules—focus on meaningful words first, listen lots even before you catch everything, and keep calm.',
    'Focus on Chris Lonsdale’s five clear numbered principles—each one is announced explicitly.',
    [['brain soaking', 'Listening to lots of natural English rhythm even before understanding every word.', 'Ten minutes of daily brain soaking trains your ear for natural melody.'], ['relevant', 'Directly useful for your own daily life and interests.', 'Learn relevant everyday phrases before rare textbook nouns.'], ['relaxed state', 'Calm, curious mood that helps new language sink in.', 'Learners absorb far more spoken English in a relaxed state.']],
    [
      ['What should beginners focus on learning first according to Chris Lonsdale?', ['Rare literary words', 'Words and phrases directly relevant to their own real daily life', 'Every irregular verb from 1600', 'Long legal essays'], 1, 'Relevant content engages attention and sticks much faster.', 220],
      ['Why is listening to natural English ("brain soaking") valuable even when you miss some words?', ['Your ear learns natural rhythm, stress patterns, and recurring chunks', 'It guarantees instant grammar', 'It replaces speaking forever', 'It wastes battery'], 0, 'Exposure builds subconscious familiarity with English cadence and sounds.', 540],
      ['How does feeling calm and curious affect listening comprehension compared to panic?', ['Panic improves speed', 'A relaxed, curious mood lets your brain tolerate ambiguity and catch meaning', 'Mood has zero effect', 'Anger boosts vocabulary'], 1, 'Anxiety blocks working memory, whereas calm tolerance unlocks comprehension.', 780],
      ['What does using language as a tool from day one mean?', ['Waiting three years before speaking', 'Using even simple words immediately to communicate real messages', 'Never making mistakes', 'Translating silently only'], 1, 'Communicating real ideas early builds genuine fluency momentum.', 380],
    ],
  ],
  [
    'vid-mr-b27', 'Warm Hospitality & Everyday Café Requests (Review Lab)', 'Easy English', 'A1', 'Food & Drink', 'American (US)', '6:15', 'bgfdqVmVjfk',
    'Revisit everyday restaurant dialogue with a pronunciation lens: notice friendly rising pitch on polite questions and soft reductions like "wanna" and "couldja."',
    'Rising intonation at the end of yes/no questions ("Ready to order?") makes your English sound immediately warmer.',
    [['ready to order', 'Prepared to tell the server what you want to eat.', 'Are you ready to order, or do you need another minute?'], ['another minute', 'A brief extra moment to look over the menu.', 'Could we have just another minute with the menu, please?'], ['all set', 'Finished and needing nothing else.', 'We’re all set for now, thank you!']],
    [
      ['What is a polite way to tell a server you haven’t decided yet?', ['Go away now!', 'Could we have just another minute, please?', 'No food yet.', 'Wait outside.'], 1, '"Could we have just another minute, please?" is warm and natural.', 55],
      ['How does your voice pitch usually move at the end of a polite yes/no question?', ['Drops sharply like a command', 'Rises gently upward', 'Stays whispered', 'Stops halfway'], 1, 'Gentle rising intonation signals openness and courtesy.', 140],
      ['When a server asks "Need anything else?" and you are happy, what sounds most natural?', ['No, stop asking.', 'We’re all set, thank you!', 'Nothing exists.', 'I am complete.'], 1, '"We’re all set, thanks!" is everyday idiomatic US English.', 230],
      ['Why does adding "please" and "thank you" matter so much in English service interactions?', ['Service English relies heavily on polite softeners to sound friendly rather than bossy', 'It lowers the bill', 'It speeds up cooking', 'Waiters require formal titles'], 0, 'Direct imperatives without softeners often sound abrupt in English.', 315],
    ],
  ],
  [
    'vid-mr-b28', 'Weekday Scheduling & Time Expressions Drill', 'BBC Learning English', 'A1', 'Time & Schedules', 'British (UK)', '5:40', 'bq6GBbh3uhU',
    'Sharpen listening accuracy for telling time—"quarter past," "half past," "around eight"—and distinguishing morning vs. evening routines.',
    'In British English, "half seven" casually means 7:30—listen carefully for surrounding context!',
    [['quarter past', 'Fifteen minutes after the hour (e.g. 8:15).', 'My commuter train leaves at quarter past eight.'], ['half past', 'Thirty minutes after the hour (e.g. 6:30).', 'We usually sit down for dinner around half past six.'], ['run late', 'Be behind your planned schedule.', 'Text me if your bus is running late!']],
    [
      ['What digital clock time matches "quarter past nine"?', ['9:45', '9:15', '9:30', '8:45'], 1, '"Quarter past" is always :15 after the stated hour.', 40],
      ['What clock time does "quarter to ten" represent?', ['10:15', '9:45', '10:45', '9:15'], 1, '"Quarter to" means 15 minutes BEFORE the next hour (9:45).', 110],
      ['What does "I’m running five minutes late" mean?', ['Jogging for exercise', 'Arriving about five minutes behind schedule', 'Leaving early', 'Skipping the meeting'], 1, '"Running late" is the everyday phrase for being slightly delayed.', 195],
      ['Which phrase naturally gives an approximate rather than exact time?', ['sharp at 8:00', 'around eight o’clock', 'strictly 8:00', 'zero past eight'], 1, '"Around" (or "about") softens an exact time politely.', 265],
    ],
  ],
  [
    'vid-mr-b29', 'Finding Your Way Around Town: Prepositions of Place', 'Easy English', 'A1', 'Directions', 'American (US)', '5:50', 'DPYJQSA-x50',
    'Focus exclusively on location prepositions—"next to," "between," "on the left," "past the park"—so street instructions click effortlessly.',
    'Picture a quick mental map as you listen instead of translating word by word.',
    [['next to', 'Immediately beside something.', 'The bakery is right next to the green bookstore.'], ['between', 'In the middle space separating two landmarks.', 'The café sits right between the bank and the florist.'], ['go past', 'Walk beyond a landmark without turning there.', 'Go past the library and take the next right.']],
    [
      ['If the post office is "between the bank and the pharmacy," where is it?', ['Across the river', 'Right in the middle of those two buildings', 'Behind the station', 'Two miles north'], 1, '"Between A and B" places an object in the middle of two landmarks.', 50],
      ['What should you do when someone says "Go straight past the fountain"?', ['Stop at the fountain', 'Keep walking straight beyond the fountain', 'Turn back immediately', 'Sit by the fountain'], 1, '"Go past" means continue beyond that landmark.', 140],
      ['Which phrase correctly specifies the side of the street?', ['at the right hand', 'on your left', 'in left side', 'to left of'], 1, 'Use "on your left / on your right" for street sides.', 225],
      ['What polite check confirms you understood directions accurately?', ['Repeat louder!', 'So straight two blocks, then left at the pharmacy—got it, thanks!', 'I forgot already.', 'Draw me a book.'], 1, 'Briefly echoing the two steps locks the route into memory.', 305],
    ],
  ],
  [
    'vid-mr-b30', 'Shopping for Everyday Clothes: Asking About Colors & Prices', 'BBC Learning English', 'A2', 'Retail English', 'British (UK)', '6:05', '2mnL9jPVzsk',
    'Focus on polite retail questions—"Do you have this in navy?", "Is this on sale?", and "Can I pay contactless?"—for stress-free shopping.',
    'Notice how British speakers pronounce "t" clearly in "fit" and "coat" compared with American flapped "t."',
    [['on sale', 'Offered at a reduced discount price.', 'Winter coats are on sale for thirty percent off this week.'], ['in stock', 'Currently available in the store to buy.', 'Let me check if we have a medium in stock.'], ['contactless', 'Paying by tapping a card or phone without inserting it.', 'Do you take contactless card payments here?']],
    [
      ['How do you politely ask whether a shirt comes in another color?', ['Give blue one.', 'Do you happen to have this in navy blue?', 'Color is wrong.', 'Blue shirt where?'], 1, '"Do you happen to have this in [color]?" is warm and natural.', 45],
      ['What does "out of stock" mean?', ['Sold out temporarily with none left on shelves', 'Half price today', 'New arrival', 'Available in the window'], 0, '"Out of stock" means currently sold out.', 135],
      ['If an item is "on sale," what is good news for the shopper?', ['It cannot be returned', 'It is discounted below its regular price', 'It is damaged', 'It costs extra tax'], 1, '"On sale" means marked down at a lower price.', 215],
      ['What is a polite question to ask before buying a gift?', ['Can they throw it away?', 'Could I get a gift receipt just in case they need another size?', 'Hide the bag.', 'Never charge me.'], 1, 'Gift receipts let the recipient exchange sizes without seeing the price.', 295],
    ],
  ],
  [
    'vid-mr-b31', 'Weekend Stories: Regular vs. Irregular Past Verbs in Speech', 'BBC Learning English', 'A2', 'Grammar in Context', 'British (UK)', '5:30', 'kTf0V4HyFtM',
    'Catch fast-spoken irregular past verbs ("bought," "saw," "took," "spent") inside relaxed British weekend stories.',
    'Listen for unstressed "did you" blending into /dɪdʒu/ in casual questions like "Did you go out?"',
    [['spend time', 'Pass hours doing something enjoyable with people.', 'We spent Sunday afternoon walking along the canal.'], ['stay in', 'Remain comfortably at home instead of going out.', 'It rained all Saturday, so we stayed in and watched a film.'], ['bump into', 'Meet someone unexpectedly by chance.', 'I bumped into my old neighbor at the farmers market!']],
    [
      ['What is the irregular past form of "spend"?', ['spended', 'spent', 'spend', 'spont'], 1, '"Spend" changes to "spent" in both past simple and participle.', 45],
      ['What does "stay in" mean on a rainy Friday night?', ['Sleep at a hotel', 'Remain relaxed at home instead of going out', 'Stand in line', 'Work overtime'], 1, '"Stay in" is the direct opposite of "go out."', 130],
      ['If you "bumped into" a former classmate downtown, what happened?', ['You had a car crash', 'You ran into them unexpectedly by pleasant chance', 'You planned dinner weeks ago', 'You ignored them'], 1, '"Bump into" means meeting someone unexpectedly.', 210],
      ['In casual speech, how does "Did you have fun?" often sound?', ['Didge-you have fun? (/dɪdʒu/)', 'Deed-you-have-fun slowly', 'Do you had fun?', 'Had you fun?'], 0, 'Connected speech smoothly merges "did + you" into /dɪdʒu/.', 270],
    ],
  ],
  [
    'vid-mr-b32', 'Connecting the Dots: Clear Narrative Storytelling (A2 Focus)', 'Stanford · Steve Jobs', 'A2', 'Life Stories', 'American (US)', '14:30', 'UF8uR6Z6KLc',
    'Follow the famous opening calligraphy story to practice understanding Past Simple narratives and clear turning points ("looking back," "ten years later").',
    'Listen for Steve Jobs’s deliberate pauses after key sentences—they make every story point crystal clear.',
    [['drop in on', 'Attend a class casually out of pure curiosity.', 'He dropped in on a calligraphy class simply because it looked fascinating.'], ['looking back', 'Thinking about past events with today’s perspective.', 'Looking back, that small class shaped modern computer fonts.'], ['connect the dots', 'See how separate past experiences link meaningfully later.', 'You can only connect the dots looking backward.']],
    [
      ['Why did Steve Jobs decide to sit in on a calligraphy class in college?', ['It was required for graduation', 'Pure curiosity after seeing beautiful hand-lettered campus posters', 'His parents insisted', 'It paid a stipend'], 1, 'He followed simple curiosity after admiring campus posters.', 195],
      ['How did that seemingly impractical calligraphy class matter ten years later?', ['He opened a poster shop', 'It inspired multiple proportional typefaces on the first Macintosh', 'He became a printer', 'It never mattered'], 1, 'Those typography details became foundational to modern personal computers.', 285],
      ['What does his famous phrase "connecting the dots" mean?', ['Drawing children’s puzzles', 'Recognizing later how unplanned experiences prepared you for today', 'Memorizing maps', 'Linking office cables'], 1, 'Curiosity-driven skills often combine unexpectedly years later.', 360],
      ['What speaking habit makes this commencement speech unusually clear for learners?', ['Speaking at lightning speed', 'Calm pacing, concrete everyday stories, and crisp pauses', 'Heavy technical jargon', 'Whispering'], 1, 'Clear storytelling rhythm gives listeners generous processing space.', 450],
    ],
  ],
  [
    'vid-mr-b33', 'How Simple Positivity Lifts Everyday Work & Study', 'TED · Shawn Achor', 'A2', 'Positive Habits', 'American (US)', '12:20', 'fLJsdqxnZb0',
    'Enjoy Shawn Achor’s lively humor while catching simple daily brain-training habits: three gratitudes, journaling one good experience, and one kind message.',
    'He speaks quickly with comic timing—focus on his five short bullet habits near the end!',
    [['rewire', 'Gradually train your brain into healthier default habits.', 'Two minutes of daily gratitude helps rewire your focus.'], ['reach out', 'Send a brief, warm message to appreciate someone.', 'Reach out to one friend today with a quick thank-you note.'], ['ripple effect', 'Small positive action spreading encouragement to others.', 'One sincere compliment creates a ripple effect across a team.']],
    [
      ['What common belief about success and happiness does Shawn Achor flip upside down?', ['That success automatically creates happiness—actually a calmer, happier brain performs better first', 'That sleep is unimportant', 'That work should stop', 'That humor ruins focus'], 0, 'Positive mood boosts energy, creativity, and problem-solving right now.', 210],
      ['How long does his daily "three new gratitudes" exercise take?', ['Two hours', 'Just two minutes a day for 21 days', 'All weekend', 'Forty minutes'], 1, 'Two minutes daily is tiny enough to sustain effortlessly.', 540],
      ['What simple kindness habit does he include in his five daily practices?', ['Buying expensive gifts', 'Writing one quick positive email or text praising someone you know', 'Calling strangers', 'Skipping lunch'], 1, 'Sending one genuine thank-you message boosts social connection instantly.', 630],
      ['Why does writing down one positive experience each day help your mood?', ['Your brain relives the pleasant moment and notices more good moments tomorrow', 'It replaces calendars', 'It improves handwriting only', 'It makes days shorter'], 0, 'Journaling trains attention to scan for positive progress.', 585],
    ],
  ],
  [
    'vid-mr-b34', 'Everyday Focus Habits: Protecting Quiet Attention', 'TEDx · Chris Bailey', 'A2', 'Productivity', 'American (US)', '16:15', 'Hu4Yvq-g7_Y',
    'Catch practical productivity English ("distraction," "boredom," "single-task," "phone away") explaining why calm focus beats constant screen checking.',
    'Notice clear everyday contrast phrases like "on the one hand" and "instead of."',
    [['scatterfocus', 'Letting your mind wander calmly on a walk to spark fresh ideas.', 'A phone-free walk gives your mind healthy scatterfocus.'], ['check reflexively', 'Grab your phone automatically without even thinking.', 'Putting your phone in another room breaks reflexive checking.'], ['one thing at a time', 'Focusing calmly on a single task without switching tabs.', 'Doing one thing at a time finishes work faster with fewer errors.']],
    [
      ['What simple change immediately reduces phone distractions while studying?', ['Turning volume up', 'Placing your phone out of sight in another room or drawer', 'Opening more tabs', 'Checking every two minutes'], 1, 'Out of sight breaks the automatic habit loop effortlessly.', 240],
      ['Why does Chris Bailey say brief moments of boredom (like waiting in line without a phone) are actually healthy?', ['They give a tired brain space to rest and connect fresh ideas', 'They waste time completely', 'They make you sleepy', 'They slow down reading'], 0, 'Unstimulated moments let your brain recharge and plan creatively.', 490],
      ['What happens to work quality when you switch between tasks every few minutes?', ['Accuracy improves', 'Focus fractures and every task takes noticeably longer', 'Stress disappears', 'Memory doubles'], 1, 'Constant task-switching wastes mental energy rebuilding focus.', 340],
      ['How can learners apply his focus advice to English practice?', ['Keep ten social-media tabs open', 'Do one calm, phone-free 20-minute reading or listening session', 'Study only while texting', 'Skip breaks'], 1, 'Twenty uninterrupted minutes beats an hour of distracted glancing.', 720],
    ],
  ],
  [
    'vid-mr-b35', 'Everyday Body Language & Calm First Impressions', 'TED · Amy Cuddy', 'A2', 'Confidence & Posture', 'American (US)', '20:40', 'Ks-_Mh1QhMc',
    'Listen for clear everyday posture and nonverbal vocabulary ("posture," "eye contact," "nervous," "open up") useful before job interviews or meetings.',
    'Focus on the accessible opening stories and closing interview tips—great practice for everyday American cadence.',
    [['make yourself small', 'Hunch shoulders and cross arms tightly when feeling shy.', 'Checking your phone in waiting rooms makes you hunch and feel smaller.'], ['stand tall', 'Keep shoulders relaxed and back upright with calm energy.', 'Standing tall and breathing slowly steadies pre-interview nerves.'], ['first impression', 'The initial feeling someone forms within moments of meeting you.', 'A warm smile and steady handshake create a confident first impression.']],
    [
      ['What does hunching over a phone right before an interview tend to do?', ['Boosts confidence', 'Reinforces closed, tense posture and nervous energy', 'Improves voice volume', 'Sharpens memory'], 1, 'Curled, closed posture mirrors stress rather than calm openness.', 320],
      ['What simple two-minute habit does Amy Cuddy suggest before a high-stakes meeting?', ['Scrolling frantic emails', 'Taking two quiet minutes upright with relaxed, open posture and deep breaths', 'Drinking three coffees', 'Memorizing jokes'], 1, 'Calm, open posture and steady breathing settle nerves before walking in.', 690],
      ['What everyday phrase describes crossing your arms tightly and shrinking your shoulders?', ['opening up', 'making yourself small', 'leaning forward', 'standing tall'], 1, 'Closed, protective posture makes you physically occupy less space.', 240],
      ['How does relaxed, open posture help English learners speaking in groups?', ['It signals calm presence and helps your voice project clearly', 'It fixes spelling automatically', 'It replaces vocabulary', 'It makes meetings shorter'], 0, 'Open chest and relaxed shoulders naturally support steady breathing and clear speech.', 920],
    ],
  ],
  [
    'vid-mr-b36', 'Everyday Tea & Café Politeness: Softening Requests', 'BBC Learning English', 'A2', 'Polite English', 'British (UK)', '6:20', 'KLf25wR7bNQ',
    'Zoom in on subtle British politeness markers ("would you mind," "just," "please," "cheers") that turn blunt sentences into warm everyday speech.',
    'Notice how British speakers frequently use "cheers!" casually to mean "thanks!" as well as when toasting.',
    [['cheers', 'Warm, casual British word for "thanks" or "goodbye."', 'Cheers for bringing the tea over!'], ['would you mind', 'Polite way to ask someone for a small favor.', 'Would you mind passing the sugar bowl?'], ['lovely', 'Warm British adjective meaning very pleasant or nice.', 'A cup of hot tea sounds lovely right now, thanks!']],
    [
      ['In everyday British English, what does "Cheers!" often mean when someone hands you your coffee?', ['Let’s start a party', 'Thanks a lot!', 'Watch out!', 'See you next year'], 1, 'In the UK, "cheers" is one of the commonest casual ways to say "thanks."', 65],
      ['Which reply correctly answers "Would you mind opening the window?" if you ARE happy to do it?', ['Yes, I mind!', 'Not at all—happy to!', 'No, never.', 'I mind very much.'], 1, 'Saying "Not at all" means "No, I do not mind"—you are happy to help!', 150],
      ['Why do British speakers insert small words like "just" ("Just a splash of milk")?', ['To make requests sound light, gentle, and low-pressure', 'To sound angry', 'To save ink', 'To speak faster'], 0, 'Minimizers like "just" or "a quick" soften requests gracefully.', 235],
      ['What does "That would be lovely!" express?', ['Mild disappointment', 'Warm, appreciative acceptance of an offer', 'Confusion', 'A polite refusal'], 1, '"Lovely" conveys warm British enthusiasm for a kind offer.', 310],
    ],
  ],
  [
    'vid-mr-b37', 'Daily Conversation Practice: Asking Warm Follow-Ups', 'English Easy Practice', 'A1', 'Conversation Flow', 'American (US)', '7:20', 'henIVlCPVIY',
    'Practice turning short A1 answers into genuine two-way chats using easy echoes ("Really?", "No way!", "How nice!") and simple wh-questions.',
    'Listen closely to the cheerful rise-fall melody of reaction words like "Really?" and "That’s awesome!"',
    [['sounds great', 'Friendly way to agree with a plan or suggestion.', 'Coffee at three? Sounds great—see you there!'], ['how come', 'Casual everyday phrase meaning "why."', 'You moved to Lisbon? How come—new job or adventure?'], ['lucky you', 'Playful, warm reaction when someone shares good news.', 'Two weeks by the sea? Lucky you!']],
    [
      ['What does the casual phrase "How come?" mean in everyday conversation?', ['How did you arrive?', 'Why?', 'What time?', 'Where from?'], 1, '"How come?" is a super common friendly alternative to "Why?"', 90],
      ['If a friend tells you they got a free concert ticket, what warm reaction fits best?', ['That is bad.', 'Oh, lucky you—who’s playing?', 'I don’t care.', 'Okay then.'], 1, 'Reacting warmly and asking one curious question keeps chats lively.', 195],
      ['Which phrase naturally accepts an invitation to grab lunch together?', ['Lunch is acceptable.', 'Sounds great—what time works for you?', 'Yes I eat.', 'Food is fine.'], 1, '"Sounds great!" is the effortless everyday acceptance phrase.', 290],
      ['Why are tiny reaction cues ("Nice!", "Really?", "Oh wow!") useful even at A1?', ['They show active listening without requiring complex grammar', 'They replace all nouns', 'They end talks early', 'They are only for exams'], 0, 'Short authentic reactions make even simple English sound natural and warm.', 370],
    ],
  ],
  [
    'vid-mr-b38', 'Using "Get" in Everyday Travel & Commute Situations', 'BBC Learning English', 'A2', 'Travel English', 'British (UK)', '5:55', 'qF47EKWgspk',
    'Focus on travel-specific "get" phrases—"get on the bus," "get off at Central," "get lost," and "get back"—for smooth city trips.',
    'Notice the clear opposite pairs: "get on / get off" (bus, train, plane) vs. "get in / get out of" (car, taxi).',
    [['get on / off', 'Board or exit a bus, train, tram, or airplane.', 'Get off at the third stop right by the museum.'], ['get in / out of', 'Enter or leave a car or taxi.', 'Let’s get in the cab before the rain starts.'], ['get lost', 'Lose your way while walking or driving.', 'It’s easy to get lost in those tiny old-town alleys without a map.']],
    [
      ['Which phrasal verb correctly describes exiting a subway train?', ['get out from', 'get off', 'get down', 'get away'], 1, 'Use "get on / get off" for public transport you can stand/walk inside (train, bus, plane).', 60],
      ['Which pair fits a regular taxi or small car?', ['get on / get off', 'get in / get out of', 'get up / get down', 'get over / get under'], 1, 'Cars and taxis take "get in" and "get out of."', 145],
      ['What does "We got back around midnight" mean?', ['We bought a ticket', 'We returned home around midnight', 'We lost our bag', 'We woke up early'], 1, '"Get back" means returning to your home or starting point.', 230],
      ['In "Don’t worry if you get lost—just ask a local," what does "get lost" mean?', ['Drop your suitcase', 'Become unsure of your route or location', 'Miss your flight', 'Forget your name'], 1, '"Get lost" means losing your bearings while navigating.', 305],
    ],
  ],
];

export const MERIDIAN_BEGINNER_LISTENING_B: ListeningVideoLesson[] = buildListening(RAW);
