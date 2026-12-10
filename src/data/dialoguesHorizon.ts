import type { DialogueScenario } from '../types';

export const HORIZON_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ===================== BEGINNER (A1–A2) =====================
  {
    id: 'dlg-hor-b1',
    title: 'Hotel Late Check-In & Quiet Room Request',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Boutique City Hotel Front Desk',
    partnerRole: 'Night Receptionist',
    goal: 'Confirm a late-evening reservation, request a quiet room away from the street, and check breakfast hours.',
    keyExpressions: [
      { expression: 'I have a reservation under...', meaning: 'Standard phrase for checking in at a hotel or restaurant.' },
      { expression: 'away from the main street', meaning: 'Asking for a quieter room facing an inner courtyard.' },
      { expression: 'late checkout', meaning: 'Permission to leave your hotel room later than the standard checkout hour.' },
    ],
    turns: [
      {
        id: 'dlg-hor-b1-t1',
        partnerLine: 'Good evening and welcome to Hotel Lindner. How may I assist you tonight?',
        contextCue: 'State that you have a reservation for two nights under your surname.',
        options: [
          {
            text: 'Good evening. I have a reservation for two nights under the name Kaya.',
            quality: 'optimal',
            feedback: 'Clear, courteous, and idiomatic—“under the name...” is the exact standard check-in phrase.',
            partnerReply: 'Welcome, Ms. Kaya! Yes, I see your booking right here. May I see your passport, please?',
          },
          {
            text: 'Hello, I booked one room for two days. My name is Kaya.',
            quality: 'acceptable',
            feedback: 'Completely clear! Using “nights” instead of “days” sounds slightly more natural for hotels.',
            partnerReply: 'Thank you, I have your reservation on screen. Could I check your ID or passport?',
          },
          {
            text: 'Give my room key, Kaya reservation.',
            quality: 'awkward',
            feedback: 'Avoid direct imperatives at a reception desk. Use “Good evening, I have a reservation under...”',
            partnerReply: 'Certainly, let me pull up your booking. May I see your passport first?',
          },
        ],
      },
      {
        id: 'dlg-hor-b1-t2',
        partnerLine: 'Thank you. Everything is confirmed. Do you have any room preferences tonight?',
        contextCue: 'Politely ask for a quiet room away from the street because you have an early meeting.',
        options: [
          {
            text: 'If possible, could I have a quiet room away from the main street? I have an early meeting tomorrow.',
            quality: 'optimal',
            feedback: 'Polite and natural—“If possible, could I have...” softens requests beautifully.',
            partnerReply: 'Of course! I have a courtyard room available on the fourth floor—very quiet.',
          },
          {
            text: 'I want a silent room, not on the street side.',
            quality: 'acceptable',
            feedback: 'Understood, though “quiet room” and “Could I have...” sound much friendlier than “I want a silent room.”',
            partnerReply: 'No problem—I can put you on the fourth floor facing the inner garden.',
          },
          {
            text: 'No noise please, street is bad for sleep.',
            quality: 'awkward',
            feedback: 'Use a complete polite request: “Could I have a quiet room away from the street?”',
            partnerReply: 'Understood. Let me assign you a quiet room facing our courtyard.',
          },
        ],
      },
      {
        id: 'dlg-hor-b1-t3',
        partnerLine: 'Here are your key cards for Room 408. The elevator is just around the corner to your left.',
        contextCue: 'Ask what time breakfast starts and whether it is included in your rate.',
        options: [
          {
            text: 'Thank you. What time does breakfast start tomorrow, and is it included in my rate?',
            quality: 'optimal',
            feedback: 'Concise and exact—“included in my rate” is crisp natural travel English.',
            partnerReply: 'Yes, breakfast is included and served from six-thirty until ten in the glass conservatory.',
          },
          {
            text: 'Thanks. Breakfast is free? What hour does it open?',
            quality: 'acceptable',
            feedback: 'Clear enough, though “What time does breakfast start?” and “Is breakfast included?” sound more polished.',
            partnerReply: 'Yes, it’s included in your booking, from 6:30 to 10:00 AM downstairs.',
          },
          {
            text: 'Where I eat morning food and pay?',
            quality: 'awkward',
            feedback: 'Use “What time does breakfast start?” and “Is it included?”',
            partnerReply: 'Breakfast is already included and opens at 6:30 in the dining room.',
          },
        ],
      },
      {
        id: 'dlg-hor-b1-t4',
        partnerLine: 'Is there anything else I can arrange for your stay tonight?',
        contextCue: 'Ask if a noon late checkout is possible on Friday, and thank the receptionist.',
        options: [
          {
            text: 'Would it be possible to arrange a noon checkout on Friday? Thank you so much for your help.',
            quality: 'optimal',
            feedback: 'Warm, executive-ready travel phrasing. “Would it be possible to...” works everywhere.',
            partnerReply: 'I’ve noted a complimentary twelve o’clock checkout on your profile. Have a restful night!',
          },
          {
            text: 'Can I leave at twelve on Friday? Thank you.',
            quality: 'acceptable',
            feedback: 'Friendly and clear! Adding “late checkout” makes the request immediately familiar to hotel staff.',
            partnerReply: 'Yes, twelve o’clock checkout is no trouble at all. Sleep well!',
          },
          {
            text: 'Friday I go out twelve, okay?',
            quality: 'awkward',
            feedback: 'Use “Would it be possible to arrange a late checkout at noon on Friday?”',
            partnerReply: 'Sure, I’ll mark a 12:00 PM checkout for Friday. Enjoy your stay.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-hor-b2',
    title: 'Pharmacy Consultation for Seasonal Allergies',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Neighborhood Pharmacy',
    partnerRole: 'Pharmacist',
    goal: 'Describe mild allergy symptoms clearly, ask for a non-drowsy option, and confirm daily dosage.',
    keyExpressions: [
      { expression: 'over-the-counter', meaning: 'Medicine you can buy safely without a doctor’s prescription.' },
      { expression: 'non-drowsy', meaning: 'A medicine formula that will not make you feel sleepy.' },
      { expression: 'once a day with water', meaning: 'Clear dosage instruction.' },
    ],
    turns: [
      {
        id: 'dlg-hor-b2-t1',
        partnerLine: 'Hello! Welcome to Elm Street Pharmacy. How can I help you today?',
        contextCue: 'Explain that you have mild pollen allergies and ask for an over-the-counter recommendation.',
        options: [
          {
            text: 'Hi! I have mild seasonal allergies—mostly sneezing and itchy eyes. Could you recommend something over the counter?',
            quality: 'optimal',
            feedback: 'Crystal-clear symptoms plus the exact idiom “over the counter”.',
            partnerReply: 'Of course. Do you need a non-drowsy tablet for daytime work or driving?',
          },
          {
            text: 'Hello, I am sneezing from pollen. Do you have medicine without a doctor paper?',
            quality: 'acceptable',
            feedback: 'Understood! Native speakers say “prescription” instead of “doctor paper”, and “over-the-counter”.',
            partnerReply: 'Yes, we have several over-the-counter options. Would you prefer a non-drowsy daytime formula?',
          },
          {
            text: 'Give allergy pill fast, my eyes itch.',
            quality: 'awkward',
            feedback: 'Soften requests with “Could you recommend...” and describe symptoms calmly.',
            partnerReply: 'I can certainly help. Do you want a non-drowsy tablet for the daytime?',
          },
        ],
      },
      {
        id: 'dlg-hor-b2-t2',
        partnerLine: 'Would you prefer a non-drowsy daytime tablet? And do you have any medication allergies?',
        contextCue: 'Confirm you need a non-drowsy option for work and have no drug allergies.',
        options: [
          {
            text: 'Yes, definitely non-drowsy—I have meetings all afternoon. I don’t have any medication allergies.',
            quality: 'optimal',
            feedback: 'Concise, clear, and gives the pharmacist every safety detail needed.',
            partnerReply: 'Great. This twenty-four-hour cetirizine pack works well without making most people sleepy.',
          },
          {
            text: 'Yes, not sleepy please. No allergy to medicines.',
            quality: 'acceptable',
            feedback: 'Clear meaning; “non-drowsy” and “I don’t have any medication allergies” sound more natural.',
            partnerReply: 'Got it. This non-drowsy daytime box is our most popular choice.',
          },
          {
            text: 'No sleep medicine, I am fine.',
            quality: 'awkward',
            feedback: 'Saying “No sleep medicine” can be ambiguous—use “Yes, a non-drowsy option, please.”',
            partnerReply: 'Understood, a non-drowsy tablet for daytime use. Here is a gentle option.',
          },
        ],
      },
      {
        id: 'dlg-hor-b2-t3',
        partnerLine: 'This pack lasts fourteen days. Would you like me to explain how to take it?',
        contextCue: 'Ask whether you should take it with food and how many tablets per day.',
        options: [
          {
            text: 'Yes, please. Should I take one tablet a day, and does it need to be taken with food?',
            quality: 'optimal',
            feedback: 'Spot-on medical English—“one tablet a day” and “taken with food”.',
            partnerReply: 'Just one tablet every twenty-four hours with water—with or without food is totally fine.',
          },
          {
            text: 'Yes. How many pills in one day? Before or after eating?',
            quality: 'acceptable',
            feedback: 'Very clear and practical! “Once a day” / “with food” are slightly smoother.',
            partnerReply: 'Take one tablet once a day with a glass of water, before or after meals.',
          },
          {
            text: 'Tell me eating rule and number.',
            quality: 'awkward',
            feedback: 'Use a polite question: “How many tablets should I take per day, and should I take them with food?”',
            partnerReply: 'One tablet daily with water; food is optional.',
          },
        ],
      },
      {
        id: 'dlg-hor-b2-t4',
        partnerLine: 'That comes to eleven euros. Would you like a printed receipt as well?',
        contextCue: 'Ask for the receipt and thank the pharmacist warmly.',
        options: [
          {
            text: 'Yes, a receipt would be great. Thank you very much for your advice!',
            quality: 'optimal',
            feedback: 'Warm, natural closing.',
            partnerReply: 'You’re very welcome! I hope you feel much better this afternoon.',
          },
          {
            text: 'Yes, give receipt. Thanks.',
            quality: 'acceptable',
            feedback: 'Brief and functional; adding “please” keeps service exchanges gracious.',
            partnerReply: 'Here is your receipt. Take care!',
          },
          {
            text: 'Receipt yes, bye.',
            quality: 'awkward',
            feedback: 'Close politely with “Yes, please. Thank you for your help.”',
            partnerReply: 'Here you go—have a good day.',
          },
        ],
      },
    ],
  },

  // ===================== INTERMEDIATE (B1–B2) =====================
  {
    id: 'dlg-hor-i1',
    title: 'Renegotiating a Tight Project Timeline',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'Weekly Product Sync Call',
    partnerRole: 'Operations Director',
    goal: 'Flag a realistic engineering bottleneck early, propose a phased delivery, and protect product quality without sounding defensive.',
    keyExpressions: [
      { expression: 'flag an early risk', meaning: 'Warn stakeholders about a potential issue while there is still time to adapt.' },
      { expression: 'phased rollout', meaning: 'Releasing a project in planned stages rather than all at once.' },
      { expression: 'protect quality standards', meaning: 'Ensure testing and reliability are not compromised under time pressure.' },
    ],
    turns: [
      {
        id: 'dlg-hor-i1-t1',
        partnerLine: 'Thanks for joining. Are we still on track to launch the full client portal next Friday?',
        contextCue: 'Be transparent: core features are ready, though payment testing revealed an edge case that needs four extra days.',
        options: [
          {
            text: 'The core portal is ready, though I’d like to flag an early risk: payment testing uncovered a compliance edge case that needs four extra days to resolve cleanly.',
            quality: 'optimal',
            feedback: 'Proactive, calm, and solution-oriented—starting with what IS ready builds immediate credibility.',
            partnerReply: 'I appreciate the heads-up early in the week. What happens if we push the entire launch to Tuesday?',
          },
          {
            text: 'Actually no, we found a payment bug so Friday is impossible.',
            quality: 'acceptable',
            feedback: 'Honest, though pairing the problem with exact scope and days needed sounds far more executive.',
            partnerReply: 'Okay, how many days do you think the fix requires, and what are our options?',
          },
          {
            text: 'Friday is totally unrealistic and the payment team slowed us down.',
            quality: 'awkward',
            feedback: 'Avoid blaming colleagues or sounding alarmist. Stick to verifiable facts and timeline impact.',
            partnerReply: 'Let’s stay focused on solutions—how much extra time do we realistically need?',
          },
        ],
      },
      {
        id: 'dlg-hor-i1-t2',
        partnerLine: 'Marketing already announced next Friday to our early-access group. Is there any middle ground?',
        contextCue: 'Propose a phased rollout: launch onboarding & dashboards on Friday, then activate billing on Tuesday after full QA.',
        options: [
          {
            text: 'Yes—we could do a phased rollout: open onboarding and dashboards on Friday as promised, then enable live billing on Tuesday once QA signs off.',
            quality: 'optimal',
            feedback: 'Textbook B2–C1 executive problem-solving: honors the public commitment while protecting financial accuracy.',
            partnerReply: 'That actually protects our announcement without risking billing errors. How will we communicate that to users?',
          },
          {
            text: 'Maybe we launch half on Friday and billing next week.',
            quality: 'acceptable',
            feedback: 'Good idea! Naming exact modules (“onboarding and dashboards”) and a clear date (“Tuesday”) inspires much stronger confidence.',
            partnerReply: 'That could work if we frame it cleanly for early-access clients. What should the notice say?',
          },
          {
            text: 'Marketing should just cancel their email and tell everyone to wait.',
            quality: 'awkward',
            feedback: 'Dismissing another team’s work creates friction. Offer a constructive phased compromise.',
            partnerReply: 'Canceling would hurt trust—let’s look at launching onboarding first instead.',
          },
        ],
      },
      {
        id: 'dlg-hor-i1-t3',
        partnerLine: 'That phased plan sounds feasible. How should we frame the billing date to early-access clients?',
        contextCue: 'Suggest a transparent, upbeat note highlighting early preview access plus four complimentary trial days.',
        options: [
          {
            text: 'I suggest a concise, transparent note inviting them into the workspace on Friday with four extra complimentary days before billing switches on Tuesday.',
            quality: 'optimal',
            feedback: 'Turns a minor delay into genuine customer goodwill with crisp, positive phrasing.',
            partnerReply: 'Clients will genuinely appreciate that gesture. Can you share a draft of that note before lunch?',
          },
          {
            text: 'We can tell them billing starts Tuesday because of a small delay.',
            quality: 'acceptable',
            feedback: 'Clear and honest, though framing the benefit (“four complimentary days”) leaves a warmer impression.',
            partnerReply: 'Let’s add a small perk like extra trial days so the message feels generous.',
          },
          {
            text: 'Don’t mention billing at all and hope nobody clicks the button.',
            quality: 'awkward',
            feedback: 'Hiding known gaps erodes client trust. Transparent communication is always stronger.',
            partnerReply: 'No, we must be upfront—let’s send a clear note explaining Tuesday’s activation.',
          },
        ],
      },
      {
        id: 'dlg-hor-i1-t4',
        partnerLine: 'Great. Once you send the draft, I’ll align with Marketing and confirm by three o’clock.',
        contextCue: 'Confirm your exact next steps and recap the decision clearly.',
        options: [
          {
            text: 'Perfect—I’ll send the draft by noon and post a quick QA milestone update tomorrow morning so everyone stays in the loop.',
            quality: 'optimal',
            feedback: 'Crisp ownership, clear time commitment, and natural workplace idiom (“stay in the loop”).',
            partnerReply: 'Sounds like a solid plan. Thanks for handling this proactively!',
          },
          {
            text: 'Okay, I will email you soon and check tomorrow.',
            quality: 'acceptable',
            feedback: 'Polite, though stating an exact time (“by noon”) removes ambiguity.',
            partnerReply: 'Great, aim for noon if possible so Marketing has plenty of time.',
          },
          {
            text: 'Fine, talk later.',
            quality: 'awkward',
            feedback: 'Close professional syncs by recapping owners and times cleanly.',
            partnerReply: 'Alright, please make sure the draft reaches me before lunch.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-hor-i2',
    title: 'Job Interview: Discussing Compensation & Scope',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'Final-Round Hiring Manager Interview',
    partnerRole: 'VP of Design',
    goal: 'Respond thoughtfully to a salary expectations question using market research, role scope, and total compensation framing.',
    keyExpressions: [
      { expression: 'based on my market research', meaning: 'Grounding your salary range in objective industry benchmarks.' },
      { expression: 'total compensation package', meaning: 'Base salary plus bonus, equity, benefits, and learning budget.' },
      { expression: 'commensurate with the scope', meaning: 'Fairly matched to the level of responsibility.' },
    ],
    turns: [
      {
        id: 'dlg-hor-i2-t1',
        partnerLine: 'We’ve really enjoyed our conversations so far. Before we wrap up, what compensation range are you targeting for this role?',
        contextCue: 'Give a well-researched range tied to role responsibilities while staying open to discussing total package.',
        options: [
          {
            text: 'Based on my market research and the scope we discussed—especially leading the design system—I’m targeting between €78,000 and €85,000, depending on the total compensation package.',
            quality: 'optimal',
            feedback: 'Composed, benchmarked, and collaborative—ties pay directly to concrete value.',
            partnerReply: 'That aligns comfortably with our approved band for a Senior Lead. Are there specific benefits you prioritize?',
          },
          {
            text: 'I think around €80,000 would be good for me.',
            quality: 'acceptable',
            feedback: 'Clear and direct! Offering a researched range plus mentioning role scope strengthens your position.',
            partnerReply: 'That sits nicely inside our budget. Do you have questions about bonus or benefits?',
          },
          {
            text: 'Whatever you usually pay is fine, I don’t really know.',
            quality: 'awkward',
            feedback: 'Entering final rounds without a researched range weakens your negotiating footing.',
            partnerReply: 'Our approved band is €75,000 to €85,000—let’s walk through the full benefits too.',
          },
        ],
      },
      {
        id: 'dlg-hor-i2-t2',
        partnerLine: 'Beyond base salary, we offer an annual performance bonus and a learning stipend. How important is flexible hybrid work to you?',
        contextCue: 'Express genuine enthusiasm for in-person collaboration days alongside focused remote days.',
        options: [
          {
            text: 'A hybrid rhythm works really well for me—I love two anchor days in the studio for whiteboarding and critiques, paired with three quiet days for deep execution.',
            quality: 'optimal',
            feedback: 'Balanced, mature answer showing how hybrid work benefits the team as well as you.',
            partnerReply: 'That matches our Tuesday–Thursday studio cadence almost identically.',
          },
          {
            text: 'Hybrid is nice because commuting every day is tiring.',
            quality: 'acceptable',
            feedback: 'Honest, though connecting remote days to “deep execution” frames flexibility as a productivity win.',
            partnerReply: 'Agreed—most of the team comes in two days a week and works remotely the rest.',
          },
          {
            text: 'I never want to come to the office if I can avoid it.',
            quality: 'awkward',
            feedback: 'If a role is hybrid, state preferences constructively rather than shutting down collaboration.',
            partnerReply: 'Good to know—our team does value two in-person studio days each week.',
          },
        ],
      },
      {
        id: 'dlg-hor-i2-t3',
        partnerLine: 'Do you have any questions for me about the first ninety days in the role?',
        contextCue: 'Ask a sharp, outcome-focused question about what success looks like in the first quarter.',
        options: [
          {
            text: 'Yes—if I join next month, what tangible outcome in the first ninety days would make you feel the hire was a clear success?',
            quality: 'optimal',
            feedback: 'One of the strongest senior interview questions in English—signals immediate ownership.',
            partnerReply: 'Great question. Shipping our unified component audit and aligning two product squads would be huge wins.',
          },
          {
            text: 'What will my daily tasks be during the first three months?',
            quality: 'acceptable',
            feedback: 'Sensible and clear, though asking about “tangible outcomes” demonstrates higher strategic seniority.',
            partnerReply: 'You’d start by auditing our current UI library and meeting the product leads.',
          },
          {
            text: 'No questions, everything looks normal.',
            quality: 'awkward',
            feedback: 'Always bring at least one thoughtful question—it shows genuine preparation and curiosity.',
            partnerReply: 'Fair enough—feel free to email me if anything comes to mind afterward.',
          },
        ],
      },
      {
        id: 'dlg-hor-i2-t4',
        partnerLine: 'Our recruiting lead will follow up with next steps by Wednesday afternoon.',
        contextCue: 'Thank the interviewer sincerely and reaffirm your enthusiasm for the team.',
        options: [
          {
            text: 'Thank you for such a thoughtful conversation—I’m genuinely excited about the studio’s direction and look forward to hearing from you on Wednesday.',
            quality: 'optimal',
            feedback: 'Poised, warm, and memorable closing.',
            partnerReply: 'The pleasure was ours. Have a wonderful rest of your week!',
          },
          {
            text: 'Thank you for your time. I will wait for Wednesday’s email.',
            quality: 'acceptable',
            feedback: 'Polite and neat; adding one specific line of genuine enthusiasm makes it stand out.',
            partnerReply: 'Thanks again—we’ll be in touch soon!',
          },
          {
            text: 'Okay, call me if I got the job.',
            quality: 'awkward',
            feedback: 'Maintain a warm, composed professional register right through the goodbye.',
            partnerReply: 'Our recruiter will reach out by Wednesday with an update.',
          },
        ],
      },
    ],
  },

  // ===================== ADVANCED (C1–C2) =====================
  {
    id: 'dlg-hor-a1',
    title: 'Boardroom Risk Review & Strategic Pushback',
    level: 'advanced',
    cefr: 'C1',
    setting: 'Quarterly Executive Committee',
    partnerRole: 'Chief Financial Officer',
    goal: 'Push back calmly on an aggressive market-entry forecast, present a corroborated sensitivity range, and win approval for a phased pilot.',
    keyExpressions: [
      { expression: 'with the caveat that...', meaning: 'Introducing an essential qualifying condition cleanly.' },
      { expression: 'corroborated by field data', meaning: 'Backed up by independent real-world evidence.' },
      { expression: 'downside exposure', meaning: 'The maximum financial or operational risk if assumptions miss.' },
    ],
    turns: [
      {
        id: 'dlg-hor-a1-t1',
        partnerLine: 'Looking at slide nine, the expansion model assumes 22% year-one adoption across all three countries. Does that assumption genuinely hold water?',
        contextCue: 'Acknowledge the upside while transparently flagging the caveat around regulatory lead times in Market C.',
        options: [
          {
            text: 'It holds in Markets A and B, corroborated by our broker interviews—with the caveat that Market C faces slower licensing, which could trim first-year adoption to roughly 14%.',
            quality: 'optimal',
            feedback: 'Masterful C1 executive composure: answers directly, cites evidence, and quantifies the exact variance.',
            partnerReply: 'I appreciate that candor. How much does that regulatory lag alter our capital requirement?',
          },
          {
            text: 'Mostly yes, though Market C might be a little slower than expected because of licenses.',
            quality: 'acceptable',
            feedback: 'Honest, though quantifying the impact (“roughly 14%”) and citing evidence gives board members what they need.',
            partnerReply: 'Could you quantify what “a little slower” means for our cash-flow model?',
          },
          {
            text: 'The model is totally fine, 22% is easy if sales works harder.',
            quality: 'awkward',
            feedback: 'Brushing off a CFO’s risk question undermines credibility immediately. Address assumptions with evidence.',
            partnerReply: 'Optimism isn’t a forecast—let’s review the conservative scenario before voting.',
          },
        ],
      },
      {
        id: 'dlg-hor-a1-t2',
        partnerLine: 'If Market C stalls by two quarters, our fixed overhead climbs sharply before revenue arrives. How do we cap our downside exposure?',
        contextCue: 'Propose sequencing capital: commit full staff to Markets A & B now, while keeping Market C on a lean licensing milestone gate.',
        options: [
          {
            text: 'By gating capital allocation: we staff Markets A and B immediately while keeping Market C lean until regulatory clearance is formally granted, cutting downside exposure by nearly 40%.',
            quality: 'optimal',
            feedback: 'Crisp, quantitative risk mitigation—exact boardroom register (“gating capital allocation”).',
            partnerReply: 'A milestone gate makes the risk profile far more palatable. Are regional leads aligned with sequencing?',
          },
          {
            text: 'We can wait to hire the third team until the license is ready so we spend less.',
            quality: 'acceptable',
            feedback: 'Sound logic! Framing it as “milestone-gated capital allocation” with a percentage impact elevates executive precision.',
            partnerReply: 'Makes sense. Have the regional directors signed off on staging the hires?',
          },
          {
            text: 'We shouldn’t worry about overhead—growth always costs money.',
            quality: 'awkward',
            feedback: 'Never dismiss capital discipline in a board review. Present concrete guardrails.',
            partnerReply: 'Our fiduciary duty requires clear guardrails, so let’s stage Market C.',
          },
        ],
      },
      {
        id: 'dlg-hor-a1-t3',
        partnerLine: 'What single early metric will tell us by Q2 whether our unit economics are tracking ahead of plan?',
        contextCue: 'Use a What-cleft to isolate the decisive metric: 90-day customer retention alongside acquisition payback.',
        options: [
          {
            text: 'What will prove the thesis decisively is ninety-day retention paired with payback under eleven months—those two indicators immediately validate both product fit and pricing power.',
            quality: 'optimal',
            feedback: 'High-craft C1 rhetoric: clean What-cleft emphasis + clear business linkage.',
            partnerReply: 'Clear, falsifiable benchmarks—that gives the committee real visibility.',
          },
          {
            text: 'We will watch ninety-day retention and how fast customers pay back acquisition cost.',
            quality: 'acceptable',
            feedback: 'Solid metrics! Tightening to “payback under eleven months” makes the threshold measurable.',
            partnerReply: 'Good—let’s include an explicit eleven-month payback threshold in the charter.',
          },
          {
            text: 'We’ll track total website clicks and press mentions.',
            quality: 'awkward',
            feedback: 'Vanity metrics don’t verify unit economics. Anchor on retention, margin, or payback.',
            partnerReply: 'We’ll need retention and payback figures rather than press clicks for Q2 review.',
          },
        ],
      },
      {
        id: 'dlg-hor-a1-t4',
        partnerLine: 'With those milestone gates documented, I’m comfortable recommending approval to the full board.',
        contextCue: 'Close with equanimity, confirm the revised appendix timing, and thank the committee.',
        options: [
          {
            text: 'Thank you—I’ll circulate the updated sensitivity table and Market C gate criteria by Thursday afternoon ahead of the full board packet.',
            quality: 'optimal',
            feedback: 'Exact, unhurried executive follow-through.',
            partnerReply: 'Excellent. Looking forward to reviewing the revised packet on Thursday.',
          },
          {
            text: 'Great, I’ll update the slides and send them before the board meeting.',
            quality: 'acceptable',
            feedback: 'Clear and polite; specifying the exact document and day (“Thursday afternoon”) is even sharper.',
            partnerReply: 'Thanks—please get them over by Thursday so everyone has time to read.',
          },
          {
            text: 'Awesome, glad we’re finally approved!',
            quality: 'awkward',
            feedback: 'Keep tone measured and confirm the exact deliverables required for formal sign-off.',
            partnerReply: 'Just remember approval depends on the revised gate criteria arriving Thursday.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-hor-a2',
    title: 'Conference Panel Q&A: Handling a Skeptical Question',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'International Urban Policy Summit',
    partnerRole: 'Audience Journalist',
    goal: 'Respond to a pointed public challenge with equanimity, bridge to empirical evidence, and leave a memorable closing takeaway.',
    keyExpressions: [
      { expression: 'That is a fair challenge', meaning: 'Graciously acknowledging a tough question without conceding your core argument.' },
      { expression: 'distinguish correlation from causation', meaning: 'Separating two events that happen together from actual cause and effect.' },
      { expression: 'zoom out for a moment', meaning: 'Shifting focus from one narrow detail to the broader strategic picture.' },
    ],
    turns: [
      {
        id: 'dlg-hor-a2-t1',
        partnerLine: 'Your keynote praised congestion pricing, yet two retail associations claim downtown foot traffic dipped last winter. Aren’t you overlooking small merchants?',
        contextCue: 'Acknowledge the concern calmly, distinguish seasonal weather/inflation from transit policy, and cite verified card-spending data.',
        options: [
          {
            text: 'That is a fair challenge, and small merchants deserve hard evidence rather than theory. When we separate winter weather from policy effects, independent payment data actually shows pedestrian retail spending rose 6% across the inner district.',
            quality: 'optimal',
            feedback: 'Textbook public-speaking poise: validates the stakeholder, reframes calmly, and counters with empirical data.',
            partnerReply: 'Interesting—though merchants on the outer ring road say deliveries now cost them noticeably more.',
          },
          {
            text: 'Actually, their claim is misleading because spending went up 6% overall.',
            quality: 'acceptable',
            feedback: 'Factually strong, though acknowledging the merchant perspective first prevents sounding dismissive on stage.',
            partnerReply: 'Still, what about independent shops facing higher delivery fees on the ring road?',
          },
          {
            text: 'Those associations always complain about every modern policy.',
            quality: 'awkward',
            feedback: 'Dismissing critics publicly alienates neutral listeners. Meet skepticism with composure and data.',
            partnerReply: 'Many shop owners feel unheard—how do you respond to their rising delivery costs?',
          },
        ],
      },
      {
        id: 'dlg-hor-a2-t2',
        partnerLine: 'Fair enough on foot traffic—but what about small bakeries and grocers paying steeper commercial delivery fees inside the zone?',
        contextCue: 'Show pragmatic nuance: endorse off-peak electric delivery exemptions so policy solves congestion without penalizing morning supply.',
        options: [
          {
            text: 'That is precisely where thoughtful policy design matters. Pairing peak-hour tolls with off-peak exemptions for electric delivery vans lowers congestion while protecting local supply margins.',
            quality: 'optimal',
            feedback: 'Demonstrates nuanced policy pragmatism—turns a critique into proof of sophisticated design.',
            partnerReply: 'Have any cities actually tested off-peak exemptions at scale?',
          },
          {
            text: 'Cities can give early-morning delivery trucks a discount so shops don’t pay too much.',
            quality: 'acceptable',
            feedback: 'Practical solution! Using precise phrasing like “off-peak exemptions” and “local supply margins” sharpens authority.',
            partnerReply: 'Do we have real-world cities where those exemptions worked?',
          },
          {
            text: 'Delivery companies should simply raise their prices slightly.',
            quality: 'awkward',
            feedback: 'Passing costs onto small businesses sounds out of touch. Emphasize targeted exemptions.',
            partnerReply: 'Raising prices hits neighborhood customers—are there targeted exemptions instead?',
          },
        ],
      },
      {
        id: 'dlg-hor-a2-t3',
        partnerLine: 'Can you point to a concrete precedent where off-peak freight rules actually worked?',
        contextCue: 'Cite Stockholm’s off-peak quiet-fleet pilot and highlight both faster drop-offs and quieter streets.',
        options: [
          {
            text: 'Stockholm is a compelling case in point: its off-peak quiet-delivery pilot cut driver turnaround times by nearly a third while noticeably easing morning rush-hour bottlenecks.',
            quality: 'optimal',
            feedback: 'Crisp C1 idiom (“a compelling case in point”) backed by a concrete, dual-benefit outcome.',
            partnerReply: 'Thank you—that’s a concrete benchmark worth examining closely.',
          },
          {
            text: 'Yes, Stockholm tried night deliveries with quiet trucks and drivers finished much faster.',
            quality: 'acceptable',
            feedback: 'Clear example! Adding exact impact (“nearly a third”) and phrasing (“case in point”) boosts polish.',
            partnerReply: 'Good example—thank you for sharing that.',
          },
          {
            text: 'I don’t remember the city name, maybe somewhere in northern Europe.',
            quality: 'awkward',
            feedback: 'On stage, keep concrete precedents ready—or offer transparently to follow up with the exact citation.',
            partnerReply: 'I’d love to see the citation after the panel if you have it.',
          },
        ],
      },
      {
        id: 'dlg-hor-a2-t4',
        partnerLine: 'We have thirty seconds left on this panel. What is the single takeaway you want city leaders to remember?',
        contextCue: 'Deliver a concise, memorable closing principle using parallel structure or a crisp cleft.',
        options: [
          {
            text: 'If I could leave one principle behind, it is this: sustainable urban policy succeeds not when it lectures residents, but when it makes the cleaner choice the easiest choice.',
            quality: 'optimal',
            feedback: 'Memorable, rhythmic, publication-grade closing rhetoric.',
            partnerReply: 'A sharp note to conclude on—thank you very much for joining us today!',
          },
          {
            text: 'City leaders should listen to merchants and make green transit convenient for everyone.',
            quality: 'acceptable',
            feedback: 'Warm and clear; adding a crisp contrast (“not when it..., but when it...”) makes a keynote closing stick.',
            partnerReply: 'Thank you for a thoughtful session!',
          },
          {
            text: 'Just read my report online when you have time.',
            quality: 'awkward',
            feedback: 'Never waste a closing moment on logistics—deliver one clear human takeaway.',
            partnerReply: 'Thanks—we’ll share the link in the conference notes.',
          },
        ],
      },
    ],
  },
];
