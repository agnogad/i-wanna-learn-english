import type { DialogueScenario } from '../types';

export const MASTER_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ================= BEGINNER (A1–A2) =================
  {
    id: 'dlg-m1',
    title: 'Borrowing Books at a Local Library',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Neighborhood Public Library',
    partnerRole: 'Librarian',
    goal: 'Sign up for a free library card, ask where graded English readers are kept, and confirm the return date.',
    keyExpressions: [
      { expression: 'I’d like to sign up for...', meaning: 'Polite everyday way to register for a membership or card.' },
      { expression: 'Where can I find...?', meaning: 'Clear, natural question for locating items in a shop or library.' },
      { expression: 'When are these due back?', meaning: 'Standard English phrase asking for a library return deadline.' },
    ],
    turns: [
      {
        id: 'dlg-m1-t1',
        partnerLine: 'Welcome to Cedar Branch Library! How can I help you today?',
        contextCue: 'Say you would like to get a library card.',
        options: [
          {
            text: 'Hi! I’d like to sign up for a library card, please.',
            quality: 'optimal',
            feedback: 'Warm, polite, and completely idiomatic ("sign up for a library card").',
            partnerReply: 'I’d be happy to set that up! Do you have a photo ID or proof of your local address?',
          },
          {
            text: 'Hello, I want to make a library card.',
            quality: 'acceptable',
            feedback: 'Clear and understood, though native speakers usually say "sign up for" or "get a library card" rather than "make".',
            partnerReply: 'Of course! Could I see a photo ID or a bill with your address?',
          },
          {
            text: 'Give me card for books.',
            quality: 'awkward',
            feedback: 'Avoid abrupt imperatives like "Give me". Soften requests with "I’d like to..." or "Could I...?"',
            partnerReply: 'Sure, let’s get you registered. May I see a photo ID, please?',
          },
        ],
      },
      {
        id: 'dlg-m1-t2',
        partnerLine: 'All done—here is your new card! Are you looking for any particular section today?',
        contextCue: 'Ask where the English short stories and audiobooks are located.',
        options: [
          {
            text: 'Thanks so much! Where can I find the English short stories and audiobooks?',
            quality: 'optimal',
            feedback: 'Smooth and polite—combines gratitude with the natural phrase "Where can I find...?"',
            partnerReply: 'Walk straight past the wooden stairs—short stories are on shelf four, and audiobooks are right beside the window.',
          },
          {
            text: 'Thank you. Short stories and audiobooks are where?',
            quality: 'acceptable',
            feedback: 'Understandable, though English questions place "Where" at the start: "Where are the short stories?"',
            partnerReply: 'They’re just past the stairs on shelf four, right next to the sunny window.',
          },
          {
            text: 'Tell me place for English reading.',
            quality: 'awkward',
            feedback: 'Sounds too direct. Try "Could you tell me where the English books are?"',
            partnerReply: 'Sure—head past the stairs to shelf four for our English readers.',
          },
        ],
      },
      {
        id: 'dlg-m1-t3',
        partnerLine: 'Great choices! I’ve scanned both books onto your account.',
        contextCue: 'Ask how long you can keep the books and when they are due back.',
        options: [
          {
            text: 'Awesome—when are these due back, and can I renew them online?',
            quality: 'optimal',
            feedback: 'Spot-on! "Due back" and "renew" are the exact terms native speakers use at libraries.',
            partnerReply: 'They’re due back in three weeks, and yes, you can renew them twice from home if nobody is waiting.',
          },
          {
            text: 'How many days can I keep them before returning?',
            quality: 'acceptable',
            feedback: 'Very clear and polite! Learning "When are they due back?" will make it even briefer.',
            partnerReply: 'You can keep them for twenty-one days, and renewing is easy online.',
          },
          {
            text: 'When I must bring back?',
            quality: 'awkward',
            feedback: 'Watch question word order: "When do I need to bring them back?" or "When are they due?"',
            partnerReply: 'Please bring them back within three weeks—the exact date is printed on this slip.',
          },
        ],
      },
      {
        id: 'dlg-m1-t4',
        partnerLine: 'Here is your receipt slip with the return date. Enjoy your reading!',
        contextCue: 'Thank the librarian warmly and say goodbye.',
        options: [
          {
            text: 'Thank you for your help! Have a lovely afternoon.',
            quality: 'optimal',
            feedback: 'Natural, warm, and courteous closing for any community space.',
            partnerReply: 'You’re very welcome—see you next time!',
          },
          {
            text: 'Thanks, goodbye.',
            quality: 'acceptable',
            feedback: 'Short and polite—works well in everyday visits.',
            partnerReply: 'Bye! Enjoy the stories.',
          },
          {
            text: 'Okay, I go now.',
            quality: 'awkward',
            feedback: 'Remember to thank the person who helped you and say "Have a nice day" or "Goodbye."',
            partnerReply: 'Take care and enjoy your books!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-m2',
    title: 'Checking Into a Boutique Hotel',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Hotel Front Desk',
    partnerRole: 'Receptionist',
    goal: 'Confirm your reservation, ask politely for a quiet room, and check breakfast hours and Wi-Fi details.',
    keyExpressions: [
      { expression: 'I have a reservation under...', meaning: 'Standard phrase when checking into a hotel or restaurant.' },
      { expression: 'If possible, could I have...?', meaning: 'Polite way to make a preference request without demanding.' },
      { expression: 'What time is breakfast served?', meaning: 'Natural passive question for hotel meal schedules.' },
    ],
    turns: [
      {
        id: 'dlg-m2-t1',
        partnerLine: 'Good afternoon and welcome to Harbor House Hotel! Checking in today?',
        contextCue: 'Confirm that you have a two-night booking under your last name.',
        options: [
          {
            text: 'Hi! Yes, I have a reservation for two nights under Kaya.',
            quality: 'optimal',
            feedback: 'Completely natural! "I have a reservation under [Name]" is the gold-standard check-in phrase.',
            partnerReply: 'Wonderful, I see your booking right here. May I see your passport for a quick moment?',
          },
          {
            text: 'Hello, I booked one room for two nights. My name is Kaya.',
            quality: 'acceptable',
            feedback: 'Very clear and perfectly polite for any hotel desk.',
            partnerReply: 'Got it—found your two-night stay! Could I take a quick look at your passport?',
          },
          {
            text: 'Yes, room two nights Kaya.',
            quality: 'awkward',
            feedback: 'Try forming a complete polite sentence: "Yes, I have a reservation under Kaya."',
            partnerReply: 'Let me pull that up for you. May I see your ID or passport?',
          },
        ],
      },
      {
        id: 'dlg-m2-t2',
        partnerLine: 'Everything is confirmed. We have a room ready on the second floor—would that work for you?',
        contextCue: 'Politely ask if a quiet room away from the street is available.',
        options: [
          {
            text: 'That sounds great—if possible, is there a quiet room facing the courtyard?',
            quality: 'optimal',
            feedback: 'Graceful and diplomatic. "If possible, is there...?" earns enthusiastic help.',
            partnerReply: 'Let me check—yes! Room 308 overlooks our garden courtyard and is completely quiet.',
          },
          {
            text: 'Can I please have a quiet room not near the street?',
            quality: 'acceptable',
            feedback: 'Polite and easy to understand ("away from the street" sounds slightly smoother than "not near").',
            partnerReply: 'Certainly—I can put you in room 308 overlooking the courtyard.',
          },
          {
            text: 'No noisy street room. Give quiet floor.',
            quality: 'awkward',
            feedback: 'Too blunt. Soften preferences with "Would it be possible to have a quieter room?"',
            partnerReply: 'No problem at all—I’ll move you to room 308 facing the quiet garden.',
          },
        ],
      },
      {
        id: 'dlg-m2-t3',
        partnerLine: 'Here are your key cards for room 308. The elevator is right around the corner.',
        contextCue: 'Ask what time breakfast is served and whether breakfast is included.',
        options: [
          {
            text: 'Thank you! What time is breakfast served, and is it included in my stay?',
            quality: 'optimal',
            feedback: 'Fluent and clear—"What time is breakfast served?" sounds authentically natural.',
            partnerReply: 'Yes, breakfast is included and served in the sunroom from 7:00 to 10:00 each morning.',
          },
          {
            text: 'Thanks. When is breakfast and do I pay extra?',
            quality: 'acceptable',
            feedback: 'Totally understandable and friendly.',
            partnerReply: 'No extra charge—it’s included from seven until ten in the sunroom.',
          },
          {
            text: 'Breakfast hour what time? Free?',
            quality: 'awkward',
            feedback: 'Use full polite questions: "What time is breakfast, and is it included?"',
            partnerReply: 'Breakfast is included and open from 7:00 AM to 10:00 AM downstairs.',
          },
        ],
      },
      {
        id: 'dlg-m2-t4',
        partnerLine: 'Let us know at the desk if you need extra pillows or local restaurant tips. Enjoy your stay!',
        contextCue: 'Thank the receptionist warmly.',
        options: [
          {
            text: 'Will do—thanks so much for your help!',
            quality: 'optimal',
            feedback: '"Will do" is an authentic, friendly native expression meaning "I certainly will!"',
            partnerReply: 'My pleasure! Have a relaxing evening.',
          },
          {
            text: 'Thank you very much. See you later.',
            quality: 'acceptable',
            feedback: 'Polite and warm.',
            partnerReply: 'Have a wonderful stay with us!',
          },
          {
            text: 'Okay, I take elevator.',
            quality: 'awkward',
            feedback: 'Add a quick "Thank you!" before walking away.',
            partnerReply: 'Right around the corner—enjoy your evening!',
          },
        ],
      },
    ],
  },

  // ================= INTERMEDIATE (B1–B2) =================
  {
    id: 'dlg-m3',
    title: 'Handling a Damaged Online Delivery',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Customer Support Call',
    partnerRole: 'Support Specialist',
    goal: 'Explain calmly that a ceramic lamp arrived cracked, share the order number, and arrange a free replacement.',
    keyExpressions: [
      { expression: 'I’m calling about order number...', meaning: 'Clear opening line for customer support calls.' },
      { expression: 'arrived damaged / cracked', meaning: 'Exact natural collocation for shipping problems.' },
      { expression: 'send out a replacement', meaning: 'Standard phrase for shipping a new copy of a faulty item.' },
    ],
    turns: [
      {
        id: 'dlg-m3-t1',
        partnerLine: 'Thanks for calling Northlight Home Support, this is Sam speaking. How can I assist you today?',
        contextCue: 'State your order number and explain calmly that the table lamp arrived cracked.',
        options: [
          {
            text: 'Hi Sam, I’m calling about order #4821—unfortunately, the ceramic lamp arrived with a crack along the base.',
            quality: 'optimal',
            feedback: 'Calm, structured, and crisp. Giving the order number and exact issue right away saves time.',
            partnerReply: 'I’m really sorry to hear that! Let me pull up order #4821 right away—did the outer box look damaged too?',
          },
          {
            text: 'Hello, my order 4821 lamp came broken when I opened the parcel.',
            quality: 'acceptable',
            feedback: 'Clear and polite; "arrived damaged/cracked" sounds slightly more idiomatic than "came broken".',
            partnerReply: 'Sorry about that! I have order #4821 open now. Was the shipping box crushed on the outside?',
          },
          {
            text: 'Your company sent me bad lamp. Fix it.',
            quality: 'awkward',
            feedback: 'Aggressive phrasing slows resolution. Calm factual phrasing ("arrived cracked") works much better.',
            partnerReply: 'I apologize for the trouble. Could you share your order number so I can check it?',
          },
        ],
      },
      {
        id: 'dlg-m3-t2',
        partnerLine: 'Would you prefer a full refund, or should we ship out a replacement right away?',
        contextCue: 'Choose a free replacement and ask if you need to mail back the broken lamp.',
        options: [
          {
            text: 'I’d love a replacement, please. Do I need to send the damaged one back, or are photos enough?',
            quality: 'optimal',
            feedback: 'Polite, proactive, and natural—"send the damaged one back" is textbook spoken English.',
            partnerReply: 'Just email two quick photos to our support link—no need to pack up broken ceramic.',
          },
          {
            text: 'A replacement is better. Should I return the broken lamp?',
            quality: 'acceptable',
            feedback: 'Concise and clear.',
            partnerReply: 'No need to mail it back—two quick photos by email are plenty.',
          },
          {
            text: 'Send new one. I will not go post office.',
            quality: 'awkward',
            feedback: 'Soften into a question: "Would it be possible to just send photos instead of mailing it back?"',
            partnerReply: 'Don’t worry—photos by email are all we need to approve the replacement.',
          },
        ],
      },
      {
        id: 'dlg-m3-t3',
        partnerLine: 'I’ve emailed you the quick upload link. Once those photos arrive, we’ll dispatch the new lamp via express courier.',
        contextCue: 'Confirm when the replacement should arrive and verify your street address.',
        options: [
          {
            text: 'Perfect—roughly how many business days will express shipping take, and is it still going to 14 Cedar Lane?',
            quality: 'optimal',
            feedback: 'Thorough and fluent—"business days" and "is it still going to..." prevent delivery mix-ups.',
            partnerReply: 'Yes, 14 Cedar Lane is confirmed, and express delivery takes two business days.',
          },
          {
            text: 'Okay, when will it arrive? Please check my address is 14 Cedar Lane.',
            quality: 'acceptable',
            feedback: 'Clear and effective.',
            partnerReply: 'Confirmed for 14 Cedar Lane—it should reach you within two business days.',
          },
          {
            text: 'Fast courier means tomorrow? Address same.',
            quality: 'awkward',
            feedback: 'Use full polite questions: "When can I expect it to arrive, and can we confirm the address?"',
            partnerReply: 'It takes two business days, and I’ve confirmed 14 Cedar Lane on file.',
          },
        ],
      },
      {
        id: 'dlg-m3-t4',
        partnerLine: 'You’ll get a tracking alert as soon as it leaves our warehouse. Is there anything else I can help with?',
        contextCue: 'Thank Sam warmly for handling it smoothly.',
        options: [
          {
            text: 'That covers everything—thanks so much for sorting that out so quickly, Sam!',
            quality: 'optimal',
            feedback: '"Sorting that out" is an authentically natural phrasal verb for resolving an issue.',
            partnerReply: 'Happy to help! Have a wonderful rest of your week.',
          },
          {
            text: 'No, that’s all. Thank you for your help today.',
            quality: 'acceptable',
            feedback: 'Warm, polite, and professional.',
            partnerReply: 'You’re very welcome—take care!',
          },
          {
            text: 'Nothing else. Bye.',
            quality: 'awkward',
            feedback: 'A quick thank-you leaves a much friendlier impression after helpful service.',
            partnerReply: 'Thanks for calling—have a nice day.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-m4',
    title: 'Giving Constructive Feedback to a Teammate',
    level: 'intermediate',
    cefr: 'B2',
    setting: '1-on-1 Design Review',
    partnerRole: 'Colleague (Alex)',
    goal: 'Praise strong visual clarity in a presentation deck while diplomatically suggesting tighter slides and clearer metrics.',
    keyExpressions: [
      { expression: 'What really stood out to me was...', meaning: 'Warm, specific way to lead with genuine praise.' },
      { expression: 'One small thing that could make it even stronger...', meaning: 'Diplomatic bridge into constructive critique.' },
      { expression: 'How does that sound to you?', meaning: 'Collaborative check-in that invites ownership rather than dictating.' },
    ],
    turns: [
      {
        id: 'dlg-m4-t1',
        partnerLine: 'Thanks for taking a look at my client presentation draft! Be honest—how is it shaping up?',
        contextCue: 'Start with specific praise before transitioning gently to one area for improvement.',
        options: [
          {
            text: 'The opening narrative really stood out to me—it’s super clear. One thing that could make the middle section even stronger is trimming some text on slides four and five.',
            quality: 'optimal',
            feedback: 'Textbook constructive feedback: specific praise followed by a concrete, actionable suggestion.',
            partnerReply: 'Good catch—I worried those middle slides felt a bit dense. Were the charts hard to scan too?',
          },
          {
            text: 'I liked the beginning a lot, but slides four and five have too many words.',
            quality: 'acceptable',
            feedback: 'Honest and clear, though "trimming some text could make it even stronger" lands more collaboratively.',
            partnerReply: 'Fair point—I packed a lot in there. Did the charts feel crowded as well?',
          },
          {
            text: 'Honestly, the middle slides are way too messy and boring.',
            quality: 'awkward',
            feedback: 'Harsh adjectives ("messy", "boring") put colleagues on the defensive. Focus on concrete improvements.',
            partnerReply: 'Oh—okay, let me see what I can simplify in the middle.',
          },
        ],
      },
      {
        id: 'dlg-m4-t2',
        partnerLine: 'Did the quarterly metrics chart feel clear enough, or should I simplify the numbers?',
        contextCue: 'Suggest highlighting only the top two metrics and moving full details to an appendix slide.',
        options: [
          {
            text: 'The data itself is solid! Pulling out just the top two headline figures and tucking the full table into an appendix would help executives grasp the takeaway immediately.',
            quality: 'optimal',
            feedback: 'Insightful and respectful—"headline figures" and "appendix" are crisp workplace terms.',
            partnerReply: 'That’s a smart call—then I still have the full table ready if they ask follow-up questions.',
          },
          {
            text: 'Maybe show only two main numbers on that slide and put the rest at the end.',
            quality: 'acceptable',
            feedback: 'Practical and clear suggestion.',
            partnerReply: 'Good idea—moving the detailed table to the back keeps it clean.',
          },
          {
            text: 'Delete all the numbers except two because nobody reads tables.',
            quality: 'awkward',
            feedback: 'Keep the tone collaborative and avoid absolute dismissals like "nobody reads tables".',
            partnerReply: 'I’ll trim the main slide down and keep the backup figures handy.',
          },
        ],
      },
      {
        id: 'dlg-m4-t3',
        partnerLine: 'Do you think I should rehearse the closing recommendation out loud before tomorrow’s meeting?',
        contextCue: 'Offer to do a quick five-minute dry run together this afternoon.',
        options: [
          {
            text: 'Definitely—if you’d like, I’m happy to do a five-minute dry run with you around three so we can check the pacing.',
            quality: 'optimal',
            feedback: 'Generous, specific, and idiomatic ("do a dry run" = practice a presentation beforehand).',
            partnerReply: 'That would be huge! Let’s meet at three in the quiet booth.',
          },
          {
            text: 'Yes, good idea. We can practice together at three if you want.',
            quality: 'acceptable',
            feedback: 'Friendly and helpful.',
            partnerReply: 'Awesome, let’s do three o’clock!',
          },
          {
            text: 'Yes, you definitely need more practice before speaking.',
            quality: 'awkward',
            feedback: 'Sounds patronizing. Frame practice as a helpful team habit instead.',
            partnerReply: 'Alright, I’ll run through it a few times this afternoon.',
          },
        ],
      },
      {
        id: 'dlg-m4-t4',
        partnerLine: 'Thanks again for the thoughtful notes—I feel much more confident about tomorrow now.',
        contextCue: 'Close warmly and express confidence in their presentation.',
        options: [
          {
            text: 'Anytime, Alex! You’ve done the hard thinking already—it’s going to land really well.',
            quality: 'optimal',
            feedback: 'Encouraging and genuinely fluent ("land really well" = be warmly received).',
            partnerReply: 'Appreciate it—see you at three!',
          },
          {
            text: 'You’re welcome! Good luck tomorrow.',
            quality: 'acceptable',
            feedback: 'Polite and friendly.',
            partnerReply: 'Thanks—talk soon!',
          },
          {
            text: 'Just make sure you fix those slides first.',
            quality: 'awkward',
            feedback: 'Ending on a nag undercuts trust; close with warmth and encouragement.',
            partnerReply: 'Will do—I’ll update them right away.',
          },
        ],
      },
    ],
  },

  // ================= ADVANCED (C1–C2) =================
  {
    id: 'dlg-m5',
    title: 'Fielding a Tough Question in a Panel Q&A',
    level: 'advanced',
    cefr: 'C1',
    setting: 'Industry Conference Auditorium',
    partnerRole: 'Skeptical Panel Moderator',
    goal: 'Acknowledge a sharp critique with composure, cite balanced evidence, and pivot cleanly to long-term strategy.',
    keyExpressions: [
      { expression: 'That’s a fair challenge, and it gets to the heart of...', meaning: 'Signals calm equanimity and confidence under scrutiny.' },
      { expression: 'Rather than viewing those goals as mutually exclusive...', meaning: 'Reframes a binary trap into nuanced strategic thinking.' },
      { expression: 'What the empirical data actually show is...', meaning: 'Anchors your response in verifiable evidence rather than opinion.' },
    ],
    turns: [
      {
        id: 'dlg-m5-t1',
        partnerLine: 'Your pilot sounds promising on paper, yet critics argue that prioritizing offline-first tools sacrifices seamless team collaboration. Isn’t that a fundamental trade-off?',
        contextCue: 'Acknowledge the valid concern calmly without getting defensive, then reframe the false choice.',
        options: [
          {
            text: 'That’s a fair challenge, and it gets straight to the heart of software design. Rather than treating privacy and collaboration as mutually exclusive, we separate personal reflection from selective, opt-in exports.',
            quality: 'optimal',
            feedback: 'Poised, executive-level rhetoric: validates the questioner while dismantling the binary framing.',
            partnerReply: 'Interesting distinction—so you’re saying not every learning moment belongs in a real-time cloud feed?',
          },
          {
            text: 'I understand why critics say that, though I think users can still export files when they want to share.',
            quality: 'acceptable',
            feedback: 'Reasonable and calm, though slightly less authoritative on a conference stage.',
            partnerReply: 'So you view sharing as deliberate rather than constant?',
          },
          {
            text: 'Those critics completely misunderstand how our platform works.',
            quality: 'awkward',
            feedback: 'Dismissing critics bluntly sounds defensive in formal Q&A. Acknowledge the kernel of truth first.',
            partnerReply: 'Alright, then clarify how you address collaboration in practice.',
          },
        ],
      },
      {
        id: 'dlg-m5-t2',
        partnerLine: 'Still, do learners genuinely stick with calm tools when there are no noisy leaderboards pushing them every hour?',
        contextCue: 'Point to empirical retention patterns and distinguish short-term spikes from durable mastery.',
        options: [
          {
            text: 'What longitudinal data actually show is that coercive alerts create brief engagement spikes followed by burnout, whereas intrinsic clarity sustains steady multi-month retention.',
            quality: 'optimal',
            feedback: 'Crisp C1 contrast ("coercive alerts" vs. "intrinsic clarity") grounded in long-term evidence.',
            partnerReply: 'That aligns with what several university educators on our morning panel reported as well.',
          },
          {
            text: 'In our experience, loud reminders annoy people after a few weeks, so calm tools keep them longer.',
            quality: 'acceptable',
            feedback: 'Clear and persuasive; elevating to "engagement spikes vs. multi-month retention" adds C1 polish.',
            partnerReply: 'Interesting—that echoes comments from our morning education panel.',
          },
          {
            text: 'Leaderboards are terrible and nobody serious likes them.',
            quality: 'awkward',
            feedback: 'Overgeneralizing weakens credibility in analytical forums. Ground claims in nuanced evidence.',
            partnerReply: 'Yet several major apps still report strong numbers with them—so nuance matters.',
          },
        ],
      },
      {
        id: 'dlg-m5-t3',
        partnerLine: 'We have thirty seconds left. If city leaders or schools adopt one takeaway from your talk tomorrow, what should it be?',
        contextCue: 'Deliver a memorable, concise closing principle.',
        options: [
          {
            text: 'Audit tools not by how many notifications they send, but by how much calm, independent fluency learners retain six months later.',
            quality: 'optimal',
            feedback: 'Memorable parallel antithesis ("not by X, but by Y")—ideal keynote closing cadence.',
            partnerReply: 'A crisp note to finish on. Thank you for a genuinely thought-provoking session!',
          },
          {
            text: 'Choose simple tools that work offline and help students focus every day.',
            quality: 'acceptable',
            feedback: 'Clear and direct, though less rhetorically memorable.',
            partnerReply: 'Thank you for sharing your perspective with us today!',
          },
          {
            text: 'There are actually five separate recommendations I want to list quickly first...',
            quality: 'awkward',
            feedback: 'Respecting a moderator’s 30-second cue with one distilled takeaway demonstrates command.',
            partnerReply: 'We’re right at time, so we’ll have to leave it there—thank you!',
          },
        ],
      },
      {
        id: 'dlg-m5-t4',
        partnerLine: 'Please join me in thanking our speaker—and feel free to continue the discussion in the atrium.',
        contextCue: 'Thank the moderator and audience graciously.',
        options: [
          {
            text: 'Thank you for the sharp questions—I’d be delighted to continue the conversation outside.',
            quality: 'optimal',
            feedback: 'Warm, poised, and gracious—completes a strong stage presence.',
            partnerReply: 'Thanks again—wonderful having you on the panel!',
          },
          {
            text: 'Thank you everyone for listening.',
            quality: 'acceptable',
            feedback: 'Polite and classic.',
            partnerReply: 'Thank you—enjoy the afternoon sessions!',
          },
          {
            text: 'Okay, bye everyone.',
            quality: 'awkward',
            feedback: 'Too casual for a conference stage; thank both the moderator and audience briefly.',
            partnerReply: 'Thanks again for joining us today.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-m6',
    title: 'Negotiating Scope & Fees With an Enterprise Client',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Executive Contract Call',
    partnerRole: 'VP of Procurement',
    goal: 'Hold firm on fair pricing while offering phased scope options that meet the client’s quarterly budget.',
    keyExpressions: [
      { expression: 'To keep quality commensurate with...', meaning: 'Connects fee directly to measurable craftsmanship rather than arbitrary markup.' },
      { expression: 'Rather than discounting our core rate, we can...', meaning: 'Protects value while signaling collaborative flexibility.' },
      { expression: 'Would a phased rollout align with...?', meaning: 'Steers stalled price talks toward constructive structure.' },
    ],
    turns: [
      {
        id: 'dlg-m6-t1',
        partnerLine: 'We really liked your proposal, though our Q3 budget is capped twenty percent below your quote. Can you trim the fee to match our ceiling?',
        contextCue: 'Decline an unconditioned discount politely while opening a collaborative scope discussion.',
        options: [
          {
            text: 'I appreciate your candor on the Q3 ceiling. Rather than cutting corners on quality by discounting the core rate, let’s adjust the initial scope so Phase One fits cleanly inside your budget.',
            quality: 'optimal',
            feedback: 'Masterful negotiation framing: protects rate integrity while aligning immediately with the client’s constraint.',
            partnerReply: 'I respect that—walk me through what Phase One would still cover by September.',
          },
          {
            text: 'We cannot lower our price by twenty percent, but maybe we can remove a few tasks.',
            quality: 'acceptable',
            feedback: 'Clear boundary, though framing it positively around "Phase One" sounds more strategic.',
            partnerReply: 'Fair enough. What deliverables would stay in the first phase?',
          },
          {
            text: 'No, our price is completely fixed—take it or leave it.',
            quality: 'awkward',
            feedback: 'Intransigent ultimatums close doors. Pair firm pricing with flexible phasing.',
            partnerReply: 'Understood—we may need to explore other vendors then.',
          },
        ],
      },
      {
        id: 'dlg-m6-t2',
        partnerLine: 'Leadership still needs the customer audit and executive roadmap before the September board review. Can Phase One include both?',
        contextCue: 'Confirm both priority items in Phase One and move secondary workshops cleanly to Q4.',
        options: [
          {
            text: 'Yes—Phase One can deliver the full empirical audit and board roadmap by September 10, while shifting the regional staff workshops into Q4 once new budget opens.',
            quality: 'optimal',
            feedback: 'Concrete date, clean separation of priorities, and seamless alignment with their budget cycle.',
            partnerReply: 'Shifting the workshops to Q4 actually helps our operations calendar too.',
          },
          {
            text: 'Yes, we can do the audit and roadmap first, and save workshops for later.',
            quality: 'acceptable',
            feedback: 'Clear and workable; naming a firm target date increases executive confidence.',
            partnerReply: 'That could work nicely with our autumn schedule.',
          },
          {
            text: 'Maybe, if your team stops delaying our meetings.',
            quality: 'awkward',
            feedback: 'Never introduce blame during contract scoping; express timeline dependencies neutrally.',
            partnerReply: 'Let’s make sure we put clear response timelines in writing.',
          },
        ],
      },
      {
        id: 'dlg-m6-t3',
        partnerLine: 'If we confirm both phases together in one master agreement, could we lock in this year’s daily rate for Q4 as well?',
        contextCue: 'Accept the rate lock graciously as a win-win concession tied to signing both phases.',
        options: [
          {
            text: 'Provided both phases are confirmed in the master agreement by Friday, we’d be delighted to lock in this year’s rate for Q4.',
            quality: 'optimal',
            feedback: 'Classic conditional concession ("Provided... we’d be delighted to...")—polite, crisp, and mutually rewarding.',
            partnerReply: 'Done. Send over the revised statement of work and I’ll route it to legal this afternoon.',
          },
          {
            text: 'Sure, if you sign for both phases this week, we can keep the same rate.',
            quality: 'acceptable',
            feedback: 'Clear and commercially sound.',
            partnerReply: 'Great—please send the updated statement of work today.',
          },
          {
            text: 'Fine, whatever helps close the deal faster.',
            quality: 'awkward',
            feedback: 'Casual resignation erodes perceived value. Frame concessions intentionally.',
            partnerReply: 'Alright, send the revised paperwork over when ready.',
          },
        ],
      },
      {
        id: 'dlg-m6-t4',
        partnerLine: 'Thanks for working through the numbers constructively—looking forward to kicking this off.',
        contextCue: 'Close cleanly with next step and exact timing.',
        options: [
          {
            text: 'Likewise—you’ll have the revised statement of work in your inbox before four o’clock today. Looking forward to partnering!',
            quality: 'optimal',
            feedback: 'Crisp, reliable, and high-trust closing with an exact delivery commitment.',
            partnerReply: 'Excellent—speak soon!',
          },
          {
            text: 'Thank you, I’ll email the document later today.',
            quality: 'acceptable',
            feedback: 'Polite and professional.',
            partnerReply: 'Sounds good—thanks again.',
          },
          {
            text: 'Okay, talk whenever legal finishes.',
            quality: 'awkward',
            feedback: 'Always state your own concrete next action and timeframe to keep momentum.',
            partnerReply: 'Right—please send the draft over first.',
          },
        ],
      },
    ],
  },
];
