import type { ReadingGlossaryTerm, ReadingPassage } from '../types';

type GlossTuple = [term: string, ipa: string, pos: ReadingGlossaryTerm['pos'], definition: string, example: string];
type QTuple = [prompt: string, options: [string, string, string, string], answerIndex: number, explanation: string];
type ReadTuple = [
  id: string,
  title: string,
  cefr: string,
  topic: string,
  readTimeMin: number,
  paragraphs: [string, string, string],
  glossary: [GlossTuple, GlossTuple, GlossTuple, GlossTuple],
  questions: [QTuple, QTuple, QTuple, QTuple],
];

const ROWS: ReadTuple[] = [
  [
    'read-mr-i25', 'How Phased Delivery Resolves Impossible Deadline Requests', 'B2', 'Project Management', 3,
    [
      'When an executive asks for a full interactive dashboard in four days instead of two weeks, teams often swing between two bad instincts: bluntly saying "impossible" or quietly skipping quality checks to hit Friday.',
      'Seasoned leads offer a calmer third path called phased delivery. They ask which five headline metrics truly matter for Friday’s board slide, deliver those verified numbers Thursday afternoon, and ship the full self-serve tool on the original date.',
      'Reframing a rigid "no" into a clear trade-off protects data integrity, shows commercial urgency, and earns immediate executive trust.',
    ],
    [
      ['phased', '/feɪzd/', 'adj', 'Delivered carefully in planned stages rather than all at once.', 'Phased rollouts reduce risk while showing early value.'],
      ['headline metric', '/ˈhed.laɪn ˈmet.rɪk/', 'phrase', 'A top-level core number summarizing performance.', 'Board reviews focus on five verified headline metrics.'],
      ['integrity', '/ɪnˈteɡ.rə.ti/', 'noun', 'Complete accuracy, honesty, and trustworthiness of data or craft.', 'Never sacrifice data integrity for cosmetic speed.'],
      ['reframe', '/ˌriːˈfreɪm/', 'verb', 'To present a constraint from a more constructive angle.', 'Reframing pushback around options keeps talks collaborative.'],
    ],
    [
      ['What two poor instincts do teams often fall into under tight deadlines?', ['Bluntly refusing or silently skipping quality checks', 'Asking clear questions', 'Planning early', 'Testing backups'], 0, 'Paragraph 1 names blunt refusal and skipping quality checks.'],
      ['How does phased delivery satisfy Friday’s executive briefing?', ['Delivers five verified headline KPIs Thursday and full tool later', 'Ships broken charts Friday', 'Cancels the board meeting', 'Works only weekends'], 0, 'Paragraph 2 outlines shipping verified headline metrics first.'],
      ['What crucial asset does phased delivery protect?', ['Data integrity and executive trust', 'Unverified guesses', 'Longer meetings', 'Higher costs'], 0, 'Paragraph 3 highlights data integrity and trust.'],
      ['Why do leaders respond well to clear trade-off options?', ['They show both commercial urgency and sound judgment', 'They hide real delays', 'They avoid numbers', 'They end all dashboards'], 0, 'Paragraph 3 notes showing commercial urgency while protecting rigor.'],
    ],
  ],
  [
    'read-mr-i26', 'Why Smart Homes Need Local Control Instead of Mandatory Clouds', 'B2', 'Tech & Privacy', 3,
    [
      'Water-leak detectors, programmable thermostats, and timed porch lights genuinely simplify everyday life. Yet too many modern appliances stop functioning the moment a manufacturer’s distant cloud server goes offline—or shuts down permanently.',
      'Even more concerning, always-listening microphones and indoor security cameras upload intimate household routines onto third-party servers governed by fifty-page policies few consumers ever read.',
      'Privacy-minded homeowners increasingly favor devices supporting open local protocols: sensors that keep heating and lighting running seamlessly inside your home network without subscriptions or surveillance.',
    ],
    [
      ['protocol', '/ˈproʊ.tə.kɒl/', 'noun', 'A shared technical standard allowing devices to communicate reliably.', 'Open local smart-home protocols work even if internet drops.'],
      ['intimate', '/ˈɪn.tɪ.mət/', 'adj', 'Deeply private and personal.', 'Indoor cameras capture intimate family moments daily.'],
      ['surveillance', '/sərˈveɪ.ləns/', 'noun', 'Continuous close watching or data tracking.', 'Home automation should bring comfort, never constant surveillance.'],
      ['seamlessly', '/ˈsiːm.ləs.li/', 'adv', 'Smoothly without glitches or interruption.', 'Local switches respond seamlessly in milliseconds.'],
    ],
    [
      ['What practical failure occurs with cloud-dependent appliances?', ['They stop working if vendor servers go offline or shut down', 'They use zero electricity', 'They cool too fast', 'They become free'], 0, 'Paragraph 1 explains remote outages or shutdowns break devices.'],
      ['What privacy worry surrounds cloud microphones and indoor cameras?', ['Uploading intimate routines under unread fifty-page policies', 'Battery charging times', 'Wall paint colors', 'Bright LED lights'], 0, 'Paragraph 2 highlights intimate data under opaque policies.'],
      ['What technical alternative do privacy-minded buyers prefer?', ['Devices running on open local home-network protocols', 'Larger cloud plans', 'More indoor cameras', 'Mandatory subscriptions'], 0, 'Paragraph 3 recommends open local protocols.'],
      ['Which smart devices does paragraph 1 praise as genuinely helpful?', ['Leak detectors, smart thermostats, and timed porch lights', 'Bedroom microphones', 'Hallway billboards', 'Loud sirens'], 0, 'Paragraph 1 names leak sensors, thermostats, and porch lights.'],
    ],
  ],
  [
    'read-mr-i27', 'How Offline App Caching Transforms Commuter Learning Habits', 'B1', 'Mobile Product', 3,
    [
      'Product teams studying mobile learning apps often notice an abrupt drop in completed lessons between seven-thirty and nine o’clock each weekday morning—precisely when adult learners ride subways and regional tunnels.',
      'Even a two-second underground signal blink stalls audio streams, breaks focus, and prompts riders to pocket their phones until tomorrow. Over a month, tiny network hiccups quietly kill daily streaks.',
      'Automatically pre-caching the next three lessons and flashcards over home Wi-Fi removes every ounce of friction, letting commuters practice smoothly offline and sync scores the instant reception returns.',
    ],
    [
      ['abrupt', '/əˈbrʌpt/', 'adj', 'Sudden and sharp without gradual warning.', 'Tunnel dead zones cause abrupt drops in morning sessions.'],
      ['hiccup', '/ˈhɪk.ʌp/', 'noun', 'A minor annoying glitch or interruption.', 'Brief network hiccups ruin momentum on subway rides.'],
      ['pre-cache', '/ˌpriːˈkæʃ/', 'verb', 'To automatically save upcoming files locally on a device ahead of time.', 'Pre-caching lessons over Wi-Fi keeps audio crisp underground.'],
      ['sync', '/sɪŋk/', 'verb', 'To update saved progress seamlessly across servers once online.', 'Scores sync quietly the moment your train leaves the tunnel.'],
    ],
    [
      ['When do mobile learning apps often see a sharp session drop-off?', ['Between 7:30 and 9:00 AM on weekday commutes', 'Sunday midnight', 'During holidays only', 'At noon'], 0, 'Paragraph 1 cites 7:30–9:00 AM weekday transit.'],
      ['What causes riders to close the app mid-lesson?', ['Brief underground signal drops stalling audio playback', 'Lessons being too short', 'Free Wi-Fi everywhere', 'Bright subway lamps'], 0, 'Paragraph 2 explains two-second tunnel disconnects stall audio.'],
      ['How does automatic pre-caching solve the problem?', ['Stores upcoming lessons locally over home Wi-Fi beforehand', 'Blocks audio lessons', 'Requires satellite dishes', 'Turns off scores'], 0, 'Paragraph 3 details pre-caching three lessons over Wi-Fi.'],
      ['When does progress update back to the cloud?', ['The instant reception returns', 'Only once a year', 'Never', 'By paper mail'], 0, 'Paragraph 3 notes syncing once reception returns.'],
    ],
  ],
  [
    'read-mr-i28', 'Why Peer Lunch-and-Learns Outperform Expensive Offsite Seminars', 'B1', 'Workplace Learning', 3,
    [
      'Organizations routinely spend thousands flying in outside speakers for polished motivational keynotes that teams applaud warmly on Friday and forget completely by Wednesday.',
      'An understated internal alternative—a voluntary forty-minute monthly lunch-and-learn—often sparks far deeper skill transfer. An analyst teaches crisp spreadsheet hygiene; a designer walks through clean slide hierarchy; an engineer explains how APIs talk to databases.',
      'Because sessions feature real company examples and stay recorded for distant time zones, peer workshops cost nearly nothing while building lasting cross-team respect.',
    ],
    [
      ['understated', '/ˌʌn.dərˈsteɪ.tɪd/', 'adj', 'Modest, practical, and free of flashy hype.', 'Understated peer workshops often outlast costly keynotes.'],
      ['voluntary', '/ˈvɒl.ən.tər.i/', 'adj', 'Optional so people attend out of genuine curiosity.', 'Keeping lunch workshops voluntary keeps energy lively.'],
      ['hierarchy', '/ˈhaɪə.rɑːr.ki/', 'noun', 'Clear visual ranking of most important to supporting elements.', 'Clean visual hierarchy makes slides readable in three seconds.'],
      ['skill transfer', '/skɪl ˈtræns.fɜːr/', 'phrase', 'Applying newly taught know-how directly into real work.', 'Company-specific demos dramatically lift real skill transfer.'],
    ],
    [
      ['Why do expensive external motivational keynotes often disappoint?', ['Teams forget them by Wednesday without practical carryover', 'Speakers refuse mics', 'Food runs out', 'Slides are blank'], 0, 'Paragraph 1 notes applause Friday followed by forgetting Wednesday.'],
      ['How long is the suggested internal workshop format?', ['Forty minutes once a month', 'Three full days weekly', 'Five hours nightly', 'Two minutes'], 0, 'Paragraph 2 specifies forty-minute monthly sessions.'],
      ['Why do peer examples teach better than generic external talks?', ['They use real company workflows teammates actually recognize', 'They ban questions', 'They cost ten times more', 'They skip recording'], 0, 'Paragraph 3 highlights real company examples.'],
      ['How are colleagues in distant time zones included?', ['By recording every session cleanly', 'By waking them at 3 AM', 'By excluding them', 'By printing posters'], 0, 'Paragraph 3 notes recordings for distant time zones.'],
    ],
  ],
  [
    'read-mr-i29', 'How Explaining a Career Pivot Through Shared Problems Wins Interviews', 'B2', 'Career Transitions', 3,
    [
      'Professionals switching industries—say from hotel management into software customer success, or from teaching into UX research—often undersell themselves by apologizing for lacking an exact prior job title.',
      'Smart hiring managers care far more about transferable judgment than identical resumes. Someone who calmed stressed hotel guests during peak holiday rushes already excels at diagnosing workflow bottlenecks and training seasonal staff under pressure.',
      'Framing your pivot around the exact customer problems you have already lived firsthand turns an unconventional background into an unforgettable competitive edge.',
    ],
    [
      ['undersell', '/ˌʌn.dərˈsel/', 'verb', 'To present your own skills too modestly or timidly.', 'Career switchers often undersell valuable frontline judgment.'],
      ['transferable', '/trænsˈfɜːr.ə.bəl/', 'adj', 'Useful across different industries and job roles.', 'Calm crisis triage is a highly transferable skill.'],
      ['unconventional', '/ˌʌn.kənˈven.ʃən.əl/', 'adj', 'Outside the standard predictable career path.', 'Unconventional backgrounds bring fresh empathy to product teams.'],
      ['edge', '/edʒ/', 'noun', 'A distinct advantage over typical candidates.', 'Lived customer fluency gives career switchers a rare edge.'],
    ],
    [
      ['What common mistake do career switchers make in cover letters?', ['Apologizing for lacking an identical prior job title', 'Highlighting customer empathy', 'Researching the firm', 'Preparing clear stories'], 0, 'Paragraph 1 notes underselling by apologizing for missing titles.'],
      ['What do smart hiring managers value above identical resumes?', ['Transferable judgment and lived problem fluency', 'Ten-page font lists', 'Memorized jargon', 'Matching hometowns'], 0, 'Paragraph 2 highlights transferable judgment.'],
      ['How does hotel front-desk experience help in hospitality software?', ['Deep firsthand knowledge of peak check-in workflows and staff training', 'Writing assembly code', 'Designing logos', 'Driving buses'], 0, 'Paragraph 2 links peak rushes to workflow bottlenecks and staff training.'],
      ['How should switchers frame their background?', ['Around shared customer problems they have lived firsthand', 'As a random accident', 'By hiding past jobs', 'By copying generic templates'], 0, 'Paragraph 3 advises framing around lived customer problems.'],
    ],
  ],
  [
    'read-mr-i30', 'Why Transparent Apology Emails Restore More Trust Than Quiet Edits', 'B2', 'Client Relations', 3,
    [
      'When an analyst notices an outdated regional chart inside a quarterly client PDF sent twenty minutes earlier, embarrassment whispers: "Maybe nobody will open page three—just fix it silently next month."',
      'In reality, clients almost always notice discrepancies right before presenting numbers to their own leadership. Sending a prompt, composed correction email flips the script completely: flag the exact page, attach the verified PDF, and name the checklist safeguard added to stop repeats.',
      'Clients do not expect robotic infallibility from human partners; they judge partners by candor, speed, and ownership whenever a slip occurs.',
    ],
    [
      ['discrepancy', '/dɪˈskrep.ən.si/', 'noun', 'An unexpected mismatch between two sets of numbers or facts.', 'Executives spot chart discrepancies immediately in board meetings.'],
      ['composed', '/kəmˈpoʊzd/', 'adj', 'Calm, steady, and professional under pressure.', 'A composed correction email reassures anxious stakeholders.'],
      ['infallibility', '/ɪnˌfæl.əˈbɪl.ə.ti/', 'noun', 'Never making a single mistake.', 'Mature clients value prompt ownership over mythical infallibility.'],
      ['ownership', '/ˈoʊ.nər.ʃɪp/', 'noun', 'Taking clear personal accountability without making excuses.', 'Immediate ownership turns a minor slip into deeper trust.'],
    ],
    [
      ['What tempting mistake does embarrassment whisper after sending an error?', ['Hoping nobody notices and hiding it until next month', 'Calling the client right away', 'Adding automated checks', 'Attaching clean data'], 0, 'Paragraph 1 warns against silent hoping.'],
      ['What three elements belong in a composed correction email?', ['Exact page flagged, corrected PDF attached, and preventive safeguard named', 'Long personal excuses', 'Blaming interns', 'Deleting past threads'], 0, 'Paragraph 2 gives that exact three-part formula.'],
      ['When do clients most painfully discover hidden chart errors?', ['Right before presenting to their own leadership', 'Never', 'Ten years later', 'Only during holidays'], 0, 'Paragraph 2 notes right before their own leadership reviews.'],
      ['What qualities earn lasting client respect after a slip?', ['Candor, speed, and clear ownership', 'Silence and luck', 'Defensive emails', 'Long disclaimers'], 0, 'Paragraph 3 lists candor, speed, and ownership.'],
    ],
  ],
  [
    'read-mr-i31', 'How Using Audio and Print Together Doubles Nonfiction Learning', 'B1', 'Reading Strategy', 3,
    [
      'Debates between print purists and audiobook fans often treat the two formats like rivals competing for the same chair. In everyday adult life, they actually serve completely distinct moments.',
      'Narrative histories, biographies, and engaging memoirs shine in audio: a seasoned narrator adds pacing and warmth to evening dishwashing or long coastal drives.',
      'By contrast, dense analytical essays or technical books rich in diagrams still belong on paper, where underlining key arguments and flipping back two chapters cements deeper synthesis.',
    ],
    [
      ['purist', '/ˈpjʊə.rɪst/', 'noun', 'Someone who insists strictly on traditional forms.', 'Print purists often underestimate how vivid good audiobooks feel.'],
      ['narrator', '/nəˈreɪ.tər/', 'noun', 'The voice actor or author reading an audiobook aloud.', 'A skilled narrator brings historical memoirs alive.'],
      ['cement', '/sɪˈment/', 'verb', 'To lock knowledge firmly and permanently into memory.', 'Margin notes cement complex arguments far better than skimming.'],
      ['synthesis', '/ˈsɪn.θə.sɪs/', 'noun', 'Combining separate ideas into coherent personal understanding.', 'Paper annotation supports deeper analytical synthesis.'],
    ],
    [
      ['Which genres shine brightest in audio format according to paragraph 2?', ['Narrative histories, biographies, and memoirs', 'Dense math tables', 'Code references', 'Architectural blueprints'], 0, 'Paragraph 2 names histories, biographies, and memoirs.'],
      ['When does printed paper still hold a clear edge?', ['For dense analytical frameworks and diagrams you want to underline', 'While driving highways', 'While washing dishes', 'In dark tunnels'], 0, 'Paragraph 3 highlights underlining and flipping back in dense texts.'],
      ['How does the passage view audio versus print?', ['As complementary tools for different moments', 'As bitter enemies', 'Audio makes print obsolete', 'Print is too slow'], 0, 'Paragraph 1 reframes them as distinct complementary moments.'],
      ['What everyday chores pair nicely with audiobooks?', ['Evening dishwashing and coastal drives', 'Taking silent exams', 'Editing spreadsheets', 'Giving speeches'], 0, 'Paragraph 2 cites dishwashing and drives.'],
    ],
  ],
  [
    'read-mr-i32', 'Why Negotiating Lease Renewals With Market Data Works Calmly', 'B2', 'Everyday Negotiation', 3,
    [
      'Receiving a surprise fourteen-percent rent hike letter often sparks instant stress—pushing tenants either to sign reluctantly out of fear or fire off an emotional reply.',
      'Landlords, however, face real hidden costs whenever a dependable tenant moves out: two months of unpaid vacancy, broker fees, repainting, and the uncertainty of screening strangers.',
      'Sending a respectful note citing your spotless payment history alongside three comparable nearby listings—and proposing a fair five-percent compromise—frequently saves thousands over a single year.',
    ],
    [
      ['reluctantly', '/rɪˈlʌk.tənt.li/', 'adv', 'Unwillingly and with quiet hesitation.', 'Many tenants sign steep renewals reluctantly to avoid moving.'],
      ['vacancy', '/ˈveɪ.kən.si/', 'noun', 'Time an apartment sits empty without paying rent.', 'Two months of vacancy often costs landlords more than a modest compromise.'],
      ['comparable', '/ˈkɒm.pər.ə.bəl/', 'adj', 'Similar in size, location, and condition for fair comparison.', 'Cite three comparable nearby flats to ground your counteroffer.'],
      ['spotless', '/ˈspɒt.ləs/', 'adj', 'Completely clean without a single blemish or late mark.', 'A spotless two-year payment record gives strong quiet leverage.'],
    ],
    [
      ['What hidden costs do landlords face when a good tenant leaves?', ['Vacancy months, broker fees, repainting, and new-tenant risk', 'Higher sunlight', 'Lower taxes', 'New sidewalks'], 0, 'Paragraph 2 lists vacancy, broker fees, repainting, and screening risk.'],
      ['What two pieces of evidence strengthen a tenant’s polite counteroffer?', ['Spotless payment history and comparable nearby listings', 'Angry threats', 'Ignoring the email', 'Demanding free rent'], 0, 'Paragraph 3 specifies payment record and comparable listings.'],
      ['What emotional mistake does paragraph 1 caution against?', ['Signing in panic or sending an emotional reply', 'Checking local prices', 'Writing politely', 'Planning ahead'], 0, 'Paragraph 1 warns against reluctant fear or angry replies.'],
      ['Why do reasonable compromises often succeed?', ['Keeping a reliable tenant beats turnover cost for both sides', 'Landlords never read emails', 'Moving is always free', 'Laws ban renewals'], 0, 'Paragraph 2–3 highlight mutual financial benefit.'],
    ],
  ],
  [
    'read-mr-i33', 'How Structured STAR Stories Make Behavioral Interviews Effortless', 'B1', 'Interview Skills', 3,
    [
      'When an interviewer asks "Tell me about a time you handled an unclear project," nervous candidates frequently ramble through five minutes of background detail before ever explaining what they personally did.',
      'The classic STAR structure keeps answers crisp in ninety seconds: two sentences for Situation and Task, the bulk of your energy on your specific Actions, and one memorable sentence on the measurable Result.',
      'Preparing just five versatile stories from your past work—covering ambiguity, conflict, a mistake fixed, a tight deadline, and mentoring—equips you calmly for ninety percent of behavioral questions.',
    ],
    [
      ['ramble', '/ˈræm.bəl/', 'verb', 'To talk on and on without a clear point or structure.', 'Without a simple frame, nervous candidates tend to ramble.'],
      ['bulk', '/bʌlk/', 'noun', 'The largest, most important portion of something.', 'Spend the bulk of your answer detailing your own actions.'],
      ['versatile', '/ˈvɜːr.sə.taɪl/', 'adj', 'Flexible enough to adapt cleanly to many situations.', 'Five versatile career stories cover almost any interview prompt.'],
      ['ambiguity', '/ˌæm.bɪˈɡjuː.ə.ti/', 'noun', 'Uncertainty when rules or goals are not fully spelled out.', 'Showing calm structure amid ambiguity impresses senior panels.'],
    ],
    [
      ['What common error do nervous interviewees make on behavioral questions?', ['Rambling through background without clarifying their own actions', 'Giving measurable results', 'Speaking calmly for ninety seconds', 'Preparing five stories'], 0, 'Paragraph 1 describes rambling through background detail.'],
      ['Where should the bulk of a STAR answer focus?', ['Your specific personal Actions', 'Company founding history', 'Colleagues’ hobbies', 'Office weather'], 0, 'Paragraph 2 emphasizes placing the bulk of energy on Actions.'],
      ['How long should a crisp STAR answer run?', ['About ninety seconds', 'Twelve minutes', 'Ten seconds', 'Half an hour'], 0, 'Paragraph 2 specifies ninety seconds.'],
      ['How many versatile stories cover most behavioral prompts?', ['About five well-chosen stories', 'Fifty memorized essays', 'One single sentence', 'Zero stories'], 0, 'Paragraph 3 notes five versatile stories cover ninety percent.'],
    ],
  ],
  [
    'read-mr-i34', 'Why Sustainable Daily Walks Outperform Sporadic Gym Marathons', 'B1', 'Health Science', 3,
    [
      'Every January, gyms overflow with determined adults attempting grueling ninety-minute workouts four evenings a week—only to abandon memberships by March under soreness and calendar overload.',
      'Epidemiologists tracking long-term health consistently favor adherence over intensity. A brisk twenty-five-minute daily walk needs zero commute, special gear, or recovery days, fitting seamlessly around real family and work schedules.',
      'Over twelve months, steady daily walking strengthens cardiovascular endurance, eases afternoon cortisol, and quietly beats sporadic bursts of heroic effort.',
    ],
    [
      ['grueling', '/ˈɡruː.ə.lɪŋ/', 'adj', 'Extremely tiring and demanding.', 'Grueling January routines rarely survive busy February weeks.'],
      ['adherence', '/ədˈhɪə.rəns/', 'noun', 'Sticking reliably to a healthy habit over months and years.', 'Long-term adherence matters far more than brief intensity.'],
      ['sporadic', '/spəˈræd.ɪk/', 'adj', 'Happening occasionally in irregular bursts.', 'Sporadic weekend marathons never match steady weekday walks.'],
      ['cortisol', '/ˈkɔːr.tɪ.zɒl/', 'noun', 'A natural stress hormone elevated by chronic pressure.', 'Outdoor daylight walking gently lowers afternoon cortisol.'],
    ],
    [
      ['Why do intense January gym surges often fade by March?', ['Muscle soreness and packed calendars derail rigid routines', 'Gyms close in spring', 'Walking shoes wear out', 'Water runs dry'], 0, 'Paragraph 1 cites soreness and calendar overload.'],
      ['What do health researchers prioritize above short-term intensity?', ['Consistent long-term adherence', 'Heavy lifting records', 'Expensive gear', 'Midnight sprints'], 0, 'Paragraph 2 notes favoring adherence over intensity.'],
      ['Why is a 25-minute brisk walk so easy to repeat?', ['Needs zero commute, special equipment, or recovery days', 'Takes two hours', 'Requires a coach', 'Costs a monthly fee'], 0, 'Paragraph 2 lists zero commute, gear, or recovery days.'],
      ['What mental-health benefit accompanies daily walking?', ['Eases afternoon stress hormone cortisol', 'Raises tension', 'Prevents sleep', 'Stops hunger'], 0, 'Paragraph 3 notes easing afternoon cortisol.'],
    ],
  ],
  [
    'read-mr-i35', 'How Small Shut-Down Rituals Protect Remote Workers From Burnout', 'B1', 'Remote Wellness', 3,
    [
      'Before remote work went mainstream, a twenty-minute bus or walk home acted as an invisible mental bridge separating office pressure from personal evenings.',
      'When your work laptop sits three paces from your dining table, unanswered notifications quietly leak into dinner and bedtime unless you build a deliberate closing cue.',
      'Writing tomorrow’s top three tasks on a card at six o’clock, shutting the laptop completely inside a drawer, and taking a brief walk around the block signals clearly to your nervous system that the workday has truly ended.',
    ],
    [
      ['leak', '/liːk/', 'verb', 'To seep gradually into spaces where it does not belong.', 'Unchecked chat alerts leak work stress straight into dinner.'],
      ['deliberate', '/dɪˈlɪb.ər.ət/', 'adj', 'Planned carefully on purpose.', 'A deliberate five-minute shutdown habit protects evening calm.'],
      ['cue', '/kjuː/', 'noun', 'A clear physical signal telling the brain to shift gears.', 'Closing your laptop out of sight acts as a strong mental cue.'],
      ['nervous system', '/ˈnɜːr.vəs ˈsɪs.təm/', 'phrase', 'The body’s network governing alertness, stress, and calm recovery.', 'Physical transitions help the nervous system switch off smoothly.'],
    ],
    [
      ['What hidden role did traditional office commutes once play?', ['An invisible mental bridge separating work from home', 'Only wasting fuel', 'Increasing dinner time', 'Replacing lunch'], 0, 'Paragraph 1 calls the commute an invisible mental bridge.'],
      ['What happens when a laptop stays open beside the dining table?', ['Work pressure leaks silently into evening rest', 'Wi-Fi runs faster', 'Dinner cooks sooner', 'Focus doubles'], 0, 'Paragraph 2 explains notifications leak into dinner and bedtime.'],
      ['Which three concrete shutdown steps does paragraph 3 describe?', ['Listing three tasks, putting the laptop away, and walking around the block', 'Checking email at midnight', 'Leaving tabs open', 'Skipping dinner'], 0, 'Paragraph 3 gives those exact three physical cues.'],
      ['Why is hiding the laptop inside a drawer effective?', ['Out of sight signals clearly to the brain that work has ended', 'It saves electricity only', 'It updates software', 'It blocks Wi-Fi'], 0, 'Paragraph 3 notes signaling to the nervous system.'],
    ],
  ],
  [
    'read-mr-i36', 'Why Writing Jargon-Free Release Notes Builds Quiet Customer Loyalty', 'B2', 'Product Writing', 3,
    [
      'Most software update notices read like dry engineering commit logs—"Refactored indexing pipeline v4.2"—telling busy everyday customers almost nothing about why their afternoon just got smoother.',
      'Thoughtful product teams write release notes like a warm letter from a craftsperson: spotlighting two real improvements in plain English, explaining the exact shortcut to try today, and inviting candid replies.',
      'Clear, human communication signals that real people listen closely behind the screen—quietly strengthening retention far better than flashy marketing banners.',
    ],
    [
      ['jargon', '/ˈdʒɑːr.ɡən/', 'noun', 'Specialized technical terms confusing to everyday readers.', 'Strip internal engineering jargon out of customer notes.'],
      ['craftsperson', '/ˈkrɑːfts.pɜːr.sən/', 'noun', 'Someone who builds work with genuine care and pride.', 'Good release notes reflect the warmth of a proud craftsperson.'],
      ['spotlight', '/ˈspɒt.laɪt/', 'verb', 'To highlight clearly so readers notice right away.', 'Spotlight two concrete time-saving shortcuts upfront.'],
      ['retention', '/rɪˈten.ʃən/', 'noun', 'Keeping loyal customers active over long periods.', 'Respectful human copy quietly lifts long-term retention.'],
    ],
    [
      ['Why do typical engineering-style update logs fail customers?', ['They use dry technical jargon without explaining practical benefits', 'They are too cheerful', 'They include screenshots', 'They are free'], 0, 'Paragraph 1 contrasts dry commit logs with real customer benefits.'],
      ['How should thoughtful release notes be written?', ['In plain human English highlighting concrete shortcuts and inviting feedback', 'As fifty-page PDFs', 'Using only version numbers', 'With zero examples'], 0, 'Paragraph 2 outlines plain English, shortcuts, and candid replies.'],
      ['What quiet message does human product writing convey?', ['That real attentive people listen behind the software', 'That updates are rare', 'That prices rose', 'That support closed'], 0, 'Paragraph 3 notes signaling real listening people behind the screen.'],
      ['How does clear communication compare with flashy banners?', ['Builds stronger quiet retention', 'Costs ten times more', 'Confuses users', 'Slows loading'], 0, 'Paragraph 3 notes strengthening retention better than flashy banners.'],
    ],
  ],
  [
    'read-mr-i37', 'How Asking for Quarterly Coffee Mentorship Opens Doors Respectfully', 'B1', 'Career Networking', 3,
    [
      'Early- and mid-career professionals often hesitate to ask senior leaders for mentorship because the word "mentor" sounds like a heavy, open-ended weekly obligation nobody has bandwidth to accept.',
      'Reframing the invitation transforms response rates overnight. Reference one specific skill you genuinely admire in their work, and ask strictly for a focused thirty-minute coffee once a quarter with two prepared questions.',
      'Adding a sincere "zero pressure if your schedule is packed" lets busy leaders say yes comfortably—often sparking years of generous, candid guidance.',
    ],
    [
      ['open-ended', '/ˌoʊ.pənˈen.dɪd/', 'adj', 'Having no clear time limit or boundary.', 'Busy executives shy away from vague, open-ended commitments.'],
      ['bandwidth', '/ˈbænd.wɪdθ/', 'noun', 'Available time and mental energy in a busy schedule.', 'Respecting someone’s bandwidth makes them far likelier to help.'],
      ['quarterly', '/ˈkwɔːr.tər.li/', 'adj', 'Happening once every three months.', 'A quarterly thirty-minute chat feels light and easy to keep.'],
      ['candid', '/ˈkæn.dɪd/', 'adj', 'Honest, direct, and genuinely helpful.', 'Trusted mentors offer candid perspective you rarely hear elsewhere.'],
    ],
    [
      ['Why do busy senior leaders often decline vague mentorship requests?', ['It sounds like a heavy, open-ended weekly burden', 'They dislike coffee', 'They never mentor anyone', 'They ignore emails'], 0, 'Paragraph 1 notes sounding like a heavy open-ended obligation.'],
      ['What specific rhythm makes the ask easy to accept?', ['Thirty focused minutes once a quarter with two prepared questions', 'Two hours every Monday', 'Daily phone calls', 'Unplanned drop-ins'], 0, 'Paragraph 2 recommends quarterly 30-minute chats with two questions.'],
      ['What personal touch should open the message?', ['Naming one specific skill you genuinely admire in their work', 'Sending a generic form letter', 'Asking for a promotion', 'Attaching twenty slides'], 0, 'Paragraph 2 advises referencing one specific admired skill.'],
      ['Why does saying "zero pressure" actually increase yes responses?', ['It removes social guilt and shows respectful maturity', 'It tells them to say no', 'It hides your name', 'It shortens coffee'], 0, 'Paragraph 3 notes letting busy leaders say yes comfortably.'],
    ],
  ],
  [
    'read-mr-i38', 'Why Co-Hosted Local Workshops Beat Cold Social Media Ads', 'B2', 'Small Business', 3,
    [
      'Independent specialty roasters, ceramic studios, and neighborhood bookshops often burn precious marketing budgets on noisy social-media ads that busy residents scroll past in half a second.',
      'Partnering with one complementary local craft studio creates far deeper warmth. Imagine a Saturday morning "Clay & Coffee" session: guests glaze a handmade tasting cup during hour one, followed by a guided pour-over flight led by the roaster.',
      'Both small businesses split costs cleanly, introduce loyal regulars to one another in real life, and turn one memorable morning into months of organic word-of-mouth.',
    ],
    [
      ['complementary', '/ˌkɒm.plɪˈmen.tər.i/', 'adj', 'Pairing naturally together so each makes the other stronger.', 'A roastery and a pottery studio are ideal complementary partners.'],
      ['flight', '/flaɪt/', 'noun', 'A curated small tasting sample of several distinct varieties.', 'Guests loved sampling a three-origin pour-over flight.'],
      ['regular', '/ˈreɡ.jʊ.lər/', 'noun', 'A loyal customer who visits a neighborhood spot frequently.', 'Local workshops introduce regulars from both shops warmly.'],
      ['word-of-mouth', '/ˌwɜːrd əv ˈmaʊθ/', 'noun', 'Organic recommendations shared directly among happy friends.', 'Genuine craft experiences fuel lasting word-of-mouth.'],
    ],
    [
      ['Why do small shops often get weak returns from social-media ads?', ['Busy residents scroll past noisy ads in half a second', 'Nobody owns phones', 'Ads are banned', 'Shops lack photos'], 0, 'Paragraph 1 notes scrolling past in half a second.'],
      ['What concrete example of a complementary local partnership is given?', ['A coffee roaster and a ceramic studio hosting Clay & Coffee', 'A bank and a highway', 'Two rival gas stations', 'An airport and a park'], 0, 'Paragraph 2 describes the Clay & Coffee workshop.'],
      ['How do both studios benefit financially and socially?', ['Split costs and introduce loyal regulars in person', 'Double rent', 'Close on Saturdays', 'Pay ad networks'], 0, 'Paragraph 3 cites splitting costs and cross-introducing regulars.'],
      ['What long-term marketing engine follows one memorable workshop?', ['Months of organic word-of-mouth', 'Higher ad bids', 'Spam emails', 'Cold calls'], 0, 'Paragraph 3 highlights organic word-of-mouth.'],
    ],
  ],
  [
    'read-mr-i39', 'How Five-Minute Usability Checks Save Weeks of Engineering Rework', 'B2', 'Product Craft', 3,
    [
      'Software teams frequently treat user testing like a giant quarterly ceremony requiring recruiters, formal labs, and thirty-page slide decks—so under deadline pressure, it quietly gets skipped altogether.',
      'Lightweight teams turn testing into a breezy Tuesday habit: grab three real customers on video for fifteen minutes while a feature is still an editable wireframe, long before engineers write production code.',
      'Catching confusing labels or hidden filters on a rough sketch takes ten minutes to revise; discovering the exact same flaw after launch costs three sprints of painful rework.',
    ],
    [
      ['ceremony', '/ˈser.ə.moʊ.ni/', 'noun', 'An overly formal, heavy ritual that slows simple work down.', 'Keep research lightweight instead of a heavy quarterly ceremony.'],
      ['wireframe', '/ˈwaɪər.freɪm/', 'noun', 'A simple rough screen blueprint made before coding begins.', 'Testing clickable wireframes catches confusing layouts early.'],
      ['rework', '/ˈriː.wɜːrk/', 'noun', 'Wasted extra time redoing finished work that missed the mark.', 'Early sketches eliminate weeks of expensive engineering rework.'],
      ['sprint', '/sprɪnt/', 'noun', 'A focused one- or two-week software development cycle.', 'Post-launch fixes can consume three entire engineering sprints.'],
    ],
    [
      ['Why does formal lab-style user testing often get skipped?', ['It feels too heavy and slow under tight deadlines', 'Users refuse to click', 'Screens break', 'Engineers forbid feedback'], 0, 'Paragraph 1 describes heavy ceremonies getting dropped under pressure.'],
      ['At what stage should lightweight 15-minute user checks happen?', ['At the editable wireframe stage before production coding', 'Six months after launch', 'Only during outages', 'After deleting designs'], 0, 'Paragraph 2 specifies editable wireframes before coding.'],
      ['How fast is fixing a confusing label on a rough sketch?', ['About ten minutes', 'Three sprints', 'Two months', 'One year'], 0, 'Paragraph 3 contrasts ten minutes on a sketch with three sprints post-launch.'],
      ['How many users per week are enough for this lightweight habit?', ['Just three real customers', 'Three hundred lab subjects', 'Zero users', 'Fifty managers'], 0, 'Paragraph 2 suggests three real customers.'],
    ],
  ],
  [
    'read-mr-i40', 'Why Good Presenters Slow Down Their Very First Sentence', 'B1', 'Public Speaking', 3,
    [
      'Step up to a podium or unmute on an executive video call, and a sudden rush of adrenaline makes your heart thump fast—fooling almost every speaker into racing through slide one at double speed.',
      'Seasoned speakers recognize that physical excitement and stage fright feel almost identical for the opening thirty seconds. Their secret anchor is disarmingly simple: plant both feet, exhale fully, and deliberately slow down the very first sentence.',
      'A calm two-second silence after your opening line feels eternal to you yet sounds composed, grounded, and quietly authoritative to everyone listening.',
    ],
    [
      ['podium', '/ˈpoʊ.di.əm/', 'noun', 'A small raised stand where a speaker addresses an audience.', 'Take one calm breath upon stepping behind the podium.'],
      ['stage fright', '/ˈsteɪdʒ fraɪt/', 'phrase', 'Temporary nervousness right before speaking in front of people.', 'Adrenaline mimics stage fright during the first thirty seconds.'],
      ['anchor', '/ˈæŋ.kər/', 'noun', 'A steady physical habit that keeps you grounded.', 'Slowing sentence one acts as a reliable speaking anchor.'],
      ['authoritative', '/ɔːˈθɒr.ə.tə.tɪv/', 'adj', 'Sounding calm, knowledgeable, and genuinely trustworthy.', 'Deliberate pauses instantly make voices sound authoritative.'],
    ],
    [
      ['What common mistake does opening adrenaline push speakers to make?', ['Racing through their opening slide at double speed', 'Falling asleep', 'Speaking too quietly forever', 'Forgetting slides'], 0, 'Paragraph 1 describes racing through slide one.'],
      ['Why do speakers misread early physical energy as panic?', ['Adrenaline and stage fright feel nearly identical for 30 seconds', 'Microphones hum', 'Rooms are cold', 'Chairs squeak'], 0, 'Paragraph 2 notes they feel almost identical initially.'],
      ['What three-part grounding habit anchors the opening?', ['Plant both feet, exhale fully, and slow down sentence one', 'Drink three espressos', 'Stare at shoes', 'Skip the intro'], 0, 'Paragraph 2 lists feet, full exhale, and slowing sentence one.'],
      ['How does a calm two-second pause sound to the audience?', ['Composed, grounded, and authoritative', 'Confused and lost', 'Rude', 'Broken'], 0, 'Paragraph 3 contrasts internal nerves with external poise.'],
    ],
  ],
  [
    'read-mr-i41', 'How Clear Written Self-Reviews Showcase Impact Without Boasting', 'B2', 'Career Growth', 3,
    [
      'Annual performance review season makes many capable professionals deeply uncomfortable: bragging feels artificial, yet writing vague humble lines like "helped with projects" hides a full year of real contribution.',
      'The cleanest path removes ego altogether by letting concrete facts speak. Pair each project with one before-and-after outcome—such as cutting client go-live time from twenty-one days to twelve, or authoring twelve guides that trimmed repeat tickets twenty-eight percent.',
      'Closing with one specific craft goal for the upcoming year signals mature ownership and gives your manager clear evidence to advocate for your growth.',
    ],
    [
      ['brag', '/bræɡ/', 'verb', 'To boast loudly about yourself in an unpleasant way.', 'Sharing clear metrics lets you show impact without bragging.'],
      ['vague', '/veɪɡ/', 'adj', 'Too general and blurry to show real value.', 'Vague summaries hide months of thoughtful execution.'],
      ['before-and-after', '/bɪˈfɔːr ənd ˈæf.tər/', 'adj', 'Comparing the starting state cleanly against the improved result.', 'Before-and-after metrics make progress unmistakably clear.'],
      ['advocate', '/ˈæd.və.keɪt/', 'verb', 'To actively argue and push on someone’s behalf.', 'Concrete evidence equips managers to advocate for promotions.'],
    ],
    [
      ['Why do many strong professionals dislike writing self-reviews?', ['Bragging feels fake while vague humility hides real work', 'Reviews take one second', 'Managers forbid writing', 'Computers crash'], 0, 'Paragraph 1 captures that exact discomfort.'],
      ['How can you showcase impact calmly without sounding boastful?', ['Let concrete before-and-after outcomes speak objectively', 'Use all-caps praise', 'Copy a coworker’s form', 'Leave pages blank'], 0, 'Paragraph 2 recommends objective before-and-after outcomes.'],
      ['What concrete examples of measurable results appear in paragraph 2?', ['Cutting go-live time 21→12 days and reducing repeat tickets 28%', 'Attending five lunches', 'Sending ten emails', 'Working late once'], 0, 'Paragraph 2 cites both exact outcomes.'],
      ['What should close a strong self-review?', ['One specific skill goal for the upcoming year', 'Complaints about coffee', 'Blank space', 'A demand letter'], 0, 'Paragraph 3 recommends naming one craft goal ahead.'],
    ],
  ],
  [
    'read-mr-i42', 'Why Polite Clarification Questions Signal Leadership on Global Calls', 'B1', 'Workplace English', 3,
    [
      'Non-native speakers on rapid international video calls often stay silent when audio clips or an idiom flies past too fast, worrying that asking someone to repeat will look unprofessional.',
      'In reality, staying silent while misaligned costs teams days of wasted work. Senior leaders regularly pause fast conversations with poised phrases like "Just to make sure I captured that cleanly, are we shipping Germany before Spain?"',
      'Paraphrasing a timeline back in one calm sentence demonstrates active listening, protects shared accuracy, and quietly earns respect from every corner of the room.',
    ],
    [
      ['misaligned', '/ˌmɪs.əˈlaɪnd/', 'adj', 'Working from different assumptions without realizing it.', 'Silent confusion leaves global squads expensively misaligned.'],
      ['poised', '/pɔɪzd/', 'adj', 'Calm, confident, and completely self-possessed.', 'Poised clarifying questions show maturity rather than weakness.'],
      ['paraphrase', '/ˈpær.ə.freɪz/', 'verb', 'To restate someone’s key point clearly in your own words.', 'Paraphrasing deadlines back catches mistakes immediately.'],
      ['active listening', '/ˌæk.tɪv ˈlɪs.ən.ɪŋ/', 'phrase', 'Engaged listening that checks understanding thoughtfully.', 'Active listening builds immediate cross-border credibility.'],
    ],
    [
      ['Why do many non-native professionals hesitate to ask for repetition?', ['They worry interrupting might look unprofessional', 'They have no microphones', 'Calls are silent', 'They already know everything'], 0, 'Paragraph 1 names that common fear.'],
      ['What real cost follows staying silent when unsure?', ['Days of wasted, misaligned team work', 'Shorter weekends', 'Faster shipping', 'Higher praise'], 0, 'Paragraph 2 highlights days of misaligned work.'],
      ['What technique shows strong executive listening?', ['Paraphrasing the confirmed timeline back in one calm sentence', 'Nodding silently', 'Leaving the call early', 'Typing random notes'], 0, 'Paragraph 3 recommends paraphrasing back calmly.'],
      ['How do global rooms usually view crisp clarification checks?', ['With respect for protecting shared accuracy', 'As annoying weakness', 'As off-topic', 'With anger'], 0, 'Paragraph 3 notes earning respect from every corner.'],
    ],
  ],
  [
    'read-mr-i43', 'How Simple Pre-Event Sound Checks Prevent Live Webinar Chaos', 'B1', 'Event Craft', 3,
    [
      'Nothing drains the energy out of a four-hundred-person live webinar faster than spending the opening six minutes watching speakers wave silently at muted microphones or battling jarring room echo.',
      'Experienced hosts eliminate almost every glitch with a relaxed fifteen-minute studio check beforehand. Guests plug in wired earbuds to kill echo cleanly, test screen-sharing transitions, and email a backup PDF slide deck twenty-four hours prior.',
      'With tech worries handled quietly backstage, the host moderates chat smoothly and the guest speaker stays wholly present in a warm, effortless conversation.',
    ],
    [
      ['jarring', '/ˈdʒɑːr.ɪŋ/', 'adj', 'Unpleasantly sharp or distracting to the ears.', 'Room echo creates jarring audio during live Q&A.'],
      ['backstage', '/ˌbækˈsteɪdʒ/', 'adv', 'Behind the scenes before the public audience enters.', 'Solving slide transitions backstage keeps live events calm.'],
      ['moderate', '/ˈmɒd.ə.reɪt/', 'verb', 'To guide discussion and curate audience questions smoothly.', 'A calm host moderates chat so speakers stay focused.'],
      ['wholly', '/ˈhoʊl.li/', 'adv', 'Completely and without distraction.', 'Zero tech panic lets guests stay wholly present.'],
    ],
    [
      ['What commonly ruins the opening energy of live webinars?', ['Muted mics and jarring room echo during the first minutes', 'Short slide decks', 'Calm hosts', 'Early registration'], 0, 'Paragraph 1 cites muted mics and jarring echo.'],
      ['How early should hosts and speakers meet backstage?', ['Fifteen minutes beforehand', 'Two minutes late', 'Six hours early', 'After the webinar'], 0, 'Paragraph 2 specifies a fifteen-minute studio check.'],
      ['Why are wired earbuds recommended for guest speakers?', ['They eliminate room audio echo cleanly', 'They look flashy', 'They advance slides', 'They boost Wi-Fi'], 0, 'Paragraph 2 notes wired earbuds kill echo cleanly.'],
      ['Why collect a backup PDF of slides 24 hours ahead?', ['So the host can advance slides if screen sharing stalls', 'To print books', 'To change fonts', 'To cancel Q&A'], 0, 'Paragraph 2–3 link backup decks to smooth backstage control.'],
    ],
  ],
  [
    'read-mr-i44', 'Why Explaining Technical Delays Through Everyday Analogies Wins Calm Support', 'B2', 'Business Tech', 3,
    [
      'When a checkout page slows down during a busy Friday sale, dropping raw jargon like "connection-pool exhaustion on replica shards" onto a room of marketing and finance directors only deepens panic.',
      'Translating the exact same root cause into one vivid image—"Imagine our database as a single narrow bridge where ten thousand shoppers arrived at once"—brings instant shared clarity.',
      'Paired with a concise two-step fix—widening lanes tonight and adding a second bridge next month—plain-English leadership keeps every department calm, informed, and aligned.',
    ],
    [
      ['exhaustion', '/ɪɡˈzɔːs.tʃən/', 'noun', 'Complete running out of available system capacity.', 'Traffic spikes caused sudden database pool exhaustion.'],
      ['analogy', '/əˈnæl.ə.dʒi/', 'noun', 'A clear everyday comparison explaining a complex idea.', 'The narrow-bridge analogy helped executives grasp server lag immediately.'],
      ['panic', '/ˈpæn.ɪk/', 'noun', 'Sudden anxious confusion when things feel out of control.', 'Clear plain-English framing cools boardroom panic fast.'],
      ['aligned', '/əˈlaɪnd/', 'adj', 'On the same page with shared understanding and priorities.', 'Non-technical briefings keep finance and product fully aligned.'],
    ],
    [
      ['What reaction does raw engineering jargon often trigger in business meetings?', ['Deepens confusion and panic', 'Instant joy', 'Faster sales', 'Silence only'], 0, 'Paragraph 1 notes jargon deepens panic.'],
      ['What everyday analogy clarifies a database bottleneck?', ['A single narrow bridge jammed with ten thousand simultaneous shoppers', 'A sunny park bench', 'An empty library', 'A quiet river'], 0, 'Paragraph 2 uses the narrow-bridge image.'],
      ['What two-step remedy completes the reassuring update?', ['Widening lanes tonight and building a second bridge next month', 'Shutting down checkout', 'Blaming marketing', 'Ignoring shoppers'], 0, 'Paragraph 3 pairs short-term relief with permanent scaling.'],
      ['Who benefits most from plain-English incident updates?', ['Non-technical stakeholders across finance, marketing, and leadership', 'Only server hardware', 'Competitors', 'Nobody'], 0, 'Paragraphs 1 and 3 emphasize cross-department clarity.'],
    ],
  ],
  [
    'read-mr-i45', 'How Japan’s Everyday Dining Customs Reflect Quiet Hospitality', 'B1', 'Cultural Travel', 3,
    [
      'First-time travelers dining in Tokyo or Kyoto sometimes feel anxious about inadvertently breaking local etiquette, yet Japanese restaurant culture is remarkably warm once you understand three simple habits.',
      'First, tipping is not customary—leaving loose coins behind can actually send a puzzled server hurrying after you down the street thinking you forgot your change. Attentive service is taken as quiet professional pride included in the price.',
      'Second, use the warm damp towel strictly for your hands before eating, rest chopsticks neatly on their ceramic holder, and offer a warm word of thanks as you leave.',
    ],
    [
      ['inadvertently', '/ˌɪn.ədˈvɜːr.tənt.li/', 'adv', 'Accidentally without meaning any disrespect.', 'Travelers rarely want to break customs inadvertently.'],
      ['customary', '/ˈkʌs.tə.mer.i/', 'adj', 'Usual and expected within local culture.', 'Tipping is not customary in Japanese restaurants.'],
      ['puzzled', '/ˈpʌz.əld/', 'adj', 'Mildly confused by something unexpected.', 'Servers look puzzled when tourists leave extra coins behind.'],
      ['attentive', '/əˈten.tɪv/', 'adj', 'Carefully watching and looking after guests’ comfort.', 'Quiet attentive service is a point of deep culinary pride.'],
    ],
    [
      ['What might happen if a tourist leaves tip coins on a Japanese restaurant table?', ['A puzzled server may run after them to return forgotten change', 'Prices double', 'The kitchen cheers', 'Dinner restarts'], 0, 'Paragraph 2 describes servers hurrying after guests with "forgotten" change.'],
      ['How is the warm damp hand towel meant to be used?', ['Strictly to clean your hands before eating', 'To wipe shoes', 'As a napkin for soup spills', 'To wrap chopsticks'], 0, 'Paragraph 3 specifies hands before eating.'],
      ['Where should chopsticks rest when you pause eating?', ['Neatly on their small ceramic holder', 'Stuck upright in rice', 'On the floor', 'Inside water glasses'], 0, 'Paragraph 3 notes the ceramic holder.'],
      ['Why is tipping absent in Japan according to paragraph 2?', ['Attentive hospitality is already included as professional pride', 'Restaurants forbid coins', 'Meals are always free', 'Service does not exist'], 0, 'Paragraph 2 links it to quiet professional pride.'],
    ],
  ],
  [
    'read-mr-i46', 'Why Value-First Outreach Beats Generic Cold Pitches', 'B2', 'Professional Networking', 3,
    [
      'Podcast hosts, conference speakers, and busy executives delete dozens of copy-pasted outreach emails every morning—messages bursting with self-promotion that clearly never engaged with a single piece of their work.',
      'Standing out takes genuine curiosity rather than slick formulas. Reference one exact idea from a recent talk or episode that reshaped your team’s thinking, and offer one concrete, practical case study relevant to their audience.',
      'Keeping the email under one hundred fifty words with zero pressure shows rare respect for their calendar and earns thoughtful replies almost every time.',
    ],
    [
      ['slick', '/slɪk/', 'adj', 'Overly polished in a way that feels insincere or salesy.', 'Busy hosts spot slick copy-pasted pitches instantly.'],
      ['reshape', '/ˌriːˈʃeɪp/', 'verb', 'To meaningfully shift or improve how someone thinks.', 'Mention one insight that genuinely reshaped your workflow.'],
      ['case study', '/ˈkeɪs ˌstʌd.i/', 'noun', 'A real, specific example showing lessons learned in practice.', 'Concrete case studies interest audiences far more than abstract theory.'],
      ['relevance', '/ˈrel.ə.vəns/', 'noun', 'Direct usefulness and fit for a specific listener group.', 'Value-first pitches prioritize audience relevance over ego.'],
    ],
    [
      ['Why do busy hosts delete most cold outreach messages immediately?', ['They are copy-pasted self-promotion showing zero real engagement', 'They are too short', 'They lack emojis', 'They arrive on Tuesday'], 0, 'Paragraph 1 cites self-promotion with zero engagement.'],
      ['What opening detail proves genuine curiosity?', ['Referencing one specific insight from their recent talk or episode', 'Listing every award you won', 'Sending a ten-page bio', 'Asking for a favor first'], 0, 'Paragraph 2 suggests citing one specific idea that helped your team.'],
      ['What length ceiling does paragraph 3 recommend?', ['Under one hundred fifty words', 'Two thousand words', 'Five pages', 'Ten words'], 0, 'Paragraph 3 specifies under 150 words.'],
      ['What should a guest pitch offer instead of abstract theory?', ['One concrete, practical case study tailored to their audience', 'Generic slogans', 'Company press releases', 'Product prices'], 0, 'Paragraph 2 highlights a concrete practical case study.'],
    ],
  ],
  [
    'read-mr-i47', 'How Honest Scopes and Phase-Two Addenda Protect Freelance Relationships', 'B2', 'Freelancing & Business', 3,
    [
      'Independent designers and developers rarely lose good clients over fair pricing; they lose them over silent resentment when "just one tiny extra feature" quietly snowballs into three unpaid weekends.',
      'Healthy studios welcome bright new client ideas warmly while drawing a crisp boundary: "Adding an interactive calculator is fantastic—to keep our May launch intact, let us ship the core pages as planned and schedule the calculator as a clean Phase Two."',
      'Pairing enthusiasm with a transparent fixed-price addendum turns awkward scope creep into repeat, long-term partnership revenue.',
    ],
    [
      ['snowball', '/ˈsnoʊ.bɔːl/', 'verb', 'To grow rapidly from a tiny request into an overwhelming burden.', 'Unchecked tiny tweaks quickly snowball into missed launches.'],
      ['scope creep', '/skoʊp kriːp/', 'phrase', 'The gradual addition of unbudgeted extra features mid-project.', 'Clear Phase-Two proposals manage scope creep gracefully.'],
      ['addendum', '/əˈden.dəm/', 'noun', 'A short formal addition attached cleanly to an existing contract.', 'Send a one-page fixed-price addendum before building extras.'],
      ['resentment', '/rɪˈzent.mənt/', 'noun', 'Quiet bitterness built up from feeling taken advantage of.', 'Clear boundaries prevent silent burnout and resentment.'],
    ],
    [
      ['What truly damages many freelance client relationships?', ['Silent resentment from unchecked unpaid scope creep', 'Charging fair prices', 'Sending clear invoices', 'Finishing early'], 0, 'Paragraph 1 points to resentment from snowballed unpaid extras.'],
      ['How should an independent pro react to a client’s exciting new mid-project idea?', ['Welcome the idea warmly while sequencing it as Phase Two', 'Say no angrily', 'Build it secretly for free', 'Delay launch silently'], 0, 'Paragraph 2 pairs warm validation with clean Phase-Two sequencing.'],
      ['What short written document prevents finance surprises?', ['A transparent fixed-price addendum', 'A verbal guess', 'A ten-page apology', 'No email at all'], 0, 'Paragraph 3 names a transparent fixed-price addendum.'],
      ['What positive commercial outcome does good scope management produce?', ['Repeat, long-term partnership revenue', 'Lost clients', 'Missed May deadlines', 'Weekend burnout'], 0, 'Paragraph 3 notes turning creep into repeat partnership revenue.'],
    ],
  ],
  [
    'read-mr-i48', 'Why Adult Humility Accelerates Second-Language Speaking Fluency', 'B1', 'Language Mindset', 3,
    [
      'Watch six-year-olds learn to swim or ride bikes: they splash, wobble, laugh, and climb straight back on without ever equating a clumsy attempt with personal embarrassment.',
      'By age thirty-five, years of career competence quietly create a stubborn trap. Adults hate sounding less articulate in English than in their native tongue, so they polish sentences silently in their heads until the conversation moves on.',
      'Treating awkward pauses and stray prepositions as the ordinary tuition of mastery—rather than flaws to hide—unlocks spontaneous conversation and speeds fluency dramatically.',
    ],
    [
      ['wobble', '/ˈwɒb.əl/', 'verb', 'To move unsteadily side to side while learning balance.', 'Children wobble happily until balance clicks naturally.'],
      ['articulate', '/ɑːrˈtɪk.jʊ.lət/', 'adj', 'Able to express thoughts smoothly and precisely.', 'Adults miss feeling effortlessly articulate in a second tongue.'],
      ['tuition', '/tjuˈɪʃ.ən/', 'noun', 'The natural price paid in effort to learn a valuable skill.', 'View early speaking slips as ordinary tuition toward fluency.'],
      ['spontaneous', '/spɒnˈteɪ.ni.əs/', 'adj', 'Natural, relaxed, and spoken freely in the moment.', 'Letting go of perfection unlocks spontaneous speech.'],
    ],
    [
      ['Why do young children learn physical and verbal skills so freely?', ['They do not equate clumsy attempts with embarrassment', 'They never make mistakes', 'They read textbooks first', 'They practice alone'], 0, 'Paragraph 1 contrasts children’s ease with adult embarrassment.'],
      ['What hidden trap holds back competent thirty-something language learners?', ['Silently over-polishing sentences until the conversation moves on', 'Speaking too loudly', 'Knowing no vocabulary', 'Refusing to read'], 0, 'Paragraph 2 explains silent over-polishing misses live turns.'],
      ['How does paragraph 3 reframe early awkward pauses and preposition slips?', ['As ordinary tuition toward mastery', 'As permanent failure', 'As proof to quit', 'As grammar laws'], 0, 'Paragraph 3 calls them the ordinary tuition of mastery.'],
      ['What changes once adults accept imperfect live speaking?', ['Spontaneous conversation opens up and fluency speeds up', 'Grammar disappears', 'Accents vanish overnight', 'Listening stops'], 0, 'Paragraph 3 notes unlocking spontaneous speech and faster fluency.'],
    ],
  ],
];

export const MERIDIAN_INTERMEDIATE_READINGS_B: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'intermediate',
    cefr,
    topic,
    readTimeMin,
    paragraphs,
    glossary: glossary.map(([term, ipa, pos, definition, example]) => ({ term, ipa, pos, definition, example })),
    questions: questions.map(([prompt, options, answerIndex, explanation], idx) => ({
      id: `${id}-q${idx + 1}`,
      prompt,
      options,
      answerIndex,
      explanation,
    })),
  })
);
