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

  // ================= MASTER EXPANSION (A1–C2) =================
  {
    id: 'dlg-b7',
    title: 'Buying an Express Train Ticket',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Central Station Ticket Counter',
    partnerRole: 'Ticket Agent',
    goal: 'Buy a round-trip ticket, choose a quiet window seat, and check which platform the train departs from.',
    keyExpressions: [
      { expression: 'round-trip ticket', meaning: 'A ticket that covers both going to a destination and coming back.' },
      { expression: 'quiet carriage', meaning: 'A train car where passengers avoid phone calls and loud talk.' },
      { expression: 'depart from', meaning: 'Leave from a specific platform, gate, or station.' },
    ],
    turns: [
      {
        id: 'dlg-b7-t1',
        partnerLine: 'Good morning! Where are you traveling today?',
        contextCue: 'Ask politely for one round-trip ticket to Bristol leaving this morning.',
        options: [
          {
            text: 'Good morning! Could I get one round-trip ticket to Bristol for the next express train, please?',
            quality: 'optimal',
            feedback: 'Polite, complete request specifying both ticket type (“round-trip”) and train preference.',
            partnerReply: 'Certainly! The next express leaves at 10:20 AM. When will you be returning?',
          },
          {
            text: 'Hi, I need a ticket to Bristol and back today.',
            quality: 'acceptable',
            feedback: 'Clear and friendly; “round-trip ticket” (US) or “return ticket” (UK) sounds even more natural.',
            partnerReply: 'Sure thing! The 10:20 express has seats open—what time would you like to return?',
          },
          {
            text: 'Bristol ticket. Two ways. Fast train.',
            quality: 'awkward',
            feedback: 'Use a polite complete phrase like “Could I get a round-trip ticket to Bristol, please?”',
            partnerReply: 'Alright, one round-trip to Bristol on the 10:20 express. When are you coming back?',
          },
        ],
      },
      {
        id: 'dlg-b7-t2',
        partnerLine: 'Would you like an open return for tonight, and do you prefer a window or aisle seat?',
        contextCue: 'Choose an open return ticket and politely request a window seat in the quiet carriage.',
        options: [
          {
            text: 'An open return sounds great, and if there’s a window seat in the quiet carriage, I’d love that.',
            quality: 'optimal',
            feedback: 'Natural phrasing (“sounds great”, “I’d love that”) while answering both questions clearly.',
            partnerReply: 'You’re in luck—Seat 14A in Coach C is a quiet window seat. That comes to $38.',
          },
          {
            text: 'Yes, an open return please, and a window seat if possible.',
            quality: 'acceptable',
            feedback: 'Polite and easy to understand.',
            partnerReply: 'Got it! Seat 14A by the window is yours—that will be $38.',
          },
          {
            text: 'Give me open ticket and window.',
            quality: 'awkward',
            feedback: 'Avoid “Give me” at service counters; “I’d like… please” sounds far warmer.',
            partnerReply: 'Sure—Seat 14A by the window, $38 total.',
          },
        ],
      },
      {
        id: 'dlg-b7-t3',
        partnerLine: 'That comes to $38. Will you be paying by card or cash?',
        contextCue: 'Say you will pay by contactless card and ask which platform the 10:20 train leaves from.',
        options: [
          {
            text: 'By card, please. Also, do you know which platform the 10:20 express departs from?',
            quality: 'optimal',
            feedback: 'Smooth transition (“Also, do you know…”) with accurate indirect question order.',
            partnerReply: 'Just tap right here. It departs from Platform 4, just past the coffee stand.',
          },
          {
            text: 'Card please. Which platform is the train on?',
            quality: 'acceptable',
            feedback: 'Clear and polite.',
            partnerReply: 'Tap your card here—you’ll want Platform 4 right past the café.',
          },
          {
            text: 'Card. Where train?',
            quality: 'awkward',
            feedback: 'Ask a full question: “Which platform does the train depart from?”',
            partnerReply: 'Please tap here. Your train leaves from Platform 4.',
          },
        ],
      },
      {
        id: 'dlg-b7-t4',
        partnerLine: 'Here are both your tickets and your receipt. Boarding starts in ten minutes at Platform 4!',
        contextCue: 'Thank the agent warmly and wish them a nice morning.',
        options: [
          {
            text: 'Thank you so much for your help—have a wonderful morning!',
            quality: 'optimal',
            feedback: 'Warm, natural everyday sign-off.',
            partnerReply: 'You’re very welcome—enjoy your trip to Bristol!',
          },
          {
            text: 'Thanks a lot! Goodbye.',
            quality: 'acceptable',
            feedback: 'Friendly and concise.',
            partnerReply: 'Have a safe trip!',
          },
          {
            text: 'Okay.',
            quality: 'awkward',
            feedback: 'A quick “Thank you!” always completes a polite service interaction.',
            partnerReply: 'Safe travels—Platform 4 is straight ahead.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-b8',
    title: 'Exchanging a Sweater at a Shop',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Neighborhood Clothing Store',
    partnerRole: 'Sales Associate',
    goal: 'Explain why you are returning a sweater, ask to swap it for a larger size, and confirm the receipt.',
    keyExpressions: [
      { expression: 'exchange it for', meaning: 'Trade an item you bought for a different size, color, or product.' },
      { expression: 'a size up', meaning: 'One size larger than the one you currently have.' },
      { expression: 'in stock', meaning: 'Currently available at the store to buy or swap.' },
    ],
    turns: [
      {
        id: 'dlg-b8-t1',
        partnerLine: 'Hi there! Welcome in—how can I help you today?',
        contextCue: 'Explain politely that you bought this sweater yesterday, it runs small, and you’d like to exchange it.',
        options: [
          {
            text: 'Hi! I bought this wool sweater here yesterday, and it’s a bit tight—could I exchange it for a size up?',
            quality: 'optimal',
            feedback: 'Clear, idiomatic (“a bit tight”, “a size up”), and politely phrased.',
            partnerReply: 'Of course! Do you happen to have the receipt and are the tags still attached?',
          },
          {
            text: 'Hello, I want to change this sweater because it is too small for me.',
            quality: 'acceptable',
            feedback: 'Easy to understand; “exchange” is more idiomatic than “change” in retail English.',
            partnerReply: 'No problem at all—do you have your receipt with you?',
          },
          {
            text: 'This sweater is bad size. Take it back.',
            quality: 'awkward',
            feedback: 'Use polite phrasing like “Could I exchange this for a larger size, please?”',
            partnerReply: 'We can certainly swap sizes if you have the receipt.',
          },
        ],
      },
      {
        id: 'dlg-b8-t2',
        partnerLine: 'Great, the receipt looks fine. You currently have a Medium in navy—let me check if we have a Large in stock.',
        contextCue: 'Thank them and mention that forest green would also work if navy is sold out.',
        options: [
          {
            text: 'Thanks so much! If navy is out of stock in a Large, forest green would work great too.',
            quality: 'optimal',
            feedback: 'Helpful flexibility paired with natural shopping vocabulary (“out of stock”).',
            partnerReply: 'Good news—we actually have one Large left in navy right behind the counter!',
          },
          {
            text: 'Thank you. If you don’t have navy, green is okay too.',
            quality: 'acceptable',
            feedback: 'Clear and polite.',
            partnerReply: 'Actually, we do have one navy Large left! Let me grab it for you.',
          },
          {
            text: 'Hurry up and check green too.',
            quality: 'awkward',
            feedback: 'Avoid rushing staff—keep requests friendly and patient.',
            partnerReply: 'One moment please—looks like we do have a Large in navy.',
          },
        ],
      },
      {
        id: 'dlg-b8-t3',
        partnerLine: 'Here is the Large in navy. Would you like to try it on quickly before I print the exchange slip?',
        contextCue: 'Say yes—you’d love to try it on quickly—and ask where the fitting rooms are.',
        options: [
          {
            text: 'Yes, I’d love to check the fit quickly—where are your fitting rooms?',
            quality: 'optimal',
            feedback: 'Natural retail phrase (“check the fit”, “fitting rooms”).',
            partnerReply: 'Right around the corner on the left—take your time!',
          },
          {
            text: 'Yes please, where can I try it on?',
            quality: 'acceptable',
            feedback: 'Clear and polite.',
            partnerReply: 'Our changing rooms are just around the corner to your left.',
          },
          {
            text: 'Yes. Show me mirror room.',
            quality: 'awkward',
            feedback: 'In English stores, say “fitting rooms” or “changing rooms”.',
            partnerReply: 'The fitting rooms are right over there on the left.',
          },
        ],
      },
      {
        id: 'dlg-b8-t4',
        partnerLine: 'How did the Large feel? Here is your updated receipt if you’re happy with it.',
        contextCue: 'Say it fits much better and thank the associate warmly.',
        options: [
          {
            text: 'The Large fits so much better—thanks for making the exchange so easy!',
            quality: 'optimal',
            feedback: 'Warm, specific gratitude that ends the visit on a bright note.',
            partnerReply: 'So glad it fits well! Enjoy the sweater and have a great rest of your day.',
          },
          {
            text: 'It fits nicely, thank you very much!',
            quality: 'acceptable',
            feedback: 'Polite and natural.',
            partnerReply: 'You’re welcome—enjoy your new sweater!',
          },
          {
            text: 'It is fine. Give me the bag.',
            quality: 'awkward',
            feedback: 'Replace “Give me” with a warm “Thank you so much!”',
            partnerReply: 'Here’s your bag—take care!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-i7',
    title: 'Proposing a Flexible Hybrid Schedule',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Quarterly Check-In with Your Manager',
    partnerRole: 'Team Manager',
    goal: 'Propose working remotely two days a week, address team-collaboration concerns proactively, and suggest a trial period.',
    keyExpressions: [
      { expression: 'deep-focus work', meaning: 'Demanding tasks that require long stretches without interruption.' },
      { expression: 'core collaboration hours', meaning: 'Shared hours when everyone is online and reachable together.' },
      { expression: 'trial period', meaning: 'A temporary test run to verify whether a new arrangement works well.' },
    ],
    turns: [
      {
        id: 'dlg-i7-t1',
        partnerLine: 'Your Q2 deliverables were super steady—before we wrap up, is there anything you’d like to raise about your workflow?',
        contextCue: 'Bring up your idea to work remotely on Tuesdays and Thursdays while staying in-office three days for team sessions.',
        options: [
          {
            text: 'Thanks—I’m glad Q2 went smoothly. Actually, I’d love to discuss trying a hybrid rhythm: coming into the office Monday, Wednesday, and Friday for team sessions, and working from home Tuesday and Thursday for deep-focus writing.',
            quality: 'optimal',
            feedback: 'Constructive framing: ties the request directly to productivity (“deep-focus writing”) and keeps collaborative in-office days clear.',
            partnerReply: 'Interesting idea. My main question is how we’d handle quick ad-hoc questions from the design team on Tuesdays.',
          },
          {
            text: 'Yes, I was hoping to work from home two days a week so I can save commute time and concentrate better.',
            quality: 'acceptable',
            feedback: 'Clear and honest, though emphasizing team benefits alongside personal focus makes proposals easier to approve.',
            partnerReply: 'I understand the commute factor—how would we make sure design handoffs don’t slow down on your remote days?',
          },
          {
            text: 'Honestly, the office is way too noisy and I’m tired of commuting every day, so I want to stay home twice a week.',
            quality: 'awkward',
            feedback: 'Frame schedule proposals around mutual output and collaboration rather than complaints.',
            partnerReply: 'Let’s look at how a schedule change would affect the rest of the team first.',
          },
        ],
      },
      {
        id: 'dlg-i7-t2',
        partnerLine: 'How would we make sure quick design questions don’t stall while you’re working remotely on Tuesdays and Thursdays?',
        contextCue: 'Offer clear core collaboration hours, fast chat response times, and a short 10-minute video huddle if needed.',
        options: [
          {
            text: 'I’d stay fully available on team chat during core collaboration hours from 9:30 to 4:00, keep a 15-minute afternoon slot open for quick video huddles, and front-load any in-person whiteboard reviews on Mondays and Wednesdays.',
            quality: 'optimal',
            feedback: 'Thoughtful, concrete safeguards that directly neutralize the manager’s concern.',
            partnerReply: 'That’s well thought out. What if we test it first before making it permanent?',
          },
          {
            text: 'I’ll stay online on chat all day and answer video calls whenever someone needs me.',
            quality: 'acceptable',
            feedback: 'Reassuring; specifying core hours and batching whiteboard sessions makes the plan even stronger.',
            partnerReply: 'Okay, staying reachable helps. Would you be open to testing this for a month first?',
          },
          {
            text: 'They can just wait until Wednesday to ask me in person.',
            quality: 'awkward',
            feedback: 'Delaying teammates by 24 hours makes remote flexibility harder to justify.',
            partnerReply: 'Waiting a full day could block a sprint—we’d need reliable remote check-ins.',
          },
        ],
      },
      {
        id: 'dlg-i7-t3',
        partnerLine: 'Would you be comfortable treating this as a 30-day trial period and reviewing how it feels for both you and the team?',
        contextCue: 'Enthusiastically welcome the 30-day trial and suggest two clear things to check at the end of the month.',
        options: [
          {
            text: 'A 30-day trial sounds completely fair. At the end of the month, we can check both my sprint turnaround times and quick feedback from design to make sure communication stayed seamless.',
            quality: 'optimal',
            feedback: 'Collaborative B2+ professionalism: embraces accountability and proposes objective check-in criteria.',
            partnerReply: 'Love that approach. Let’s start next Tuesday and put a 15-minute review on the calendar for four weeks out.',
          },
          {
            text: 'Yes, a 30-day trial works for me—we can review how it went after a month.',
            quality: 'acceptable',
            feedback: 'Positive and agreeable.',
            partnerReply: 'Great, let’s kick off next Tuesday and check back in four weeks.',
          },
          {
            text: 'Why do we need a trial if I already did well in Q2?',
            quality: 'awkward',
            feedback: 'Trial periods lower risk for managers and usually make approval far easier—welcome them warmly.',
            partnerReply: 'A short trial just lets us adjust any team friction early—let’s start next week.',
          },
        ],
      },
      {
        id: 'dlg-i7-t4',
        partnerLine: 'Great—I’ll note the trial start date for next Tuesday and send a quick calendar invite for our 30-day check-in.',
        contextCue: 'Thank your manager for being open-minded and say you’ll share your remote availability note with the team Monday.',
        options: [
          {
            text: 'Really appreciate your openness to testing this. I’ll post a quick note in the team channel Monday morning so everyone knows my Tuesday/Thursday huddle window.',
            quality: 'optimal',
            feedback: 'Proactive team communication shows strong ownership.',
            partnerReply: 'Perfect—thanks for being proactive about looping everyone in!',
          },
          {
            text: 'Thank you for agreeing! I’ll let the team know on Monday.',
            quality: 'acceptable',
            feedback: 'Clear and appreciative.',
            partnerReply: 'Sounds good—have a great rest of your week!',
          },
          {
            text: 'Cool, see you Monday.',
            quality: 'awkward',
            feedback: 'Thanking your manager explicitly for flexibility builds lasting goodwill.',
            partnerReply: 'See you Monday—don’t forget to update the team channel.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-i8',
    title: 'Describing Symptoms at a Walk-In Clinic',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Neighborhood Medical Clinic',
    partnerRole: 'Nurse Practitioner',
    goal: 'Describe your symptoms, timeline, and allergies accurately, and confirm dosage instructions clearly.',
    keyExpressions: [
      { expression: 'on and off', meaning: 'Happening intermittently—stopping for a while and then starting again.' },
      { expression: 'mild fever', meaning: 'A slightly elevated body temperature, not dangerously high.' },
      { expression: 'on an empty stomach', meaning: 'Without having eaten food beforehand.' },
    ],
    turns: [
      {
        id: 'dlg-i8-t1',
        partnerLine: 'Hello! Come on in and have a seat. What brings you into the clinic today?',
        contextCue: 'Explain clearly that you’ve had a dry cough and mild fever on and off since Tuesday evening.',
        options: [
          {
            text: 'Hi—since Tuesday evening I’ve had a persistent dry cough, a sore throat, and a mild fever that comes and goes on and off.',
            quality: 'optimal',
            feedback: 'Clear, structured clinical summary giving exact onset (“since Tuesday evening”) and symptom details.',
            partnerReply: 'Thanks for laying that out clearly. Have you had any shortness of breath, and have you taken anything for the fever yet?',
          },
          {
            text: 'Hello, I have been coughing and feeling hot since Tuesday night.',
            quality: 'acceptable',
            feedback: 'Understandable; naming “dry cough” and “mild fever” helps clinicians triage faster.',
            partnerReply: 'Got it—any trouble breathing, and have you tried any medicine so far?',
          },
          {
            text: 'I feel terrible. Give me strong antibiotics please.',
            quality: 'awkward',
            feedback: 'Describe your specific symptoms and onset first so the clinician can recommend the right treatment.',
            partnerReply: 'Let’s check your symptoms carefully first before deciding what treatment fits best.',
          },
        ],
      },
      {
        id: 'dlg-i8-t2',
        partnerLine: 'Any shortness of breath or chest tightness, and do you have any medication allergies we should note?',
        contextCue: 'Say your breathing feels normal, you only took ibuprofen yesterday, and you are allergic to penicillin.',
        options: [
          {
            text: 'No shortness of breath or chest tightness, thankfully. I took one ibuprofen last night, and I should mention I’m allergic to penicillin.',
            quality: 'optimal',
            feedback: 'Thorough, calm, and highlights the crucial allergy clearly.',
            partnerReply: 'Very glad you flagged penicillin—I’ll highlight that in your chart. Let me listen to your lungs and check your throat.',
          },
          {
            text: 'My breathing is okay. I took ibuprofen yesterday, and I cannot take penicillin.',
            quality: 'acceptable',
            feedback: 'Clear and safe communication.',
            partnerReply: 'Noted on the penicillin allergy—let me listen to your chest quickly.',
          },
          {
            text: 'No breathing problem. I don’t remember my allergies.',
            quality: 'awkward',
            feedback: 'Always share known drug allergies explicitly during medical visits.',
            partnerReply: 'Let’s double-check your clinic record for any allergies before prescribing anything.',
          },
        ],
      },
      {
        id: 'dlg-i8-t3',
        partnerLine: 'Your lungs sound completely clear—it looks like a mild viral throat infection, so antibiotics aren’t needed. I’m recommending a soothing lozenge and an anti-inflammatory tablet twice a day for four days.',
        contextCue: 'Ask whether the tablets should be taken with food and what signs would mean you should return.',
        options: [
          {
            text: 'That’s a relief to hear. Should I take those tablets with meals rather than on an empty stomach, and what symptoms would mean I should come back?',
            quality: 'optimal',
            feedback: 'Smart patient communication: checks safe administration and red-flag return criteria.',
            partnerReply: 'Always take them with food and plenty of water. If your fever climbs above 38.5°C or doesn’t ease after four days, come right back in.',
          },
          {
            text: 'Okay, do I take the medicine with food? And when should I come back if I’m not better?',
            quality: 'acceptable',
            feedback: 'Clear, sensible follow-up questions.',
            partnerReply: 'Take them with meals, and return if the fever rises or lingers past four days.',
          },
          {
            text: 'Are you sure I don’t need antibiotics? I want to recover by tomorrow.',
            quality: 'awkward',
            feedback: 'Antibiotics don’t treat viral infections—ask about recovery timeline and self-care instead.',
            partnerReply: 'Antibiotics won’t help a virus, but rest, fluids, and taking these tablets with food should help within a few days.',
          },
        ],
      },
      {
        id: 'dlg-i8-t4',
        partnerLine: 'I’ve printed your care summary and dosage schedule right here. Any other questions before you head home to rest?',
        contextCue: 'Confirm the plan briefly and thank the nurse practitioner.',
        options: [
          {
            text: 'Everything is crystal clear—tablets with meals, plenty of fluids, and I’ll come back if the fever worsens. Thanks so much for taking such good care of me!',
            quality: 'optimal',
            feedback: 'Teach-back confirmation ensures zero dosage confusion while ending warmly.',
            partnerReply: 'You’ve got it down perfectly—get some good rest and feel better soon!',
          },
          {
            text: 'No more questions—thank you very much for your help!',
            quality: 'acceptable',
            feedback: 'Polite and appreciative.',
            partnerReply: 'You’re welcome—take good care and rest up!',
          },
          {
            text: 'No, bye.',
            quality: 'awkward',
            feedback: 'A brief thank-you acknowledges the clinician’s care politely.',
            partnerReply: 'Take care and get plenty of rest.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-a7',
    title: 'Moderating a Contentious Architecture Review',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Principal Engineering Design Review',
    partnerRole: 'Staff Architect (Disagreeing Peer)',
    goal: 'De-escalate a heated technical disagreement, surface the underlying trade-offs neutrally, and drive toward a reversible decision.',
    keyExpressions: [
      { expression: 'steel-man an argument', meaning: 'Restate an opposing view in its strongest, fairest possible form before evaluating it.' },
      { expression: 'one-way vs. two-way door', meaning: 'Distinguishing irreversible high-stakes choices from easily reversible experiments.' },
      { expression: 'time-boxed spike', meaning: 'A strictly limited short investigation to gather concrete data before committing.' },
    ],
    turns: [
      {
        id: 'dlg-a7-t1',
        partnerLine: 'With respect, adopting an event-driven queue for a workflow this small is pure over-engineering—we’ll spend three months debugging retries instead of shipping.',
        contextCue: 'De-escalate calmly, steel-man their concern about operational complexity, and invite the hidden constraint onto the table.',
        options: [
          {
            text: 'I want to steel-man that concern because it’s vital: adding a distributed queue carries real operational drag if our volume stays modest. Before we dismiss it or commit to it, let’s align on whether Q4 partner webhooks will actually exceed what a simple relational job table can handle.',
            quality: 'optimal',
            feedback: 'High-trust C2 facilitation: validates the complexity risk fairly and reframes the debate around concrete load thresholds.',
            partnerReply: 'Fair enough—if Q4 traffic really jumps tenfold, a naive table could lock up. I just haven’t seen numbers proving we’ll hit that scale this year.',
          },
          {
            text: 'I see why you worry about retry complexity, so maybe we should check our Q4 traffic estimates before choosing.',
            quality: 'acceptable',
            feedback: 'Constructive and calm; framing the explicit trade-off between a relational job table and a queue sharpens the discussion.',
            partnerReply: 'Right—without hard Q4 volume numbers, a full queue feels premature.',
          },
          {
            text: 'You’re being shortsighted—if we don’t build the queue today, the whole platform will fall apart in Q4.',
            quality: 'awkward',
            feedback: 'Dismissing a peer’s caution as “shortsighted” polarizes design reviews; anchor on verifiable traffic assumptions.',
            partnerReply: 'Calling caution shortsighted doesn’t give us data—show me where the database actually breaks.',
          },
        ],
      },
      {
        id: 'dlg-a7-t2',
        partnerLine: 'Show me where a tuned PostgreSQL queue actually breaks—otherwise we’re paying a steep complexity tax for hypothetical scale.',
        contextCue: 'Acknowledge that point and propose a 3-day time-boxed load spike with clear pass/fail criteria.',
        options: [
          {
            text: 'You’re right that we shouldn’t pay a complexity tax on guesswork. What if we treat this as a two-way door and run a three-day time-boxed spike benchmarking PostgreSQL at 5× projected peak load? If p99 latency stays under 80ms, we stay simple; if locks degrade, we have hard proof for a dedicated broker.',
            quality: 'optimal',
            feedback: 'Decisive, empirical leadership: converts an opinion deadlock into a fast, pre-agreed benchmark.',
            partnerReply: 'Now that’s engineering I can get behind—a three-day benchmark with an 80ms p99 bar settles it objectively.',
          },
          {
            text: 'Good point—let’s test PostgreSQL under heavy load for a few days so we can decide based on real numbers.',
            quality: 'acceptable',
            feedback: 'Sensible evidence-based step; defining exact pass/fail thresholds upfront prevents endless re-debating.',
            partnerReply: 'Agreed—let’s define the exact latency threshold before running the test.',
          },
          {
            text: 'We don’t have time to benchmark; let’s just vote right now and move on.',
            quality: 'awkward',
            feedback: 'Majority voting on untested infrastructure assumptions leaves lingering technical debt and resentment.',
            partnerReply: 'Voting without data just guesses—a brief benchmark will save us far more time.',
          },
        ],
      },
      {
        id: 'dlg-a7-t3',
        partnerLine: 'Who’s owning the spike, and how do we make sure the rest of the product team isn’t blocked while we run it?',
        contextCue: 'Clarify that the feature team can code against a clean storage interface in parallel while two engineers run the benchmark.',
        options: [
          {
            text: 'Maya and I can pair on the benchmark and publish findings by Thursday at 3:00. Meanwhile, if we freeze the narrow queue interface today, the feature squad can build end-to-end tests in parallel without losing a single sprint hour.',
            quality: 'optimal',
            feedback: 'Executive technical clarity: names owners, deadline, and an interface boundary that unblocks parallel work.',
            partnerReply: 'Freezing the interface today is smart—count me in to review the benchmark harness before you run it.',
          },
          {
            text: 'I can run the benchmark by Thursday while the product team works on the frontend and interface.',
            quality: 'acceptable',
            feedback: 'Clear ownership and timeline.',
            partnerReply: 'Sounds solid—send me the benchmark setup so I can sanity-check the load profile.',
          },
          {
            text: 'Everyone can just pause sprint tasks until Thursday afternoon.',
            quality: 'awkward',
            feedback: 'Never halt a whole squad when a thin abstraction interface allows parallel progress.',
            partnerReply: 'Pausing the whole team is too expensive—let’s define the interface so they keep moving.',
          },
        ],
      },
      {
        id: 'dlg-a7-t4',
        partnerLine: 'Send me the benchmark harness link this afternoon and I’ll add the realistic burst-traffic scenarios.',
        contextCue: 'Welcome their collaboration and summarize the agreed next steps crisply.',
        options: [
          {
            text: 'Appreciate you stress-testing the burst scenarios—I’ll drop the repo link by 2:00 PM and circulate a one-page decision record right after Thursday’s run.',
            quality: 'optimal',
            feedback: 'Turns an earlier adversary into a co-owner of the solution and closes with crisp written follow-through.',
            partnerReply: 'Sounds like a plan—glad we landed on an objective bar.',
          },
          {
            text: 'Will do—I’ll send the link this afternoon and share results Thursday.',
            quality: 'acceptable',
            feedback: 'Clean, dependable close.',
            partnerReply: 'Great, talk this afternoon.',
          },
          {
            text: 'Okay, hopefully your burst scenarios prove me right.',
            quality: 'awkward',
            feedback: 'Keep technical investigations ego-free—the goal is finding the best system, not “winning”.',
            partnerReply: 'Let’s let the p99 numbers speak for themselves.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-a8',
    title: 'Pitching a Cross-Border Partnership to a Board',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'International Advisory Board Session',
    partnerRole: 'Board Chair',
    goal: 'Articulate strategic synergy concisely, address regulatory and cultural risks candidly, and secure approval for a scoped pilot.',
    keyExpressions: [
      { expression: 'asymmetric upside', meaning: 'A deal structure where potential gains far outweigh the capped downside risk.' },
      { expression: 'regulatory alignment', meaning: 'Ensuring legal, privacy, and compliance frameworks match across jurisdictions.' },
      { expression: 'exit ramp', meaning: 'A clear pre-agreed clause allowing either partner to unwind a pilot cleanly.' },
    ],
    turns: [
      {
        id: 'dlg-a8-t1',
        partnerLine: 'We’ve reviewed your memo on partnering with NordRail Digital. In ninety seconds, why is this partnership strategically superior to building our own European distribution channel?',
        contextCue: 'Deliver a crisp executive thesis contrasting build-time and trust against immediate distribution synergy.',
        options: [
          {
            text: 'Two reasons: speed to trust and asymmetric upside. Building local enterprise credibility across DACH and the Nordics from scratch would take at least twenty-four months and significant fixed headcount; NordRail already holds trusted relationships with forty-two municipal operators and lacks our offline analytics layer—so we complement rather than compete.',
            quality: 'optimal',
            feedback: 'Boardroom C2 precision: structured (“Two reasons”), quantified (“24 months”, “42 operators”), and emphasizes mutual complementarity.',
            partnerReply: 'Crisp thesis. What worries me is cross-border data residency—how exposed are we if European privacy audits tighten next year?',
          },
          {
            text: 'Building our own European sales team would take two years, whereas NordRail already knows forty municipal clients who need our analytics.',
            quality: 'acceptable',
            feedback: 'Clear and direct; framing complementarity (“complement rather than compete”) adds strong strategic depth.',
            partnerReply: 'Speed makes sense, yet cross-border privacy compliance is no small hurdle—how are you handling data residency?',
          },
          {
            text: 'Honestly, Europe is huge and we’d be crazy to miss out on working with such a famous rail brand.',
            quality: 'awkward',
            feedback: 'Boards expect structured strategic logic and downside analysis, never hype or FOMO.',
            partnerReply: 'Brand appeal alone isn’t a strategy—walk me through the compliance and data-residency risks.',
          },
        ],
      },
      {
        id: 'dlg-a8-t2',
        partnerLine: 'Cross-border data residency and procurement rules have derailed stronger partnerships than this. How have you ring-fenced regulatory risk?',
        contextCue: 'Address data residency directly with architectural guarantees and confirm local legal counsel has already reviewed the draft.',
        options: [
          {
            text: 'We treated regulatory alignment as a Day-1 design constraint rather than an afterthought. All telemetry remains strictly local within EU-hosted regional clusters with zero personal rider data ever leaving the jurisdiction, and our Frankfurt privacy counsel has already signed off on the standard data-processing addendum.',
            quality: 'optimal',
            feedback: 'Inspires immediate board confidence: concrete architectural safeguards + external legal sign-off.',
            partnerReply: 'Knowing Frankfurt counsel has already reviewed the DPA lowers my blood pressure considerably. What if cultural or sales execution still underperforms?',
          },
          {
            text: 'We plan to host European data inside the EU without personal user records, and our lawyers reviewed the privacy terms.',
            quality: 'acceptable',
            feedback: 'Accurate and reassuring; citing specific counsel sign-off and “Day-1 constraint” elevates board authority.',
            partnerReply: 'Good—still, what protects us financially if sales velocity disappoints?',
          },
          {
            text: 'We’ll figure out the privacy paperwork once the first few contracts close.',
            quality: 'awkward',
            feedback: 'Deferring regulatory compliance in European public-sector deals is an immediate board red flag.',
            partnerReply: 'We cannot approve any cross-border deal without pre-cleared compliance safeguards.',
          },
        ],
      },
      {
        id: 'dlg-a8-t3',
        partnerLine: 'Suppose joint sales stall six months in—what protects us from being locked into an underperforming exclusivity clause?',
        contextCue: 'Highlight that the agreement is non-exclusive for the six-month pilot and includes a clean mutual exit ramp.',
        options: [
          {
            text: 'We deliberately avoided blanket exclusivity. The initial six-month pilot covers just three transit corridors on a non-exclusive basis, with a clean exit ramp if joint pipeline falls short of €600K—converting to regional exclusivity only after both sides clear verified revenue milestones.',
            quality: 'optimal',
            feedback: 'Exemplary commercial discipline: capped scope, objective revenue gate, and zero lock-in.',
            partnerReply: 'Non-exclusive pilot with a €600K milestone gate—that’s the exact governance discipline this board likes to see.',
          },
          {
            text: 'There is no exclusivity during the six-month pilot, and either side can stop if sales targets aren’t met.',
            quality: 'acceptable',
            feedback: 'Solid protection; stating the exact corridor scope and revenue gate makes it board-ready.',
            partnerReply: 'Smart to keep the pilot non-exclusive with clear exit terms.',
          },
          {
            text: 'We gave them two years of exclusivity because they seemed really enthusiastic in meetings.',
            quality: 'awkward',
            feedback: 'Never trade multi-year exclusivity for enthusiasm—tie exclusivity strictly to verified performance gates.',
            partnerReply: 'Two years of ungated exclusivity is a non-starter; renegotiate a short pilot first.',
          },
        ],
      },
      {
        id: 'dlg-a8-t4',
        partnerLine: 'On those pilot terms, you have the board’s conditional green light. When do you expect to bring back the signed term sheet?',
        contextCue: 'Confirm exact sign-off timeline and commit to sharing a mid-pilot checkpoint report.',
        options: [
          {
            text: 'Thank you—we’ll finalize the three-corridor pilot term sheet with NordRail’s general counsel by May 15th and circulate a concise 90-day pipeline scorecard ahead of the August board meeting.',
            quality: 'optimal',
            feedback: 'Crisp executive close with exact dates and proactive governance reporting.',
            partnerReply: 'Excellent—looking forward to seeing the signed sheet next month and the 90-day scorecard in August.',
          },
          {
            text: 'Thanks very much—we should have the term sheet signed by mid-May and will update you in August.',
            quality: 'acceptable',
            feedback: 'Clear, reliable board follow-through.',
            partnerReply: 'Great—keep us posted once signatures are in.',
          },
          {
            text: 'Awesome! We’ll reach out whenever everything is done.',
            quality: 'awkward',
            feedback: 'Commit to explicit milestone dates and structured reporting in board meetings.',
            partnerReply: 'Please give us a firm target date for the term sheet and a 90-day check-in.',
          },
        ],
      },
    ],
  },
];
