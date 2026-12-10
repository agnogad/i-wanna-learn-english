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
    'read-mr-i01', 'Why Asynchronous Updates Rescue Distributed Teams', 'B1', 'Remote Work', 3,
    [
      'When colleagues span London, Istanbul, and Toronto, scheduling a daily sixty-minute status call guarantees someone attends over breakfast while someone else sacrifices dinner.',
      'High-performing distributed teams move routine progress reporting into crisp Friday written updates. Teammates scan milestones on their own clock, leaving short live meetings strictly for decisions, blockers, and genuine debate.',
      'Not only does asynchronous writing return four calm hours of deep work each week, it also builds a searchable record so new hires onboard smoothly without booking endless catch-up calls.',
    ],
    [
      ['asynchronous', '/ˌeɪˈsɪŋ.krə.nəs/', 'adj', 'Happening at different times rather than live together.', 'Asynchronous updates let global teams work across time zones smoothly.'],
      ['blocker', '/ˈblɒk.ər/', 'noun', 'An obstacle preventing a project task from moving forward.', 'Reserve live stand-ups strictly for clearing active blockers.'],
      ['searchable', '/ˈsɜːr.tʃə.bəl/', 'adj', 'Stored in text so anyone can look it up later.', 'Written decision logs stay searchable months after a launch.'],
      ['onboard', '/ˈɒn.bɔːrd/', 'verb', 'To integrate and train a newly hired teammate.', 'Clear documentation helps new engineers onboard twice as fast.'],
    ],
    [
      ['What problem do daily status calls cause on global teams?', ['Someone always joins during meals or off-hours', 'Cameras stop working', 'Everyone speaks the same hour', 'Docs vanish'], 0, 'Paragraph 1 notes spanning time zones forces breakfast or dinner sacrifices.'],
      ['What should short live meetings be reserved for?', ['Decisions, blockers, and genuine debate', 'Reading routine checklists aloud', 'Typing silently', 'Sending invoices'], 0, 'Paragraph 2 lists decisions, blockers, and debate.'],
      ['How much deep work time can weekly async writing return?', ['About four calm hours per week', 'Ten minutes a year', 'Forty hours a day', 'Zero hours'], 0, 'Paragraph 3 cites four calm hours weekly.'],
      ['How do written updates help newly hired teammates?', ['They create a searchable record for smoother onboarding', 'They replace salaries', 'They ban questions', 'They shorten vacations'], 0, 'Paragraph 3 highlights searchable onboarding history.'],
    ],
  ],
  [
    'read-mr-i02', 'How Overnight Sleeper Trains Are Reclaiming European Routes', 'B1', 'Sustainable Travel', 3,
    [
      'For twenty years, ultra-cheap regional flights pushed classic European night trains to the edge of extinction. Yet travelers are growing weary of four-AM airport taxis, strict liquid bags, and crowded boarding gates.',
      'Modernized sleeper lines linking Vienna, Zurich, Munich, and Rome now feature quiet private couchettes, crisp linen, USB outlets, and hot morning espresso served before arrival.',
      'Stepping straight into a historic city center at eight-thirty AM saves both an airport transfer and a hotel night while slashing carbon emissions by nearly ninety percent compared with short-haul aviation.',
    ],
    [
      ['weary', '/ˈwɪə.ri/', 'adj', 'Tired and fed up after repeating something unpleasant.', 'Business travelers grew weary of dawn airport security queues.'],
      ['couchette', '/kuːˈʃet/', 'noun', 'A compact sleeper train compartment with fold-down beds.', 'We booked a quiet two-berth couchette overnight to Rome.'],
      ['short-haul', '/ˌʃɔːrt ˈhɔːl/', 'adj', 'Relating to relatively short regional airline flights.', 'Rail beats short-haul flights on routes under six hours.'],
      ['slash', '/slæʃ/', 'verb', 'To cut or reduce dramatically.', 'Overnight trains slash trip carbon emissions sharply.'],
    ],
    [
      ['Why are travelers returning to European night trains?', ['Fatigue with dawn airport commutes and security hassles', 'Airplanes stopped flying', 'Trains are always free', 'Hotels closed'], 0, 'Paragraph 1 cites 4 AM taxis, liquid bags, and crowded gates.'],
      ['Which modern comforts appear on updated sleeper lines?', ['Private couchettes, crisp linen, USB power, and morning espresso', 'Swimming pools', 'Drive-in theaters', 'Open roofs'], 0, 'Paragraph 2 enumerates those modern touches.'],
      ['What two costs can arriving downtown at 8:30 AM save?', ['An airport transfer and a hotel night', 'Passports and visas', 'Luggage and shoes', 'Lunch and dinner'], 0, 'Paragraph 3 notes saving a transfer and a hotel night.'],
      ['By roughly how much do sleeper trains cut emissions vs. short-haul flights?', ['Nearly ninety percent', 'Five percent', 'Ten percent', 'Zero percent'], 0, 'Paragraph 3 specifies nearly ninety percent.'],
    ],
  ],
  [
    'read-mr-i03', 'Why Automating Savings Beats Monthly Willpower', 'B1', 'Personal Finance', 3,
    [
      'Promising yourself to save "whatever stays left in checking on day thirty" sounds sensible on paper, yet lifestyle creep quietly absorbs spare cash through takeout lunches and impulse subscriptions.',
      'Behavioral finance offers a much calmer fix: flip the sequence. Schedule an automatic bank transfer to move ten or fifteen percent straight into a separate savings account the morning after payday.',
      'Within two billing cycles, your daily habits adjust naturally around the visible balance, allowing your emergency cushion to grow reliably without constant self-denial.',
    ],
    [
      ['lifestyle creep', '/ˈlaɪf.staɪl kriːp/', 'phrase', 'The gradual rise in everyday spending whenever spare cash sits handy.', 'Automating transfers protects savings from quiet lifestyle creep.'],
      ['sequence', '/ˈsiː.kwəns/', 'noun', 'The order in which steps happen.', 'Flipping the saving sequence removes monthly friction.'],
      ['cushion', '/ˈkʊʃ.ən/', 'noun', 'A protective reserve of cash for unexpected expenses.', 'Three months of rent creates a calm financial cushion.'],
      ['self-denial', '/ˌself.dɪˈnaɪ.əl/', 'noun', 'Constantly forcing yourself to say no to small pleasures.', 'Automatic rules beat exhausting daily self-denial.'],
    ],
    [
      ['Why does saving "whatever is left over" rarely succeed?', ['Everyday impulse spending quietly fills available checking balances', 'Banks forbid transfers', 'Paydays disappear', 'Interest turns negative'], 0, 'Paragraph 1 explains lifestyle creep absorbs spare checking funds.'],
      ['When should an automatic savings transfer trigger?', ['The morning after payday', 'On day thirty only', 'Once a year', 'Before earning money'], 0, 'Paragraph 2 recommends the morning after payday.'],
      ['How quickly do daily spending habits typically adjust?', ['Within two billing cycles', 'After ten years', 'Never', 'In one hour'], 0, 'Paragraph 3 notes within two billing cycles.'],
      ['What psychological benefit does automation bring?', ['Eliminates exhausting constant self-denial', 'Forces strict spreadsheets hourly', 'Bans all lunches', 'Raises stress'], 0, 'Paragraph 3 highlights growing a cushion without constant self-denial.'],
    ],
  ],
  [
    'read-mr-i04', 'Spotting Truncated Axes and Misleading Charts in Daily News', 'B2', 'Media Literacy', 3,
    [
      'Data graphics project instant scientific authority, yet subtle visual framing can make a modest two-percent shift look like an alarming cliff.',
      'The classic culprit is a truncated vertical axis: if a bar chart starts at ninety-four percent instead of zero, tiny differences appear visually ten times larger. Another common trick is cherry-picking start dates to conceal longer five-year cycles.',
      'Taking ten calm seconds to inspect axis labels, baseline numbers, and sample size before sharing a striking graphic protects both your judgment and your credibility.',
    ],
    [
      ['truncated', '/trʌŋˈkeɪ.tɪd/', 'adj', 'Cut short at the bottom or end, often distorting scale.', 'Always check whether a dramatic bar chart uses a truncated axis.'],
      ['culprit', '/ˈkʌl.prɪt/', 'noun', 'The main cause responsible for a problem.', 'A hidden baseline is the usual culprit behind exaggerated charts.'],
      ['cherry-pick', '/ˈtʃer.i pɪk/', 'verb', 'To selectively choose only favorable dates or facts.', 'Cherry-picking a three-week slice hides seasonal patterns.'],
      ['credibility', '/ˌkred.əˈbɪl.ə.ti/', 'noun', 'The quality of being trusted and taken seriously.', 'Verifying charts protects your professional credibility.'],
    ],
    [
      ['What visual trick makes a tiny 2% change look like a steep cliff?', ['Starting the vertical axis at 94% instead of zero', 'Using blue ink', 'Adding clear titles', 'Showing five years'], 0, 'Paragraph 2 explains truncating the vertical axis exaggerates tiny gaps.'],
      ['What does "cherry-picking start dates" hide?', ['Longer multi-year or seasonal cycles', 'Font colors', 'Author names', 'Axis labels'], 0, 'Paragraph 2 notes concealing longer five-year cycles.'],
      ['How long does a basic chart sanity check take?', ['About ten calm seconds', 'Three hours', 'One week', 'An entire course'], 0, 'Paragraph 3 specifies ten calm seconds.'],
      ['Which three details should readers inspect before sharing a chart?', ['Axis labels, baseline numbers, and sample size', 'Border thickness only', 'Website logo only', 'Number of likes'], 0, 'Paragraph 3 lists axis labels, baselines, and sample size.'],
    ],
  ],
  [
    'read-mr-i05', 'Adaptive Reuse: Turning Old Brick Factories Into Living Neighborhoods', 'B2', 'Urban Architecture', 3,
    [
      'Across former manufacturing districts, nineteenth-century brick mills and timber warehouses once stood empty waiting for demolition crews. Yet tearing down sound masonry wastes huge embodied carbon and erases street character overnight.',
      'Architects increasingly champion adaptive reuse—retaining thick load-bearing walls, soaring steel-framed windows, and exposed beams while updating insulation, solar roofs, and quiet plumbing inside.',
      'Converted into public libraries, studios, and mixed-income flats, these historic shells anchor neighborhoods with tactile warmth that generic glass towers struggle to imitate.',
    ],
    [
      ['embodied carbon', '/ɪmˈbɒd.id ˈkɑːr.bən/', 'phrase', 'Total emissions already spent manufacturing a building’s materials.', 'Saving sturdy brick walls preserves decades of embodied carbon.'],
      ['adaptive reuse', '/əˈdæp.tɪv ˌriːˈjuːs/', 'phrase', 'Redesigning an older structure for a fresh modern purpose.', 'Adaptive reuse turned the old textile mill into sunlit studios.'],
      ['load-bearing', '/ˈloʊd ˌbeər.ɪŋ/', 'adj', 'Supporting the structural weight of a building.', 'Engineers preserved every original load-bearing brick arch.'],
      ['tactile', '/ˈtæk.taɪl/', 'adj', 'Rich in physical texture you can sense and feel.', 'Weathered timber and brick bring tactile warmth to a library.'],
    ],
    [
      ['What environmental cost comes from demolishing sound brick warehouses?', ['Wasting immense embodied carbon', 'Planting too many trees', 'Lowering building heights', 'Saving steel'], 0, 'Paragraph 1 cites wasting huge embodied carbon.'],
      ['What historic elements do adaptive-reuse architects keep?', ['Load-bearing walls, tall windows, and exposed timber beams', 'Broken pipes only', 'Asphalt parking lots', 'Old factory smog'], 0, 'Paragraph 2 specifies walls, soaring windows, and beams.'],
      ['What modern upgrades go inside the preserved shell?', ['Updated insulation, solar roofs, and quiet plumbing', 'Coal boilers', 'Unheated halls', 'Open roofs'], 0, 'Paragraph 2 lists insulation, solar roofs, and plumbing.'],
      ['Why do residents gravitate toward reused industrial buildings?', ['They offer tactile warmth and street continuity', 'They forbid sunlight', 'They lack elevators', 'They are always silent'], 0, 'Paragraph 3 notes tactile warmth generic glass towers rarely match.'],
    ],
  ],
  [
    'read-mr-i06', 'Bridging Direct and Indirect Feedback Styles on Global Teams', 'B1', 'Intercultural Work', 3,
    [
      'Joining an international team quickly shows that polite communication follows very different rules across borders. Colleagues from the Netherlands or Germany often equate candid directness with respect and efficiency.',
      'Teammates raised in higher-context cultures—such as Japan, Mexico, or Turkey—frequently cushion critique with appreciation to preserve group harmony. Without shared awareness, direct peers sound abrasive while indirect peers see urgent warnings missed.',
      'The simplest safeguard is naming team norms explicitly during project kickoffs: agreeing that critique targets the work—never the person—and pairing suggestions with clear next steps.',
    ],
    [
      ['equate', '/ɪˈkweɪt/', 'verb', 'To treat two ideas as meaning the same thing.', 'Direct workplace cultures often equate blunt candor with respect.'],
      ['cushion', '/ˈkʊʃ.ən/', 'verb', 'To soften the impact of criticism gently.', 'Indirect speakers cushion critique with warm context.'],
      ['abrasive', '/əˈbreɪ.sɪv/', 'adj', 'Sounding unintentionally harsh or rough in manner.', 'Unfamiliar directness can feel abrasive to new teammates.'],
      ['explicitly', '/ɪkˈsplɪs.ɪt.li/', 'adv', 'Stated clearly and openly rather than left unspoken.', 'Naming communication norms explicitly removes needless friction.'],
    ],
    [
      ['How do direct-feedback cultures typically interpret blunt honesty?', ['As a sign of respect and efficiency', 'As personal hostility', 'As laziness', 'As shyness'], 0, 'Paragraph 1 states they equate directness with respect and efficiency.'],
      ['What risk do indirect communicators face on mixed teams?', ['Their urgent warnings may be overlooked', 'They always speak too loudly', 'They dominate meetings', 'They write no notes'], 0, 'Paragraph 2 notes urgent warnings can be missed.'],
      ['When should teams discuss communication norms explicitly?', ['During project kickoffs', 'Only after someone resigns', 'Never', 'At year-end parties'], 0, 'Paragraph 3 suggests naming norms during kickoffs.'],
      ['What core principle helps keep critique healthy?', ['Targeting the work rather than the person', 'Avoiding all critique forever', 'Sending anonymous notes', 'Banning feedback'], 0, 'Paragraph 3 highlights targeting the work plus clear next steps.'],
    ],
  ],
  [
    'read-mr-i07', 'Why Four-Day Workweek Trials Fail Without Meeting Reform', 'B2', 'Future of Work', 3,
    [
      'Headlines celebrating four-day workweek pilots have sparked wide excitement, yet early experiments reveal a stark dividing line between thriving trials and stressful failures.',
      'Simply deleting Friday while keeping forty hours of status meetings, slow sign-offs, and constant chat pings intact merely crams five days of exhaustion into four frantic ten-hour shifts.',
      'Companies sustaining real productivity gains treat the shorter week as a forcing function: halving recurring meetings, moving routine updates to crisp docs, and shielding uninterrupted morning focus blocks.',
    ],
    [
      ['stark', '/stɑːrk/', 'adj', 'Very sharp, clear, and unmistakable.', 'Results show a stark contrast between redesigned and rushed trials.'],
      ['cram', '/kræm/', 'verb', 'To force too much into a tight space or short time.', 'Cramming five days of meetings into four exhausts teams.'],
      ['forcing function', '/ˈfɔːr.sɪŋ ˌfʌŋk.ʃən/', 'phrase', 'A clear constraint that pushes people to improve habits.', 'A shorter week works best as a forcing function for clarity.'],
      ['shield', '/ʃiːld/', 'verb', 'To protect carefully from interruption.', 'Shielding morning blocks doubles deep-work output.'],
    ],
    [
      ['Why do poorly designed four-day trials backfire?', ['They cram five days of bloated meetings into four frantic days', 'Employees forget Mondays', 'Offices lose power', 'Pay doubles'], 0, 'Paragraph 2 explains deleting Friday without cutting meetings raises stress.'],
      ['What operational reforms make four-day trials succeed?', ['Halving meetings, writing crisp updates, and shielding focus blocks', 'Hiring twice as many managers', 'Working nights', 'Ending all projects'], 0, 'Paragraph 3 lists those three structural shifts.'],
      ['What does "forcing function" mean in this passage?', ['A constraint that prompts stripping away low-value habits', 'A mandatory gym workout', 'A software crash', 'A payroll cut'], 0, 'Paragraph 3 uses it for redesigning wasteful workflows.'],
      ['What is the author’s overarching conclusion?', ['Shorter weeks succeed only when underlying processes change', 'Four-day weeks always fail', 'Fridays are useless everywhere', 'Meetings never matter'], 0, 'The article ties success directly to workflow reform.'],
    ],
  ],
  [
    'read-mr-i08', 'How Walkable Streets Cultivate Everyday "Weak Social Ties"', 'B1', 'Urban Life', 3,
    [
      'When people move from car-dependent suburbs into walkable mixed-use neighborhoods, they expect to gain convenience and daily steps—yet many report an unexpected emotional lift.',
      'Sociologists attribute this shift partly to "weak social ties": brief, friendly nods with the corner greengrocer, a dog walker at the park bench, or a regular librarian. None are intimate confidants, yet together they weave a quiet sense of belonging.',
      'Designing human-scale sidewalks, shaded benches, and corner shops invites casual encounters that windshields and private driveways effortlessly erase.',
    ],
    [
      ['attribute', '/əˈtrɪb.juːt/', 'verb', 'To credit a result to a particular cause.', 'Researchers attribute stronger mood partly to casual daily ties.'],
      ['confidant', '/ˈkɒn.fɪ.dænt/', 'noun', 'A close friend with whom you share private thoughts.', 'Neighbors need not be close confidants to brighten your street.'],
      ['weave', '/wiːv/', 'verb', 'To gently link many small threads into a strong whole.', 'Small morning greetings weave a durable sense of community.'],
      ['windshield', '/ˈwɪnd.ʃiːld/', 'noun', 'The front glass window of a car.', 'Everyday street life vanishes behind a closed car windshield.'],
    ],
    [
      ['What unexpected benefit do new residents of walkable areas report?', ['A noticeable emotional lift and belonging', 'Higher gas bills', 'Longer drives', 'Fewer parks'], 0, 'Paragraphs 1–2 note an unexpected emotional lift via weak ties.'],
      ['What are "weak social ties"?', ['Brief, friendly everyday exchanges with familiar neighborhood faces', 'Broken friendships', 'Formal contracts', 'Online ads'], 0, 'Paragraph 2 defines them via greengrocers, dog walkers, and librarians.'],
      ['Which urban features encourage casual street encounters?', ['Human-scale sidewalks, shaded benches, and corner shops', 'Eight-lane expressways', 'Windowless malls', 'Private garages'], 0, 'Paragraph 3 lists sidewalks, benches, and corner shops.'],
      ['What quietly erases these brief daily greetings?', ['Car windshields and private driveways', 'Public libraries', 'Farmers markets', 'Tree canopies'], 0, 'Paragraph 3 contrasts walkable streets with windshields and driveways.'],
    ],
  ],
  [
    'read-mr-i09', 'Why Low-Cost Global Index Funds Outlast Hot Stock Picks', 'B2', 'Financial Literacy', 3,
    [
      'Financial headlines naturally gravitate toward dramatic stories—a single startup tripling overnight or a star manager calling a market turn. Yet decades of data paint a far quieter lesson for everyday savers.',
      'Even well-staffed active funds routinely trail broad market averages over fifteen-year horizons once annual management fees and trading taxes are deducted.',
      'By owning tiny slices of thousands of global enterprises through one low-cost index fund, patient savers automatically capture rising winners, cushion single-company setbacks, and let compounding work undisturbed.',
    ],
    [
      ['gravitate', '/ˈɡræv.ɪ.teɪt/', 'verb', 'To naturally be drawn toward something.', 'News headlines gravitate toward dramatic overnight winners.'],
      ['trail', '/treɪl/', 'verb', 'To fall behind or perform worse than a benchmark.', 'High-fee funds frequently trail broad market averages over time.'],
      ['deduct', '/dɪˈdʌkt/', 'verb', 'To subtract a cost or fee from a total.', 'Returns shrink sharply once annual fees are deducted.'],
      ['compounding', '/kəmˈpaʊn.dɪŋ/', 'noun', 'Earning returns on both original savings and past accumulated gains.', 'Low fees let long-term compounding accelerate undisturbed.'],
    ],
    [
      ['Why do financial headlines rarely feature quiet index investing?', ['Headlines prefer dramatic overnight stock stories', 'Index funds are illegal', 'Data is secret', 'Savers dislike gains'], 0, 'Paragraph 1 contrasts dramatic media stories with quiet data.'],
      ['What often causes active funds to trail broad averages over 15 years?', ['Annual management fees and trading taxes', 'Too many holidays', 'Lack of computers', 'Small offices'], 0, 'Paragraph 2 cites management fees and trading taxes.'],
      ['How does one global index fund manage single-company risk?', ['By spreading ownership across thousands of enterprises', 'By holding cash only', 'By predicting daily news', 'By borrowing heavily'], 0, 'Paragraph 3 explains owning tiny slices of thousands of companies.'],
      ['What quality does the passage value most for everyday investors?', ['Low-cost long-term patience', 'Hourly trading', 'Following rumors', 'Borrowing at high rates'], 0, 'Paragraph 3 emphasizes low cost and undisturbed compounding.'],
    ],
  ],
  [
    'read-mr-i10', 'How Single-Origin Coffee Roasting Transforms Flavor Chemistry', 'B1', 'Food Science', 3,
    [
      'Walk into a specialty coffee roastery and you will hear baristas talk about jasmine, toasted almond, or dark cocoa—even though zero syrups or flavorings ever touch the beans.',
      'Raw green coffee seeds hold hundreds of natural sugars and aromatic acids. During roasting, precise heat curves unlock radically different profiles: light Ethiopian roasts highlight bright citrus and floral notes, whereas medium Colombian lots develop warm caramel sweetness.',
      'Darker roasts trade delicate origin character for smoky cocoa depth and heavy body, making them steady favorites for steamed-milk lattes.',
    ],
    [
      ['aromatic', '/ˌær.əˈmæt.ɪk/', 'adj', 'Having a distinct, rich natural scent.', 'Gentle roasting preserves delicate aromatic compounds.'],
      ['profile', '/ˈproʊ.faɪl/', 'noun', 'The overall balance of flavors and texture in a food or drink.', 'Each roasting curve produces a distinct tasting profile.'],
      ['origin', '/ˈɒr.ɪ.dʒɪn/', 'noun', 'The specific country or farm where a crop was grown.', 'Light roasts preserve bright single-origin character.'],
      ['body', '/ˈbɒd.i/', 'noun', 'The rich physical weight and smoothness of a drink in the mouth.', 'Darker beans deliver velvety body through milk.'],
    ],
    [
      ['Where do citrus or cocoa notes in specialty coffee come from?', ['Natural sugars and acids transformed by heat during roasting', 'Added bottle syrups', 'Artificial powders', 'Milk flavorings'], 0, 'Paragraphs 1–2 confirm zero flavorings touch the beans.'],
      ['What flavors do lightly roasted Ethiopian beans emphasize?', ['Bright citrus and floral notes', 'Heavy smoke only', 'Salty butter', 'Burnt sugar'], 0, 'Paragraph 2 highlights bright citrus and floral notes.'],
      ['What flavor profile suits medium Colombian roasts?', ['Warm caramel sweetness', 'Sour vinegar', 'Raw grass', 'Bitter ash'], 0, 'Paragraph 2 notes warm caramel sweetness.'],
      ['Why are darker roasts popular in milk drinks?', ['Bold cocoa depth and heavy body shine through steamed milk', 'They contain no caffeine', 'They brew in cold water', 'They taste like lemon'], 0, 'Paragraph 3 explains cocoa depth and heavy body pair with milk.'],
    ],
  ],
  [
    'read-mr-i11', 'Why Build-vs-Buy Decisions Make or Break Small Software Teams', 'B2', 'Product Strategy', 3,
    [
      'When a growing company outgrows shared email inboxes, engineers often feel an understandable itch to code a tidy internal helpdesk over a single weekend.',
      'Yet initial coding represents only a sliver of software’s lifetime price tag. Within six months, support teams request role permissions, mobile alerts, spam filters, and CRM syncing—quietly siphoning engineers away from customer-facing features.',
      'Disciplined technical leaders reserve custom engineering strictly for capabilities that differentiate the business, licensing mature off-the-shelf tools for everything standard.',
    ],
    [
      ['sliver', '/ˈslɪv.ər/', 'noun', 'A very small, thin fraction of a larger whole.', 'Initial coding is only a sliver of lifetime software cost.'],
      ['siphon', '/ˈsaɪ.fən/', 'verb', 'To steadily drain away time or resources from another priority.', 'Internal tool upkeep siphons engineers off core products.'],
      ['differentiate', '/ˌdɪf.əˈren.ʃi.eɪt/', 'verb', 'To set a product noticeably apart from competitors.', 'Build custom systems only where they differentiate your brand.'],
      ['off-the-shelf', '/ˌɒf ðə ˈʃelf/', 'adj', 'Ready-made and immediately available to buy or license.', 'Off-the-shelf helpdesks deploy cleanly within days.'],
    ],
    [
      ['What temptation do engineers often feel when internal tools feel clunky?', ['Building a custom internal system from scratch', 'Deleting customer emails', 'Buying ten offices', 'Canceling support'], 0, 'Paragraph 1 notes the itch to code an internal helpdesk.'],
      ['Why is the initial weekend of coding misleading?', ['Ongoing permissions, alerts, and syncing drain engineering forever', 'Code deletes itself Monday', 'Support never uses tools', 'Servers are free'], 0, 'Paragraph 2 explains ongoing feature creep siphons engineers.'],
      ['Where should teams concentrate custom engineering?', ['Strictly on features that differentiate the core business', 'On every generic admin task', 'On building email clients', 'On billing spreadsheets'], 0, 'Paragraph 3 specifies differentiating capabilities.'],
      ['What does "off-the-shelf" mean in this passage?', ['Ready-made mature software you can license immediately', 'Dusty old hardware', 'Free open closets', 'Paper folders'], 0, 'It refers to ready-made commercial tools.'],
    ],
  ],
  [
    'read-mr-i12', 'How Unreliable Narrators Turn Readers Into Active Detectives', 'B2', 'Literature & Craft', 3,
    [
      'Opening a novel narrated by someone you cannot wholly trust transforms passive reading into lively sleuthing. Rather than taking every claim at face value, you listen closely to tiny slips in memory and tone.',
      'Masterful unreliable narrators are rarely cartoonish villains; they are recognizable humans shielding bruised pride, rationalizing small betrayals, or smoothing over painful truths.',
      'That subtle friction between how a speaker justifies events and how background characters quietly react builds irresistible suspense—and invites an immediate second reading the moment the final twist lands.',
    ],
    [
      ['sleuthing', '/ˈsluː.θɪŋ/', 'noun', 'Careful detective work searching for hidden clues.', 'Unreliable memoirs invite playful literary sleuthing.'],
      ['at face value', '/æt feɪs ˈvæl.juː/', 'phrase', 'Accepting statements literally without questioning hidden motives.', 'Never take an overly defensive narrator purely at face value.'],
      ['rationalize', '/ˈræʃ.ən.ə.laɪz/', 'verb', 'To invent reasonable-sounding excuses for questionable choices.', 'Characters often rationalize selfish acts to protect pride.'],
      ['twist', '/twɪst/', 'noun', 'A sudden surprising reveal that reframes an entire story.', 'The closing twist makes chapter one feel completely new.'],
    ],
    [
      ['How does an unreliable narrator change a reader’s role?', ['Turns them from passive spectator into active detective', 'Makes them skip chapters', 'Removes all dialogue', 'Ends suspense early'], 0, 'Paragraph 1 describes turning passive reading into sleuthing.'],
      ['What makes the finest unreliable narrators convincing?', ['They feel like recognizable humans protecting bruised pride', 'They announce they are lying on page one', 'They are cartoon monsters', 'They speak in code'], 0, 'Paragraph 2 notes recognizable human pride and rationalization.'],
      ['Where does suspense come from in such stories?', ['The gap between the narrator’s excuses and others’ quiet reactions', 'Car chases every chapter', 'Long weather reports', 'Missing page numbers'], 0, 'Paragraph 3 pinpoints that exact friction.'],
      ['What do readers often want to do right after finishing?', ['Re-read the book to spot missed early clues', 'Throw the novel away', 'Forget the ending', 'Skip chapter one'], 0, 'Paragraph 3 mentions inviting an immediate second reading.'],
    ],
  ],
  [
    'read-mr-i13', 'Why Blameless Retrospectives Build Stronger Engineering Teams', 'B2', 'Team Culture', 3,
    [
      'When a production launch slips or a customer report goes out with an outdated chart, frantic finger-pointing feels tempting—yet it guarantees teammates will hide small warnings next quarter.',
      'Mature engineering and operations teams run blameless retrospectives instead. Participants assume every colleague acted with good intentions given the information available, and ask what missing guardrail allowed a human slip to reach customers.',
      'Replacing personal blame with automated pre-send checks and calmer review buffers turns painful mistakes into durable institutional resilience.',
    ],
    [
      ['finger-pointing', '/ˈfɪŋ.ɡər ˌpɔɪn.tɪŋ/', 'noun', 'Publicly blaming individuals instead of solving root causes.', 'Finger-pointing teaches employees to conceal early risks.'],
      ['retrospective', '/ˌret.rəˈspek.tɪv/', 'noun', 'A structured team review looking back at a completed project.', 'Our Q1 retrospective surfaced two clear handoff bottlenecks.'],
      ['guardrail', '/ˈɡɑːrd.reɪl/', 'noun', 'A built-in process safeguard preventing avoidable errors.', 'Automated date checks act as a simple pre-send guardrail.'],
      ['durable', '/ˈdʊr.ə.bəl/', 'adj', 'Strong and lasting reliably over time.', 'Process improvements yield durable operational trust.'],
    ],
    [
      ['What unintended harm does blaming individuals cause?', ['Teammates hide early warning signs next quarter', 'Projects launch faster', 'Charts fix themselves', 'Meetings stop'], 0, 'Paragraph 1 warns finger-pointing pushes warnings underground.'],
      ['What core assumption opens a blameless retrospective?', ['Colleagues acted with good intentions given available context', 'Nobody made any mistake', 'Customers are wrong', 'Deadlines do not exist'], 0, 'Paragraph 2 states that exact premise.'],
      ['What question replaces "who messed up?"', ['What missing guardrail let a human slip reach customers?', 'Who worked the fewest hours?', 'Which team should be fired?', 'Why write reports?'], 0, 'Paragraph 2 highlights auditing missing guardrails.'],
      ['What concrete safeguards are mentioned in paragraph 3?', ['Automated pre-send checks and calmer review buffers', 'Longer workdays', 'Public apologies only', 'Paper memos'], 0, 'Paragraph 3 names automated checks and calmer buffers.'],
    ],
  ],
  [
    'read-mr-i14', 'How Micro-Sabbaticals Restore Creative Perspective Mid-Career', 'B1', 'Career Growth', 3,
    [
      'After six or seven years climbing relentlessly inside one industry, even capable professionals often notice their curiosity flattening into mechanical habit.',
      'More adults are negotiating structured three-to-nine-month sabbaticals rather than waiting until retirement to breathe. Far from aimless drifting, thoughtful career breaks often pair language immersion, technical reskilling, or quiet writing.',
      'Returning with fresh cross-domain perspective and renewed stamina frequently benefits employers too, lowering mid-career burnout and sparking bolder strategic ideas.',
    ],
    [
      ['relentlessly', '/rɪˈlent.ləs.li/', 'adv', 'Continuously and intensely without pausing.', 'Sprinting relentlessly for seven years dulls curiosity.'],
      ['aimless', '/ˈeɪm.ləs/', 'adj', 'Lacking clear direction or intention.', 'Structured study keeps a sabbatical purposeful rather than aimless.'],
      ['reskilling', '/ˌriːˈskɪl.ɪŋ/', 'noun', 'Learning new practical skills for evolving work.', 'She used four months off for focused data-analytics reskilling.'],
      ['stamina', '/ˈstæm.ɪ.nə/', 'noun', 'Sustained mental and physical energy over long periods.', 'Real rest restores creative stamina for the next chapter.'],
    ],
    [
      ['What often happens after six or seven nonstop years in one industry?', ['Curiosity flattens into mechanical habit', 'Skills vanish completely', 'Everyone retires at thirty', 'Salaries freeze'], 0, 'Paragraph 1 describes curiosity flattening into habit.'],
      ['How long do the structured sabbaticals described typically run?', ['Three to nine months', 'Two afternoons', 'Five years', 'One weekend'], 0, 'Paragraph 2 specifies three to nine months.'],
      ['Which purposeful activities often fill modern career breaks?', ['Language immersion, technical reskilling, or quiet writing', 'Checking office Slack hourly', 'Zero learning', 'Working double shifts'], 0, 'Paragraph 2 lists those three pursuits.'],
      ['How do employers benefit when staff return from structured breaks?', ['Lower burnout and fresher strategic ideas', 'Higher turnover', 'Slower email', 'Lost clients'], 0, 'Paragraph 3 highlights lower burnout and bolder ideas.'],
    ],
  ],
  [
    'read-mr-i15', 'Why Bilingual Code-Switching Reflects High Cognitive Control', 'B2', 'Language & Brain', 3,
    [
      'For decades, casual observers assumed that bilingual speakers who glide smoothly between two languages mid-conversation were simply forgetting words or mixing grammars carelessly.',
      'Modern psycholinguistics proved the exact opposite: natural code-switching obeys strict syntactic constraints and signals remarkable executive control. Both language networks stay active simultaneously while the brain selects the sharpest idiom for the moment.',
      'Accepting a light accent as proof of navigating multiple worlds frees adult learners to prioritize rhythm, clarity, and warmth over chasing mythical native perfection.',
    ],
    [
      ['psycholinguistics', '/ˌsaɪ.koʊ.lɪŋˈɡwɪs.tɪks/', 'noun', 'The scientific study of how the brain processes language.', 'Psycholinguistics reveals how bilingual minds manage two vocabularies.'],
      ['syntactic', '/sɪnˈtæk.tɪk/', 'adj', 'Relating to grammatical sentence structure.', 'Code-switching respects strict syntactic boundaries effortlessly.'],
      ['executive control', '/ɪɡˈzek.jʊ.tɪv kənˈtroʊl/', 'phrase', 'Mental ability to focus, filter distractions, and switch tasks cleanly.', 'Active bilingualism exercises daily executive control.'],
      ['mythical', '/ˈmɪθ.ɪ.kəl/', 'adj', 'Imaginary and unrealistic in everyday reality.', 'Chasing mythical accentless perfection often blocks fluency.'],
    ],
    [
      ['What outdated misconception did people once hold about code-switching?', ['That speakers were being sloppy or forgetting words', 'That it required ten degrees', 'That only children did it', 'That it slowed reading'], 0, 'Paragraph 1 describes the old myth of careless mixing.'],
      ['What does modern psycholinguistics show about code-switching?', ['It obeys strict grammar rules and reflects strong executive control', 'It breaks grammar randomly', 'It turns off one language', 'It hurts memory'], 0, 'Paragraph 2 highlights syntactic precision and executive control.'],
      ['How do both languages behave inside a bilingual brain?', ['Both networks stay active simultaneously', 'One switches off permanently', 'Only nouns survive', 'Grammar merges randomly'], 0, 'Paragraph 2 notes both stay active simultaneously.'],
      ['What liberating mindset does paragraph 3 offer adult learners?', ['Focus on clarity, rhythm, and warmth rather than accentless perfection', 'Never speak aloud', 'Hide your native tongue', 'Memorize only slang'], 0, 'Paragraph 3 prioritizes clarity, rhythm, and warmth.'],
    ],
  ],
  [
    'read-mr-i16', 'The Quiet Revolution of Protected Commuter-Station Bike Hubs', 'B1', 'Sustainable Mobility', 3,
    [
      'Across suburban rail corridors, surface parking lots regularly fill before seven-forty AM, forcing late drivers onto residential side streets—even though half of those commuters live less than two miles from the platform.',
      'European transit planners solved this "last-mile" riddle not by paving costly multi-story car garages, but by installing sheltered, well-lit bicycle hubs right beside ticket gates with tap-card access and air pumps.',
      'One single car parking bay holds twelve bicycles. Giving residents dry, secure bike parking doubles rail ridership effortlessly at a tiny fraction of concrete construction budgets.',
    ],
    [
      ['last-mile', '/ˌlæst ˈmaɪl/', 'adj', 'Relating to the final short leg between home and a transit station.', 'Safe bike paths solve the suburban last-mile gap cleanly.'],
      ['sheltered', '/ˈʃel.tərd/', 'adj', 'Protected from rain, snow, and wind by a roof or enclosure.', 'Sheltered bike racks keep saddles dry all winter.'],
      ['bay', '/beɪ/', 'noun', 'One marked parking space for a vehicle.', 'Twelve bicycles fit neatly inside a single car parking bay.'],
      ['ridership', '/ˈraɪ.dər.ʃɪp/', 'noun', 'The total number of passengers using a train or bus line.', 'Better bike access boosted commuter rail ridership sharply.'],
    ],
    [
      ['What surprising fact about suburban rail drivers appears in paragraph 1?', ['Half live less than two miles from the station', 'All live fifty miles away', 'None own bicycles', 'Trains run only at noon'], 0, 'Paragraph 1 notes half live under two miles away.'],
      ['What features make modern station bike hubs appealing?', ['Roofed shelter, bright lighting, card access, and air pumps', 'Paid valets only', 'Uncovered mud lots', 'Steep staircases'], 0, 'Paragraph 2 lists shelter, lighting, tap-card access, and pumps.'],
      ['How many bicycles fit inside the space of one car parking bay?', ['Twelve bicycles', 'Two bicycles', 'One bicycle', 'Fifty cars'], 0, 'Paragraph 3 states twelve bicycles per car bay.'],
      ['How do bike hubs compare financially with car garages?', ['They boost rail ridership at a tiny fraction of the cost', 'They cost ten times more', 'They lose every rider', 'They require highways'], 0, 'Paragraph 3 emphasizes a tiny fraction of concrete budgets.'],
    ],
  ],
  [
    'read-mr-i17', 'How Elevators Quietly Flipped Urban Real-Estate Prestige', 'B2', 'Urban History', 3,
    [
      'People commonly credit steel-frame construction with inventing the modern city skyline, yet steel alone would never have persuaded residents to climb twelve flights of stairs every evening.',
      'Before Elisha Otis demonstrated his fail-safe elevator brake in 1854, wealthy European households occupied grand second-floor apartments while servants and students lived beneath leaky sixth-floor attic roofs.',
      'Safe mechanical vertical mobility flipped building prestige completely upside down: suddenly top-floor penthouses commanded sunlit views, quieter air, and the highest rents on every avenue.',
    ],
    [
      ['fail-safe', '/ˈfeɪl seɪf/', 'adj', 'Engineered to lock automatically and stay safe if a cable snaps.', 'Otis’s fail-safe brake convinced the public elevators were safe.'],
      ['attic', '/ˈæt.ɪk/', 'noun', 'A small top-floor room directly under a slanted roof.', 'Before elevators, top-floor attics were the cheapest flats.'],
      ['vertical mobility', '/ˈvɜːr.tɪ.kəl moʊˈbɪl.ə.ti/', 'phrase', 'Easy up-and-down movement across tall building floors.', 'Safe vertical mobility reshaped modern city architecture.'],
      ['command', '/kəˈmænd/', 'verb', 'To reliably attract high value, respect, or price.', 'Sunlit top floors quickly began commanding top rents.'],
    ],
    [
      ['Why wasn’t steel-frame engineering alone enough to create tall cities?', ['Residents would not climb twelve flights of stairs daily', 'Steel was invisible', 'Cities had no roofs', 'Bricks disappeared'], 0, 'Paragraph 1 explains nobody wanted to climb twelve flights.'],
      ['What key invention did Elisha Otis demonstrate in 1854?', ['A fail-safe elevator brake', 'Electric streetcars', 'Glass windows', 'Concrete foundations'], 0, 'Paragraph 2 credits his fail-safe elevator brake.'],
      ['Who lived on the highest floors before elevators existed?', ['Servants and students under cheaper attic roofs', 'Wealthy bankers', 'Hotel owners', 'Mayors only'], 0, 'Paragraph 2 notes wealthy residents took the second floor while servants and students took attics.'],
      ['How did safe elevators transform top floors?', ['Turned them into coveted sunlit, quiet penthouses', 'Made them storage only', 'Banned residential use', 'Lowered their rents'], 0, 'Paragraph 3 describes flipping prestige completely upside down.'],
    ],
  ],
  [
    'read-mr-i18', 'Why Writing One-Page Decision Notes Prevents Endless Repeat Debates', 'B2', 'Workplace Craft', 3,
    [
      'Fast-moving teams frequently dismiss documentation as slow bureaucracy—until six months later, when a newly joined product lead proposes the exact experiment the team already tested and abandoned last autumn.',
      'Nobody wants sixty-page binders gathering digital dust. What high-trust teams write instead are crisp one-page "Architecture & Decision Notes" capturing three things: the options weighed, the trade-off chosen, and what fresh evidence would reverse the call.',
      'Drafting that summary takes fifteen quiet minutes at the end of a project and pays dividends every single quarter by turning tribal memory into shared clarity.',
    ],
    [
      ['bureaucracy', '/bjʊəˈrɒk.rə.si/', 'noun', 'Heavy, slow administrative paperwork and rigid procedures.', 'Short decision notes avoid slow corporate bureaucracy.'],
      ['tribal memory', '/ˈtraɪ.bəl ˈmem.ər.i/', 'phrase', 'Unwritten know-how kept only inside longtime employees’ heads.', 'Writing down trade-offs replaces fragile tribal memory.'],
      ['reverse', '/rɪˈvɜːrs/', 'verb', 'To overturn or change a prior decision.', 'Good notes state clearly what evidence would reverse a choice.'],
      ['pay dividends', '/peɪ ˈdɪv.ɪ.dendz/', 'phrase', 'To keep delivering valuable benefits long after the initial effort.', 'Fifteen minutes of clear writing pays dividends all year.'],
    ],
    [
      ['What costly waste occurs when teams skip recording past decisions?', ['New leads unknowingly repeat already-failed experiments', 'Computers overheat', 'Projects finish early', 'Staff forget passwords'], 0, 'Paragraph 1 describes repeating abandoned experiments six months later.'],
      ['How long is the recommended decision note?', ['One crisp page', 'Sixty pages', 'Ten volumes', 'Two words'], 0, 'Paragraph 2 specifies a crisp one-page note.'],
      ['Which three elements belong inside a good decision note?', ['Options weighed, chosen trade-off, and reversal criteria', 'Meeting snacks only', 'Salary lists', 'Full chat transcripts'], 0, 'Paragraph 2 enumerates those exact three items.'],
      ['How long does drafting the note take?', ['Fifteen quiet minutes', 'Three full days', 'Two months', 'Half a year'], 0, 'Paragraph 3 notes fifteen quiet minutes.'],
    ],
  ],
  [
    'read-mr-i19', 'How Slow Travel in One Neighborhood Changes What You Remember', 'B1', 'Travel Philosophy', 3,
    [
      'Rushing across five European capitals in nine days yields impressive map pins and three thousand photos, yet months later the train stations and museum queues blur into one tired smudge.',
      'Spending an entire week inside one walkable quarter of Bologna, Valencia, or Kyoto shifts travel from checklist consumption to genuine rhythm. By day three, the corner baker recognizes your order and you spot the quietest sunlit bench along the canal.',
      'Without the anxiety of "missing highlights," unplanned moments—an evening string quartet rehearsing in a courtyard, a candid chat over roasted chestnuts—become the memories that stay vivid for decades.',
    ],
    [
      ['blur', '/blɜːr/', 'verb', 'To blend together indistinctly in memory.', 'Rushed five-city trips blur together by next winter.'],
      ['quarter', '/ˈkwɔːr.tər/', 'noun', 'A distinct historic neighborhood or district inside a city.', 'We rented a bright flat in the artisan quarter for a week.'],
      ['consumption', '/kənˈsʌmp.ʃən/', 'noun', 'Using up experiences rapidly like shopping items.', 'Slow travel replaces rushed checklist consumption with presence.'],
      ['vivid', '/ˈvɪv.ɪd/', 'adj', 'Clear, bright, and sharp in memory.', 'Unplanned neighborhood evenings stay vivid for decades.'],
    ],
    [
      ['What downside comes from racing through five cities in nine days?', ['Stations and queues blur into one tired memory', 'Flights get cheaper', 'Food tastes better', 'You meet every neighbor'], 0, 'Paragraph 1 notes everything blurs into a tired smudge.'],
      ['What starts happening by day three in a single neighborhood?', ['Locals recognize you and you discover calm daily spots', 'Museums close forever', 'Trains stop', 'You feel bored instantly'], 0, 'Paragraph 2 describes the baker recognizing your order and finding quiet benches.'],
      ['What unexpected moments often become the strongest memories?', ['Unplanned courtyard music or chats over roasted chestnuts', 'Airport baggage belts', 'Standing in bus queues', 'Checking hotel bills'], 0, 'Paragraph 3 cites those unplanned neighborhood moments.'],
      ['What is the central contrast of the essay?', ['Checklist speed versus genuine local rhythm', 'Summer versus winter', 'Trains versus boats', 'Solo versus group'], 0, 'The essay contrasts fast checklists with unhurried immersion.'],
    ],
  ],
  [
    'read-mr-i20', 'Why Listening to Honest User Confusion Beats Polite Praise', 'B2', 'UX & Product', 3,
    [
      'When product makers show a shiny new prototype to colleagues or friends, polite compliments—"Looks super sleek!"—feel gratifying yet teach almost nothing about real-world friction.',
      'Seasoned usability researchers open sessions with one disarming rule: "We are testing our design, never you—honest confusion helps us ten times more than polite praise." Then they stay quiet while users try completing a real task.',
      'Watching three ordinary users hesitate over the exact same confusing button reveals more in fifteen minutes than three weeks of internal whiteboard debates.',
    ],
    [
      ['gratifying', '/ˈɡræt.ɪ.faɪ.ɪŋ/', 'adj', 'Pleasing to your pride or ego.', 'Polite praise feels gratifying yet hides real usability flaws.'],
      ['disarming', '/dɪsˈɑːr.mɪŋ/', 'adj', 'Warm and calming so tension disappears immediately.', 'A disarming opener encourages users to speak candidly.'],
      ['hesitate', '/ˈhez.ɪ.teɪt/', 'verb', 'To pause uncertainly before acting.', 'Notice every spot where first-time visitors hesitate.'],
      ['whiteboard', '/ˈwaɪt.bɔːrd/', 'noun', 'A wall board used for team brainstorming and diagrams.', 'Live user tests settle endless whiteboard arguments fast.'],
    ],
    [
      ['Why is polite feedback from friends often unhelpful for product design?', ['It feels nice yet conceals real usability friction', 'Friends speak too loudly', 'Prototypes break', 'Praise takes hours'], 0, 'Paragraph 1 notes gratifying praise teaches almost nothing.'],
      ['What disarming reassurance do UX researchers share upfront?', ['We are testing the design, never the person', 'There is a timed exam', 'Every button is broken', 'Speak only compliments'], 0, 'Paragraph 2 quotes that exact rule.'],
      ['How many ordinary users can expose major copy confusion quickly?', ['Just three users in fifteen minutes', 'Five hundred users over a year', 'Zero users', 'One executive'], 0, 'Paragraph 3 cites three users in fifteen minutes.'],
      ['What should researchers do while the user attempts the task?', ['Stay quiet and observe closely', 'Click the buttons for them', 'Defend every color', 'Interrupt constantly'], 0, 'Paragraph 2 advises staying quiet while users try real tasks.'],
    ],
  ],
  [
    'read-mr-i21', 'How Passive Shading Kept Historic Mediterranean Streets Cool', 'B2', 'Climate & Design', 3,
    [
      'Long before electric compressors existed, Mediterranean masons built entire towns engineered to outsmart forty-degree summers through geometry and thermal mass alone.',
      'Narrow lanes shaded opposite walls all afternoon, pale limewashed facades bounced harsh sunlight away, and operable timber shutters blocked solar heat before glass windows ever warmed up.',
      'Modern urban planners are rediscovering these timeless strategies—blending deciduous tree canopies, cooling courtyard fountains, and reflective pavements to drop summer street temperatures naturally.',
    ],
    [
      ['thermal mass', '/ˌθɜːr.məl ˈmæs/', 'phrase', 'Heavy stone or brick walls that absorb heat slowly and stay cool.', 'Thick limestone walls provide natural daytime thermal mass.'],
      ['limewashed', '/ˈlaɪm.wɒʃt/', 'adj', 'Coated with traditional pale white mineral paint that reflects sun.', 'Limewashed walls keep coastal villages noticeably cooler.'],
      ['operable', '/ˈɒp.ər.ə.bəl/', 'adj', 'Able to be opened, closed, or adjusted by hand.', 'Operable exterior shutters stop heat before it hits glass.'],
      ['deciduous', '/dɪˈsɪdʒ.u.əs/', 'adj', 'Trees that offer shade leaves in summer and drop them for winter sun.', 'Deciduous plane trees cool avenues in July yet admit January light.'],
    ],
    [
      ['How did historic Mediterranean towns cool streets without electricity?', ['Through shaded narrow geometry, pale walls, and timber shutters', 'Through giant fans', 'By building underground only', 'By painting roads black'], 0, 'Paragraphs 1–2 detail geometry, limewash, and shutters.'],
      ['Why do exterior shutters outperform indoor blinds against heat?', ['They block solar heat before window glass even warms up', 'They use batteries', 'They absorb rain', 'They cost nothing'], 0, 'Paragraph 2 explains blocking heat before glass warms.'],
      ['Why are deciduous street trees especially clever year-round?', ['They provide shade in summer and let sunlight through in winter', 'They never need rain', 'They stay purple', 'They block all wind'], 0, 'Glossary and paragraph 3 highlight summer shade canopies.'],
      ['What modern upgrades pair with traditional wisdom?', ['Tree canopies, courtyard fountains, and reflective pavements', 'Asphalt highways', 'Glass towers', 'Sealed alleys'], 0, 'Paragraph 3 lists canopies, fountains, and reflective pavements.'],
    ],
  ],
  [
    'read-mr-i22', 'Why Short Voice Calls Solve Written Misunderstandings Fast', 'B1', 'Communication', 3,
    [
      'Email and workplace chat shine for sharing links, numbers, and timelines, yet plain text strips away warm vocal pitch, raised eyebrows, and half-smiles.',
      'A terse three-word reply typed hurriedly between meetings—"Fine, let’s check"—can easily read as icy frustration to a tired colleague in another city, sparking four defensive follow-up paragraphs.',
      'Seasoned collaborators follow a simple four-reply rule: whenever a text thread grows slightly tense, pick up a five-minute voice call. Hearing real human warmth resets alignment in ninety seconds.',
    ],
    [
      ['terse', '/tɜːrs/', 'adj', 'Very brief in a way that can accidentally sound curt or cold.', 'A terse reply typed in haste often triggers unnecessary worry.'],
      ['defensive', '/dɪˈfen.sɪv/', 'adj', 'Reacting as though unfairly criticized or attacked.', 'Misread tone quickly sparks defensive email threads.'],
      ['strip away', '/strɪp əˈweɪ/', 'phrase', 'To remove completely.', 'Plain text strips away facial expressions and gentle humor.'],
      ['alignment', '/əˈlaɪn.mənt/', 'noun', 'Shared agreement and smooth teamwork toward the same goal.', 'A brief voice chat restores team alignment immediately.'],
    ],
    [
      ['What vital human signals does plain text strip away?', ['Vocal pitch, facial expressions, and gentle smiles', 'Dates and links', 'Spelling rules', 'Project budgets'], 0, 'Paragraph 1 names vocal pitch, eyebrows, and half-smiles.'],
      ['Why are terse replies often written?', ['Hurriedly between meetings with zero bad intent', 'Out of deep anger', 'To cancel projects', 'By mistake only'], 0, 'Paragraph 2 notes typing hurriedly between meetings.'],
      ['What is the "four-reply rule"?', ['Switch to a brief voice call if a thread turns tense', 'Never answer four emails', 'Write four pages daily', 'Delete chat apps'], 0, 'Paragraph 3 recommends a five-minute voice call when threads tense up.'],
      ['How fast can hearing genuine human warmth reset alignment?', ['Within ninety seconds', 'After three weeks', 'Never', 'Over two days'], 0, 'Paragraph 3 notes ninety seconds.'],
    ],
  ],
  [
    'read-mr-i23', 'How Buying Fewer, Well-Tailored Clothes Lowers Cost-Per-Wear', 'B1', 'Smart Consumption', 3,
    [
      'Rack after rack of ultra-cheap sweaters creates an alluring illusion of thrift, yet garments that pill, shrink, or twist after four washes quickly pile up unworn at the bottom of a drawer.',
      'Thoughtful shoppers judge value by cost-per-wear rather than sticker price. A sturdy wool coat or well-cut cotton shirt worn faithfully for six years costs pennies per outing—and looks sharper every single season.',
      'Pairing a smaller closet of natural fabrics with a friendly neighborhood tailor for crisp hems and sleeve fits turns dressing every morning into a calm, effortless routine.',
    ],
    [
      ['alluring', '/əˈlʊər.ɪŋ/', 'adj', 'Attractive and tempting on the surface.', 'Ultra-low price tags create an alluring illusion of thrift.'],
      ['pill', '/pɪl/', 'verb', 'To form tiny fuzzy balls of worn fiber on sweater fabric.', 'Cheap synthetic knits often pill after just three washes.'],
      ['cost-per-wear', '/ˌkɒst pər ˈweər/', 'phrase', 'The purchase price divided by how many times you actually wear an item.', 'Measuring cost-per-wear reveals durable shoes save money.'],
      ['hem', '/hem/', 'noun', 'The folded stitched bottom edge of trousers or a coat.', 'A ten-minute tailor hem makes ordinary trousers look bespoke.'],
    ],
    [
      ['Why are ultra-cheap synthetic sweaters often a poor bargain?', ['They pill, shrink, or lose shape after just a few washes', 'They last too long', 'They are too heavy', 'They need no washing'], 0, 'Paragraph 1 describes pilling, shrinking, and twisting quickly.'],
      ['What smarter metric do thoughtful shoppers use instead of sticker price?', ['Cost-per-wear', 'Weight in grams', 'Number of colors', 'Store size'], 0, 'Paragraph 2 introduces cost-per-wear.'],
      ['What local craftsperson helps elevate everyday clothes?', ['A neighborhood tailor', 'A bank teller', 'A software coder', 'A bus driver'], 0, 'Paragraph 3 recommends a friendly neighborhood tailor.'],
      ['How does a smaller durable wardrobe improve mornings?', ['Makes choosing clothes calm and effortless', 'Requires hourly ironing', 'Hides favorite coats', 'Costs triple'], 0, 'Paragraph 3 highlights a calm, effortless morning routine.'],
    ],
  ],
  [
    'read-mr-i24', 'Why Pre-Kickoff Checklists Cut Client Support Noise by a Third', 'B2', 'Operations', 3,
    [
      'Most onboarding headaches do not happen because software is broken; they happen because new customers log in on day one unsure which files to gather, who owns billing, or what step comes first.',
      'Forward-thinking Customer Success teams send a friendly one-page pre-kickoff checklist forty-eight hours before the first call—written in plain language with zero technical acronyms.',
      'Clients arrive prepared, week-one support tickets drop by a third, and specialists reclaim hours each week for higher-value strategic coaching.',
    ],
    [
      ['acronym', '/ˈæk.rə.nɪm/', 'noun', 'An abbreviation formed from initial letters, often confusing outsiders.', 'Cut internal acronyms from client-facing guides.'],
      ['reclaim', '/rɪˈkleɪm/', 'verb', 'To win back time or space that was previously wasted.', 'Clear checklists let teams reclaim twelve hours every week.'],
      ['onboarding', '/ˈɒn.bɔːr.dɪŋ/', 'noun', 'The process of guiding a new client smoothly through initial setup.', 'Calm onboarding sets the tone for long-term renewals.'],
      ['headache', '/ˈhed.eɪk/', 'noun', 'An annoying recurring practical problem.', 'Clear expectations eliminate preventable launch headaches.'],
    ],
    [
      ['What causes most day-one client onboarding friction?', ['Arriving unsure which files or owners are needed first', 'Broken servers every hour', 'Lack of email', 'Short contracts'], 0, 'Paragraph 1 cites unclear files, billing owners, and first steps.'],
      ['How early should teams send the one-page pre-kickoff checklist?', ['Forty-eight hours before the first call', 'Two months after launch', 'Five minutes into the call', 'Never'], 0, 'Paragraph 2 specifies forty-eight hours prior.'],
      ['What writing standard should the checklist follow?', ['Plain language with zero technical acronyms', 'Dense legal jargon', 'Twenty spreadsheets', 'Unexplained codes'], 0, 'Paragraph 2 emphasizes plain language without acronyms.'],
      ['How do specialists use the hours reclaimed from fewer week-one tickets?', ['Higher-value strategic client coaching', 'Longer coffee breaks only', 'Deleting accounts', 'Writing acronyms'], 0, 'Paragraph 3 highlights higher-value strategic coaching.'],
    ],
  ],
];

export const MERIDIAN_INTERMEDIATE_READINGS_A: ReadingPassage[] = ROWS.map(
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
