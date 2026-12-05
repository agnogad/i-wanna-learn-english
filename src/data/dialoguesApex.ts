import type { DialogueScenario } from '../types';

export const APEX_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ===================== BEGINNER (A1–A2) — 3 SCENARIOS =====================
  {
    id: 'dlg-apx-b1',
    title: 'Borrowing Gear at a Community Tool Library',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Neighborhood Tool Workshop',
    partnerRole: 'Volunteer',
    goal: 'Ask politely to borrow a cordless drill, confirm the return date, and ask for a quick tip on drill bits.',
    keyExpressions: [
      { expression: 'Could I borrow...', meaning: 'Polite everyday way to ask to use something temporarily.' },
      { expression: 'When is it due back?', meaning: 'Natural way to ask for the return deadline at a library.' },
      { expression: 'just in case', meaning: 'As a careful precaution if something is needed.' },
    ],
    turns: [
      {
        id: 'dlg-apx-b1-t1',
        partnerLine: 'Welcome to Cedar Tool Library! Are you returning something or looking to borrow a tool today?',
        contextCue: 'Greet warmly and ask to borrow a cordless drill to hang a wooden shelf.',
        options: [
          {
            text: 'Hi! Could I borrow a cordless drill, please? I’m hanging a small wooden shelf at home.',
            quality: 'optimal',
            feedback: 'Warm, clear, and naturally pairs a polite modal request with helpful context.',
            partnerReply: 'Of course! We have two charged drills ready on shelf B. Do you have your member card handy?',
          },
          {
            text: 'Hello, I want to borrow one drill for my shelf.',
            quality: 'acceptable',
            feedback: 'Clear and polite enough, though “Could I borrow…” sounds softer than “I want”.',
            partnerReply: 'Sure thing! Let me grab a charged drill for you. Can I see your member card?',
          },
          {
            text: 'Give me electric drill today, shelf.',
            quality: 'awkward',
            feedback: 'Direct imperatives sound abrupt in community spaces; always frame requests with “Could I…”.',
            partnerReply: 'Alright, let me check our drills. Do you have your library card with you?',
          },
        ],
      },
      {
        id: 'dlg-apx-b1-t2',
        partnerLine: 'Here is the drill case with a fresh battery. Would you like a set of masonry bits as well?',
        contextCue: 'Explain your wall is wood, not brick, and ask for standard wood bits.',
        options: [
          {
            text: 'My wall is wood, so standard wood bits would be perfect, thank you.',
            quality: 'optimal',
            feedback: 'Concise, polite, and uses “would be perfect” like a native speaker.',
            partnerReply: 'Got it—I’ll tuck our wood-bit set right inside the case for you.',
          },
          {
            text: 'No brick, only wood wall, so wood bits please.',
            quality: 'acceptable',
            feedback: 'Understood, though forming a full clause (“My wall is wood, so…”) flows much more smoothly.',
            partnerReply: 'No problem, I’ll include the standard wood bits.',
          },
          {
            text: 'No, I hate masonry bits.',
            quality: 'awkward',
            feedback: 'Too strong for a simple polite decline—explain what you need instead.',
            partnerReply: 'Okay, I’ll just give you the regular wood bits then.',
          },
        ],
      },
      {
        id: 'dlg-apx-b1-t3',
        partnerLine: 'You’re all checked out! Do you have any questions about the return policy?',
        contextCue: 'Ask when the drill is due back and whether you can return it on Sunday.',
        options: [
          {
            text: 'Yes—when is it due back, and are you open for returns on Sunday afternoon?',
            quality: 'optimal',
            feedback: 'Natural library phrasing (“due back”) and politely combines two practical questions.',
            partnerReply: 'It’s due back next Thursday, and yes, we’re open Sundays from noon until five!',
          },
          {
            text: 'Which day must I bring back? Sunday open?',
            quality: 'acceptable',
            feedback: 'Gets the meaning across, though “when is it due back?” is far more idiomatic.',
            partnerReply: 'Next Thursday is the due date, and we are open on Sunday afternoons too.',
          },
          {
            text: 'I bring back maybe next month.',
            quality: 'awkward',
            feedback: 'Always ask about the library’s rules rather than declaring your own deadline.',
            partnerReply: 'Actually, standard loans are for seven days—so it’s due back next Thursday.',
          },
        ],
      },
      {
        id: 'dlg-apx-b1-t4',
        partnerLine: 'Here is a small safety checklist just in case you need a reminder on screw sizes. Have fun with your project!',
        contextCue: 'Thank the volunteer warmly and say you’ll bring it back clean.',
        options: [
          {
            text: 'Thanks so much for your help! I’ll make sure to wipe it down and bring it back clean.',
            quality: 'optimal',
            feedback: 'Thoughtful, friendly closing that shows appreciation for a volunteer-run space.',
            partnerReply: 'We really appreciate that—see you next week!',
          },
          {
            text: 'Thank you, I will return it soon.',
            quality: 'acceptable',
            feedback: 'Polite and clear, though adding a warm detail makes the goodbye feel more natural.',
            partnerReply: 'You’re welcome! Good luck with the shelf.',
          },
          {
            text: 'Okay, bye.',
            quality: 'awkward',
            feedback: 'A little too abrupt after someone took time to pack your case and give helpful tips.',
            partnerReply: 'Take care—see you next week.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-apx-b2',
    title: 'Booking a Sleeper Cabin on a Night Train',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Central Railway Ticket Desk',
    partnerRole: 'Ticket Agent',
    goal: 'Reserve a quiet sleeper berth, confirm the departure timetable, and ask whether breakfast is included.',
    keyExpressions: [
      { expression: 'What time does ... depart?', meaning: 'Standard Present Simple question for official timetables.' },
      { expression: 'lower bunk', meaning: 'The bottom bed in a two-level train sleeping cabin.' },
      { expression: 'Is breakfast included?', meaning: 'Polite way to check whether a meal comes with the ticket price.' },
    ],
    turns: [
      {
        id: 'dlg-apx-b2-t1',
        partnerLine: 'Good afternoon! Where are you traveling to?',
        contextCue: 'Ask for a night train ticket to Vienna on Friday evening.',
        options: [
          {
            text: 'Good afternoon! I’d like to book a sleeper cabin on Friday night’s train to Vienna, please.',
            quality: 'optimal',
            feedback: 'Polite, complete, and uses “I’d like to book…” smoothly.',
            partnerReply: 'Certainly! We still have space in both two-bed cabins and solo compartments.',
          },
          {
            text: 'Hello, I need one night train Vienna Friday.',
            quality: 'acceptable',
            feedback: 'Understood, though adding verbs and prepositions (“to Vienna on Friday”) sounds much clearer.',
            partnerReply: 'No problem—let me check Friday evening’s sleeper options to Vienna.',
          },
          {
            text: 'Sell me Vienna bed train Friday.',
            quality: 'awkward',
            feedback: '“Sell me” sounds overly blunt in English; use “I’d like to book…” or “Could I reserve…”.',
            partnerReply: 'Sure, let’s check available sleeper berths for Friday night.',
          },
        ],
      },
      {
        id: 'dlg-apx-b2-t2',
        partnerLine: 'Would you prefer an upper or lower bunk in a quiet two-bed cabin?',
        contextCue: 'Politely choose the lower bunk and ask if it is near the dining car.',
        options: [
          {
            text: 'A lower bunk, please. Is that carriage close to the dining car?',
            quality: 'optimal',
            feedback: 'Natural preference + smooth follow-up question.',
            partnerReply: 'Yes, carriage six is right next to the dining car, so dinner is just a short walk away.',
          },
          {
            text: 'Lower bed please. Where is food car?',
            quality: 'acceptable',
            feedback: 'Clear enough, though “bunk” and “dining car” are the exact travel terms.',
            partnerReply: 'You’ll be right next to the dining car in carriage six.',
          },
          {
            text: 'Down bed. I must eat.',
            quality: 'awkward',
            feedback: 'Too clipped and informal for a ticket counter; use “A lower bunk, please.”',
            partnerReply: 'Alright, I’ll put you in a lower bunk near the dining car.',
          },
        ],
      },
      {
        id: 'dlg-apx-b2-t3',
        partnerLine: 'Your reservation is confirmed for Friday! Would you like to check the departure and arrival times?',
        contextCue: 'Ask what time the train departs and whether breakfast is included in the fare.',
        options: [
          {
            text: 'Yes, please! What time does it depart, and is morning breakfast included in the ticket?',
            quality: 'optimal',
            feedback: 'Uses Present Simple (“does it depart”) accurately for a timetable and checks amenities politely.',
            partnerReply: 'It departs at 21:15 from Platform 4, arrives at 07:30, and yes—coffee and warm rolls are included.',
          },
          {
            text: 'When is it departing? Do I get free food morning?',
            quality: 'acceptable',
            feedback: 'Understood, though “What time does it depart?” and “Is breakfast included?” sound much more polished.',
            partnerReply: 'Departure is 21:15 from Platform 4, and light breakfast is included.',
          },
          {
            text: 'Tell me clock and breakfast.',
            quality: 'awkward',
            feedback: 'Avoid direct imperatives like “Tell me” when asking staff for schedule details.',
            partnerReply: 'The train leaves at 21:15 from Platform 4, with light breakfast included.',
          },
        ],
      },
      {
        id: 'dlg-apx-b2-t4',
        partnerLine: 'Here is your printed boarding pass. We recommend arriving about fifteen minutes before departure.',
        contextCue: 'Thank the agent warmly and confirm Platform 4.',
        options: [
          {
            text: 'Wonderful, thank you so much! Platform 4 by nine o’clock—I’ll be there early.',
            quality: 'optimal',
            feedback: 'Friendly confirmation that double-checks the key detail.',
            partnerReply: 'Have a smooth, restful trip to Vienna!',
          },
          {
            text: 'Thanks, Platform 4, goodbye.',
            quality: 'acceptable',
            feedback: 'Clear and polite, just slightly brief.',
            partnerReply: 'Safe travels!',
          },
          {
            text: 'I know how trains work.',
            quality: 'awkward',
            feedback: 'Sounds defensive in response to a routine helpful reminder.',
            partnerReply: 'Alright, enjoy your journey.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-apx-b3',
    title: 'Renting a Kayak at a Coastal Boathouse',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Harbor Boathouse Pier',
    partnerRole: 'Instructor',
    goal: 'Rent a single kayak for two hours, check wind conditions, and ask about the safest route along the cove.',
    keyExpressions: [
      { expression: 'How is the water today?', meaning: 'Natural way to ask whether waves and wind are calm.' },
      { expression: 'stay close to the shoreline', meaning: 'Remain safely near the edge of land while paddling.' },
      { expression: 'Are life vests included?', meaning: 'Checking whether safety gear comes with the rental.' },
    ],
    turns: [
      {
        id: 'dlg-apx-b3-t1',
        partnerLine: 'Morning! Beautiful day by the water. Are you looking to rent a kayak or a canoe?',
        contextCue: 'Ask to rent a single kayak for two hours and check if life vests are included.',
        options: [
          {
            text: 'Good morning! Could I rent a single kayak for two hours, please? Are life vests included?',
            quality: 'optimal',
            feedback: 'Friendly, concise, and asks about safety equipment naturally.',
            partnerReply: 'Yes, life vests, paddles, and a dry bag for your phone are all included!',
          },
          {
            text: 'Hi, one single kayak two hours. Do you give life vest?',
            quality: 'acceptable',
            feedback: 'Understood, though “Could I rent…” and “Are life vests included?” flow much better.',
            partnerReply: 'Sure! Every rental includes a vest, paddle, and small dry bag.',
          },
          {
            text: 'I take kayak now, two hours.',
            quality: 'awkward',
            feedback: 'Use “Could I rent…” or “I’d like to rent…” rather than “I take”.',
            partnerReply: 'Alright, let’s get you fitted with a life vest first.',
          },
        ],
      },
      {
        id: 'dlg-apx-b3-t2',
        partnerLine: 'Have you kayaked before, or would you like a two-minute paddling refresher on the dock?',
        contextCue: 'Say you have kayaked once before, so a quick refresher would be helpful.',
        options: [
          {
            text: 'I’ve only tried it once before, so a quick refresher would be really helpful!',
            quality: 'optimal',
            feedback: 'Honest, warm, and uses Present Perfect (“I’ve only tried it once”) accurately.',
            partnerReply: 'Smart choice! It takes just two minutes and makes steering effortless.',
          },
          {
            text: 'I did one time, yes please show me quickly.',
            quality: 'acceptable',
            feedback: 'Clear meaning; “I’ve tried it once before” sounds more natural.',
            partnerReply: 'Great, let’s run through two quick strokes right here.',
          },
          {
            text: 'No need, I am expert already.',
            quality: 'awkward',
            feedback: 'Dismissing a quick local safety briefing can come across as overconfident.',
            partnerReply: 'Okay, just be sure to keep an eye on the channel markers.',
          },
        ],
      },
      {
        id: 'dlg-apx-b3-t3',
        partnerLine: 'You’re all set! The wind is light right now, though a slight breeze usually picks up around noon.',
        contextCue: 'Ask which route is calmest and whether you can paddle toward the lighthouse.',
        options: [
          {
            text: 'Which route stays calmest? Is it safe to paddle over toward the lighthouse?',
            quality: 'optimal',
            feedback: 'Asks clearly for local judgment without assuming conditions.',
            partnerReply: 'Stay close to the eastern shoreline—the cove near the lighthouse is super sheltered and peaceful.',
          },
          {
            text: 'Where is calm water? Can I go lighthouse?',
            quality: 'acceptable',
            feedback: 'Clear enough, though adding “toward the lighthouse” completes the prepositional phrase.',
            partnerReply: 'Hugging the eastern shoreline toward the lighthouse is the calmest route today.',
          },
          {
            text: 'I will go far out into the open sea.',
            quality: 'awkward',
            feedback: 'Always check local wind and route advice before heading out.',
            partnerReply: 'Actually, rental kayaks must stay inside the sheltered bay for safety.',
          },
        ],
      },
      {
        id: 'dlg-apx-b3-t4',
        partnerLine: 'Just aim to be back at the wooden dock by twelve-thirty. Enjoy the bay!',
        contextCue: 'Confirm the return time and thank the instructor warmly.',
        options: [
          {
            text: 'Got it—back by twelve-thirty sharp. Thanks for the tips!',
            quality: 'optimal',
            feedback: 'Crisp, upbeat, and uses “twelve-thirty sharp” idiomatically.',
            partnerReply: 'Have an amazing paddle—watch out for playful seals near the rocks!',
          },
          {
            text: 'Okay, twelve-thirty, thank you.',
            quality: 'acceptable',
            feedback: 'Polite and accurate, just a touch concise.',
            partnerReply: 'Enjoy the water!',
          },
          {
            text: 'Maybe twelve-thirty or maybe one.',
            quality: 'awkward',
            feedback: 'Rental piers track boats carefully for safety—always commit clearly to the return time.',
            partnerReply: 'Please aim for twelve-thirty so we know you’re back safely.',
          },
        ],
      },
    ],
  },

  // ===================== INTERMEDIATE (B1–B2) — 3 SCENARIOS =====================
  {
    id: 'dlg-apx-i1',
    title: 'Pitching a Feature Story to a Magazine Editor',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Editorial Desk Meeting',
    partnerRole: 'Features Editor',
    goal: 'Pitch an original story angle concisely, address a question about sources, and agree on a realistic word count and deadline.',
    keyExpressions: [
      { expression: 'the angle I have in mind', meaning: 'The specific perspective or focus that makes a story interesting.' },
      { expression: 'on the record', meaning: 'Officially agreed to be quoted by name in journalism.' },
      { expression: 'file a first draft', meaning: 'Submit the initial written version of an article to an editor.' },
    ],
    turns: [
      {
        id: 'dlg-apx-i1-t1',
        partnerLine: 'Thanks for coming in. We have one slot open in next month’s Craft & Cities issue—what story angle did you have in mind?',
        contextCue: 'Pitch a feature on how young designers are reviving century-old letterpress workshops.',
        options: [
          {
            text: 'I’d love to profile three neighborhood letterpress workshops—specifically why software designers are spending weekends setting metal type by hand.',
            quality: 'optimal',
            feedback: 'Sharp, concrete angle with built-in contrast (“software designers” vs. “metal type”).',
            partnerReply: 'Ooh, that contrast is strong. Do you already have people willing to speak on the record?',
          },
          {
            text: 'I want to write an article about printing presses and old books.',
            quality: 'acceptable',
            feedback: 'Clear topic, though editors look for a focused human angle rather than a broad subject.',
            partnerReply: 'Printing is interesting, though we’d need a sharper angle. Who would you interview?',
          },
          {
            text: 'Whatever you want, I can write anything about paper.',
            quality: 'awkward',
            feedback: 'In editorial pitches, always arrive with a concrete, researched focus.',
            partnerReply: 'Let’s narrow it down—do you have specific workshops or voices lined up?',
          },
        ],
      },
      {
        id: 'dlg-apx-i1-t2',
        partnerLine: 'Who have you spoken with so far, and would they let our photographer visit during a workshop?',
        contextCue: 'Confirm two studio founders agreed on the record and welcome photography.',
        options: [
          {
            text: 'Two studio founders have already agreed to speak on the record, and both are happy to host a photographer during Sunday’s binding class.',
            quality: 'optimal',
            feedback: 'Shows thorough preparation and uses journalism vocabulary (“on the record”) seamlessly.',
            partnerReply: 'Fantastic—visuals will really lift that piece. How many words are you picturing?',
          },
          {
            text: 'Yes, two owners said they can talk and take pictures on Sunday.',
            quality: 'acceptable',
            feedback: 'Communicates the facts clearly, though “host a photographer” is much clearer than “take pictures”.',
            partnerReply: 'Great, Sunday works well for our photo desk. What length feels right?',
          },
          {
            text: 'Nobody yet, I will email them after you pay me.',
            quality: 'awkward',
            feedback: 'Editors expect preliminary reporting checks before assigning a major slot.',
            partnerReply: 'Let’s confirm at least two workshops before locking it into the print calendar.',
          },
        ],
      },
      {
        id: 'dlg-apx-i1-t3',
        partnerLine: 'We can give this 1,400 words. Could you file a clean first draft by next Friday at noon?',
        contextCue: 'Accept the word count and suggest submitting Thursday afternoon for extra fact-checking time.',
        options: [
          {
            text: '1,400 words is ideal. In fact, I can file the first draft Thursday afternoon so the copy desk has extra time to verify names and dates.',
            quality: 'optimal',
            feedback: 'Proactive, collegial, and uses newsroom idioms (“file the first draft”, “copy desk”) smoothly.',
            partnerReply: 'Every editor loves hearing that! I’ll send over the assignment brief this afternoon.',
          },
          {
            text: 'Yes, 1,400 words is okay and I will email it by Friday.',
            quality: 'acceptable',
            feedback: 'Dependable and polite, though offering a slight buffer builds extra trust.',
            partnerReply: 'Sounds solid—watch for the assignment note later today.',
          },
          {
            text: '1,400 words is too short, I need at least 4,000.',
            quality: 'awkward',
            feedback: 'Print magazines have strict page budgets; negotiate thoughtfully rather than rejecting the slot.',
            partnerReply: 'Our print layout is capped at 1,400, so we’ll need to keep it tight.',
          },
        ],
      },
      {
        id: 'dlg-apx-i1-t4',
        partnerLine: 'Before you head out, is there anything else you need from our side to get rolling?',
        contextCue: 'Ask for the photographer’s contact info so you can coordinate Sunday’s timing.',
        options: [
          {
            text: 'Just the photographer’s email once they’re assigned so we can align on Sunday’s schedule. Thanks again for backing the piece!',
            quality: 'optimal',
            feedback: 'Organized, concise, and ends on a warm professional note.',
            partnerReply: 'I’ll introduce you both over email before five. Excited to read the draft!',
          },
          {
            text: 'Please send me the photographer contact. Thanks.',
            quality: 'acceptable',
            feedback: 'Clear and polite, though adding “so we can coordinate timing” sounds warmer.',
            partnerReply: 'Will do—I’ll connect you both today.',
          },
          {
            text: 'No, nothing. Bye.',
            quality: 'awkward',
            feedback: 'A missed chance to coordinate smoothly and thank the editor.',
            partnerReply: 'Alright, speak soon!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-apx-i2',
    title: 'Troubleshooting Sound Acoustics Before a Live Recital',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Chamber Hall Soundcheck',
    partnerRole: 'Sound Engineer',
    goal: 'Describe a subtle echo clearly, collaborate on a quick acoustic adjustment, and confirm balanced levels before doors open.',
    keyExpressions: [
      { expression: 'a slight echo in the upper register', meaning: 'A faint bouncing sound on higher musical notes.' },
      { expression: 'draw the side banners', meaning: 'Pull acoustic fabric curtains out to absorb excess sound.' },
      { expression: 'sounds much cleaner now', meaning: 'The audio feels crisp, balanced, and free of muddiness.' },
    ],
    turns: [
      {
        id: 'dlg-apx-i2-t1',
        partnerLine: 'Thanks for testing the cello and clarinet together! How is the room feeling from up on stage?',
        contextCue: 'Mention that the low notes feel warm, whereas fast clarinet runs have a slight echo.',
        options: [
          {
            text: 'The low cello notes feel wonderfully warm, whereas fast clarinet runs have a slight echo near the back balcony.',
            quality: 'optimal',
            feedback: 'Balanced praise + exact observation using “whereas” cleanly.',
            partnerReply: 'Good ear! That glass panel behind the balcony tends to bounce high frequencies.',
          },
          {
            text: 'Cello is nice, clarinet has too much echo in the back.',
            quality: 'acceptable',
            feedback: 'Clear enough, though softer phrasing (“a slight echo”) keeps collaboration constructive.',
            partnerReply: 'Got it—let’s tame those high reflections near the balcony.',
          },
          {
            text: 'This hall sounds terrible, fix the clarinet.',
            quality: 'awkward',
            feedback: 'Blunt criticism alienates technical teammates; describe specific acoustic symptoms calmly.',
            partnerReply: 'Let’s pinpoint where the reflection is coming from and adjust it.',
          },
        ],
      },
      {
        id: 'dlg-apx-i2-t2',
        partnerLine: 'I can either lower the acoustic fabric banners along the side walls or move your chairs two feet forward. Which would you like to try first?',
        contextCue: 'Suggest lowering the banners first and testing one short phrase.',
        options: [
          {
            text: 'Let’s try lowering the side banners halfway first, and then we’ll run through eight bars to compare.',
            quality: 'optimal',
            feedback: 'Methodical, collaborative, and uses “try + V-ing” accurately for an experiment!',
            partnerReply: 'Smart—banners are coming down now. Give me a quick phrase whenever you’re ready.',
          },
          {
            text: 'Do the curtains first, we will play again.',
            quality: 'acceptable',
            feedback: 'Understood, though “Let’s try lowering…” sounds far more collaborative.',
            partnerReply: 'Lowering the banners now—go ahead when ready.',
          },
          {
            text: 'Change everything at the exact same time.',
            quality: 'awkward',
            feedback: 'Changing one variable at a time makes acoustic troubleshooting far more effective.',
            partnerReply: 'It’s usually cleaner to test one adjustment first—let’s start with the banners.',
          },
        ],
      },
      {
        id: 'dlg-apx-i2-t3',
        partnerLine: 'How did that eight-bar test feel after lowering the banners?',
        contextCue: 'Confirm it sounds much cleaner and ask how the balance feels from the middle row.',
        options: [
          {
            text: 'It sounds much cleaner from up here—every note stays crisp. How did the balance carry out to the middle row?',
            quality: 'optimal',
            feedback: 'Gives clear feedback and invites the engineer’s perspective from the audience seats.',
            partnerReply: 'Spot-on from row ten—warm cello underneath and crystal-clear clarinet right on top.',
          },
          {
            text: 'Better now. Was it good in the seats?',
            quality: 'acceptable',
            feedback: 'Communicates fine, though “How did the balance carry?” is wonderfully idiomatic.',
            partnerReply: 'Yes, row ten sounded really well balanced.',
          },
          {
            text: 'Fine, I guess we are done.',
            quality: 'awkward',
            feedback: 'Double-checking the audience seating perspective is key before doors open.',
            partnerReply: 'From row ten it sounded balanced, so you’re in great shape.',
          },
        ],
      },
      {
        id: 'dlg-apx-i2-t4',
        partnerLine: 'Doors open in twenty minutes! Anything else you need on stage—water or brighter music-stand lights?',
        contextCue: 'Ask politely to turn the stand lamps up slightly and thank the engineer.',
        options: [
          {
            text: 'Could we brighten the stand lamps just a touch? Otherwise we’re completely set—thank you for dialing this in so quickly!',
            quality: 'optimal',
            feedback: 'Warm, exact (“just a touch”, “dialing this in”), and genuinely appreciative.',
            partnerReply: 'Consider it done! Have a wonderful recital tonight.',
          },
          {
            text: 'Make the lights brighter please. Thank you.',
            quality: 'acceptable',
            feedback: 'Clear request, though “Could we brighten…” sounds friendlier.',
            partnerReply: 'Sure thing—turning them up now. Break a leg!',
          },
          {
            text: 'It is too dark here, why did you dim them?',
            quality: 'awkward',
            feedback: 'Keep pre-show communication calm and constructive.',
            partnerReply: 'No problem, I’ll bring the stand lights up right away.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-apx-i3',
    title: 'Negotiating a Realistic Timeline with a Client',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'Project Video Call',
    partnerRole: 'Client Lead',
    goal: 'Handle an unexpected scope addition professionally, outline trade-offs clearly, and lock in a revised milestone.',
    keyExpressions: [
      { expression: 'happy to incorporate that', meaning: 'Willing and positive about adding a requested feature.' },
      { expression: 'protect overall quality', meaning: 'Avoid rushing work in a way that causes avoidable defects.' },
      { expression: 'two practical options', meaning: 'Framing trade-offs constructively instead of simply saying no.' },
    ],
    turns: [
      {
        id: 'dlg-apx-i3-t1',
        partnerLine: 'The prototype looks great! Before Friday’s launch, could we also squeeze in an interactive export report for our finance team?',
        contextCue: 'Welcome the idea warmly while noting that adding it before Friday affects testing time.',
        options: [
          {
            text: 'I’m glad the prototype is resonating! We’re happy to incorporate the export report, though squeezing it into Friday’s launch would cut into final quality testing.',
            quality: 'optimal',
            feedback: 'Positive opener + transparent reality check without sounding defensive.',
            partnerReply: 'Fair point—we definitely don’t want bugs on launch day. What options do you see?',
          },
          {
            text: 'Thanks, we can build it, but Friday is very tight.',
            quality: 'acceptable',
            feedback: 'Honest and clear, though naming the impact on testing makes the risk concrete.',
            partnerReply: 'Makes sense. How would you recommend sequencing it?',
          },
          {
            text: 'No, that wasn’t in the contract so we refuse.',
            quality: 'awkward',
            feedback: 'Flat refusals create friction; professional leads offer clear trade-off options.',
            partnerReply: 'Understood, though let’s see if there’s a sensible way to schedule it next week.',
          },
        ],
      },
      {
        id: 'dlg-apx-i3-t2',
        partnerLine: 'How would you suggest handling both the Friday release and the finance export?',
        contextCue: 'Offer two clear choices: ship core Friday + export Tuesday, or move full launch to Tuesday.',
        options: [
          {
            text: 'I see two practical options: we ship the core release cleanly this Friday and follow up with the finance export on Tuesday, or we shift the combined launch to Tuesday so both ship together.',
            quality: 'optimal',
            feedback: 'Classic consultative framing that puts the client in control of clear trade-offs.',
            partnerReply: 'Shipping core on Friday and adding the export Tuesday keeps our marketing schedule intact—let’s do that!',
          },
          {
            text: 'Either we do it Tuesday after Friday launch, or we delay Friday.',
            quality: 'acceptable',
            feedback: 'Same logic, though spelling out “core release” vs. “combined launch” removes any ambiguity.',
            partnerReply: 'Let’s launch core on Friday and follow with the export on Tuesday.',
          },
          {
            text: 'We will work all weekend without sleep to maybe finish Friday.',
            quality: 'awkward',
            feedback: 'Overpromising rushed weekend work undermines reliability and quality.',
            partnerReply: 'Please don’t burn out the team—let’s stage the export for Tuesday instead.',
          },
        ],
      },
      {
        id: 'dlg-apx-i3-t3',
        partnerLine: 'To keep Tuesday smooth, which sample columns does your team need from finance first?',
        contextCue: 'Request a sample CSV file by tomorrow afternoon so formatting matches expectations.',
        options: [
          {
            text: 'If finance could share a sample CSV with their preferred column headers by tomorrow afternoon, we’ll match their exact format on the first pass.',
            quality: 'optimal',
            feedback: 'Specific dependency + clear deadline + explains why it saves time.',
            partnerReply: 'I’ll ping our controller right after this call and send that over by noon tomorrow.',
          },
          {
            text: 'Send us a sample file tomorrow so we know what columns.',
            quality: 'acceptable',
            feedback: 'Direct and clear, though “If finance could share…” is noticeably smoother.',
            partnerReply: 'Sure, I’ll ask them to send a sample file tomorrow.',
          },
          {
            text: 'Whatever columns you like, we can guess them.',
            quality: 'awkward',
            feedback: 'Guessing finance report schemas almost always causes rework later.',
            partnerReply: 'Better not guess—I’ll send you the exact headers tomorrow morning.',
          },
        ],
      },
      {
        id: 'dlg-apx-i3-t4',
        partnerLine: 'Awesome, I appreciate how clearly you laid that out. I’ll update the launch notes now.',
        contextCue: 'Confirm you’ll send a short written recap with both milestone dates.',
        options: [
          {
            text: 'My pleasure! I’ll drop a brief recap in the project thread with Friday’s and Tuesday’s milestones so everyone stays aligned.',
            quality: 'optimal',
            feedback: 'Polished professional habit: documenting agreed dates in writing.',
            partnerReply: 'Perfect—speak tomorrow once the sample CSV lands!',
          },
          {
            text: 'Great, I will email the dates soon.',
            quality: 'acceptable',
            feedback: 'Polite and reliable.',
            partnerReply: 'Thanks, talk soon!',
          },
          {
            text: 'Okay, don’t add any more surprises.',
            quality: 'awkward',
            feedback: 'Even meant jokingly, this can sound prickly after a productive agreement.',
            partnerReply: 'Haha, noted—we’ll stick to this plan.',
          },
        ],
      },
    ],
  },

  // ===================== ADVANCED (C1–C2) — 3 SCENARIOS =====================
  {
    id: 'dlg-apx-a1',
    title: 'Defending Methodology During a Research Panel Q&A',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Academic Symposium Auditorium',
    partnerRole: 'Panel Discussant',
    goal: 'Respond to a sharp methodological challenge with intellectual equanimity, calibrate claims accurately, and invite constructive follow-up.',
    keyExpressions: [
      { expression: 'a well-taken caveat', meaning: 'A fair, insightful limitation worth acknowledging openly.' },
      { expression: 'holds even after controlling for...', meaning: 'Remains statistically valid when external variables are accounted for.' },
      { expression: 'not so much X as Y', meaning: 'Diplomatic way to reframe what evidence truly demonstrates.' },
    ],
    turns: [
      {
        id: 'dlg-apx-a1-t1',
        partnerLine: 'Thank you for an engaging paper. I do wonder, though, whether your transit ridership gains reflect the fare cap itself or simply post-pandemic commuting recovery.',
        contextCue: 'Acknowledge the fair caveat and explain you built a counterfactual control group using nearby uncapped cities.',
        options: [
          {
            text: 'That is a very well-taken caveat. To isolate the fare cap, we constructed a counterfactual comparison against three neighboring regions with similar commuting trends that kept standard fares—and a 14% gap still held.',
            quality: 'optimal',
            feedback: 'Exemplary academic poise: validates the critique immediately and cites rigorous comparative evidence.',
            partnerReply: 'That control comparison strengthens the claim considerably. Did you see uneven effects across income brackets?',
          },
          {
            text: 'Good question—we checked three other cities without fare caps and saw a 14% difference.',
            quality: 'acceptable',
            feedback: 'Clear and factual, though C1/C2 discourse benefits from precise framing (“isolate”, “counterfactual”).',
            partnerReply: 'Helpful clarification. What about differences across household income groups?',
          },
          {
            text: 'No, you clearly missed slide six where I already disproved that.',
            quality: 'awkward',
            feedback: 'Defensive pushback damages credibility in scholarly panels even when your data is strong.',
            partnerReply: 'I saw slide six; I was asking how robustly your control regions matched baseline recovery.',
          },
        ],
      },
      {
        id: 'dlg-apx-a1-t2',
        partnerLine: 'Did off-peak ridership climb evenly across all neighborhoods, or mainly in dense central districts?',
        contextCue: 'Calibrate honestly: gains were steepest in outer transit corridors, though rural bus lines saw modest shifts.',
        options: [
          {
            text: 'Interestingly, the steepest off-peak gains occurred along outer suburban rail corridors, whereas low-frequency rural bus routes improved only marginally—suggesting service frequency still governs adoption.',
            quality: 'optimal',
            feedback: 'Nuanced hedging (“marginally”, “suggesting”) and strong analytical synthesis.',
            partnerReply: 'That aligns with prior European findings—affordability works best when paired with dependable headways.',
          },
          {
            text: 'Outer rail lines went up a lot, while rural buses changed only a little bit.',
            quality: 'acceptable',
            feedback: 'Accurate, though slightly informal for a C1/C2 symposium.',
            partnerReply: 'Yes, frequency remains the decisive bottleneck in rural zones.',
          },
          {
            text: 'Every single bus and train across the whole country surged equally.',
            quality: 'awkward',
            feedback: 'Overclaiming without nuance invites skepticism in empirical Q&A.',
            partnerReply: 'That would be unusual—most studies find sharper divergence between rail and rural buses.',
          },
        ],
      },
      {
        id: 'dlg-apx-a1-t3',
        partnerLine: 'One final question: critics argue fare caps strain municipal maintenance budgets over five-year horizons. How do you respond?',
        contextCue: 'Reframe constructively: the issue is not so much fare level as stable regional funding structures.',
        options: [
          {
            text: 'I’d frame it not so much as a fare-level problem as a governance funding question: cities that pair fare caps with dedicated regional infrastructure funds protect maintenance without eroding ridership.',
            quality: 'optimal',
            feedback: 'Crisp C2 rhetorical structure (“not so much X as Y”) that elevates the policy debate.',
            partnerReply: 'A lucid synthesis—pairing affordability with ring-fenced maintenance funding is indeed the crux.',
          },
          {
            text: 'It depends on regional funding, because fare caps need steady maintenance budgets too.',
            quality: 'acceptable',
            feedback: 'Sound reasoning, though less rhetorically memorable.',
            partnerReply: 'Agreed—funding design matters just as much as pricing.',
          },
          {
            text: 'Maintenance budgets are somebody else’s problem, not mine.',
            quality: 'awkward',
            feedback: 'Dismissing fiscal trade-offs weakens policy authority.',
            partnerReply: 'In practice, transit agencies can’t separate fare policy from long-term upkeep.',
          },
        ],
      },
      {
        id: 'dlg-apx-a1-t4',
        partnerLine: 'Thank you for those remarkably measured answers—let’s exchange notes during the coffee break.',
        contextCue: 'Thank the discussant warmly and offer to share the supplementary regression tables.',
        options: [
          {
            text: 'Thank you for such incisive questions—I’d be delighted to share our supplementary tables over coffee.',
            quality: 'optimal',
            feedback: 'Gracious, collegial, and effortlessly natural at conference register.',
            partnerReply: 'Looking forward to it—see you in the foyer!',
          },
          {
            text: 'Thanks, I can send you the extra tables at the break.',
            quality: 'acceptable',
            feedback: 'Friendly and clear.',
            partnerReply: 'Great, catch you shortly!',
          },
          {
            text: 'Sure, if you still have doubts.',
            quality: 'awkward',
            feedback: 'Sounds mildly prickly; keep academic exchanges warm and open.',
            partnerReply: 'Just keen to look closer at the rural bus breakdown—see you out there.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-apx-a2',
    title: 'Mediating a Civic Preservation vs. Housing Debate',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Municipal Planning Hearing',
    partnerRole: 'Neighborhood Spokesperson',
    goal: 'Acknowledge preservation concerns with empathy, clarify how adaptive reuse protects street character, and propose a concrete compromise.',
    keyExpressions: [
      { expression: 'preserve the civic grain', meaning: 'Maintain the human scale, materials, and historic feel of a district.' },
      { expression: 'common ground', meaning: 'Shared values or goals both sides can agree upon.' },
      { expression: 'all the more vital for...', meaning: 'Even more essential specifically because of a given context.' },
    ],
    turns: [
      {
        id: 'dlg-apx-a2-t1',
        partnerLine: 'Residents have cared for this brick warehouse district for fifty years. Why should we accept six-story glass towers that erase our neighborhood’s character?',
        contextCue: 'Validate their stewardship and clarify the proposal keeps the historic brick façade intact.',
        options: [
          {
            text: 'That stewardship is precisely why this district matters so much. Rather than demolishing the brick facade, our revised plan preserves the entire historic frontage and sets new timber-clad floors back out of street view.',
            quality: 'optimal',
            feedback: 'Leads with genuine respect, then corrects the misconception cleanly with concrete architectural detail.',
            partnerReply: 'Keeping the original brick frontage helps—though neighbors still worry about afternoon shadows over the plaza.',
          },
          {
            text: 'We are not building glass towers; we are keeping the front brick wall.',
            quality: 'acceptable',
            feedback: 'Factually accurate, though acknowledging residents’ stewardship first disarms tension.',
            partnerReply: 'Alright, that’s better than demolition, but what about sunlight in the plaza?',
          },
          {
            text: 'You can’t stop progress just because you like old bricks.',
            quality: 'awkward',
            feedback: 'Dismissive phrasing inflames public hearings and shuts down compromise.',
            partnerReply: 'We aren’t against new neighbors—we’re against insensitive design.',
          },
        ],
      },
      {
        id: 'dlg-apx-a2-t2',
        partnerLine: 'What guarantees do we have that upper stories won’t cast the community courtyard into cold shadow all winter?',
        contextCue: 'Cite the daylight modeling study and offer to step the southern roofline down one floor.',
        options: [
          {
            text: 'We ran a full winter-solstice daylight study, and to protect midday sun in the courtyard, we’re prepared to step the southern wing down by one full story.',
            quality: 'optimal',
            feedback: 'Pairs hard evidence with a tangible, good-faith concession.',
            partnerReply: 'Stepping down the southern wing is a meaningful concession—and honestly addresses our biggest fear.',
          },
          {
            text: 'Our study showed okay light, and we can lower the south side by one floor.',
            quality: 'acceptable',
            feedback: 'Constructive, though “step the southern wing down” uses natural planning terminology.',
            partnerReply: 'That adjustment would definitely help preserve winter sunlight.',
          },
          {
            text: 'Shadows are normal in cities, people will get used to it.',
            quality: 'awkward',
            feedback: 'Ignoring a specific livability concern erodes public trust.',
            partnerReply: 'That courtyard is our only winter sun pocket—we really need a real redesign there.',
          },
        ],
      },
      {
        id: 'dlg-apx-a2-t3',
        partnerLine: 'If we find common ground on height and materials, can ground-floor rents stay accessible for local workshops and the bakery?',
        contextCue: 'Confirm a dedicated ground-floor artisan lease reserve and emphasize that local shops anchor the street.',
        options: [
          {
            text: 'Absolutely—active local workshops are what make mixed-use streets feel alive. We’ve earmarked forty percent of the ground floor for long-term, below-market artisan and neighborhood leases.',
            quality: 'optimal',
            feedback: 'Strong shared-values framing backed by a verifiable commitment.',
            partnerReply: 'Seeing that written into the zoning covenant would win over a lot of hesitant residents.',
          },
          {
            text: 'Yes, forty percent of the bottom floor will have cheaper rent for local shops.',
            quality: 'acceptable',
            feedback: 'Clear and helpful, though “below-market artisan leases” sounds more authoritative at a hearing.',
            partnerReply: 'If that goes into the formal agreement, residents will welcome it.',
          },
          {
            text: 'Rents depend on the market, so we can’t promise anything.',
            quality: 'awkward',
            feedback: 'Leaving ground-floor displacement unaddressed forfeits a natural point of consensus.',
            partnerReply: 'Without written safeguards, small workshops rarely survive redevelopment.',
          },
        ],
      },
      {
        id: 'dlg-apx-a2-t4',
        partnerLine: 'Thank you for actually listening instead of reading talking points. Can we review the stepped-roof drawings next Tuesday?',
        contextCue: 'Accept enthusiastically and propose publishing the revised drawings online beforehand.',
        options: [
          {
            text: 'Gladly—we’ll post the updated shadow diagrams and drawings online by Friday so everyone has time to inspect them before Tuesday’s walkthrough.',
            quality: 'optimal',
            feedback: 'Transparent, respectful, and builds genuine civic goodwill.',
            partnerReply: 'That transparency goes a long way. See you Tuesday evening!',
          },
          {
            text: 'Yes, see you Tuesday with the new drawings.',
            quality: 'acceptable',
            feedback: 'Polite and cooperative.',
            partnerReply: 'Great, see you then.',
          },
          {
            text: 'Fine, as long as nobody brings new complaints.',
            quality: 'awkward',
            feedback: 'Undermines the collaborative spirit you just worked hard to build.',
            partnerReply: 'We’ll review them fairly if they’re shared ahead of time.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-apx-a3',
    title: 'Conducting a Delicate Executive Reference Call',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Confidential Hiring Call',
    partnerRole: 'Former Director',
    goal: 'Ask balanced, probing reference questions without leading the witness, interpret subtle diplomatic phrasing, and close discreetly.',
    keyExpressions: [
      { expression: 'thrive with wide latitude', meaning: 'Perform strongly when given autonomy and independent judgment.' },
      { expression: 'areas where coaching helped most', meaning: 'Tactful way to ask about growth edges without sounding negative.' },
      { expression: 'in strict confidence', meaning: 'Privately and securely, with no unauthorized sharing.' },
    ],
    turns: [
      {
        id: 'dlg-apx-a3-t1',
        partnerLine: 'Hi! Thanks for scheduling this—I worked closely with Priya for three years, so feel free to ask anything in strict confidence.',
        contextCue: 'Thank them and ask in what kind of team environment Priya does her best work.',
        options: [
          {
            text: 'Thank you for making time! To start broadly, in what kind of team structure and pace did Priya do her strongest work?',
            quality: 'optimal',
            feedback: 'Open-ended, non-leading question that yields authentic behavioral insight.',
            partnerReply: 'She thrives with wide latitude—give her an ambiguous operational mess, and she’ll quietly build a resilient system.',
          },
          {
            text: 'Thanks! Was Priya a good employee who got along with everyone?',
            quality: 'acceptable',
            feedback: 'Polite, though yes/no reference questions tend to trigger generic polite answers.',
            partnerReply: 'Yes, very capable—especially when given clear ownership over complex systems.',
          },
          {
            text: 'Tell me quickly what her biggest flaws are.',
            quality: 'awkward',
            feedback: 'Opening cold with a blunt negative prompt puts references on the defensive.',
            partnerReply: 'Well, let’s put her strengths in context first so you get an accurate picture.',
          },
        ],
      },
      {
        id: 'dlg-apx-a3-t2',
        partnerLine: 'Her analytical judgment was rock-solid; occasionally she preferred polishing a memo twice rather than sharing an inchoate draft early.',
        contextCue: 'Explore that growth edge tactfully—ask what coaching or check-in rhythm helped most.',
        options: [
          {
            text: 'That’s really helpful nuance. Did you find a particular coaching habit or check-in cadence that helped her share early thinking comfortably?',
            quality: 'optimal',
            feedback: 'Signals maturity: treats a subtle trait as actionable onboarding insight rather than a red flag.',
            partnerReply: 'Yes! Once we set informal fifteen-minute Friday whiteboard chats, she shared rough ideas effortlessly.',
          },
          {
            text: 'So was she too slow at meeting deadlines?',
            quality: 'acceptable',
            feedback: 'Direct, though it jumps to a harsh conclusion rather than exploring how to support her.',
            partnerReply: 'Not missed deadlines—just perfectionism on early drafts, which light check-ins solved quickly.',
          },
          {
            text: 'Oh, so she hides her work from managers?',
            quality: 'awkward',
            feedback: 'Misinterprets diplomatic phrasing in an adversarial way.',
            partnerReply: 'Not at all—she simply has high craft standards and benefited from casual early check-ins.',
          },
        ],
      },
      {
        id: 'dlg-apx-a3-t3',
        partnerLine: 'Overall, I’d rehire her in a heartbeat if we had a director-level opening here.',
        contextCue: 'Ask one focused closing question about how she mentors junior teammates.',
        options: [
          {
            text: 'That speaks volumes. One last question: how did junior analysts experience her mentorship during crunch periods?',
            quality: 'optimal',
            feedback: 'Concise, high-signal question targeting leadership under pressure.',
            partnerReply: 'Remarkably calm—she never raised her voice and always credited junior staff publicly in board decks.',
          },
          {
            text: 'Nice! Did junior staff like working with her?',
            quality: 'acceptable',
            feedback: 'Friendly and clear, though specifying “during crunch periods” elicits richer detail.',
            partnerReply: 'Very much—she stayed composed under pressure and gave generous credit.',
          },
          {
            text: 'Okay, I don’t need any other details.',
            quality: 'awkward',
            feedback: 'Slightly abrupt; checking team mentorship rounds out a director-level evaluation.',
            partnerReply: 'Happy to help—she’s genuinely a standout mentor as well.',
          },
        ],
      },
      {
        id: 'dlg-apx-a3-t4',
        partnerLine: 'Feel free to reach back out if any other questions come up during your final panel.',
        contextCue: 'Thank them warmly and reiterate that everything shared stays in strict confidence.',
        options: [
          {
            text: 'I genuinely appreciate your candor and time—everything we discussed stays in strict confidence. Have a wonderful afternoon!',
            quality: 'optimal',
            feedback: 'Graceful, discreet C2 closing that reinforces trust.',
            partnerReply: 'My pleasure—best of luck with your final interviews!',
          },
          {
            text: 'Thank you for your honest feedback, goodbye.',
            quality: 'acceptable',
            feedback: 'Polite and professional.',
            partnerReply: 'Take care!',
          },
          {
            text: 'Great, I’ll tell Priya what you said about her memos.',
            quality: 'awkward',
            feedback: 'Never repeat confidential reference feedback back to a candidate.',
            partnerReply: 'Please do keep our conversation confidential, as we agreed.',
          },
        ],
      },
    ],
  },
];
