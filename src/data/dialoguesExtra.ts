import type { DialogueScenario } from '../types';

export const EXTRA_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ================= BEGINNER (A1–A2) =================
  {
    id: 'dlg-b5',
    title: 'At the Neighborhood Pharmacy',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Local Pharmacy Counter',
    partnerRole: 'Pharmacist',
    goal: 'Describe mild cold symptoms clearly, ask for a non-drowsy medicine, and confirm dosage instructions.',
    keyExpressions: [
      { expression: 'over-the-counter', meaning: 'Medicine you can buy directly without a doctor’s prescription.' },
      { expression: 'non-drowsy', meaning: 'Medicine that will not make you feel sleepy during the day.' },
      { expression: 'on an empty stomach', meaning: 'Taking medicine before eating any food.' },
    ],
    turns: [
      {
        id: 'dlg-b5-t1',
        partnerLine: 'Hello! How can I help you today?',
        contextCue: 'Explain that you have a sore throat and mild headache, and ask for something over-the-counter.',
        options: [
          {
            text: 'Hi! I have a sore throat and a mild headache. Could you recommend something over-the-counter?',
            quality: 'optimal',
            feedback: 'Clear, natural symptom description paired with a polite request.',
            partnerReply: 'I’m sorry to hear that. Do you also have a fever, or is it just the throat and headache?',
          },
          {
            text: 'Hello, my throat hurts and my head hurts. What medicine do you have?',
            quality: 'acceptable',
            feedback: 'Easy to understand; “a sore throat” and “over-the-counter” make it sound even more natural.',
            partnerReply: 'Got it. Have you had any fever or cough along with that?',
          },
          {
            text: 'Throat pain here. Give me strong pill.',
            quality: 'awkward',
            feedback: 'Use full polite sentences (“I have a sore throat. Could you recommend…?”) instead of commands.',
            partnerReply: 'Okay, let me find something gentle for a sore throat. Do you have a fever too?',
          },
        ],
      },
      {
        id: 'dlg-b5-t2',
        partnerLine: 'No fever? Good. Would you prefer throat lozenges, or a daytime cold tablet?',
        contextCue: 'Choose a daytime tablet and make sure it will not make you sleepy at work.',
        options: [
          {
            text: 'A daytime tablet would be great, as long as it’s non-drowsy—I still have to work this afternoon.',
            quality: 'optimal',
            feedback: 'Idiomatic and practical (“as long as it’s non-drowsy”).',
            partnerReply: 'This box right here is completely non-drowsy and works well for headaches and sore throats.',
          },
          {
            text: 'The daytime tablet, please. I don’t want to feel sleepy at work.',
            quality: 'acceptable',
            feedback: 'Very clear and polite.',
            partnerReply: 'Then I recommend this daytime formula—it won’t make you drowsy.',
          },
          {
            text: 'Tablet yes, no sleeping.',
            quality: 'awkward',
            feedback: 'Say “I’d prefer a non-drowsy tablet” or “I don’t want it to make me sleepy.”',
            partnerReply: 'Alright, I’ll grab the non-drowsy daytime tablets for you.',
          },
        ],
      },
      {
        id: 'dlg-b5-t3',
        partnerLine: 'Here you go. Do you have any questions about how to take it?',
        contextCue: 'Ask how many tablets to take and whether you should take them with food.',
        options: [
          {
            text: 'Yes—how often should I take them, and should I take them with food?',
            quality: 'optimal',
            feedback: 'Essential real-world pharmacy phrasing (“how often”, “with food”).',
            partnerReply: 'Take one tablet every six hours, ideally after a small snack rather than on an empty stomach.',
          },
          {
            text: 'How many per day, and before or after eating?',
            quality: 'acceptable',
            feedback: 'Clear and direct, though full question structure sounds smoother.',
            partnerReply: 'One tablet every six hours, and it’s best to take it with a little food.',
          },
          {
            text: 'Eating is necessary or not?',
            quality: 'awkward',
            feedback: 'Use “Should I take this with food?” for natural medical questions.',
            partnerReply: 'Yes, please take one tablet every six hours after eating something light.',
          },
        ],
      },
      {
        id: 'dlg-b5-t4',
        partnerLine: 'That comes to $9.40. Drink plenty of warm fluids and I hope you feel better soon!',
        contextCue: 'Thank the pharmacist warmly as you pay.',
        options: [
          {
            text: 'Thank you so much for your help! I’ll tap my card right here.',
            quality: 'optimal',
            feedback: 'Friendly, confident close.',
            partnerReply: 'All set—take care and get some rest tonight!',
          },
          {
            text: 'Thanks a lot. Here is my card.',
            quality: 'acceptable',
            feedback: 'Polite and completely natural.',
            partnerReply: 'You’re welcome—feel better soon!',
          },
          {
            text: 'Okay, I pay now.',
            quality: 'awkward',
            feedback: 'Remember to thank the pharmacist and use future/present phrasing like “I’ll pay by card.”',
            partnerReply: 'Go right ahead and tap your card—feel better!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-b6',
    title: 'Signing Up for a Public Library Card',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'City Library Information Desk',
    partnerRole: 'Librarian',
    goal: 'Apply for a library card, show proof of address, and ask about borrowing limits and e-books.',
    keyExpressions: [
      { expression: 'sign up for', meaning: 'Register officially for a membership, class, or service.' },
      { expression: 'proof of address', meaning: 'A bill, lease, or ID showing where you currently live.' },
      { expression: 'renew a book', meaning: 'Extend the borrowing time so you can keep a book longer.' },
    ],
    turns: [
      {
        id: 'dlg-b6-t1',
        partnerLine: 'Welcome to Central Library! What brings you in today?',
        contextCue: 'Say you just moved to the neighborhood and would like to sign up for a library card.',
        options: [
          {
            text: 'Hi! I just moved to the neighborhood and I’d like to sign up for a library card.',
            quality: 'optimal',
            feedback: 'Warm, natural opening using the phrasal verb “sign up for”.',
            partnerReply: 'Welcome to the area! Do you have a photo ID and something showing your local address?',
          },
          {
            text: 'Hello, I want to make a library card because I live here now.',
            quality: 'acceptable',
            feedback: 'Clear, though English speakers say “get/sign up for a card” rather than “make a card”.',
            partnerReply: 'We can get that started right away. Could I see your ID and proof of address?',
          },
          {
            text: 'Library card, please. New resident.',
            quality: 'awkward',
            feedback: 'Use a complete polite request like “I’d like to sign up for a library card.”',
            partnerReply: 'Sure—just show me a photo ID and your current address.',
          },
        ],
      },
      {
        id: 'dlg-b6-t2',
        partnerLine: 'Could I see a photo ID and a piece of proof of address, like a utility bill or lease?',
        contextCue: 'Hand over your ID and explain that your apartment lease is on your phone.',
        options: [
          {
            text: 'Here’s my ID. Is a digital copy of my apartment lease on my phone okay?',
            quality: 'optimal',
            feedback: 'Polite, idiomatic check (“Is a digital copy… okay?”).',
            partnerReply: 'A digital lease works perfectly—let me enter your details into the system.',
          },
          {
            text: 'Here is my ID. I have my lease PDF on my phone.',
            quality: 'acceptable',
            feedback: 'Clear and polite.',
            partnerReply: 'That’s totally fine—I can verify your address right from the screen.',
          },
          {
            text: 'Take ID. Phone has paper.',
            quality: 'awkward',
            feedback: 'Use “Here’s my ID” (not “Take”) and “I have a digital copy on my phone.”',
            partnerReply: 'Thanks—showing the digital lease on your phone is fine.',
          },
        ],
      },
      {
        id: 'dlg-b6-t3',
        partnerLine: 'All done—here’s your shiny new card! Would you like to know how borrowing works?',
        contextCue: 'Ask how many books you can check out and whether the card includes audiobooks.',
        options: [
          {
            text: 'Yes, please—how many books can I check out at once, and does this include audiobooks?',
            quality: 'optimal',
            feedback: '“Check out” is the exact natural library verb for borrowing books.',
            partnerReply: 'You can check out up to ten physical books for three weeks, and yes, you also get full access to our digital audiobook app.',
          },
          {
            text: 'How many books can I take home, and can I borrow audiobooks too?',
            quality: 'acceptable',
            feedback: 'Clear and friendly; “check out” or “borrow” both work nicely.',
            partnerReply: 'Up to ten books for three weeks, plus unlimited holds in our audiobook catalog.',
          },
          {
            text: 'How much books? Audio is free?',
            quality: 'awkward',
            feedback: 'Countable “books” uses “How many” (not “How much”), and ask “Are audiobooks included?”.',
            partnerReply: 'You can borrow up to ten books at a time, and audiobooks are free with your card.',
          },
        ],
      },
      {
        id: 'dlg-b6-t4',
        partnerLine: 'And if you need extra time, you can renew any book online as long as nobody else is waiting for it.',
        contextCue: 'Express appreciation and mention you’ll browse the fiction section.',
        options: [
          {
            text: 'That’s super helpful—thank you! I’m going to head upstairs and browse the fiction section.',
            quality: 'optimal',
            feedback: 'Natural, conversational closing (“browse the fiction section”).',
            partnerReply: 'Enjoy exploring! Just ask if you need help finding anything.',
          },
          {
            text: 'Thank you very much! I will look at the novels now.',
            quality: 'acceptable',
            feedback: 'Polite and easy to follow.',
            partnerReply: 'You’re welcome—fiction is right at the top of the stairs!',
          },
          {
            text: 'Good. I go now.',
            quality: 'awkward',
            feedback: 'Add a warm thank-you and use “I’ll head upstairs” or “I’m going to browse.”',
            partnerReply: 'Let us know if you need any help finding a book.',
          },
        ],
      },
    ],
  },

  // ================= INTERMEDIATE (B1–B2) =================
  {
    id: 'dlg-i5',
    title: 'Reporting an Urgent Apartment Repair',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Phone Call with Building Manager',
    partnerRole: 'Property Manager',
    goal: 'Report a leaking kitchen pipe calmly, describe steps already taken, and coordinate technician access.',
    keyExpressions: [
      { expression: 'slow leak', meaning: 'Water steadily dripping from a pipe or valve.' },
      { expression: 'shutoff valve', meaning: 'The handle that turns off water flow to a specific sink or room.' },
      { expression: 'window of time', meaning: 'A scheduled range of hours when a technician is expected to arrive.' },
    ],
    turns: [
      {
        id: 'dlg-i5-t1',
        partnerLine: 'Oakwood Apartments management, this is Sandra speaking. How can I help?',
        contextCue: 'Identify your unit and clearly report a leak under the kitchen sink.',
        options: [
          {
            text: 'Hi Sandra, this is Alex in Unit 4B. I’m calling because there’s a steady leak coming from the pipe under my kitchen sink.',
            quality: 'optimal',
            feedback: 'Immediate context (name + unit number + exact problem) saves time and sounds calm and fluent.',
            partnerReply: 'Thanks for calling right away, Alex. Is water pooling on the floor, or is it a slow drip?',
          },
          {
            text: 'Hello, I live in 4B and my kitchen pipe is leaking water.',
            quality: 'acceptable',
            feedback: 'Clear and gets the message across; adding your name makes phone calls smoother.',
            partnerReply: 'Okay, Unit 4B. How bad is the leak right now?',
          },
          {
            text: 'My sink is broken, you need to fix it immediately!',
            quality: 'awkward',
            feedback: 'Always give your unit number first and keep a cooperative tone even when urgent.',
            partnerReply: 'Which unit are you calling from, and is water actively flooding the kitchen?',
          },
        ],
      },
      {
        id: 'dlg-i5-t2',
        partnerLine: 'How heavy is the leak right now, and have you been able to contain it?',
        contextCue: 'Explain that you placed a bucket underneath and turned off the sink’s shutoff valve.',
        options: [
          {
            text: 'I put a bucket underneath and turned the shutoff valve under the sink, which slowed it down, though it’s still dripping slightly.',
            quality: 'optimal',
            feedback: 'Precise troubleshooting detail (“shutoff valve”, “slowed it down”) helps dispatch prioritize accurately.',
            partnerReply: 'Smart move turning the valve off. I can send our plumber over either late this afternoon or first thing tomorrow morning.',
          },
          {
            text: 'I put a bowl under it and closed the water handle, so the floor is dry for now.',
            quality: 'acceptable',
            feedback: 'Very clear practical summary.',
            partnerReply: 'Good thinking. Would late this afternoon work for our plumber to stop by?',
          },
          {
            text: 'Water is dripping, I didn’t touch anything because it’s not my job.',
            quality: 'awkward',
            feedback: 'Cooperative phrasing (“I’ve placed a bucket underneath to protect the cabinet”) gets faster, friendlier help.',
            partnerReply: 'Please place a pan underneath for now so the cabinet doesn’t warp—I’ll arrange a plumber.',
          },
        ],
      },
      {
        id: 'dlg-i5-t3',
        partnerLine: 'Our plumber has an opening between 3:00 and 5:00 PM today. Will someone be home to let him in?',
        contextCue: 'Say you’ll be in a meeting until 4:00, and ask if maintenance can use the spare key with permission.',
        options: [
          {
            text: 'I’ll be out at a client meeting until 4:00, so you have my permission to let him in with the spare key—could he text me when he finishes?',
            quality: 'optimal',
            feedback: 'Clear, proactive authorization paired with a polite follow-up request.',
            partnerReply: 'Absolutely. I’ll log your permission-to-enter note and have him message you once the pipe is sealed.',
          },
          {
            text: 'I won’t be home until 4:00, so it’s fine if he uses the building key.',
            quality: 'acceptable',
            feedback: 'Clear and helpful; confirming follow-up communication is a nice bonus.',
            partnerReply: 'Got it—I’ll note permission to enter and update you once it’s fixed.',
          },
          {
            text: 'No, I am busy. Come at 9 PM instead.',
            quality: 'awkward',
            feedback: 'Standard maintenance works during business hours—offer an alternative window or key permission politely.',
            partnerReply: 'Our plumber finishes at 5:30 PM, so we can either use the spare key today or book tomorrow morning.',
          },
        ],
      },
      {
        id: 'dlg-i5-t4',
        partnerLine: 'Everything is scheduled for this afternoon, and I’ll email you the work-order number in a moment.',
        contextCue: 'Thank Sandra and confirm she has your current mobile number.',
        options: [
          {
            text: 'Thanks so much for turning this around so quickly, Sandra. You still have my number ending in 4812, right?',
            quality: 'optimal',
            feedback: 'Warm appreciation (“turning this around so quickly”) plus a smart verification check.',
            partnerReply: 'Yep, ending in 4812 is right here on file. We’ll get that taken care of today!',
          },
          {
            text: 'Thank you for your help! Have a good afternoon.',
            quality: 'acceptable',
            feedback: 'Polite and clean sign-off.',
            partnerReply: 'You’re welcome—talk soon!',
          },
          {
            text: 'Okay, bye.',
            quality: 'awkward',
            feedback: 'Thanking someone after quick assistance maintains great rapport.',
            partnerReply: 'Bye now—we’ll message you once the plumber finishes.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-i6',
    title: 'Resolving a Billing Discrepancy Calmly',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Customer Support Phone Call',
    partnerRole: 'Billing Specialist',
    goal: 'Point out a duplicate charge with exact dates, ask for a refund timeline, and request written confirmation.',
    keyExpressions: [
      { expression: 'duplicate charge', meaning: 'Being billed twice by mistake for the exact same purchase.' },
      { expression: 'business days', meaning: 'Working weekdays (Monday–Friday), excluding weekends and holidays.' },
      { expression: 'reference number', meaning: 'A tracking code proving a support case or refund was logged.' },
    ],
    turns: [
      {
        id: 'dlg-i6-t1',
        partnerLine: 'Thanks for calling Northstar Internet billing support. My name is Devon—how can I assist you today?',
        contextCue: 'Explain politely that you noticed a duplicate charge on your latest monthly statement.',
        options: [
          {
            text: 'Hi Devon, I’m calling about my April statement—it looks like I was billed twice for the same monthly plan on April 3rd.',
            quality: 'optimal',
            feedback: 'Fact-based, calm, and immediately gives the billing month and exact date.',
            partnerReply: 'I’d be glad to look into that right away. Could you confirm your account number or email address?',
          },
          {
            text: 'Hello, I see two payments on my card from your company this month.',
            quality: 'acceptable',
            feedback: 'Clear enough to start, though giving the exact date upfront speeds up verification.',
            partnerReply: 'Let me pull up your billing history—what email address is on the account?',
          },
          {
            text: 'You stole money from my card twice! Refund me now.',
            quality: 'awkward',
            feedback: 'Accusatory language slows resolution; polite factual phrasing (“it looks like there’s a duplicate charge”) works far better.',
            partnerReply: 'I understand how frustrating a double charge is. Let me verify your account so we can fix it.',
          },
        ],
      },
      {
        id: 'dlg-i6-t2',
        partnerLine: 'I see the account now—yes, there are indeed two $49 charges on April 3rd due to a gateway retry. Would you prefer a credit toward next month or a refund back to your card?',
        contextCue: 'Choose a direct refund to your card and ask how many business days it will take.',
        options: [
          {
            text: 'I’d prefer a refund directly back to my card, please. Roughly how many business days does that take to show up?',
            quality: 'optimal',
            feedback: 'Crisp, polite, and anticipates the practical timeline question.',
            partnerReply: 'I’ve just issued the $49 refund to your Visa ending in 2094. It typically clears within three to five business days.',
          },
          {
            text: 'Please refund it to my card. When will I get the money?',
            quality: 'acceptable',
            feedback: 'Direct and clear; “how many business days” sounds more idiomatic in banking contexts.',
            partnerReply: 'Done—you should see the $49 back on your card in three to five business days.',
          },
          {
            text: 'Card money back today, not next month.',
            quality: 'awkward',
            feedback: 'Use complete polite phrasing like “I’d prefer a refund back to my card, please.”',
            partnerReply: 'Sure, I’ve submitted the refund to your card; banks usually take three to five business days to post it.',
          },
        ],
      },
      {
        id: 'dlg-i6-t3',
        partnerLine: 'I’ve also flagged the payment profile so the retry glitch won’t happen again next month.',
        contextCue: 'Ask for an email confirmation and a support reference number for your records.',
        options: [
          {
            text: 'I appreciate that. Could you also send an email confirmation with a reference number just for my records?',
            quality: 'optimal',
            feedback: 'Professional, polite phrasing (“just for my records”) sounds calm rather than distrustful.',
            partnerReply: 'Of course—the confirmation email is on its way, and your case reference number is NS-84219.',
          },
          {
            text: 'Can you email me a receipt or case number so I have proof?',
            quality: 'acceptable',
            feedback: 'Clear and sensible, though “for my records” sounds slightly warmer than “proof”.',
            partnerReply: 'Certainly—I just emailed your receipt under reference NS-84219.',
          },
          {
            text: 'Send me proof because I don’t trust phone calls.',
            quality: 'awkward',
            feedback: 'Ask neutrally for “an email confirmation for my records” to keep the call constructive.',
            partnerReply: 'I’ve sent a written confirmation email with reference number NS-84219.',
          },
        ],
      },
      {
        id: 'dlg-i6-t4',
        partnerLine: 'Is there anything else I can help you with on your account today?',
        contextCue: 'Confirm everything is resolved and thank Devon.',
        options: [
          {
            text: 'No, that covers everything—thanks for sorting that out so smoothly, Devon. Have a great day!',
            quality: 'optimal',
            feedback: 'Fluent, warm phrasal verb (“sorting that out”) and natural closing.',
            partnerReply: 'My pleasure! Thanks for calling and have a wonderful rest of your day.',
          },
          {
            text: 'No, that’s all. Thank you very much!',
            quality: 'acceptable',
            feedback: 'Polite and concise.',
            partnerReply: 'You’re welcome—take care!',
          },
          {
            text: 'Nothing else, goodbye.',
            quality: 'awkward',
            feedback: 'Adding a brief “thanks for your help” leaves a much better impression.',
            partnerReply: 'Alright, goodbye!',
          },
        ],
      },
    ],
  },

  // ================= ADVANCED (C1–C2) =================
  {
    id: 'dlg-a5',
    title: 'Defending a Product Budget Under Scrutiny',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Quarterly Finance Committee Review',
    partnerRole: 'Chief Financial Officer',
    goal: 'Justify an engineering reliability investment using ROI framing, address skepticism calmly, and propose a phased milestone.',
    keyExpressions: [
      { expression: 'false economy', meaning: 'A short-term cost cut that ends up costing far more later.' },
      { expression: 'phased rollout', meaning: 'Delivering a project in controlled stages with checkpoints.' },
      { expression: 'measurable upside', meaning: 'Concrete financial or operational gain that can be tracked.' },
    ],
    turns: [
      {
        id: 'dlg-a5-t1',
        partnerLine: 'Walk me through why we should approve $180K for infrastructure resilience this quarter when sales is asking for new customer-facing features.',
        contextCue: 'Acknowledge the growth priority first, then frame reliability as protecting revenue retention.',
        options: [
          {
            text: 'That’s a fair trade-off to scrutinize. Growth features only compound if existing accounts stay healthy—last quarter’s two outages cost us $140K in SLA credits and delayed three enterprise renewals.',
            quality: 'optimal',
            feedback: 'Executive-caliber framing: validates the CFO’s question, connects technical spend directly to revenue retention, and cites hard numbers.',
            partnerReply: 'Fair point on the renewal drag. Still, $180K is steep all at once—why can’t we patch the worst bottleneck for a third of that?',
          },
          {
            text: 'Reliability is important too because our recent outages made enterprise clients unhappy and slowed renewals.',
            quality: 'acceptable',
            feedback: 'Sensible argument, though quantifying SLA credits and renewal impact carries much more C1/C2 boardroom weight.',
            partnerReply: 'I understand clients weren’t thrilled, yet $180K is a big ask. Could a smaller patch cover us for now?',
          },
          {
            text: 'Sales always asks for shiny features while ignoring our servers—if you don’t fund this, everything will crash.',
            quality: 'awkward',
            feedback: 'Avoid cross-team blame or alarmism in finance reviews; anchor on business ROI and customer impact.',
            partnerReply: 'Let’s stay constructive—show me why a targeted fix wouldn’t address the risk at lower cost.',
          },
        ],
      },
      {
        id: 'dlg-a5-t2',
        partnerLine: 'Why not allocate $60K for a targeted hotfix now and revisit the full architecture overhaul in Q4?',
        contextCue: 'Explain why a quick patch is a false economy without sounding dismissive, and propose a gated phased option.',
        options: [
          {
            text: 'A standalone hotfix risks being a false economy—we’d spend $60K on throwaway work that still leaves our billing queue fragile. Instead, we could structure a phased rollout: $75K in Phase 1 to eliminate single points of failure, unlocking the remainder only once uptime hits 99.95%.',
            quality: 'optimal',
            feedback: 'Masterful negotiation: names the “false economy” risk clearly and gives finance governance via an outcome-gated Phase 1.',
            partnerReply: 'Now that’s a structure I can work with. What concrete metrics would we review at the 60-day checkpoint?',
          },
          {
            text: 'A quick patch won’t solve the real root cause, so maybe we can split the budget into two stages based on results.',
            quality: 'acceptable',
            feedback: 'Constructive compromise; naming exact numbers and the gate metric elevates it to C2 executive polish.',
            partnerReply: 'Splitting into two stages sounds reasonable—what metric would trigger stage two?',
          },
          {
            text: 'No, $60K is completely useless. Either approve the whole $180K or cancel the project.',
            quality: 'awkward',
            feedback: 'Ultimatums stall executive reviews; offer milestone-gated funding to align incentives.',
            partnerReply: 'All-or-nothing proposals rarely pass this committee. Think about how we can stage the spend.',
          },
        ],
      },
      {
        id: 'dlg-a5-t3',
        partnerLine: 'Spell out the exact 60-day checkpoint criteria so I can bring this to the board cleanly.',
        contextCue: 'Give two sharp, verifiable operational metrics and tie them back to support cost savings.',
        options: [
          {
            text: 'Two measurable criteria: zero Sev-1 incidents across peak billing runs and a 40% reduction in pager escalations—which also frees roughly 120 engineering hours a month back toward sales’ roadmap.',
            quality: 'optimal',
            feedback: 'Brilliant full-circle synthesis: links reliability directly back to accelerating the sales roadmap.',
            partnerReply: 'Tie-in to engineering capacity for sales makes this an easy sell upstairs. Put that one-pager in my inbox by Thursday.',
          },
          {
            text: 'We’ll measure zero major outages and fewer emergency support tickets over sixty days.',
            quality: 'acceptable',
            feedback: 'Clear and verifiable; connecting freed engineering hours to product velocity makes it even stronger.',
            partnerReply: 'Good—send me a brief summary with those targets by Thursday.',
          },
          {
            text: 'Everyone will just feel much safer deploying code.',
            quality: 'awkward',
            feedback: 'Finance committees need quantifiable KPIs, not subjective impressions.',
            partnerReply: 'I’ll need concrete numbers before signing off—draft two hard metrics by Thursday.',
          },
        ],
      },
      {
        id: 'dlg-a5-t4',
        partnerLine: 'Send me the gated one-pager by Thursday noon so I can include it in Friday’s board packet.',
        contextCue: 'Confirm delivery time concisely and thank the CFO for the constructive pushback.',
        options: [
          {
            text: 'You’ll have it before 11:00 AM Thursday with the full milestone table attached. Appreciate the pushback—staging it makes the plan sharper.',
            quality: 'optimal',
            feedback: 'Poised, confident C2 close that welcomes rigorous scrutiny gracefully.',
            partnerReply: 'Great working through it with you—look forward to reviewing Thursday.',
          },
          {
            text: 'Will do—I’ll email the one-pager by Thursday morning. Thanks for your time.',
            quality: 'acceptable',
            feedback: 'Crisp, dependable executive follow-through.',
            partnerReply: 'Sounds good—talk soon.',
          },
          {
            text: 'Okay, I’ll try to finish it whenever I can.',
            quality: 'awkward',
            feedback: 'Never hedge on a board-packet deadline; commit explicitly to a concrete delivery time.',
            partnerReply: 'It really needs to land before noon Thursday to make the packet.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-a6',
    title: 'Delivering Candid Cross-Cultural Feedback',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Private 1-on-1 Coaching Session',
    partnerRole: 'Senior Designer (Teammate)',
    goal: 'Address repeated missed handoffs with empathy and clarity, invite the teammate’s perspective, and agree on concrete habits.',
    keyExpressions: [
      { expression: 'flag early', meaning: 'Warn stakeholders as soon as a risk or delay appears.' },
      { expression: 'downstream impact', meaning: 'How a delay in one step affects everyone working later in the chain.' },
      { expression: 'working agreement', meaning: 'A shared set of practical communication habits a team commits to.' },
    ],
    turns: [
      {
        id: 'dlg-a6-t1',
        partnerLine: 'Hey! Thanks for grabbing time—did you want to review the onboarding screens together?',
        contextCue: 'Open warmly, signal you have candid feedback on handoff timing, and keep the tone supportive.',
        options: [
          {
            text: 'The screens themselves look sharp—actually, before we dive into pixels, I wanted to share some candid feedback about our handoff timing over the past two sprints so we can set you up for smoother launches.',
            quality: 'optimal',
            feedback: 'Textbook psychological safety + directness: affirms craft quality, names the exact topic, and frames intent constructively.',
            partnerReply: 'Oh—sure, I appreciate you bringing it up directly. What’s been getting bumpy?',
          },
          {
            text: 'Actually, I wanted to talk about the last two handoffs because they arrived later than planned.',
            quality: 'acceptable',
            feedback: 'Direct and respectful, though anchoring shared intent first lowers defensiveness.',
            partnerReply: 'Okay, let’s talk through it—what stood out to you?',
          },
          {
            text: 'No, your work is fine, well actually people are kind of complaining that you’re always late.',
            quality: 'awkward',
            feedback: 'Avoid vague third-party gossip (“people are complaining”) or absolutes (“always”); use specific observable examples.',
            partnerReply: 'Wait—who’s been complaining? I wish someone had told me sooner.',
          },
        ],
      },
      {
        id: 'dlg-a6-t2',
        partnerLine: 'Could you walk me through what felt bumpy from engineering’s side?',
        contextCue: 'Describe the specific behavior and downstream impact objectively, then invite their perspective.',
        options: [
          {
            text: 'In both sprints, final specs landed Thursday evening instead of Tuesday, which left engineering scrambling over the weekend to catch edge cases. I know you’re juggling two tracks right now—what’s been making Tuesday tough to hit?',
            quality: 'optimal',
            feedback: 'SBI (Situation-Behavior-Impact) executed cleanly, ending with genuine curiosity rather than accusation.',
            partnerReply: 'Honestly, I was waiting on legal copy sign-off and didn’t want to share half-baked files until every word was locked.',
          },
          {
            text: 'When files arrive on Thursday instead of Tuesday, engineers lose two days of testing. Why did it get delayed?',
            quality: 'acceptable',
            feedback: 'Clear and factual; softening “Why did it get delayed?” into “What’s been making Tuesday tough?” feels more collaborative.',
            partnerReply: 'I was waiting on final legal text because I didn’t want to hand over unfinished mocks.',
          },
          {
            text: 'You keep ignoring the Tuesday deadline and engineers hate working late.',
            quality: 'awkward',
            feedback: 'Focus on observable workflow impact instead of attributing intent (“keep ignoring”).',
            partnerReply: 'I wasn’t ignoring it—I was blocked waiting on legal text.',
          },
        ],
      },
      {
        id: 'dlg-a6-t3',
        partnerLine: 'Where I’ve worked before, sharing unfinished drafts early was seen as sloppy—so I held back until legal signed off.',
        contextCue: 'Validate that cultural norm warmly while proposing a lightweight working agreement for early visibility.',
        options: [
          {
            text: 'That makes complete sense—thanks for explaining that context. On this team, sharing an 80%-ready layout on Tuesday with a quick note flagging the pending legal text actually builds huge trust because engineers can start wiring layouts in parallel.',
            quality: 'optimal',
            feedback: 'High cultural intelligence: respects prior norms without judgment and reframes “early drafts” as collaborative leverage.',
            partnerReply: 'That reframing helps a lot. So if I post the locked layout Tuesday and tag placeholder copy clearly, that works for engineering?',
          },
          {
            text: 'I see why you waited. Here, it’s totally fine to share drafts on Tuesday as long as you mark what’s still waiting on legal.',
            quality: 'acceptable',
            feedback: 'Warm and reassuring.',
            partnerReply: 'Got it—I can definitely share the layout Tuesday and label the legal copy as pending.',
          },
          {
            text: 'Forget how your old company worked—just upload whatever you have.',
            quality: 'awkward',
            feedback: 'Dismissing someone’s background erodes trust; bridge norms explicitly instead.',
            partnerReply: 'Alright, I’ll upload drafts earlier next time.',
          },
        ],
      },
      {
        id: 'dlg-a6-t4',
        partnerLine: 'I’ll adopt that starting next sprint—layout Tuesday, flagged placeholders, and a quick heads-up if anything slips.',
        contextCue: 'Affirm the new working agreement and offer support on escalating legal bottlenecks.',
        options: [
          {
            text: 'Love that working agreement—and whenever legal reviews stall past Monday afternoon, ping me directly so I can help unblock them before Tuesday.',
            quality: 'optimal',
            feedback: 'Shared ownership at its best: reinforces the new habit and removes systemic friction.',
            partnerReply: 'Really appreciate both the candor and the backup—let’s take a quick look at those onboarding screens now!',
          },
          {
            text: 'Sounds great, and let me know if legal takes too long so I can follow up with them.',
            quality: 'acceptable',
            feedback: 'Supportive and clear.',
            partnerReply: 'Thanks—I’ll definitely loop you in early next time.',
          },
          {
            text: 'Good, make sure you don’t miss Tuesday again.',
            quality: 'awkward',
            feedback: 'Close coaching conversations on mutual commitment and support rather than a warning.',
            partnerReply: 'Understood—I’ll stick to Tuesday.',
          },
        ],
      },
    ],
  },
];
