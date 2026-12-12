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
    'read-sol-i01', 'Why Hybrid Workplaces Are Reviving Quiet Mid-Week Commutes', 'B1', 'Modern Work', 3,
    [
      'For decades, Monday morning and Friday afternoon commuter rails groaned under crushing crowds while stations emptied out completely over the weekend. Hybrid office schedules have quietly rewritten that urban rhythm.',
      'Across London, Toronto, and Berlin, transit data now shows Tuesday, Wednesday, and Thursday carrying the steepest office peaks, while Monday and Friday platforms look noticeably roomier. Coffee roasters near suburban train stops have flourished as remote employees pick up lattes closer to home twice a week.',
      'Urban planners see a genuine upside: spreading travel more smoothly across different neighborhoods eases central bottlenecks and gives outer high streets fresh daytime foot traffic.',
    ],
    [
      ['groan', '/ɡroʊn/', 'verb', 'To strain heavily under excessive weight or crowding.', 'Old subway lines used to groan under Monday eight-o’clock crowds.'],
      ['bottleneck', '/ˈbɒt.əl.nek/', 'noun', 'A narrow choke point where traffic or work slows down sharply.', 'Flexible start times helped ease downtown commuter bottlenecks.'],
      ['flourish', '/ˈflɜːr.ɪʃ/', 'verb', 'To grow and succeed energetically.', 'Suburban bakeries began to flourish once hybrid schedules spread.'],
      ['upside', '/ˈʌp.saɪd/', 'noun', 'A clear positive advantage of a change.', 'One quiet upside of remote days is livelier residential avenues.'],
    ],
    [
      ['Which three weekdays now see the heaviest office rail traffic?', ['Monday, Tuesday, and Friday', 'Tuesday, Wednesday, and Thursday', 'Friday, Saturday, and Sunday', 'Monday, Wednesday, and Friday'], 1, 'Paragraph 2 identifies Tuesday, Wednesday, and Thursday as carrying the steepest peaks.'],
      ['Which local businesses have benefited from Mondays and Fridays at home?', ['Suburban coffee roasters and outer high-street shops', 'Downtown parking garages only', 'Airport duty-free counters', 'Nightclubs'], 0, 'Paragraphs 2 and 3 highlight suburban coffee roasters and outer high streets.'],
      ['What three cities are cited for this transit data?', ['Tokyo, Seoul, and Sydney', 'Rome, Vienna, and Lisbon', 'London, Toronto, and Berlin', 'Madrid, Oslo, and Prague'], 2, 'Paragraph 2 cites London, Toronto, and Berlin.'],
      ['What broad benefit do urban planners notice in paragraph 3?', ['Trains stop running on Fridays', 'Offices close completely', 'All commuters drive cars', 'Spreading travel eases downtown bottlenecks and boosts outer streets'], 3, 'Paragraph 3 notes easing central bottlenecks and adding daytime foot traffic to outer streets.'],
    ],
  ],
  [
    'read-sol-i02', 'How Night Trains Are Reclaiming Long-Distance European Travel', 'B1', 'Sustainable Travel', 3,
    [
      'For twenty years, budget airlines seemed to make overnight sleeper trains obsolete. Yet rising airport queues, cramped boarding gates, and growing carbon awareness have sparked an unexpected sleeper-rail revival.',
      'Step aboard a renovated night carriage in Vienna at nine in the evening, read quietly in a private berth with crisp linen sheets, and wake up to espresso and croissants rolling straight into central Venice or Paris by eight.',
      'Although tickets sometimes cost more than bare-bones dawn flights, travelers avoid suburban airport transfers, save a full hotel night, and arrive genuinely rested.',
    ],
    [
      ['obsolete', '/ˌɒb.səˈliːt/', 'adj', 'Outdated and replaced by newer systems.', 'Budget jets once made classic night trains seem obsolete.'],
      ['berth', '/bɜːrθ/', 'noun', 'A neat built-in sleeping bunk inside a train compartment or ship.', 'She booked a lower sleeper berth with a small reading lamp.'],
      ['bare-bones', '/ˈber.boʊnz/', 'adj', 'Stripped down to the cheapest basic level with zero extra comforts.', 'Bare-bones flights often add steep fees for bags and transfers.'],
      ['revival', '/rɪˈvaɪ.vəl/', 'noun', 'A renewed return in popularity and investment.', 'Sleeper routes are enjoying an enthusiastic revival across Europe.'],
    ],
    [
      ['What three frustrations have helped revive European night trains?', ['Airport queues, cramped gates, and carbon awareness', 'Slow Wi-Fi, bad hotels, and rain', 'High ferry prices only', 'Short runways'], 0, 'Paragraph 1 lists airport queues, cramped gates, and carbon awareness.'],
      ['Which departure city and arrival destinations are pictured in paragraph 2?', ['London to Dublin', 'Berlin to Madrid', 'Vienna to Venice or Paris', 'Oslo to Athens'], 2, 'Paragraph 2 describes boarding in Vienna and waking in Venice or Paris.'],
      ['What extra expenses or hassles do night trains help travelers skip?', ['Checking maps', 'Suburban airport transfers and one hotel night', 'Buying breakfast', 'Packing clothes'], 1, 'Paragraph 3 highlights avoiding suburban airport transfers and saving a full hotel night.'],
      ['How do sleeper tickets compare in sticker price with bare-bones dawn flights?', ['Always ten times cheaper', 'Identical on every route', 'Always free', 'They sometimes cost slightly more upfront'], 3, 'Paragraph 3 acknowledges tickets sometimes cost more than bare-bones flights.'],
    ],
  ],
  [
    'read-sol-i03', 'Why Bilingual Brains Switch Tasks With Subtle Flexibility', 'B1', 'Language Science', 3,
    [
      'Decades ago, anxious teachers sometimes worried that raising children with two languages might confuse their vocabulary. Modern cognitive neuroscience has flipped that old assumption completely upside down.',
      'Every time a bilingual speaker talks with a friend in English while suppressing equivalent Turkish or Spanish words sitting quietly in the background, the brain exercises its executive attention network. Over years, that constant silent selection builds flexible focus.',
      'Adult learners gain similar cognitive payoffs too: regularly shifting between two grammatical worlds sharpens mental agility and helps delay age-related memory decline.',
    ],
    [
      ['assumption', '/əˈsʌmp.ʃən/', 'noun', 'Something accepted as true without solid scientific proof.', 'Brain imaging overturned the old assumption about bilingual confusion.'],
      ['suppress', '/səˈpres/', 'verb', 'To hold back or quiet an impulse or competing word consciously.', 'Bilinguals effortlessly suppress one language while speaking another.'],
      ['agility', '/əˈdʒɪl.ə.ti/', 'noun', 'Quick, supple mental flexibility when changing focus.', 'Practicing a second language builds remarkable mental agility.'],
      ['payoff', '/ˈpeɪ.ɒf/', 'noun', 'A long-term rewarding benefit gained from steady effort.', 'Daily reading delivers lasting cognitive payoffs for adult learners.'],
    ],
    [
      ['How did older educators mistakenly view raising bilingual children?', ['As impossible after age ten', 'As likely to confuse children’s vocabulary', 'As too expensive', 'As harmful to eyesight'], 1, 'Paragraph 1 notes anxious teachers worried it might confuse vocabulary.'],
      ['Which mental system gets regular exercise whenever a bilingual speaks?', ['The visual reflex', 'The executive attention network', 'Balance sensors', 'Sleep rhythms'], 1, 'Paragraph 2 identifies the executive attention network.'],
      ['Do cognitive benefits belong only to people raised bilingual from birth?', ['Yes, adults see zero benefit', 'Only before age six', 'No — adult learners gain similar agility and memory payoffs too', 'Only for musicians'], 2, 'Paragraph 3 states adult learners gain similar cognitive payoffs.'],
      ['What long-term health benefit is cited at the end of the passage?', ['Lower resting temperature', 'Faster running speed', 'Perfect hearing', 'Helping delay age-related memory decline'], 3, 'Paragraph 3 mentions helping delay age-related memory decline.'],
    ],
  ],
  [
    'read-sol-i04', 'The Hidden Craft Behind Well-Designed Museum Audio Guides', 'B1', 'Culture & Media', 3,
    [
      'Everyone has experienced a dreary audio guide that droned through birth dates, canvas measurements, and royal family trees while your mind wandered straight to lunch.',
      'Great modern museum curators write audio tracks like brief, intimate radio stories instead. Rather than listing dry facts, a warm narrator points your gaze straight to a tiny cracked teacup painted in the lower corner, explains why cobalt blue pigment once cost more than gold, and leaves three seconds of quiet music for reflection.',
      'When an audio tour sparks genuine curiosity in ninety seconds, visitors actually pause longer in front of real brushstrokes instead of rushing past gallery walls.',
    ],
    [
      ['dreary', '/ˈdrɪr.i/', 'adj', 'Dull, flat, and tiresome to listen to.', 'We switched off the dreary lecture and explored the rooms ourselves.'],
      ['drone', '/droʊn/', 'verb', 'To speak in a flat, repetitive, monotonous voice.', 'Poor guides drone through dates without telling a human story.'],
      ['pigment', '/ˈpɪɡ.mənt/', 'noun', 'Natural ground mineral color mixed into oil or water paint.', 'Ultramarine pigment was once prized more highly than fine gold.'],
      ['intimate', '/ˈɪn.tɪ.mət/', 'adj', 'Warm, personal, and close like a one-on-one chat.', 'An intimate radio-style guide turns a grand gallery cozy.'],
    ],
    [
      ['What makes old-fashioned museum audio guides feel tiresome?', ['Droning through dry dates, measurements, and family trees', 'Playing loud pop songs', 'Being too short', 'Speaking too quietly'], 0, 'Paragraph 1 criticizes droning through birth dates, measurements, and family trees.'],
      ['What media format do skilled modern curators imitate instead?', ['Legal contracts', 'Brief, intimate radio stories', 'Sports broadcasts', 'Weather bulletins'], 1, 'Paragraph 2 notes they write tracks like brief, intimate radio stories.'],
      ['Why do thoughtful narrators leave three seconds of quiet music at the end?', ['To load the next file', 'To save voice actors', 'To give visitors calm space for visual reflection', 'To signal closing time'], 2, 'Paragraph 2 notes leaving three seconds of quiet music for reflection.'],
      ['How long is a well-crafted modern track segment according to paragraph 3?', ['Ten minutes', 'Thirty minutes', 'Five seconds', 'Ninety seconds'], 3, 'Paragraph 3 cites sparking genuine curiosity in ninety seconds.'],
    ],
  ],
  [
    'read-sol-i05', 'How Sponge Parks Help Coastal Cities Handle Heavy Cloudbursts', 'B2', 'Climate Design', 3,
    [
      'Conventional city streets were engineered like giant waterproof funnels: smooth asphalt and concrete gutters rushed rainwater into narrow underground pipes as quickly as possible. When climate-driven cloudbursts drop a month’s rain in ninety minutes, those rigid pipes overflow into basements immediately.',
      'Copenhagen, Wuhan, and Rotterdam have pioneered "sponge parks" — sunken grassy meadows, permeable gravel walkways, and native reed ponds built right into everyday neighborhood plazas. On sunny weeks, children play soccer across the terraced lawns; during torrential storms, those same basins safely hold millions of liters of runoff.',
      'Once skies clear, stored rainwater slowly filters down to recharge groundwater and irrigate city street trees, turning a dangerous flood hazard into a lush public amenity.',
    ],
    [
      ['cloudburst', '/ˈklaʊd.bɜːrst/', 'noun', 'A sudden, intensely heavy downpour dropping huge volumes of rain quickly.', 'Urban drainage struggles when summer cloudbursts overwhelm old pipes.'],
      ['permeable', '/ˈpɜːr.mi.ə.bəl/', 'adj', 'Allowing rainwater to soak downward cleanly through tiny pores.', 'Permeable stone pavers reduce street puddles dramatically.'],
      ['torrential', '/təˈren.ʃəl/', 'adj', 'Falling in heavy, fast, forceful sheets of rain.', 'Sunken plaza lawns captured runoff cleanly during torrential storms.'],
      ['amenity', '/əˈmen.ə.ti/', 'noun', 'A useful, enjoyable public feature that enriches daily neighborhood life.', 'Sponge basins double as a lively everyday neighborhood amenity.'],
    ],
    [
      ['Why do traditional asphalt streets flood quickly during severe storms?', ['Smooth surfaces funnel water faster than rigid underground pipes can handle', 'Trees block gutters', 'Ponds freeze', 'Sidewalks absorb too much'], 0, 'Paragraph 1 compares traditional streets to waterproof funnels overwhelming narrow pipes.'],
      ['How do sponge parks serve residents during dry sunny weeks?', ['They stay fenced off', 'Children play soccer across the sunken terraced lawns', 'They store snow plows', 'They host parking lots'], 1, 'Paragraph 2 notes children play soccer across the terraced lawns on sunny weeks.'],
      ['Which three pioneering cities are mentioned in paragraph 2?', ['Paris, Rome, and Athens', 'Seattle, Miami, and Boston', 'Copenhagen, Wuhan, and Rotterdam', 'Tokyo, Kyoto, and Osaka'], 2, 'Paragraph 2 names Copenhagen, Wuhan, and Rotterdam.'],
      ['What happens to stored storm water once sunny skies return?', ['It evaporates instantly', 'It gets bottled', 'It stays stagnant all year', 'It filters down to recharge groundwater and water street trees'], 3, 'Paragraph 3 notes it filters down to recharge groundwater and irrigate street trees.'],
    ],
  ],
  [
    'read-sol-i06', 'Why Shorter Meetings Often Produce Sharper Decisions', 'B1', 'Workplace Craft', 3,
    [
      'Default calendar software quietly nudges almost every workplace discussion into neat sixty-minute blocks. Remarkably, teams almost always expand small status updates to fill the exact hour allotted.',
      'Organizations that switch their default meeting setting to twenty-five minutes notice an instant change in energy. Organizers circulate a three-bullet reading brief five minutes early, skip rambling slide decks, and spend the final five minutes naming exact owners and next deadlines.',
      'Ending thirty-five minutes sooner hands back deep focus time while preventing the sluggish decision fatigue that clouds hour-long conference calls.',
    ],
    [
      ['nudge', '/nʌdʒ/', 'verb', 'To gently push habits in one direction through subtle design defaults.', 'Default sixty-minute calendar settings nudge teams into bloated meetings.'],
      ['allotted', '/əˈlɒt.ɪd/', 'adj', 'Officially set aside or assigned for a task.', 'Discussions naturally stretch to fill whatever time is allotted.'],
      ['rambling', '/ˈræm.blɪŋ/', 'adj', 'Wandering loosely off topic without tight structure.', 'Short timers discourage rambling slide presentations cleanly.'],
      ['fatigue', '/fəˈtiːɡ/', 'noun', 'Mental exhaustion that dulls careful judgment after long strain.', 'Shorter calls reduce late-afternoon decision fatigue noticeably.'],
    ],
    [
      ['Why do minor status meetings often stretch to a full hour?', ['Software defaults nudge teams to fill the allotted sixty minutes', 'Teams enjoy talking slowly', 'Slides take an hour to load', 'Managers mandate long talks'], 0, 'Paragraph 1 blames default sixty-minute calendar settings.'],
      ['What shorter default duration is recommended in paragraph 2?', ['Five minutes', 'Twenty-five minutes', 'Forty-five minutes', 'Ninety minutes'], 1, 'Paragraph 2 suggests twenty-five minutes.'],
      ['How do organized teams spend the final five minutes of a brisk meeting?', ['Sharing weekend photos', 'Reviewing old charts', 'Naming exact owners and next deadlines', 'Scheduling another hour'], 2, 'Paragraph 2 highlights naming exact owners and next deadlines.'],
      ['What helpful resource is circulated five minutes before starting?', ['A thirty-page manual', 'Full expense reports', 'Video recordings', 'A crisp three-bullet reading brief'], 3, 'Paragraph 2 mentions a three-bullet reading brief.'],
    ],
  ],
  [
    'read-sol-i07', 'How Fermented Everyday Foods Shaped Culinary Traditions Worldwide', 'B1', 'Food History', 3,
    [
      'Long before electric refrigerators hummed inside family kitchens, cooks across every continent mastered a brilliant natural preservation craft: gentle fermentation. Using salt, warmth, time, and helpful wild microbes, communities turned perishable harvests into vibrant staples.',
      'Korean households buried earthen jars of cabbage kimchi for snowy winters, Anatolian shepherds cultured thick tangy yogurt, and Central European cellars stocked crisp barrels of sauerkraut alongside crusty sourdough starters.',
      'Today nutritional scientists celebrate those ancestral staples not merely for tangy depth of flavor, but for nurturing diverse gut microbes that support digestion and steady immunity.',
    ],
    [
      ['perishable', '/ˈper.ɪ.ʃə.bəl/', 'adj', 'Spoiling quickly if left fresh without cooling or preservation.', 'Fermentation turned perishable summer vegetables into winter food.'],
      ['microbe', '/ˈmaɪ.kroʊb/', 'noun', 'A tiny microscopic organism such as beneficial yeast or bacteria.', 'Helpful wild microbes create lactic acid that preserves crisp cabbage.'],
      ['tangy', '/ˈtæŋ.i/', 'adj', 'Pleasantly sharp, bright, and mildly sour in flavor.', 'Thick tangy yogurt pairs wonderfully with fresh herbs and warm bread.'],
      ['ancestral', '/ænˈses.trəl/', 'adj', 'Passed down over many past generations within a culture.', 'Modern nutritionists appreciate many ancestral fermented kitchen traditions.'],
    ],
    [
      ['What original practical problem drove ancient cooks to master fermentation?', ['Preserving perishable harvests before electric refrigeration existed', 'Making desserts sweeter', 'Reducing salt use', 'Speeding up baking'], 0, 'Paragraph 1 links fermentation to preserving perishable harvests before refrigerators.'],
      ['Which three regional traditions are named in paragraph 2?', ['Sushi, pizza, and tacos', 'Kimchi, Anatolian yogurt, and sauerkraut/sourdough', 'Coffee, tea, and cocoa', 'Pasta, stew, and pie'], 1, 'Paragraph 2 lists Korean kimchi, Anatolian yogurt, and Central European sauerkraut/sourdough.'],
      ['What four humble ingredients or forces power traditional fermentation?', ['Sugar, ice, steam, and butter', 'Vinegar, foil, ovens, and fans', 'Salt, warmth, time, and helpful wild microbes', 'Oil, pepper, smoke, and snow'], 2, 'Paragraph 1 names salt, warmth, time, and helpful wild microbes.'],
      ['What modern health benefit do scientists link to fermented staples?', ['Instant height growth', 'Better eyesight', 'Faster typing', 'Supporting diverse gut microbes, digestion, and immunity'], 3, 'Paragraph 3 credits nurturing diverse gut microbes for digestion and immunity.'],
    ],
  ],
  [
    'read-sol-i08', 'Why Pedestrianizing Historic Market Streets Boosts Local Shops', 'B2', 'Urban Economics', 3,
    [
      'Whenever city councils propose closing a narrow downtown street to private cars, worried shopkeepers often fear losing loyal customers who expect to park right outside the front window.',
      'Yet post-renovation sales studies from Madrid, Ghent, and Ljubljana repeatedly reveal the exact opposite outcome. Once noisy exhaust and cramped bumpers vanish, sidewalks widen into sunlit outdoor terraces, families linger twice as long, and independent cafés and bookshops record steady revenue gains of ten to twenty-five percent.',
      'Cars rarely stop spontaneously for a handmade scarf or warm pastry; unhurried pedestrians strolling past bright shopfronts do every single day.',
    ],
    [
      ['propose', '/prəˈpoʊz/', 'verb', 'To put forward a formal plan for public discussion.', 'City planners proposed turning three narrow market lanes car-free.'],
      ['linger', '/ˈlɪŋ.ɡər/', 'verb', 'To stay comfortably in a pleasant spot longer than planned.', 'Warm lighting and wide paving invite shoppers to linger happily.'],
      ['spontaneously', '/spɒnˈteɪ.ni.əs.li/', 'adv', 'On a pleasant sudden impulse without planning ahead.', 'Pedestrians stop spontaneously when a bakery window catches their eye.'],
      ['revenue', '/ˈrev.ə.njuː/', 'noun', 'Total sales income earned by a shop or business.', 'Local cafés reported twenty percent revenue growth after pedestrianization.'],
    ],
    [
      ['What initial worry do local merchants often voice before car-free projects?', ['Losing customers who expect to park right outside their doors', 'Too much shade', 'Not enough street signs', 'Higher electricity bills'], 0, 'Paragraph 1 notes shopkeepers fear losing customers who want front-door parking.'],
      ['What sales trend actually follows pedestrianization in cities like Ghent and Ljubljana?', ['A steep drop', 'Steady revenue gains of ten to twenty-five percent', 'Zero change', 'Complete closures'], 1, 'Paragraph 2 cites revenue gains of ten to twenty-five percent.'],
      ['Why do walkable streets generate more everyday impulse purchases?', ['Cars ban bags', 'Buses slow down', 'Unhurried walkers stop spontaneously at inviting shopfronts', 'Prices double'], 2, 'Paragraph 3 contrasts cars rarely stopping with strolling pedestrians stopping spontaneously.'],
      ['How does eliminating noisy traffic change how long families stay downtown?', ['They leave earlier', 'They skip lunch', 'They walk faster', 'They linger twice as long on sunlit terraces'], 3, 'Paragraph 2 observes families linger twice as long.'],
    ],
  ],
  [
    'read-sol-i09', 'How Public Transit Maps Trade Geographic Accuracy for Clarity', 'B2', 'Information Design', 3,
    [
      'If you lay London’s iconic Tube diagram directly over an aerial street photograph, stations appear wildly shifted from their real physical locations — yet millions of newcomers navigate the system seamlessly on day one.',
      'In 1931, electrical draftsman Harry Beck realized underground riders rarely care whether a tunnel curves north-northeast for six hundred meters. What riders actually need is crisp sequence, color-coded lines, forty-five-degree angles, and bold transfer rings showing exactly where routes intersect.',
      'Beck’s bold simplification reshaped visual communication worldwide, proving that removing accurate-but-irrelevant clutter often makes complex systems far clearer.',
    ],
    [
      ['iconic', '/aɪˈkɒn.ɪk/', 'adj', 'Widely admired and instantly recognizable worldwide.', 'Harry Beck’s 1931 Tube diagram became an iconic design classic.'],
      ['seamlessly', '/ˈsiːm.ləs.li/', 'adv', 'Smoothly and effortlessly without confusing hitches.', 'Clear transfer symbols help first-time tourists navigate seamlessly.'],
      ['draftsman', '/ˈdræfts.mən/', 'noun', 'A specialist who draws precise technical diagrams and circuit plans.', 'An electrical draftsman invented the modern subway map style.'],
      ['irrelevant', '/ɪˈrel.ə.vənt/', 'adj', 'Unnecessary for the immediate decision a user needs to make.', 'Trimming irrelevant street curves made station transfers pop instantly.'],
    ],
    [
      ['What surprising fact about London’s Tube diagram opens paragraph 1?', ['Stations do not match true geographic positions on a street photo', 'It shows bus routes only', 'It is drawn in black and white', 'It omits the river'], 0, 'Paragraph 1 notes stations appear wildly shifted from real physical positions.'],
      ['What profession inspired Harry Beck’s 1931 diagram?', ['Botanical painting', 'Electrical drafting (circuit schematics)', 'Maritime sailing', 'Architecture'], 1, 'Paragraph 2 identifies him as an electrical draftsman.'],
      ['What visual elements actually help underground passengers most?', ['Exact elevation numbers', 'Street names above ground', 'Crisp sequence, color lines, 45-degree angles, and bold transfer rings', 'Building heights'], 2, 'Paragraph 2 lists sequence, color-coded lines, 45-degree angles, and transfer rings.'],
      ['What broader design lesson does paragraph 3 draw from Beck’s work?', ['Add every fact possible', 'Avoid bright colors', 'Always match satellite photos', 'Removing accurate-but-irrelevant clutter makes complex systems clearer'], 3, 'Paragraph 3 highlights removing irrelevant clutter for clarity.'],
    ],
  ],
  [
    'read-sol-i10', 'Why Practicing Pronunciation Out Loud Beats Silent Grammar Drills', 'B1', 'Language Fluency', 3,
    [
      'Many dedicated adult learners spend hundreds of quiet hours reading English articles and acing online grammar quizzes, yet still freeze up awkwardly the instant a real conversation starts at an airport or conference.',
      'Speaking involves physical muscle memory just as much as mental vocabulary. Lips, tongues, and breath rhythms need real audible practice to glide smoothly through tricky clusters like "thoroughly," "world," or "comfortable."',
      'Reading even two short paragraphs aloud every morning for five minutes bridges the gap between passive reading recognition and confident spoken flow.',
    ],
    [
      ['ace', '/eɪs/', 'verb', 'To pass a quiz or test easily with top marks.', 'Many learners ace written quizzes while still feeling shy speaking aloud.'],
      ['freeze up', '/friːz ʌp/', 'phrase', 'To hesitate nervously and suddenly lose words under live pressure.', 'Daily aloud reading prevents learners from freezing up in real chats.'],
      ['audible', '/ˈɔː.də.bəl/', 'adj', 'Spoken out loud so your own ears clearly hear the sound.', 'Audible repetition trains both ear and tongue simultaneously.'],
      ['passive', '/ˈpæs.ɪv/', 'adj', 'Understood when reading or hearing, yet not actively produced in speech.', 'Short oral drills turn passive vocabulary into confident active speech.'],
    ],
    [
      ['Why do some strong readers still hesitate during live English conversations?', ['Speaking requires physical muscle memory, not just silent recognition', 'They dislike travel', 'Grammar rules change outdoors', 'Airports are silent'], 0, 'Paragraph 2 explains speaking relies on physical muscle memory.'],
      ['Which three challenging English words are cited in paragraph 2?', ['Cat, dog, and bird', 'Thoroughly, world, and comfortable', 'Table, chair, and desk', 'Blue, green, and red'], 1, 'Paragraph 2 cites "thoroughly," "world," and "comfortable."'],
      ['How much daily aloud reading does paragraph 3 recommend?', ['Two hours nightly', 'Thirty minutes twice daily', 'Two short paragraphs for five minutes every morning', 'One book a week'], 2, 'Paragraph 3 suggests two short paragraphs for five minutes each morning.'],
      ['What gap does daily aloud practice help close?', ['Between work and sleep', 'Between travel and budget', 'Between spelling and typing', 'Between passive reading recognition and confident spoken flow'], 3, 'Paragraph 3 notes bridging passive recognition and confident spoken flow.'],
    ],
  ],
  [
    'read-sol-i11', 'How Wooden Toy Libraries Reduce Clutter and Spark Play', 'B1', 'Family Life', 3,
    [
      'Ask any parent of a toddler what happens six weeks after a birthday party: shiny plastic trucks and singing robots pile up in living-room corners, ignored the moment their novelty fades.',
      'Community toy libraries solve both clutter and boredom elegantly. Families check out three sturdy wooden train sets, balance boards, or wooden puzzle boxes for two weeks, then trade them in cleanly for fresh challenges as children grow.',
      'Kids stay endlessly fascinated by rotating playthings, households save hundreds of dollars, and far less brittle plastic ends up discarded in landfill bins.',
    ],
    [
      ['novelty', '/ˈnɒv.əl.ti/', 'noun', 'The brief excitement of something brand new before it feels ordinary.', 'Most noisy gadgets lose their novelty within three weeks.'],
      ['elegantly', '/ˈel.ɪ.ɡənt.li/', 'adv', 'In a clever, simple, graceful way.', 'Toy lending libraries solve home clutter elegantly.'],
      ['brittle', '/ˈbrɪt.əl/', 'adj', 'Hard yet snapping or breaking easily under rough play.', 'Solid beechwood puzzles outlast brittle plastic toys by decades.'],
      ['discarded', '/dɪˈskɑːr.dɪd/', 'adj', 'Thrown away once broken or outgrown.', 'Sharing quality toys keeps mountains of discarded plastic out of landfills.'],
    ],
    [
      ['What usually happens to new birthday toys after roughly six weeks?', ['Their novelty fades and they pile up ignored in corners', 'They double in value', 'Kids paint them', 'They break in an hour'], 0, 'Paragraph 1 notes novelty fades and toys pile up ignored.'],
      ['How long do families typically borrow toys from a community toy library?', ['Two days', 'Two weeks', 'Six months', 'One year'], 1, 'Paragraph 2 states families check them out for two weeks.'],
      ['What toy materials are praised in paragraph 2?', ['Paper and foil', 'Foam blocks only', 'Sturdy wooden train sets, balance boards, and puzzle boxes', 'Electronic tablets'], 2, 'Paragraph 2 cites sturdy wooden train sets, balance boards, and wooden puzzles.'],
      ['Which three benefits close paragraph 3?', ['Louder homes, faster shopping, and free books', 'Longer naps only', 'More closet space only', 'Engaged children, saved money, and far less plastic landfill waste'], 3, 'Paragraph 3 lists engaged kids, saved money, and less landfill plastic.'],
    ],
  ],
  [
    'read-sol-i12', 'The Surprising Science Behind Why Rain Smells So Distinct', 'B2', 'Natural Science', 3,
    [
      'Seconds before the first fat summer raindrops strike dry pavement after a hot dry spell, an unmistakable earthy perfume rises immediately on the breeze. Scientists actually have a poetic name for it: petrichor.',
      'During dry weeks, plants release subtle protective oils that settle quietly onto warm clay and stone, while harmless soil bacteria produce a compound called geosmin. When falling drops hit porous ground, tiny microscopic air bubbles trap those oils and pop upward into fine mist that human noses can detect even in parts per trillion.',
      'Evolutionary biologists suggest our ancestors relied on that ultra-sharp scent radar to locate fresh water sources across arid landscapes.',
    ],
    [
      ['unmistakable', '/ˌʌn.mɪˈsteɪ.kə.bəl/', 'adj', 'So distinct and familiar that nobody could confuse it with anything else.', 'Warm summer rain releases an unmistakable earthy scent.'],
      ['porous', '/ˈpɔːr.əs/', 'adj', 'Filled with tiny openings that let air and droplets enter easily.', 'Rain hitting porous sun-warmed stone releases tiny fragrant bubbles.'],
      ['compound', '/ˈkɒm.paʊnd/', 'noun', 'A distinct natural chemical substance formed from combined elements.', 'Geosmin is the earthy compound produced by harmless soil bacteria.'],
      ['arid', '/ˈær.ɪd/', 'adj', 'Very dry with scarce rainfall.', 'Sensitive rain detection helped early humans survive arid seasons.'],
    ],
    [
      ['What scientific term names the earthy fragrance of rain hitting dry ground?', ['Petrichor', 'Ozone', 'Humidity', 'Pollen'], 0, 'Paragraph 1 introduces the term petrichor.'],
      ['What produces the earthy compound called geosmin?', ['Pavement paint', 'Harmless soil bacteria', 'Car tires', 'Lightning bolts'], 1, 'Paragraph 2 notes harmless soil bacteria produce geosmin.'],
      ['How do raindrops lift those trapped oils into the air?', ['By melting stone', 'By freezing grass', 'Tiny air bubbles pop upward into fine mist on impact', 'By soaking deep underground'], 2, 'Paragraph 2 explains microscopic bubbles pop upward into fine mist.'],
      ['Why might human noses be extraordinarily sensitive to petrichor?', ['To enjoy gardens', 'To avoid puddles', 'To predict snow', 'Ancestors likely relied on it to locate water in arid landscapes'], 3, 'Paragraph 3 links it to locating fresh water across arid landscapes.'],
    ],
  ],
  [
    'read-sol-i13', 'Why Independent Cinemas Are Thriving Through Curated Evenings', 'B1', 'Arts & Media', 3,
    [
      'With thousands of films available instantaneously on home living-room couches, analysts once predicted neighborhood single-screen cinemas would disappear completely within a decade.',
      'Instead, beloved independent theaters have reinvented moviegoing as a lively social event. Curators pair classic restored 35mm films with short director introductions, lively post-screening Q&A chats, live piano accompaniment for silent comedies, and locally roasted snacks in the lobby.',
      'Audiences gladly put phones away for two shared hours when a cinema feels like a warm cultural salon rather than an anonymous dark box.',
    ],
    [
      ['instantaneously', '/ˌɪn.stənˈteɪ.ni.əs.li/', 'adv', 'Immediately with a single tap and zero waiting.', 'Streaming brings thousands of titles instantaneously to home screens.'],
      ['curate', '/kjʊˈreɪt/', 'verb', 'To select and pair cultural works thoughtfully around a theme.', 'Independent cinemas curate thoughtful classics alongside fresh debuts.'],
      ['accompaniment', '/əˈkʌm.pə.ni.mənt/', 'noun', 'Live music played alongside a film or stage performance.', 'Live piano accompaniment brought the 1925 silent comedy roaring to life.'],
      ['salon', '/səˈlɒn/', 'noun', 'An inviting gathering space for arts, ideas, and warm conversation.', 'Thoughtful programming turns an old theater into a cultural salon.'],
    ],
    [
      ['Why did analysts once predict neighborhood independent cinemas would vanish?', ['Streaming offers thousands of films instantaneously at home', 'Tickets were too cheap', 'Projectors ran out of bulbs', 'Actors stopped filming'], 0, 'Paragraph 1 cites instant home streaming of thousands of films.'],
      ['Which special musical touch is mentioned for silent comedies?', ['Heavy metal bands', 'Live piano accompaniment', 'Recorded radio ads', 'Brass marches'], 1, 'Paragraph 2 mentions live piano accompaniment for silent comedies.'],
      ['What happens after some curated screenings to make the night social?', ['Immediate lights out', 'Free popcorn contests', 'Lively post-screening Q&A chats', 'Long commercials'], 2, 'Paragraph 2 lists director introductions and post-screening Q&A chats.'],
      ['What warm atmosphere convinces audiences to put away their phones for two hours?', ['Strict guards', 'Bright spotlights', 'Free parking', 'Feeling part of a shared cultural salon rather than an anonymous box'], 3, 'Paragraph 3 contrasts a warm cultural salon against an anonymous dark box.'],
    ],
  ],
  [
    'read-sol-i14', 'How Micro-Credentials Help Mid-Career Professionals Pivot Smoothly', 'B2', 'Career Growth', 3,
    [
      'Not every thirty-five-year-old accountant or teacher hoping to pick up data visualization or sustainable supply-chain planning can quit work for two full years to pursue a traditional master’s degree.',
      'Focused university micro-credentials — typically eight-to-twelve-week evening certificates built around real portfolio case studies — bridge that practical gap cleanly. Learners apply fresh analytical tools directly at their current jobs on Monday morning rather than waiting years to graduate.',
      'Employers increasingly value concrete project portfolios alongside classic diplomas, making modular lifelong learning a realistic path for mid-career reinvention.',
    ],
    [
      ['pivot', '/ˈpɪv.ət/', 'verb', 'To shift thoughtfully into a fresh adjacent career direction.', 'Short focused certificates help experienced professionals pivot smoothly.'],
      ['portfolio', '/pɔːrtˈfoʊ.li.oʊ/', 'noun', 'A curated collection of concrete finished projects proving real skill.', 'Hiring managers carefully review real analytical portfolios today.'],
      ['modular', '/ˈmɒd.jə.lər/', 'adj', 'Built from compact, stackable self-contained units you combine over time.', 'Modular study fits cleanly alongside full-time family responsibilities.'],
      ['reinvention', '/ˌriː.ɪnˈven.ʃən/', 'noun', 'Renewing your career path with updated skills and direction.', 'Lifelong courses make mid-career reinvention practical and affordable.'],
    ],
    [
      ['Why are traditional two-year degrees impractical for many mid-career adults?', ['Many cannot quit full-time jobs for two full years', 'Universities ban adults over thirty', 'Books cost too much', 'Courses have no exams'], 0, 'Paragraph 1 notes working adults often cannot quit work for two years.'],
      ['How long does a typical university micro-credential usually run?', ['Two days', 'Eight to twelve weeks', 'Four full years', 'One weekend'], 1, 'Paragraph 2 specifies eight-to-twelve-week evening certificates.'],
      ['What practical advantage do evening certificate learners enjoy right away?', ['Guaranteed double salary', 'Skipping interviews', 'Applying fresh tools directly at work on Monday morning', 'Free laptops'], 2, 'Paragraph 2 notes applying analytical tools directly at current jobs immediately.'],
      ['What evidence of skill do modern employers increasingly value alongside diplomas?', ['Attendance sheets', 'Long resumes', 'Memorized dates', 'Concrete finished project portfolios'], 3, 'Paragraph 3 highlights concrete project portfolios alongside classic diplomas.'],
    ],
  ],
  [
    'read-sol-i15', 'Why Restoring Wetlands Protects Farms From Both Floods and Droughts', 'B2', 'Ecology', 3,
    [
      'Throughout the twentieth century, marshy river floodplains were routinely drained and straightened into concrete ditches to gain extra pastureland. Only after repeated extremes hit did hydrologists grasp how costly losing those natural sponges truly was.',
      'Healthy sedge marshes and beaver-built ponds act like natural water batteries. During heavy spring snowmelt, wide reed beds slow raging crests and protect downstream towns from ruinous mudslides; during parched August droughts, those same saturated meadows release cool water steadily back into creeks.',
      'Farmers who partner with conservation trusts to re-wet marginal low-lying fields often see steadier summer wells and richer pollinator harvests across neighboring orchards.',
    ],
    [
      ['hydrologist', '/haɪˈdrɒl.ə.dʒɪst/', 'noun', 'A scientist who studies how water moves through rivers, soils, and valleys.', 'Hydrologists measure how marshes slow sudden spring flood waves.'],
      ['parched', '/pɑːrtʃt/', 'adj', 'Extremely dry and cracked from prolonged summer drought.', 'Restored marshes keep streams flowing gently through parched August weeks.'],
      ['saturated', '/ˈsætʃ.ə.reɪ.tɪd/', 'adj', 'Holding full stored water smoothly like a deep wet sponge.', 'Saturated peat soils feed cool mountain creeks all summer.'],
      ['marginal', '/ˈmɑːr.dʒɪ.nəl/', 'adj', 'Poorly drained or low-yielding for conventional crops.', 'Re-wetting marginal low fields boosts surrounding farm resilience.'],
    ],
    [
      ['Why were many marshy river floodplains originally drained in the twentieth century?', ['To gain extra pastureland', 'To build airports', 'To plant pine forests', 'To stop snowfall'], 0, 'Paragraph 1 states they were drained to gain extra pastureland.'],
      ['What helpful comparison does paragraph 2 use for healthy marshes and ponds?', ['Giant umbrellas', 'Natural water batteries', 'Concrete walls', 'Steel pipes'], 1, 'Paragraph 2 calls them natural water batteries.'],
      ['How do restored wetlands help during parched August droughts?', ['By blocking sunlight', 'By freezing overnight', 'By releasing stored cool water steadily back into creeks', 'By raising wind'], 2, 'Paragraph 2 explains saturated meadows release cool water steadily back into creeks.'],
      ['What unexpected benefit do participating farmers notice in neighboring orchards?', ['Shorter trees', 'Earlier snow', 'Zero weeds', 'Steadier summer wells and richer pollinator harvests'], 3, 'Paragraph 3 reports steadier summer wells and richer pollinator harvests.'],
    ],
  ],
  [
    'read-sol-i16', 'How Cooking With Seasonal Produce Saves Money Without Trying', 'B1', 'Smart Food', 3,
    [
      'Buying pale winter tomatoes flown six thousand kilometers in refrigerated cargo planes always costs twice as much while tasting faintly of chilled cardboard.',
      'Aligning simple weekly menus with what local farms harvest abundantly right now flips both price and flavor instantly. Crisp cabbage, sweet roasted squash, and citrus brighten January tables for pennies, while juicy peaches, heirloom tomatoes, and green beans peak effortlessly in July.',
      'Even checking one two-minute seasonal produce chart before grocery shopping trims weekly food bills noticeably while making basic home meals shine.',
    ],
    [
      ['align', '/əˈlaɪn/', 'verb', 'To match your habits thoughtfully with natural rhythms or seasons.', 'Aligning menus with seasonal harvests improves both flavor and budgets.'],
      ['abundantly', '/əˈbʌn.dənt.li/', 'adv', 'In rich, generous, plentiful quantities.', 'Local orchards harvest sweet pears abundantly every October.'],
      ['cargo', '/ˈkɑːr.ɡoʊ/', 'noun', 'Goods transported long distances by plane, ship, or freight truck.', 'Air-freighted out-of-season berries carry steep cargo costs.'],
      ['trim', '/trɪm/', 'verb', 'To reduce everyday spending smoothly without feeling deprived.', 'Seasonal shopping can trim monthly grocery spending by twenty percent.'],
    ],
    [
      ['Why are out-of-season winter tomatoes both pricey and bland?', ['They are flown long distances in refrigerated cargo planes', 'Shops paint them', 'Farmers forget salt', 'They grow too fast'], 0, 'Paragraph 1 notes long refrigerated flights double cost while hurting flavor.'],
      ['Which winter produce items are recommended for January tables?', ['Peaches and cherries', 'Crisp cabbage, sweet roasted squash, and citrus', 'Strawberries and figs', 'Sweet corn and melons'], 1, 'Paragraph 2 lists crisp cabbage, sweet squash, and citrus for January.'],
      ['Which summer favorites peak effortlessly in July?', ['Turnips and chestnuts', 'Dried oats only', 'Juicy peaches, heirloom tomatoes, and green beans', 'Winter kale'], 2, 'Paragraph 2 names juicy peaches, heirloom tomatoes, and green beans.'],
      ['What quick pre-shopping check does paragraph 3 suggest?', ['Calling ten farms', 'Reading five cookbooks', 'Growing wheat indoors', 'Checking a two-minute seasonal produce chart'], 3, 'Paragraph 3 suggests checking a two-minute seasonal chart.'],
    ],
  ],
  [
    'read-sol-i17', 'Why Good Architecture Pays Close Attention to Morning Light', 'B2', 'Architecture', 3,
    [
      'Two apartments with the exact same square footage can feel worlds apart emotionally: one feels dim and cramped by noon, while the other glows effortlessly from breakfast right through late afternoon.',
      'Thoughtful architects study exact sun arcs before sketching a single interior wall. Placing kitchens toward crisp eastern sunrise wakes households gently, tucking deep summer overhangs above southern windows blocks scorching July glare, and positioning mirrors or pale lime plaster opposite glass bounces soft daylight deep into narrow hallways.',
      'Designing with daylight first cuts artificial lighting bills while lifting residents’ daily mood far more than costly luxury countertops ever could.',
    ],
    [
      ['square footage', '/skwer ˈfʊt.ɪdʒ/', 'phrase', 'Total floor area inside a home or apartment.', 'Smart sunlight design makes modest square footage feel spacious.'],
      ['overhang', '/ˈoʊ.vər.hæŋ/', 'noun', 'An extended roof edge that shades windows from high summer sun.', 'Deep wooden overhangs keep south-facing rooms cool in July.'],
      ['plaster', '/ˈplæs.tər/', 'noun', 'Smooth traditional wall coating made from lime or gypsum.', 'Pale matte lime plaster bounces warm daylight softly across rooms.'],
      ['arc', '/ɑːrk/', 'noun', 'The curved path the sun travels across the sky each season.', 'Architects chart seasonal sun arcs before placing living-room glass.'],
    ],
    [
      ['Which direction do thoughtful architects like facing morning kitchens toward?', ['Crisp eastern sunrise', 'Due north', 'Inside dark shafts', 'West only'], 0, 'Paragraph 2 favors eastern sunrise for kitchens.'],
      ['How do deep overhangs above southern windows help in summer?', ['They collect rain', 'They block high scorching July glare', 'They trap winter wind', 'They hold plants'], 1, 'Paragraph 2 explains overhangs block scorching July glare.'],
      ['What simple interior trick bounces natural light deeper into narrow hallways?', ['Dark velvet curtains', 'Extra ceiling bulbs', 'Pale lime plaster or mirrors placed opposite windows', 'Heavy oak doors'], 2, 'Paragraph 2 mentions mirrors or pale lime plaster opposite glass.'],
      ['What outperforms expensive luxury countertops for lifting daily mood?', ['Bright wallpaper', 'Bigger televisions', 'Heated floors', 'Designing thoughtfully with natural daylight first'], 3, 'Paragraph 3 states daylight lifts mood far more than luxury countertops.'],
    ],
  ],
  [
    'read-sol-i18', 'How Amateur Choirs Build Belonging Faster Than Networking Mixers', 'B1', 'Social Wellbeing', 3,
    [
      'Moving to a brand-new city as an adult makes building genuine friendships surprisingly tricky. Awkward business mixers filled with rehearsed elevator pitches often leave newcomers feeling even lonelier than before.',
      'Joining a no-audition neighborhood choir works completely differently. Within ten minutes of breathing together, laughing over missed altos, and blending four-part harmonies in a school hall, shy strangers experience rapid social warmth. Psychologists actually measure measurable rises in group trust after just one hour of synchronized singing.',
      'Nobody asks what your job title is while warming up vocal scales — shared music builds effortless community from week one.',
    ],
    [
      ['rehearsed', '/rɪˈhɜːrst/', 'adj', 'Practiced stiffly beforehand so it feels slightly unnatural.', 'Choir rooms feel warmer than stiff, rehearsed networking pitches.'],
      ['synchronized', '/ˈsɪŋ.krə.naɪzd/', 'adj', 'Happening cleanly in shared rhythm and timing together.', 'Synchronized group singing releases warm bonding chemistry rapidly.'],
      ['audition', '/ɔːˈdɪʃ.ən/', 'noun', 'A formal solo tryout test before joining a performing group.', 'Many welcoming neighborhood choirs require no audition at all.'],
      ['belonging', '/bɪˈlɒŋ.ɪŋ/', 'noun', 'The warm reassuring feeling of being truly accepted in a community.', 'Weekly music practice creates lasting neighborhood belonging.'],
    ],
    [
      ['Why do traditional adult networking mixers often leave newcomers feeling lonely?', ['Stiff, rehearsed elevator pitches feel awkward and impersonal', 'Rooms have no chairs', 'Events run too early', 'Music is too loud'], 0, 'Paragraph 1 points to awkward mixers filled with rehearsed elevator pitches.'],
      ['What do psychologists measure after just one hour of synchronized group singing?', ['Higher blood pressure', 'Measurable rises in group trust and social warmth', 'Faster memory tests', 'Better posture only'], 1, 'Paragraph 2 notes measurable rises in group trust after one hour.'],
      ['What stressful career question rarely dominates choir warmups?', ['What song comes next', 'Where the hall is', 'What your job title is', 'What time rehearsal ends'], 2, 'Paragraph 3 highlights that nobody asks what your job title is.'],
      ['What barrier do welcoming community choirs intentionally remove?', ['Evening rehearsals', 'Sheet music', 'Group breathing', 'Formal solo auditions'], 3, 'Paragraph 2 explicitly cites no-audition neighborhood choirs.'],
    ],
  ],
  [
    'read-sol-i19', 'Why Repairable Electronics Are Winning Over Frustrated Buyers', 'B2', 'Consumer Tech', 3,
    [
      'For fifteen years, sleek smartphones and wireless earbuds grew steadily thinner — and quietly glued completely shut. When a two-year-old battery faded to half capacity, owners were told replacing the entire device was cheaper than opening its sealed glass case.',
      'Growing right-to-repair laws in Europe alongside modular phone and laptop startups are shifting that tide decisively. Consumers can now swap worn laptop keyboards, upgrade memory sticks, or install a fresh battery using a single standard screwdriver in five minutes.',
      'Shoppers increasingly recognize that genuine engineering elegance lies not in disposable gloss, but in thoughtful hardware designed to serve reliably for seven years.',
    ],
    [
      ['sealed', '/siːld/', 'adj', 'Glued or fused shut tightly so ordinary owners cannot open or mend it.', 'Sealed batteries used to cut good laptops down to three-year lifespans.'],
      ['shift the tide', '/ʃɪft ðə taɪd/', 'phrase', 'To reverse a long-running trend decisively in a healthier direction.', 'Right-to-repair standards are shifting the tide toward modular gadgets.'],
      ['capacity', '/kəˈpæs.ə.ti/', 'noun', 'The maximum charge or energy a battery can comfortably store.', 'Swapping an aging battery restores full day-long capacity in minutes.'],
      ['disposable', '/dɪˈspoʊ.zə.bəl/', 'adj', 'Built cheaply to be thrown away rather than repaired.', 'Buyers are tiring of glossy, disposable electronics.'],
    ],
    [
      ['What hidden downside came with ultra-thin glued smartphones and earbuds?', ['Replacing a tired battery often forced discarding the whole device', 'Screens grew too bright', 'Speakers became heavier', 'Chargers vanished'], 0, 'Paragraph 1 notes glued cases forced full replacement when batteries faded.'],
      ['What single simple tool lets owners upgrade newer modular laptops?', ['A soldering torch', 'One standard screwdriver', 'Industrial presses', 'Laser cutters'], 1, 'Paragraph 2 specifies a single standard screwdriver in five minutes.'],
      ['Which region’s right-to-repair laws are cited as helping shift industry practice?', ['Antarctica', 'South Pacific islands', 'Europe', 'Arctic circles'], 2, 'Paragraph 2 mentions growing right-to-repair laws in Europe.'],
      ['How long do buyers want thoughtful modern hardware to serve reliably?', ['Six months', 'Two years', 'Ten months', 'Seven years'], 3, 'Paragraph 3 states designed to serve reliably for seven years.'],
    ],
  ],
  [
    'read-sol-i20', 'How Quiet Trail Etiquette Keeps National Parks Welcoming for All', 'B1', 'Outdoors', 3,
    [
      'As weekend hiking booms in popularity near major cities, narrow alpine switchbacks and mossy forest footpaths now welcome thousands of visitors every sunny Sunday. A few simple unwritten rules keep those shared trails serene and safe.',
      'Seasoned hikers yield smoothly to uphill climbers who are working harder for breath, step cleanly onto durable rock rather than crushing delicate trailside wildflowers, and keep phone music strictly inside personal earbuds so everyone can hear wind through pine needles.',
      'Packing out every fruit peel and greeting passing walkers with a friendly nod leaves wild canyons spotless for the next morning’s sunrise.',
    ],
    [
      ['switchback', '/ˈswɪtʃ.bæk/', 'noun', 'A steep zigzag trail curving back and forth up a mountain slope.', 'Hikers paused briefly along the rocky switchback to catch their breath.'],
      ['yield', '/jiːld/', 'verb', 'To step politely aside so another hiker can pass smoothly.', 'Downhill walkers always yield to climbers heading uphill.'],
      ['serene', '/səˈriːn/', 'adj', 'Deeply calm, quiet, and undisturbed.', 'Leaving Bluetooth speakers at home keeps forest paths serene.'],
      ['durable', '/ˈdʊr.ə.bəl/', 'adj', 'Hard-wearing and not easily damaged by footsteps.', 'Step aside onto durable stone rather than fragile moss.'],
    ],
    [
      ['Who has the right of way on narrow steep trails?', ['Uphill climbers working harder for breath', 'Fastest runners', 'Largest tour groups', 'Downhill hikers'], 0, 'Paragraph 2 states hikers yield smoothly to uphill climbers.'],
      ['Where should you step when letting another walker pass?', ['Onto blooming wildflowers', 'Onto durable rock or bare trail edge', 'Into stream beds', 'Behind tall bushes'], 1, 'Paragraph 2 recommends stepping cleanly onto durable rock.'],
      ['Why should trail music stay inside personal earbuds?', ['Speakers are heavy', 'Batteries freeze', 'So everyone else can enjoy wind and natural quiet', 'Rangers charge fees'], 2, 'Paragraph 2 notes keeping wind through pine needles audible for everyone.'],
      ['What organic snack waste should hikers still carry back home?', ['Nothing — toss all peels', 'Plastic wrappers only', 'Glass bottles only', 'Every fruit peel and wrapper alike'], 3, 'Paragraph 3 explicitly specifies packing out every fruit peel.'],
    ],
  ],
  [
    'read-sol-i21', 'Why Clear Onboarding Guides Make New Teammates Feel Valued', 'B1', 'Team Culture', 3,
    [
      'Starting a new job often feels like stepping onto a moving carousel: acronyms fly past in chat rooms, nobody remembers where key templates live, and newcomers hesitate to interrupt busy colleagues every ten minutes.',
      'Thoughtful teams prepare a crisp five-page "Week One Welcome Guide" before a new hire even logs in. It decodes internal acronyms in plain English, lists who owns each project area, and pairs the newcomer with a friendly peer buddy for relaxed coffee check-ins during their first fortnight.',
      'Teams that invest two hours maintaining a living welcome guide cut ramp-up stress dramatically and turn hesitant first weeks into confident momentum.',
    ],
    [
      ['acronym', '/ˈæk.rə.nɪm/', 'noun', 'A short abbreviation formed from initial letters of a phrase.', 'Decoding team acronyms immediately saves newcomers endless confusion.'],
      ['fortnight', '/ˈfɔːrt.naɪt/', 'noun', 'A period of two full consecutive weeks.', 'Daily coffee check-ins during the first fortnight build warm trust.'],
      ['ramp-up', '/ˈræmp.ʌp/', 'noun', 'The initial learning curve while a new hire gets fully up to speed.', 'Clear guides shorten stressful onboarding ramp-up dramatically.'],
      ['decode', '/diːˈkoʊd/', 'verb', 'To explain confusing jargon clearly in plain everyday words.', 'Good documentation decodes insider shortcuts for fresh teammates.'],
    ],
    [
      ['What vivid comparison opens paragraph 1 for starting a disorganised new job?', ['Stepping onto a moving carousel', 'Climbing a quiet hill', 'Opening a gift box', 'Reading a map'], 0, 'Paragraph 1 compares it to stepping onto a moving carousel.'],
      ['How long is the practical welcome guide recommended in paragraph 2?', ['Fifty dense chapters', 'A crisp five-page guide', 'One sticky note', 'Two hundred slides'], 1, 'Paragraph 2 mentions a crisp five-page Week One Welcome Guide.'],
      ['Who supports the newcomer with relaxed coffee check-ins during their first two weeks?', ['External auditors', 'The building guard', 'A friendly peer buddy', 'Clients'], 2, 'Paragraph 2 mentions pairing with a friendly peer buddy.'],
      ['About how much upkeep effort keeps a team’s welcome guide current?', ['Three full weeks', 'Zero updates ever', 'A full-time clerk', 'Roughly two hours of maintenance'], 3, 'Paragraph 3 cites investing two hours maintaining a living guide.'],
    ],
  ],
  [
    'read-sol-i22', 'How Traditional Windcatchers Cool Desert Homes Without Power', 'B2', 'Vernacular Engineering', 3,
    [
      'Long before electric compressors existed, master builders in Yazd and along the Persian Gulf kept thick earthen courtyard homes ten to twelve degrees cooler than scorching forty-five-degree desert air outside.',
      'Their secret stood gracefully above every skyline: tall brick windcatchers, or badgirs, whose angled vertical vents capture high breezy drafts, channel cool air downward over shaded basement water pools, and vent stale warm air cleanly out the leeward side.',
      'Today sustainable architects from Arizona to Seville are adapting those centuries-old passive airflow principles to slash modern cooling demand cleanly.',
    ],
    [
      ['compressor', '/kəmˈpres.ər/', 'noun', 'The noisy electric pump inside modern air-conditioning units.', 'Passive cooling reduces reliance on power-hungry compressors.'],
      ['leeward', '/ˈliː.wərd/', 'adj', 'Facing away from the oncoming wind so warm air exhausts smoothly.', 'Warm indoor air exits gently through the leeward vent shaft.'],
      ['channel', '/ˈtʃæn.əl/', 'verb', 'To guide moving air or water smoothly along a planned path.', 'Brick shafts channel high breezes down toward shaded rooms.'],
      ['vernacular', '/vərˈnæk.jə.lər/', 'adj', 'Traditional local building craft evolved to fit a region’s climate.', 'Vernacular desert engineering offers brilliant lessons for hot cities.'],
    ],
    [
      ['How much cooler could traditional windcatcher homes stay compared with outdoor desert air?', ['Ten to twelve degrees cooler', 'One degree cooler', 'Thirty degrees cooler', 'The exact same temperature'], 0, 'Paragraph 1 cites ten to twelve degrees cooler.'],
      ['What local Persian name is given for these graceful brick towers?', ['Arcades', 'Badgirs', 'Domes', 'Cisterns'], 1, 'Paragraph 2 names them badgirs.'],
      ['What interior feature further chilled incoming air inside the basement?', ['Electric fans', 'Blocks of steel', 'Shaded basement water pools', 'Glass roofs'], 2, 'Paragraph 2 explains air passes over shaded basement water pools.'],
      ['Which two modern sunny regions are adapting these ancient passive principles?', ['Alaska and Norway', 'Ireland and Scotland', 'Canada and Finland', 'Arizona and Seville'], 3, 'Paragraph 3 cites architects from Arizona to Seville.'],
    ],
  ],
  [
    'read-sol-i23', 'Why Writing Brief Weekly Work Logs Aids Annual Performance Reviews', 'B1', 'Career Habits', 3,
    [
      'When annual review season rolls around in November, even hardworking professionals draw a blank trying to recall the knotty client issue they rescued way back in February or the onboarding handbook they drafted in April.',
      'Spending five quiet minutes every Friday afternoon adding three plain bullet points to a private "Wins & Lessons" document solves that memory gap effortlessly. Record specific problems solved, helpful teammate feedback, and measurable outcomes while details remain vivid.',
      'Come review time, you walk into your manager’s office grounded in clear facts rather than scrambling nervously through nine months of buried email threads.',
    ],
    [
      ['draw a blank', '/drɔː ə blæŋk/', 'phrase', 'To be temporarily unable to remember a detail from months earlier.', 'Without notes, most people draw a blank on winter achievements.'],
      ['knotty', '/ˈnɒt.i/', 'adj', 'Tangled, tricky, and demanding patient problem-solving.', 'She untangled a knotty billing error before launch day.'],
      ['scramble', '/ˈskræm.bəl/', 'verb', 'To rush frantically searching at the last minute.', 'Weekly logs spare you from scrambling through old emails in November.'],
      ['grounded', '/ˈɡraʊn.dɪd/', 'adj', 'Calmly supported by clear, accurate real-world facts.', 'Walking into reviews grounded in clear numbers builds quiet confidence.'],
    ],
    [
      ['What common frustration strikes professionals during November annual reviews?', ['Drawing a blank on concrete accomplishments from earlier months', 'Too many holidays', 'Broken keyboards', 'Short meetings'], 0, 'Paragraph 1 notes drawing a blank on February and April wins.'],
      ['How much time does paragraph 2 advise spending on a weekly work log?', ['One full hour', 'Five quiet minutes every Friday afternoon', 'Thirty minutes daily', 'Two days in June'], 1, 'Paragraph 2 recommends five quiet minutes every Friday afternoon.'],
      ['How many bullet points make a crisp weekly entry?', ['Twenty paragraphs', 'One single word', 'Three plain bullet points', 'A full slide deck'], 2, 'Paragraph 2 suggests adding three plain bullet points.'],
      ['What stressful habit does a running log spare you from at review time?', ['Taking vacations', 'Writing emails', 'Speaking politely', 'Scrambling nervously through nine months of buried email threads'], 3, 'Paragraph 3 notes avoiding scrambling through buried email threads.'],
    ],
  ],
  [
    'read-sol-i24', 'How Public Stairway Gardens Transform Steep Hillside Cities', 'B1', 'Urban Exploration', 3,
    [
      'Steep hilly cities such as San Francisco, Lisbon, and Valparaíso feature hundreds of narrow public staircases climbing smoothly between residential avenues where buses could never squeeze.',
      'In recent decades, neighbors have adopted many of those forgotten concrete flights, lining the edges with drought-tolerant lavender, mosaic tile risers, painted handrails, and small wooden benches at panoramic mid-climb landings.',
      'What once felt like an exhausting shortcut now invites joggers, sketchers, and curious travelers to pause halfway up and admire sweeping rooftop harbor views.',
    ],
    [
      ['riser', '/ˈraɪ.zər/', 'noun', 'The upright vertical front face of each individual staircase step.', 'Volunteers decorated sixty concrete risers with bright ceramic tiles.'],
      ['landing', '/ˈlæn.dɪŋ/', 'noun', 'A flat resting platform partway up a long flight of stairs.', 'A sunny bench on the middle landing frames the bay view beautifully.'],
      ['drought-tolerant', '/draʊt ˈtɒl.ər.ənt/', 'adj', 'Able to thrive happily through dry summers with little watering.', 'Drought-tolerant lavender and rosemary border the sunlit steps.'],
      ['panoramic', '/ˌpæn.əˈræm.ɪk/', 'adj', 'Offering a wide, sweeping, unobstructed view over roofs or sea.', 'Every hillside landing rewards climbers with panoramic harbor sights.'],
    ],
    [
      ['Which three hilly cities are celebrated for public neighborhood staircases?', ['San Francisco, Lisbon, and Valparaíso', 'Amsterdam, Berlin, and Warsaw', 'Chicago, Dallas, and Miami', 'Cairo, Lima, and Milan'], 0, 'Paragraph 1 names San Francisco, Lisbon, and Valparaíso.'],
      ['What decorative artistic touch have volunteers added to step risers?', ['Carpet strips', 'Colorful mosaic tiles', 'Neon signs', 'Steel gates'], 1, 'Paragraph 2 mentions mosaic tile risers.'],
      ['What thoughtful seating addition helps climbers enjoy views comfortably?', ['Swinging ropes', 'Plastic stools', 'Small wooden benches at panoramic mid-climb landings', 'Folding beds'], 2, 'Paragraph 2 notes wooden benches at panoramic landings.'],
      ['Why do public staircases exist in those hillside streets?', ['To charge tolls', 'To host markets', 'To block rain', 'To link avenues too steep and narrow for buses'], 3, 'Paragraph 1 notes connecting avenues where buses could never squeeze.'],
    ],
  ],
];

export const SOLSTICE_INTERMEDIATE_READINGS_A: ReadingPassage[] = ROWS.map(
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
