import type { DialogueScenario } from '../types';

export const SUPREME_DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // =========================================================================
  // BEGINNER (A1–A2) — 2 everyday roleplays
  // =========================================================================
  {
    id: 'dlg-sup-b1',
    title: 'Borrowing Books & Booking a Quiet Study Room',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Neighborhood Public Library',
    partnerRole: 'Librarian (Hannah)',
    goal: 'Borrow two graded English readers, confirm the return date, and reserve a quiet study desk.',
    keyExpressions: [
      { expression: 'I’d like to check these out', meaning: 'polite way to say you want to borrow library books' },
      { expression: 'When are they due back?', meaning: 'asking for the final return date' },
      { expression: 'Can I renew them online?', meaning: 'asking if you can extend the loan period' },
    ],
    turns: [
      {
        id: 'dsb1-t1',
        partnerLine: 'Good afternoon! Welcome to Oakwood Library. How can I help you today?',
        contextCue: 'Greet the librarian politely and say you want to borrow two books.',
        options: [
          {
            text: 'Good afternoon! I’d like to check out these two English short-story books, please.',
            quality: 'optimal',
            feedback: 'Warm and natural—“check out” is the exact everyday phrasal verb for borrowing library books.',
            partnerReply: 'Lovely choices! May I scan your library card, please?',
          },
          {
            text: 'Hello. Can I borrow these two books?',
            quality: 'acceptable',
            feedback: 'Clear and polite! Adding “check out” makes it sound even more idiomatic.',
            partnerReply: 'Of course! Let me scan your library card.',
          },
          {
            text: 'Take books home now.',
            quality: 'awkward',
            feedback: 'Use a complete polite request like “I’d like to check out...” or “Could I borrow...?”',
            partnerReply: 'Sure—if you’d like to borrow them, just hand me your library card.',
          },
        ],
      },
      {
        id: 'dsb1-t2',
        partnerLine: 'All scanned and ready! Would you like a printed receipt with the return date?',
        contextCue: 'Accept politely and ask when the books are due back.',
        options: [
          {
            text: 'Yes, please! Just to be sure, when are they due back?',
            quality: 'optimal',
            feedback: 'Natural phrasing—“due back” is how native speakers ask for a library return deadline.',
            partnerReply: 'They’re due back in three weeks, on Friday the twenty-fourth.',
          },
          {
            text: 'Yes, thank you. What day should I return them?',
            quality: 'acceptable',
            feedback: 'Completely clear and courteous.',
            partnerReply: 'You have three full weeks—Friday the twenty-fourth.',
          },
          {
            text: 'Give paper. When bring back?',
            quality: 'awkward',
            feedback: 'Include subject and auxiliary verb: “When are they due back?”',
            partnerReply: 'Here is your receipt—they are due on the twenty-fourth.',
          },
        ],
      },
      {
        id: 'dsb1-t3',
        partnerLine: 'And remember, if you need extra time, you can extend the loan once from home.',
        contextCue: 'Ask if you can also book a quiet study room for an hour today.',
        options: [
          {
            text: 'That’s really helpful—thank you! Also, is there a quiet study room free for an hour this afternoon?',
            quality: 'optimal',
            feedback: 'Great transition (“Also, is there...”) using “There is” naturally in a question.',
            partnerReply: 'Let me check—yes, Study Room B upstairs is free from three to four.',
          },
          {
            text: 'Thanks. Do you have a study room free today?',
            quality: 'acceptable',
            feedback: 'Clear and friendly; specifying the duration (“for an hour”) helps the librarian immediately.',
            partnerReply: 'Yes! Room B upstairs is open from three to four.',
          },
          {
            text: 'I want quiet room now.',
            quality: 'awkward',
            feedback: 'Soften requests with “Is there...?” or “Could I reserve...?” instead of “I want”.',
            partnerReply: 'Let me check availability—Room B is free at three o’clock.',
          },
        ],
      },
      {
        id: 'dsb1-t4',
        partnerLine: 'I’ve booked Room B under your name from three to four. Just take the stairs past the periodicals shelf.',
        contextCue: 'Thank Hannah warmly and confirm the directions.',
        options: [
          {
            text: 'Wonderful—stairs past the periodicals shelf, got it. Thank you so much for your help!',
            quality: 'optimal',
            feedback: 'Echoing the landmark (“past the periodicals shelf”) plus warm gratitude closes the chat smoothly.',
            partnerReply: 'You’re very welcome! Enjoy your reading this afternoon.',
          },
          {
            text: 'Thank you! I will go upstairs now.',
            quality: 'acceptable',
            feedback: 'Polite and natural.',
            partnerReply: 'My pleasure—have a great study session!',
          },
          {
            text: 'Okay, bye.',
            quality: 'awkward',
            feedback: 'Adding a quick “Thank you for your help!” leaves a much warmer impression.',
            partnerReply: 'Enjoy the study room!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-sup-b2',
    title: 'Exchanging a Jacket Size at a Clothing Shop',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Downtown Clothing Boutique',
    partnerRole: 'Shop Assistant (Sam)',
    goal: 'Politely ask to exchange a rain jacket for a larger size and check the refund policy.',
    keyExpressions: [
      { expression: 'a bit tight across the shoulders', meaning: 'natural way to explain why clothing does not fit' },
      { expression: 'exchange it for a size up', meaning: 'swap an item for the next larger size' },
      { expression: 'here is my receipt', meaning: 'handing over proof of purchase' },
    ],
    turns: [
      {
        id: 'dsb2-t1',
        partnerLine: 'Hi there! Welcome back. Are you looking for anything special today?',
        contextCue: 'Explain politely that you bought this jacket yesterday and need to exchange it.',
        options: [
          {
            text: 'Hi! I bought this rain jacket here yesterday, and I’d like to exchange it for a larger size if possible.',
            quality: 'optimal',
            feedback: 'Polite, specific, and natural—“if possible” keeps the tone friendly and relaxed.',
            partnerReply: 'No problem at all! Do you happen to have the receipt with you?',
          },
          {
            text: 'Hello, I want to change this jacket to a bigger size.',
            quality: 'acceptable',
            feedback: 'Easy to understand! Using “exchange” instead of “change” sounds more natural in shops.',
            partnerReply: 'Sure thing—could I see your receipt?',
          },
          {
            text: 'This jacket is wrong. Give big size.',
            quality: 'awkward',
            feedback: 'Use polite phrasing: “I’d like to exchange this for a larger size, please.”',
            partnerReply: 'Let me check what we can do—do you have the receipt?',
          },
        ],
      },
      {
        id: 'dsb2-t2',
        partnerLine: 'Thanks for bringing the receipt! Was the medium just a little snug?',
        contextCue: 'Confirm that it feels slightly tight and ask if they have a large in olive green.',
        options: [
          {
            text: 'Yes, it’s a bit tight across the shoulders when I wear a sweater underneath. Do you have a large in olive green?',
            quality: 'optimal',
            feedback: 'Vivid everyday detail (“tight across the shoulders”) and a crisp color/size question.',
            partnerReply: 'Let me check the stockroom—yes! We have one large left in olive green.',
          },
          {
            text: 'Yes, it is too small for me. Do you have a large green one?',
            quality: 'acceptable',
            feedback: 'Clear and polite.',
            partnerReply: 'Good news—we do have one large in olive green!',
          },
          {
            text: 'Small. Need green large.',
            quality: 'awkward',
            feedback: 'Practice full polite questions: “Do you have a large in olive green?”',
            partnerReply: 'Let me look—yes, here is a large in olive green.',
          },
        ],
      },
      {
        id: 'dsb2-t3',
        partnerLine: 'Here you go! Would you like to try it on quickly in the fitting room?',
        contextCue: 'Say you’d love to try it on right over your sweater.',
        options: [
          {
            text: 'Yes, please—I’ll slip it on right here over my sweater. Oh, this fits much more comfortably!',
            quality: 'optimal',
            feedback: '“Slip it on” and “fits much more comfortably” are spotless everyday shopping expressions.',
            partnerReply: 'It looks great on you! Plenty of room in the sleeves now too.',
          },
          {
            text: 'Yes, let me try it. Good, this size is much better.',
            quality: 'acceptable',
            feedback: 'Natural and clear.',
            partnerReply: 'Awesome—looks like a much better fit!',
          },
          {
            text: 'No need. I take.',
            quality: 'awkward',
            feedback: 'Try: “This fits great—I’ll take it!”',
            partnerReply: 'Glad to hear it works for you!',
          },
        ],
      },
      {
        id: 'dsb2-t4',
        partnerLine: 'Since it’s an even exchange, there’s no price difference. Here’s your updated receipt!',
        contextCue: 'Thank Sam warmly and wrap up the visit.',
        options: [
          {
            text: 'That was so quick and easy—thank you very much for your help. Have a lovely afternoon!',
            quality: 'optimal',
            feedback: 'Warm, appreciative closing that feels genuinely natural.',
            partnerReply: 'You too—stay dry out there!',
          },
          {
            text: 'Thank you for helping me. Goodbye!',
            quality: 'acceptable',
            feedback: 'Polite and friendly.',
            partnerReply: 'Anytime! Have a great day.',
          },
          {
            text: 'Done. Bye.',
            quality: 'awkward',
            feedback: 'A quick “Thank you so much!” makes everyday service interactions pleasant.',
            partnerReply: 'Have a good afternoon.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // INTERMEDIATE (B1–B2) — 2 practical travel & workplace roleplays
  // =========================================================================
  {
    id: 'dlg-sup-i1',
    title: 'Rebooking a Missed Flight Connection Calmly',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'International Airport Transfer Desk',
    partnerRole: 'Airline Agent (Marcus)',
    goal: 'Rebook onto the next available flight after a weather delay, check luggage transfer, and ask about a meal voucher.',
    keyExpressions: [
      { expression: 'missed my connecting flight', meaning: 'arrived too late to board the second leg of a trip' },
      { expression: 'checked bag automatically transferred', meaning: 'confirming luggage moves onto the new plane' },
      { expression: 'standby vs. confirmed seat', meaning: 'distinguishing a guaranteed seat from a waiting list' },
    ],
    turns: [
      {
        id: 'dsi1-t1',
        partnerLine: 'Next passenger, please! How can I assist you this evening?',
        contextCue: 'Stay calm, explain your incoming flight was delayed, and ask about the next flight to Dublin.',
        options: [
          {
            text: 'Hi there—my incoming flight from Munich was delayed by weather, so I just missed my connection to Dublin. Could we look at the next available flight?',
            quality: 'optimal',
            feedback: 'Calm, concise, and cooperative (“Could we look at...”)—agents respond best to this collaborative tone.',
            partnerReply: 'I’m sorry about the delay. Let me pull up your booking—may I see your boarding pass?',
          },
          {
            text: 'Hello, my first plane was late and I missed the Dublin flight. Can you put me on another plane?',
            quality: 'acceptable',
            feedback: 'Clear and polite; “connection” and “next available flight” elevate the travel vocabulary.',
            partnerReply: 'Of course—let me check your reservation right away.',
          },
          {
            text: 'Your airline ruined my trip! Give me a Dublin ticket right now.',
            quality: 'awkward',
            feedback: 'Staying calm and factual gets faster, better options at transfer desks.',
            partnerReply: 'I understand it’s frustrating—let me look at the next flight options for you.',
          },
        ],
      },
      {
        id: 'dsi1-t2',
        partnerLine: 'I see an 8:40 PM flight with two confirmed seats left, or a 6:55 PM flight that is standby only. Which would you prefer?',
        contextCue: 'Choose the confirmed seat to avoid extra uncertainty and ask about your checked suitcase.',
        options: [
          {
            text: 'Let’s lock in the confirmed seat at 8:40 PM so I’m not stuck guessing. Will my checked bag automatically transfer to that flight?',
            quality: 'optimal',
            feedback: 'Smart decision + natural phrasal verb (“lock in”) + essential luggage confirmation.',
            partnerReply: 'Great choice—confirmed seat 14C is yours, and I’m updating your luggage tag so it transfers automatically.',
          },
          {
            text: 'I prefer the 8:40 PM confirmed seat, please. What happens to my suitcase?',
            quality: 'acceptable',
            feedback: 'Clear and practical.',
            partnerReply: 'Done! Your suitcase will be rerouted automatically to the 8:40 flight.',
          },
          {
            text: 'Put me on 8:40. Do not lose my bag.',
            quality: 'awkward',
            feedback: 'Phrase luggage questions politely: “Will my checked bag automatically transfer?”',
            partnerReply: 'I’ve confirmed your seat and updated the baggage routing tag.',
          },
        ],
      },
      {
        id: 'dsi1-t3',
        partnerLine: 'Here is your new boarding pass—boarding starts at Gate B12 at 8:05 PM.',
        contextCue: 'Ask politely whether a meal voucher is available for the three-hour wait.',
        options: [
          {
            text: 'Thanks so much! Since the layover is over three hours now, am I eligible for a meal voucher by any chance?',
            quality: 'optimal',
            feedback: 'Tactful B2 phrasing—“am I eligible for... by any chance?” sounds polished and polite.',
            partnerReply: 'Absolutely—I’ve just loaded a fifteen-euro refreshment voucher straight onto your boarding pass.',
          },
          {
            text: 'Thank you. Can I get a food voucher while I wait?',
            quality: 'acceptable',
            feedback: 'Clear and polite; “eligible for a meal voucher” is the standard travel collocation.',
            partnerReply: 'Yes, here is a refreshment voucher you can use at any café in Terminal B.',
          },
          {
            text: 'You must pay for my dinner now.',
            quality: 'awkward',
            feedback: 'Asking “Am I eligible for a meal voucher?” works far better than making demands.',
            partnerReply: 'I can issue a standard refreshment voucher for the delay.',
          },
        ],
      },
      {
        id: 'dsi1-t4',
        partnerLine: 'Is there anything else I can help with before you head over to Terminal B?',
        contextCue: 'Thank Marcus genuinely for handling the rebooking smoothly.',
        options: [
          {
            text: 'That covers everything—you really made a stressful evening much easier. Thanks again, Marcus!',
            quality: 'optimal',
            feedback: 'Warm, appreciative close that acknowledges the agent’s help personally.',
            partnerReply: 'Happy to help! Safe travels to Dublin tonight.',
          },
          {
            text: 'No, that’s all. Thank you for your help!',
            quality: 'acceptable',
            feedback: 'Polite and concise.',
            partnerReply: 'Have a smooth flight to Dublin!',
          },
          {
            text: 'No, hope this plane isn’t late too.',
            quality: 'awkward',
            feedback: 'Ending on a grateful note leaves a positive interaction.',
            partnerReply: 'The 8:40 flight is showing on time—safe travels.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-sup-i2',
    title: 'Negotiating a Realistic Project Deadline',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'Weekly Product Sync (Video Call)',
    partnerRole: 'Team Lead (Priya)',
    goal: 'Flag a genuine bottleneck early, propose a phased delivery instead of rushing low-quality work, and align on dates.',
    keyExpressions: [
      { expression: 'flag a quick timeline risk', meaning: 'warn a manager about a potential delay early' },
      { expression: 'phased delivery', meaning: 'shipping the essential core first and secondary polish shortly after' },
      { expression: 'protect quality without slipping', meaning: 'keeping standards high while honoring the main goal' },
    ],
    turns: [
      {
        id: 'dsi2-t1',
        partnerLine: 'Hey! Before we wrap up, are we still looking solid to ship the full customer survey dashboard by Thursday?',
        contextCue: 'Be candid early—flag a bottleneck with the data migration without sounding panicked.',
        options: [
          {
            text: 'I wanted to flag a quick timeline risk early: the legacy export format had three unexpected quirks, so shipping the entire dashboard by Thursday would force us to rush testing.',
            quality: 'optimal',
            feedback: 'Strong workplace B2 framing: calm, transparent, and focused on protecting quality rather than making excuses.',
            partnerReply: 'Appreciate the early heads-up. What’s realistic if we don’t cut corners on QA?',
          },
          {
            text: 'Actually, we ran into a data issue, so Thursday might be too tight for everything.',
            quality: 'acceptable',
            feedback: 'Honest and clear! Explaining the specific impact (“rushing testing”) makes your case even stronger.',
            partnerReply: 'Got it—what alternative timeline makes sense?',
          },
          {
            text: 'No, it’s impossible. The old data is terrible and we can’t finish.',
            quality: 'awkward',
            feedback: 'In professional syncs, pair a problem immediately with concrete facts and a workable proposal.',
            partnerReply: 'Let’s stay solution-focused—what can we deliver safely?',
          },
        ],
      },
      {
        id: 'dsi2-t2',
        partnerLine: 'Sales is counting on seeing the core completion metrics in Friday morning’s review. Can we split the scope?',
        contextCue: 'Propose a clean phased delivery: core metrics ready Thursday afternoon, secondary filters on Tuesday.',
        options: [
          {
            text: 'Absolutely—a phased delivery works well here. We can ship the core completion metrics fully tested by Thursday at 3:00 PM for Friday’s review, and follow up with custom regional filters next Tuesday.',
            quality: 'optimal',
            feedback: 'Spot-on B2 negotiation: meets the stakeholder’s real Friday need while securing breathing room for secondary items.',
            partnerReply: 'That solves Friday’s review cleanly! Do you need any support unblocking the regional filters?',
          },
          {
            text: 'Yes, we can finish the main numbers by Thursday and do the extra filters next Tuesday.',
            quality: 'acceptable',
            feedback: 'Clear and practical; giving an exact handoff time (“Thursday at 3:00 PM”) builds extra trust.',
            partnerReply: 'Sounds workable—let me know if anything else is blocking you.',
          },
          {
            text: 'Maybe, if nobody asks me to join any more meetings this week.',
            quality: 'awkward',
            feedback: 'Stay constructive—offer concrete dates and ask clearly if you need calendar protection.',
            partnerReply: 'Let’s confirm Thursday for the core metrics and protect your afternoons.',
          },
        ],
      },
      {
        id: 'dsi2-t3',
        partnerLine: 'Great. Should I drop a quick note to the Sales director so everyone stays aligned?',
        contextCue: 'Offer to draft a concise status note yourself so Priya only has to review it.',
        options: [
          {
            text: 'I’m happy to draft a short summary right after this call and share it with you first so we’re completely on the same page.',
            quality: 'optimal',
            feedback: 'Proactive ownership + natural workplace idiom (“on the same page”).',
            partnerReply: 'Love that—tag me on the draft and I’ll give it a quick thumbs-up.',
          },
          {
            text: 'I can write the update email and send it to you to check.',
            quality: 'acceptable',
            feedback: 'Helpful and clear.',
            partnerReply: 'Perfect, thanks for taking that on!',
          },
          {
            text: 'Sure, you tell them—I have too much coding to do.',
            quality: 'awkward',
            feedback: 'Offering to draft the crisp summary shows senior initiative and avoids miscommunication.',
            partnerReply: 'Okay, I’ll send a short note—just keep me posted tomorrow.',
          },
        ],
      },
      {
        id: 'dsi2-t4',
        partnerLine: 'Thanks for raising this before Thursday afternoon. Anything else we should clear up today?',
        contextCue: 'Close cleanly with a specific check-in checkpoint for tomorrow.',
        options: [
          {
            text: 'All clear on my side! I’ll post a quick staging screenshot in our channel tomorrow by noon so you can verify the layout early.',
            quality: 'optimal',
            feedback: 'Proactive checkpoint (“staging screenshot by noon”) removes all suspense.',
            partnerReply: 'Brilliant—talk tomorrow!',
          },
          {
            text: 'Nothing else from me. I’ll update you tomorrow.',
            quality: 'acceptable',
            feedback: 'Clean and professional.',
            partnerReply: 'Sounds good—have a productive afternoon!',
          },
          {
            text: 'Nope, bye.',
            quality: 'awkward',
            feedback: 'Confirming when you will next share progress keeps projects running smoothly.',
            partnerReply: 'Okay, catch you tomorrow.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // ADVANCED (C1–C2) — 2 executive & academic roleplays
  // =========================================================================
  {
    id: 'dlg-sup-a1',
    title: 'Defending Findings in an Academic Panel Q&A',
    level: 'advanced',
    cefr: 'C1',
    setting: 'University Urban Policy Symposium',
    partnerRole: 'Panel Discussant (Prof. Bennett)',
    goal: 'Handle a sharp methodological critique calmly using academic hedging, acknowledge scope limits, and highlight what the data genuinely shows.',
    keyExpressions: [
      { expression: 'a fair methodological caveat', meaning: 'acknowledging a valid limitation in a study with poise' },
      { expression: 'corroborate the broader trend', meaning: 'support an overall pattern with independent evidence' },
      { expression: 'warrants longitudinal follow-up', meaning: 'deserves further study over a longer time span' },
    ],
    turns: [
      {
        id: 'dsa1-t1',
        partnerLine: 'Thank you for a lucid presentation. One concern, though: your pedestrian-zone sample covers only twelve months—isn’t it premature to claim permanent retail gains?',
        contextCue: 'Acknowledge the limitation gracefully, hedge the claim accurately, and cite the control-street comparison.',
        options: [
          {
            text: 'That’s a completely fair methodological caveat, Professor. We were careful not to claim permanence; rather, comparing the pedestrian blocks against adjacent control streets over four seasons suggests a durable upward shift that clearly warrants longitudinal follow-up.',
            quality: 'optimal',
            feedback: 'Masterful C1 academic register: validates the question, distinguishes correlation/horizon cleanly, and stays composed.',
            partnerReply: 'Well put—the four-season control comparison does strengthen the interim finding considerably.',
          },
          {
            text: 'Good point—twelve months isn’t permanent, though comparing with nearby streets still shows strong growth so far.',
            quality: 'acceptable',
            feedback: 'Clear and sensible; adding hedging verbs (“suggests”, “warrants”) elevates academic precision.',
            partnerReply: 'Fair enough—the nearby street comparison helps.',
          },
          {
            text: 'Twelve months is plenty of time, and our numbers definitely prove the policy works forever.',
            quality: 'awkward',
            feedback: 'Never overclaim (“definitely prove... forever”) in scholarly Q&A—precision hedging builds far greater credibility.',
            partnerReply: 'I’d caution against saying “prove forever” on a one-year window.',
          },
        ],
      },
      {
        id: 'dsa1-t2',
        partnerLine: 'What about small logistics vans? Several merchants worried that restricting midday curbside delivery would disrupt perishable inventory.',
        contextCue: 'Address the operational concern directly with the morning delivery-window adjustment from the study.',
        options: [
          {
            text: 'That was actually the single most salient concern during early town halls. Once the city introduced dedicated 6:00-to-10:00 AM loading bays and cargo-bike micro-hubs, late-delivery complaints dropped by sixty percent within two months.',
            quality: 'optimal',
            feedback: 'Pairs empathetic acknowledgment (“most salient concern”) with concrete empirical evidence.',
            partnerReply: 'Impressive—pairing physical redesign with logistics windows clearly made the difference.',
          },
          {
            text: 'Yes, shopkeepers worried about that, so the city set morning loading hours and complaints fell quickly.',
            quality: 'acceptable',
            feedback: 'Solid, accurate answer.',
            partnerReply: 'That sounds like a pragmatic compromise.',
          },
          {
            text: 'Most shops just had to adapt because pedestrians matter more than trucks.',
            quality: 'awkward',
            feedback: 'Dismissing stakeholder friction weakens policy credibility; show how the friction was actively mitigated.',
            partnerReply: 'Dismissing freight logistics usually stalls implementation in other cities.',
          },
        ],
      },
      {
        id: 'dsa1-t3',
        partnerLine: 'If a mid-sized city with a tighter budget wanted to replicate just one piece of this pilot, where should they begin?',
        contextCue: 'Recommend a low-cost, high-visibility starting step before permanent stonework.',
        options: [
          {
            text: 'I’d advise starting with reversible, low-cost interventions—planters, painted crossings, and movable benches—for ninety days, thereby generating local foot-traffic evidence before committing capital to permanent paving.',
            quality: 'optimal',
            feedback: 'Crisp C1 syntax (“thereby generating...”) and deeply practical policy advice.',
            partnerReply: 'Reversible ninety-day trials are a smart way to lower political risk.',
          },
          {
            text: 'Start cheaply with temporary planters and benches for three months to test foot traffic first.',
            quality: 'acceptable',
            feedback: 'Clear and practical.',
            partnerReply: 'Yes, temporary pilots are much easier to fund.',
          },
          {
            text: 'They should borrow enough money to rebuild the entire downtown at once.',
            quality: 'awkward',
            feedback: 'Tailor recommendations directly to the constraint mentioned (“tighter budget”).',
            partnerReply: 'Most mid-sized councils wouldn’t approve that upfront.',
          },
        ],
      },
      {
        id: 'dsa1-t4',
        partnerLine: 'Thank you—do you have a public link to the full replication dataset for colleagues in the room?',
        contextCue: 'Share where the dataset lives and invite follow-up questions after the panel.',
        options: [
          {
            text: 'Yes—both the cleaned dataset and methodology appendix are linked via the QR code on the closing slide, and I’d be delighted to compare notes with anyone during the coffee break.',
            quality: 'optimal',
            feedback: 'Gracious, poised, and collegial academic closing.',
            partnerReply: 'Wonderful—let’s definitely catch up over coffee.',
          },
          {
            text: 'Yes, the link is on my last slide, and feel free to ask me more after the session.',
            quality: 'acceptable',
            feedback: 'Clear and friendly.',
            partnerReply: 'Thanks—looking forward to reading the full appendix.',
          },
          {
            text: 'It’s somewhere on our website if you search for it.',
            quality: 'awkward',
            feedback: 'Directing colleagues clearly to the exact link shows thorough preparation.',
            partnerReply: 'I’ll see if I can track it down later.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-sup-a2',
    title: 'Handling Scope Creep with an Executive Stakeholder',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Executive Steering Committee',
    partnerRole: 'VP of Operations (Claire)',
    goal: 'Protect an imminent launch from a late unscheduled feature request using diplomatic trade-off framing rather than a blunt "no".',
    keyExpressions: [
      { expression: 'surface the trade-off transparently', meaning: 'lay out exact schedule or quality consequences objectively' },
      { expression: 'defer to a fast-follow release', meaning: 'place a worthy request immediately after launch rather than delaying launch' },
      { expression: 'preserve launch integrity', meaning: 'protect reliability and testing standards on release day' },
    ],
    turns: [
      {
        id: 'dsa2-t1',
        partnerLine: 'The prototype looks sharp! One quick addition before Tuesday’s rollout: could we also add real-time multi-currency invoicing so the London office can pilot it right away?',
        contextCue: 'Validate the strategic appeal of the idea while clearly surfacing the launch trade-off.',
        options: [
          {
            text: 'Multi-currency invoicing is genuinely high-value for London, Claire. To surface the trade-off transparently, though, folding it in before Tuesday would require re-auditing tax rounding and push our rollout back by at least two weeks.',
            quality: 'optimal',
            feedback: 'Textbook C2 executive diplomacy: validates intent first, then presents an objective, non-defensive trade-off.',
            partnerReply: 'Two weeks is definitely steeper than I realized—we can’t slip the flagship Tuesday date.',
          },
          {
            text: 'That’s a great idea for London, but adding it now would delay Tuesday’s launch by two weeks.',
            quality: 'acceptable',
            feedback: 'Clear and honest; naming the exact engineering risk (“tax rounding audit”) makes the trade-off indisputable.',
            partnerReply: 'Good to know—we definitely want to keep Tuesday’s launch intact.',
          },
          {
            text: 'No way, you always add huge requests right before launch and expect miracles.',
            quality: 'awkward',
            feedback: 'Avoid personal frustration—frame scope changes calmly around measurable impact and options.',
            partnerReply: 'Let’s keep this constructive—just tell me what the actual timeline looks like.',
          },
        ],
      },
      {
        id: 'dsa2-t2',
        partnerLine: 'Still, I already mentioned to the London director that we’re prioritizing their workflow this quarter. What’s a pragmatic middle ground?',
        contextCue: 'Propose launching cleanly on Tuesday and locking multi-currency into a dedicated fast-follow release.',
        options: [
          {
            text: 'Let’s preserve Tuesday’s launch integrity as planned, and simultaneously kick off a dedicated two-week fast-follow sprint for multi-currency invoicing so London gets a rock-solid beta on the eighteenth.',
            quality: 'optimal',
            feedback: 'Turns a binary “no” into an executive “yes, sequenced smartly” with a concrete date.',
            partnerReply: 'An eighteenth beta gives London a concrete date they can actually plan around—I like that.',
          },
          {
            text: 'We can launch Tuesday and then spend the next two weeks building multi-currency just for London.',
            quality: 'acceptable',
            feedback: 'Practical and clear.',
            partnerReply: 'That works well—as long as we commit to a firm date.',
          },
          {
            text: 'Just tell London they have to wait until next quarter.',
            quality: 'awkward',
            feedback: 'Help your stakeholder succeed with their peers by offering a concrete, credible near-term milestone.',
            partnerReply: 'Next quarter is too vague—let’s see if we can commit to a closer milestone.',
          },
        ],
      },
      {
        id: 'dsa2-t3',
        partnerLine: 'One quick catch: would kicking off that fast-follow delay the automated audit-log upgrade we penciled in for next month?',
        contextCue: 'Be candid about capacity limits and ask Claire to help rank the two priorities explicitly.',
        options: [
          {
            text: 'It would shift the audit-log upgrade by roughly ten days—which is why I’d love your call on sequencing: would you prefer London’s invoicing live on the eighteenth, or should compliance logging hold top priority?',
            quality: 'optimal',
            feedback: 'Empowering executive framing—hands the strategic priority decision cleanly back to the VP with crystal-clear numbers.',
            partnerReply: 'Let’s hold compliance logging on track for the first week and put London’s beta right behind it on the twenty-fifth.',
          },
          {
            text: 'Yes, it would push the audit logs back by ten days. Which one should we do first?',
            quality: 'acceptable',
            feedback: 'Direct and transparent.',
            partnerReply: 'Keep compliance first, then London right after.',
          },
          {
            text: 'We’ll try to squeeze both in by working weekends if we have to.',
            quality: 'awkward',
            feedback: 'Never hide capacity trade-offs behind unsustainable overtime—surface sequencing choices openly.',
            partnerReply: 'I’d rather sequence them sensibly than burn the team out.',
          },
        ],
      },
      {
        id: 'dsa2-t4',
        partnerLine: 'Thanks for keeping us disciplined here. Mind documenting that sequence in the steering notes?',
        contextCue: 'Confirm exact dates and offer to loop in the London director on the schedule.',
        options: [
          {
            text: 'Consider it done—I’ll circulate the updated roadmap within the hour showing Tuesday’s launch, compliance logging on track, and London’s multi-currency beta locked for the twenty-fifth.',
            quality: 'optimal',
            feedback: 'Crisp C2 executive recap—leaves zero ambiguity across all three milestones.',
            partnerReply: 'Spotless—appreciate the clarity as always.',
          },
          {
            text: 'Sure, I’ll update the steering notes right after this meeting with all three dates.',
            quality: 'acceptable',
            feedback: 'Reliable and concise.',
            partnerReply: 'Great, thanks!',
          },
          {
            text: 'Yeah, I’ll write something down later this week.',
            quality: 'awkward',
            feedback: 'Recapping exact dates promptly locks alignment while decisions are fresh.',
            partnerReply: 'Please send it today so London gets the update promptly.',
          },
        ],
      },
    ],
  },
];
