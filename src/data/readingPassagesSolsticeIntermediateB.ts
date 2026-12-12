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
    'read-sol-i25', 'Why Urban Trees Outperform Mechanical Shades in Summer Plazas', 'B1', 'Urban Ecology', 3,
    [
      'Fabric awnings and corrugated metal roofs block direct noon glare, yet walking beneath a mature plane tree or oak on a thirty-six-degree afternoon feels dramatically cooler than standing under canvas.',
      'Living leaves do far more than cast shadows: through transpiration, every healthy mature street tree releases hundreds of liters of microscopic water vapor daily, actively pulling heat out of surrounding air much like a silent natural evaporative cooler.',
      'Municipalities that plant deep soil trenches along avenues discover that mature tree canopies slash asphalt wear, calm neighborhood traffic speeds, and trim nearby home cooling bills year after year.',
    ],
    [
      ['transpiration', '/ˌtræn.spəˈreɪ.ʃən/', 'noun', 'The natural release of cooling water vapor through plant leaves.', 'Leaf transpiration makes shaded parks feel dramatically cooler than steel roofs.'],
      ['canopy', '/ˈkæn.ə.pi/', 'noun', 'The overarching leafy ceiling formed by tall mature tree branches.', 'An unbroken street canopy shields summer pedestrians from intense UV heat.'],
      ['trench', '/trentʃ/', 'noun', 'A long engineered underground soil channel giving urban tree roots room to thrive.', 'Deep soil trenches help sidewalk trees grow tall without cracking pavement.'],
      ['slash', '/slæʃ/', 'verb', 'To cut down costs, heat, or damage sharply.', 'Mature avenue shade can slash summer road surface wear cleanly.'],
    ],
    [
      ['Why does standing under a mature tree feel cooler than standing under a fabric awning?', ['Living leaves actively cool air through water-vapor transpiration', 'Trees blow cold wind', 'Awnings trap snow', 'Leaves reflect rain'], 0, 'Paragraph 2 explains transpiration actively pulls heat out of surrounding air.'],
      ['What underground feature helps city street trees grow large and healthy?', ['Concrete collars', 'Deep engineered soil trenches', 'Plastic pipes', 'Salt gravel'], 1, 'Paragraph 3 notes municipalities plant deep soil trenches along avenues.'],
      ['Which unexpected road benefit do tree canopies provide?', ['Faster racing speeds', 'Brighter headlights', 'Slashing asphalt wear and calming traffic speeds', 'Eliminating crosswalks'], 2, 'Paragraph 3 mentions slashing asphalt wear and calming traffic speeds.'],
      ['Roughly how much water vapor does a healthy mature tree release daily?', ['Two tablespoons', 'One small cup', 'Five liters', 'Hundreds of liters'], 3, 'Paragraph 2 notes hundreds of liters of microscopic water vapor daily.'],
    ],
  ],
  [
    'read-sol-i26', 'How Reading Nonfiction Aloud Improves Presentation Clarity', 'B1', 'Public Speaking', 3,
    [
      'Many capable professionals draft thoughtful quarterly proposals on screen, only to trip over breathless forty-word sentences the moment they stand before real clients.',
      'Before finalizing any important deck or speech, try reading every spoken paragraph aloud at normal conversation speed. Ears catch clumsy tongue-twisters, bloated subordinate clauses, and robotic jargon immediately where tired eyes skim straight past them.',
      'Trimmer sentences with vivid everyday verbs sound effortless in the conference room and keep listeners engaged straight through your closing recommendation.',
    ],
    [
      ['trip over', '/trɪp ˈoʊ.vər/', 'phrase', 'To stumble awkwardly while trying to pronounce a clumsy phrase.', 'Rehearsing aloud reveals tangled phrases you might trip over live.'],
      ['bloated', '/ˈbloʊ.tɪd/', 'adj', 'Unnecessarily long and packed with filler words.', 'Cut bloated forty-word sentences into crisp spoken lines.'],
      ['jargon', '/ˈdʒɑːr.ɡən/', 'noun', 'Heavy insider technical wording that feels stiff to outside listeners.', 'Plain verbs outperform heavy corporate jargon in client talks.'],
      ['trimmer', '/ˈtrɪm.ər/', 'adj', 'Leaner, crisper, and tighter without wasted words.', 'Trimmer phrasing keeps audiences attentive from start to finish.'],
    ],
    [
      ['What hidden weakness in written proposals shows up instantly when read aloud?', ['Breathless long sentences, tongue-twisters, and stiff jargon', 'Font colors', 'Page numbers', 'Chart margins'], 0, 'Paragraphs 1 and 2 highlight breathless sentences, clumsy tongue-twisters, and robotic jargon.'],
      ['Why do eyes often miss clumsy wording that ears catch right away?', ['Ears hear awkward breath and cadence while tired eyes skim past text', 'Monitors blur ink', 'Speakers talk too loud', 'Glasses distort lines'], 1, 'Paragraph 2 notes ears catch clumsy phrasing where tired eyes skim straight past.'],
      ['What speaking speed does paragraph 2 suggest during rehearsal?', ['Double speed', 'Slow whisper', 'Normal conversation speed', 'Half speed'], 2, 'Paragraph 2 specifies normal conversation speed.'],
      ['What keeps listeners engaged straight through a closing recommendation?', ['Dense footnotes', 'Sixty extra slides', 'Formal Latin idioms', 'Trimmer sentences anchored in vivid everyday verbs'], 3, 'Paragraph 3 credits trimmer sentences with vivid everyday verbs.'],
    ],
  ],
  [
    'read-sol-i27', 'The Quiet Renaissance of Neighborhood Board Game Cafés', 'B1', 'Modern Leisure', 3,
    [
      'In a decade dominated by solo smartphone feeds and distant online chats, cozy board game cafés have popped up across university districts and family neighborhoods from Montreal to Seoul.',
      'For a modest table fee, groups of friends browse walls lined with six hundred modern strategy, cooperative, and quick word games — from clever train-route builders to mystery deduction puzzles. Friendly game stewards explain tricky rules in three minutes so nobody has to wrestle with twenty-page manuals.',
      'Over hot spiced cider and shared bowls of popcorn, three hours vanish in genuine face-to-face laughter without anyone checking a single notification.',
    ],
    [
      ['steward', '/ˈstjuː.ərd/', 'noun', 'A knowledgeable café host who recommends games and teaches rules smoothly.', 'The game steward taught us the scoring rules in two clear minutes.'],
      ['deduction', '/dɪˈdʌk.ʃən/', 'noun', 'Solving a puzzle logically by piecing together subtle clues.', 'Cooperative mystery deduction games are lively hits for mixed groups.'],
      ['wrestle', '/ˈres.əl/', 'verb', 'To struggle frustratingly with something dense or confusing.', 'Nobody wants to wrestle with a tiny-print instruction booklet on Friday night.'],
      ['cooperative', '/koʊˈɒp.ər.ə.tɪv/', 'adj', 'Designed so all players team up together rather than competing against each other.', 'Cooperative board games welcome shy newcomers effortlessly.'],
    ],
    [
      ['What common frustration do friendly café game stewards solve for visitors?', ['Explaining tricky rules cleanly in minutes instead of reading long manuals', 'Serving cold coffee', 'Fixing broken chairs', 'Finding street parking'], 0, 'Paragraph 2 notes stewards explain rules in three minutes so nobody wrestles with manuals.'],
      ['Roughly how many titles line the walls of a well-stocked board game café?', ['Ten classics', 'Six hundred modern strategy, cooperative, and word games', 'Two dozen', 'Fifty'], 1, 'Paragraph 2 mentions walls lined with six hundred modern games.'],
      ['Which two cities are mentioned as showing this café trend?', ['Paris and Athens', 'Cairo and Lima', 'Montreal and Seoul', 'Oslo and Bern'], 2, 'Paragraph 1 mentions Montreal to Seoul.'],
      ['What modern habit naturally disappears during a lively three-hour session?', ['Ordering cider', 'Talking with friends', 'Rolling dice', 'Checking phone notifications constantly'], 3, 'Paragraph 3 notes three hours pass without anyone checking notifications.'],
    ],
  ],
  [
    'read-sol-i28', 'Why Historic Stone Bridges Often Outlast Modern Concrete Spans', 'B2', 'Civil Engineering', 3,
    [
      'Roman stone viaducts and medieval arched river bridges still carry pedestrians — and occasionally farm tractors — smoothly across rivers after eight hundred winters, whereas many mid-twentieth-century reinforced concrete bridges require major structural overhauls within fifty years.',
      'The difference comes down to compression versus hidden rust. Dressed stone arches press tightly together under weight, growing even steadier when loaded, while buried steel rebar inside modern concrete eventually expands and cracks surrounding mortar once winter road salt seeps inside.',
      'Modern bridge engineers now blend both lessons: pairing corrosion-resistant stainless or basalt bars with durable lime-rich mixes built for century-plus lifespans.',
    ],
    [
      ['viaduct', '/ˈvaɪ.ə.dʌkt/', 'noun', 'A tall multi-arched bridge carrying a road or aqueduct across a valley.', 'Ancient stone viaducts still frame sunlit valleys across southern Europe.'],
      ['compression', '/kəmˈpreʃ.ən/', 'noun', 'Inward pressing force that pushes arch stones firmly together.', 'Masonry arches rely on natural compression rather than steel tension.'],
      ['rebar', '/ˈriː.bɑːr/', 'noun', 'Steel reinforcing rods embedded inside poured concrete structures.', 'Rusted rebar expands quietly and splits older highway bridge decks.'],
      ['overhaul', '/ˈoʊ.vər.hɔːl/', 'noun', 'Major thorough repair or rebuilding of an aging structure.', 'Many 1960s highway spans now require costly structural overhauls.'],
    ],
    [
      ['Why do arched stone bridges stay remarkably stable under heavy loads?', ['Compression presses dressed stones even tighter together', 'Steel glue binds them', 'Water hardens wood', 'They never get snow'], 0, 'Paragraph 2 explains stone arches press tightly together under compression.'],
      ['What hidden enemy shortens the life of many 1960s reinforced concrete bridges?', ['Loud footsteps', 'Buried steel rebar rusting and expanding when road salt seeps in', 'Bright sunshine', 'Dry summer air'], 1, 'Paragraph 2 explains winter road salt seeps in and rusts steel rebar, cracking mortar.'],
      ['How long can medieval arched stone spans often endure?', ['Fifty years', 'Twenty winters', 'Eight hundred winters or more', 'Ten summers'], 2, 'Paragraph 1 notes carrying traffic after eight hundred winters.'],
      ['What modern material upgrades are engineers adopting today?', ['Untreated iron nails', 'Thin plastic coats', 'Soft clay bricks', 'Corrosion-resistant stainless or basalt bars with lime-rich mixes'], 3, 'Paragraph 3 highlights stainless or basalt bars with durable lime-rich mixes.'],
    ],
  ],
  [
    'read-sol-i29', 'How Listening to Ambient Soundscapes Helps Deep Concentration', 'B1', 'Focus & Audio', 3,
    [
      'Working inside a bustling open-plan office or beside loud street construction makes finishing detailed reading almost impossible. Yet putting on catchy vocal pop music frequently steals away the exact verbal attention needed to write clean sentences.',
      'Acoustic psychologists find that steady non-vocal soundscapes — gentle rain on wooden eaves, soft distant coffeehouse murmur, or warm brown noise — work far better. They mask jarring sudden spikes like slamming doors without competing against your inner reading voice.',
      'Even setting a consistent thirty-minute rain track each morning trains your focus gently to settle into deep work within moments.',
    ],
    [
      ['soundscape', '/ˈsaʊnd.skeɪp/', 'noun', 'A continuous natural or ambient background audio atmosphere.', 'A gentle cedar-forest soundscape helped him write calmly on the train.'],
      ['jarring', '/ˈdʒɑːr.ɪŋ/', 'adj', 'Sudden, sharp, and disruptive to calm focus.', 'Soft ambient audio masks jarring sirens and slamming hallway doors.'],
      ['eaves', '/iːvz/', 'noun', 'The overhanging lower edges of a sloping roof.', 'Steady rain tapping softly on wooden eaves soothes busy minds.'],
      ['mask', '/mæsk/', 'verb', 'To cover up distracting sharp noises with a smooth gentle hum.', 'Warm brown noise masks sudden office chatter effectively.'],
    ],
    [
      ['Why does catchy vocal pop music often hurt detailed writing or reading?', ['Lyrics compete directly with your inner verbal attention', 'Headphones overheat', 'Songs are too quiet', 'Files drain storage'], 0, 'Paragraph 1 notes vocal pop steals the verbal attention needed for clean writing.'],
      ['How do gentle non-vocal soundscapes protect concentration in noisy offices?', ['They mute every ear', 'They mask jarring sudden noise spikes without competing with words', 'They speed up reading', 'They warn coworkers'], 1, 'Paragraph 2 explains they mask jarring spikes without competing with your inner voice.'],
      ['Which three ambient audio examples are given in paragraph 2?', ['Sirens, drums, and podcasts', 'Radio news, jazz vocals, and alarms', 'Rain on eaves, distant coffeehouse murmur, and warm brown noise', 'Loud applause only'], 2, 'Paragraph 2 lists rain on eaves, coffeehouse murmur, and warm brown noise.'],
      ['How does using the same thirty-minute morning track build long-term ease?', ['It lowers office rent', 'It improves speaker bass', 'It saves bandwidth', 'It conditions your focus to settle into deep work within moments'], 3, 'Paragraph 3 notes training focus to settle in within moments.'],
    ],
  ],
  [
    'read-sol-i30', 'Why Slow Ferry Islands Reward Travelers Who Skip Packed Schedules', 'B1', 'Slow Travel', 3,
    [
      'High-speed holiday itineraries often cram four historic capitals into six breathless days, leaving travelers returning home exhausted with three thousand photos and barely one genuine conversation.',
      'Taking a slow passenger boat to a single small Aegean, Scottish, or Japanese coastal island turns travel upside down. With just one winding village lane, two family-run bakeries, and three quiet coves, there is no frantic checklist to chase.',
      'By day three, the bakery owner recognizes your favorite morning loaf, tides set your afternoon schedule, and true rest finally catches up with you.',
    ],
    [
      ['itinerary', '/aɪˈtɪn.ə.rer.i/', 'noun', 'A tightly scheduled list of stops and activities on a trip.', 'Dropping a rigid itinerary opened space for spontaneous cove swims.'],
      ['cram', '/kræm/', 'verb', 'To pack too many destinations tightly into too few days.', 'Cramming four capitals into one week leaves travelers worn out.'],
      ['cove', '/koʊv/', 'noun', 'A small sheltered curve of rocky beach along a quiet coast.', 'We spent a peaceful afternoon reading beside a turquoise stone cove.'],
      ['tide', '/taɪd/', 'noun', 'The slow, rhythmic rise and fall of coastal sea water.', 'Island life moves smoothly to ferry horns and ocean tides.'],
    ],
    [
      ['What common flaw plagues breathless six-day multi-capital trips?', ['Travelers return exhausted with almost no genuine local connection', 'Flights are cancelled', 'Museums close', 'Suitcases vanish'], 0, 'Paragraph 1 notes travelers return exhausted with barely one genuine conversation.'],
      ['Which three island regions are cited in paragraph 2?', ['Caribbean, Arctic, and desert', 'Aegean, Scottish, and Japanese coastal islands', 'Alpine lakes only', 'River barges'], 1, 'Paragraph 2 mentions Aegean, Scottish, and Japanese coastal islands.'],
      ['What pleasant milestone happens around day three on a small island?', ['Ferries stop running', 'Prices double', 'The local bakery owner recognizes your favorite morning loaf', 'Weather turns cold'], 2, 'Paragraph 3 notes the bakery owner recognizes your favorite loaf by day three.'],
      ['What natural rhythm replaces a frantic sightseeing checklist?', ['Alarm clocks', 'Train timetables', 'Hotel surveys', 'Harbor tides and relaxed village pace'], 3, 'Paragraph 3 says tides set your afternoon schedule so true rest catches up.'],
    ],
  ],
  [
    'read-sol-i31', 'How Community Seed Libraries Preserve Rare Regional Vegetables', 'B2', 'Biodiversity', 3,
    [
      'Supermarket produce aisles stock barely a handful of commercial tomato and pepper varieties bred primarily to survive three-thousand-kilometer refrigerated trucks without bruising.',
      'Inside public libraries across Canada, Italy, and New Zealand, vintage wooden card catalogs have been playfully reborn as "seed libraries." Home gardeners check out free packets of drought-hardy mountain beans, striped squash, and sweet purple basil in spring — then dry and return fresh seeds from their strongest autumn plants.',
      'Every shared envelope safeguards local flavor diversity and helps regional crops adapt gently to warmer, drier summers.',
    ],
    [
      ['commercial', '/kəˈmɜːr.ʃəl/', 'adj', 'Bred mainly for mass shipping, uniform look, and long shelf life.', 'Commercial tomatoes prioritize firm transport skins over deep summer flavor.'],
      ['drought-hardy', '/draʊt ˈhɑːr.di/', 'adj', 'Naturally tough and productive even during dry low-rain seasons.', 'Mountain seed banks preserve drought-hardy heirloom beans.'],
      ['safeguard', '/ˈseɪf.ɡɑːrd/', 'verb', 'To protect carefully so valuable heritage is never lost.', 'Neighborhood seed swaps safeguard rare regional varieties.'],
      ['card catalog', '/kɑːrd ˈkæt.ə.lɒɡ/', 'phrase', 'An old-fashioned wooden cabinet of tiny drawers once used to index books.', 'Repurposed oak card catalogs now store hundreds of labeled seed envelopes.'],
    ],
    [
      ['Why do supermarkets stock only a narrow handful of vegetable varieties?', ['Commercial crops are bred primarily to ship long distances without bruising', 'Farmers dislike flavor', 'Seeds cost thousands', 'Trucks carry no greens'], 0, 'Paragraph 1 notes commercial varieties are bred to survive long refrigerated transport.'],
      ['What charming library furniture often houses local seed packets?', ['Metal lockers', 'Repurposed vintage wooden card catalogs', 'Plastic carts', 'Glass display cases'], 1, 'Paragraph 2 mentions vintage wooden card catalogs reborn as seed libraries.'],
      ['What friendly favor are gardeners invited to do in autumn?', ['Pay library fines', 'Buy new tools', 'Dry and return fresh seeds from their strongest healthy plants', 'Deliver baked pies'], 2, 'Paragraph 2 explains returning fresh dried seeds from autumn harvests.'],
      ['Which ecological benefit besides great taste does paragraph 3 highlight?', ['Faster shipping', 'Shorter winters', 'Uniform shapes', 'Helping regional crops adapt to warmer, drier summers'], 3, 'Paragraph 3 notes helping regional crops adapt gently to warmer, drier summers.'],
    ],
  ],
  [
    'read-sol-i32', 'Why Clear Subject Lines Transform Messy Team Email Inboxes', 'B1', 'Digital Writing', 3,
    [
      'Opening an inbox packed with vague subject lines like "Quick question," "Follow up," or "Update!!" forces busy coworkers to click open six different threads just to figure out which message genuinely needs action before noon.',
      'A tiny disciplined habit changes team calm immediately: put the exact topic, expected action, and deadline right inside the subject line — for example, "Action Needed by Thu 3 PM: Approve Q2 Flyer Copy."',
      'Coworkers instantly triage priorities at a single glance, replies arrive twice as fast, and fewer urgent requests vanish under polite filler.',
    ],
    [
      ['vague', '/veɪɡ/', 'adj', 'Unclear and missing specific details about topic or deadline.', 'Vague subject lines like "Quick question" slow down busy teams.'],
      ['triage', '/triˈɑːʒ/', 'verb', 'To sort incoming tasks swiftly by real urgency and importance.', 'Specific subject lines help colleagues triage morning emails in seconds.'],
      ['thread', '/θred/', 'noun', 'A connected chain of replies sharing one email subject line.', 'Keep each project decision inside one clearly titled email thread.'],
      ['disciplined', '/ˈdɪs.ə.plɪnd/', 'adj', 'Consistent, crisp, and mindful of other people’s time.', 'Disciplined subject conventions cut office email friction cleanly.'],
    ],
    [
      ['Why do vague subject lines like "Quick question" waste colleagues’ time?', ['Readers must open every thread just to see what actually needs action', 'Emails fail to send', 'Fonts look tiny', 'Attachments vanish'], 0, 'Paragraph 1 notes coworkers must open multiple threads to locate urgent work.'],
      ['What three clear elements belong inside a disciplined subject line?', ['Greeting, joke, and signature', 'Exact topic, expected action, and deadline', 'Sender title, office floor, and date', 'Only capital letters'], 1, 'Paragraph 2 lists exact topic, expected action, and deadline.'],
      ['How fast do responses tend to arrive when subject lines are specific?', ['Slower', 'At midnight', 'Twice as fast', 'Only next week'], 2, 'Paragraph 3 notes replies arrive twice as fast.'],
      ['What everyday inbox verb describes sorting messages quickly by priority?', ['Archive', 'Forward', 'Delete', 'Triage'], 3, 'Paragraph 3 uses "triage priorities at a single glance."'],
    ],
  ],
  [
    'read-sol-i33', 'How Tactile Mechanical Watches Endure in the Smartwatch Era', 'B1', 'Design & Craft', 3,
    [
      'Smartwatches count every heartbeat, buzz with calendar reminders, and unlock boarding gates — yet sales of classic wind-up and automatic mechanical watches remain surprisingly strong among young professionals.',
      'Inside a fine mechanical timepiece sit over a hundred tiny brass gears, jeweled pivots, and a coiled steel mainspring powered solely by natural wrist movement — zero charging cables, zero pop-up ads, and zero planned software retirement.',
      'Glancing at quiet sweeping hands offers a refreshing moment of unhurried calm, reminding wearers that durable craftsmanship can outlast ten generations of glowing gadgets.',
    ],
    [
      ['mainspring', '/ˈmeɪn.sprɪŋ/', 'noun', 'The tightly coiled flat steel spring that stores mechanical watch energy.', 'Natural wrist motion gently winds an automatic watch’s mainspring.'],
      ['pivot', '/ˈpɪv.ət/', 'noun', 'A tiny precision bearing pin on which a watch gear turns smoothly.', 'Synthetic ruby jewels protect tiny mechanical gear pivots from friction.'],
      ['retirement', '/rɪˈtaɪər.mənt/', 'noun', 'Being discontinued once software updates stop supporting older hardware.', 'Mechanical watches suffer zero forced software retirement.'],
      ['sweeping', '/ˈswiː.pɪŋ/', 'adj', 'Gliding smoothly and continuously around a watch dial.', 'The quiet sweeping seconds hand gives classic timepieces gentle grace.'],
    ],
    [
      ['What powers an automatic mechanical watch without batteries or cables?', ['Natural everyday wrist movement winding a coiled mainspring', 'Wi-Fi waves', 'Body heat alone', 'Tiny magnets'], 0, 'Paragraph 2 explains a mainspring powered solely by natural wrist movement.'],
      ['Roughly how many tiny parts work inside a fine mechanical timepiece?', ['Twelve', 'Over a hundred brass gears and jeweled pivots', 'Five chips', 'One plastic wheel'], 1, 'Paragraph 2 mentions over a hundred tiny brass gears and pivots.'],
      ['What modern tech annoyances do mechanical watches completely avoid?', ['Water resistance', 'Readable numbers', 'Charging cables, pop-up alerts, and software retirement', 'Leather straps'], 2, 'Paragraph 2 cites zero charging cables, pop-up ads, and planned software retirement.'],
      ['What emotional quality appeals to wearers glancing at quiet watch hands?', ['Faster texting', 'Step counts', 'Bright glow', 'A refreshing moment of unhurried calm and lasting craftsmanship'], 3, 'Paragraph 3 highlights unhurried calm and durable craftsmanship.'],
    ],
  ],
  [
    'read-sol-i34', 'Why Rooftop Beehives Are Surprising Allies for Urban Biodiversity', 'B2', 'Urban Nature', 3,
    [
      'High above Parisian opera houses, Tokyo department stores, and London hotels, wooden apiaries hum peacefully among rooftop herb beds. Surprisingly, city honeybees often gather richer seasonal pollen than countryside hives surrounded by single-crop farmland.',
      'Unlike vast rural fields planted with one blooming crop that flowers for just two weeks, city balconies, park lindens, lavender planters, and clover lawns bloom continuously from March right through October without heavy agricultural sprays.',
      'Responsible rooftop beekeepers now pair honeybee boxes with native solitary-bee hotels and wildflower trays so wild local pollinators flourish side by side too.',
    ],
    [
      ['apiary', '/ˈeɪ.pi.er.i/', 'noun', 'A calm sheltered cluster of wooden hives where honeybees are tended.', 'The hotel chef harvests thyme honey straight from a rooftop apiary.'],
      ['monoculture', '/ˈmɒn.oʊˌkʌl.tʃər/', 'noun', 'Large farmland planted with just one single crop species across miles.', 'Varied city parks often beat rural monoculture fields for steady nectar.'],
      ['solitary', '/ˈsɒl.ə.ter.i/', 'adj', 'Living peacefully alone in tiny hollow reed tunnels rather than big hives.', 'Wildflower strips support gentle solitary mason bees alongside hives.'],
      ['pollinator', '/ˈpɒl.ə.neɪ.tər/', 'noun', 'An insect such as a bee or hoverfly that transfers pollen between blooms.', 'Protecting native pollinators keeps city fruit trees productive.'],
    ],
    [
      ['Why can urban gardens sometimes provide steadier nectar than single-crop farmland?', ['Varied city balconies and parks bloom continuously from March through October', 'Cities stay hot all winter', 'Buildings make sugar', 'Farms have no sun'], 0, 'Paragraph 2 explains city parks and balconies bloom continuously without heavy sprays.'],
      ['Which three global cities are named as hosting rooftop hives?', ['Cairo, Oslo, and Lima', 'Paris, Tokyo, and London', 'Madrid, Rome, and Bern', 'Sydney and Perth'], 1, 'Paragraph 1 cites Parisian opera houses, Tokyo stores, and London hotels.'],
      ['What thoughtful addition do responsible rooftop keepers now include?', ['Bright floodlights', 'Extra glass walls', 'Native solitary-bee hotels and wildflower trays', 'Loud speakers'], 2, 'Paragraph 3 mentions native solitary-bee hotels and wildflower trays.'],
      ['Why is pairing hives with wildflower trays ecologically important?', ['To increase roof weight', 'To sell tickets', 'To block wind', 'So wild native pollinators flourish side by side with honeybees'], 3, 'Paragraph 3 notes ensuring wild local pollinators flourish side by side.'],
    ],
  ],
  [
    'read-sol-i35', 'How Writing Plain-Language Medical Leaflets Saves Patient Confusion', 'B2', 'Health Literacy', 3,
    [
      'When someone leaves a clinic feeling dizzy with a fever, decoding a dense medication leaflet packed with tiny six-point Latin terminology can feel nearly impossible — and risky.',
      'Hospital communication teams are steadily redesigning prescription handouts using plain-language principles: large crisp fonts, clear morning-noon-night sun icons, direct active verbs ("Take with food" rather than "Administer post-prandially"), and bold warning boxes highlighting exactly when to call a nurse.',
      'Clear everyday medical writing reduces accidental dosing mistakes dramatically and empowers older adults and second-language speakers to manage recovery with calm confidence.',
    ],
    [
      ['terminology', '/ˌtɜːr.mɪˈnɒl.ə.dʒi/', 'noun', 'Specialized formal vocabulary used within medicine or law.', 'Replacing dense Latin terminology with plain verbs helps every patient.'],
      ['handout', '/ˈhænd.aʊt/', 'noun', 'A printed information sheet given directly to patients after a visit.', 'Illustrated clinic handouts make home care steps unmistakable.'],
      ['empower', '/ɪmˈpaʊ.ər/', 'verb', 'To give someone clear understanding and confidence to act safely.', 'Plain instructions empower patients to recover safely at home.'],
      ['dosing', '/ˈdoʊ.sɪŋ/', 'noun', 'Measuring and timing exact prescribed amounts of medicine.', 'Visual sun-and-moon icons cut household dosing slips sharply.'],
    ],
    [
      ['What makes traditional pharmacy leaflets risky for tired or feverish patients?', ['Dense tiny print packed with confusing Latin terminology', 'Bright colorful cartoons', 'Missing clinic phone numbers', 'Short sentences'], 0, 'Paragraph 1 points to tiny six-point print packed with Latin terminology.'],
      ['Which plain-English instruction replaces "Administer post-prandially"?', ['Skip breakfast', 'Take with food', 'Store in frost', 'Double doses'], 1, 'Paragraph 2 explicitly pairs "Take with food" against "Administer post-prandially."'],
      ['What visual aid helps clarify daily timing at a quick glance?', ['Long bar graphs', 'Tiny maps', 'Clear morning-noon-night sun icons', 'Grey tables'], 2, 'Paragraph 2 cites morning-noon-night sun icons.'],
      ['Which two patient groups especially benefit from clear everyday wording?', ['Surgeons and interns', 'Only young athletes', 'Pharmacists alone', 'Older adults and second-language speakers'], 3, 'Paragraph 3 specifically highlights older adults and second-language speakers.'],
    ],
  ],
  [
    'read-sol-i36', 'Why Learning to Roast Vegetables Properly Changes Home Dinners', 'B1', 'Culinary Craft', 3,
    [
      'Many adults grew up disliking Brussels sprouts, cauliflower, or carrots solely because they only ever met them boiled pale and limp in giant pots of water.',
      'High-heat oven roasting unlocks completely different natural chemistry. Tossing dry cut florets lightly in olive oil, sea salt, and cracked pepper, then spacing them out evenly on a wide sheet pan at 220°C lets natural sugars caramelize into sweet, crisp golden edges instead of steaming soggy.',
      'One crowded pan steams; one well-spaced tray transforms humble root vegetables into the first platter emptied at any dinner table.',
    ],
    [
      ['caramelize', '/ˈkær.ə.mə.laɪz/', 'verb', 'To brown natural plant sugars under crisp heat into rich nutty sweetness.', 'High oven heat helps carrots and cauliflower caramelize into crisp golden edges.'],
      ['floret', '/ˈflɔːr.ət/', 'noun', 'One bite-sized branching flower cluster of broccoli or cauliflower.', 'Toss dry cauliflower florets lightly with olive oil and smoked paprika.'],
      ['soggy', '/ˈsɒɡ.i/', 'adj', 'Soft, wet, and steamed rather than crisp and browned.', 'Overcrowding a roasting tray traps steam and leaves vegetables soggy.'],
      ['platter', '/ˈplæt.ər/', 'noun', 'A wide shallow serving dish brought to the center of the table.', 'Golden roasted carrots always vanish off the dinner platter first.'],
    ],
    [
      ['Why did many adults dislike vegetables like cauliflower or Brussels sprouts growing up?', ['They only encountered them boiled pale and limp in water', 'They were always raw', 'Ovens were broken', 'Salt was rare'], 0, 'Paragraph 1 notes meeting them boiled pale and limp.'],
      ['What roasting temperature does paragraph 2 recommend for crisp caramelization?', ['100°C', '220°C', '60°C', '350°C'], 1, 'Paragraph 2 specifies 220°C.'],
      ['What single pan mistake turns roasted vegetables soggy instead of golden?', ['Using sea salt', 'Cutting carrots', 'Crowding pieces tightly together so they trap steam', 'Preheating the oven'], 2, 'Paragraphs 2 and 3 warn that one crowded pan steams instead of browning.'],
      ['What natural chemical shift makes roasted vegetables taste nutty and sweet?', ['Freezing starch', 'Adding heavy cream', 'Boiling water', 'Natural plant sugars caramelizing at crisp edges'], 3, 'Paragraph 2 explains natural sugars caramelize into crisp golden edges.'],
    ],
  ],
  [
    'read-sol-i37', 'How Language Exchange Cafés Turn Grammar Into Real Friendship', 'B1', 'Language Practice', 3,
    [
      'Memorizing conditional verbs alone at a desk builds essential foundations, yet real fluency blooms the moment you need to explain your favorite neighborhood bakery to a curious listener sitting right across a wooden table.',
      'Weekly city language-exchange cafés match learners organically: thirty minutes chatting entirely in English over iced tea, followed by thirty minutes switching warmly into Turkish, Spanish, or Japanese so both partners practice equally as student and friendly coach.',
      'Because everyone in the room makes small cheerful slips, embarrassment dissolves within five minutes and confidence rises faster than in any silent textbook drill.',
    ],
    [
      ['organically', '/ɔːrˈɡæn.ɪ.kli/', 'adv', 'Naturally and comfortably without stiff classroom pressure.', 'Conversation topics flow organically over shared afternoon tea.'],
      ['slip', '/slɪp/', 'noun', 'A tiny harmless spoken mistake that everyone laughs past kindly.', 'Friendly language tables treat small grammar slips as healthy progress.'],
      ['dissolve', '/dɪˈzɒlv/', 'verb', 'To fade away smoothly until none remains.', 'Shy embarrassment dissolves within minutes when everyone practices aloud.'],
      ['bloom', '/bluːm/', 'verb', 'To open up richly and flourish with live practice.', 'True spoken confidence blooms during lively face-to-face stories.'],
    ],
    [
      ['How do weekly language-exchange tables keep practice fair for both speakers?', ['By splitting thirty minutes in one language and thirty minutes in the other', 'By charging tutors', 'By speaking English only', 'By reading silently'], 0, 'Paragraph 2 describes thirty minutes in English followed by thirty minutes in the partner’s language.'],
      ['Why does shy embarrassment disappear so quickly at exchange cafés?', ['Music drowns out speech', 'Everyone at the table is learning and making small friendly slips too', 'Dictionaries are banned', 'Groups stay silent'], 1, 'Paragraph 3 notes everyone makes small cheerful slips so embarrassment dissolves.'],
      ['What dual role does each visitor enjoy during a one-hour session?', ['Teacher and grader', 'Quiet listener only', 'Both active student and friendly coach', 'Host and cashier'], 2, 'Paragraph 2 notes both partners practice equally as student and friendly coach.'],
      ['What everyday prompt opens paragraph 1 as an example of live fluency?', ['Translating legal codes', 'Reciting verb charts', 'Writing a thesis', 'Explaining your favorite neighborhood bakery to a curious listener'], 3, 'Paragraph 1 cites explaining your favorite neighborhood bakery.'],
    ],
  ],
  [
    'read-sol-i38', 'Why Public Coastal Footpaths Protect Both Nature and Heritage', 'B2', 'Conservation', 3,
    [
      'Along the rugged cliffs of Cornwall, Portugal’s Rota Vicentina, and Turkey’s Lycian Way, continuous public coastal footpaths trace centuries-old fishermen’s trails linking cove to lighthouse across hundreds of kilometers.',
      'Unlike private gated beachfronts that wall off sea horizons behind concrete resorts, protected walking corridors keep delicate dune grasses intact via raised timber boardwalks while channeling steady low-impact visitors into family guesthouses and harbor tavernas during quiet spring and autumn months.',
      'Local communities discover that an unspoiled horizon generates deeper year-round pride and steadier rural livelihoods than short-lived speculative construction ever could.',
    ],
    [
      ['corridor', '/ˈkɒr.ɪ.dɔːr/', 'noun', 'A continuous protected strip of walking trail or natural habitat.', 'Continuous coastal corridors protect cliff meadows and sea views alike.'],
      ['boardwalk', '/ˈbɔːrd.wɔːk/', 'noun', 'A raised wooden footpath built over fragile sand dunes or wetlands.', 'Timber boardwalks let hikers cross delicate dunes without trampling grass.'],
      ['low-impact', '/ˌloʊˈɪm.pækt/', 'adj', 'Leaving minimal environmental wear while supporting local villages.', 'Walking tourism brings calm, low-impact revenue in spring and autumn.'],
      ['livelihood', '/ˈlaɪv.li.hʊd/', 'noun', 'The dependable income that sustains local families year-round.', 'Trail guesthouses provide steady livelihoods for coastal villagers.'],
    ],
    [
      ['Which three renowned coastal trail regions are named in paragraph 1?', ['Cornwall, Portugal’s Rota Vicentina, and Turkey’s Lycian Way', 'Alps, Andes, and Rockies', 'Florida, Texas, and Maine', 'Oslo and Stockholm'], 0, 'Paragraph 1 lists Cornwall, Rota Vicentina, and the Lycian Way.'],
      ['How do trail stewards protect fragile coastal dune grasses from hikers’ boots?', ['Closing beaches permanently', 'Building raised timber boardwalks', 'Pouring wide asphalt', 'Banning shoes'], 1, 'Paragraph 2 highlights raised timber boardwalks.'],
      ['Which quiet shoulder seasons gain steady visitors from coastal walking trails?', ['Peak August only', 'Mid-winter freezes', 'Quiet spring and autumn months', 'One holiday weekend'], 2, 'Paragraph 2 mentions quiet spring and autumn months.'],
      ['Who benefits economically from protected coastal walking routes?', ['Mega cruise ships', 'Concrete resort chains', 'Highway toll firms', 'Family guesthouses and harbor tavernas year-round'], 3, 'Paragraph 2 and 3 highlight family guesthouses, harbor tavernas, and steady rural livelihoods.'],
    ],
  ],
  [
    'read-sol-i39', 'How Thoughtful Packaging Cuts Everyday Home Recycling Confusion', 'B1', 'Civic Design', 3,
    [
      'Most conscientious households genuinely want to recycle cleanly, yet standing over two kitchen bins holding a shiny foil-lined coffee pouch with three cryptic triangle numbers quickly turns good intentions into guesswork.',
      'Progressive food brands and municipal councils are simplifying sorting dramatically: switching to single-material cardboard or mono-plastic pouches, printing bold color-coded "Paper / Rinse / Trash" icons right beside the barcode, and standardizing curb-bin colors nationwide.',
      'When sorting takes two effortless seconds instead of a small chemistry quiz, neighborhood contamination drops sharply and real recovered materials rise.',
    ],
    [
      ['conscientious', '/ˌkɒn.ʃiˈen.ʃəs/', 'adj', 'Careful and eager to do the right thing thoughtfully.', 'Even conscientious families feel puzzled by mixed-layer wrappers.'],
      ['cryptic', '/ˈkrɪp.tɪk/', 'adj', 'Hard to understand without looking up hidden codes.', 'Tiny cryptic resin triangles confuse ordinary shoppers daily.'],
      ['contamination', '/kənˌtæm.ɪˈneɪ.ʃən/', 'noun', 'Non-recyclable items accidentally mixed into clean recycling bins.', 'Clear icons cut household bin contamination dramatically.'],
      ['mono-material', '/ˌmɒn.oʊ məˈtɪr.i.əl/', 'adj', 'Made from one single uniform material so it recycles cleanly.', 'Mono-material packaging processes cleanly at sorting facilities.'],
    ],
    [
      ['What makes recycling decisions frustrating even for well-meaning families?', ['Mixed-layer pouches stamped with cryptic tiny triangle numbers', 'Heavy glass bottles', 'Large kitchen bins', 'Too few shops'], 0, 'Paragraph 1 cites shiny foil-lined pouches with cryptic triangle numbers.'],
      ['Where are progressive brands printing clear sorting icons?', ['Hidden under glue', 'Right beside the barcode in bold color-coded symbols', 'On separate flyers', 'Online only'], 1, 'Paragraph 2 mentions bold color-coded icons right beside the barcode.'],
      ['What structural packaging upgrade makes items easier for plants to process?', ['Adding shiny foil', 'Gluing wood to plastic', 'Switching to single-material cardboard or mono-plastic pouches', 'Thicker ink'], 2, 'Paragraph 2 highlights single-material cardboard or mono-plastic pouches.'],
      ['What measurable improvement follows clearer nationwide bin labeling?', ['Higher grocery prices', 'Slower trucks', 'Smaller boxes', 'Sharp drops in contamination and higher real material recovery'], 3, 'Paragraph 3 notes contamination drops sharply and recovered materials rise.'],
    ],
  ],
  [
    'read-sol-i40', 'Why Short Voice Memos Are Replacing Lengthy Text Clarifications', 'B1', 'Workplace Media', 3,
    [
      'Trying to explain a nuanced graphic layout tweak or sensitive schedule shift across four dense chat paragraphs often creates awkward friction — flat text easily sounds brusquer than the sender ever intended.',
      'Sending a crisp forty-second voice memo or screen walkthrough restores warm vocal nuance immediately. Colleagues hear friendly inflection, grasp the exact priority in half the time, and avoid twenty minutes of defensive back-and-forth typing.',
      'Good voice-note etiquette stays brief and considerate: keep clips under one minute and add a one-line text summary underneath so teammates in noisy rooms can scan the key decision instantly.',
    ],
    [
      ['nuanced', '/ˈnjuː.ɑːnst/', 'adj', 'Containing subtle details and gentle shades of meaning.', 'Voice notes carry nuanced tone far better than rushed bullet chats.'],
      ['brusque', '/brʌsk/', 'adj', 'Unintentionally short, sharp, or curt in manner.', 'Hurried messages can read far more brusquely than intended.'],
      ['inflection', '/ɪnˈflek.ʃən/', 'noun', 'The warm gentle rise or softness in someone’s speaking voice.', 'Friendly vocal inflection keeps design feedback collaborative.'],
      ['considerate', '/kənˈsɪd.ər.ət/', 'adj', 'Thoughtful of another person’s convenience and surroundings.', 'Adding a one-line summary makes voice notes considerate for noisy rooms.'],
    ],
    [
      ['Why can dense chat paragraphs sometimes cause unnecessary team friction?', ['Flat text often sounds more brusque than the writer intended', 'Keyboards misspell nouns', 'Apps delete spaces', 'Chat limits length'], 0, 'Paragraph 1 notes flat text easily sounds brusquer than intended.'],
      ['How long should a considerate workplace voice memo stay?', ['Ten minutes', 'Under one minute (around forty seconds)', 'Five minutes', 'Two seconds'], 1, 'Paragraphs 2 and 3 specify forty seconds and keeping clips under one minute.'],
      ['What helpful extra line makes voice notes friendly for coworkers in noisy places?', ['A second audio clip', 'Three emojis', 'A concise one-line text summary underneath', 'A calendar invite'], 2, 'Paragraph 3 advises adding a one-line text summary underneath.'],
      ['What time-wasting cycle does warm vocal nuance help avoid?', ['Downloading files', 'Reading news', 'Morning standups', 'Twenty minutes of defensive back-and-forth typing'], 3, 'Paragraph 2 mentions avoiding twenty minutes of defensive back-and-forth typing.'],
    ],
  ],
  [
    'read-sol-i41', 'How Night Sky Reserves Are Bringing Back the Milky Way', 'B2', 'Astronomy & Ecology', 3,
    [
      'Over eighty percent of North Americans and Europeans now live beneath luminous urban skyglow so bright they have never once seen the arching silver band of the Milky Way from their own backyard.',
      'Designated International Dark Sky Reserves — from Wales’s Bannau Brycheiniog to New Zealand’s Aoraki Mackenzie Basin — prove that darkness does not mean unsafe blacked-out streets. Towns simply replace unshielded upward-glaring floodlights with downward-aimed warm amber fixtures and motion timers.',
      'Within months, migrating songbirds navigate more safely, nocturnal pollinators rebound, electricity bills shrink, and rural inns welcome awe-struck stargazers straight through crisp winter nights.',
    ],
    [
      ['skyglow', '/ˈskaɪ.ɡloʊ/', 'noun', 'Orange-white haze scattered across night clouds by wasted city lighting.', 'Shielded streetlamps shrink urban skyglow dramatically.'],
      ['unshielded', '/ʌnˈʃiːl.dɪd/', 'adj', 'Shining light wastefully upward into the sky rather than down on paths.', 'Unshielded floodlights waste nearly half their energy into clouds.'],
      ['nocturnal', '/nɒkˈtɜːr.nəl/', 'adj', 'Active naturally during nighttime hours.', 'Dimmer downward lighting helps nocturnal moths and birds thrive.'],
      ['awe-struck', '/ˈɔː.strʌk/', 'adj', 'Filled with quiet wonder and deep admiration.', 'City visitors stand awe-struck seeing thousands of winter stars overhead.'],
    ],
    [
      ['What surprising statistic opens paragraph 1?', ['Over eighty percent of Europeans and North Americans live under skyglow hiding the Milky Way', 'Half of all cities ban streetlamps', 'Stars only appear in winter', 'Telescopes fail near water'], 0, 'Paragraph 1 cites over eighty percent never seeing the Milky Way from home.'],
      ['Do Dark Sky Reserves achieve starry nights by turning off every streetlamp?', ['Yes, total darkness everywhere', 'No — they use downward-aimed warm amber shields and motion timers', 'Only indoors', 'Only in summer'], 1, 'Paragraph 2 explains replacing upward glare with downward warm amber fixtures and motion timers.'],
      ['Which two real Dark Sky Reserves are cited in paragraph 2?', ['Sahara and Gobi', 'Alps and Pyrenees', 'Bannau Brycheiniog in Wales and Aoraki Mackenzie in New Zealand', 'Siberia and Yukon'], 2, 'Paragraph 2 cites Wales’s Bannau Brycheiniog and New Zealand’s Aoraki Mackenzie Basin.'],
      ['What economic benefit do dark-sky towns notice during crisp winter months?', ['Higher lamp sales', 'Shorter roads', 'More offices', 'Rural inns welcome awe-struck stargazers in the off-season'], 3, 'Paragraph 3 highlights rural inns welcoming stargazers through crisp winter nights.'],
    ],
  ],
  [
    'read-sol-i42', 'Why Learning Mental Estimation Beats Reaching for a Calculator Every Time', 'B1', 'Practical Numeracy', 3,
    [
      'With a sleek calculator built into every smartphone, quick mental estimation might sound quaint — until a checkout receipt adds an extra zero by mistake or a renovation quote slips twenty percent off mark.',
      'Practicing light ballpark math takes zero heavy formulas: round grocery items cleanly to the nearest whole euro while walking the aisle, calculate a fifteen percent tip by taking ten percent plus half again, and sanity-check travel times before booking tight transfers.',
      'Sharp mental estimation catches costly billing typos immediately and builds calm everyday confidence across markets, cafés, and project budgets alike.',
    ],
    [
      ['quaint', '/kweɪnt/', 'adj', 'Charmingly old-fashioned yet seemingly unnecessary at first glance.', 'Mental rounding sounds quaint until it catches a pricey invoice typo.'],
      ['ballpark', '/ˈbɔːl.pɑːrk/', 'adj', 'Roughly accurate and close enough for quick practical decisions.', 'A fast ballpark estimate spots obvious receipt errors immediately.'],
      ['sanity-check', '/ˈsæn.ə.ti tʃek/', 'verb', 'To verify swiftly whether a number or timeline makes realistic sense.', 'Always sanity-check contractor totals before signing final orders.'],
      ['typo', '/ˈtaɪ.poʊ/', 'noun', 'An accidental wrong digit or slipped keystroke.', 'One extra zero typo can turn a forty-dollar charge into four hundred.'],
    ],
    [
      ['What practical mistakes can quick mental estimation catch immediately?', ['Checkout receipt typos and off-mark renovation quotes', 'Slow phones', 'Missing stamps', 'Spelling errors'], 0, 'Paragraph 1 cites receipts adding an extra zero and renovation quotes slipping off mark.'],
      ['What simple trick calculates a fifteen percent tip effortlessly?', ['Multiply by three', 'Take ten percent and add half of that amount again', 'Divide by four', 'Round up twice'], 1, 'Paragraph 2 explains taking ten percent plus half again.'],
      ['How can shoppers track grocery spending casually while walking aisles?', ['Memorizing exact cents', 'Carrying spreadsheets', 'Rounding items cleanly to the nearest whole unit', 'Asking cashiers early'], 2, 'Paragraph 2 suggests rounding items cleanly to the nearest whole euro.'],
      ['Where besides markets and cafés does estimation build calm confidence?', ['Sports arenas', 'Movie theaters', 'Art galleries', 'Project budgets and tight travel transfers'], 3, 'Paragraphs 2 and 3 mention travel transfers and project budgets.'],
    ],
  ],
  [
    'read-sol-i43', 'How Restored Tramways Are Reshaping Mid-Sized European Cities', 'B2', 'Urban Mobility', 3,
    [
      'During the 1960s, dozens of French, British, and Spanish cities paved straight over historic iron tram tracks to widen multi-lane car boulevards. Four decades later, gridlock and polluted plazas sparked a striking reversal.',
      'Cities such as Bordeaux, Lyon, Zaragoza, and Nottingham have laid sleek low-floor trams gliding quietly atop lush green grass strips. Unlike noisy diesel buses, level-boarding streetcars welcome strollers and wheelchairs effortlessly while anchoring elegant tree-lined pedestrian avenues.',
      'Where glossy modern trams arrive, neighborhood foot traffic rises, curbside air clears measurably, and commuters gladly leave keys hanging neatly by the front door.',
    ],
    [
      ['gridlock', '/ˈɡrɪd.lɒk/', 'noun', 'Severe city traffic jammed solid at a standstill.', 'Worsening gridlock convinced mayors to bring sleek streetcars back.'],
      ['level-boarding', '/ˈlev.əl ˈbɔːr.dɪŋ/', 'adj', 'Aligned flat with the platform edge so wheels roll straight aboard without steps.', 'Level-boarding doors make daily transit welcoming for strollers and elders.'],
      ['reversal', '/rɪˈvɜːr.səl/', 'noun', 'A bold policy turnaround moving decisively back in the better direction.', 'Rebuilding modern tramways marked a joyful urban planning reversal.'],
      ['curbside', '/ˈkɜːrb.saɪd/', 'adj', 'Right along the street edge where pedestrians walk and sit outdoors.', 'Electric rails cleaned up curbside downtown air noticeably.'],
    ],
    [
      ['What urban decision did many cities make during the 1960s?', ['Paving over historic tram tracks to widen car boulevards', 'Building high-speed ferries', 'Closing all sidewalks', 'Planting orchards'], 0, 'Paragraph 1 notes paving straight over historic tram tracks for car boulevards.'],
      ['What refreshing visual surface do modern trams in Bordeaux and Lyon often glide over?', ['Painted yellow tar', 'Lush green grass strips', 'Wooden planks', 'Bare gravel'], 1, 'Paragraph 2 highlights gliding quietly atop lush green grass strips.'],
      ['Which two groups benefit especially from level-boarding low-floor doors?', ['Taxi fleets', 'Freight trucks', 'Parents with strollers and wheelchair riders', 'Long-distance cyclists'], 2, 'Paragraph 2 specifies strollers and wheelchairs.'],
      ['Which four European cities are named as leaders of the tramway comeback?', ['Rome, Athens, Lisbon, and Oslo', 'London, Berlin, Warsaw, and Prague', 'Vienna, Zurich, Geneva, and Bern', 'Bordeaux, Lyon, Zaragoza, and Nottingham'], 3, 'Paragraph 2 names Bordeaux, Lyon, Zaragoza, and Nottingham.'],
    ],
  ],
  [
    'read-sol-i44', 'Why Keeping a Reading Journal Turns Good Books Into Lifelong Tools', 'B1', 'Lifelong Learning', 3,
    [
      'Have you ever enthusiastically recommended a brilliant book you finished eight months ago, only to realize you can barely recall two specific ideas when a friend asks what made it so memorable?',
      'Keeping a slim reading journal — paper or plain digital notes — transforms fleeting reading into lasting wisdom. Spend just five minutes after finishing a book jotting down three standout quotes, one concept that shifted your view, and one real-life habit you want to test.',
      'Re-reading that single concise page a year later brings an entire three-hundred-page volume sharply back to life in ninety seconds.',
    ],
    [
      ['fleeting', '/ˈfliː.tɪŋ/', 'adj', 'Passing quickly from memory unless anchored deliberately.', 'A five-minute summary turns fleeting chapters into lasting insight.'],
      ['standout', '/ˈstænd.aʊt/', 'adj', 'Notably memorable, sharp, or striking above the rest.', 'Copy three standout passages that truly made you pause and think.'],
      ['concise', '/kənˈsaɪs/', 'adj', 'Brief, crisp, and packed cleanly with essence rather than fluff.', 'One concise notebook page captures a whole book’s core value.'],
      ['anchor', '/ˈæŋ.kər/', 'verb', 'To fasten ideas firmly into long-term memory.', 'Testing one new habit helps anchor nonfiction lessons deeply.'],
    ],
    [
      ['What relatable reader frustration opens paragraph 1?', ['Barely recalling specific ideas from a favorite book months later', 'Running out of bookshelves', 'Losing bookmarks', 'Small print'], 0, 'Paragraph 1 describes forgetting specific ideas from a beloved book eight months later.'],
      ['How long does writing a helpful post-book summary take?', ['Two full afternoons', 'Just five minutes', 'One hour', 'Half a week'], 1, 'Paragraph 2 recommends spending just five minutes after finishing.'],
      ['Which three items make a strong reading-journal entry?', ['Word count, cover color, and price', 'Every chapter heading', 'Three standout quotes, one view-shifting concept, and one habit to test', 'Author biography only'], 2, 'Paragraph 2 specifies three standout quotes, one view-shifting concept, and one habit to test.'],
      ['How quickly can rereading that single page revive a three-hundred-page book?', ['In three hours', 'In one week', 'In twenty minutes', 'In ninety seconds'], 3, 'Paragraph 3 says sharply back to life in ninety seconds.'],
    ],
  ],
  [
    'read-sol-i45', 'How Floating River Baths Turn Clean Waterways Into Summer Playgrounds', 'B1', 'Civic Culture', 3,
    [
      'For over a century, industrial runoffs made swimming inside major European rivers unthinkable. After decades of strict wastewater upgrades, cities from Basel and Zurich to Copenhagen and Paris have welcomed swimmers straight back into sparkling central waters.',
      'Along Basel’s sunny Rhine banks, office workers pack dry clothes inside colorful waterproof fish-shaped dry bags called Wickelfisch, slip into the brisk emerald current at five-fifteen, and literally float two kilometers downstream past medieval bridges toward home.',
      'Cleaner urban rivers do not merely revive fish and kingfishers — they turn summer cities into joyful shared resorts open to every resident free of charge.',
    ],
    [
      ['wastewater', '/ˈweɪstˌwɔː.tər/', 'noun', 'Used household and factory water treated thoroughly before returning to rivers.', 'Modern wastewater upgrades restored crystal clarity to central European rivers.'],
      ['brisk', '/brɪsk/', 'adj', 'Pleasantly cool, lively, and refreshing.', 'A brisk evening Rhine float washes off summer office heat cleanly.'],
      ['current', '/ˈkʌr.ənt/', 'noun', 'The steady flowing movement of water down a river channel.', 'Swimmers drift effortlessly downstream along the gentle emerald current.'],
      ['kingfisher', '/ˈkɪŋˌfɪʃ.ər/', 'noun', 'A bright electric-blue riverside bird that dives cleanly for tiny fish.', 'Returning kingfishers are a vivid sign of clean urban riverbanks.'],
    ],
    [
      ['What decades-long infrastructure work made central city river swimming possible again?', ['Strict municipal wastewater upgrades', 'Building taller bridges', 'Adding river sand', 'Banning boats'], 0, 'Paragraph 1 credits decades of strict wastewater upgrades.'],
      ['What clever gear do Basel commuters use to carry dry clothes down the Rhine?', ['Plastic grocery sacks', 'Waterproof fish-shaped dry bags called Wickelfisch', 'Metal suitcases', 'Canvas backpacks'], 1, 'Paragraph 2 names waterproof fish-shaped dry bags called Wickelfisch.'],
      ['Roughly how far do Basel swimmers casually float after work?', ['Two hundred meters', 'Twenty kilometers', 'Two kilometers downstream past medieval bridges', 'Ten meters'], 2, 'Paragraph 2 notes floating two kilometers downstream.'],
      ['Which vivid riverside bird signals cleaner ecological health in paragraph 3?', ['Pigeons', 'Seagulls', 'Swans', 'Kingfishers'], 3, 'Paragraph 3 mentions reviving fish and kingfishers.'],
    ],
  ],
  [
    'read-sol-i46', 'Why Teaching Someone Else Is the Fastest Test of True Understanding', 'B1', 'Study Strategy', 3,
    [
      'Highlighting neat neon lines across a textbook chapter often produces a cozy illusion of mastery: every sentence makes sense while your eyes glide across it, yet the moment the book snaps shut, the core logic slips away.',
      'Nobel physicist Richard Feynman popularized a brutally honest cure: try explaining the concept aloud in plain everyday words as if teaching a curious twelve-year-old — without peeking at notes or hiding behind technical buzzwords.',
      'Wherever your explanation stumbles or grows fuzzy, you instantly pinpoint the exact gap to revisit, turning passive reading into crisp, durable command.',
    ],
    [
      ['illusion', '/ɪˈluː.ʒən/', 'noun', 'A deceptive impression of knowing something better than you truly do.', 'Yellow highlighting easily creates a warm illusion of mastery.'],
      ['buzzword', '/ˈbʌz.wɜːrd/', 'noun', 'Impressive-sounding technical jargon that can hide fuzzy understanding.', 'Drop fancy buzzwords to verify whether you truly grasp an idea.'],
      ['pinpoint', '/ˈpɪn.pɔɪnt/', 'verb', 'To identify the exact spot where a gap or problem sits.', 'Explaining aloud immediately pinpoints missing links in your logic.'],
      ['command', '/kəˈmænd/', 'noun', 'Deep, reliable, flexible mastery of a subject or skill.', 'Active teaching transforms fragile notes into real command.'],
    ],
    [
      ['Why can colorful textbook highlighting mislead learners?', ['It creates a cozy illusion of mastery that fades once the book closes', 'Ink ruins pages', 'It takes too long', 'Colors distract eyes'], 0, 'Paragraph 1 calls it a cozy illusion of mastery.'],
      ['Which Nobel physicist popularized explaining hard ideas in plain words?', ['Albert Einstein', 'Richard Feynman', 'Marie Curie', 'Niels Bohr'], 1, 'Paragraph 2 credits Nobel physicist Richard Feynman.'],
      ['Who should you imagine teaching when testing your grasp of a topic?', ['A university dean', 'An exam board', 'A curious twelve-year-old', 'A computer'], 2, 'Paragraph 2 suggests imagining a curious twelve-year-old.'],
      ['What valuable clue appears the instant your spoken explanation stumbles?', ['You should quit', 'Notes are wrong', 'The subject is dull', 'You pinpoint the exact knowledge gap that needs fresh review'], 3, 'Paragraph 3 explains stumbles pinpoint the exact gap to revisit.'],
    ],
  ],
  [
    'read-sol-i47', 'How Small Town Independent Bakeries Revived Heritage Grain Varieties', 'B2', 'Food Systems', 3,
    [
      'For seventy years, industrial roller mills favored a tiny handful of ultra-uniform modern wheat strains bred for snow-white flour and rapid two-hour factory loaves. Countless flavorful regional grains nearly vanished from fields.',
      'Over the past decade, artisan bakers partnering directly with organic stone-millers have revived ancient einkorn, nutty Khorasan, dark rye, and golden spelt across European and Anatolian tables. Slow cold fermentation lets natural grain enzymes unlock mellow honey-like depth and gentler digestibility.',
      'Each fragrant speckled loaf reconnects city diners with regional soil diversity while paying small-scale grain farmers far fairer harvest prices.',
    ],
    [
      ['strain', '/streɪn/', 'noun', 'A distinct cultivated variety of wheat or grain with unique traits.', 'Heritage wheat strains carry rich nutty aromas industrial flours miss.'],
      ['stone-miller', '/ˈstoʊnˌmɪl.ər/', 'noun', 'A miller grinding whole grain slowly between cool granite wheels to preserve oils.', 'Artisan bakers buy freshly stone-milled spelt flour weekly.'],
      ['enzyme', '/ˈen.zaɪm/', 'noun', 'A natural biological helper inside grain that breaks down complex starches slowly.', 'Long cool sourdough rises let natural enzymes unlock sweet depth.'],
      ['digestibility', '/daɪˌdʒes.təˈbɪl.ə.ti/', 'noun', 'How comfortably and gently a food sits with the stomach.', 'Slow-fermented heritage loaves often offer gentler digestibility.'],
    ],
    [
      ['Why did industrial mills favor a tiny number of modern wheat strains?', ['They yielded uniform snow-white flour for fast two-hour factory loaves', 'Old wheat had no taste', 'Stone wheels vanished', 'Bakers disliked rye'], 0, 'Paragraph 1 notes uniform snow-white flour and rapid two-hour loaves.'],
      ['Which four heritage grains are celebrated in paragraph 2?', ['Oats, corn, rice, and millet', 'Einkorn, Khorasan, dark rye, and golden spelt', 'Barley, quinoa, chia, and flax', 'Soy and buckwheat'], 1, 'Paragraph 2 lists einkorn, Khorasan, dark rye, and golden spelt.'],
      ['What baking technique helps unlock honey-like depth and gentler digestion?', ['Hot rapid ovens', 'Extra white sugar', 'Slow cold fermentation activating natural grain enzymes', 'Bleaching flour'], 2, 'Paragraph 2 credits slow cold fermentation letting natural enzymes work.'],
      ['How does the heritage-grain movement benefit rural communities?', ['Smaller tractors', 'Shorter seasons', 'Cheaper plastic bags', 'Paying small-scale grain farmers far fairer harvest prices'], 3, 'Paragraph 3 notes paying small-scale farmers fairer harvest prices.'],
    ],
  ],
  [
    'read-sol-i48', 'Why Pausing Before Clicking "Send" Protects Professional Trust', 'B1', 'Workplace Habits', 3,
    [
      'In rapid-fire remote workplaces, an abrupt reply fired off ninety seconds after reading a frustrating update can sour a warm collaboration for three whole months.',
      'Seasoned project leads rely on a quiet rule whenever stakes feel emotional: draft the honest message, remove the recipient’s address temporarily so an accidental click cannot launch it, walk to the kitchen for a glass of water, and reread the draft with fresh eyes ten minutes later.',
      'Almost every time, two sharp adjectives soften into constructive questions — keeping both firm standards and respectful colleague trust intact.',
    ],
    [
      ['sour', '/saʊər/', 'verb', 'To spoil a friendly working relationship with lingering resentment.', 'One impatient late-night reply can sour team trust for weeks.'],
      ['stakes', '/steɪks/', 'noun', 'The emotional or practical importance riding on a sensitive moment.', 'Slow down deliberately whenever interpersonal stakes feel high.'],
      ['constructive', '/kənˈstrʌk.tɪv/', 'adj', 'Focused warmly on solving a problem together rather than assigning blame.', 'Replacing blame with constructive questions accelerates solutions.'],
      ['recipient', '/rɪˈsɪp.i.ənt/', 'noun', 'The person whose address sits in the "To" field of an email.', 'Leave the recipient box blank while drafting delicate feedback.'],
    ],
    [
      ['What clever safeguard prevents accidentally sending an emotional draft early?', ['Removing the recipient’s address temporarily until final review', 'Turning off Wi-Fi', 'Writing in tiny fonts', 'Printing paper copies'], 0, 'Paragraph 2 recommends leaving the recipient address out while drafting.'],
      ['How long a cool-down pause does paragraph 2 suggest before rereading?', ['Two seconds', 'Ten minutes (after grabbing a glass of water)', 'Three days', 'One hour'], 1, 'Paragraph 2 suggests walking for water and rereading ten minutes later.'],
      ['What positive edit almost always happens on a calm second read?', ['Adding exclamation marks', 'Deleting all facts', 'Sharp adjectives soften into constructive questions', 'Making it twice as long'], 2, 'Paragraph 3 observes sharp adjectives soften into constructive questions.'],
      ['What two qualities stay cleanly balanced when you pause before replying?', ['Speed and volume', 'Length and formality', 'Silence and luck', 'Firm professional standards and respectful colleague trust'], 3, 'Paragraph 3 closes with keeping firm standards and colleague trust intact.'],
    ],
  ],
];

export const SOLSTICE_INTERMEDIATE_READINGS_B: ReadingPassage[] = ROWS.map(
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
