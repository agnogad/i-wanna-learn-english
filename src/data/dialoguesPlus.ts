import type { DialogueScenario } from '../types';

export const PLUS_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ================= BEGINNER (A1–A2) =================
  {
    id: 'dlg-p-b1',
    title: 'Visiting a Neighborhood Pharmacy',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Local Pharmacy',
    partnerRole: 'Pharmacist',
    goal: 'Describe mild cold symptoms clearly, ask about drowsiness, and confirm the correct daily dosage.',
    keyExpressions: [
      { expression: 'over-the-counter', meaning: 'medicine you can buy without a doctor’s prescription' },
      { expression: 'non-drowsy', meaning: 'does not make you feel sleepy during the day' },
      { expression: 'take with food', meaning: 'eat a small meal or snack when swallowing medicine' },
    ],
    turns: [
      {
        id: 'dlg-p-b1-t1',
        partnerLine: 'Hello! Welcome in. How can I help you today?',
        contextCue: 'Explain politely that you have a sore throat and mild cough and ask for a recommendation.',
        options: [
          {
            text: 'Hi, I have a sore throat and a mild cough. Could you recommend something over-the-counter?',
            quality: 'optimal',
            feedback: 'Clear, polite, and uses the exact natural term "over-the-counter".',
            partnerReply: 'Of course. Are you looking for something you can take during the workday, or mainly for nighttime?',
          },
          {
            text: 'Hello, my throat hurts and I cough a little. What medicine is good?',
            quality: 'acceptable',
            feedback: 'Easy to understand! Adding "Could you recommend..." makes it sound even smoother.',
            partnerReply: 'I have a couple of gentle options. Do you need a daytime formula that won’t make you sleepy?',
          },
          {
            text: 'Give me throat pills fast, I am sick.',
            quality: 'awkward',
            feedback: 'Direct commands like "Give me" sound abrupt in service conversations. Soften with "Could you recommend...".',
            partnerReply: 'I’ll be happy to help—let’s make sure we pick the right kind for your symptoms first.',
          },
        ],
      },
      {
        id: 'dlg-p-b1-t2',
        partnerLine: 'Would you prefer a non-drowsy daytime formula since you are working today?',
        contextCue: 'Confirm you need a non-drowsy option because you are driving later.',
        options: [
          {
            text: 'Yes, please—definitely non-drowsy, because I have to drive home this afternoon.',
            quality: 'optimal',
            feedback: 'Natural, concise, and gives helpful safety context for the pharmacist.',
            partnerReply: 'Got it. These honey-lemon lozenges and this non-drowsy syrup are both safe for driving.',
          },
          {
            text: 'Yes, I do not want to sleep because of my car.',
            quality: 'acceptable',
            feedback: 'Meaning is clear, though "because I have to drive later" is much more natural.',
            partnerReply: 'Understood! Let’s go with this daytime non-drowsy pack then.',
          },
          {
            text: 'No sleep medicine, obviously.',
            quality: 'awkward',
            feedback: 'Adding "obviously" sounds impatient to someone trying to help you.',
            partnerReply: 'Fair enough—here is our non-drowsy daytime option.',
          },
        ],
      },
      {
        id: 'dlg-p-b1-t3',
        partnerLine: 'Here you are. Do you have any questions about how often to take it?',
        contextCue: 'Ask about the dosage and whether to take it with food.',
        options: [
          {
            text: 'Yes—how many times a day should I take it, and should I take it with food?',
            quality: 'optimal',
            feedback: 'Spot-on practical phrasing that covers both timing and food safely.',
            partnerReply: 'Take one tablet every six hours, ideally with food and a full glass of water.',
          },
          {
            text: 'How much do I eat this pill each day?',
            quality: 'acceptable',
            feedback: 'In English we "take" medicine rather than "eat" pills.',
            partnerReply: 'You take one tablet every six hours, preferably after a light meal.',
          },
          {
            text: 'I will just guess from the box later.',
            quality: 'awkward',
            feedback: 'Confirming dosage directly with the pharmacist is safer and more polite.',
            partnerReply: 'It only takes a second—one tablet every six hours with water, up to four a day.',
          },
        ],
      },
      {
        id: 'dlg-p-b1-t4',
        partnerLine: 'Your total comes to nine dollars fifty. Would you like a bag or a paper receipt?',
        contextCue: 'Decline the bag politely and thank the pharmacist.',
        options: [
          {
            text: 'No bag needed, thanks—just the receipt, please. Have a great afternoon!',
            quality: 'optimal',
            feedback: 'Warm, idiomatic everyday checkout English ("No bag needed, thanks").',
            partnerReply: 'Here’s your receipt. Hope your throat feels much better soon!',
          },
          {
            text: 'No bag, give receipt please, thank you.',
            quality: 'acceptable',
            feedback: 'Polite enough, though "Just the receipt, please" sounds more natural.',
            partnerReply: 'Sure thing! Take care and get some rest.',
          },
          {
            text: 'Keep the bag. Bye.',
            quality: 'awkward',
            feedback: 'A quick "No thanks" keeps everyday exchanges warm and friendly.',
            partnerReply: 'Alright, have a good day and feel better.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-p-b2',
    title: 'Asking for Bus & Metro Transfers',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Central Transit Station',
    partnerRole: 'Station Attendant',
    goal: 'Find the fastest metro line to the botanical garden, verify where to transfer, and check return ticket hours.',
    keyExpressions: [
      { expression: 'change at...', meaning: 'switch from one train or bus line to another at a station' },
      { expression: 'runs every...', meaning: 'how frequently a bus or train departs' },
      { expression: 'single or return', meaning: 'one-way ticket versus a round-trip ticket' },
    ],
    turns: [
      {
        id: 'dlg-p-b2-t1',
        partnerLine: 'Good afternoon! Where are you headed today?',
        contextCue: 'Ask politely for the fastest route to the Botanical Gardens.',
        options: [
          {
            text: 'Hi! Could you tell me the easiest way to get to the Botanical Gardens from here?',
            quality: 'optimal',
            feedback: '"Could you tell me the easiest way to get to..." is natural, polite, and clear.',
            partnerReply: 'Sure! Take the Green Line three stops to River Square, then change to Bus 14.',
          },
          {
            text: 'Hello, I want to go Botanical Gardens. Which train?',
            quality: 'acceptable',
            feedback: 'Remember "to" after "go" ("go to the Botanical Gardens").',
            partnerReply: 'You’ll want the Green Line to River Square, then hop on Bus 14 outside exit B.',
          },
          {
            text: 'Botanical Gardens. Tell me which platform.',
            quality: 'awkward',
            feedback: 'Opening with "Excuse me" or "Hi, could you tell me..." sounds far friendlier.',
            partnerReply: 'That’s the Green Line on platform two—you’ll transfer at River Square.',
          },
        ],
      },
      {
        id: 'dlg-p-b2-t2',
        partnerLine: 'Once you exit at River Square, Bus 14 stops right across from the bakery.',
        contextCue: 'Ask how often Bus 14 runs and whether your metro ticket covers the bus.',
        options: [
          {
            text: 'Thanks! How often does Bus 14 run, and does my metro ticket include the transfer?',
            quality: 'optimal',
            feedback: 'Great double question using natural phrasing ("How often does ... run?").',
            partnerReply: 'It runs every ten minutes, and yes—your ticket stays valid for ninety minutes across buses too.',
          },
          {
            text: 'How many minutes wait for bus? I pay again?',
            quality: 'acceptable',
            feedback: 'Understood, though full questions ("How often does it run?") sound much smoother.',
            partnerReply: 'Usually under ten minutes, and you won’t need to pay again within ninety minutes.',
          },
          {
            text: 'I hope the bus is not slow like yesterday.',
            quality: 'awkward',
            feedback: 'Stay focused on asking for the frequency and transfer rule clearly.',
            partnerReply: 'Bus 14 is pretty reliable—it runs every ten minutes and accepts your metro pass.',
          },
        ],
      },
      {
        id: 'dlg-p-b2-t3',
        partnerLine: 'Would you like a single ticket or a day pass that covers your return trip too?',
        contextCue: 'Choose the day pass and ask when the last train returns in the evening.',
        options: [
          {
            text: 'A day pass sounds great, thanks. By the way, what time does the last Green Line train run?',
            quality: 'optimal',
            feedback: '"By the way" introduces a helpful follow-up question seamlessly.',
            partnerReply: 'The last train leaves River Square at 11:45 PM, so you’ll have plenty of time.',
          },
          {
            text: 'Day pass please. When is finish of train tonight?',
            quality: 'acceptable',
            feedback: 'Use "What time is the last train?" rather than "finish of train".',
            partnerReply: 'The final Green Line train departs at 11:45 PM tonight.',
          },
          {
            text: 'Give me the cheap one and tell me closing time.',
            quality: 'awkward',
            feedback: 'Specify "day pass" politely so there is no confusion at the counter.',
            partnerReply: 'The day pass is the best value for a round trip—last train is at 11:45 PM.',
          },
        ],
      },
      {
        id: 'dlg-p-b2-t4',
        partnerLine: 'Here’s your day pass—Platform 2 is just down the escalator on your left.',
        contextCue: 'Thank the attendant and confirm you know where to go.',
        options: [
          {
            text: 'Got it—escalator on the left for Platform 2. Thank you so much for your help!',
            quality: 'optimal',
            feedback: 'Repeating key directions back ("Got it—Platform 2") shows active listening.',
            partnerReply: 'You’re very welcome! Enjoy the gardens!',
          },
          {
            text: 'Okay, left side. Thanks.',
            quality: 'acceptable',
            feedback: 'Short and polite—a warm "Thank you for your help" makes it even nicer.',
            partnerReply: 'No problem at all. Have a lovely afternoon!',
          },
          {
            text: 'Okay, fine.',
            quality: 'awkward',
            feedback: 'A quick "Thanks!" is expected after someone helps you with directions.',
            partnerReply: 'Safe travels!',
          },
        ],
      },
    ],
  },

  // ================= INTERMEDIATE (B1–B2) =================
  {
    id: 'dlg-p-i1',
    title: 'Resolving a Hotel Billing Discrepancy',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Boutique Hotel Reception',
    partnerRole: 'Front Desk Manager',
    goal: 'Point out an accidental double charge calmly, clarify the minibar line item, and request an updated invoice.',
    keyExpressions: [
      { expression: 'there seems to be a small discrepancy', meaning: 'a polite, non-accusatory way to flag a billing error' },
      { expression: 'waive the charge', meaning: 'remove a fee from a customer’s bill' },
      { expression: 'updated itemized receipt', meaning: 'corrected invoice listing each individual cost clearly' },
    ],
    turns: [
      {
        id: 'dlg-p-i1-t1',
        partnerLine: 'Good morning! Checking out of Room 408? Here is your printed summary—how was your stay?',
        contextCue: 'Compliment the stay briefly, then tactfully flag an unexpected extra charge on the bill.',
        options: [
          {
            text: 'The stay was wonderful, thank you. However, there seems to be a small discrepancy on the summary—I was billed twice for breakfast on Tuesday.',
            quality: 'optimal',
            feedback: 'Opening with genuine appreciation and using "there seems to be a small discrepancy" keeps the tone poised and cooperative.',
            partnerReply: 'Oh, thank you for catching that! Let me pull up Tuesday’s ledger right away to check.',
          },
          {
            text: 'It was good, thanks, but you charged me for breakfast two times on Tuesday.',
            quality: 'acceptable',
            feedback: 'Clear and polite enough, though passive phrasing ("I was billed twice") avoids sounding accusatory.',
            partnerReply: 'Let me check that for you immediately—I apologize for the confusion.',
          },
          {
            text: 'This bill is completely wrong! Why are you double-charging guests?',
            quality: 'awkward',
            feedback: 'Accusatory openings put staff on the defensive. Calm specificity resolves errors much faster.',
            partnerReply: 'I’m sorry you’re frustrated—let’s go through each line together so I can fix any error.',
          },
        ],
      },
      {
        id: 'dlg-p-i1-t2',
        partnerLine: 'You’re right—the café POS posted that breakfast twice. I’ve removed the duplicate. Is everything else accurate?',
        contextCue: 'Politely clarify a $12 minibar charge because you never opened the minibar.',
        options: [
          {
            text: 'Thank you for fixing that so quickly. One last thing—there’s a $12 minibar fee, though I actually didn’t use the minibar during my stay.',
            quality: 'optimal',
            feedback: 'Calm, specific, and conversational ("One last thing...").',
            partnerReply: 'Ah, sometimes the automatic weight sensor triggers if a bottle shifts. I’ll waive that charge right away.',
          },
          {
            text: 'Also I see twelve dollars for minibar, and I did not drink anything.',
            quality: 'acceptable',
            feedback: 'Clear! Adding "there’s a $12 minibar fee" sounds smoother.',
            partnerReply: 'No problem at all—our sensors can be overly sensitive. I’ll take that right off.',
          },
          {
            text: 'And what is this ridiculous twelve-dollar charge? Take it off.',
            quality: 'awkward',
            feedback: 'Avoid loaded words like "ridiculous" when an error is easily fixed.',
            partnerReply: 'I’m happy to remove that minibar fee for you right now.',
          },
        ],
      },
      {
        id: 'dlg-p-i1-t3',
        partnerLine: 'Both items are cleared, bringing your total down by $34. Would you like the updated invoice emailed or printed?',
        contextCue: 'Ask for an updated itemized PDF by email for your work expense report.',
        options: [
          {
            text: 'Could you send the updated itemized receipt to my email so I can submit it for my expense report?',
            quality: 'optimal',
            feedback: 'Precise business travel vocabulary ("itemized receipt", "expense report").',
            partnerReply: 'Done—it should hit your inbox in the next minute. Would you like a paper copy just in case?',
          },
          {
            text: 'Email please, because my company needs the list of items.',
            quality: 'acceptable',
            feedback: '"Updated itemized receipt" is the idiomatic phrase finance teams expect.',
            partnerReply: 'Of course—I’ve just sent the itemized PDF to the address on file.',
          },
          {
            text: 'Email it, and make sure there are no more mistakes.',
            quality: 'awkward',
            feedback: 'A parting jab is unnecessary once the manager has graciously resolved everything.',
            partnerReply: 'I’ve double-checked every line—the corrected PDF is on its way.',
          },
        ],
      },
      {
        id: 'dlg-p-i1-t4',
        partnerLine: 'The email is sent, and we can hold your luggage if your flight isn’t until evening.',
        contextCue: 'Thank them warmly and accept the luggage storage for two hours.',
        options: [
          {
            text: 'That would be really helpful—could I leave my suitcase here for about two hours while I grab lunch?',
            quality: 'optimal',
            feedback: 'Warm, courteous, and ends the interaction on a gracious note.',
            partnerReply: 'Absolutely! Here’s your claim tag—enjoy your lunch and safe travels home.',
          },
          {
            text: 'Yes, I will leave my bag for two hours. Thanks for helping.',
            quality: 'acceptable',
            feedback: 'Good and polite; softening with "Could I leave..." makes it extra smooth.',
            partnerReply: 'Of course! Let me tag your suitcase and store it right behind the desk.',
          },
          {
            text: 'Yes, hold it. I will come back later.',
            quality: 'awkward',
            feedback: 'Giving a rough timeframe and thanking the staff is much more considerate.',
            partnerReply: 'Sure—just bring this claim ticket whenever you’re ready.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-p-i2',
    title: 'Handling Scope Creep on a Freelance Project',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'Client Video Call',
    partnerRole: 'Marketing Director',
    goal: 'Welcome a client’s new idea enthusiastically while protecting your original deadline and budget with a clear add-on option.',
    keyExpressions: [
      { expression: 'outside our original scope', meaning: 'extra work beyond what was agreed in the contract' },
      { expression: 'happy to add that as a separate phase', meaning: 'constructive way to say yes with fair extra time/cost' },
      { expression: 'protect the launch date', meaning: 'keep the main deadline safe from delays' },
    ],
    turns: [
      {
        id: 'dlg-p-i2-t1',
        partnerLine: 'The new landing page looks fantastic! Since it’s going so smoothly, could we also squeeze in three animated product videos before Friday?',
        contextCue: 'Acknowledge the idea positively, then explain gently that videos are outside the original scope.',
        options: [
          {
            text: 'I’m glad you love the page! Product videos are a great idea, though they sit outside our original scope for Friday’s launch.',
            quality: 'optimal',
            feedback: 'Balances enthusiasm with firm, professional boundary-setting.',
            partnerReply: 'That’s fair—we hadn’t planned them at kickoff. How much extra time would they actually take?',
          },
          {
            text: 'Thanks! Videos sound nice, but we did not agree to make videos in our contract.',
            quality: 'acceptable',
            feedback: 'Accurate, though "outside our original scope" feels warmer and more collaborative than citing "the contract" immediately.',
            partnerReply: 'Right, I realize it’s a late addition. Could we fit even one in, or should we schedule them separately?',
          },
          {
            text: 'No way, Friday is impossible. You keep adding free work.',
            quality: 'awkward',
            feedback: 'Too defensive—calm options turn scope creep into extra paid work without friction.',
            partnerReply: 'I wasn’t expecting them for free—I just wanted to see what’s realistic.',
          },
        ],
      },
      {
        id: 'dlg-p-i2-t2',
        partnerLine: 'What would you suggest if we still want the landing page live on Friday?',
        contextCue: 'Propose launching the page on Friday as planned and tackling the videos in a separate Phase 2 quote.',
        options: [
          {
            text: 'To protect the Friday launch date, let’s ship the page on time and I’ll send a quick Phase 2 estimate for the three videos next week.',
            quality: 'optimal',
            feedback: 'Solution-oriented, crisp, and frames the boundary as protecting THEIR launch date.',
            partnerReply: 'That actually makes a lot of sense—our ad campaign goes live Friday morning regardless.',
          },
          {
            text: 'We finish the website Friday, and then we make a new price for videos next week.',
            quality: 'acceptable',
            feedback: 'Good plan! Using "Phase 2 estimate" sounds noticeably more polished.',
            partnerReply: 'Agreed—let’s keep Friday clean and review the video quote on Monday.',
          },
          {
            text: 'Just wait until next month if you want videos too.',
            quality: 'awkward',
            feedback: 'Proposing a phased rollout lets them hit Friday AND add value right after.',
            partnerReply: 'We definitely can’t delay Friday, so let’s split the videos into a follow-up sprint.',
          },
        ],
      },
      {
        id: 'dlg-p-i2-t3',
        partnerLine: 'Could you give me a rough ballpark on budget and turnaround for those three clips?',
        contextCue: 'Give a transparent ballpark range and offer to send a written breakdown by end of day.',
        options: [
          {
            text: 'Off the top of my head, roughly $1,200 to $1,500 and about five business days—I’ll email a clear written breakdown by 5:00 PM today.',
            quality: 'optimal',
            feedback: 'Transparent, idiomatic ("Off the top of my head"), and commits to a concrete written follow-up.',
            partnerReply: 'Perfect—that fits right within our Q3 creative budget. Please include storyboard timing too.',
          },
          {
            text: 'Maybe around one thousand three hundred dollars and one week. I will write later.',
            quality: 'acceptable',
            feedback: 'Giving a specific delivery time ("by 5:00 PM today") builds stronger client trust.',
            partnerReply: 'Sounds reasonable! Send over the details when you have a moment.',
          },
          {
            text: 'I don’t know yet, I’ll tell you whenever I calculate it.',
            quality: 'awkward',
            feedback: 'Clients love a rough range paired with a definite time for the formal quote.',
            partnerReply: 'No rush—just let me know by tomorrow morning so I can get finance sign-off.',
          },
        ],
      },
      {
        id: 'dlg-p-i2-t4',
        partnerLine: 'Awesome. Anything you still need from our side to keep Friday on track?',
        contextCue: 'Confirm you only need final approval on the hero copy by tomorrow noon.',
        options: [
          {
            text: 'Just final sign-off on the hero headline by noon tomorrow, and we’ll be completely set for Friday morning.',
            quality: 'optimal',
            feedback: 'Concise, clear next step with a crisp deadline.',
            partnerReply: 'Consider it done—I’ll approve that right after this call. Thanks for keeping everything so organized!',
          },
          {
            text: 'Please check the main title tomorrow morning so we can finish.',
            quality: 'acceptable',
            feedback: 'Clear! "Final sign-off on the hero headline by noon" sounds more executive.',
            partnerReply: 'Will do! I’ll send my approval before lunch tomorrow.',
          },
          {
            text: 'Nothing, I guess everything is fine.',
            quality: 'awkward',
            feedback: 'Always confirm open dependencies explicitly so last-minute bottlenecks don’t sneak up.',
            partnerReply: 'Great—ping me right away if you need copy sign-off before Friday.',
          },
        ],
      },
    ],
  },

  // ================= ADVANCED (C1–C2) =================
  {
    id: 'dlg-p-a1',
    title: 'Defending a Technical Trade-Off to Leadership',
    level: 'advanced',
    cefr: 'C1',
    setting: 'Quarterly Roadmap Review',
    partnerRole: 'VP of Product',
    goal: 'Explain why prioritizing offline stability over a flashy new feature protects retention, using data-backed diplomacy.',
    keyExpressions: [
      { expression: 'compound technical debt', meaning: 'accumulated shortcuts that slow down every future release' },
      { expression: 'de-risk the rollout', meaning: 'reduce the likelihood of failure before a wide launch' },
      { expression: 'measurable trade-off', meaning: 'clear comparison of what you gain versus what you postpone' },
    ],
    turns: [
      {
        id: 'dlg-p-a1-t1',
        partnerLine: 'Sales is eager to demo the social leaderboard next month. Why is engineering recommending we spend this sprint on offline sync reliability instead?',
        contextCue: 'Frame reliability in terms of customer retention and sales credibility rather than purely internal engineering preference.',
        options: [
          {
            text: 'I completely understand Sales’s excitement around leaderboards. The measurable trade-off is that 18% of support tickets right now stem from offline sync drops—fixing that first ensures our new features land on a rock-solid foundation.',
            quality: 'optimal',
            feedback: 'Executive-grade alignment: validates the business goal, cites concrete impact, and links engineering work directly to revenue trust.',
            partnerReply: 'Eighteen percent is higher than I realized. Are those tickets coming from our enterprise accounts too?',
          },
          {
            text: 'Because our sync code is fragile and we have too many support tickets right now.',
            quality: 'acceptable',
            feedback: 'True, though leading with alignment and quantifiable metrics persuades executives much more effectively.',
            partnerReply: 'Okay, how severe is the churn risk if we wait one more month?',
          },
          {
            text: 'Sales always asks for shiny features while ignoring real engineering work.',
            quality: 'awkward',
            feedback: 'Never frame cross-functional trade-offs as "us versus them". Anchor on shared customer outcomes.',
            partnerReply: 'Let’s keep the focus on customer impact rather than team friction—walk me through the numbers.',
          },
        ],
      },
      {
        id: 'dlg-p-a1-t2',
        partnerLine: 'If we defer the leaderboard by three weeks, what can we give Sales for next month’s enterprise summit?',
        contextCue: 'Offer a constructive middle ground: an interactive clickable preview while engineering finishes the sync upgrade.',
        options: [
          {
            text: 'We can ship a polished interactive preview for the summit booth while de-risking the core sync engine in parallel—so Sales has a compelling story without exposing customers to unstable code.',
            quality: 'optimal',
            feedback: 'Classic senior leadership move: turns a binary "yes/no" into a smart parallel path.',
            partnerReply: 'That’s a smart compromise. What is the exact definition of done for the sync overhaul?',
          },
          {
            text: 'Maybe Design can make a few slides or a mockup for Sales to show.',
            quality: 'acceptable',
            feedback: 'Good instinct; framing it as an "interactive preview" while "de-risking the core engine" sounds much stronger.',
            partnerReply: 'A clickable prototype could definitely bridge the gap for the booth.',
          },
          {
            text: 'Sales will just have to talk about stability instead of new features.',
            quality: 'awkward',
            feedback: 'Partnering to equip Sales for the summit builds cross-team credibility.',
            partnerReply: 'They still need something forward-looking on stage—let’s explore a lightweight preview.',
          },
        ],
      },
      {
        id: 'dlg-p-a1-t3',
        partnerLine: 'How will we verify that this three-week investment actually paid off before shifting back to feature velocity?',
        contextCue: 'State clear quantitative exit criteria (ticket reduction, sync latency, zero data-loss rate).',
        options: [
          {
            text: 'We’ve set three clear exit metrics: cutting sync-related tickets below 2%, keeping offline recovery under 400 milliseconds, and zero silent conflict losses across our staging soak tests.',
            quality: 'optimal',
            feedback: 'Crisp, auditable, and reassuring—leadership loves concrete exit criteria.',
            partnerReply: 'Crystal clear. If we hit those thresholds by the 18th, we roll straight into the leaderboard sprint.',
          },
          {
            text: 'We will monitor support tickets and check that users stop complaining about sync.',
            quality: 'acceptable',
            feedback: 'Specific target numbers make accountability feel much sharper.',
            partnerReply: 'Let’s put exact numeric targets in the sprint brief so everyone shares the same bar.',
          },
          {
            text: 'You’ll just feel that the app is way faster and cleaner.',
            quality: 'awkward',
            feedback: 'Executive roadmap reviews rely on measurable outcomes, not vague impressions.',
            partnerReply: 'Let’s pair that with concrete telemetry targets before we lock the sprint.',
          },
        ],
      },
      {
        id: 'dlg-p-a1-t4',
        partnerLine: 'Sounds like a disciplined plan. Can you share a one-page summary with Sales leadership before Thursday?',
        contextCue: 'Commit cleanly to the deliverable and offer to co-present the summit preview with Sales.',
        options: [
          {
            text: 'Absolutely—I’ll circulate a concise one-pager by tomorrow afternoon and sync with the Sales lead so the summit demo feels seamless.',
            quality: 'optimal',
            feedback: 'Proactive, concise, and closes the loop across teams.',
            partnerReply: 'Appreciate the clarity and ownership. Thanks for walking us through this!',
          },
          {
            text: 'Yes, I will write a summary document and send it before Thursday.',
            quality: 'acceptable',
            feedback: 'Clear commitment; offering to align directly with the Sales lead adds executive polish.',
            partnerReply: 'Great—copy me on that note so we stay aligned.',
          },
          {
            text: 'Sure, if I have time between bug fixes.',
            quality: 'awkward',
            feedback: 'Hedging a straightforward leadership commitment erodes confidence.',
            partnerReply: 'Please prioritize a short brief—even half a page will align everyone.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-p-a2',
    title: 'Moderating a Lively Conference Panel Q&A',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Main Auditorium Stage',
    partnerRole: 'Audience Member / Panelist',
    goal: 'Guide a rambling audience comment into a crisp question, bridge contrasting panel views gracefully, and close on time.',
    keyExpressions: [
      { expression: 'in the interest of time', meaning: 'polite moderator signal to keep remarks brief and on schedule' },
      { expression: 'distill that into a question', meaning: 'turn a long comment into a focused prompt for the panel' },
      { expression: 'building on that point', meaning: 'smooth transition connecting one speaker’s insight to the next' },
    ],
    turns: [
      {
        id: 'dlg-p-a2-t1',
        partnerLine: '(Audience mic) Well, back in 2014 my company tried something completely different, and actually I have three long stories about our regional offices...',
        contextCue: 'Interrupt warmly without embarrassment and invite them to state their core question concisely.',
        options: [
          {
            text: 'Thank you for sharing that context—in the interest of time so we can hear from more folks, could you distill that into a brief question for our panelists?',
            quality: 'optimal',
            feedback: 'Textbook graceful moderation: validates the speaker, cites fairness to the room, and steers smoothly.',
            partnerReply: 'Oh, of course! My core question is: how do small teams preserve writing clarity when scaling globally?',
          },
          {
            text: 'Sorry, we don’t have time for long stories. Please ask a short question now.',
            quality: 'acceptable',
            feedback: 'Effective, though slightly blunt on a live stage. Using "in the interest of time" preserves warmth.',
            partnerReply: 'Fair enough—I’ll get straight to the point: how can growing teams keep writing standards crisp?',
          },
          {
            text: 'Please stop talking and pass the microphone to someone else.',
            quality: 'awkward',
            feedback: 'Cutting off an audience member harshly creates awkwardness for the whole auditorium.',
            partnerReply: 'Alright, sorry—I just wanted to ask about keeping clarity across global teams.',
          },
        ],
      },
      {
        id: 'dlg-p-a2-t2',
        partnerLine: '(Panelist A) Honestly, style guides rarely work—teams only write clearly when leadership models concise memos every single week.',
        contextCue: 'Bridge smoothly to Panelist B, who previously advocated for lightweight peer-editing rituals.',
        options: [
          {
            text: 'That’s a compelling point about leadership modeling. Elena, building on that—how do your peer-editing rituals complement tone from the top?',
            quality: 'optimal',
            feedback: 'Weaves both panelists together seamlessly ("building on that") rather than creating artificial conflict.',
            partnerReply: 'Great bridge! Leadership sets the standard, while five-minute peer reviews make that standard feel safe and practical.',
          },
          {
            text: 'Elena, do you disagree with him? Tell us about your peer editing.',
            quality: 'acceptable',
            feedback: 'Works, though framing it as complementary ("how do your rituals complement...") elicits richer dialogue.',
            partnerReply: 'I actually agree with half of that—leadership matters, and peer editing turns ideals into daily habit.',
          },
          {
            text: 'Okay, next speaker, your turn to talk.',
            quality: 'awkward',
            feedback: 'Strong moderators synthesize threads between speakers instead of acting like a stopwatch.',
            partnerReply: 'Sure—I’d add that short peer reviews help new hires learn the house style quickly.',
          },
        ],
      },
      {
        id: 'dlg-p-a2-t3',
        partnerLine: '(Stage manager signals 2 minutes remaining while two panelists still want to chime in.)',
        contextCue: 'Invite one concise 30-second takeaway from each panelist to close strong and on time.',
        options: [
          {
            text: 'We have two minutes left—let’s do a quick lightning round: in one sentence, what is the single habit our audience should try Monday morning?',
            quality: 'optimal',
            feedback: 'Energetic, memorable, and gives every panelist an equal, high-value closing spotlight.',
            partnerReply: 'Read every important email aloud once before hitting send—your ear catches clutter your eyes miss!',
          },
          {
            text: 'Time is almost over, so everyone please say one quick final thing.',
            quality: 'acceptable',
            feedback: 'Giving a concrete prompt ("one habit to try Monday morning") produces much sharper closing lines.',
            partnerReply: 'Cut your opening paragraph in half—your real point usually starts in paragraph two.',
          },
          {
            text: 'Oh no, we ran out of time! Sorry everyone, we have to stop.',
            quality: 'awkward',
            feedback: 'Stay poised and intentional—a structured lightning round ends any panel on a high note.',
            partnerReply: 'Just one quick closing thought: clarity is kindness to your reader.',
          },
        ],
      },
      {
        id: 'dlg-p-a2-t4',
        partnerLine: '(The audience applauds as the panelists wrap up their final takeaways.)',
        contextCue: 'Thank the panelists and audience crisply and direct everyone to the hallway networking break.',
        options: [
          {
            text: 'Please join me in thanking our brilliant panelists for such candid insights—and let’s continue the conversation over coffee in the atrium!',
            quality: 'optimal',
            feedback: 'Poised, warm, and gives the audience clear closing energy and direction.',
            partnerReply: '(Warm applause fills the auditorium as attendees head smoothly into the break.)',
          },
          {
            text: 'Thank you panelists and audience. Coffee is outside now.',
            quality: 'acceptable',
            feedback: 'Clear and polite; "Please join me in thanking..." cues a strong round of applause.',
            partnerReply: '(Polite applause as the session concludes.)',
          },
          {
            text: 'Alright, we are done. Bye.',
            quality: 'awkward',
            feedback: 'Always acknowledge the panelists and guide the audience cleanly into what comes next.',
            partnerReply: '(Brief scattered applause as people check their schedules.)',
          },
        ],
      },
    ],
  },
];
