import type { DialogueScenario } from '../types';
import { EXTRA_DIALOGUE_SCENARIOS } from './dialoguesExtra';
import { MASTER_DIALOGUE_SCENARIOS } from './dialoguesMaster';
import { SUPREME_DIALOGUE_SCENARIOS } from './dialoguesSupreme';
import { PLUS_DIALOGUE_SCENARIOS } from './dialoguesPlus';
import { ULTRA_DIALOGUE_SCENARIOS } from './dialoguesUltra';
import { APEX_DIALOGUE_SCENARIOS } from './dialoguesApex';
import { HORIZON_DIALOGUE_SCENARIOS } from './dialoguesHorizon';
import { ATLAS_BEGINNER_DIALOGUES } from './dialoguesAtlasBeginner';
import { ATLAS_INTERMEDIATE_DIALOGUES } from './dialoguesAtlasIntermediate';
import { ATLAS_ADVANCED_DIALOGUES } from './dialoguesAtlasAdvanced';
import { MERIDIAN_BEGINNER_DIALOGUES_A } from './dialoguesMeridianBeginnerA';
import { MERIDIAN_BEGINNER_DIALOGUES_B } from './dialoguesMeridianBeginnerB';
import { MERIDIAN_INTERMEDIATE_DIALOGUES_A } from './dialoguesMeridianIntermediateA';
import { MERIDIAN_INTERMEDIATE_DIALOGUES_B } from './dialoguesMeridianIntermediateB';
import { MERIDIAN_ADVANCED_DIALOGUES_A } from './dialoguesMeridianAdvancedA';
import { MERIDIAN_ADVANCED_DIALOGUES_B } from './dialoguesMeridianAdvancedB';
import { SOLSTICE_BEGINNER_DIALOGUES_A } from './dialoguesSolsticeBeginnerA';
import { SOLSTICE_BEGINNER_DIALOGUES_B } from './dialoguesSolsticeBeginnerB';
import { SOLSTICE_BEGINNER_DIALOGUES_C } from './dialoguesSolsticeBeginnerC';
import { SOLSTICE_BEGINNER_DIALOGUES_D } from './dialoguesSolsticeBeginnerD';
import { SOLSTICE_INTERMEDIATE_DIALOGUES_A } from './dialoguesSolsticeIntermediateA';
import { SOLSTICE_INTERMEDIATE_DIALOGUES_B } from './dialoguesSolsticeIntermediateB';
import { SOLSTICE_INTERMEDIATE_DIALOGUES_C } from './dialoguesSolsticeIntermediateC';
import { SOLSTICE_INTERMEDIATE_DIALOGUES_D } from './dialoguesSolsticeIntermediateD';
import { SOLSTICE_ADVANCED_DIALOGUES_A } from './dialoguesSolsticeAdvancedA';
import { SOLSTICE_ADVANCED_DIALOGUES_B } from './dialoguesSolsticeAdvancedB';
import { SOLSTICE_ADVANCED_DIALOGUES_C } from './dialoguesSolsticeAdvancedC';
import { SOLSTICE_ADVANCED_DIALOGUES_D } from './dialoguesSolsticeAdvancedD';

