import type { DialogueScenario } from '../types';

export const ULTRA_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ===================== BEGINNER (A1–A2) — 4 SCENARIOS =====================
  {
    id: 'dlg-ult-b1',
    title: 'Checking Into a Cozy Guesthouse',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Small Coastal Guesthouse Reception',
    partnerRole: 'Front Desk Host',
    goal: 'Confirm your reservation politely, ask about breakfast hours, and request a quiet room away from the street.',
    keyExpressions: [
      { expression: 'I have a reservation under...', meaning: 'Standard way to give your name when checking in.' },
      { expression: 'Is breakfast included?', meaning: 'Polite way to ask whether morning meals are part of the room price.' },
      { expression: 'Could I possibly have...?', meaning: 'Warm, courteous way to make a special room request.' },
    ],
    turns: [
      {
        id: 'dlg-ult-b1-t1',
        partnerLine: 'Welcome to Harbor View Guesthouse! How can I help you this afternoon?',
        contextCue: 'Greet the host and confirm your two-night reservation.',
        options: [
          {
            text: 'Hello! I have a reservation for two nights under the name Alex Rivera.',
            quality: 'optimal',
            feedback: 'Clear, polite, and gives both your stay length and booking name right away.',
            partnerReply: 'Lovely—I see your booking right here, Alex! May I glance at your ID for a moment?',
          },
          {
            text: 'Hi, I booked a room for two nights. My name is Alex.',
            quality: 'acceptable',
            feedback: 'Friendly and clear, though giving your full name speeds up check-in.',
            partnerReply: 'Welcome, Alex! Could you share your last name and ID so I can confirm?',
          },
          {
            text: 'Room key please. Two nights.',
            quality: 'awkward',
            feedback: 'Short commands feel abrupt in hospitality; start with a warm greeting and full sentence.',
            partnerReply: 'Of course—let me just find your reservation under your name first.',
          },
        ],
      },
      {
        id: 'dlg-ult-b1-t2',
        partnerLine: 'Everything looks set! Do you have any room preferences before I hand over your key?',
        contextCue: 'Politely ask if a quiet room facing the garden is available.',
        options: [
          {
            text: 'If possible, could I have a quiet room facing the garden?',
            quality: 'optimal',
            feedback: '“If possible, could I…” is textbook polite English for hospitality requests.',
            partnerReply: 'You’re in luck—Room 204 overlooks our rose garden and stays very peaceful.',
          },
          {
            text: 'Do you have a quiet room not on the street?',
            quality: 'acceptable',
            feedback: 'Clearly understood; softening with “facing the garden” or “away from the street” sounds even smoother.',
            partnerReply: 'Yes! Room 204 faces the back garden, away from traffic.',
          },
          {
            text: 'I don’t want loud street room.',
            quality: 'awkward',
            feedback: 'Frame preferences positively (“a quiet room”) rather than blunt negatives.',
            partnerReply: 'No problem at all—I’ll place you in a quiet garden room upstairs.',
          },
        ],
      },
      {
        id: 'dlg-ult-b1-t3',
        partnerLine: 'Here is your key card for Room 204 on the second floor. Any questions about the guesthouse?',
        contextCue: 'Ask what time breakfast is served and whether it is included.',
        options: [
          {
            text: 'Thank you! What time is breakfast served, and is it included with the room?',
            quality: 'optimal',
            feedback: 'Natural passive (“is breakfast served”) and combines two helpful questions smoothly.',
            partnerReply: 'Yes, it’s included! We serve fresh pastries and hot eggs from seven to ten in the sunlit conservatory.',
          },
          {
            text: 'Thanks. When is breakfast and is it free?',
            quality: 'acceptable',
            feedback: 'Clear and direct, though “included” sounds a bit more natural than “free” at hotels.',
            partnerReply: 'Breakfast is included in your stay, from seven to ten every morning.',
          },
          {
            text: 'Breakfast time when? Pay extra?',
            quality: 'awkward',
            feedback: 'Use full question structure (“What time is…?” / “Is it included?”) for polite clarity.',
            partnerReply: 'Breakfast runs from seven to ten, and there is no extra charge.',
          },
        ],
      },
      {
        id: 'dlg-ult-b1-t4',
        partnerLine: 'Would you like a local walking map of the harbor before you head upstairs?',
        contextCue: 'Accept warmly and thank the host.',
        options: [
          {
            text: 'That would be wonderful, thank you so much for your help!',
            quality: 'optimal',
            feedback: 'Warm, appreciative, and completely natural.',
            partnerReply: 'My pleasure! Enjoy your stay, and let us know if you need anything at all.',
          },
          {
            text: 'Yes please, thank you.',
            quality: 'acceptable',
            feedback: 'Polite and concise—always works well.',
            partnerReply: 'Here you go! Have a relaxing evening.',
          },
          {
            text: 'Give map, okay.',
            quality: 'awkward',
            feedback: 'Accept offers with “Yes, please” or “That would be great, thank you.”',
            partnerReply: 'Here is a harbor map for you—enjoy your room!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-b2',
    title: 'Borrowing a Book at the Public Library',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Neighborhood Public Library Desk',
    partnerRole: 'Librarian',
    goal: 'Ask for a short-story recommendation, check the borrowing period, and learn how to renew a book.',
    keyExpressions: [
      { expression: 'I’m looking for...', meaning: 'Simple, natural way to describe what you want to find.' },
      { expression: 'How long can I keep it?', meaning: 'Everyday way to ask the loan period.' },
      { expression: 'Can I renew it online?', meaning: 'Asking whether you can extend the due date from home.' },
    ],
    turns: [
      {
        id: 'dlg-ult-b2-t1',
        partnerLine: 'Good afternoon! Are you finding everything alright today?',
        contextCue: 'Ask for help finding an easy collection of English short stories.',
        options: [
          {
            text: 'Hi! I’m looking for a collection of easy English short stories. Could you recommend one?',
            quality: 'optimal',
            feedback: 'Polite, specific, and naturally invites a recommendation.',
            partnerReply: 'I’d love to! Follow me to the second aisle—we have a wonderful graded fiction shelf.',
          },
          {
            text: 'Hello, do you have easy English story books?',
            quality: 'acceptable',
            feedback: 'Clear and helpful; “short stories” or “graded readers” makes it even more precise.',
            partnerReply: 'Yes, we have a whole section of short stories right over here.',
          },
          {
            text: 'Where easy English book?',
            quality: 'awkward',
            feedback: 'Remember to include the verb “are” and polite phrasing: “Where can I find…?”',
            partnerReply: 'Right this way—let me show you our English readers.',
          },
        ],
      },
      {
        id: 'dlg-ult-b2-t2',
        partnerLine: 'This collection about coastal towns is a reader favorite. Would you like to check it out?',
        contextCue: 'Say yes and ask how long you may borrow it.',
        options: [
          {
            text: 'Yes, please! How long can I keep it before it’s due back?',
            quality: 'optimal',
            feedback: 'Natural phrasing (“due back”) and crisp question order.',
            partnerReply: 'Standard loans are three weeks, so it won’t be due until the twenty-fourth.',
          },
          {
            text: 'Yes, I want it. How many days can I borrow?',
            quality: 'acceptable',
            feedback: 'Understandable; “How long can I keep it?” is more idiomatic.',
            partnerReply: 'You can keep it for twenty-one days.',
          },
          {
            text: 'Yes. Return date what?',
            quality: 'awkward',
            feedback: 'Form complete questions with “When is it due?” or “How long can I keep it?”.',
            partnerReply: 'It’s due back in three weeks—I’ll print a slip for you.',
          },
        ],
      },
      {
        id: 'dlg-ult-b2-t3',
        partnerLine: 'Here is your receipt with the due date stamped at the bottom.',
        contextCue: 'Ask whether it is possible to renew the book online if you need extra time.',
        options: [
          {
            text: 'Great! If I need a few extra days, can I renew it online?',
            quality: 'optimal',
            feedback: 'Smooth first conditional (“If I need…, can I…?”) and exact library verb (“renew”).',
            partnerReply: 'Absolutely! Just log in with your library card number and click Renew up to twice.',
          },
          {
            text: 'Can I make the time longer on your website?',
            quality: 'acceptable',
            feedback: 'Clearly conveys the idea; remember the handy library verb “renew”!',
            partnerReply: 'Yes, you can easily renew your book on our website.',
          },
          {
            text: 'More days internet possible?',
            quality: 'awkward',
            feedback: 'Use full modal questions like “Can I renew it online?”',
            partnerReply: 'Yes, online renewals are free unless someone else reserves it.',
          },
        ],
      },
      {
        id: 'dlg-ult-b2-t4',
        partnerLine: 'Is there anything else I can help you find today?',
        contextCue: 'Decline politely and thank the librarian.',
        options: [
          {
            text: 'That’s everything for today, thank you so much! Have a lovely afternoon.',
            quality: 'optimal',
            feedback: 'Warm, natural closing.',
            partnerReply: 'You too—enjoy the stories!',
          },
          {
            text: 'No, that is all. Thanks!',
            quality: 'acceptable',
            feedback: 'Clean and polite.',
            partnerReply: 'Happy reading!',
          },
          {
            text: 'Nothing. Bye.',
            quality: 'awkward',
            feedback: 'Adding “thanks” or “that’s all for today” keeps the goodbye warm.',
            partnerReply: 'Alright, see you next time!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-b3',
    title: 'Buying Fresh Produce at a Farmers’ Market',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Open-Air Saturday Market Stall',
    partnerRole: 'Orchard Grower',
    goal: 'Ask which apples are best for baking, purchase a kilo politely, and ask about payment methods.',
    keyExpressions: [
      { expression: 'Which ones are best for...?', meaning: 'Great way to ask a vendor for advice.' },
      { expression: 'Could I have a kilo of...?', meaning: 'Polite way to request a specific amount.' },
      { expression: 'Do you take cards, or is it cash only?', meaning: 'Natural way to check payment options.' },
    ],
    turns: [
      {
        id: 'dlg-ult-b3-t1',
        partnerLine: 'Morning! We picked four kinds of orchard apples yesterday—are you looking for sweet or tart?',
        contextCue: 'Explain that you want to bake an apple pie and ask which variety works best.',
        options: [
          {
            text: 'Good morning! I’m planning to bake an apple pie—which ones are best for baking?',
            quality: 'optimal',
            feedback: 'Friendly, clear context, and uses the natural phrase “best for baking”.',
            partnerReply: 'These crisp green Pippin apples hold their shape wonderfully in the oven!',
          },
          {
            text: 'Hi! Which apples are good to cook pie?',
            quality: 'acceptable',
            feedback: 'Understood right away; “bake a pie” collocates more naturally than “cook pie”.',
            partnerReply: 'Go for the crisp green ones right here—they bake like a dream.',
          },
          {
            text: 'Pie apples give me.',
            quality: 'awkward',
            feedback: 'Use polite questions (“Which ones are best for…?”) instead of commands.',
            partnerReply: 'Sure—the crisp green Pippins are my top pick for pies.',
          },
        ],
      },
      {
        id: 'dlg-ult-b3-t2',
        partnerLine: 'How many of the green Pippins would you like today?',
        contextCue: 'Ask politely for one kilo of green apples and a small jar of honey.',
        options: [
          {
            text: 'Could I have about a kilo of those, plus one small jar of wildflower honey, please?',
            quality: 'optimal',
            feedback: 'Smooth, natural combination of two items with polite framing.',
            partnerReply: 'Coming right up! That’s one generous kilo and our fresh spring honey.',
          },
          {
            text: 'I want one kilo and a small honey.',
            quality: 'acceptable',
            feedback: 'Clear, though “Could I have…” and “a jar of honey” sound much more natural.',
            partnerReply: 'Sure thing—one kilo of apples and a small jar of honey.',
          },
          {
            text: 'One kilo apple. Small honey.',
            quality: 'awkward',
            feedback: 'Remember plural “apples” and polite sentence structure.',
            partnerReply: 'Got it—let me weigh a kilo of apples for you.',
          },
        ],
      },
      {
        id: 'dlg-ult-b3-t3',
        partnerLine: 'Altogether that comes to eleven dollars and fifty cents.',
        contextCue: 'Ask politely if the stall accepts card payments or cash only.',
        options: [
          {
            text: 'Do you take cards, or is it cash only?',
            quality: 'optimal',
            feedback: 'Idiomatic everyday English—sounds completely native.',
            partnerReply: 'We take both! You can just tap your card right on the little reader here.',
          },
          {
            text: 'Can I pay by credit card here?',
            quality: 'acceptable',
            feedback: 'Polite and completely clear.',
            partnerReply: 'Yes, tap right here whenever you’re ready.',
          },
          {
            text: 'Card okay or money only?',
            quality: 'awkward',
            feedback: 'Use “cash” rather than “money” when contrasting with card payments.',
            partnerReply: 'Cards are totally fine—just tap the reader.',
          },
        ],
      },
      {
        id: 'dlg-ult-b3-t4',
        partnerLine: 'All set! Do you need a paper bag, or did you bring your own?',
        contextCue: 'Say you brought your own tote bag and wish the grower a great day.',
        options: [
          {
            text: 'I brought my own canvas bag, thanks! Have a wonderful Saturday.',
            quality: 'optimal',
            feedback: 'Warm, eco-friendly, and natural closing.',
            partnerReply: 'Thank you—good luck with that apple pie!',
          },
          {
            text: 'No bag needed, I have one. Bye!',
            quality: 'acceptable',
            feedback: 'Friendly and concise.',
            partnerReply: 'Enjoy the apples!',
          },
          {
            text: 'No paper. I have.',
            quality: 'awkward',
            feedback: 'Complete the verb object: “I brought my own bag, thanks.”',
            partnerReply: 'No problem—have a great weekend!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-b4',
    title: 'Visiting a Clinic for a Mild Cold',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Neighborhood Walk-In Clinic',
    partnerRole: 'Nurse Practitioner',
    goal: 'Describe simple symptoms clearly, mention how long they have lasted, and confirm dosage instructions.',
    keyExpressions: [
      { expression: 'I’ve had a sore throat since...', meaning: 'Present Perfect linking a symptom from its start until now.' },
      { expression: 'I don’t have a fever.', meaning: 'Clear way to report normal body temperature.' },
      { expression: 'How often should I take this?', meaning: 'Essential safety question for any medication.' },
    ],
    turns: [
      {
        id: 'dlg-ult-b4-t1',
        partnerLine: 'Hello! Have a seat. What brings you into the clinic today?',
        contextCue: 'Explain that you have had a sore throat and mild cough for three days.',
        options: [
          {
            text: 'Hi! I’ve had a sore throat and a mild cough for about three days now.',
            quality: 'optimal',
            feedback: 'Spot-on Present Perfect (“I’ve had… for three days”) for symptoms continuing until today.',
            partnerReply: 'I’m sorry you’re feeling under the weather. Have you noticed any fever or body aches?',
          },
          {
            text: 'Hello, my throat hurts and I cough since three days.',
            quality: 'acceptable',
            feedback: 'Clear enough, though remember “for three days” (duration) and Present Perfect “have had”.',
            partnerReply: 'Got it. Have you had a fever at all over the past three days?',
          },
          {
            text: 'Throat pain. Cough three days.',
            quality: 'awkward',
            feedback: 'Using full sentences helps clinicians understand your timeline accurately.',
            partnerReply: 'Okay, let’s check your throat and temperature right away.',
          },
        ],
      },
      {
        id: 'dlg-ult-b4-t2',
        partnerLine: 'Have you had a fever or any allergies to common medicines?',
        contextCue: 'Report that you have no fever and no known medicine allergies.',
        options: [
          {
            text: 'No fever so far—I checked this morning—and I don’t have any known allergies.',
            quality: 'optimal',
            feedback: 'Clear, reassuring, and uses natural medical phrasing (“known allergies”).',
            partnerReply: 'Good news—your lungs sound clear and it looks like a mild seasonal cold.',
          },
          {
            text: 'No fever and no allergies.',
            quality: 'acceptable',
            feedback: 'Concise and completely clear.',
            partnerReply: 'Great, everything looks mild and routine.',
          },
          {
            text: 'Fever not. Allergy never.',
            quality: 'awkward',
            feedback: 'Use standard negative verbs: “I don’t have a fever or any allergies.”',
            partnerReply: 'Alright, good to know—no fever or allergies.',
          },
        ],
      },
      {
        id: 'dlg-ult-b4-t3',
        partnerLine: 'I recommend warm fluids, extra rest, and these soothing lozenges from the pharmacy.',
        contextCue: 'Ask how often you should take the lozenges and when to come back if you don’t improve.',
        options: [
          {
            text: 'Thank you. How often should I take them, and when should I return if I don’t feel better?',
            quality: 'optimal',
            feedback: 'Responsible, polite, and grammatically crisp.',
            partnerReply: 'One every three to four hours as needed, and come back if it hasn’t improved within five days.',
          },
          {
            text: 'How many times per day? What if I stay sick?',
            quality: 'acceptable',
            feedback: 'Gets the essential information across clearly.',
            partnerReply: 'Up to six lozenges a day, and check back in if symptoms last past five days.',
          },
          {
            text: 'Eat how much? Sick again then what?',
            quality: 'awkward',
            feedback: 'In English we “take” medicine/lozenges rather than “eat” them.',
            partnerReply: 'Take one every few hours, and visit again if you aren’t better by Monday.',
          },
        ],
      },
      {
        id: 'dlg-ult-b4-t4',
        partnerLine: 'I’ve written all the care notes on this slip for you. Take it easy for a couple of days!',
        contextCue: 'Thank the nurse warmly.',
        options: [
          {
            text: 'Thanks so much—I really appreciate your help. Have a calm rest of your day!',
            quality: 'optimal',
            feedback: 'Warm, natural, and courteous.',
            partnerReply: 'You’re very welcome—feel better soon!',
          },
          {
            text: 'Thank you very much. Goodbye!',
            quality: 'acceptable',
            feedback: 'Polite and friendly.',
            partnerReply: 'Get plenty of rest—take care!',
          },
          {
            text: 'Okay, bye.',
            quality: 'awkward',
            feedback: 'A quick “Thank you” shows appreciation after medical care.',
            partnerReply: 'Take care and drink plenty of water!',
          },
        ],
      },
    ],
  },

  // ===================== INTERMEDIATE (B1–B2) — 4 SCENARIOS =====================
  {
    id: 'dlg-ult-i1',
    title: 'Handling a Mixed-Up Hotel Room Gracefully',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'City Boutique Hotel Front Desk',
    partnerRole: 'Duty Manager',
    goal: 'Point out calmly that you booked a double bed rather than twin beds, explore fair options, and close professionally.',
    keyExpressions: [
      { expression: 'There seems to have been a small mix-up...', meaning: 'Diplomatic way to report a mistake without blaming anyone.' },
      { expression: 'Would it be possible to switch to...?', meaning: 'Solution-focused polite request.' },
      { expression: 'I really appreciate you sorting this out.', meaning: 'Warm acknowledgement of problem-solving.' },
    ],
    turns: [
      {
        id: 'dlg-ult-i1-t1',
        partnerLine: 'Good evening! I hope your room on the fourth floor is comfortable so far?',
        contextCue: 'Politely explain there seems to be a mix-up: you booked a queen bed, not two single beds.',
        options: [
          {
            text: 'Thanks for checking—actually, there seems to have been a small mix-up. My confirmation lists a queen bed, whereas Room 408 has two twin beds.',
            quality: 'optimal',
            feedback: 'Calm, diplomatic, and cites specific confirmation details without sounding hostile.',
            partnerReply: 'Oh, I sincerely apologize for that! Let me pull up your confirmation and check our queen availability right away.',
          },
          {
            text: 'Actually, my room has two small beds, but I reserved one big bed.',
            quality: 'acceptable',
            feedback: 'Clear and polite; “queen/double bed” and “twin beds” are the standard hotel terms.',
            partnerReply: 'I’m so sorry about that—let me check which double rooms are open tonight.',
          },
          {
            text: 'You gave me the wrong room! Fix it immediately.',
            quality: 'awkward',
            feedback: 'Blaming language makes service staff defensive; calm, factual phrasing gets faster solutions.',
            partnerReply: 'I apologize for the mistake—let me see what we can switch you into.',
          },
        ],
      },
      {
        id: 'dlg-ult-i1-t2',
        partnerLine: 'We’re fully booked for standard queen rooms tonight, though we do have a corner king suite open tomorrow morning—or I can move you to a quiet deluxe room on floor six right now for no extra charge.',
        contextCue: 'Accept the quiet deluxe room tonight so you don’t have to repack tomorrow.',
        options: [
          {
            text: 'Moving to the deluxe room on floor six tonight would be ideal so I don’t have to repack tomorrow—thank you for offering that!',
            quality: 'optimal',
            feedback: 'Decisive, appreciative, and clearly explains why option B fits best.',
            partnerReply: 'Wonderful! I’ve upgraded your key card and waived the difference completely.',
          },
          {
            text: 'Let’s take floor six tonight so I don’t move twice.',
            quality: 'acceptable',
            feedback: 'Practical and clear; adding a quick thank-you acknowledges the complimentary upgrade.',
            partnerReply: 'Done—here are your new keys for Room 612.',
          },
          {
            text: 'Fine, give me the sixth floor one.',
            quality: 'awkward',
            feedback: 'When someone resolves an issue generously, matching their goodwill keeps the interaction warm.',
            partnerReply: 'Here are the keys to Room 612—let us know if you need help with bags.',
          },
        ],
      },
      {
        id: 'dlg-ult-i1-t3',
        partnerLine: 'Would you like our porter to help transfer your suitcase upstairs?',
        contextCue: 'Decline politely since you only have a carry-on, and confirm whether checkout time stays the same.',
        options: [
          {
            text: 'I only have a light carry-on, so I’m totally fine, thanks! Just to confirm, checkout is still at eleven tomorrow?',
            quality: 'optimal',
            feedback: 'Natural, breezy, and smoothly checks a practical detail (“Just to confirm…”).',
            partnerReply: 'Actually, since we made you walk back down, I’ve noted a complimentary noon checkout for you.',
          },
          {
            text: 'No thanks, my bag is light. Is checkout still eleven?',
            quality: 'acceptable',
            feedback: 'Polite and concise.',
            partnerReply: 'Yes—and I’ve extended it to twelve noon on the house for the inconvenience.',
          },
          {
            text: 'No need. Checkout time same?',
            quality: 'awkward',
            feedback: 'Use complete polite questions (“Is checkout still at eleven?”).',
            partnerReply: 'I’ve actually pushed your checkout to noon as a courtesy.',
          },
        ],
      },
      {
        id: 'dlg-ult-i1-t4',
        partnerLine: 'Here are your new keys for Room 612, and enjoy the extra hour tomorrow morning!',
        contextCue: 'Thank the manager warmly for handling it so smoothly.',
        options: [
          {
            text: 'That’s really thoughtful of you—I appreciate you sorting this out so quickly. Have a great evening!',
            quality: 'optimal',
            feedback: 'Gracious and idiomatic (“sorting this out”).',
            partnerReply: 'My pleasure! Have a restful night upstairs.',
          },
          {
            text: 'Thank you very much for fixing everything quickly.',
            quality: 'acceptable',
            feedback: 'Sincere and polite.',
            partnerReply: 'Happy to help—enjoy your stay!',
          },
          {
            text: 'Okay, good.',
            quality: 'awkward',
            feedback: 'After a complimentary upgrade and late checkout, an explicit thank-you is expected.',
            partnerReply: 'Enjoy Room 612!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-i2',
    title: 'Giving Constructive Peer Feedback on a Presentation',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Team Rehearsal Room',
    partnerRole: 'Colleague (Maya)',
    goal: 'Praise strong elements specifically, suggest tightening slide text diplomatically, and offer to time a second run-through.',
    keyExpressions: [
      { expression: 'What really landed well was...', meaning: 'Specific, encouraging way to highlight a strength.' },
      { expression: 'One tiny suggestion that might make it even sharper...', meaning: 'Softened framing for constructive critique.' },
      { expression: 'Would you like me to time another quick run?', meaning: 'Supportive offer of practical collaboration.' },
    ],
    turns: [
      {
        id: 'dlg-ult-i2-t1',
        partnerLine: 'Phew, thanks for listening to my rehearsal! Be completely honest—how did the flow feel to you?',
        contextCue: 'Lead with genuine praise for her opening story and calm pacing.',
        options: [
          {
            text: 'Your pacing felt super natural, and what really landed well was that opening customer story—it hooked me immediately!',
            quality: 'optimal',
            feedback: 'Specific praise builds psychological safety before sharing tweaks.',
            partnerReply: 'Oh, I’m so relieved to hear that! Was there any section where I started losing momentum?',
          },
          {
            text: 'It was really good overall, especially your story at the start.',
            quality: 'acceptable',
            feedback: 'Warm and encouraging; mentioning pacing too makes the feedback even more actionable.',
            partnerReply: 'Thanks! Anything I should trim before tomorrow?',
          },
          {
            text: 'Not bad, except slide four had way too many words.',
            quality: 'awkward',
            feedback: 'Starting with “not bad” followed immediately by criticism can deflate a nervous speaker.',
            partnerReply: 'Ah, yeah, I was worried slide four looked crowded.',
          },
        ],
      },
      {
        id: 'dlg-ult-i2-t2',
        partnerLine: 'Be honest about the middle section—did the quarterly chart slides feel dense?',
        contextCue: 'Diplomatically suggest cutting bullet text in half so listeners focus on her voice.',
        options: [
          {
            text: 'One suggestion that might make slides four and five even sharper is trimming the bullets to three key numbers—your spoken explanation is already much clearer than the text!',
            quality: 'optimal',
            feedback: 'Frames the edit as elevating her strength rather than criticizing a flaw.',
            partnerReply: 'That’s such a smart point—people were probably trying to read instead of listening to me.',
          },
          {
            text: 'Yes, slides four and five have too much text, so maybe remove half the bullets.',
            quality: 'acceptable',
            feedback: 'Honest and practical, though softening with “might make it sharper” feels more collaborative.',
            partnerReply: 'Good call—I’ll simplify those two slides right after lunch.',
          },
          {
            text: 'Honestly nobody will read those crowded paragraphs.',
            quality: 'awkward',
            feedback: 'Blunt generalizations can sound dismissive; offer concrete, supportive improvements.',
            partnerReply: 'Fair enough—I’ll try cutting them down.',
          },
        ],
      },
      {
        id: 'dlg-ult-i2-t3',
        partnerLine: 'Also, did I run over our twelve-minute slot? I forgot to glance at the clock.',
        contextCue: 'Share gently that she ran fourteen minutes and point out where two minutes can easily be saved.',
        options: [
          {
            text: 'You came in right around fourteen minutes, so trimming the extra background on slide two should bring you comfortably under twelve without rushing.',
            quality: 'optimal',
            feedback: 'Pairs the exact timing data with an immediate, low-stress solution.',
            partnerReply: 'Perfect—slide two was mostly context everyone on the committee already knows anyway.',
          },
          {
            text: 'It took fourteen minutes, so you should cut two minutes somewhere.',
            quality: 'acceptable',
            feedback: 'Accurate, though identifying WHICH slide to trim helps her act right away.',
            partnerReply: 'Got it, I’ll tighten the intro section.',
          },
          {
            text: 'Yeah, you talked two minutes too long.',
            quality: 'awkward',
            feedback: 'Neutral phrasing (“came in around fourteen minutes”) sounds far more supportive.',
            partnerReply: 'Okay, I’ll speed up tomorrow.',
          },
        ],
      },
      {
        id: 'dlg-ult-i2-t4',
        partnerLine: 'Thanks so much—I feel way clearer about what to polish now!',
        contextCue: 'Offer to time one more quick run-through after she trims the slides.',
        options: [
          {
            text: 'Anytime! Once you trim those bullets, would you like me to time one quick run-through before four?',
            quality: 'optimal',
            feedback: 'Generous, specific offer that reinforces teamwork.',
            partnerReply: 'I’d love that—let’s grab five minutes at three-thirty!',
          },
          {
            text: 'Happy to help. Let me know if you want to practice again.',
            quality: 'acceptable',
            feedback: 'Friendly and supportive.',
            partnerReply: 'Will do—thanks again!',
          },
          {
            text: 'Sure, good luck.',
            quality: 'awkward',
            feedback: 'Offering concrete follow-up support leaves colleagues feeling backed up.',
            partnerReply: 'Thanks, see you tomorrow!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-i3',
    title: 'Negotiating a Flexible Remote-Work Day',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'One-on-One Manager Check-In',
    partnerRole: 'Team Lead (David)',
    goal: 'Propose working from home on Wednesdays for deep writing work while reassuring your manager about responsiveness and results.',
    keyExpressions: [
      { expression: 'I wanted to float an idea regarding...', meaning: 'Low-pressure, collaborative opener for a proposal.' },
      { expression: 'To make sure team alignment stays seamless...', meaning: 'Proactively addressing a manager’s main concern.' },
      { expression: 'Could we trial this for a month and review?', meaning: 'Low-risk trial framing that makes saying yes easy.' },
    ],
    turns: [
      {
        id: 'dlg-ult-i3-t1',
        partnerLine: 'Great progress on the Q3 guide! Before we wrap up, was there anything else on your mind?',
        contextCue: 'Float the idea of working remotely on Wednesdays to protect deep writing blocks.',
        options: [
          {
            text: 'Thanks, David! Actually, I wanted to float an idea: since Wednesdays are my heaviest drafting days, would you be open to me working from home on Wednesdays for uninterrupted focus?',
            quality: 'optimal',
            feedback: 'Frames the request around output quality (“heaviest drafting days”) rather than personal convenience alone.',
            partnerReply: 'Interesting—I appreciate you tying it to deep focus. How would we handle quick Wednesday design check-ins?',
          },
          {
            text: 'Yes, I’d like to work from home on Wednesdays because the office is noisy.',
            quality: 'acceptable',
            feedback: 'Honest, though emphasizing productivity gains and proposing a trial persuades more effectively.',
            partnerReply: 'I hear you on office noise. What about mid-week team syncs?',
          },
          {
            text: 'I need Wednesdays at home starting next week.',
            quality: 'awkward',
            feedback: 'Demanding a schedule shift unilaterally creates friction; collaborate with open questions.',
            partnerReply: 'Let’s slow down and talk through how that would affect team handoffs first.',
          },
        ],
      },
      {
        id: 'dlg-ult-i3-t2',
        partnerLine: 'My only hesitation is making sure the product designers don’t wait a whole day for copy feedback on Wednesdays.',
        contextCue: 'Reassure him by committing to core availability hours and a midday check-in.',
        options: [
          {
            text: 'Totally fair concern. To keep alignment seamless, I’d stay active on chat during core hours and hold a fifteen-minute video huddle with design right after lunch.',
            quality: 'optimal',
            feedback: 'Validates his concern immediately and offers a concrete safeguard.',
            partnerReply: 'That sounds really thoughtful—a fifteen-minute huddle solves ninety percent of handoff delays.',
          },
          {
            text: 'Don’t worry, I’ll answer all messages quickly from home.',
            quality: 'acceptable',
            feedback: 'Reassuring, though naming concrete core hours or a brief huddle builds stronger trust.',
            partnerReply: 'Okay, pairing that with a midday check-in would help.',
          },
          {
            text: 'They can just wait until Thursday morning.',
            quality: 'awkward',
            feedback: 'Dismissing teammates’ bottlenecks will almost certainly derail a flexible-work request.',
            partnerReply: 'Wait times on Thursdays would slow sprint handoffs, so we need a smoother plan.',
          },
        ],
      },
      {
        id: 'dlg-ult-i3-t3',
        partnerLine: 'I’m leaning toward yes, though I want to make sure it genuinely boosts your writing pace.',
        contextCue: 'Suggest a low-risk four-week trial with a clear review check-in.',
        options: [
          {
            text: 'How about we trial it for four weeks and review our draft turnaround together at the end of the month?',
            quality: 'optimal',
            feedback: 'Proposing a measurable trial removes risk and shows high ownership.',
            partnerReply: 'Love that approach—let’s test it for four Wednesdays starting next week.',
          },
          {
            text: 'Sure, let’s try it for a month and see how it goes.',
            quality: 'acceptable',
            feedback: 'Collaborative and clear.',
            partnerReply: 'Sounds like a plan—let’s check back in a month.',
          },
          {
            text: 'Trust me, it will definitely be better.',
            quality: 'awkward',
            feedback: 'Offering measurable trial criteria persuades far better than “trust me”.',
            partnerReply: 'Let’s still review after four weeks just to keep data on it.',
          },
        ],
      },
      {
        id: 'dlg-ult-i3-t4',
        partnerLine: 'Go ahead and update your team calendar so everyone knows you’re remote on Wednesdays.',
        contextCue: 'Confirm next steps clearly and thank David.',
        options: [
          {
            text: 'Will do—I’ll update the shared calendar and send design a quick note about the midday huddle. Thanks for being so open to trying this!',
            quality: 'optimal',
            feedback: 'Recaps exact follow-through steps and closes warmly.',
            partnerReply: 'Anytime—looking forward to seeing how those quiet drafting mornings go!',
          },
          {
            text: 'Great, I’ll update my calendar right now. Thanks!',
            quality: 'acceptable',
            feedback: 'Crisp and polite.',
            partnerReply: 'Sounds good—talk tomorrow!',
          },
          {
            text: 'Awesome, bye.',
            quality: 'awkward',
            feedback: 'Briefly confirming your action items shows reliability.',
            partnerReply: 'Remember to ping the design team too!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-i4',
    title: 'Troubleshooting an Internet Outage with Support',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Customer Support Phone Call',
    partnerRole: 'Technical Support Specialist',
    goal: 'Describe what you have already tried concisely, verify line status, and schedule a technician window.',
    keyExpressions: [
      { expression: 'I’ve already tried restarting...', meaning: 'Saves time by summarizing initial steps politely.' },
      { expression: 'The indicator light is blinking amber.', meaning: 'Clear visual hardware description.' },
      { expression: 'Could we book the earliest window?', meaning: 'Polite way to request priority scheduling.' },
    ],
    turns: [
      {
        id: 'dlg-ult-i4-t1',
        partnerLine: 'Thanks for calling Northstar Fiber Support! How can I assist you today?',
        contextCue: 'Explain your connection dropped an hour ago and mention you already restarted the router.',
        options: [
          {
            text: 'Hi! My home fiber dropped about an hour ago. I’ve already tried restarting the router for two minutes, yet the status light is still blinking amber.',
            quality: 'optimal',
            feedback: 'Concise, clear timeline, and proactively shares troubleshooting steps already done.',
            partnerReply: 'Thanks for doing that first—it saves us both time! Let me run a quick remote line check on your address.',
          },
          {
            text: 'Hello, my internet stopped working an hour ago even after I turned it off and on.',
            quality: 'acceptable',
            feedback: 'Clear and helpful; mentioning the blinking status light speeds up diagnosis.',
            partnerReply: 'Got it—let me test the fiber signal reaching your apartment.',
          },
          {
            text: 'My Wi-Fi is dead again! Why is it broken?',
            quality: 'awkward',
            feedback: 'Giving calm facts (when it dropped, what lights show) gets faster technical fixes.',
            partnerReply: 'I’m sorry for the frustration—let me check your line status now.',
          },
        ],
      },
      {
        id: 'dlg-ult-i4-t2',
        partnerLine: 'My test shows a weak optical signal coming from the hallway junction box, so a technician will need to replace a connector.',
        contextCue: 'Ask when the earliest technician window is available and whether someone needs to be home.',
        options: [
          {
            text: 'Understood—thanks for pinpointing that so quickly. What’s the earliest technician window tomorrow, and do I need to be inside the apartment?',
            quality: 'optimal',
            feedback: 'Calm, structured, and asks two vital logistical questions in one turn.',
            partnerReply: 'We have an eight-to-ten morning slot open tomorrow, and yes, they’ll just need five minutes to check your indoor outlet afterward.',
          },
          {
            text: 'When can someone come fix it? Do I stay home?',
            quality: 'acceptable',
            feedback: 'Clear meaning; “Do I need to be home?” is more natural grammar.',
            partnerReply: 'Tomorrow morning from eight to ten, and someone will need to let them in briefly.',
          },
          {
            text: 'Send technician right now.',
            quality: 'awkward',
            feedback: 'Ask about available slots politely rather than issuing abrupt commands.',
            partnerReply: 'Our earliest open slot is tomorrow morning between eight and ten.',
          },
        ],
      },
      {
        id: 'dlg-ult-i4-t3',
        partnerLine: 'Shall I confirm that eight-to-ten window tomorrow morning, and send an SMS alert fifteen minutes before arrival?',
        contextCue: 'Confirm the slot and ask for a reference number plus a quick check on outage credit.',
        options: [
          {
            text: 'Yes, please lock in eight to ten with the SMS alert! Could I also get the ticket reference number, and will the outage day be credited automatically?',
            quality: 'optimal',
            feedback: 'Polite, assertive, and covers both documentation and billing cleanly.',
            partnerReply: 'Confirmed—your ticket is #NF-9042, and I’ve applied a two-day courtesy credit right now.',
          },
          {
            text: 'Yes, book eight to ten. Can I have a ticket number?',
            quality: 'acceptable',
            feedback: 'Clear and practical.',
            partnerReply: 'All booked under ticket #NF-9042, with SMS updates turned on.',
          },
          {
            text: 'Okay fine.',
            quality: 'awkward',
            feedback: 'Confirming exact details and asking for a ticket number protects you if follow-up is needed.',
            partnerReply: 'Booked for eight to ten tomorrow under #NF-9042.',
          },
        ],
      },
      {
        id: 'dlg-ult-i4-t4',
        partnerLine: 'Is there anything else I can take care of for you today?',
        contextCue: 'Thank the agent warmly and end the call.',
        options: [
          {
            text: 'That covers everything—thanks so much for handling this smoothly. Have a great rest of your shift!',
            quality: 'optimal',
            feedback: 'Warm, appreciative, and natural.',
            partnerReply: 'Thank you! We’ll have you back at full speed tomorrow morning.',
          },
          {
            text: 'No, that’s all. Thanks for your help!',
            quality: 'acceptable',
            feedback: 'Polite and friendly.',
            partnerReply: 'Happy to help—take care!',
          },
          {
            text: 'No. Bye.',
            quality: 'awkward',
            feedback: 'A warm thank-you ends support interactions on a positive note.',
            partnerReply: 'Goodbye—have a good day.',
          },
        ],
      },
    ],
  },

  // ===================== ADVANCED (C1–C2) — 4 SCENARIOS =====================
  {
    id: 'dlg-ult-a1',
    title: 'Defending a Research Methodology During Q&A',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'International Academic Symposium',
    partnerRole: 'Skeptical Panelist (Prof. Lindqvist)',
    goal: 'Acknowledge a legitimate sample-size limitation without sounding defensive, defend your triangulation design, and invite follow-up collaboration.',
    keyExpressions: [
      { expression: 'That is a thoroughly fair critique...', meaning: 'Poised scholarly way to validate a tough question.' },
      { expression: 'To mitigate that constraint, we triangulated...', meaning: 'Precise academic phrasing for methodological safeguards.' },
      { expression: 'Rather than overstate generalizability...', meaning: 'Measured scholarly hedging that builds credibility.' },
    ],
    turns: [
      {
        id: 'dlg-ult-a1-t1',
        partnerLine: 'Thank you for a lucid talk. However, with only forty-two longitudinal participants, isn’t it premature to draw broad conclusions about adult phonetic adaptation?',
        contextCue: 'Validate the critique calmly and explain why depth plus acoustic triangulation still yields meaningful insights.',
        options: [
          {
            text: 'That is a thoroughly fair critique, Professor. Rather than overstate population-level generalizability, we intentionally prioritized high-frequency acoustic sampling across twelve months—capturing subtle prosodic shifts that large one-off surveys routinely miss.',
            quality: 'optimal',
            feedback: 'Masterful C2 poise: validates the critique, calibrates scope, and highlights your design’s unique strength.',
            partnerReply: 'Fair point on longitudinal granularity. Still, did self-selection bias skew your cohort toward already motivated learners?',
          },
          {
            text: 'Good question—forty-two is small, though we recorded them every week for a year so the data is still strong.',
            quality: 'acceptable',
            feedback: 'Sensible defense, though scholarly hedging (“rather than overstate generalizability”) projects even stronger rigor.',
            partnerReply: 'I see the trade-off. What about self-selection among volunteers?',
          },
          {
            text: 'Actually, forty-two people is plenty and most studies have fewer anyway.',
            quality: 'awkward',
            feedback: 'Sounding defensive weakens academic authority; always acknowledge methodological trade-offs candidly.',
            partnerReply: 'Perhaps in pilot studies, yet readers will still ask about cohort bias.',
          },
        ],
      },
      {
        id: 'dlg-ult-a1-t2',
        partnerLine: 'Did self-selection bias skew your findings toward exceptionally motivated learners?',
        contextCue: 'Concede partial self-selection honestly and explain how baseline controls and within-subject tracking address it.',
        options: [
          {
            text: 'Undoubtedly volunteers skew slightly higher in initial motivation. To mitigate that constraint, we measured within-subject gains against each learner’s own baseline and stratified outcomes by weekly practice hours—so the dosage effect holds even among our least consistent quartile.',
            quality: 'optimal',
            feedback: 'Candid concession paired with crisp methodological rigor (“within-subject gains”, “stratified outcomes”).',
            partnerReply: 'Examining the lower quartile separately is genuinely compelling—that directly addresses my main reservation.',
          },
          {
            text: 'Probably a little, yes, so we compared each person to their own starting score and checked low-practice learners too.',
            quality: 'acceptable',
            feedback: 'Clear and honest; precise terms like “within-subject baseline” elevate the academic register.',
            partnerReply: 'That lower-practice comparison definitely strengthens your claim.',
          },
          {
            text: 'No, our recruitment flyer was completely random so there was zero bias.',
            quality: 'awkward',
            feedback: 'Claiming “zero bias” in volunteer studies damages credibility in peer Q&A.',
            partnerReply: 'Volunteer opt-in always introduces some selection effect, so I’d flag that clearly in the manuscript.',
          },
        ],
      },
      {
        id: 'dlg-ult-a1-t3',
        partnerLine: 'Have you considered replicating the protocol across a mandatory university course to test whether the gains hold under lower intrinsic motivation?',
        contextCue: 'Welcome the idea warmly and share that a multi-campus replication is already planned for autumn.',
        options: [
          {
            text: 'That is precisely our next milestone—we are partnering with two European linguistics departments this autumn to embed the protocol inside required undergraduate seminars, which should provide a rigorous test case.',
            quality: 'optimal',
            feedback: 'Connects the panelist’s insight directly to upcoming work with gracious authority.',
            partnerReply: 'Splendid! I’d be keen to review the pre-registration if you’re sharing it.',
          },
          {
            text: 'Yes, we actually plan to run a university class study next semester.',
            quality: 'acceptable',
            feedback: 'Clear and positive; framing it as a rigorous test of her hypothesis builds stronger rapport.',
            partnerReply: 'Wonderful—do keep me posted on how that cohort performs.',
          },
          {
            text: 'We hadn’t bothered with undergraduates yet since they’re hard to track.',
            quality: 'awkward',
            feedback: 'Avoid casual dismissal (“hadn’t bothered”) in formal symposia.',
            partnerReply: 'Still, testing a non-volunteer cohort would be well worth the administrative effort.',
          },
        ],
      },
      {
        id: 'dlg-ult-a1-t4',
        partnerLine: 'Please send me the pre-registration draft once it’s live—I’d love to exchange notes.',
        contextCue: 'Accept enthusiastically and express genuine appreciation for her sharp feedback.',
        options: [
          {
            text: 'I would be delighted to, Professor—your questions already gave us a sharper way to frame the limitations section. Let’s trade cards right after the panel!',
            quality: 'optimal',
            feedback: 'Generous, collegial, and turns a tough Q&A into a lasting professional connection.',
            partnerReply: 'Looking forward to it—well done again on a thoughtful paper.',
          },
          {
            text: 'Sure, I’ll email it to you next week. Thanks for the questions!',
            quality: 'acceptable',
            feedback: 'Friendly and reliable.',
            partnerReply: 'Sounds good—enjoy the rest of the conference.',
          },
          {
            text: 'Okay, I’ll try to remember.',
            quality: 'awkward',
            feedback: 'Commit confidently when a senior scholar offers collaboration.',
            partnerReply: 'Feel free to look up my faculty email anytime.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-a2',
    title: 'Declining Scope Creep Diplomatically With a Key Client',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Quarterly Client Strategy Call',
    partnerRole: 'Client VP (Helena)',
    goal: 'Protect your team’s launch timeline from an unbudgeted last-minute feature request while keeping the client feeling heard and valued.',
    keyExpressions: [
      { expression: 'I completely see the strategic appeal of...', meaning: 'Validates the client’s vision before setting boundaries.' },
      { expression: 'To safeguard our October launch quality...', meaning: 'Anchors your “no” in a shared outcome the client cares about.' },
      { expression: 'Rather than squeeze it into Phase 1 at risk...', meaning: 'Offers a constructive Phase 2 path instead of a flat refusal.' },
    ],
    turns: [
      {
        id: 'dlg-ult-a2-t1',
        partnerLine: 'The prototype looks fantastic! Since engineering is moving so smoothly, could we also slip in real-time multi-currency invoicing before the October 15 launch?',
        contextCue: 'Validate the idea’s value while clearly flagging the timeline and quality risk of adding it now.',
        options: [
          {
            text: 'I’m thrilled you love the prototype—and I completely see the strategic appeal of multi-currency invoicing. That said, adding tax-compliance logic two weeks before launch would jeopardize both QA depth and our October 15 date.',
            quality: 'optimal',
            feedback: 'Classic executive boundary-setting: affirms enthusiasm first, then anchors risk in shared outcomes.',
            partnerReply: 'Hm, I definitely don’t want a buggy launch. Is there really no lightweight way to sneak a basic version in?',
          },
          {
            text: 'That’s a cool idea, though it’s too late to build before October 15 without causing bugs.',
            quality: 'acceptable',
            feedback: 'Honest and accurate, though elevated framing (“jeopardize QA depth”) carries stronger executive gravitas.',
            partnerReply: 'Fair enough—what if we only supported Euros and Dollars at first?',
          },
          {
            text: 'No, that wasn’t in the contract so we refuse to touch it.',
            quality: 'awkward',
            feedback: 'Citing the contract bluntly feels adversarial; frame boundaries around protecting their launch.',
            partnerReply: 'I understand it’s new scope—I was hoping we could explore options constructively.',
          },
        ],
      },
      {
        id: 'dlg-ult-a2-t2',
        partnerLine: 'What if we kept it lightweight—just Euros and Dollars—so international partners see it on day one?',
        contextCue: 'Acknowledge the creative compromise while explaining why even two currencies require full accounting audit—and propose a concrete Phase 2 sprint.',
        options: [
          {
            text: 'I appreciate you looking for a lean middle ground. Even with two currencies, exchange-rate rounding and audit trails touch every billing table—so rather than rush a fragile patch into Phase 1, I recommend locking October 15 clean and dedicating our very first post-launch sprint to a rock-solid multi-currency release on November 12.',
            quality: 'optimal',
            feedback: 'Explains the hidden technical reality concisely and replaces “no” with a concrete, reliable date.',
            partnerReply: 'November 12 is actually right before our European partner summit—that timing could work nicely.',
          },
          {
            text: 'Even two currencies need careful billing tests, so let’s launch on time first and build multi-currency in November.',
            quality: 'acceptable',
            feedback: 'Clear and steady; giving an exact target date (“November 12”) builds even higher confidence.',
            partnerReply: 'Mid-November would still line up with our European summit.',
          },
          {
            text: 'Trust me, currency math is super complicated so we really can’t.',
            quality: 'awkward',
            feedback: 'Always pair a technical constraint with a proactive roadmap alternative.',
            partnerReply: 'Okay, when could we realistically get it on the roadmap then?',
          },
        ],
      },
      {
        id: 'dlg-ult-a2-t3',
        partnerLine: 'Would that November 12 sprint require a separate change order, or can we fold it into our Q4 retainer?',
        contextCue: 'Be transparent about scoping it cleanly and promise a concise estimate by Thursday afternoon.',
        options: [
          {
            text: 'Given the accounting audit scope, we’ll outline a crisp two-page addendum showing what fits inside your Q4 retainer versus any dedicated QA hours, and send it over by Thursday at three so there are zero surprises.',
            quality: 'optimal',
            feedback: 'Transparent, commercially mature, and establishes an exact deliverable deadline.',
            partnerReply: 'That level of clarity is why we love working with your team. Thursday at three works great.',
          },
          {
            text: 'It probably needs a small extra scope document—I’ll check with finance and email you Thursday.',
            quality: 'acceptable',
            feedback: 'Clear and honest.',
            partnerReply: 'Sounds good—send the estimate whenever it’s ready.',
          },
          {
            text: 'Yeah, it’s definitely going to cost extra money.',
            quality: 'awkward',
            feedback: 'Discuss commercial scope neutrally (“a crisp addendum”, “dedicated QA hours”) rather than bluntly.',
            partnerReply: 'Right—please send a clear breakdown so I can get sign-off.',
          },
        ],
      },
      {
        id: 'dlg-ult-a2-t4',
        partnerLine: 'Thanks for keeping us honest on quality—let’s keep October 15 spotless!',
        contextCue: 'Close warmly by recapping both October 15 and Thursday’s scoping brief.',
        options: [
          {
            text: 'Absolutely—full focus on an impeccable October 15 launch, and you’ll have the November multi-currency brief in your inbox by Thursday at three. Thanks, Helena!',
            quality: 'optimal',
            feedback: 'Crisp executive recap that leaves total alignment and goodwill.',
            partnerReply: 'Speak Thursday—thanks again!',
          },
          {
            text: 'Will do! Talk Thursday with the brief.',
            quality: 'acceptable',
            feedback: 'Friendly and concise.',
            partnerReply: 'Have a great week!',
          },
          {
            text: 'Great, bye.',
            quality: 'awkward',
            feedback: 'Recapping committed milestones closes high-stakes client calls cleanly.',
            partnerReply: 'Looking forward to Thursday’s note—bye.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-a3',
    title: 'Moderating a Heated Town-Hall Debate on Bike Lanes',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Municipal Community Center Auditorium',
    partnerRole: 'Concerned Shopkeeper (Mr. Okafor)',
    goal: 'De-escalate frustration with empathy, separate shared goals from tactical fears, and steer the floor constructively toward pilot data.',
    keyExpressions: [
      { expression: 'I hear the urgency behind what you’re raising...', meaning: 'Empathetic validation that lowers room tension.' },
      { expression: 'Where both sides clearly converge is...', meaning: 'Reframes conflict around shared neighborhood values.' },
      { expression: 'To ensure local merchants aren’t left absorbing risk...', meaning: 'Addresses economic concerns directly and fairly.' },
    ],
    turns: [
      {
        id: 'dlg-ult-a3-t1',
        partnerLine: 'With all due respect, cutting twelve curb parking spots outside our bakeries and hardware shops will strangle foot traffic before winter even arrives!',
        contextCue: 'Validate his legitimate livelihood concern calmly without conceding the entire safety argument.',
        options: [
          {
            text: 'I hear the urgency behind what you’re raising, Mr. Okafor—independent merchants are the lifeblood of Elm Street, and nobody on this panel wants small businesses absorbing unexpected winter risk.',
            quality: 'optimal',
            feedback: 'De-escalates immediately through genuine respect and shared values.',
            partnerReply: 'Well, I appreciate you saying that—too often city planners draw lines on maps without asking how our delivery vans unload at six in the morning.',
          },
          {
            text: 'I understand you’re worried about parking, and we definitely care about local shops too.',
            quality: 'acceptable',
            feedback: 'Calm and empathetic; naming specific merchant stakes deepens trust even more.',
            partnerReply: 'Right—and morning deliveries are just as big a headache as customer parking.',
          },
          {
            text: 'Actually, studies show cyclists spend more money, so you shouldn’t worry.',
            quality: 'awkward',
            feedback: 'Telling a worried business owner “you shouldn’t worry” triggers instant backlash in public meetings.',
            partnerReply: 'Studies from another city don’t pay my rent in January!',
          },
        ],
      },
      {
        id: 'dlg-ult-a3-t2',
        partnerLine: 'How are our flour and lumber delivery vans supposed to unload safely if the curb turns into a protected bike lane?',
        contextCue: 'Highlight that dedicated side-street loading bays and morning curb windows are built into the revised design.',
        options: [
          {
            text: 'That is exactly why merchant input changed our blueprint: we’ve converted the first two spaces on every cross-street into dedicated commercial loading zones between six and eleven a.m., keeping vans right beside shop doors without blocking cyclists.',
            quality: 'optimal',
            feedback: 'Shows tangible responsiveness (“merchant input changed our blueprint”) and gives concrete operational details.',
            partnerReply: 'Dedicated cross-street loading bays before eleven would honestly solve our biggest morning headache—are those enforced?',
          },
          {
            text: 'We added loading zones on the side streets for morning deliveries from six to eleven.',
            quality: 'acceptable',
            feedback: 'Clear and factual; crediting merchant feedback makes the room far more receptive.',
            partnerReply: 'Okay, that helps—assuming private cars don’t park in them.',
          },
          {
            text: 'Delivery drivers can just park two blocks away and use hand carts.',
            quality: 'awkward',
            feedback: 'Dismissing logistical realities alienates practical stakeholders immediately.',
            partnerReply: 'Try hauling fifty-pound flour sacks two blocks in sleet!',
          },
        ],
      },
      {
        id: 'dlg-ult-a3-t3',
        partnerLine: 'Even with loading bays, what happens if overall shop foot traffic genuinely dips over the first three months?',
        contextCue: 'Propose a transparent six-month reversible pilot with joint merchant-city metrics.',
        options: [
          {
            text: 'Where both sides clearly converge is wanting a safer AND busier Elm Street. That’s why we’re proposing a removable six-month pilot—using movable planters rather than poured concrete—and co-tracking foot-traffic and sales benchmarks with the Merchants Association every sixty days.',
            quality: 'optimal',
            feedback: 'Brilliantly lowers irreversible fear by highlighting reversibility and shared governance.',
            partnerReply: 'Movable planters and sixty-day reviews with our association—now that feels like a real partnership rather than a fait accompli.',
          },
          {
            text: 'It’s only a six-month test using temporary materials, so we can adjust it if sales drop.',
            quality: 'acceptable',
            feedback: 'Sensible and reassuring; co-tracking data with merchants strengthens buy-in.',
            partnerReply: 'Good—as long as our association actually sees the numbers.',
          },
          {
            text: 'Once the concrete is poured, everyone will eventually get used to it.',
            quality: 'awkward',
            feedback: 'Inflexibility inflames civic distrust; reversible pilots build consensus.',
            partnerReply: 'That attitude is precisely why neighbors push back so hard!',
          },
        ],
      },
      {
        id: 'dlg-ult-a3-t4',
        partnerLine: 'If we can sit on the sixty-day review panel, I’m willing to give the spring trial a fair shot.',
        contextCue: 'Welcome his participation warmly and transition smoothly to the next neighbor’s question.',
        options: [
          {
            text: 'We would genuinely value your seat on that review panel, Mr. Okafor—thank you for sharpening the plan tonight. Let’s take our next question from the back row.',
            quality: 'optimal',
            feedback: 'Graceful leadership: honors the speaker, locks in constructive participation, and keeps town-hall momentum flowing.',
            partnerReply: 'Thank you—I’ll sign the volunteer sheet on my way out.',
          },
          {
            text: 'Great, we’d love to have you on the panel. Next question, please!',
            quality: 'acceptable',
            feedback: 'Positive and keeps the room moving.',
            partnerReply: 'Thanks—appreciate the honest dialogue.',
          },
          {
            text: 'Glad you finally agree. Next!',
            quality: 'awkward',
            feedback: 'Triumphal tone undoes hard-won goodwill; stay gracious and inclusive.',
            partnerReply: 'Let’s see how the numbers actually look in June.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-ult-a4',
    title: 'Conducting an Analytical Literary & Film Critique',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Evening Book & Film Salon',
    partnerRole: 'Fellow Critic (Claire)',
    goal: 'Articulate a nuanced critique balancing admiration for cinematography/prose with reservations about pacing, using rich literary register.',
    keyExpressions: [
      { expression: 'What struck me as genuinely evocative was...', meaning: 'Precise critical praise.' },
      { expression: 'Where the third act faltered slightly, in my view...', meaning: 'Balanced, courteous critical pivot.' },
      { expression: 'I hadn’t read that silence through that lens...', meaning: 'Intellectually generous response to a rival interpretation.' },
    ],
    turns: [
      {
        id: 'dlg-ult-a4-t1',
        partnerLine: 'So—having just finished both the novel and the film adaptation, did the director capture the quiet tension of the original coastal setting?',
        contextCue: 'Praise the film’s evocative soundscape and restraint while hinting at one reservation about the ending.',
        options: [
          {
            text: 'Visually and acoustically, yes—what struck me as genuinely evocative was how the director let wind, harbor bells, and long silences carry the emotional subtext rather than over-explaining. Where it faltered slightly, in my view, was compressing the final two chapters into a brisk ten-minute montage.',
            quality: 'optimal',
            feedback: 'Rich, balanced criticism blending concrete aesthetic observation with measured register.',
            partnerReply: 'Oh, fascinating—I felt that brisk montage actually mirrored how abruptly memory collapses once the protagonist leaves the island!',
          },
          {
            text: 'The visuals and sound felt really faithful to the book, though I thought the ending rushed too quickly.',
            quality: 'acceptable',
            feedback: 'Clear and thoughtful; unpacking WHY the sound worked elevates literary conversation.',
            partnerReply: 'Interesting—I actually read that sudden rush as intentional!',
          },
          {
            text: 'The movie ruined the ending completely, even though the camera work was okay.',
            quality: 'awkward',
            feedback: 'Sweeping absolutes (“ruined completely”) shut down nuanced salon dialogue.',
            partnerReply: 'Ouch—you didn’t think the compressed pacing served a thematic purpose?',
          },
        ],
      },
      {
        id: 'dlg-ult-a4-t2',
        partnerLine: 'Couldn’t that abrupt final montage be mirroring how memory telescopes once someone leaves a place behind?',
        contextCue: 'Engage generously with her reading while gently holding onto what felt lost from the sister’s arc.',
        options: [
          {
            text: 'I hadn’t read that compression through the lens of memory telescoping—that actually makes the editing feel far more deliberate. Still, I missed the quiet kitchen dialogue with her sister, which in the novel earned the final reconciliation organically.',
            quality: 'optimal',
            feedback: 'Intellectually generous: absorbs a fresh perspective while refining your own point with textual specificity.',
            partnerReply: 'Ooh, you’re completely right about the kitchen scene—losing that conversation left the sister feeling a touch two-dimensional.',
          },
          {
            text: 'That’s a cool interpretation, though I still really missed the kitchen conversation with her sister from the book.',
            quality: 'acceptable',
            feedback: 'Friendly and grounded in a specific scene.',
            partnerReply: 'True—that kitchen scene really was the emotional hinge of the novel.',
          },
          {
            text: 'No, I think the studio just ran out of runtime budget.',
            quality: 'awkward',
            feedback: 'Dismissing a thoughtful reading flatly cuts off rich literary exchange.',
            partnerReply: 'Perhaps pragmatically, though form and budget often intersect in interesting ways.',
          },
        ],
      },
      {
        id: 'dlg-ult-a4-t3',
        partnerLine: 'Which prose quality from the novel do you think translates least easily onto the screen?',
        contextCue: 'Point to the narrator’s dry interior irony and subtle shifts in unreliable memory.',
        options: [
          {
            text: 'Almost certainly the narrator’s laconic, self-deprecating interior irony—on the page, a single parenthetical aside undercuts a grand claim, whereas voice-over narration on film can easily tip into heavy-handedness.',
            quality: 'optimal',
            feedback: 'Incisive C2 analysis contrasting medium-specific strengths (“parenthetical aside” vs. “voice-over”).',
            partnerReply: 'Spot on! You can’t film a dry semicolon without risking spelling out the joke.',
          },
          {
            text: 'Definitely the narrator’s dry humor inside her thoughts, since voice-overs often sound awkward in movies.',
            quality: 'acceptable',
            feedback: 'Sharp, accurate insight expressed clearly.',
            partnerReply: 'Totally—interior irony is notoriously tricky to adapt gracefully.',
          },
          {
            text: 'Books are just always deeper than movies anyway.',
            quality: 'awkward',
            feedback: 'Cliché generalizations miss the chance to analyze concrete craft choices.',
            partnerReply: 'Sometimes, though cinema has its own wordless depth through light and sound.',
          },
        ],
      },
      {
        id: 'dlg-ult-a4-t4',
        partnerLine: 'Our salon votes next week—would you nominate a short contemporary essay collection or another novel-plus-film pairing?',
        contextCue: 'Propose an essay collection for variety and offer to circulate two nominees.',
        options: [
          {
            text: 'For a refreshing change of cadence, I’d love to nominate a sharp contemporary essay collection—I can circulate two crisp options tomorrow so everyone can sample a page before voting.',
            quality: 'optimal',
            feedback: 'Engaged, thoughtful, and proactive.',
            partnerReply: 'Love that—I can’t wait to see what you pick!',
          },
          {
            text: 'Let’s try an essay collection next! I’ll share two suggestions tomorrow.',
            quality: 'acceptable',
            feedback: 'Warm and decisive.',
            partnerReply: 'Sounds wonderful—count my vote in!',
          },
          {
            text: 'Whatever everyone else wants is fine.',
            quality: 'awkward',
            feedback: 'Contributing a concrete suggestion keeps cultural clubs lively.',
            partnerReply: 'Well, feel free to drop a title in the chat if one sparks your interest!',
          },
        ],
      },
    ],
  },
];
