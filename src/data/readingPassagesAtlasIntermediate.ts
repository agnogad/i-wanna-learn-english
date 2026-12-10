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
    'read-at-i01', 'Why Written Pre-Reads Transform Workplace Meetings', 'B1', 'Modern Work', 4,
    [
      'Across many offices, half of every sixty-minute meeting is spent listening to one presenter recite basic background facts aloud. By the time everyone understands the issue, only ten minutes remain for actual decisions.',
      'High-clarity teams invert that pattern by circulating a concise one-page pre-read twenty-four hours in advance—or reserving the first five silent minutes of the call for everyone to read together. With shared facts already on the table, discussion starts immediately at the trade-offs that truly matter.',
      'Quieter analytical thinkers also contribute far more evenly when they can absorb numbers calmly before speaking rather than reacting on the spot.',
    ],
    [
      ['recite', '/rɪˈsaɪt/', 'verb', 'To read or repeat facts aloud mechanically from a list or slide.', 'Reciting raw tables aloud wastes precious live discussion time.'],
      ['invert', '/ɪnˈvɜːrt/', 'verb', 'To flip an order or habit completely around.', 'Short written pre-reads invert traditional slide-heavy meetings.'],
      ['trade-off', '/ˈtreɪd.ɒf/', 'noun', 'A balance struck between two desirable features that compete with each other.', 'The brief clearly compared cost and speed trade-offs.'],
      ['on the spot', '/ɒn ðə spɒt/', 'phrase', 'Immediately under live pressure without preparation time.', 'Pre-reads spare thoughtful teammates from guessing on the spot.'],
    ],
    [
      ['What common meeting problem does paragraph 1 highlight?', ['Meetings start late', 'Half the session goes to reciting basic background, leaving little time for decisions', 'Too few slides are shared', 'Video links break constantly'], 1, 'Paragraph 1 explains that reading background aloud leaves barely ten minutes for decisions.'],
      ['What can teams do if nobody had time to read a memo beforehand?', ['Cancel the project', 'Spend the first five silent minutes reading the one-page brief together', 'Double the meeting length', 'Skip writing notes'], 1, 'Paragraph 2 suggests reserving the first five silent minutes to read together.'],
      ['Who benefits particularly from reading facts before debating?', ['Only senior directors', 'Quieter analytical thinkers who prefer absorbing data before speaking', 'External vendors', 'New interns only'], 1, 'Paragraph 3 notes quieter analytical thinkers contribute more evenly.'],
      ['What is the overall payoff of concise pre-reads?', ['Longer slide decks', 'Live conversations focus directly on key trade-offs and decisions', 'Fewer written records', 'Faster typing'], 1, 'Paragraph 2 emphasizes jumping straight to meaningful trade-offs.'],
    ],
  ],
  [
    'read-at-i02', 'How Acoustic Design Shapes Café & Restaurant Comfort', 'B1', 'Design & Architecture', 4,
    [
      'Have you ever left a stylish modern restaurant feeling exhausted simply from trying to hear your friend across a small table? Minimalist interiors filled with polished concrete floors, exposed brick, and bare glass windows look crisp in photographs, yet bounce sound waves relentlessly around the room.',
      'As diners naturally raise their voices to be heard over neighboring tables, ambient noise spirals upward—a feedback loop acoustic engineers call the Lombard effect. Fortunately, quiet restaurants do not need heavy carpets or dim curtains to feel calm.',
      'Hidden acoustic wool panels beneath wooden tabletops, slatted oak ceilings, and linen seat cushions absorb harsh mid-range echoes subtly, letting guests converse at an effortless murmur.',
    ],
    [
      ['relentlessly', '/rɪˈlent.ləs.li/', 'adv', 'Continuously and without easing up.', 'Bare concrete walls bounce noise relentlessly across a room.'],
      ['ambient', '/ˈæm.bi.ənt/', 'adj', 'Relating to the surrounding background environment.', 'Warm lamps and low ambient noise invite longer conversations.'],
      ['spiral', '/ˈspaɪə.rəl/', 'verb', 'To climb or worsen rapidly in a continuous loop.', 'When everyone speaks louder, room volume spirals upward.'],
      ['murmur', '/ˈmɜːr.mər/', 'noun', 'A low, relaxed, gentle speaking voice.', 'Good acoustics let friends chat at a comfortable murmur.'],
    ],
    [
      ['Why can sleek modern restaurants feel unexpectedly exhausting?', ['Portions are small', 'Hard surfaces like concrete and glass bounce sound endlessly', 'Waiters talk too quietly', 'Lighting is always bright'], 1, 'Paragraph 1 blames hard reflective materials for constant echo.'],
      ['What is the "Lombard effect"?', ['A French cooking technique', 'Diners raising their voices over rising background noise in a feedback loop', 'A way to polish oak floors', 'A lighting standard'], 1, 'Paragraph 2 defines the upward volume spiral as the Lombard effect.'],
      ['How can designers calm noisy rooms without sacrificing modern style?', ['Banning conversation', 'Adding hidden under-table wool panels, slatted oak ceilings, and linen cushions', 'Removing all windows', 'Playing louder music'], 1, 'Paragraph 3 highlights discreet sound-absorbing materials.'],
      ['What experience do thoughtful acoustics create for guests?', ['They finish meals in ten minutes', 'They can converse easily at an unstrained voice level', 'They cannot hear staff', 'Tables sit farther apart'], 1, 'Paragraph 3 ends with conversing at an effortless murmur.'],
    ],
  ],
  [
    'read-at-i03', 'Why Bilingual Brains Excel at Mental Switching', 'B2', 'Cognitive Science', 4,
    [
      'For much of the twentieth century, educators worried that juggling two languages might confuse learners or slow vocabulary recall. Modern brain imaging has overturned that assumption completely, revealing how actively managing two linguistic systems strengthens executive attention.',
      'Whenever a bilingual speaker chooses an English idiom while quietly inhibiting the equivalent Turkish or Spanish phrase, the brain’s prefrontal cortex exercises selective focus. Over years of daily practice, that subtle mental workout makes switching between complex tasks and filtering out distractions noticeably smoother.',
      'Crucially, these cognitive benefits are not limited to childhood bilinguals—adults who study and speak a second language steadily show measurable gains in mental flexibility too.',
    ],
    [
      ['overturn', '/ˌoʊ.vərˈtɜːrn/', 'verb', 'To reverse or disprove an earlier belief or ruling.', 'Brain imaging overturned outdated myths about bilingualism.'],
      ['inhibit', '/ɪnˈhɪb.ɪt/', 'verb', 'To quietly hold back or restrain an automatic impulse.', 'Speaking English requires inhibiting direct word-for-word translation.'],
      ['selective', '/sɪˈlek.tɪv/', 'adj', 'Carefully choosing what to focus on while ignoring noise.', 'Selective attention keeps you calm in noisy international calls.'],
      ['measurable', '/ˈmeʒ.ər.ə.bəl/', 'adj', 'Clear enough to be observed and counted reliably.', 'Daily reading yields measurable gains within a single season.'],
    ],
    [
      ['What did mid-twentieth-century educators mistakenly fear about bilingualism?', ['That it made people speak too softly', 'That managing two languages would confuse learners', 'That it prevented reading music', 'That it only worked for scientists'], 1, 'Paragraph 1 notes early educators worried two languages caused confusion.'],
      ['What mental exercise occurs whenever a bilingual picks a phrase in one language?', ['Deleting the first language', 'Quietly inhibiting the equivalent phrase in the other language', 'Translating every letter slowly', 'Shutting down memory'], 1, 'Paragraph 2 explains selecting one system while inhibiting the other trains executive focus.'],
      ['Which everyday skill improves through this steady mental workout?', ['Switching between tasks and filtering distractions smoothly', 'Memorizing phone numbers backward', 'Typing with one hand', 'Sleeping fewer hours'], 0, 'Paragraph 2 highlights smoother task switching and distraction filtering.'],
      ['Do adult language learners also experience cognitive flexibility gains?', ['No, only toddlers benefit', 'Yes, steady adult study produces measurable flexibility benefits too', 'Only professional interpreters do', 'Only after twenty years'], 1, 'Paragraph 3 confirms adults gain measurable mental flexibility as well.'],
    ],
  ],
  [
    'read-at-i04', 'The Rise of Library-of-Things Sharing Hubs', 'B1', 'Sustainable Living', 4,
    [
      'An average household power drill is used for fewer than fifteen minutes over its entire lifetime, yet millions of apartments store nearly identical bulky tools, camping tents, and carpet cleaners in cramped closets.',
      'Neighborhood "Libraries of Things" offer a sensible alternative. Using a modest membership card, residents reserve a high-quality ladder, sewing machine, or portable projector online for a weekend, pick it up from a local locker, and return it clean on Monday.',
      'Sharing durable, commercial-grade equipment lowers household expenses, frees scarce apartment storage, and reduces wasteful manufacturing of cheap single-use gadgets.',
    ],
    [
      ['bulky', '/ˈbʌl.ki/', 'adj', 'Large, heavy, and awkward to store in small spaces.', 'Borrowing bulky camping gear frees an entire hall closet.'],
      ['cramped', '/kræmpt/', 'adj', 'Uncomfortably tight and lacking spare room.', 'City apartments often have cramped utility storage.'],
      ['commercial-grade', '/kəˈmɜːr.ʃəl ɡreɪd/', 'adj', 'Built much sturdier than cheap consumer versions for frequent use.', 'Shared hubs invest in durable commercial-grade tools.'],
      ['scarce', '/skers/', 'adj', 'Limited in supply; rare and valuable.', 'Storage space is scarce in historic downtown flats.'],
    ],
    [
      ['Roughly how much total lifetime use does an average home power drill get?', ['Over forty hours', 'Fewer than fifteen minutes', 'Three hours per week', 'One full month'], 1, 'Paragraph 1 cites fewer than fifteen minutes across its lifetime.'],
      ['How do residents use a Library of Things?', ['They buy discounted tools permanently', 'They reserve durable items online for a weekend and return them clean', 'They trade furniture forever', 'They hire full-time builders'], 1, 'Paragraph 2 explains weekend borrowing via lockers and simple membership.'],
      ['What quality advantage do shared hubs often offer over cheap home gadgets?', ['Brighter plastic colors', 'Sturdier, commercial-grade equipment built to last', 'Disposable parts', 'Zero instructions'], 1, 'Paragraph 3 notes hubs stock durable commercial-grade gear.'],
      ['Which three household benefits are highlighted in paragraph 3?', ['Lower expenses, freed closet space, and reduced manufacturing waste', 'Faster Wi-Fi, free coffee, and bigger balconies', 'Longer weekends, lower taxes, and free flights', 'Quieter elevators only'], 0, 'Paragraph 3 summarizes lower cost, saved space, and less waste.'],
    ],
  ],
  [
    'read-at-i05', 'How Typography Silently Signals Trust Online', 'B2', 'Digital Craft', 4,
    [
      'Users judge whether a website or digital document feels credible in under half a second—long before they read the second paragraph. Surprisingly, typography carries more of that instant verdict than flashy graphics or promotional banners.',
      'Clean hierarchy—a distinct display heading, comfortable 16-pixel body text, generous line spacing, and crisp contrast against the background—signals editorial care. Conversely, crowded columns, mismatched fonts, and faint low-contrast gray labels create immediate subconscious friction.',
      'Investing early in readable typography is rarely mere decoration; it lowers mental effort and lets readers trust your ideas from the very first line.',
    ],
    [
      ['verdict', '/ˈvɜːr.dɪkt/', 'noun', 'A firm judgment or conclusion reached quickly.', 'Clean layout shapes a reader’s first verdict in milliseconds.'],
      ['hierarchy', '/ˈhaɪə.rɑːr.ki/', 'noun', 'A clear visual ranking showing titles, subheads, and body copy at a glance.', 'Crisp typographic hierarchy guides the eye effortlessly.'],
      ['subconscious', '/ˌsʌbˈkɒn.ʃəs/', 'adj', 'Happening below conscious awareness yet still shaping feelings.', 'Poor contrast triggers subconscious reading fatigue.'],
      ['mere', '/mɪər/', 'adj', 'Used to emphasize that something is not "only" small or trivial.', 'Good spacing is never mere decoration—it is core usability.'],
    ],
    [
      ['How quickly do readers form a first impression of a site’s credibility?', ['After ten minutes', 'In under half a second', 'Only after clicking three links', 'After reading the footer'], 1, 'Paragraph 1 cites under half a second.'],
      ['Which elements define strong, trustworthy typographic hierarchy?', ['Neon gradients and rotating badges', 'Clear headings, readable 16px body text, generous line height, and crisp contrast', 'Tiny condensed gray text', 'Five different decorative fonts'], 1, 'Paragraph 2 lists clear headings, 16px body size, generous spacing, and crisp contrast.'],
      ['What happens when pages use low-contrast gray text and mismatched fonts?', ['Users stay twice as long', 'Readers experience immediate subconscious friction', 'Loading speeds double', 'Articles look shorter'], 1, 'Paragraph 2 warns clutter and faint contrast create subconscious friction.'],
      ['Why is typography described as more than decoration?', ['Because it lowers mental effort and earns reader trust immediately', 'Because fonts cost money', 'Because images are obsolete', 'Because print books vanished'], 0, 'Paragraph 3 links legibility directly to lower effort and trust.'],
    ],
  ],
  [
    'read-at-i06', 'Why Micro-Habits Outlast Dramatic New Year Resolutions', 'B1', 'Behavioral Psychology', 4,
    [
      'Every January, millions of motivated adults pledge to run ten kilometers daily, read fifty books, or study English for two straight hours every evening. By mid-February, most of those ambitious plans quietly collapse the moment a demanding workweek hits.',
      'Behavioral researchers point out that huge goals rely heavily on temporary willpower, which fades whenever you feel tired or stressed. By contrast, a "micro-habit"—such as reviewing five flashcards while your morning kettle boils or shadowing three lines before lunch—requires almost zero motivation to begin.',
      'Once the tiny cue becomes automatic, you frequently keep going for fifteen extra minutes naturally, building remarkable fluency across the year without burnout.',
    ],
    [
      ['pledge', '/pledʒ/', 'verb', 'To make a serious personal promise or commitment.', 'Many people pledge overly ambitious habits every January.'],
      ['willpower', '/ˈwɪl.paʊ.ər/', 'noun', 'Mental self-control used to force yourself through effort.', 'Systems work better when they do not depend purely on willpower.'],
      ['cue', '/kjuː/', 'noun', 'A reliable everyday trigger reminding you to start a habit.', 'Boiling the morning kettle serves as an effortless study cue.'],
      ['burnout', '/ˈbɜːrn.aʊt/', 'noun', 'Deep mental and physical exhaustion from sustained overload.', 'Gentle pacing prevents mid-semester burnout.'],
    ],
    [
      ['Why do dramatic January resolutions commonly collapse by mid-February?', ['Books run out', 'They rely on willpower that fades during stressful workweeks', 'February is too short', 'Friends discourage them'], 1, 'Paragraphs 1–2 explain ambitious goals depend on temporary willpower.'],
      ['What defines an effective micro-habit?', ['A three-hour Sunday drill', 'A tiny action tied to an everyday cue requiring almost zero willpower', 'Memorizing entire chapters', 'Buying new notebooks weekly'], 1, 'Paragraph 2 illustrates five cards while the kettle boils.'],
      ['What often happens once a tiny habit starts smoothly?', ['People stop immediately', 'They naturally continue for ten or fifteen extra minutes', 'They forget the cue', 'They switch languages'], 1, 'Paragraph 3 notes starting small often leads naturally into longer sessions.'],
      ['What is the long-term advantage of micro-habits?', ['Steady year-round progress without burnout', 'Zero need for audio', 'Instant overnight mastery', 'Skipping weekends'], 0, 'Paragraph 3 highlights steady progress without burnout.'],
    ],
  ],
  [
    'read-at-i07', 'The Quiet Revival of Independent Regional Bookshops', 'B2', 'Culture & Economy', 4,
    [
      'Twenty years ago, analysts confidently predicted that giant online warehouses would wipe out small neighborhood bookshops within a decade. Instead, independent bookshops across Britain, France, and North America have expanded steadily over the past several years.',
      'Their secret is not competing on overnight shipping speed, which no corner shop can win. Instead, thriving shops lean into human curation: handwritten staff recommendation cards, cozy evening author talks, and thoughtful local history tables where shoppers discover titles an algorithm would never surface.',
      'Readers increasingly treat independent bookshops as welcoming cultural living rooms—proof that genuine personal taste remains deeply valuable in a digital marketplace.',
    ],
    [
      ['wipe out', '/waɪp aʊt/', 'verb', 'To eliminate or destroy completely.', 'Analysts once thought online retail would wipe out local bookshops.'],
      ['curation', '/kjʊəˈreɪ.ʃən/', 'noun', 'Thoughtful human selection and arrangement of quality items.', 'Handwritten staff notes showcase warm human curation.'],
      ['surface', '/ˈsɜːr.fɪs/', 'verb', 'To bring something hidden or overlooked into view.', 'Good editors surface quiet gems that algorithms miss.'],
      ['thriving', '/ˈθraɪ.vɪŋ/', 'adj', 'Healthy, lively, and growing successfully.', 'Several thriving indie bookshops opened near university districts.'],
    ],
    [
      ['What earlier prediction about independent bookshops turned out to be wrong?', ['That books would cost nothing', 'That online warehouses would wipe them out within a decade', 'That nobody would read nonfiction', 'That shops would stop selling coffee'], 1, 'Paragraph 1 notes indie shops expanded instead of disappearing.'],
      ['Why do successful indie shops avoid competing purely on delivery speed?', ['They cannot out-ship giant warehouses, so they compete on human curation instead', 'They dislike mail', 'Customers never want fast delivery', 'They only sell antique maps'], 0, 'Paragraph 2 explains curation beats trying to mimic warehouse logistics.'],
      ['Which personal touches help shoppers discover unexpected books?', ['Flashy neon discounts', 'Handwritten staff cards, author talks, and local display tables', 'Locked display cases', 'Random bar codes'], 1, 'Paragraph 2 names handwritten cards, author talks, and local tables.'],
      ['How do many readers view their local independent bookshop today?', ['As a welcoming cultural living room', 'As a noisy warehouse', 'As a shipping center', 'As an outdated relic'], 0, 'Paragraph 3 calls them welcoming cultural living rooms.'],
    ],
  ],
  [
    'read-at-i08', 'How Geothermal District Heating Warms Whole Nordic Cities', 'B2', 'Energy & Cities', 4,
    [
      'While most European apartment buildings still rely on individual gas boilers in every basement, nearly ninety percent of homes in Reykjavik and large shares of Copenhagen stay warm through underground district heating networks.',
      'Insulated pipes carry naturally hot geothermal water—or reclaimed excess heat from data centers and waste facilities—directly beneath city streets into building heat exchangers. Residents enjoy steady, whisper-quiet warmth all winter without maintaining noisy boilers or burning fuel indoors.',
      'Some Nordic towns even route lukewarm return pipes beneath downtown sidewalks, melting winter snow automatically and keeping pedestrian lanes safe without heavy road salt.',
    ],
    [
      ['insulated', '/ˈɪn.sjʊ.leɪ.tɪd/', 'adj', 'Wrapped in protective material to prevent heat from escaping.', 'Well-insulated pipes lose barely two degrees over ten kilometers.'],
      ['reclaimed', '/rɪˈkleɪmd/', 'adj', 'Recovered and put back to useful purpose instead of wasted.', 'District grids reuse reclaimed heat from local data centers.'],
      ['whisper-quiet', '/ˈwɪs.pərˌkwaɪ.ət/', 'adj', 'Remarkably silent during operation.', 'Radiators fed by district loops run whisper-quiet.'],
      ['lukewarm', '/ˌluːkˈwɔːrm/', 'adj', 'Moderately warm, neither hot nor cold.', 'Lukewarm return water still melts icy pavement smoothly.'],
    ],
    [
      ['How does district heating differ from typical apartment heating?', ['Every flat burns coal', 'One insulated city pipe network warms many buildings without individual basement boilers', 'It relies purely on space heaters', 'It only runs in summer'], 1, 'Paragraphs 1–2 contrast shared insulated loops with individual boilers.'],
      ['Besides natural geothermal wells, what extra heat source can feed these grids?', ['Car exhaust', 'Reclaimed excess heat from data centers and facilities', 'Open fireplaces', 'Ice rinks'], 1, 'Paragraph 2 notes reclaimed heat from data centers.'],
      ['What clever use do some towns make of lukewarm return water?', ['Brewing coffee', 'Melting winter snow beneath downtown sidewalks', 'Watering indoor ferns', 'Cooling subways'], 1, 'Paragraph 3 describes snow-melting sidewalks without heavy road salt.'],
      ['What indoor comfort benefit do residents enjoy?', ['Steady, silent winter warmth without boiler maintenance', 'Lower summer air bills only', 'Free electricity', 'Hotter windows'], 0, 'Paragraph 2 highlights steady, whisper-quiet warmth with no indoor combustion.'],
    ],
  ],
  [
    'read-at-i09', 'Why Active Listening Beats Preparing Your Next Reply', 'B1', 'Communication', 4,
    [
      'In fast workplace discussions, many smart professionals listen only half-attentively because their mind is already rehearsing a clever reply. As a result, they often miss the subtle concern hiding inside a teammate’s second sentence.',
      'Active listening reverses that habit with two calm practices. First, stay fully present until the other speaker finishes, allowing a brief one-second pause before answering. Second, paraphrase their core point briefly—"So your main concern is Friday’s testing window, not the design itself?"—before offering your view.',
      'People immediately relax when they realize they have been accurately understood, cutting unnecessary debate in half.',
    ],
    [
      ['rehearse', '/rɪˈhɜːrs/', 'verb', 'To practice words silently in your head before speaking.', 'Rehearsing your reply while others talk blocks genuine listening.'],
      ['subtle', '/ˈsʌt.əl/', 'adj', 'Delicate, quiet, and easy to miss unless paying close attention.', 'Catching a subtle concern early saves days of rework.'],
      ['paraphrase', '/ˈpær.ə.freɪz/', 'verb', 'To restate someone’s idea concisely in your own words.', 'Paraphrasing confirms you truly grasped their priority.'],
      ['accurately', '/ˈæk.jʊ.rət.li/', 'adv', 'Correctly and faithfully without distortion.', 'Summarizing accurately builds instant trust in negotiations.'],
    ],
    [
      ['Why do smart teammates often miss subtle points during meetings?', ['They are too tired', 'They are busy rehearsing their own reply while the other person speaks', 'Rooms are too bright', 'Calls end too early'], 1, 'Paragraph 1 identifies rehearsing replies as the core distraction.'],
      ['What simple timing habit improves active listening?', ['Interrupting politely mid-sentence', 'Allowing a brief one-second pause after someone finishes', 'Talking twice as fast', 'Checking email simultaneously'], 1, 'Paragraph 2 advises pausing briefly after the speaker finishes.'],
      ['Why is paraphrasing someone’s concern so effective?', ['It fills extra meeting minutes', 'It verifies accurate understanding and lowers defensiveness immediately', 'It proves you speak louder', 'It replaces written notes'], 1, 'Paragraphs 2–3 show paraphrasing relaxes people and trims debate.'],
      ['What practical impact does active listening have on meetings?', ['It doubles agenda length', 'It cuts circular debate in half', 'It eliminates all questions', 'It slows projects down'], 1, 'Paragraph 3 notes it cuts unnecessary debate in half.'],
    ],
  ],
  [
    'read-at-i10', 'How Coffee Roasting Curves Create Distinct Flavor Notes', 'B2', 'Craft & Food', 4,
    [
      'Walk past a specialty roastery and you will notice bags describing washed Ethiopian beans as "bergamot and jasmine" while Brazilian roasts promise "toasted hazelnut and cocoa." Those flavors are never sprayed on afterward—they emerge naturally from elevation, soil, and the exact roasting curve.',
      'During an eleven-minute roast, green coffee seeds lose moisture, caramelize sugars, and undergo the Maillard browning reaction. Lighter roasts preserve delicate floral and citrus acidity unique to the farm, whereas medium roasts deepen chocolatey sweetness and round body.',
      'Tasting two origins side by side trains the palate rapidly—turning a rushed morning caffeine habit into a calm moment of sensory curiosity.',
    ],
    [
      ['roastery', '/ˈroʊs.tər.i/', 'noun', 'A small workshop where green coffee beans are roasted fresh.', 'The neighborhood roastery profiles fresh single-origin beans weekly.'],
      ['elevation', '/ˌel.ɪˈveɪ.ʃən/', 'noun', 'Height above sea level where crops grow.', 'High mountain elevation slows cherry ripening and deepens sweetness.'],
      ['acidity', '/əˈsɪd.ɪ.ti/', 'noun', 'Bright, crisp, lively citrus-like freshness in coffee or fruit.', 'Light East African roasts highlight crisp floral acidity.'],
      ['palate', '/ˈpæl.ət/', 'noun', 'One’s trained sense of taste and flavor nuance.', 'Side-by-side tasting sharpens your palate surprisingly quickly.'],
    ],
    [
      ['Where do flavor notes like jasmine or hazelnut in specialty coffee come from?', ['Artificial flavor syrups', 'Naturally from farm elevation, soil, and roasting curve', 'Special paper filters', 'Freezing roasted beans'], 1, 'Paragraph 1 clarifies flavors are never sprayed on; they emerge naturally.'],
      ['What happens to coffee seeds during an eleven-minute roast?', ['They absorb extra water', 'They lose moisture, caramelize sugars, and brown via the Maillard reaction', 'They freeze solid', 'They lose all aroma'], 1, 'Paragraph 2 outlines moisture loss, caramelization, and Maillard browning.'],
      ['How do light and medium roasts differ in taste?', ['Light preserves bright floral/citrus notes; medium deepens chocolatey sweetness and body', 'Light tastes burnt; medium tastes raw', 'They taste identical', 'Medium removes caffeine'], 0, 'Paragraph 2 contrasts floral/citrus light roasts with fuller chocolatey medium roasts.'],
      ['What easy activity quickly sharpens your coffee palate?', ['Adding heavy cream', 'Tasting two different origins side by side', 'Drinking boiling coffee fast', 'Skipping breakfast'], 1, 'Paragraph 3 recommends side-by-side tasting.'],
    ],
  ],
  [
    'read-at-i11', 'Why Time-Blocking Calms Busy Freelancers', 'B1', 'Productivity', 4,
    [
      'A long open to-do list with twenty unchecked items looks organized on paper, yet it often leaves freelancers hopping nervously between tiny emails and half-finished drafts all afternoon.',
      'Time-blocking replaces an endless wish list with a realistic daily map. Each morning, assign your top two demanding tasks to protected ninety-minute blocks on your calendar, batch administrative replies into one thirty-minute slot after lunch, and leave a twenty-minute buffer for surprises.',
      'Seeing exactly how many hours truly exist in a Tuesday prevents overpromising—and lets you close your laptop at six with genuine peace of mind.',
    ],
    [
      ['hop between', '/hɒp bɪˈtwiːn/', 'verb', 'To jump restlessly back and forth among tasks.', 'Hopping between inbox and slides ruins deep concentration.'],
      ['batch', '/bætʃ/', 'verb', 'To group similar small tasks together and handle them in one slot.', 'Batching invoices once a week saves hours of fragmented focus.'],
      ['overpromise', '/ˌoʊ.vərˈprɒm.ɪs/', 'verb', 'To commit to delivering more than realistic time allows.', 'Calendar blocks stop freelancers from overpromising deadlines.'],
      ['peace of mind', '/piːs əv maɪnd/', 'noun', 'Calm mental relief free from nagging worry.', 'Finishing your top two blocks brings genuine evening peace of mind.'],
    ],
    [
      ['What hidden weakness do long 20-item to-do lists have?', ['They take no ink', 'They encourage anxious task-hopping between tiny chores and unfinished work', 'They block calendar invites', 'They only work on paper'], 1, 'Paragraph 1 links open wish lists to restless task-hopping.'],
      ['How should routine administrative emails be scheduled under time-blocking?', ['Checked every three minutes', 'Batched into one focused thirty-minute slot after lunch', 'Ignored all week', 'Handled at midnight'], 1, 'Paragraph 2 suggests batching admin into one afternoon slot.'],
      ['Why is leaving a twenty-minute daily buffer smart?', ['To fill empty space', 'To absorb unexpected interruptions without derailing the day', 'To skip lunch', 'To extend meetings'], 1, 'Paragraph 2 recommends a small buffer for surprises.'],
      ['What psychological benefit arrives at six o’clock?', ['Working three extra hours', 'Closing your laptop with genuine peace of mind', 'Starting ten more chores', 'Adding fifty new list items'], 1, 'Paragraph 3 closes with calm evening closure.'],
    ],
  ],
  [
    'read-at-i12', 'How Urban Pocket Parks Lift Neighborhood Mood', 'B1', 'Cities & Wellbeing', 4,
    [
      'Not every city district has room for a vast central park, yet urban planners have discovered that tiny "pocket parks"—often no larger than two residential building lots—deliver remarkably outsized health benefits.',
      'Tucked between brick apartment blocks or converted from unused corner parking strips, pocket parks offer two shade trees, curved wooden benches, native wildflowers, and a drinking fountain. Office workers eat lunch outdoors, parents meet neighbors effortlessly, and elderly residents enjoy safe, short walks without crossing wide boulevards.',
      'Studies consistently link living within five minutes of even a modest green corner to lower blood pressure and stronger neighborhood trust.',
    ],
    [
      ['outsized', '/ˈaʊt.saɪzd/', 'adj', 'Much larger or more impactful than its small scale suggests.', 'Tiny neighborhood green spaces bring outsized calm.'],
      ['tucked between', '/tʌkt bɪˈtwiːn/', 'phrase', 'Nestled neatly in a small space between two larger structures.', 'A quiet pocket garden sits tucked between two bookshops.'],
      ['boulevard', '/ˈbuː.lə.vɑːrd/', 'noun', 'A wide main city avenue often carrying heavy traffic.', 'Local elders appreciate parks reachable without crossing busy boulevards.'],
      ['modest', '/ˈmɒd.ɪst/', 'adj', 'Small in scale yet thoughtfully crafted.', 'Even a modest green bench lowers midday stress.'],
    ],
    [
      ['Roughly how big is a typical urban pocket park?', ['Five square kilometers', 'Often no larger than two residential building lots', 'Bigger than a stadium', 'A single flowerpot'], 1, 'Paragraph 1 notes pocket parks are often the size of two building lots.'],
      ['Where are many pocket parks created?', ['On airport runways', 'Between apartment blocks or on unused corner parking strips', 'Inside subway cars', 'On highway overpasses'], 1, 'Paragraph 2 mentions unused corner strips and gaps between buildings.'],
      ['Why are pocket parks especially helpful for elderly residents?', ['They offer free transit', 'They allow safe, short walks without crossing wide avenues', 'They have indoor escalators', 'They stay open for cars'], 1, 'Paragraph 2 notes safe access without crossing wide boulevards.'],
      ['What health and social outcomes do studies link to nearby green corners?', ['Higher noise levels', 'Lower blood pressure and stronger neighborhood trust', 'Longer commutes', 'Faster traffic'], 1, 'Paragraph 3 cites lower blood pressure and stronger civic trust.'],
    ],
  ],
  [
    'read-at-i13', 'The Craft of Writing Crystal-Clear Email Subject Lines', 'B1', 'Business Writing', 4,
    [
      'Vague email subject lines such as "Quick question", "Update", or "Following up" force busy colleagues to open an entire thread just to figure out whether action is needed today or next month.',
      'A crisp, specific subject line respects the reader’s time immediately. Lead with the context and clear action—for instance, "Action needed by Thu: Approve Q3 Lisbon hotel quote" or "FYI: Updated onboarding checklist (no reply needed)."',
      'Not only do specific subject lines earn noticeably faster replies, they also make searching your archive six months later completely effortless.',
    ],
    [
      ['vague', '/veɪɡ/', 'adj', 'Unclear, imprecise, and lacking helpful detail.', 'Replace vague subject lines with exact dates and topics.'],
      ['thread', '/θred/', 'noun', 'A connected chain of email or chat replies on one topic.', 'Clear subjects keep long project threads searchable.'],
      ['FYI', '/ˌef.waɪˈaɪ/', 'phrase', 'For Your Information—signaling an update requiring no reply.', 'Tagging "FYI" spares teammates from feeling pressured to reply.'],
      ['archive', '/ˈɑːr.kaɪv/', 'noun', 'Stored past records or older emails kept for reference.', 'Descriptive titles make searching your email archive effortless.'],
    ],
    [
      ['Why are subject lines like "Quick question" frustrating for busy teams?', ['They use too many words', 'Readers cannot tell the topic, urgency, or needed action without opening', 'Email servers block them', 'They sound impolite'], 1, 'Paragraph 1 explains vague subjects hide urgency and context.'],
      ['What two elements make an email subject immediately useful?', ['Emojis and capital letters', 'Clear context plus explicit action or deadline', 'Your full job title', 'A mystery teaser'], 1, 'Paragraph 2 recommends leading with context and clear action.'],
      ['Why is adding "(no reply needed)" helpful on informational updates?', ['It stops people from reading', 'It removes pressure so colleagues can read calmly and move on', 'It deletes the email', 'It saves ink'], 1, 'Paragraph 2 illustrates calm FYI transparency.'],
      ['What secondary benefit pays off six months later?', ['Effortless searching inside your email archive', 'Smaller attachments', 'Shorter passwords', 'Automatic replies'], 0, 'Paragraph 3 highlights effortless future searching.'],
    ],
  ],
  [
    'read-at-i14', 'How Sleep Consolidates Newly Learned Vocabulary', 'B2', 'Memory & Science', 4,
    [
      'Students frequently pull late-night study marathons before an exam, sacrificing three hours of sleep to squeeze in one extra chapter. Neuroscience reveals that this trade usually backfires sharply.',
      'During deep slow-wave and REM sleep, the hippocampus replays newly encountered words, grammar patterns, and pronunciation rhythms, transferring fragile short-term traces into stable cortical networks. Without adequate sleep, nearly forty percent of freshly studied material slips away by the following afternoon.',
      'Reviewing ten flashcards gently thirty minutes before bed—and then getting a full seven to eight hours of rest—lets your sleeping brain do the heavy lifting for free.',
    ],
    [
      ['backfire', '/ˈbæk.faɪər/', 'verb', 'To produce the opposite negative result of what you intended.', 'Cutting sleep to cram almost always backfires on memory.'],
      ['consolidate', '/kənˈsɒl.ɪ.deɪt/', 'verb', 'To strengthen and lock fresh memories into durable storage.', 'Deep sleep consolidates new idioms learned that evening.'],
      ['fragile', '/ˈfrædʒ.aɪl/', 'adj', 'Delicate and easily lost or broken.', 'New vocabulary stays fragile until sleep reinforces it.'],
      ['heavy lifting', '/ˌhev.i ˈlɪf.tɪŋ/', 'noun', 'The hardest, most demanding share of a task.', 'Good sleep does the quiet heavy lifting of memory retention.'],
    ],
    [
      ['Why do late-night cramming sessions usually backfire?', ['Books get blurry', 'Sacrificing sleep prevents the brain from stabilizing newly studied words', 'Exams start too late', 'Coffee stops working'], 1, 'Paragraphs 1–2 show sleep loss undermines memory consolidation.'],
      ['What happens to fresh vocabulary during slow-wave and REM sleep?', ['It gets erased', 'The hippocampus replays and transfers it into durable long-term networks', 'It switches languages', 'It slows speech down'], 1, 'Paragraph 2 describes hippocampal replay and cortical transfer.'],
      ['Roughly how much new material can fade by next afternoon without enough sleep?', ['Five percent', 'Nearly forty percent', 'Zero percent', 'One hundred percent'], 1, 'Paragraph 2 cites nearly forty percent slipping away.'],
      ['What smart evening study routine does paragraph 3 suggest?', ['Three hours of intense drills until 2 AM', 'Ten calm flashcards thirty minutes before a full night’s sleep', 'Skipping dinner', 'Reading in total darkness'], 1, 'Paragraph 3 recommends brief pre-bed review paired with 7–8 hours of rest.'],
    ],
  ],
  [
    'read-at-i15', 'Why Modular Furniture Fits Changing Urban Homes', 'B1', 'Design & Living', 4,
    [
      'Modern city dwellers move apartments far more often than previous generations, and many single rooms now double as a daytime studio, evening dining space, and weekend guest room.',
      'Rather than buying oversized fixed sofas that barely squeeze through narrow stairwells, thoughtful homeowners increasingly choose modular shelving, extendable oak tables, and lightweight nesting stools. When a household relocates or welcomes a baby, the exact same pieces reconfigure smoothly instead of heading to the curb.',
      'Modular design blends Scandinavian practicality with lasting stewardship—buying sturdy, adaptable pieces once and enjoying them for decades.',
    ],
    [
      ['double as', '/ˈdʌb.əl æz/', 'verb', 'To serve a second useful purpose in addition to its main role.', 'Our sunlit dining table doubles as a weekday writing desk.'],
      ['stairwell', '/ˈster.wel/', 'noun', 'The vertical shaft containing stairs inside an apartment building.', 'Modular panels carry easily up narrow historic stairwells.'],
      ['reconfigure', '/ˌriː.kənˈfɪɡ.jər/', 'verb', 'To rearrange parts into a fresh layout for changing needs.', 'You can reconfigure modular shelves whenever you move flats.'],
      ['curb', '/kɜːrb/', 'noun', 'The stone edge of a sidewalk where discarded items are left.', 'Durable adaptable furniture stays in homes instead of on the curb.'],
    ],
    [
      ['What two shifts in urban living make fixed oversized furniture impractical?', ['Frequent apartment moves and single rooms serving multiple roles', 'Cheaper rent and huge halls', 'Lack of windows', 'New building paints'], 0, 'Paragraph 1 cites frequent moves and multi-purpose rooms.'],
      ['Which examples of adaptable furniture are named?', ['Heavy marble beds', 'Modular shelving, extendable oak tables, and nesting stools', 'Plastic lawn chairs', 'Built-in glass walls'], 1, 'Paragraph 2 lists modular shelves, extendable tables, and nesting stools.'],
      ['What happens to modular pieces when a family moves or grows?', ['They must be thrown out', 'They reconfigure smoothly to fit the new layout', 'They lose their finish', 'They shrink automatically'], 1, 'Paragraph 2 emphasizes effortless reconfiguration.'],
      ['What core philosophy underlies modular design?', ['Replacing trends every spring', 'Buying sturdy, adaptable craft once to enjoy for decades', 'Filling every wall', 'Avoiding wood'], 1, 'Paragraph 3 sums it up as lasting stewardship.'],
    ],
  ],
  [
    'read-at-i16', 'Navigating Feedback Across Direct and Diplomatic Cultures', 'B2', 'Global Work', 4,
    [
      'When an international team launches its first joint project, small phrasing differences can spark surprising friction. A Dutch or German engineer saying "This layout is confusing; let us simplify it" intends helpful efficiency, whereas a British colleague might soften the exact same critique into "This is an interesting start—perhaps we could simplify the top row slightly."',
      'Without cultural awareness, direct speakers sometimes misread diplomatic hedging as full approval, while diplomatic speakers feel stung by blunt honesty. Neither style is inherently superior; both aim for better work through different social codes.',
      'Smart remote teams avoid misunderstandings simply by talking openly about feedback habits on day one and summarizing agreed next steps cleanly in writing.',
    ],
    [
      ['friction', '/ˈfrɪk.ʃən/', 'noun', 'Mild tension or rubbing conflict between people or styles.', 'Naming norms early prevents unnecessary cultural friction.'],
      ['hedging', '/ˈhedʒ.ɪŋ/', 'noun', 'Softening a statement with polite words like "perhaps" or "slightly".', 'British workplace English often uses gentle hedging.'],
      ['stung', '/stʌŋ/', 'adj', 'Briefly hurt or taken aback emotionally by sharp words.', 'Softening tone prevents teammates from feeling stung unfairly.'],
      ['inherently', '/ɪnˈhɪr.ənt.li/', 'adv', 'Naturally, by its fundamental nature.', 'Neither direct nor diplomatic style is inherently better.'],
    ],
    [
      ['What causes unexpected friction between direct and diplomatic teammates?', ['Different software licenses', 'Expressing the same constructive feedback with contrasting phrasing norms', 'Time-zone math only', 'Lack of expertise'], 1, 'Paragraph 1 contrasts blunt Dutch/German phrasing with softened British hedging.'],
      ['How might a very direct speaker misread British diplomatic feedback?', ['As harsh anger', 'As full enthusiastic approval rather than a gentle request for edits', 'As total refusal', 'As a joke'], 1, 'Paragraph 2 warns direct speakers may mistake hedging for full approval.'],
      ['Which communication style does the passage claim is superior?', ['Direct honesty', 'Diplomatic softening', 'Neither—both aim for quality through different social codes', 'Avoiding feedback altogether'], 2, 'Paragraph 2 explicitly notes neither style is inherently superior.'],
      ['How do savvy remote teams prevent cross-cultural misunderstandings?', ['By banning calls', 'By discussing feedback habits openly on day one and writing clear next steps', 'By speaking only in abbreviations', 'By splitting into separate offices'], 1, 'Paragraph 3 recommends naming habits early and writing crisp action summaries.'],
    ],
  ],
  [
    'read-at-i17', 'How Citizen Science Turns Everyday Walks Into Real Data', 'B2', 'Science & Nature', 4,
    [
      'Professional ecologists cannot possibly monitor every coastal marsh, city park, and mountain meadow simultaneously. Increasingly, university labs rely on "citizen science"—inviting ordinary residents to log bird sightings, blooming dates, and insect photos through simple smartphone apps.',
      'Even modest observations become remarkably powerful when pooled across thousands of observers. Volunteer bird counts have revealed shifting autumn migration routes years earlier than isolated field teams could have confirmed alone, helping towns protect critical wetland stopovers.',
      'For participants, taking two minutes to identify a sparrow or wildflower turns an ordinary morning walk into joyful, observant curiosity.',
    ],
    [
      ['monitor', '/ˈmɒn.ɪ.tər/', 'verb', 'To observe and track changes systematically over time.', 'Volunteers help biologists monitor spring bloom dates.'],
      ['pool', '/puːl/', 'verb', 'To combine many individual contributions into one shared resource.', 'Pooling thousands of local logs creates reliable climate maps.'],
      ['migration', '/maɪˈɡreɪ.ʃən/', 'noun', 'Seasonal movement of birds or animals across regions.', 'Coastal wetlands provide vital rest stops during autumn migration.'],
      ['observant', '/əbˈzɜːr.vənt/', 'adj', 'Quick to notice quiet details around you.', 'Logging birds makes everyday walks noticeably more observant.'],
    ],
    [
      ['Why do research labs invite ordinary citizens to gather nature logs?', ['Scientists dislike walking', 'Field teams cannot monitor every park and marsh simultaneously on their own', 'Apps replace universities', 'Birds avoid researchers'], 1, 'Paragraph 1 highlights geographic scale limits for professional labs.'],
      ['What makes modest individual sightings scientifically powerful?', ['Pooling thousands of logs together reveals broad regional shifts early', 'Editing photos brightly', 'Uploading only rare animals', 'Posting anonymously'], 0, 'Paragraph 2 explains pooled data expose shifting migration patterns early.'],
      ['How have volunteer bird counts helped local policy?', ['By closing city parks', 'By guiding towns to protect vital wetland migration stopovers', 'By funding airlines', 'By changing school calendars'], 1, 'Paragraph 2 cites protecting critical wetland stopovers.'],
      ['What personal reward do volunteers experience?', ['Cash salaries', 'Everyday walks become more joyful and observant', 'Free smartphones', 'Academic degrees'], 1, 'Paragraph 3 notes heightened joy and attentive curiosity.'],
    ],
  ],
  [
    'read-at-i18', 'Why Pausing for Two Seconds Makes Presentations Stronger', 'B2', 'Public Speaking', 4,
    [
      'Nervous speakers treat silence during a presentation like an emergency, rushing to fill every gap with "um", "actually", or "so basically." Yet audience studies show that hurried delivery makes even strong arguments harder to absorb.',
      'Watch seasoned keynote speakers closely and you will notice a calmer rhythm: right after stating a key statistic or before answering a tough question, they pause comfortably for one or two full seconds. What feels like an eternity to the speaker registers as poised confidence to listeners.',
      'That brief silence gives the audience time to digest your insight—and gives you a clean breath to deliver the next sentence smoothly.',
    ],
    [
      ['seasoned', '/ˈsiː.zənd/', 'adj', 'Experienced and calm through long practice.', 'Seasoned speakers never rush past their core recommendation.'],
      ['eternity', '/ɪˈtɜːr.nə.ti/', 'noun', 'A period that feels endlessly long even when brief.', 'A two-second pause feels like an eternity only to the speaker.'],
      ['poised', '/pɔɪzd/', 'adj', 'Composed, calm, and gracefully self-assured.', 'Holding silence briefly makes you appear remarkably poised.'],
      ['digest', '/daɪˈdʒest/', 'verb', 'To absorb and reflect on new information mentally.', 'Pauses let listeners digest important figures cleanly.'],
    ],
    [
      ['What common habit do nervous presenters fall into?', ['Speaking too slowly', 'Filling every tiny gap with rushed filler words like "um" or "basically"', 'Reading from index cards', 'Taking long sips of tea'], 1, 'Paragraph 1 notes nervous speakers treat silence as an emergency.'],
      ['When do seasoned speakers deliberately pause for one or two seconds?', ['Mid-word', 'Right after a key statistic or before answering a tough question', 'Only at the very end', 'Never during Q&A'], 1, 'Paragraph 2 identifies post-statistic and pre-answer pauses.'],
      ['How does a two-second pause sound to the audience?', ['Like the speaker forgot everything', 'Like poised confidence and authority', 'Like an audio glitch', 'Like impatience'], 1, 'Paragraph 2 notes listeners interpret brief silence as poised confidence.'],
      ['What dual benefit does pausing give both sides of the room?', ['Listeners digest the insight while the speaker takes a calm breath', 'Meetings end twice as fast', 'Slides advance automatically', 'Fillers disappear forever'], 0, 'Paragraph 3 highlights comprehension for listeners and breath for the speaker.'],
    ],
  ],
  [
    'read-at-i19', 'How Open-Source Maps Guide Remote Hiking & Disaster Relief', 'B2', 'Technology & Society', 4,
    [
      'Most commuters know commercial navigation apps for driving directions and restaurant reviews, yet millions of rural footpaths, mountain water springs, and emerging-city alleyways appear in far richer detail on community-built open-source maps.',
      'Volunteers using GPS tracks and satellite imagery update trails, bicycle lanes, and wheelchair ramps continuously. During earthquakes or coastal floods, global mapping volunteers often chart damaged roads and field shelters within hours, handing humanitarian crews accurate offline maps when mobile networks fail.',
      'Open geographic data show how shared civic craftsmanship quietly solves real-world problems far outside profit-driven platforms.',
    ],
    [
      ['emerging', '/ɪˈmɜːr.dʒɪŋ/', 'adj', 'Developing rapidly and growing in size or activity.', 'Community mappers chart fast-growing emerging neighborhoods accurately.'],
      ['chart', '/tʃɑːrt/', 'verb', 'To map out routes, roads, or coastlines systematically.', 'Volunteers charted temporary relief routes within six hours.'],
      ['humanitarian', '/hjuːˌmæn.ɪˈter.i.ən/', 'adj', 'Focused on saving lives and relieving urgent human suffering.', 'Offline maps guide humanitarian medical teams safely.'],
      ['craftsmanship', '/ˈkræfts.mən.ʃɪp/', 'noun', 'Skilled, careful, dedicated work done with pride.', 'Open-source cartography reflects quiet civic craftsmanship.'],
    ],
    [
      ['Where do open-source community maps often surpass commercial driving apps?', ['In ad banners', 'In rural footpaths, springs, wheelchair ramps, and informal city lanes', 'In restaurant coupons', 'In highway tolls'], 1, 'Paragraphs 1–2 cite footpaths, springs, ramps, and emerging-city lanes.'],
      ['How do volunteers keep open maps current?', ['By guessing street names', 'Using GPS tracks and satellite imagery continuously', 'Waiting ten years for paper censuses', 'Copying phone books'], 1, 'Paragraph 2 explains GPS tracks and satellite imagery updates.'],
      ['Why are community maps invaluable after earthquakes or floods?', ['Volunteers quickly map passable roads and shelters for offline relief crews', 'They predict weather months ahead', 'They repair cell towers', 'They deliver groceries'], 0, 'Paragraph 2 highlights rapid emergency mapping when networks fail.'],
      ['What broader lesson does paragraph 3 draw from open geographic data?', ['Only paid apps work offline', 'Shared civic craftsmanship solves vital real-world needs effectively', 'Paper maps are obsolete', 'Hiking is unsafe'], 1, 'Paragraph 3 celebrates shared civic craftsmanship.'],
    ],
  ],
  [
    'read-at-i20', 'Why Explaining an Idea Out Loud Exposes Gaps Immediately', 'B1', 'Learning Science', 4,
    [
      'Reading a grammar rule twice and nodding along feels reassuring—until someone asks you to use it in conversation. Psychologists call this gap "the illusion of competence": recognizing familiar words on a page feels much easier than producing them cleanly yourself.',
      'Nobel physicist Richard Feynman championed a remarkably simple test: close your notebook and explain the concept aloud in plain English as if teaching an intelligent friend. The exact sentence where you hesitate or wave your hands reveals the precise gap you need to review.',
      'Spending three minutes explaining today’s grammar unit aloud to an empty room locks understanding in far deeper than highlighting every line in yellow.',
    ],
    [
      ['nod along', '/nɒd əˈlɒŋ/', 'verb', 'To agree passively while reading or listening without actively testing yourself.', 'Nodding along to a video feels productive yet fades fast.'],
      ['illusion', '/ɪˈluː.ʒən/', 'noun', 'A false impression that tricks you into believing something inaccurate.', 'Passive highlighting creates a comforting illusion of mastery.'],
      ['champion', '/ˈtʃæm.pi.ən/', 'verb', 'To strongly advocate and promote a valuable method.', 'Feynman championed plain-language explanations as the ultimate test.'],
      ['precise', '/prɪˈsaɪs/', 'adj', 'Exact, sharp, and clearly pinpointed.', 'Speaking aloud shows the precise rule needing one more review.'],
    ],
    [
      ['What is "the illusion of competence"?', ['Speaking too loudly', 'Confusing passive recognition on a page with genuine active mastery', 'Forgetting to buy highlighters', 'Passing every quiz effortlessly'], 1, 'Paragraph 1 defines it as mistaking recognition for active production.'],
      ['What does the Feynman method ask you to do?', ['Copy textbook paragraphs verbatim', 'Close your notes and explain the idea aloud simply as if teaching a friend', 'Read silently for three hours', 'Use complex Latin terms'], 1, 'Paragraph 2 describes plain-English spoken explanation without notes.'],
      ['What do moments of hesitation during your explanation reveal?', ['That you cannot learn', 'The exact specific gap worth reviewing for two minutes', 'That the room is noisy', 'That grammar does not matter'], 1, 'Paragraph 2 notes hesitation pinpoints the exact review gap.'],
      ['Which study method does paragraph 3 compare unfavorably with teaching aloud?', ['Shadowing native audio', 'Highlighting every line passively in yellow', 'Writing short notes', 'Taking short walks'], 1, 'Paragraph 3 contrasts active speaking with passive yellow highlighting.'],
    ],
  ],
  [
    'read-at-i21', 'How Wooden Architecture Is Returning to Modern Skylines', 'B2', 'Architecture & Climate', 4,
    [
      'For over a century, tall urban buildings meant steel frames and poured concrete—strong materials that carry a heavy carbon footprint during manufacturing. Today, engineered "mass timber" is quietly rewriting urban construction across Scandinavia, Austria, and Canada.',
      'By bonding layers of sustainably harvested spruce or pine with alternating wood grains, engineers create cross-laminated timber panels rivaling concrete in structural strength at a fraction of the weight. Because beams are precision-cut off-site, crews assemble multi-story offices quietly in months rather than years.',
      'Equally appealing is the human feel: exposed timber ceilings warm rooms acoustically and visually while locking stored carbon safely inside the building for generations.',
    ],
    [
      ['carbon footprint', '/ˈkɑːr.bən ˈfʊt.prɪnt/', 'noun', 'The total greenhouse emissions caused by making or using something.', 'Concrete and steel carry a large manufacturing carbon footprint.'],
      ['harvested', '/ˈhɑːr.vɪs.tɪd/', 'adj', 'Cut and gathered responsibly from managed forests.', 'Certified timber comes from sustainably harvested forests.'],
      ['precision-cut', '/prɪˈsɪʒ.ən kʌt/', 'adj', 'Shaped to millimeter accuracy by factory machines before delivery.', 'Precision-cut panels speed up quiet urban construction.'],
      ['rival', '/ˈraɪ.vəl/', 'verb', 'To match or equal something impressive in quality or strength.', 'Cross-laminated timber panels rival concrete in load strength.'],
    ],
    [
      ['Why are architects looking beyond pure concrete and steel for new mid-rise towers?', ['Concrete vanished', 'Steel and concrete generate heavy manufacturing carbon emissions', 'Timber costs zero money', 'Glass cannot fit concrete'], 1, 'Paragraph 1 notes the heavy carbon footprint of concrete and steel.'],
      ['How is cross-laminated timber made strong enough for tall buildings?', ['By soaking it in salt', 'By bonding wood layers with alternating grain directions', 'By painting it gray', 'By hollowing out beams'], 1, 'Paragraph 2 describes bonding alternating grain layers.'],
      ['Why do mass-timber construction sites run faster and quieter?', ['Beams are precision-cut off-site and assembled smoothly like large blocks', 'Builders work only at night', 'Buildings have no walls', 'No cranes are used'], 0, 'Paragraph 2 notes off-site precision cutting accelerates assembly.'],
      ['What indoor and climate bonus do exposed wood ceilings bring?', ['Warm acoustics and beauty plus long-term carbon storage', 'Colder winter floors', 'Louder echoes', 'Zero maintenance ever'], 0, 'Paragraph 3 highlights visual/acoustic warmth and stored carbon.'],
    ],
  ],
  [
    'read-at-i22', 'Why Clear Onboarding Guides Save Teams Weeks Every Year', 'B1', 'Operations', 4,
    [
      'When a bright new teammate joins a busy company, their first two weeks often hinge on interrupting seasoned colleagues fifty times to ask where templates live, how expenses are approved, or who reviews client drafts.',
      'Writing a concise, living onboarding handbook turns scattered oral folklore into a welcoming self-serve compass. Just five clean pages covering core tools, team communication norms, a glossary of internal acronyms, and a first-week checklist immediately lower new-hire anxiety.',
      'Asking each new teammate to update one outdated paragraph during their first month keeps the guide fresh automatically—turning onboarding into a quiet superpower.',
    ],
    [
      ['hinge on', '/hɪndʒ ɒn/', 'verb', 'To depend crucially upon a single factor.', 'Smooth first weeks hinge on clear, accessible documentation.'],
      ['folklore', '/ˈfoʊk.lɔːr/', 'noun', 'Unwritten informal knowledge passed only by word of mouth.', 'Documenting workflows turns tribal folklore into shared clarity.'],
      ['acronym', '/ˈæk.rə.nɪm/', 'noun', 'An abbreviation formed from the first letters of words (like SLA or QA).', 'An acronym glossary spares newcomers from guessing in calls.'],
      ['living document', '/ˈlɪv.ɪŋ ˈdɒk.ju.mənt/', 'noun', 'A guide updated continuously as workflows evolve.', 'Treat your team handbook as a simple living document.'],
    ],
    [
      ['What hidden bottleneck slows down new hires without written onboarding docs?', ['Lack of desks', 'Repeatedly interrupting busy peers for basic process answers', 'Too many vacation days', 'Slow printers'], 1, 'Paragraph 1 notes newcomers must interrupt veteran staff dozens of times.'],
      ['Which four items belong in a concise five-page onboarding guide?', ['Tax laws, office recipes, sports scores, and jokes', 'Core tools, communication norms, acronym glossary, and first-week checklist', 'Every email ever sent', 'Full code history'], 1, 'Paragraph 2 lists tools, norms, acronyms, and a first-week checklist.'],
      ['How can teams keep their onboarding handbook accurate without extra admin work?', ['Hiring a full-time librarian', 'Asking each new hire to refresh one outdated paragraph in month one', 'Rewriting it every five years', 'Printing hardcover editions'], 1, 'Paragraph 3 describes newcomers updating one section each.'],
      ['What emotional benefit does a clear guide provide newcomers?', ['Immediate reduction in first-week anxiety', 'Longer daily commutes', 'Fewer team lunches', 'More surprise exams'], 0, 'Paragraph 2 notes it immediately lowers new-hire anxiety.'],
    ],
  ],
  [
    'read-at-i23', 'The Return of Slow, Tactile Analog Hobbies', 'B1', 'Culture & Leisure', 4,
    [
      'Professionals who spend forty hours a week moving pixels across glass screens are increasingly spending their evenings throwing clay on pottery wheels, binding linen notebooks, baking sourdough, or tending balcony tomato boxes.',
      'Psychologists observe that digital knowledge work rarely offers a clear physical endpoint—documents stay endlessly editable and inboxes refill overnight. By contrast, hands-on craft provides unmistakable sensory feedback: you feel wood grain smooth beneath sandpaper and hold a finished ceramic bowl at the end.',
      'Stepping away from screens for two tactile hours each week refreshes creative energy far more deeply than passive evening television.',
    ],
    [
      ['tactile', '/ˈtæk.taɪl/', 'adj', 'Involving real physical touch, texture, and hands-on craft.', 'Pottery and baking offer deeply satisfying tactile focus.'],
      ['endpoint', '/ˈend.pɔɪnt/', 'noun', 'A clear finishing moment where a task is genuinely complete.', 'Physical hobbies give a clear endpoint that endless email lacks.'],
      ['grain', '/ɡreɪn/', 'noun', 'The natural fibrous pattern running through wood.', 'Always sand walnut smoothly along the direction of the grain.'],
      ['passive', '/ˈpæs.ɪv/', 'adj', 'Receiving entertainment without active physical or mental engagement.', 'Hands-on hobbies restore energy better than passive TV viewing.'],
    ],
    [
      ['Why are many digital professionals drawn to pottery, woodworking, or baking?', ['Screens are disappearing', 'Digital work lacks tangible endpoints, whereas physical crafts yield real finished objects', 'Pottery pays higher salaries', 'TV channels closed'], 1, 'Paragraph 2 contrasts endlessly editable files with tangible finished craft.'],
      ['What makes hands-on craft psychologically restorative?', ['Unmistakable physical touch and clear completion', 'Higher screen brightness', 'Checking notifications constantly', 'Working twice as fast'], 0, 'Paragraph 2 highlights sensory feedback and clear completion.'],
      ['Which examples of analog hobbies appear in paragraph 1?', ['Coding and spreadsheets', 'Pottery, bookbinding, sourdough baking, and balcony gardening', 'Online auctions', 'Stock trading'], 1, 'Paragraph 1 lists pottery, linen bookbinding, sourdough, and gardening.'],
      ['How do two weekly tactile hours compare with passive television?', ['They refresh creative energy far more deeply', 'They leave people more drained', 'They take away sleep', 'They feel identical'], 0, 'Paragraph 3 concludes tactile craft refreshes creativity far deeper.'],
    ],
  ],
  [
    'read-at-i24', 'How Context Clues Let You Read Authentic Articles Without Pausing Every Line', 'B2', 'Reading Strategy', 4,
    [
      'When intermediate learners tackle a real English magazine article, stopping to look up every unfamiliar adjective quickly turns reading into tedious dictionary work. By sentence ten, you forget the opening paragraph’s main idea.',
      'Fluent readers lean on context clues first. Notice the word’s grammatical slot, read the surrounding contrast markers ("however", "yet", "for instance"), and ask whether the tone is positive, neutral, or critical. Often an eighty-percent rough grasp is plenty to keep flowing smoothly.',
      'Save dictionary lookups only for words that appear twice or genuinely block the paragraph’s meaning—your reading speed and enjoyment will soar together.',
    ],
    [
      ['tackle', '/ˈtæk.əl/', 'verb', 'To take on a moderately challenging task with determination.', 'Context clues help you tackle real journalism confidently.'],
      ['tedious', '/ˈtiː.di.əs/', 'adj', 'Slow, repetitive, and mildly tiring.', 'Stopping for every rare adjective makes reading tedious.'],
      ['contrast marker', '/ˈkɒn.træst ˈmɑːr.kər/', 'noun', 'A signal word like "yet" or "although" showing an opposite idea follows.', 'Contrast markers often reveal an unknown word’s polarity immediately.'],
      ['soar', '/sɔːr/', 'verb', 'To rise rapidly and smoothly to a high level.', 'Reading enjoyment soars once you stop pausing on every line.'],
    ],
    [
      ['What happens when learners look up every single unfamiliar word immediately?', ['Vocabulary triples in an hour', 'Reading turns tedious and you lose track of the main argument', 'Grammar errors vanish', 'Articles get shorter'], 1, 'Paragraph 1 warns constant lookups destroy flow and comprehension.'],
      ['Which three clues help you infer an unknown word in context?', ['Font color, page count, and author photo', 'Grammatical slot, surrounding signal words, and overall tone', 'Word length only', 'Translating backwards'], 1, 'Paragraph 2 names grammatical slot, contrast markers, and tone.'],
      ['When SHOULD you actually check a dictionary during reading?', ['Before starting the title', 'When a word repeats twice or truly blocks the core meaning', 'On every single noun', 'Never under any circumstances'], 1, 'Paragraph 3 advises looking up repeated or meaning-blocking words only.'],
      ['What dual reward comes from trusting context first?', ['Faster reading speed and noticeably greater enjoyment', 'Shorter articles', 'Zero unknown words ever', 'Skipping glossaries'], 0, 'Paragraph 3 concludes speed and enjoyment soar together.'],
    ],
  ],
];

export const ATLAS_INTERMEDIATE_READINGS: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'intermediate',
    cefr,
    topic,
    readTimeMin,
    paragraphs,
    glossary: glossary.map(([term, ipa, pos, definition, example]) => ({
      term,
      ipa,
      pos,
      definition,
      example,
    })),
    questions: questions.map(([prompt, options, answerIndex, explanation], idx) => ({
      id: `${id}-q${idx + 1}`,
      prompt,
      options,
      answerIndex,
      explanation,
    })),
  }),
);