export const DIALOGUE_SCENARIOS: DialogueScenario[] = [
  // ================= BEGINNER (A1–A2) =================
  {
    id: 'dlg-b1',
    title: 'Ordering Coffee & a Quick Bite',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Neighborhood Café',
    partnerRole: 'Barista',
    goal: 'Order a drink politely, customize milk, and confirm whether you are staying or taking it to go.',
    keyExpressions: [
      { expression: 'Could I get...', meaning: 'Natural, polite way to order food or drinks in English.' },
      { expression: 'for here or to go', meaning: 'Asking whether you will eat inside or take your order away.' },
      { expression: 'keep the change', meaning: 'Telling a cashier they may keep the remaining coins as a tip.' },
    ],
    turns: [
      {
        id: 'dlg-b1-t1',
        partnerLine: 'Good morning! What can I get started for you today?',
        contextCue: 'Order a medium latte politely.',
        options: [
          {
            text: 'Hi! Could I get a medium latte, please?',
            quality: 'optimal',
            feedback: 'Natural and polite. “Could I get…” or “Could I have…” is standard everyday English.',
            partnerReply: 'Of course! Would you like regular milk or a non-dairy option like oat milk?',
          },
          {
            text: 'Hello, I want one medium latte.',
            quality: 'acceptable',
            feedback: 'Understood, though “I want” can sound slightly abrupt compared to “Could I get…” or “I’d like…”.',
            partnerReply: 'Sure thing. Regular milk, or would you prefer oat or almond milk?',
          },
          {
            text: 'Give me medium latte now.',
            quality: 'awkward',
            feedback: 'Direct imperatives sound impolite in English service settings. Always soften requests with “Could I…” or “I’d like…”.',
            partnerReply: 'Alright, one medium latte. Would you like regular milk or oat milk?',
          },
        ],
      },
      {
        id: 'dlg-b1-t2',
        partnerLine: 'Would you like regular milk or oat milk? And anything from the pastry case?',
        contextCue: 'Choose oat milk and add a plain croissant.',
        options: [
          {
            text: 'Oat milk, please. And could you also add a plain croissant?',
            quality: 'optimal',
            feedback: 'Clear, friendly, and smoothly combines two requests without sounding robotic.',
            partnerReply: 'You got it! Would you like that croissant warmed up?',
          },
          {
            text: 'With oat milk and also a croissant.',
            quality: 'acceptable',
            feedback: 'Clear and functional, though adding “please” keeps the tone warm.',
            partnerReply: 'Sure! Should I warm up the croissant for you?',
          },
          {
            text: 'I am taking oat milk. Croissant yes.',
            quality: 'awkward',
            feedback: 'Native speakers use “I’ll have…” or simply “Oat milk, please” rather than “I am taking”.',
            partnerReply: 'Okay, oat milk and a croissant. Want that warmed up?',
          },
        ],
      },
      {
        id: 'dlg-b1-t3',
        partnerLine: 'Will that be for here or to go?',
        contextCue: 'Say you will take it with you and ask if you can pay by card.',
        options: [
          {
            text: 'To go, please. Do you take contactless cards?',
            quality: 'optimal',
            feedback: 'Spot-on. “Do you take cards?” is the exact idiomatic phrase native speakers use.',
            partnerReply: 'Yes, we do! Just tap whenever you’re ready—your total is $8.50.',
          },
          {
            text: 'For take away. Can I pay with my card?',
            quality: 'acceptable',
            feedback: 'Very understandable (“takeaway” is common in UK English; “to go” is standard in US English).',
            partnerReply: 'Definitely—just tap your card right here. That comes to $8.50.',
          },
          {
            text: 'Not here, outside. Card is possible?',
            quality: 'awkward',
            feedback: 'Use “To go, please” or “Takeaway, please” and “Can I pay by card?”.',
            partnerReply: 'Got it, to go. Yes, you can tap your card here for $8.50.',
          },
        ],
      },
      {
        id: 'dlg-b1-t4',
        partnerLine: 'All set! Your latte will be right out at the end of the counter. Have a great day!',
        contextCue: 'Close the interaction naturally.',
        options: [
          {
            text: 'Thanks so much! You have a great one too.',
            quality: 'optimal',
            feedback: 'Warm, natural closing. “You have a great one too” sounds genuinely fluent.',
            partnerReply: 'Thank you—see you next time!',
          },
          {
            text: 'Thank you, goodbye.',
            quality: 'acceptable',
            feedback: 'Polite and completely fine in any everyday shop.',
            partnerReply: 'Bye! Enjoy your coffee.',
          },
          {
            text: 'Okay, I wait there.',
            quality: 'awkward',
            feedback: 'Remember to thank the person serving you and use “I’ll wait over there” if needed.',
            partnerReply: 'Thanks—we’ll call your order in just a moment.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-b2',
    title: 'Checking Into a Hotel',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Hotel Reception Desk',
    partnerRole: 'Front Desk Clerk',
    goal: 'Confirm your reservation, ask about breakfast hours, and request a quiet room.',
    keyExpressions: [
      { expression: 'have a reservation under', meaning: 'State the name used when booking a room or table.' },
      { expression: 'What time is breakfast served?', meaning: 'Polite passive phrasing for asking about meal hours.' },
      { expression: 'check-out time', meaning: 'The deadline by which guests must leave their hotel room.' },
    ],
    turns: [
      {
        id: 'dlg-b2-t1',
        partnerLine: 'Welcome to the Harbor Inn! How may I help you this evening?',
        contextCue: 'Say you have a reservation under your last name for three nights.',
        options: [
          {
            text: 'Good evening. I have a reservation under Miller for three nights.',
            quality: 'optimal',
            feedback: 'Textbook fluent hotel English. “Under [Name]” is the exact preposition used for bookings.',
            partnerReply: 'Thank you, Mr. Miller—I see your booking right here. May I see a photo ID, please?',
          },
          {
            text: 'Hi, I booked a room for three nights. My name is Miller.',
            quality: 'acceptable',
            feedback: 'Clear and natural. Using “under Miller” is even more concise.',
            partnerReply: 'Great, I found it. Could I just see your passport or ID?',
          },
          {
            text: 'I reserve room three days name Miller.',
            quality: 'awkward',
            feedback: 'Use past tense “I booked” or “I have a reservation under…” rather than base verb “reserve”.',
            partnerReply: 'Let me look up Miller for you. May I see your ID, please?',
          },
        ],
      },
      {
        id: 'dlg-b2-t2',
        partnerLine: 'Everything looks great. We currently have you on the second floor facing the street.',
        contextCue: 'Politely ask if a quieter room on a higher floor is available.',
        options: [
          {
            text: 'Would it be possible to get a quieter room on a higher floor?',
            quality: 'optimal',
            feedback: '“Would it be possible to…” is one of the most useful polite request frames in English.',
            partnerReply: 'Let me check… yes! I can move you to Room 608 overlooking the courtyard at no extra charge.',
          },
          {
            text: 'Can I have a quiet room higher up, please?',
            quality: 'acceptable',
            feedback: 'Polite and easy to understand.',
            partnerReply: 'Sure, let me check. Yes, Room 608 on the sixth floor is open and very quiet.',
          },
          {
            text: 'No, street is noisy. Change my room.',
            quality: 'awkward',
            feedback: 'Avoid blunt commands like “Change my room”. Frame upgrades as polite questions.',
            partnerReply: 'I understand. Let me see if we have a courtyard room on a higher floor.',
          },
        ],
      },
      {
        id: 'dlg-b2-t3',
        partnerLine: 'Here are your key cards for Room 608. The elevators are just around the corner to your left.',
        contextCue: 'Ask whether breakfast is included and what time it starts.',
        options: [
          {
            text: 'Thanks! Is breakfast included in my rate, and what time is it served?',
            quality: 'optimal',
            feedback: 'Natural hotel vocabulary (“rate”, “included”, “served”).',
            partnerReply: 'Yes, breakfast is included and served daily from 7:00 to 10:30 AM on the lobby level.',
          },
          {
            text: 'Is breakfast free? When does it start?',
            quality: 'acceptable',
            feedback: 'Completely clear, though “included” sounds more natural than “free” for hotel bookings.',
            partnerReply: 'Yes, it’s included with your stay—7:00 to 10:30 every morning.',
          },
          {
            text: 'Morning food is in price? What clock?',
            quality: 'awkward',
            feedback: 'Use “breakfast”, “included”, and “what time” instead of literal translations.',
            partnerReply: 'Breakfast is included, and it runs from 7:00 to 10:30 AM.',
          },
        ],
      },
      {
        id: 'dlg-b2-t4',
        partnerLine: 'Also, the Wi-Fi password is printed inside your key sleeve. Do you need help with your bags?',
        contextCue: 'Decline politely and confirm check-out time.',
        options: [
          {
            text: 'I’m good with my bag, thanks. Just one last thing—what time is check-out?',
            quality: 'optimal',
            feedback: '“I’m good, thanks” is a classic natural way to decline help politely.',
            partnerReply: 'Check-out is at 11:00 AM. Enjoy your stay with us!',
          },
          {
            text: 'No thank you, I can carry it. When do I check out?',
            quality: 'acceptable',
            feedback: 'Polite and clear.',
            partnerReply: 'Check-out is anytime before 11:00 AM. Have a restful night!',
          },
          {
            text: 'No, don’t touch bag. When leave?',
            quality: 'awkward',
            feedback: 'Soften refusals with “No thank you, I can manage” and use “check-out time”.',
            partnerReply: 'Of course. Check-out is at 11:00 AM tomorrow.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-b3',
    title: 'Asking for Directions in the City',
    level: 'beginner',
    cefr: 'A1–A2',
    setting: 'Downtown Street Corner',
    partnerRole: 'Local Resident',
    goal: 'Stop a passerby politely, ask for the nearest subway station, and confirm walking time.',
    keyExpressions: [
      { expression: 'Excuse me, do you happen to know...', meaning: 'Courteous opener when asking a stranger for help.' },
      { expression: 'two blocks down', meaning: 'Walk straight past two city street intersections.' },
      { expression: 'You can’t miss it', meaning: 'Reassurance that a landmark is very easy to see.' },
    ],
    turns: [
      {
        id: 'dlg-b3-t1',
        partnerLine: '(A local resident is walking near the park entrance.)',
        contextCue: 'Get their attention politely and ask for the Central Station subway.',
        options: [
          {
            text: 'Excuse me, could you tell me how to get to Central Station?',
            quality: 'optimal',
            feedback: 'Classic indirect question (“could you tell me how to get to…”). Very polite.',
            partnerReply: 'Sure! It’s not far at all—just head straight down Oak Street for two blocks.',
          },
          {
            text: 'Excuse me, where is Central Station?',
            quality: 'acceptable',
            feedback: 'Polite and completely natural for quick street directions.',
            partnerReply: 'Just go straight down this street for two blocks.',
          },
          {
            text: 'Hey! Central Station where?',
            quality: 'awkward',
            feedback: 'Avoid “Hey!” with strangers; start with “Excuse me” and a complete question.',
            partnerReply: 'Uh, it’s two blocks straight ahead on Oak Street.',
          },
        ],
      },
      {
        id: 'dlg-b3-t2',
        partnerLine: 'Go two blocks straight, then turn left at the big bookstore. The entrance is right across from the bank.',
        contextCue: 'Confirm the directions and ask how long the walk takes.',
        options: [
          {
            text: 'Got it—left at the bookstore. About how long does it take on foot?',
            quality: 'optimal',
            feedback: 'Repeating the key landmark (“left at the bookstore”) plus “on foot” sounds genuinely fluent.',
            partnerReply: 'About five minutes at a normal pace. You really can’t miss the blue subway sign.',
          },
          {
            text: 'Okay, turn left. How many minutes walking?',
            quality: 'acceptable',
            feedback: 'Clear enough; “How long does it take to walk?” is even smoother.',
            partnerReply: 'Roughly five minutes walking.',
          },
          {
            text: 'I go left bank? How much time?',
            quality: 'awkward',
            feedback: 'Use “how long” for duration (“How long does it take?”) rather than “how much time”.',
            partnerReply: 'Left at the bookstore, across from the bank—about five minutes.',
          },
        ],
      },
      {
        id: 'dlg-b3-t3',
        partnerLine: 'Are you trying to catch the Airport Express line, or one of the local trains?',
        contextCue: 'Say you are taking the Airport Express and ask if you can buy a ticket at the station.',
        options: [
          {
            text: 'The Airport Express. Can I buy a ticket from a machine inside the station?',
            quality: 'optimal',
            feedback: 'Concise and precise phrasing.',
            partnerReply: 'Yes, there are ticket machines right by the escalators, or you can tap a credit card at the gate.',
          },
          {
            text: 'Airport Express. Where do I buy tickets?',
            quality: 'acceptable',
            feedback: 'Natural and direct.',
            partnerReply: 'Right inside at the machines, or just tap your card at the turnstile.',
          },
          {
            text: 'Yes Airport. Ticket is selling there?',
            quality: 'awkward',
            feedback: 'Use “Can I buy a ticket there?” or “Are tickets sold there?”.',
            partnerReply: 'Yes, you can buy one at the machines inside the station.',
          },
        ],
      },
      {
        id: 'dlg-b3-t4',
        partnerLine: 'Trains run every ten minutes, so you’ll make it easily!',
        contextCue: 'Thank the resident warmly.',
        options: [
          {
            text: 'That’s a huge help—thanks so much! Have a wonderful afternoon.',
            quality: 'optimal',
            feedback: '“That’s a huge help” sounds remarkably natural and appreciative.',
            partnerReply: 'My pleasure! Safe travels!',
          },
          {
            text: 'Thank you very much for your help.',
            quality: 'acceptable',
            feedback: 'Polite, warm, and universally appropriate.',
            partnerReply: 'You’re very welcome! Have a safe trip.',
          },
          {
            text: 'Okay good, bye.',
            quality: 'awkward',
            feedback: 'Always include a clear “Thank you” when someone stops to give directions.',
            partnerReply: 'No problem, take care.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-b4',
    title: 'Visiting a Clinic for a Cold',
    level: 'beginner',
    cefr: 'A2',
    setting: 'Walk-in Medical Clinic',
    partnerRole: 'Doctor',
    goal: 'Describe basic symptoms, duration, and ask clear questions about dosage.',
    keyExpressions: [
      { expression: 'have a sore throat', meaning: 'Standard collocation for throat pain.' },
      { expression: 'for the past three days', meaning: 'Natural time phrase paired with present perfect.' },
      { expression: 'on an empty stomach', meaning: 'Taking medicine before eating food.' },
    ],
    turns: [
      {
        id: 'dlg-b4-t1',
        partnerLine: 'Hello! What brings you into the clinic today?',
        contextCue: 'Explain that you have had a sore throat and mild fever for three days.',
        options: [
          {
            text: 'Hi Doctor. I’ve had a sore throat and a mild fever for the past three days.',
            quality: 'optimal',
            feedback: 'Perfect use of present perfect (“I’ve had… for”) for a condition that started earlier and continues now.',
            partnerReply: 'I’m sorry to hear that. Have you noticed any cough or trouble swallowing?',
          },
          {
            text: 'My throat hurts and I have a fever since three days ago.',
            quality: 'acceptable',
            feedback: 'Understood, though “for three days” pairs better with durations than “since three days ago”.',
            partnerReply: 'Got it. Do you also have a cough or body aches?',
          },
          {
            text: 'I am sick throat three days.',
            quality: 'awkward',
            feedback: 'Use the fixed collocation “a sore throat” and present perfect “I’ve had… for three days”.',
            partnerReply: 'Okay, let’s check your throat. Are you coughing at all?',
          },
        ],
      },
      {
        id: 'dlg-b4-t2',
        partnerLine: 'Are you currently taking any other medications, or do you have any drug allergies?',
        contextCue: 'Say you have no allergies and only took ibuprofen this morning.',
        options: [
          {
            text: 'No allergies at all. I just took one ibuprofen tablet this morning.',
            quality: 'optimal',
            feedback: 'Clear, concise, and uses the right verb (“took” for medicine).',
            partnerReply: 'Good to know. Your lungs sound clear—it looks like a viral cold rather than a bacterial infection.',
          },
          {
            text: 'I don’t have allergies. I used ibuprofen today morning.',
            quality: 'acceptable',
            feedback: 'Clear meaning; remember we say “take medicine” and “this morning” (not “today morning”).',
            partnerReply: 'Thanks. After checking your throat and chest, this looks like a standard viral cold.',
          },
          {
            text: 'No allergy. I ate pill morning.',
            quality: 'awkward',
            feedback: 'In English we always “take” medicine/pills—never “eat” pills.',
            partnerReply: 'Okay, understood. Good news is it looks like a mild viral cold.',
          },
        ],
      },
      {
        id: 'dlg-b4-t3',
        partnerLine: 'I’m recommending rest, plenty of warm fluids, and these throat lozenges plus a mild pain reliever.',
        contextCue: 'Ask how often to take the pain reliever and whether to take it with food.',
        options: [
          {
            text: 'How often should I take the pain reliever, and should I take it with food?',
            quality: 'optimal',
            feedback: 'Crystal-clear medical question using natural everyday phrasing.',
            partnerReply: 'Take one tablet every six hours as needed, and yes—always with a light snack so it’s gentle on your stomach.',
          },
          {
            text: 'How many times a day do I take it? Before or after eating?',
            quality: 'acceptable',
            feedback: 'Clear and practical.',
            partnerReply: 'Up to every six hours, preferably right after eating.',
          },
          {
            text: 'When medicine? Food yes or no?',
            quality: 'awkward',
            feedback: 'Practice full question frames: “How often should I take it?” and “Should I take it with food?”.',
            partnerReply: 'Every six hours, and please take it with food.',
          },
        ],
      },
      {
        id: 'dlg-b4-t4',
        partnerLine: 'If the fever hasn’t gone down by Friday, please come back so we can re-check.',
        contextCue: 'Confirm you understand and thank the doctor.',
        options: [
          {
            text: 'Will do—I’ll keep an eye on it. Thank you so much for your help.',
            quality: 'optimal',
            feedback: '“Will do” and “keep an eye on it” are effortless native expressions.',
            partnerReply: 'Take good care and get plenty of rest!',
          },
          {
            text: 'Okay, I will come back if it doesn’t get better. Thank you.',
            quality: 'acceptable',
            feedback: 'Accurate first conditional and polite closing.',
            partnerReply: 'Sounds like a plan. Feel better soon!',
          },
          {
            text: 'Yes Friday I come. Bye.',
            quality: 'awkward',
            feedback: 'Make sure the condition (“if it doesn’t improve”) is clear so there’s no confusion.',
            partnerReply: 'Only if the fever is still there! Rest up.',
          },
        ],
      },
    ],
  },

  // ================= INTERMEDIATE (B1–B2) =================
  {
    id: 'dlg-i1',
    title: 'Behavioral Job Interview',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Product Team Video Interview',
    partnerRole: 'Hiring Manager',
    goal: 'Describe a past achievement concisely, discuss a challenge honestly, and ask a sharp closing question.',
    keyExpressions: [
      { expression: 'walk you through', meaning: 'Explain a process or story step by step.' },
      { expression: 'bottleneck', meaning: 'A point of congestion that slows down an entire workflow.' },
      { expression: 'what success looks like', meaning: 'Interview phrase asking about clear expectations in the first months.' },
    ],
    turns: [
      {
        id: 'dlg-i1-t1',
        partnerLine: 'Thanks for joining us today! To kick things off, could you tell me about a recent project you’re proud of?',
        contextCue: 'Summarize a project with concrete impact rather than vague adjectives.',
        options: [
          {
            text: 'Glad to be here! Last quarter I redesigned our onboarding checklist, which cut new-client setup time by 35%.',
            quality: 'optimal',
            feedback: 'Strong interview style: warm opener, active verb (“redesigned”), and a measurable result.',
            partnerReply: 'That’s a meaningful drop. What was the biggest bottleneck you ran into while rolling it out?',
          },
          {
            text: 'Sure, I helped my team make our client onboarding faster last quarter and everyone liked it.',
            quality: 'acceptable',
            feedback: 'Clear and positive; adding a specific role or metric makes it much more persuasive.',
            partnerReply: 'Nice! What part of that project gave you the hardest time?',
          },
          {
            text: 'I did many projects. All of them were very good and successful for my boss.',
            quality: 'awkward',
            feedback: 'Too vague for an English job interview—always anchor your answer in one concrete example.',
            partnerReply: 'Could you pick just one specific project and share a challenge you solved?',
          },
        ],
      },
      {
        id: 'dlg-i1-t2',
        partnerLine: 'How did you handle pushback from teammates who preferred the older workflow?',
        contextCue: 'Show collaborative problem-solving without criticizing colleagues.',
        options: [
          {
            text: 'Rather than forcing the change, I ran a two-week pilot with two volunteers and shared the time savings with the whole group.',
            quality: 'optimal',
            feedback: 'Diplomatic, structured (“Rather than…”), and demonstrates emotional intelligence.',
            partnerReply: 'Running a small pilot first is smart—it lowers the stakes for everyone.',
          },
          {
            text: 'I listened to their concerns and showed them step by step how the new checklist saved time.',
            quality: 'acceptable',
            feedback: 'Solid, professional answer.',
            partnerReply: 'That makes sense. Listening first usually earns buy-in.',
          },
          {
            text: 'They didn’t want to work differently, so I told my manager to make them use it.',
            quality: 'awkward',
            feedback: 'In English interview culture, escalating immediately without listening sounds inflexible.',
            partnerReply: 'I see. We generally prefer building alignment collaboratively across teams.',
          },
        ],
      },
      {
        id: 'dlg-i1-t3',
        partnerLine: 'We work across three time zones here. How do you stay organized when priorities shift mid-week?',
        contextCue: 'Explain a clear prioritization habit calmly.',
        options: [
          {
            text: 'Whenever priorities shift, I confirm which deliverable takes top spot and flag any trade-offs early so nothing slips silently.',
            quality: 'optimal',
            feedback: 'Idiomatic workplace English (“takes top spot”, “flag trade-offs early”, “slips silently”).',
            partnerReply: 'Flagging trade-offs early is huge for remote teams. We really value that.',
          },
          {
            text: 'I write a daily list and send a quick message to my team if a deadline needs to move.',
            quality: 'acceptable',
            feedback: 'Clear and dependable.',
            partnerReply: 'Proactive updates always keep remote work smooth.',
          },
          {
            text: 'I just work longer hours at night until every single thing is finished.',
            quality: 'awkward',
            feedback: 'Working late isn’t a prioritization strategy—employers look for clear communication about scope and trade-offs.',
            partnerReply: 'We definitely want sustainable habits rather than burnout—clear scoping helps a lot.',
          },
        ],
      },
      {
        id: 'dlg-i1-t4',
        partnerLine: 'We have a few minutes left—what questions do you have for me about the role or team?',
        contextCue: 'Ask a thoughtful, forward-looking question about expectations.',
        options: [
          {
            text: 'What would success look like in the first 90 days for the person stepping into this role?',
            quality: 'optimal',
            feedback: 'One of the strongest closing questions in English interviews—strategic and natural.',
            partnerReply: 'Great question! In the first 90 days, we’d love to see you ship one workflow improvement end to end.',
          },
          {
            text: 'How big is the team, and what tools do you use every day?',
            quality: 'acceptable',
            feedback: 'Practical and genuinely engaged.',
            partnerReply: 'We’re a team of eight using Linear, Figma, and Slack.',
          },
          {
            text: 'No questions, everything is fine.',
            quality: 'awkward',
            feedback: 'Having zero questions can signal low curiosity. Keep 1–2 thoughtful questions ready.',
            partnerReply: 'Alright, well feel free to email me if anything comes to mind afterward!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-i2',
    title: 'Negotiating a Realistic Deadline',
    level: 'intermediate',
    cefr: 'B2',
    setting: 'Weekly Project Sync',
    partnerRole: 'Project Lead',
    goal: 'Push back constructively on an unrealistic Friday deadline while offering concrete options.',
    keyExpressions: [
      { expression: 'tight turnaround', meaning: 'A very short amount of time to complete a task.' },
      { expression: 'compromise quality', meaning: 'Lower standards in order to finish faster.' },
      { expression: 'meet halfway', meaning: 'Find a balanced compromise between two positions.' },
    ],
    turns: [
      {
        id: 'dlg-i2-t1',
        partnerLine: 'The client just added three new dashboard charts. Can we still ship the full release by Friday afternoon?',
        contextCue: 'Acknowledge the request and flag the risk calmly without just saying “no”.',
        options: [
          {
            text: 'I want to hit Friday if we can, though adding three charts makes it a really tight turnaround without compromising QA.',
            quality: 'optimal',
            feedback: 'Constructive alignment (“I want to hit…”) followed by a realistic risk assessment.',
            partnerReply: 'Fair point. What would it take to keep the quality high?',
          },
          {
            text: 'Friday will be very difficult because three extra charts need testing too.',
            quality: 'acceptable',
            feedback: 'Honest and clear; proposing a solution right away makes it even stronger.',
            partnerReply: 'Got it—what timeline feels realistic to you?',
          },
          {
            text: 'No, that is impossible. The client always asks too much.',
            quality: 'awkward',
            feedback: 'Complaining about the client sounds defensive. Focus objectively on scope, time, and quality.',
            partnerReply: 'Let’s stay solution-focused—what can we realistically deliver by Friday?',
          },
        ],
      },
      {
        id: 'dlg-i2-t2',
        partnerLine: 'They have a board demo on Monday morning, so they need something visual before the weekend.',
        contextCue: 'Offer a phased compromise: ship core items Friday, remaining charts Tuesday.',
        options: [
          {
            text: 'Here’s a way to meet halfway: we ship the original scope plus their top-priority chart on Friday, and follow up with the other two on Tuesday.',
            quality: 'optimal',
            feedback: 'Executive-grade negotiation: frames a phased delivery as a win-win compromise.',
            partnerReply: 'I really like that split—it gives them the centerpiece for Monday’s demo without rushing.',
          },
          {
            text: 'Maybe we can do one chart by Friday and finish the rest next week.',
            quality: 'acceptable',
            feedback: 'Good idea; replacing tentative “maybe” with a confident proposal (“Here’s an option…”) carries more weight.',
            partnerReply: 'Which chart do you think is fastest and highest value for Friday?',
          },
          {
            text: 'Then they should move their board demo to Wednesday.',
            quality: 'awkward',
            feedback: 'Dictating a client’s board schedule isn’t realistic; offer phased scope instead.',
            partnerReply: 'We can’t move their board meeting, so let’s see what subset we can ship Friday.',
          },
        ],
      },
      {
        id: 'dlg-i2-t3',
        partnerLine: 'Do you need anything from design or backend today so you aren’t blocked?',
        contextCue: 'Request finalized API sample data by 2:00 PM clearly.',
        options: [
          {
            text: 'If backend can share the sample payload by 2:00 PM, I’ll have the chart wired up before tomorrow’s review.',
            quality: 'optimal',
            feedback: 'Clean first conditional linking a specific dependency to a clear delivery milestone.',
            partnerReply: 'I’ll message Sam right after this call so you have it by two.',
          },
          {
            text: 'Yes, I need the backend data today afternoon please.',
            quality: 'acceptable',
            feedback: 'Clear intent; note that English uses “this afternoon” rather than “today afternoon”.',
            partnerReply: 'Sure, I’ll ask backend to send it over this afternoon.',
          },
          {
            text: 'Backend is always late with data so probably I will wait.',
            quality: 'awkward',
            feedback: 'Avoid blaming another team; state the exact deliverable and time you need.',
            partnerReply: 'Let’s give them a concrete 2:00 PM target so we stay on track.',
          },
        ],
      },
      {
        id: 'dlg-i2-t4',
        partnerLine: 'Awesome. I’ll update the client with our phased plan right now.',
        contextCue: 'Confirm next check-in time concisely.',
        options: [
          {
            text: 'Sounds great—I’ll drop a quick progress update in Slack before I log off tomorrow.',
            quality: 'optimal',
            feedback: 'Natural remote-work idiom (“drop an update”, “log off”) that builds trust.',
            partnerReply: 'Perfect, thanks for flagging this early!',
          },
          {
            text: 'Thank you. I will tell you tomorrow how it goes.',
            quality: 'acceptable',
            feedback: 'Polite and clear.',
            partnerReply: 'Sounds good—talk tomorrow!',
          },
          {
            text: 'Okay, do that.',
            quality: 'awkward',
            feedback: '“Do that” sounds curt to a colleague; use “Sounds great, thanks!”.',
            partnerReply: 'Will do. Catch up tomorrow.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-i3',
    title: 'Resolving a Flight Delay at the Gate',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Airport Departure Gate',
    partnerRole: 'Gate Agent',
    goal: 'Handle a tight missed connection calmly, explore rebooking options, and ask about meal vouchers.',
    keyExpressions: [
      { expression: 'tight connection', meaning: 'Very little time between an arriving flight and the next departure.' },
      { expression: 'standby list', meaning: 'Waiting list for seats that open up on an earlier flight.' },
      { expression: 'checked luggage', meaning: 'Bags stored in the airplane cargo hold rather than the cabin.' },
    ],
    turns: [
      {
        id: 'dlg-i3-t1',
        partnerLine: 'Good afternoon. I know the 90-minute delay is frustrating—how can I help you?',
        contextCue: 'Explain politely that this delay will make you miss your connecting flight to Lisbon.',
        options: [
          {
            text: 'Hi, thanks for helping. With this delay, I’m going to miss my connecting flight to Lisbon—could we look at rebooking options?',
            quality: 'optimal',
            feedback: 'Staying polite with gate agents gets faster results; “connecting flight” and “rebooking options” are exact travel English.',
            partnerReply: 'Let me pull up your itinerary right away. Yes, you’d only have 15 minutes in Madrid.',
          },
          {
            text: 'My next flight to Lisbon is soon and I will miss it. What can I do?',
            quality: 'acceptable',
            feedback: 'Clear and calm.',
            partnerReply: 'Let me check your reservation—yes, that connection is too tight now.',
          },
          {
            text: 'This airline is terrible! I miss Lisbon because of you!',
            quality: 'awkward',
            feedback: 'Even when stressed, venting angrily at gate staff rarely helps and misses the future conditional (“I’m going to miss”).',
            partnerReply: 'I understand you’re upset. Let’s look at the next available flights to Lisbon.',
          },
        ],
      },
      {
        id: 'dlg-i3-t2',
        partnerLine: 'There is a confirmed seat on the 8:40 PM flight, or I can put you on standby for the 5:15 PM departure.',
        contextCue: 'Ask if you can keep the 8:40 PM confirmed seat while trying standby for 5:15 PM.',
        options: [
          {
            text: 'Could I hold the confirmed seat on the 8:40 flight while staying on standby for the 5:15?',
            quality: 'optimal',
            feedback: 'Savvy, crystal-clear travel phrasing (“hold the confirmed seat”, “staying on standby”).',
            partnerReply: 'Yes! You’re protected on the 8:40 PM flight automatically if the 5:15 fills up.',
          },
          {
            text: 'Can I take 8:40 for sure and also try 5:15?',
            quality: 'acceptable',
            feedback: 'Natural spoken question that communicates the exact request.',
            partnerReply: 'Absolutely—you’ll keep your confirmed 8:40 seat as a backup.',
          },
          {
            text: 'Give me both flights please.',
            quality: 'awkward',
            feedback: 'Clarify which flight is confirmed and which is standby so the agent knows your intent.',
            partnerReply: 'I’ll confirm you on 8:40 and list you standby for 5:15.',
          },
        ],
      },
      {
        id: 'dlg-i3-t3',
        partnerLine: 'Here’s your updated boarding pass for the evening connection.',
        contextCue: 'Ask whether your checked bag will transfer automatically and if meal vouchers are available.',
        options: [
          {
            text: 'Will my checked luggage transfer automatically to the new flight? Also, since it’s a long delay, are meal vouchers available?',
            quality: 'optimal',
            feedback: 'Polite, composed, and uses exact airline terminology.',
            partnerReply: 'Yes, I’ve retagged your bag in the system—it’ll follow you—and here is a $15 meal voucher.',
          },
          {
            text: 'Does my bag move to the new plane? Do you give food tickets?',
            quality: 'acceptable',
            feedback: 'Understood! Native speakers say “checked luggage/bag” and “meal voucher”.',
            partnerReply: 'Your bag will transfer automatically, and I can issue you a meal voucher right here.',
          },
          {
            text: 'Don’t lose my suitcase. And pay my dinner.',
            quality: 'awkward',
            feedback: 'Avoid accusatory imperatives; frame both as polite inquiries.',
            partnerReply: 'Your bag is linked to your new flight, and here is a meal voucher for the wait.',
          },
        ],
      },
      {
        id: 'dlg-i3-t4',
        partnerLine: 'You’re all set. Listen for your name at Gate B12 around 4:45 if a standby seat opens up.',
        contextCue: 'Thank the agent warmly.',
        options: [
          {
            text: 'I really appreciate you sorting that out so quickly—thanks again!',
            quality: 'optimal',
            feedback: '“Sorting that out” is a classic, warm British & international English phrasal verb.',
            partnerReply: 'Happy to help! Fingers crossed you make the 5:15.',
          },
          {
            text: 'Thank you for your help today.',
            quality: 'acceptable',
            feedback: 'Courteous and clear.',
            partnerReply: 'You’re welcome—safe travels!',
          },
          {
            text: 'Okay, Gate B12.',
            quality: 'awkward',
            feedback: 'A quick “Thanks for your help” leaves a much better impression after complex rebooking.',
            partnerReply: 'Yep, Gate B12. Good luck!',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-i4',
    title: 'Networking at an Industry Conference',
    level: 'intermediate',
    cefr: 'B1–B2',
    setting: 'Conference Coffee Break',
    partnerRole: 'Fellow Attendee',
    goal: 'Start natural small talk, talk about your work concisely, and exchange contact details gracefully.',
    keyExpressions: [
      { expression: 'What brought you to...', meaning: 'Open-ended icebreaker that gets people talking easily.' },
      { expression: 'in a nutshell', meaning: 'Summarizing a complex topic briefly.' },
      { expression: 'stay in touch', meaning: 'Keep communicating after meeting someone.' },
    ],
    turns: [
      {
        id: 'dlg-i4-t1',
        partnerLine: 'That opening keynote on sustainable cities had some fascinating data, didn’t it?',
        contextCue: 'Agree warmly, mention one takeaway, and ask what brought them to the conference.',
        options: [
          {
            text: 'It really did—the transit map comparison stood out to me. I’m Alex, by the way. What brought you to the summit?',
            quality: 'optimal',
            feedback: 'Effortless networking rhythm: echo + specific detail + name + open question.',
            partnerReply: 'Nice to meet you, Alex—I’m Maya. Our studio builds urban data tools, so we come every year.',
          },
          {
            text: 'Yes, it was very interesting! I am Alex. Why are you here?',
            quality: 'acceptable',
            feedback: 'Friendly, though “Why are you here?” can sound a bit blunt—prefer “What brought you to the event?”.',
            partnerReply: 'Hi Alex, I’m Maya. I work with an urban analytics studio.',
          },
          {
            text: 'Yes, good talk.',
            quality: 'awkward',
            feedback: 'A two-word reply ends small talk prematurely. Add a follow-up question to keep the conversation alive.',
            partnerReply: 'Yeah! Are you enjoying the conference so far?',
          },
        ],
      },
      {
        id: 'dlg-i4-t2',
        partnerLine: 'How about you—what kind of work are you focusing on these days?',
        contextCue: 'Give a crisp one-sentence summary of your work without jargon overload.',
        options: [
          {
            text: 'In a nutshell, I help mid-sized teams automate their reporting workflows so they spend less time in spreadsheets.',
            quality: 'optimal',
            feedback: '“In a nutshell” + clear benefit makes your introduction memorable and easy to follow.',
            partnerReply: 'Oh, every operations team needs that! Are you working mostly with European clients or globally?',
          },
          {
            text: 'I am a software engineer working on reporting tools for companies.',
            quality: 'acceptable',
            feedback: 'Clear and professional.',
            partnerReply: 'Very cool—reporting automation is huge right now.',
          },
          {
            text: 'I do computer things with data and meetings all day.',
            quality: 'awkward',
            feedback: 'Even casually, a concrete phrase like “data workflows” or “reporting tools” gives your partner something to build on.',
            partnerReply: 'Haha, sounds familiar! What industry are you in?',
          },
        ],
      },
      {
        id: 'dlg-i4-t3',
        partnerLine: 'We’re actually evaluating new reporting integrations next quarter. I’d love to compare notes sometime.',
        contextCue: 'Respond enthusiastically and suggest connecting on LinkedIn.',
        options: [
          {
            text: 'I’d love that—even just swapping lessons learned would be great. Want to connect on LinkedIn while we’re here?',
            quality: 'optimal',
            feedback: 'Low-pressure, warm, and genuinely collaborative (“swapping lessons learned”).',
            partnerReply: 'Definitely—let me pull up my QR code right now.',
          },
          {
            text: 'Yes, let’s share LinkedIn so we can talk later.',
            quality: 'acceptable',
            feedback: 'Clear and friendly (“connect on LinkedIn” is the idiomatic verb).',
            partnerReply: 'Sounds great, here’s my profile.',
          },
          {
            text: 'Buy our product next quarter, I will email you ten times.',
            quality: 'awkward',
            feedback: 'Hard-selling during casual networking breaks rapport. Focus on mutual curiosity first.',
            partnerReply: 'Haha, let’s start with a quick LinkedIn connection first!',
          },
        ],
      },
      {
        id: 'dlg-i4-t4',
        partnerLine: 'Looks like the next panel is starting in five minutes. It was great chatting with you, Alex!',
        contextCue: 'Wrap up smoothly and leave the door open to reconnect.',
        options: [
          {
            text: 'Great meeting you too, Maya! Enjoy the panel, and let’s definitely stay in touch.',
            quality: 'optimal',
            feedback: 'Polished, natural conference exit.',
            partnerReply: 'You too—see you around the venue!',
          },
          {
            text: 'Nice to meet you. Have a good session!',
            quality: 'acceptable',
            feedback: 'Warm and natural.',
            partnerReply: 'Thanks, you too!',
          },
          {
            text: 'Okay, I go now.',
            quality: 'awkward',
            feedback: 'Close with “Great meeting you” or “Enjoy the rest of the conference”.',
            partnerReply: 'See you around!',
          },
        ],
      },
    ],
  },

  // ================= ADVANCED (C1–C2) =================
  {
    id: 'dlg-a1',
    title: 'Diplomatic Disagreement in Strategy Review',
    level: 'advanced',
    cefr: 'C1',
    setting: 'Executive Strategy Roundtable',
    partnerRole: 'VP of Growth',
    goal: 'Challenge a risky pricing proposal tactfully using hedging language, evidence, and constructive reframing.',
    keyExpressions: [
      { expression: 'I see the upside, though...', meaning: 'Classic C1 diplomatic concession before presenting a counter-argument.' },
      { expression: 'unintended consequence', meaning: 'An unforeseen negative side effect of a policy or decision.' },
      { expression: 'ring-fence the risk', meaning: 'Contain potential downside within a limited test or boundary.' },
    ],
    turns: [
      {
        id: 'dlg-a1-t1',
        partnerLine: 'To accelerate Q3 revenue, I propose cutting our entry-tier price by 40% across all regions next month.',
        contextCue: 'Acknowledge the growth goal, then raise a measured concern about brand positioning and margin erosion.',
        options: [
          {
            text: 'I definitely see the logic in lowering friction for new sign-ups; my hesitation is that a blanket 40% cut could erode margins and signal discounting to enterprise buyers.',
            quality: 'optimal',
            feedback: 'Textbook C1 executive diplomacy: validates intent (“see the logic”), uses hedged framing (“my hesitation is”), and cites concrete strategic risk.',
            partnerReply: 'That’s a fair challenge. Do you think enterprise accounts actually anchor on the entry tier?',
          },
          {
            text: 'I agree we need more sign-ups, but 40% feels too big and might hurt our brand image.',
            quality: 'acceptable',
            feedback: 'Constructive and clear; elevating with terms like “blanket cut” or “margin erosion” sharpens C1 precision.',
            partnerReply: 'Interesting—what makes you think it would affect our larger customers?',
          },
          {
            text: 'That is a terrible strategy. Cutting prices by 40% makes no sense at all.',
            quality: 'awkward',
            feedback: 'Blunt dismissal triggers defensiveness in high-stakes meetings. Always validate the underlying goal before critiquing the mechanism.',
            partnerReply: 'Let’s unpack the assumptions rather than writing it off immediately.',
          },
        ],
      },
      {
        id: 'dlg-a1-t2',
        partnerLine: 'Fair point on margins—though our competitors have been running aggressive introductory promos all spring.',
        contextCue: 'Distinguish between permanent price cuts and time-bound experiments.',
        options: [
          {
            text: 'True, and matching them temporarily is very different from permanently resetting our list price. What if we ring-fence the risk with a regional 60-day trial?',
            quality: 'optimal',
            feedback: 'Nuanced distinction (“resetting list price” vs. “ring-fence the risk”) plus an actionable test.',
            partnerReply: 'A ring-fenced regional pilot actually gives us clean conversion data without locking us in.',
          },
          {
            text: 'We could test a discount in one region for two months instead of changing prices everywhere.',
            quality: 'acceptable',
            feedback: 'Sensible and clear.',
            partnerReply: 'Testing in one market first definitely reduces the downside.',
          },
          {
            text: 'We shouldn’t care what competitors are doing—just ignore them.',
            quality: 'awkward',
            feedback: 'Dismissing competitive pressure sounds unrealistic; reframe toward disciplined experimentation.',
            partnerReply: 'Ignoring market dynamics is risky too, though a bounded pilot could bridge both views.',
          },
        ],
      },
      {
        id: 'dlg-a1-t3',
        partnerLine: 'If we run that pilot, what single metric would convince you to expand it globally?',
        contextCue: 'Define a rigorous threshold combining conversion lift and 90-day retention.',
        options: [
          {
            text: 'I’d want to see at least a 25% lift in paid conversion paired with steady 90-day retention—otherwise we’re simply pulling forward low-intent churn.',
            quality: 'optimal',
            feedback: 'Razor-sharp C1 analytical fluency (“paired with”, “pulling forward low-intent churn”).',
            partnerReply: 'Spot on. Acquiring users who churn in month two would be a hollow victory.',
          },
          {
            text: 'If conversions go up by 25% and customers stay for at least three months, I would support it.',
            quality: 'acceptable',
            feedback: 'Clear, logical conditional criteria.',
            partnerReply: 'That’s a solid bar—conversion plus retention keeps us honest.',
          },
          {
            text: 'Just more users signing up would be fine.',
            quality: 'awkward',
            feedback: 'In an advanced strategy discussion, raw sign-ups ignore retention and unit economics.',
            partnerReply: 'Sign-ups alone can mask churn, so let’s track 90-day retention alongside it.',
          },
        ],
      },
      {
        id: 'dlg-a1-t4',
        partnerLine: 'Let’s co-author a one-page pilot brief before Thursday’s leadership sync.',
        contextCue: 'Accept collegially and clarify ownership.',
        options: [
          {
            text: 'Count me in. I’ll draft the retention guardrails and margin model by Wednesday noon so you have time to fold in the acquisition targets.',
            quality: 'optimal',
            feedback: 'Proactive, idiomatic (“Count me in”, “fold in”), and crystal-clear on division of labor.',
            partnerReply: 'Brilliant—appreciate you pushing our thinking on this.',
          },
          {
            text: 'Sure, I can help write the margin section before Thursday.',
            quality: 'acceptable',
            feedback: 'Cooperative and clear.',
            partnerReply: 'Great, I’ll share a doc later today.',
          },
          {
            text: 'Okay, send me the document when you finish it.',
            quality: 'awkward',
            feedback: 'When asked to “co-author”, putting the entire draft on your colleague breaks collegiality.',
            partnerReply: 'Let’s split the sections so we can turn it around by Wednesday.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-a2',
    title: 'Salary & Promotion Calibration',
    level: 'advanced',
    cefr: 'C1',
    setting: 'Annual Performance Review',
    partnerRole: 'Director of Engineering',
    goal: 'Present evidence of expanded scope, anchor a compensation request professionally, and align on next steps.',
    keyExpressions: [
      { expression: 'operating at the next level', meaning: 'Already performing the responsibilities of a higher title.' },
      { expression: 'market benchmark', meaning: 'Standard compensation range for a role across the industry.' },
      { expression: 'concrete milestones', meaning: 'Specific, observable achievements required for a decision.' },
    ],
    turns: [
      {
        id: 'dlg-a2-t1',
        partnerLine: 'Your review this year is very strong—especially your leadership on the reliability migration. How are you feeling about your growth here?',
        contextCue: 'Express appreciation and smoothly transition to discussing promotion and compensation.',
        options: [
          {
            text: 'Thank you—I’ve really enjoyed taking ownership of the migration. Given how my scope has expanded over the past year, I’d like to discuss aligning my title and compensation with a Senior role.',
            quality: 'optimal',
            feedback: 'Composed, confident, and evidence-anchored (“Given how my scope has expanded…”).',
            partnerReply: 'I’m glad you brought it up directly. Tell me how you see your scope matching the Senior rubric.',
          },
          {
            text: 'I’m happy with my work, and I was hoping we could talk about a raise and promotion today.',
            quality: 'acceptable',
            feedback: 'Polite and honest; linking the request directly to expanded scope strengthens your case.',
            partnerReply: 'Of course—let’s walk through where you feel you’ve stepped up.',
          },
          {
            text: 'I worked really hard this year so I deserve more money right now.',
            quality: 'awkward',
            feedback: 'Framing around “deserving” rather than business impact and role scope sounds confrontational.',
            partnerReply: 'Effort definitely matters, though promotions are tied to sustained scope and impact.',
          },
        ],
      },
      {
        id: 'dlg-a2-t2',
        partnerLine: 'Budget cycles are tight this half, so I may not be able to adjust base pay until Q4.',
        contextCue: 'Acknowledge budget reality while asking for a written timeline and clear milestones.',
        options: [
          {
            text: 'I appreciate your transparency on budget timing. If Q4 is the realistic window, could we document the exact milestones today so there are no surprises when calibration opens?',
            quality: 'optimal',
            feedback: 'Masterful C1 career advocacy: stays collaborative while turning a vague delay into an accountable agreement.',
            partnerReply: 'Absolutely—putting the milestones in writing now protects both of us.',
          },
          {
            text: 'Okay, if Q4 is when budgets open, what do I need to achieve between now and then?',
            quality: 'acceptable',
            feedback: 'Smart and pragmatic follow-up.',
            partnerReply: 'Let’s outline two concrete cross-team deliverables for Q3.',
          },
          {
            text: 'Wait until Q4? Then maybe I will start looking for another job.',
            quality: 'awkward',
            feedback: 'Issuing an ultimatum mid-review damages trust unless you genuinely hold another offer.',
            partnerReply: 'I certainly hope you stay—let’s make sure we map out a clear path forward.',
          },
        ],
      },
      {
        id: 'dlg-a2-t3',
        partnerLine: 'To make the case airtight for the compensation committee, what range did you have in mind based on market benchmarks?',
        contextCue: 'State a researched range calmly without apologizing.',
        options: [
          {
            text: 'Based on current market benchmarks for Senior engineers in this region, I’m targeting the $145K–$155K band, recognizing it reflects both technical ownership and mentoring.',
            quality: 'optimal',
            feedback: 'Grounded, specific, and frames pay around value delivered (“reflects both…”) rather than personal need.',
            partnerReply: 'That band is right in line with our Senior midpoint—very reasonable.',
          },
          {
            text: 'I looked online and saw around $150,000 for this role, so something near that.',
            quality: 'acceptable',
            feedback: 'Direct and helpful; citing a deliberate band (“$145K–$155K”) gives flexible room to negotiate.',
            partnerReply: 'That’s broadly consistent with our internal bands.',
          },
          {
            text: 'Whatever you think is fair, I don’t really know numbers.',
            quality: 'awkward',
            feedback: 'Deflecting completely leaves compensation decisions entirely to chance—always bring researched ranges.',
            partnerReply: 'I’ll share our published Senior band so we’re looking at the same benchmarks.',
          },
        ],
      },
      {
        id: 'dlg-a2-t4',
        partnerLine: 'I’ll draft our Q3 promotion rubric and send a calendar invite for a midpoint check-in in six weeks.',
        contextCue: 'Close on an energized, appreciative note.',
        options: [
          {
            text: 'That sounds like a solid roadmap—thanks for advocating for my growth. I’ll keep a running log of impact ahead of our six-week check-in.',
            quality: 'optimal',
            feedback: 'Polished, accountable, and uses natural leadership phrasing (“running log of impact”).',
            partnerReply: 'Love that initiative. Let’s make Q3 a standout quarter!',
          },
          {
            text: 'Great, thank you for making a clear plan with me.',
            quality: 'acceptable',
            feedback: 'Warm and professional.',
            partnerReply: 'My pleasure—talk soon!',
          },
          {
            text: 'Okay, I hope it actually happens in Q4.',
            quality: 'awkward',
            feedback: 'Ending on skepticism undermines the collaborative alignment you just built.',
            partnerReply: 'With written milestones and a six-week check-in, we’ll stay closely aligned.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-a3',
    title: 'Academic Seminar Debate',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Graduate Research Colloquium',
    partnerRole: 'Visiting Professor',
    goal: 'Synthesize a nuanced argument, defend methodology under scrutiny, and concede limitations gracefully.',
    keyExpressions: [
      { expression: 'correlation versus causation', meaning: 'Distinguishing two linked trends from direct cause-and-effect.' },
      { expression: 'confounding variable', meaning: 'An unmeasured factor that influences both cause and outcome.' },
      { expression: 'merits further longitudinal study', meaning: 'Formal academic phrasing noting that long-term follow-up research is needed.' },
    ],
    turns: [
      {
        id: 'dlg-a3-t1',
        partnerLine: 'Your paper argues that four-day workweeks sustain output. Couldn’t the productivity bump simply reflect novelty bias?',
        contextCue: 'Concede the validity of the question, then cite multi-quarter evidence.',
        options: [
          {
            text: 'That’s a crucial caveat—novelty effects often fade after month two. What’s compelling in our dataset is that output remained elevated at the 12-month follow-up.',
            quality: 'optimal',
            feedback: 'C2 academic poise: validates the critique (“crucial caveat”) and counters cleanly with longitudinal data.',
            partnerReply: 'Holding gains past twelve months does weaken the pure novelty explanation.',
          },
          {
            text: 'Yes, novelty bias is possible, but our study lasted a full year and productivity stayed high.',
            quality: 'acceptable',
            feedback: 'Clear and logical defense.',
            partnerReply: 'A twelve-month window certainly makes the finding more durable.',
          },
          {
            text: 'No, there was no bias at all because the workers told us they liked it.',
            quality: 'awkward',
            feedback: 'Self-reported satisfaction does not rule out bias; academic discourse requires measured qualification.',
            partnerReply: 'Self-reports alone rarely rule out Hawthorne or novelty effects—let’s look at objective output.',
          },
        ],
      },
      {
        id: 'dlg-a3-t2',
        partnerLine: 'Still, most participating firms were knowledge-sector startups. How far can we generalize these findings?',
        contextCue: 'Acknowledge sample limitations honestly without undermining the study’s value.',
        options: [
          {
            text: 'We should be cautious about over-generalizing. While knowledge teams can trim redundant meetings, shift-based sectors like healthcare face structural staffing constraints that merit separate study.',
            quality: 'optimal',
            feedback: 'Impeccable academic hedging (“cautious about over-generalizing”, “structural staffing constraints”).',
            partnerReply: 'I appreciate that precision—explicitly scoping external validity strengthens the manuscript.',
          },
          {
            text: 'You’re right, it mostly applies to office jobs and probably wouldn’t work the same way in hospitals.',
            quality: 'acceptable',
            feedback: 'Honest and accurate; slightly conversational for a graduate seminar.',
            partnerReply: 'Indeed—making that boundary explicit in your discussion section will help reviewers.',
          },
          {
            text: 'Every company in the world should copy this model immediately.',
            quality: 'awkward',
            feedback: 'Sweeping, unqualified claims violate academic register.',
            partnerReply: 'Reviewers will push back heavily on universal claims without cross-sector data.',
          },
        ],
      },
      {
        id: 'dlg-a3-t3',
        partnerLine: 'Did you control for managerial restructuring—since several firms also cut meeting volume right before the trial?',
        contextCue: 'Address the confounding variable directly and explain how future work can isolate it.',
        options: [
          {
            text: 'We flagged meeting-trimming as a confounding variable in Section 4. Isolating calendar reform from shorter hours via a randomized control group would be the logical next step.',
            quality: 'optimal',
            feedback: 'Sophisticated methodological fluency (“confounding variable”, “isolating… via a randomized control group”).',
            partnerReply: 'A two-arm randomized trial comparing meeting cuts alone versus a four-day week would be publishable anywhere.',
          },
          {
            text: 'We noticed that too, so a future study should test fewer meetings separately from fewer days.',
            quality: 'acceptable',
            feedback: 'Clear grasp of research design.',
            partnerReply: 'Yes—separating those two interventions will sharpen the causal claim.',
          },
          {
            text: 'I don’t think meetings matter for the statistics.',
            quality: 'awkward',
            feedback: 'Dismissing a clear confounding variable weakens scholarly credibility.',
            partnerReply: 'If meeting reduction drove half the productivity lift, it directly affects your causal estimate.',
          },
        ],
      },
      {
        id: 'dlg-a3-t4',
        partnerLine: 'Thank you—it’s a timely paper, and I’d be happy to share two references on labor elasticity afterward.',
        contextCue: 'Respond graciously and signal intellectual curiosity.',
        options: [
          {
            text: 'I’d be grateful for those citations—they’ll help tighten the literature review before submission. Thank you for the incisive feedback.',
            quality: 'optimal',
            feedback: 'C2 scholarly polish (“incisive feedback”, “tighten the literature review”).',
            partnerReply: 'My pleasure—I’ll drop you an email with the PDFs this evening.',
          },
          {
            text: 'Thank you very much! Please send those papers—they sound really useful.',
            quality: 'acceptable',
            feedback: 'Warm and appreciative.',
            partnerReply: 'Gladly! Best of luck with the revision.',
          },
          {
            text: 'Okay, thanks.',
            quality: 'awkward',
            feedback: 'A richer closing builds lasting mentorship in academic settings.',
            partnerReply: 'I’ll email them over later today.',
          },
        ],
      },
    ],
  },
  {
    id: 'dlg-a4',
    title: 'Handling a Sensitive Client Escalation',
    level: 'advanced',
    cefr: 'C1–C2',
    setting: 'Emergency Client Call',
    partnerRole: 'Enterprise Client VP',
    goal: 'De-escalate frustration after a service outage, own accountability without excuses, and restore trust.',
    keyExpressions: [
      { expression: 'take full ownership', meaning: 'Accept clear responsibility without shifting blame.' },
      { expression: 'root-cause analysis', meaning: 'Detailed technical investigation explaining why a failure occurred.' },
      { expression: 'prevent a recurrence', meaning: 'Implement safeguards so the same error cannot happen again.' },
    ],
    turns: [
      {
        id: 'dlg-a4-t1',
        partnerLine: 'Our checkout API was down for 45 minutes during our biggest flash sale of the year. What exactly happened?',
        contextCue: 'Own the impact immediately without defensive excuses, and state current status clearly.',
        options: [
          {
            text: 'First, I want to apologize unreservedly for the disruption during your flash sale—we take full ownership. Service is fully restored now, and I want to walk you through what triggered it.',
            quality: 'optimal',
            feedback: 'Gold-standard crisis communication: immediate accountability (“apologize unreservedly”, “take full ownership”) + status + transparency.',
            partnerReply: 'I appreciate you not sugarcoating it. Walk me through the trigger.',
          },
          {
            text: 'I’m very sorry about the outage during your sale. Everything is working again now, and I can explain what happened.',
            quality: 'acceptable',
            feedback: 'Calm and professional; emphasizing full ownership builds even faster trust.',
            partnerReply: 'Alright, tell me what went wrong.',
          },
          {
            text: 'Actually, your traffic spike was way higher than normal, so our servers got overloaded.',
            quality: 'awkward',
            feedback: 'Blaming the client’s success during an escalation destroys trust immediately.',
            partnerReply: 'Handling flash-sale traffic is literally why we pay for your enterprise tier.',
          },
        ],
      },
      {
        id: 'dlg-a4-t2',
        partnerLine: 'Our executive team needs to know why our auto-scaling didn’t catch this before customers saw errors.',
        contextCue: 'Explain cleanly in plain business language and outline the permanent safeguard.',
        options: [
          {
            text: 'A misconfigured rate-limit rule throttled traffic before auto-scaling could kick in. We’ve already patched the rule and added automated pre-sale load checks to prevent a recurrence.',
            quality: 'optimal',
            feedback: 'Lucid technical translation plus concrete preventive action (“kick in”, “prevent a recurrence”).',
            partnerReply: 'Clear and direct. Will we get a formal post-mortem we can share with our board?',
          },
          {
            text: 'There was a rate-limit bug that stopped scaling. We fixed it and will test better before your next sale.',
            quality: 'acceptable',
            feedback: 'Clear and honest; specifying “automated load checks” sounds more reassuring than “test better”.',
            partnerReply: 'Okay—can you send a written report for our leadership team?',
          },
          {
            text: 'It’s a very complicated cloud networking bug that is hard to explain simply.',
            quality: 'awkward',
            feedback: 'Never condescend to an executive client—distill technical root causes into crisp plain English.',
            partnerReply: 'Give me the high-level summary and put the technical details in writing.',
          },
        ],
      },
      {
        id: 'dlg-a4-t3',
        partnerLine: 'We also need to talk about our SLA credit—this cost us real revenue.',
        contextCue: 'Proactively confirm SLA credits without friction and specify the exact delivery date.',
        options: [
          {
            text: 'Agreed—you shouldn’t have to chase us for that. We’re applying the full SLA credit to next month’s invoice automatically and delivering the signed root-cause analysis by 5:00 PM tomorrow.',
            quality: 'optimal',
            feedback: 'Proactive trust rebuilding (“you shouldn’t have to chase us”, “delivering… by 5:00 PM tomorrow”).',
            partnerReply: 'That’s the level of responsiveness I expected from your team. Thank you.',
          },
          {
            text: 'Yes, we will apply your SLA credit and send the report tomorrow.',
            quality: 'acceptable',
            feedback: 'Accurate and cooperative.',
            partnerReply: 'Good—please send it before end of day tomorrow.',
          },
          {
            text: 'You’ll need to submit a formal support ticket to our billing department first.',
            quality: 'awkward',
            feedback: 'Creating bureaucracy after an outage compounds client frustration—own the follow-through internally.',
            partnerReply: 'I’d rather not jump through hoops after a 45-minute outage on our biggest day.',
          },
        ],
      },
      {
        id: 'dlg-a4-t4',
        partnerLine: 'Send that post-mortem to me and our CTO, and let’s regroup Friday to review the pre-sale load plan.',
        contextCue: 'Confirm every detail concisely and reinforce commitment.',
        options: [
          {
            text: 'Will do—both of you will have the post-mortem by 5:00 PM tomorrow, and I’ll send a Friday invite right after we hang up. Thank you for giving us the chance to make this right.',
            quality: 'optimal',
            feedback: 'Exemplary C2 client-relations close (“make this right”, explicit recap of commitments).',
            partnerReply: 'Sounds good. Appreciate your candor today—talk Friday.',
          },
          {
            text: 'Got it, I’ll email both of you tomorrow and book Friday’s meeting.',
            quality: 'acceptable',
            feedback: 'Crisp and reliable.',
            partnerReply: 'Thanks—see you Friday.',
          },
          {
            text: 'Sure, bye.',
            quality: 'awkward',
            feedback: 'Always recap exact deliverables and deadlines at the close of an executive escalation.',
            partnerReply: 'Make sure the CTO is copied—talk Friday.',
          },
        ],
      },
    ],
  },
  ...EXTRA_DIALOGUE_SCENARIOS,
  ...MASTER_DIALOGUE_SCENARIOS,
  ...SUPREME_DIALOGUE_SCENARIOS,
  ...PLUS_DIALOGUE_SCENARIOS,
  ...ULTRA_DIALOGUE_SCENARIOS,
  ...APEX_DIALOGUE_SCENARIOS,
  ...HORIZON_DIALOGUE_SCENARIOS,
  ...ATLAS_BEGINNER_DIALOGUES,
  ...ATLAS_INTERMEDIATE_DIALOGUES,
  ...ATLAS_ADVANCED_DIALOGUES,
  ...MERIDIAN_BEGINNER_DIALOGUES_A,
  ...MERIDIAN_BEGINNER_DIALOGUES_B,
  ...MERIDIAN_INTERMEDIATE_DIALOGUES_A,
  ...MERIDIAN_INTERMEDIATE_DIALOGUES_B,
  ...MERIDIAN_ADVANCED_DIALOGUES_A,
  ...MERIDIAN_ADVANCED_DIALOGUES_B,
  ...SOLSTICE_BEGINNER_DIALOGUES_A,
  ...SOLSTICE_BEGINNER_DIALOGUES_B,
  ...SOLSTICE_BEGINNER_DIALOGUES_C,
  ...SOLSTICE_BEGINNER_DIALOGUES_D,
  ...SOLSTICE_INTERMEDIATE_DIALOGUES_A,
  ...SOLSTICE_INTERMEDIATE_DIALOGUES_B,
  ...SOLSTICE_INTERMEDIATE_DIALOGUES_C,
  ...SOLSTICE_INTERMEDIATE_DIALOGUES_D,
  ...SOLSTICE_ADVANCED_DIALOGUES_A,
  ...SOLSTICE_ADVANCED_DIALOGUES_B,
  ...SOLSTICE_ADVANCED_DIALOGUES_C,
  ...SOLSTICE_ADVANCED_DIALOGUES_D,
];
