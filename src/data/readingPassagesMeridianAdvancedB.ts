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
    'read-mr-a25', 'The Myth of the Frictionless Supply Chain', 'C1', 'Operations Strategy', 4,
    [
      'For three decades, multinational manufacturers worshipped "just-in-time" inventory—trimming warehouse stock to mere hours of production so capital remained liquid rather than tied up on dusty shelves. In tranquil macroeconomic weather, the model yielded enviable quarterly margins.',
      'Yet extreme leanness eliminates shock absorbers. When a single semiconductor foundry halts after an earthquake or a canal blocks for six days, firms lacking buffer inventory discover that pennies saved on warehousing translate into millions lost in idled assembly lines.',
      'Boards are now pivoting from pure efficiency toward "just-in-case" resilience: dual-sourcing critical subcomponents across continents, maintaining strategic safety stocks, and stress-testing tier-three suppliers that once lurked invisible beneath primary vendor contracts.',
    ],
    [
      ['liquid', '/ˈlɪk.wɪd/', 'adj', 'Readily available as cash or easily convertible assets.', 'Lean warehouses kept corporate capital liquid for share buybacks.'],
      ['buffer', '/ˈbʌf.ər/', 'noun', 'A reserve cushion kept to absorb unexpected shocks or delays.', 'Maintaining a three-week component buffer averted factory shutdowns.'],
      ['pivot', '/ˈpɪv.ət/', 'verb', 'To shift strategic direction deliberately in response to new realities.', 'Automakers pivoted toward multi-region battery sourcing after 2021.'],
      ['lurk', '/lɜːrk/', 'verb', 'To remain hidden or unnoticed until a problem surfaces.', 'Single-source dependencies often lurk deep inside tier-three sub-suppliers.'],
    ],
    [
      ['Why did manufacturers favor just-in-time inventory during stable decades?', ['Because warehouses were banned in industrial zones', 'Because keeping minimal stock freed up capital and boosted quarterly margins', 'Because shipping canals never experienced congestion', 'Because raw materials spoiled within hours'], 1, 'Paragraph 1 notes trimming stock kept capital liquid and produced enviable quarterly margins.'],
      ['What vulnerability does extreme leanness expose during disruptions?', ['Higher retail marketing costs', 'Lack of buffer stock turns brief upstream stoppages into costly factory halts', 'Too many competing regional suppliers', 'Excessive employee overtime'], 1, 'Paragraph 2 explains missing buffer inventory leads to millions lost in idled assembly lines.'],
      ['Which concrete measure belongs to the "just-in-case" shift?', ['Eliminating safety stock entirely', 'Dual-sourcing key parts and auditing hidden tier-three suppliers', 'Relying on a single mega-foundry for volume discounts', 'Halting international exports'], 1, 'Paragraph 3 cites dual-sourcing, strategic safety stocks, and stress-testing tier-three suppliers.'],
      ['Why were tier-three suppliers previously a blind spot?', ['They operated exclusively offline', 'They sat hidden beneath primary vendor contracts without direct oversight', 'They refused to ship by sea', 'They produced only packaging tape'], 1, 'Paragraph 3 notes tier-three suppliers once lurked invisible beneath primary vendor contracts.'],
    ],
  ],
  [
    'read-mr-a26', 'Algorithmic Opacity and the Right to Explanation', 'C2', 'Technology Ethics', 4,
    [
      'When a bank officer declines a mortgage or a parole board denies early release, democratic norms entitle affected citizens to know which decisive facts drove the verdict so they can contest errors. Deep neural scoring systems complicate that safeguard because millions of interdependent weights resist tidy linear summaries.',
      'Proponents of pure accuracy argue that demanding transparent, human-auditable models sacrifices predictive precision. Legal scholars counter that high-stakes public decisions—allocating healthcare, bail, or welfare benefits—require legitimacy and contestability, not merely a two-percent gain in statistical fit.',
      'Emerging governance standards therefore stratify oversight by risk: black-box predictors may power movie recommendations freely, whereas credit, medical triage, and judicial tools face mandatory interpretability audits and human-in-the-loop appeal channels.',
    ],
    [
      ['opacity', '/əʊˈpæs.ə.ti/', 'noun', 'The quality of being closed off, unclear, or impossible to inspect internally.', 'Algorithmic opacity makes challenging erroneous credit denials nearly impossible.'],
      ['contestability', '/kənˌtes.təˈbɪl.ə.ti/', 'noun', 'The practical ability of an affected person to challenge a decision fairly.', 'Public-sector automation must preserve due process and contestability.'],
      ['stratify', '/ˈstræt.ɪ.faɪ/', 'verb', 'To classify or divide into distinct tiers based on risk or importance.', 'Modern AI regulations stratify obligations from minimal to high-risk domains.'],
      ['triage', '/ˈtriː.ɑːʒ/', 'noun', 'Prioritizing urgent cases when clinical or institutional resources are scarce.', 'Automated hospital triage systems require rigorous bias auditing.'],
    ],
    [
      ['Why do deep neural scoring systems strain traditional due-process expectations?', ['They take weeks to calculate a score', 'Millions of interacting weights cannot be easily translated into clear human reasons', 'They cannot process numerical records', 'Courts prohibit computers from printing notices'], 1, 'Paragraph 1 notes millions of interdependent weights resist tidy linear summaries.'],
      ['What core trade-off is debated in paragraph 2?', ['Hardware cost versus battery life', 'Marginal predictive accuracy versus public legitimacy and contestability', 'Open-source licenses versus corporate tax rates', 'English versus multilingual interfaces'], 1, 'Paragraph 2 contrasts a slight gain in statistical fit against legitimacy and contestability in high-stakes decisions.'],
      ['How do emerging regulatory frameworks handle different application areas?', ['By banning neural networks across all industries', 'By scaling audit and interpretability rules according to the level of human risk', 'By exempting healthcare and finance from review', 'By requiring public votes on every algorithm'], 1, 'Paragraph 3 explains oversight is stratified by risk—lenient for movies, strict for credit, medicine, and justice.'],
      ['Why do citizens need to know the decisive facts behind an adverse verdict?', ['To copy the bank’s proprietary software', 'So they can identify and contest factual mistakes or unfair criteria', 'To lower national interest rates', 'To avoid filing tax returns'], 1, 'Paragraph 1 explains knowing decisive facts allows citizens to contest errors.'],
    ],
  ],
  [
    'read-mr-a27', 'The Unseen Labor of Open-Source Maintenance', 'C1', 'Software Economics', 4,
    [
      'Beneath nearly every commercial banking app, aviation booking engine, and streaming service lies an intricate lattice of free, open-source software libraries. Yet a startling fraction of these critical foundations—encryption parsers, time-zone tables, compression utilities—are maintained late at night by one or two unpaid volunteers.',
      'This asymmetry creates a classic public-goods dilemma: trillion-dollar enterprises extract immense reliability from shared code while rarely funding the unglamorous maintenance work of patching vulnerabilities, triaging bug reports, and reviewing pull requests.',
      'After several high-profile supply-chain security incidents exposed the peril of burned-out solo maintainers, philanthropic foundations and major cloud vendors began pooling recurring fellowships to turn fragile volunteer hobbies into sustainable digital infrastructure.',
    ],
    [
      ['lattice', '/ˈlæt.ɪs/', 'noun', 'An interwoven framework or network of interconnected parts.', 'Modern web platforms rest on a deep lattice of open-source dependencies.'],
      ['unglamorous', '/ʌnˈɡlæm.ər.əs/', 'adj', 'Lacking public prestige or excitement despite being vital.', 'Security patching is unglamorous work that prevents billion-dollar breaches.'],
      ['triage', '/ˈtriː.ɑːʒ/', 'verb', 'To sort incoming issues by urgency and severity for action.', 'Solo maintainers spend weekends triaging hundreds of user bug reports.'],
      ['fellowship', '/ˈfel.əʊ.ʃɪp/', 'noun', 'A funded grant supporting independent research or public-interest work.', 'Multi-year fellowships let core maintainers focus on security full time.'],
    ],
    [
      ['What surprising reality about modern digital infrastructure does paragraph 1 reveal?', ['Banks write every single line of code from scratch', 'Vital shared open-source libraries often rely on one or two unpaid volunteers', 'Commercial apps are prohibited from using open-source code', 'Time-zone software never requires updates'], 1, 'Paragraph 1 highlights critical libraries maintained late at night by one or two unpaid volunteers.'],
      ['Why does the passage describe open-source maintenance as a "public-goods dilemma"?', ['Because code is legally classified as government property', 'Because wealthy firms benefit enormously without consistently funding routine upkeep', 'Because volunteers refuse corporate donations on principle', 'Because open-source licenses expire annually'], 1, 'Paragraph 2 explains enterprises extract reliability while rarely funding unglamorous maintenance.'],
      ['What finally prompted cloud vendors and foundations to establish maintainer fellowships?', ['A decline in computer science enrollments', 'High-profile supply-chain security incidents linked to overstretched maintainers', 'A ban on proprietary databases', 'Rising electricity costs at data centers'], 1, 'Paragraph 3 points to high-profile supply-chain security incidents exposing maintainer burnout.'],
      ['Which tasks are cited as examples of unglamorous maintenance work?', ['Designing marketing logos and keynote slides', 'Patching security flaws, triaging bugs, and reviewing code submissions', 'Writing press releases for investors', 'Negotiating office leases'], 1, 'Paragraph 2 lists patching vulnerabilities, triaging bug reports, and reviewing pull requests.'],
    ],
  ],
  [
    'read-mr-a28', 'Soil Carbon and the Arithmetic of Regenerative Farming', 'C1', 'Agronomy', 4,
    [
      'Intensive tilling turns crop residues rapidly into short-term fertility, yet over decades it fractures fungal networks, exposes topsoil to wind erosion, and oxidizes stored organic carbon back into atmospheric carbon dioxide.',
      'Regenerative practices—combining no-till seeding, diverse winter cover crops, and rotational grazing—slowly rebuild soil organic matter. Darker, sponge-like humus not only sequesters measurable carbon but also retains vastly more rainwater during droughts, shielding harvests from volatile weather.',
      'Soil scientists nonetheless caution against treating farmland carbon offsets as a painless license to keep burning fossil fuels: soil sequestration saturates after a few decades and reverses swiftly if a future landowner resumes deep plowing.',
    ],
    [
      ['oxidize', '/ˈɒk.sɪ.daɪz/', 'verb', 'To combine chemically with oxygen, often releasing carbon dioxide.', 'Repeated deep plowing oxidizes humus and thins fertile topsoil.'],
      ['sequester', '/sɪˈkwes.tər/', 'verb', 'To capture and lock away carbon within soil, trees, or rock.', 'Perennial grasslands sequester carbon deep within root zones.'],
      ['saturate', '/ˈsætʃ.ə.reɪt/', 'verb', 'To reach maximum capacity beyond which no more can be absorbed.', 'Soil carbon storage gradually saturates as fields approach ecological equilibrium.'],
      ['humus', '/ˈhjuː.məs/', 'noun', 'Dark, nutrient-rich organic component of soil formed from decayed plant matter.', 'Rich humus acts like a biological sponge during midsummer dry spells.'],
    ],
    [
      ['What long-term damage is linked to intensive repeated tilling?', ['It lowers winter snowfall', 'It disrupts fungal networks, accelerates erosion, and releases soil carbon', 'It prevents seeds from germinating in spring', 'It turns soil overly acidic overnight'], 1, 'Paragraph 1 notes tilling fractures fungal networks, increases erosion, and oxidizes organic carbon.'],
      ['Beyond storing carbon, what immediate agronomic benefit does richer humus give farmers?', ['Eliminating the need for crop rotation', 'Higher rainwater retention that buffers harvests against drought', 'Automatic resistance to every insect pest', 'Twice as many growing seasons per year'], 1, 'Paragraph 2 notes sponge-like humus retains far more rainwater during droughts.'],
      ['Why do scientists warn against relying on soil carbon credits to excuse fossil-fuel emissions?', ['Soil cannot absorb any carbon at all', 'Storage eventually saturates and can be undone if deep plowing resumes', 'Cover crops release methane constantly', 'Farmers dislike measuring soil moisture'], 1, 'Paragraph 3 cites saturation after a few decades and swift reversal if plowing resumes.'],
      ['Which three practices are grouped under regenerative agriculture in paragraph 2?', ['Chemical fumigation, mono-cropping, and flood irrigation', 'No-till seeding, diverse cover crops, and rotational grazing', 'Hydroponics, greenhouse heating, and synthetic mulch', 'Aerial spraying, deep dredging, and terracing'], 1, 'Paragraph 2 explicitly lists no-till seeding, diverse winter cover crops, and rotational grazing.'],
    ],
  ],
  [
    'read-mr-a29', 'The Cognitive Burden of Context Switching', 'C1', 'Cognitive Psychology', 4,
    [
      'Modern knowledge workers pride themselves on multitasking—fielding chat notifications while drafting a proposal and glancing at spreadsheets between calls. Laboratory experiments reveal that the human brain does not execute complex cognitive tasks in parallel; it toggles rapidly between them, paying a measurable toll on every jump.',
      'Psychologist Sophie Leroy termed this drag "attention residue": even after you close an email thread and return to a strategic memo, a fraction of working memory remains snagged on the unfinished message for fifteen to twenty minutes.',
      'Teams that defend uninterrupted ninety-minute focus blocks and batch non-urgent messages twice a day rarely answer inquiries dramatically slower, yet their analytical depth and error rates improve markedly.',
    ],
    [
      ['toggle', '/ˈtɒɡ.əl/', 'verb', 'To switch rapidly back and forth between two states or tasks.', 'Toggling between Slack and spreadsheets fractures analytical reasoning.'],
      ['attention residue', '/əˈten.ʃən ˈrez.ɪ.djuː/', 'phrase', 'Lingering mental focus stuck on a prior task after switching to a new one.', 'Unfinished inbox threads leave heavy attention residue during deep work.'],
      ['snag', '/snæɡ/', 'verb', 'To get caught or held up unexpectedly on an obstacle.', 'Working memory snags on unresolved alerts even after tabs are closed.'],
      ['batch', '/bætʃ/', 'verb', 'To group similar small tasks together to handle in one dedicated window.', 'Batching routine emails twice daily preserves long stretches of focus.'],
    ],
    [
      ['What do cognitive experiments show about human "multitasking" on complex work?', ['Experienced managers process three memos simultaneously', 'The brain switches rapidly between tasks rather than running them in parallel', 'Multitasking speeds up accuracy by twenty percent', 'Only visual tasks interfere with each other'], 1, 'Paragraph 1 states the brain toggles rapidly rather than executing complex tasks in parallel.'],
      ['What is "attention residue"?', ['Eye fatigue caused by bright monitors', 'Lingering working memory still occupied by a previous unfinished task', 'Forgetting passwords after lunch', 'Physical restlessness during long meetings'], 1, 'Paragraph 2 defines attention residue as working memory remaining snagged on a prior message after switching.'],
      ['How long can attention residue impair focus after a brief interruption?', ['Roughly two seconds', 'Fifteen to twenty minutes', 'Exactly three hours', 'Until the following morning'], 1, 'Paragraph 2 cites fifteen to twenty minutes of lingering cognitive drag.'],
      ['What practical workplace norm does paragraph 3 endorse?', ['Keeping chat alerts audible at all times', 'Protecting ninety-minute focus blocks and batching routine messages', 'Holding hourly live check-ins', 'Banning written memos entirely'], 1, 'Paragraph 3 recommends uninterrupted 90-minute blocks and twice-daily message batching.'],
    ],
  ],
  [
    'read-mr-a30', 'Why Language Extinction Diminishes Human Knowledge', 'C2', 'Anthropology', 4,
    [
      'Roughly seven thousand languages are spoken across the globe today, yet linguists project that nearly half may fall silent before the century closes as urbanization and global media concentrate commerce into a handful of dominant tongues.',
      'When an indigenous or regional language disappears, humanity loses far more than poetic vocabulary. Encoded inside endangered lexicons are centuries of empirical ecological knowledge—botanical classifications of medicinal plants, nuanced terms for shifting sea-ice hazards, and seasonal migration calendars never transcribed into academic journals.',
      'Community-led revitalization initiatives—from Maori language-nest preschools to digital audio archives curated by elders—demonstrate that decline is neither natural nor inevitable when political will aligns with local pride.',
    ],
    [
      ['lexicon', '/ˈlek.sɪ.kən/', 'noun', 'The complete stock of words and specialized terms in a language.', 'Arctic lexicons distinguish dozens of subtle snow and sea-ice textures.'],
      ['empirical', '/ɪmˈpɪr.ɪ.kəl/', 'adj', 'Derived from direct observation and lived experience rather than pure theory.', 'Indigenous plant names often preserve generations of empirical pharmacology.'],
      ['transcribe', '/trænˈskraɪb/', 'verb', 'To record spoken language or oral knowledge into written form.', 'Elders collaborated with linguists to transcribe oral navigational chants.'],
      ['revitalization', '/ˌriː.vaɪ.tə.laɪˈzeɪ.ʃən/', 'noun', 'Restoring active vitality and everyday intergenerational use to a language.', 'Immersion preschools proved pivotal in regional language revitalization.'],
    ],
    [
      ['What proportion of the world’s living languages could disappear this century?', ['Fewer than five percent', 'Nearly half of roughly seven thousand languages', 'More than ninety-five percent', 'Only languages without alphabets'], 1, 'Paragraph 1 reports linguists project nearly half of roughly 7,000 languages may fall silent.'],
      ['Beyond literature and poetry, what practical heritage is lost when a language vanishes?', ['Modern industrial patents', 'Generations of empirical botanical, environmental, and seasonal knowledge', 'International trade tariffs', 'Architectural blueprints'], 1, 'Paragraph 2 details medicinal plant classifications, sea-ice hazard terms, and migration calendars.'],
      ['Why are Maori language-nest preschools cited in paragraph 3?', ['To show that digital apps replace classroom teachers', 'As proof that community-led efforts can reverse language decline', 'To argue that only island nations face language loss', 'To illustrate ancient writing systems'], 1, 'Paragraph 3 cites them alongside audio archives to prove decline is neither natural nor inevitable.'],
      ['What primary forces accelerate global language consolidation?', ['Mountain geography and colder climates', 'Urbanization and globalized media concentrating commerce into dominant languages', 'Declining global literacy rates', 'Overcrowded university linguistics departments'], 1, 'Paragraph 1 attributes consolidation to urbanization and global media.'],
    ],
  ],
  [
    'read-mr-a31', 'The Silent Crisis of Groundwater Depletion', 'C1', 'Hydrology', 4,
    [
      'Drying reservoirs command instant television headlines because shrinking shorelines are unmistakably visible. Underground aquifers, which supply roughly forty percent of the world’s irrigated crops and drinking water for two billion people, vanish far more quietly beneath our feet.',
      'Satellite gravimetry missions such as NASA’s GRACE pair have transformed hydrology by detecting tiny shifts in Earth’s gravitational pull as subterranean water tables drop. Their measurements reveal that major breadbaskets—from India’s Punjab to America’s High Plains—are pumping fossil water accumulated over millennia far faster than rainfall can replenish it.',
      'Stabilizing these unseen reserves requires pairing precision drip irrigation and crop-choice reforms with transparent metering so farmers act as collective stewards rather than racing each other to drill ever-deeper wells.',
    ],
    [
      ['aquifer', '/ˈæk.wɪ.fər/', 'noun', 'An underground layer of porous rock or sediment holding extractable groundwater.', 'Deep aquifers sustain agriculture long after surface rivers run dry.'],
      ['gravimetry', '/ɡræˈvɪm.ə.tri/', 'noun', 'Measuring minute variations in gravitational force to map hidden mass changes.', 'Orbital gravimetry tracks groundwater loss across entire river basins.'],
      ['replenish', '/rɪˈplen.ɪʃ/', 'verb', 'To refill or restore a depleted natural reserve.', 'Seasonal snowmelt can no longer replenish over-pumped desert basins.'],
      ['metering', '/ˈmiː.tər.ɪŋ/', 'noun', 'Measuring exact water extraction volumes using installed gauges.', 'Transparent well metering underpins fair regional water-sharing accords.'],
    ],
    [
      ['Why does groundwater depletion receive less immediate media attention than shrinking reservoirs?', ['Aquifers hold very little drinking water', 'Subterranean water loss is invisible from the surface', 'Agriculture rarely relies on underground wells', 'Rivers replenish aquifers overnight'], 1, 'Paragraph 1 contrasts unmistakable reservoir shorelines with aquifers vanishing quietly underground.'],
      ['How do GRACE satellites measure underground water changes from orbit?', ['By photographing dry riverbeds in infrared', 'By detecting subtle changes in Earth’s local gravitational pull', 'By bouncing radio beams down farm wells', 'By measuring cloud humidity above oceans'], 1, 'Paragraph 2 explains satellite gravimetry detects tiny shifts in gravitational pull as water tables drop.'],
      ['What makes "fossil water" especially perilous to over-pump?', ['It contains toxic crude oil', 'It accumulated over thousands of years and refills far slower than extraction rates', 'It evaporates immediately in daylight', 'It cannot pass through drip irrigation pipes'], 1, 'Paragraph 2 notes fossil water accumulated over millennia is pumped far faster than rainfall can replenish it.'],
      ['What race dynamic does transparent metering help curb?', ['Cities building taller dams than neighboring states', 'Individual farmers drilling progressively deeper wells in competition with neighbors', 'Shipping companies competing for canal slots', 'Utilities lowering residential electricity rates'], 1, 'Paragraph 3 notes metering helps farmers steward reserves collectively rather than racing to drill deeper wells.'],
    ],
  ],
  [
    'read-mr-a32', 'Why Great Negotiators Separate Positions from Interests', 'C1', 'Conflict Resolution', 4,
    [
      'High-stakes negotiations frequently stall because both parties lock onto rigid opening positions—"we demand a thirty-percent discount" or "we cannot ship before November"—turning dialogue into an ego contest where any concession feels like defeat.',
      'Pioneered by the Harvard Negotiation Project, integrative bargaining shifts attention beneath surface demands to underlying interests: the supplier refusing a price cut may actually need guaranteed multi-year volume to satisfy lenders, while the buyer pressing for discounts may primarily need predictable cash flow.',
      'Once hidden interests surface, negotiators can craft asymmetric trades—exchanging longer contract duration for staggered payment terms—creating mutual value rather than merely slicing a fixed pie into smaller wedges.',
    ],
    [
      ['concession', '/kənˈseʃ.ən/', 'noun', 'Something yielded or given up in order to reach an agreement.', 'Framing talks around shared goals prevents every concession from feeling like surrender.'],
      ['integrative', '/ˈɪn.tɪ.ɡrə.tɪv/', 'adj', 'Aiming to expand joint value so both sides gain rather than competing zero-sum.', 'Integrative negotiation uncovers creative options neither side envisioned initially.'],
      ['staggered', '/ˈstæɡ.ərd/', 'adj', 'Spread out across spaced intervals rather than falling all at once.', 'Staggered milestone payments eased the startup’s quarterly cash strain.'],
      ['fixed pie', '/ˌfɪkst ˈpaɪ/', 'phrase', 'The zero-sum assumption that one party’s gain must equal the other’s loss.', 'Escaping the fixed-pie mindset opens room for win-win trade-offs.'],
    ],
    [
      ['Why do rigid opening positions often paralyze negotiations?', ['They violate commercial law', 'They turn discussion into an ego struggle where yielding feels like defeat', 'They take too long to write down', 'They reveal confidential profits immediately'], 1, 'Paragraph 1 notes rigid positions turn dialogue into an ego contest where concessions feel like defeat.'],
      ['How does integrative bargaining break a price-versus-deadline deadlock?', ['By walking out of the room repeatedly', 'By uncovering the deeper financial or operational interests behind each demand', 'By splitting the numerical difference exactly in half', 'By replacing human negotiators with sealed bids'], 1, 'Paragraph 2 explains shifting focus from surface demands to underlying interests like volume certainty or cash flow.'],
      ['In the passage’s example, what asymmetric trade satisfies both supplier and buyer?', ['Canceling the contract entirely', 'Trading a longer multi-year commitment for staggered payment terms', 'Lowering product quality to cut material costs', 'Hiring an external arbitrator to set prices'], 1, 'Paragraph 3 gives exchanging longer contract duration for staggered payment terms.'],
      ['What metaphor represents zero-sum negotiation in the closing sentence?', ['A steep mountain climb', 'Slicing a fixed pie into smaller wedges', 'Sailing against the wind', 'Building a brick wall'], 1, 'Paragraph 3 contrasts creating mutual value with merely slicing a fixed pie.'],
    ],
  ],
  [
    'read-mr-a33', 'The Reinvention of Public Libraries as Civic Infrastructure', 'C1', 'Sociology', 4,
    [
      'When search engines and e-readers entered everyday life, commentators routinely predicted that municipal libraries would become quaint relics housing silent stacks of paper. Instead, urban sociologists now describe public libraries as "palaces for the people"—vital social infrastructure holding fragmented neighborhoods together.',
      'Crucially, libraries remain among the last indoor public spaces where anyone may sit for hours, study, access gigabit internet, borrow tools or museum passes, and seek warmth during heatwaves without facing any expectation to purchase a coffee or display a membership badge.',
      'Measuring a library solely by book circulation misses its quiet multiplier effect: helping immigrants navigate civic paperwork, teaching older adults digital safety, and offering teenagers a safe third place after school.',
    ],
    [
      ['relic', '/ˈrel.ɪk/', 'noun', 'An outdated survivor from an earlier era.', 'Far from becoming dusty relics, neighborhood branches draw record foot traffic.'],
      ['social infrastructure', '/ˌsəʊ.ʃəl ˈɪn.frə.strʌk.tʃər/', 'phrase', 'Physical public places and organizations that foster everyday community ties.', 'Parks, plazas, and libraries form the backbone of urban social infrastructure.'],
      ['multiplier effect', '/ˈmʌl.tɪ.plaɪ.ər ɪˌfekt/', 'phrase', 'Broader indirect benefits that amplify the initial value of an investment.', 'Early literacy classes create a lifelong educational multiplier effect.'],
      ['third place', '/ˌθɜːrd ˈpleɪs/', 'phrase', 'A welcoming social environment separate from both home and workplace.', 'Libraries offer a free third place accessible across every income bracket.'],
    ],
    [
      ['What prediction about public libraries failed to materialize?', ['That libraries would start charging parking fees', 'That search engines and e-readers would render them obsolete relics', 'That cities would stop printing newspapers', 'That teenagers would prefer physical encyclopedias'], 1, 'Paragraph 1 notes commentators predicted search engines and e-readers would make libraries quaint relics.'],
      ['What distinguishes libraries from almost all other indoor gathering places?', ['They stay open strictly at midnight', 'Visitors face no commercial obligation to buy anything or hold paid membership', 'They prohibit laptop computers', 'They serve gourmet espresso'], 1, 'Paragraph 2 highlights being able to stay and use resources without buying anything or showing a paid badge.'],
      ['Why is book checkout volume an incomplete metric for a modern library’s impact?', ['Because e-books cannot be counted accurately', 'Because it overlooks civic support, digital literacy coaching, and safe community gathering', 'Because most patrons buy books elsewhere', 'Because libraries no longer lend fiction'], 1, 'Paragraph 3 cites civic paperwork help, digital safety classes, and a safe third place for youth.'],
      ['What does sociologist Eric Klinenberg’s phrase "palaces for the people" capture in this passage?', ['Lavish marble architecture reserved for scholars', 'Accessible civic spaces that strengthen neighborhood cohesion', 'Private university reading rooms', 'Historic royal archives converted into hotels'], 1, 'Paragraph 1 links the phrase to vital social infrastructure holding fragmented neighborhoods together.'],
    ],
  ],
  [
    'read-mr-a34', 'Dark-Sky Reserves and the Ecology of Artificial Night', 'C1', 'Astronomy & Ecology', 4,
    [
      'More than eighty percent of the global population now lives beneath skyglow bright enough to erase the Milky Way from naked-eye view. Yet light pollution is far more than a lament for amateur astronomers; unshielded LED floodlights disrupt biological rhythms forged across three billion years of reliable alternation between sunlit days and dark nights.',
      'Nocturnal pollinators visit markedly fewer wildflowers under glowing streetlights, disoriented migratory songbirds collide with illuminated office towers, and newly hatched sea turtles crawl fatally inland toward beachfront hotels instead of moonlit surf.',
      'Unlike long-lived greenhouse gases or persistent industrial plastics, light pollution vanishes the very instant a switch flips. Shielded downward-pointing fixtures, warm amber color temperatures, and motion-triggered timers preserve pedestrian safety while restoring starlight and nocturnal ecosystems almost overnight.',
    ],
    [
      ['skyglow', '/ˈskaɪ.ɡləʊ/', 'noun', 'Diffuse artificial brightness scattering across the night sky over cities.', 'Urban skyglow hides faint constellations even dozens of miles from downtown.'],
      ['lament', '/ləˈment/', 'noun', 'A heartfelt expression of grief, regret, or loss.', 'Light pollution is an ecological hazard, not merely an aesthetic lament.'],
      ['unshielded', '/ʌnˈʃiːl.dɪd/', 'adj', 'Lacking a hood or cover to direct light strictly downward.', 'Unshielded streetlamps waste energy by spilling glare straight into the sky.'],
      ['persistent', '/pəˈsɪs.tənt/', 'adj', 'Remaining intact in the environment for decades or centuries.', 'Unlike persistent chemical pollutants, glare leaves zero lasting residue once dimmed.'],
    ],
    [
      ['How does artificial night lighting affect wildlife according to paragraph 2?', ['It boosts crop pollination overnight', 'It disrupts nocturnal pollinators, disorients migrating birds, and misleads sea turtle hatchlings', 'It increases songbird nesting rates', 'It warms coastal ocean currents'], 1, 'Paragraph 2 details effects on nocturnal pollinators, migratory birds, and sea turtle hatchlings.'],
      ['What makes light pollution uniquely encouraging to remediate compared with plastics or carbon?', ['It requires international treaties to measure', 'It disappears instantaneously once fixtures are properly shielded or dimmed', 'It occurs only in capital cities', 'It fades naturally during full moons'], 1, 'Paragraph 3 emphasizes light pollution vanishes the very instant a switch flips.'],
      ['Which lighting design changes protect night skies without compromising street safety?', ['Eliminating all urban streetlights permanently', 'Downward-shielded fixtures, warm amber wavelengths, and motion timers', 'Switching to brighter blue-white floodlights', 'Painting sidewalks matte black'], 1, 'Paragraph 3 recommends shielded downward fixtures, warm amber temperatures, and motion-triggered timers.'],
      ['Roughly what share of humanity lives under skyglow obscuring the Milky Way?', ['About twenty percent', 'Half of rural villagers', 'Over eighty percent of the global population', 'Fewer than ten percent'], 2, 'Paragraph 1 cites more than eighty percent of the global population.'],
    ],
  ],
  [
    'read-mr-a35', 'The Survivorship Bias Hiding Inside Success Stories', 'C1', 'Critical Thinking', 4,
    [
      'During World War II, statistician Abraham Wald examined returning bombers riddled with bullet holes along their wings and fuselages. Military officers initially proposed reinforcing those heavily scarred panels, until Wald pointed out a crucial blind spot: the aircraft that took hits to their engines or cockpits never made it back to the runway to be inspected.',
      'The exact same survivorship bias distorts business journalism and self-help literature. Best-selling biographies celebrate college dropouts who built iconic tech giants while leaving silent the thousands of equally bold founders whose ventures collapsed without a book deal.',
      'Calibrating real-world odds requires deliberately hunting for the missing denominator—studying failed projects, discontinued products, and quiet near-misses alongside celebrated triumphs.',
    ],
    [
      ['fuselage', '/ˈfjuː.zə.lɑːʒ/', 'noun', 'The main central body structure of an aircraft.', 'Inspectors logged every puncture across each bomber’s wings and fuselage.'],
      ['survivorship bias', '/səˈvaɪ.və.ʃɪp ˈbaɪ.əs/', 'phrase', 'The logical error of drawing conclusions solely from examples that passed a selection filter.', 'Survivorship bias makes risky careers appear far safer than they truly are.'],
      ['calibrate', '/ˈkæl.ɪ.breɪt/', 'verb', 'To adjust or check estimates carefully against reality.', 'Reviewing failure rates helps investors calibrate expected returns realistically.'],
      ['denominator', '/dɪˈnɒm.ɪ.neɪ.tər/', 'noun', 'The full underlying population needed to calculate an accurate probability.', 'Without knowing the total denominator of applicants, a few success stories mislead.'],
    ],
    [
      ['Why did Abraham Wald advise armoring areas where returning planes showed NO bullet holes?', ['Because the wings were already too heavy', 'Because hits to those unscarred vital zones were fatal and prevented planes from returning', 'Because enemy gunners avoided cockpits', 'Because metal sheets were scarce'], 1, 'Paragraph 1 explains planes hit in engines or cockpits never returned to be inspected.'],
      ['How does survivorship bias skew popular business biographies?', ['They exaggerate accounting regulations', 'They spotlight rare runaway winners while ignoring thousands of similar ventures that failed', 'They focus exclusively on manufacturing industries', 'They omit interviews with founders'], 1, 'Paragraph 2 contrasts celebrated billionaire dropouts with the silent thousands whose ventures collapsed.'],
      ['What does "hunting for the missing denominator" mean in paragraph 3?', ['Hiring more university mathematicians', 'Actively examining failures and near-misses to judge true probabilities', 'Ignoring all historical case studies', 'Counting only profitable quarters'], 1, 'Paragraph 3 defines it as studying failed projects, discontinued products, and near-misses alongside successes.'],
      ['What is the unifying lesson of Wald’s bombers and modern startup stories?', ['Armor slows down innovation', 'Visible survivors systematically hide the fatal risks that eliminated non-survivors', 'Statistics cannot apply to entrepreneurship', 'Biographies should be verified by military analysts'], 1, 'Both illustrate how looking only at surviving examples hides the real distribution of risks and failures.'],
    ],
  ],
  [
    'read-mr-a36', 'Thermal Batteries and the Hard Problem of Industrial Heat', 'C1', 'Clean Energy', 4,
    [
      'Public climate debates concentrate heavily on passenger cars and household solar panels, yet nearly a quarter of global energy consumption goes toward scorching industrial heat—melting glass, curing cement, pasteurizing food, and drying paper pulp around the clock.',
      'Lithium-ion batteries excel at powering vehicles and short grid peaks, but storing multi-day gigawatts of thousand-degree process heat chemically remains prohibitively costly. Thermal batteries sidestep that hurdle with startling simplicity: during sunny or windy hours when renewable electricity turns dirt-cheap, resistive elements heat insulated chambers of firebricks, crushed volcanic rock, or molten salt.',
      'Because refractory bricks cost a fraction of mined battery minerals and hold heat for days with minimal loss, industrial parks can convert intermittent wind and solar surges into steady, zero-carbon steam on demand.',
    ],
    [
      ['prohibitively', '/prəˈhɪb.ɪ.tɪv.li/', 'adv', 'To an extent so high that it prevents practical adoption.', 'Chemical grid storage remains prohibitively expensive for high-temperature furnaces.'],
      ['sidestep', '/ˈsaɪd.step/', 'verb', 'To avoid or bypass a difficult obstacle through an alternative approach.', 'Thermal storage sidesteps lithium supply bottlenecks using abundant minerals.'],
      ['refractory', '/rɪˈfræk.tər.i/', 'adj', 'Capable of withstanding extreme temperatures without melting or cracking.', 'Refractory carbon bricks store energy cleanly above fifteen hundred degrees Celsius.'],
      ['intermittent', '/ˌɪn.təˈmɪt.ənt/', 'adj', 'Occurring at irregular intervals rather than continuously.', 'Heat storage turns intermittent midday solar surpluses into round-the-clock factory steam.'],
    ],
    [
      ['What overlooked share of world energy demand does paragraph 1 spotlight?', ['Residential air conditioning', 'High-temperature industrial process heat for factories', 'Ocean cruise liners', 'Street lighting'], 1, 'Paragraph 1 notes nearly a quarter of global energy powers industrial heat for glass, cement, food, and paper.'],
      ['How do thermal batteries capture cheap renewable electricity?', ['By splitting seawater into liquid nitrogen', 'By heating insulated firebricks, volcanic rock, or molten salt with resistive elements', 'By spinning giant underground flywheels', 'By charging stacks of electric-car packs'], 1, 'Paragraph 2 explains resistive elements heat insulated chambers of firebricks, volcanic rock, or molten salt.'],
      ['Why are refractory bricks attractive for factory decarbonization?', ['They generate electricity directly from sunlight', 'They are inexpensive compared with battery metals and retain heat for days with low loss', 'They require zero insulation', 'They replace concrete in building foundations'], 1, 'Paragraph 3 notes refractory bricks cost a fraction of battery minerals and hold heat for days with minimal loss.'],
      ['What mismatch between renewable energy and factories do thermal batteries solve?', ['Factories need steady round-the-clock heat while wind and solar output fluctuates', 'Wind turbines cannot operate near industrial parks', 'Solar panels produce alternating current only', 'Factories run exclusively at midday'], 1, 'Paragraph 3 explains they convert intermittent renewable surges into steady, zero-carbon steam on demand.'],
    ],
  ],
  [
    'read-mr-a37', 'The Craft of Disagreeing Well in High-Trust Teams', 'C1', 'Leadership', 4,
    [
      'Superficially harmonious conference rooms often mask a fragile culture. When colleagues nod politely through flawed product plans to avoid awkwardness, unspoken doubts do not vanish—they migrate into hallway murmurs and passive delays weeks later.',
      'Organizational researcher Amy Edmondson showed that psychological safety is frequently misunderstood as perpetual niceness. In high-performing hospital wards and aviation crews, safety actually looks like candid intellectual friction: junior members feel secure enough to challenge a senior’s assumption before an avoidable error cascades.',
      'Leaders cultivate productive dissent by rewarding the messenger who flags uncomfortable data early, critiquing ideas strictly on evidence rather than identity, and explicitly separating open debate from unified execution once a call is made.',
    ],
    [
      ['superficially', '/ˌsuː.pəˈfɪʃ.əl.i/', 'adv', 'Only on the surface, without reflecting deeper reality.', 'Superficially polite meetings can conceal severe strategic misalignment.'],
      ['cascade', '/kæˈskeɪd/', 'verb', 'To trigger a chain reaction of worsening failures.', 'One unchecked cockpit assumption can cascade into an operational crisis.'],
      ['dissent', '/dɪˈsent/', 'noun', 'Open expression of an opinion differing from the prevailing view.', 'Constructive dissent strengthens strategy far more than uniform applause.'],
      ['unified', '/ˈjuː.nɪ.faɪd/', 'adj', 'Aligned together behind a single shared commitment.', 'After vigorous debate, mature teams move into unified execution.'],
    ],
    [
      ['What tends to happen when teams suppress disagreement to keep meetings pleasant?', ['Flawed plans somehow self-correct', 'Unspoken doubts resurface later as hallway complaints and quiet delays', 'Projects ship twice as quickly', 'Junior staff stop attending meetings'], 1, 'Paragraph 1 notes unspoken doubts migrate into hallway murmurs and passive delays.'],
      ['How does the passage clarify Amy Edmondson’s concept of psychological safety?', ['It means never criticizing a colleague’s proposal', 'It enables candid, evidence-based challenge across hierarchy before errors escalate', 'It eliminates performance evaluations', 'It applies solely to remote software companies'], 1, 'Paragraph 2 contrasts perpetual niceness with candid intellectual friction where juniors can challenge seniors safely.'],
      ['What sequence of leadership habits encourages healthy disagreement?', ['Punishing dissenters privately', 'Rewarding early risk flags, focusing critique on evidence, and aligning clearly after decisions', 'Voting anonymously on every minor task', 'Excluding senior executives from brainstorming'], 1, 'Paragraph 3 lists rewarding messengers, critiquing ideas on evidence, and separating debate from unified execution.'],
      ['Why are aviation crews and hospital wards cited as benchmarks?', ['They never hold meetings', 'High-stakes settings prove candor prevents fatal cascading errors', 'They employ only senior specialists', 'They rely entirely on automated checklists'], 1, 'Paragraph 2 shows how candid friction in hospitals and cockpits catches errors before they cascade.'],
    ],
  ],
  [
    'read-mr-a38', 'Why Maps Are Never Purely Neutral Mirrors', 'C2', 'Cartography', 4,
    [
      'Every flat world map begins with an unavoidable mathematical compromise: peeling a spherical planet onto a rectangular sheet inevitably stretches either area, shape, distance, or compass direction. Gerardus Mercator’s celebrated 1569 projection preserved angles for oceanic navigation, yet inflated polar landmasses so dramatically that Greenland appears to rival Africa—a continent fourteen times its size.',
      'Beyond geometric distortion, cartographers exercise quiet editorial power with every omission and boundary line. Deciding which neighborhood names appear in bold serif, which informal settlements vanish into blank gray, or which border is drawn dashed rather than solid shapes how generations visualize territory and belonging.',
      'Modern critical cartography treats maps not as passive mirrors of geography, but as authored arguments—indispensable tools best read with the same skepticism we bring to any persuasive essay or statistical chart.',
    ],
    [
      ['projection', '/prəˈdʒek.ʃən/', 'noun', 'A mathematical method for transferring Earth’s curved surface onto a flat plane.', 'Equal-area map projections correct the visual inflation of northern continents.'],
      ['omission', '/əˈmɪʃ.ən/', 'noun', 'The deliberate or unintentional act of leaving something out.', 'Cartographic omissions can render marginalized communities invisible to planners.'],
      ['serif', '/ˈser.ɪf/', 'noun', 'A small decorative stroke finishing the ends of letters in classic typefaces.', 'Capital cities often appear in prominent serif lettering on atlas plates.'],
      ['authored', '/ˈɔː.θərd/', 'adj', 'Created deliberately by a human maker carrying choices and perspective.', 'Recognizing datasets as authored artifacts sharpens media literacy.'],
    ],
    [
      ['Why is every flat world map mathematically imperfect?', ['Satellite cameras blur polar clouds', 'Flattening a sphere onto a plane forces trade-offs among area, shape, distance, and angles', 'Printing ink expands unevenly on paper', 'Continents drift noticeably every decade'], 1, 'Paragraph 1 explains projecting a sphere onto a rectangle inevitably distorts at least one geometric property.'],
      ['What visual distortion made the 1569 Mercator projection famous?', ['It shrinks North America to half its true scale', 'It keeps compass angles accurate while vastly inflating polar landmasses like Greenland', 'It places the equator at the top edge', 'It omits the Pacific Ocean'], 1, 'Paragraph 1 notes Mercator preserved angles for navigation while making Greenland appear similar in size to Africa.'],
      ['How do cartographic choices influence public perception beyond geometry?', ['By altering real national borders legally', 'Through selective labeling, omitted settlements, and dashed versus solid boundaries', 'By changing local postal codes', 'By replacing compass roses with clocks'], 1, 'Paragraph 2 cites bold naming, blanked-out informal settlements, and border line styles.'],
      ['How does critical cartography advise readers to interpret maps?', ['Reject all maps as useless propaganda', 'Read them as authored arguments deserving the same scrutiny as essays or charts', 'Use only sixteenth-century maritime atlases', 'Rely strictly on written directions'], 1, 'Paragraph 3 advises reading maps with the same critical scrutiny applied to persuasive essays or charts.'],
    ],
  ],
  [
    'read-mr-a39', 'The Paradox of Precision Medicine and Public Health', 'C2', 'Health Policy', 4,
    [
      'Whole-genome sequencing and bespoke cellular immunotherapies have delivered breathtaking remissions for rare malignancies once considered untreatable. Understandably, biomedical funding gravitates toward these gleaming frontiers of hyper-personalized care.',
      'Yet epidemiologists point to a sobering arithmetic: across entire populations, the largest gains in healthy lifespan still flow from unglamorous collective basics—clean urban air, primary-care hypertension screening, safe sidewalks, and childhood immunization.',
      'Health systems with finite treasuries therefore confront an ethical balancing act: nurturing breakthrough molecular therapies while refusing to starve preventive public-health infrastructure that quietly averts millions of hospitalizations every decade.',
    ],
    [
      ['remission', '/rɪˈmɪʃ.ən/', 'noun', 'A partial or complete disappearance of disease signs and symptoms.', 'Targeted immunotherapy achieved durable remission in refractory cases.'],
      ['gravitate', '/ˈɡræv.ɪ.teɪt/', 'verb', 'To move naturally or be drawn strongly toward a focus of appeal.', 'Venture funding tends to gravitate toward headline-friendly biotech breakthroughs.'],
      ['epidemiologist', '/ˌep.ɪ.diː.miˈɒl.ə.dʒɪst/', 'noun', 'A scientist who studies disease patterns and preventive factors across populations.', 'Epidemiologists linked urban particulate reductions to lower stroke admissions.'],
      ['avert', '/əˈvɜːrt/', 'verb', 'To prevent or ward off an undesirable event before it occurs.', 'Routine blood-pressure screening averts thousands of emergency strokes annually.'],
    ],
    [
      ['What medical achievement has attracted substantial biomedical investment?', ['Replacing hospitals with home gyms', 'Genomic sequencing and custom cellular therapies curing previously untreatable rare cancers', 'Eliminating generic blood-pressure drugs', 'Extending surgical shifts'], 1, 'Paragraph 1 credits whole-genome sequencing and bespoke cellular immunotherapies for remarkable remissions.'],
      ['According to epidemiologists, what still drives the greatest population-wide gains in healthy longevity?', ['Annual full-body genetic scans for healthy teens', 'Clean air, basic hypertension screening, safe streets, and vaccinations', 'Luxury private wellness retreats', 'Robotic dental cleanings'], 1, 'Paragraph 2 lists clean air, primary-care hypertension screening, safe sidewalks, and immunization.'],
      ['What dilemma do finite national health budgets face?', ['Whether to close medical schools', 'Funding cutting-edge molecular treatments without underfunding high-impact preventive basics', 'Choosing between domestic and imported bandages', 'Banning pharmaceutical advertising'], 1, 'Paragraph 3 frames the tension between nurturing breakthrough therapies and protecting preventive public health.'],
      ['Does the author argue against investing in precision medicine?', ['Yes; it calls molecular therapies ineffective', 'No; it praises their remissions while arguing for balanced funding alongside public health', 'Yes, until every sidewalk is rebuilt', 'It expresses no view on precision medicine'], 1, 'The passage calls remissions breathtaking while urging an ethical balance rather than starving prevention.'],
    ],
  ],
  [
    'read-mr-a40', 'Why Silence Enhances Spoken Persuasion', 'C1', 'Rhetoric & Communication', 4,
    [
      'Nervous presenters frequently treat every half-second of quiet as an emergency, plugging natural breath points with "um," "like," and "basically" until an insightful argument blurs into an anxious monologue. Listeners, starved of cognitive breathing room, quickly tune out.',
      'Accomplished speakers and courtroom advocates wield deliberate pauses as spoken punctuation. A two-second silence immediately before a pivotal statistic builds curiosity; a calm beat right after a core claim lets the audience mentally test and absorb its weight.',
      'Mastering stillness on stage feels uncomfortably long to the speaker—two seconds in front of a crowd can stretch like ten—yet audiences almost invariably perceive unhurried pacing as authority, composure, and respect for their attention.',
    ],
    [
      ['monologue', '/ˈmɒn.ə.lɒɡ/', 'noun', 'A prolonged speech delivered continuously without pause or exchange.', 'Without rhythmic pauses, even sharp insights blur into a flat monologue.'],
      ['wield', '/wiːld/', 'verb', 'To handle and apply a skill or instrument with deliberate mastery.', 'Experienced debaters wield brief silence more effectively than raised voices.'],
      ['pivotal', '/ˈpɪv.ə.təl/', 'adj', 'Of crucial central importance to an argument or turning point.', 'Pause briefly right before introducing your pivotal recommendation.'],
      ['composure', '/kəmˈpəʊ.ʒər/', 'noun', 'Calm, steady self-control under public scrutiny.', 'Unhurried breathing projects quiet composure during tough Q&A sessions.'],
    ],
    [
      ['How do anxious presenters unintentionally weaken strong arguments?', ['By speaking too softly for microphones', 'By filling natural pauses with verbal fillers that rob listeners of processing space', 'By showing too few slides', 'By asking the audience too many questions'], 1, 'Paragraph 1 describes plugging breath points with fillers until listeners lose cognitive breathing room.'],
      ['What distinct purposes do pauses BEFORE versus AFTER a key point serve?', ['Before signals confusion; after signals the end of the talk', 'Before builds anticipation; after gives listeners space to absorb the claim', 'Both serve only to let speakers drink water', 'Before slows applause; after hides mistakes'], 1, 'Paragraph 2 contrasts building curiosity beforehand with allowing mental absorption afterward.'],
      ['Why do speakers often hesitate to hold a two-second pause?', ['Microphones shut off automatically during silence', 'Brief silence feels subjectively much longer from the podium than it does to the crowd', 'Audiences immediately interrupt after one second', 'Presentation coaches penalize pauses'], 1, 'Paragraph 3 notes two seconds on stage can stretch like ten to the speaker.'],
      ['How do audiences typically interpret unhurried pacing?', ['As forgetfulness', 'As authority, composure, and respect for listeners', 'As lack of preparation', 'As arrogance'], 1, 'Paragraph 3 states audiences perceive unhurried pacing as authority, composure, and respect.'],
    ],
  ],
  [
    'read-mr-a41', 'The Circular Chemistry of Urban Mining', 'C1', 'Materials Science', 4,
    [
      'A metric ton of discarded smartphones contains up to fifty times more gold and significantly higher concentrations of copper, cobalt, and rare-earth magnets than an equivalent ton of raw mined ore. Yet less than a quarter of global electronic waste enters formal recycling streams.',
      'Historically, consumer gadgets were glued shut with proprietary fasteners that rendered disassembly uneconomical outside informal, hazardous scrapyards. Newer hydrometallurgical processes and automated optical sorters now recover ultra-pure metals at room temperature with a fraction of the carbon intensity of smelting virgin rock.',
      'To scale "urban mining" from boutique pilot to industrial mainstay, right-to-repair regulations and standardized modular batteries are proving just as decisive as laboratory chemistry.',
    ],
    [
      ['hydrometallurgical', '/ˌhaɪ.drəʊˌmet.əlˈɜːr.dʒɪ.kəl/', 'adj', 'Extracting metals using aqueous chemical solutions rather than high-heat smelting.', 'Hydrometallurgical recycling recovers cobalt cleanly at low temperatures.'],
      ['virgin', '/ˈvɜːr.dʒɪn/', 'adj', 'Freshly extracted from nature rather than reclaimed or recycled.', 'Refining recycled copper requires far less energy than smelting virgin ore.'],
      ['boutique', '/buːˈtiːk/', 'adj', 'Small-scale and specialized rather than operating at mass industrial volume.', 'Policy incentives help bridge boutique recycling pilots to commercial scale.'],
      ['mainstay', '/ˈmeɪn.steɪ/', 'noun', 'A primary, dependable pillar of an industry or system.', 'Closed-loop battery recovery is becoming a mainstay of European supply chains.'],
    ],
    [
      ['How does the mineral richness of discarded phones compare with natural ore?', ['Phones hold barely trace amounts of metal', 'A ton of old smartphones contains far higher gold and copper concentrations than raw ore', 'Natural ore is fifty times purer than circuit boards', 'Rare-earth magnets cannot be recovered from phones'], 1, 'Paragraph 1 states discarded smartphones hold up to 50× more gold and higher copper/cobalt concentrations.'],
      ['What design obstacle historically discouraged safe electronics recycling?', ['Lack of shipping containers', 'Glued enclosures and proprietary fasteners that made disassembly uneconomical', 'Excessive battery weight', 'Shortages of optical cameras'], 1, 'Paragraph 2 cites glued construction and proprietary fasteners.'],
      ['What environmental edge do modern hydrometallurgical recovery methods offer?', ['They melt plastic casings into road asphalt', 'They extract pure metals at lower temperatures with much lower carbon emissions than smelting ore', 'They operate exclusively underwater', 'They require no electricity'], 1, 'Paragraph 2 notes room-temperature recovery at a fraction of virgin smelting’s carbon intensity.'],
      ['What non-chemical factors are needed to scale urban mining?', ['Higher smartphone retail prices', 'Right-to-repair policies and standardized modular components', 'Eliminating copper wiring from electronics', 'Banning domestic mining immediately'], 1, 'Paragraph 3 highlights right-to-repair regulations and standardized modular batteries.'],
    ],
  ],
  [
    'read-mr-a42', 'Why Demographic Aging Reshapes More Than Pension Budgets', 'C1', 'Demography', 4,
    [
      'Media coverage of falling birth rates and rising life expectancy in East Asia and Europe routinely narrows the story to fiscal stress on state pension funds. Yet demographic inversion quietly transforms nearly every layer of civic life, from urban architecture to labor bargaining power.',
      'As younger cohorts shrink, chronic shortages in eldercare, skilled trades, and nursing push wages upward and accelerate automation across repetitive warehouse and hospitality tasks. Simultaneously, cities built around suburban starter homes are retrofitting sidewalks, transit hubs, and ground-floor housing for multigenerational accessibility.',
      'Economists increasingly argue that societies treating longevity strictly as an actuarial burden miss a profound opportunity: redesigning mid-life retraining and flexible phased retirement so experienced workers remain engaged on humane terms.',
    ],
    [
      ['demographic inversion', '/ˌdem.əˈɡræf.ɪk ɪnˈvɜːr.ʒən/', 'phrase', 'A shift in which older age brackets outnumber younger cohorts.', 'Demographic inversion is transforming municipal planning from Tokyo to Milan.'],
      ['cohort', '/ˈkəʊ.hɔːrt/', 'noun', 'A group of people born during the same historical period.', 'Smaller incoming workforce cohorts are raising demand for automation.'],
      ['retrofit', '/ˈret.rəʊ.fɪt/', 'verb', 'To adapt existing buildings or infrastructure with modern features.', 'Municipalities are retrofitting older subway stations with step-free elevators.'],
      ['actuarial', '/ˌæk.tʃuˈeə.ri.əl/', 'adj', 'Relating to statistical calculations of life expectancy and pension liabilities.', 'Longer lives should be seen as human capital, not solely an actuarial liability.'],
    ],
    [
      ['What narrow framing of population aging does the author broaden?', ['Viewing aging solely as a pension-budget problem', 'Assuming life expectancy is falling worldwide', 'Claiming young people no longer live in cities', 'Focusing strictly on rural farming'], 1, 'Paragraph 1 notes media routinely narrows the topic to pension-fund fiscal stress.'],
      ['How are shrinking younger cohorts altering labor markets?', ['They are eliminating skilled trade jobs', 'They are lifting wages in care and trades while accelerating routine-task automation', 'They are forcing hospitals to close nursing schools', 'They are lowering housing prices everywhere'], 1, 'Paragraph 2 notes shortages push wages up in care/trades and speed up repetitive automation.'],
      ['How are urban planners adapting physical neighborhoods for older populations?', ['By removing all bus lines', 'By retrofitting sidewalks, transit hubs, and accessible ground-floor homes', 'By banning suburban parks', 'By building taller staircases'], 1, 'Paragraph 2 mentions retrofitting sidewalks, transit hubs, and ground-floor housing for accessibility.'],
      ['What constructive policy shift do economists propose in paragraph 3?', ['Mandating retirement at age fifty-five', 'Investing in mid-life retraining and flexible phased retirement', 'Eliminating public pensions completely', 'Restricting workplace automation'], 1, 'Paragraph 3 advocates mid-life retraining and flexible phased retirement.'],
    ],
  ],
  [
    'read-mr-a43', 'The Geometry of Spontaneous Civic Trust', 'C2', 'Social Philosophy', 4,
    [
      'High-trust societies enjoy an invisible economic dividend that seldom registers in macroeconomic models. When strangers broadly expect contracts to be honored, goods to match descriptions, and officials to resist petty bribery, routine commerce moves swiftly without layers of defensive notarization and litigation.',
      'Sociologists distinguish "bonding" capital—loyalty inside tight family or clan circles—from "bridging" capital, the willingness to cooperate fairly with unfamiliar citizens outside one’s immediate tribe. Economies rich in bonding loyalty alone often struggle to scale impersonal enterprises beyond family ownership.',
      'Because generalized trust erodes rapidly under perceived double standards yet rebuilds glacially, transparent courts, consistent tax enforcement, and civic spaces where diverse residents encounter one another as equals act as silent engines of prosperity.',
    ],
    [
      ['dividend', '/ˈdɪv.ɪ.dend/', 'noun', 'A recurring benefit or payoff flowing from a foundational asset.', 'Social cohesion pays a quiet economic dividend in lower transaction costs.'],
      ['notarization', '/ˌnəʊ.tə.raɪˈzeɪ.ʃən/', 'noun', 'Formal legal witnessing required to verify authenticity when trust is low.', 'Low-trust markets drown small merchants in costly notarization steps.'],
      ['impersonal', '/ɪmˈpɜːr.sən.əl/', 'adj', 'Operating cleanly through fair rules rather than personal favors or kinship.', 'Scalable capital markets depend on reliable impersonal institutions.'],
      ['glacially', '/ˈɡleɪ.ʃəl.i/', 'adv', 'Extremely slowly, over prolonged stretches of time.', 'Once civic trust cracks, it rebuilds glacially across generations.'],
    ],
    [
      ['How does high generalized trust reduce friction in everyday commerce?', ['By eliminating all written invoices', 'By reducing the need for excessive defensive verification, notarization, and lawsuits', 'By fixing retail prices nationally', 'By banning foreign trade'], 1, 'Paragraph 1 notes routine commerce moves swiftly without heavy defensive notarization and litigation.'],
      ['What differentiates "bridging" social capital from "bonding" capital?', ['Bridging capital exists only online', 'Bonding stays within close family/clan ties, whereas bridging supports fair cooperation with strangers', 'Bonding capital requires bank collateral', 'Bridging capital weakens local neighborhoods'], 1, 'Paragraph 2 defines bonding as tight family/clan loyalty versus bridging as fair cooperation across unfamiliar groups.'],
      ['Why can economies reliant solely on bonding capital struggle to scale large firms?', ['Families refuse to borrow money', 'Building large enterprises requires delegating trust beyond kinship networks', 'Tax rates are higher on family businesses', 'Small firms lack access to electricity'], 1, 'Paragraph 2 observes bonding loyalty alone struggles to scale impersonal enterprises beyond family ownership.'],
      ['Which institutional pillars help sustain generalized civic trust?', ['Secretive administrative panels', 'Transparent courts, even-handed enforcement, and shared civic spaces', 'Higher corporate notarization fees', 'Private gated clubs'], 1, 'Paragraph 3 points to transparent courts, consistent enforcement, and shared civic spaces.'],
    ],
  ],
  [
    'read-mr-a44', 'Biomimicry: Engineering Lessons From Living Systems', 'C1', 'Industrial Design', 4,
    [
      'Human engineering traditionally forces materials into shape through brute heat, high pressure, and toxic solvents. Evolution, operating under strict metabolic energy budgets over billions of years, solved analogous structural puzzles at ambient temperature using locally abundant chemistry.',
      'Observing how kingfishers plunge into rivers without a splash inspired Japanese railway engineers to sculpt the nose cone of the Shinkansen bullet train, slashing tunnel sonic booms while trimming electricity use by fifteen percent. Likewise, termite mounds that maintain stable interior temperatures across scorching savannas guided passive-ventilation office buildings in Harare.',
      'True biomimicry goes deeper than copying organic silhouettes aesthetically: it studies functional principles—self-healing coatings, zero-waste nutrient loops, and structural lightness—so human artifacts harmonize with ecosystems rather than overpowering them.',
    ],
    [
      ['analogous', '/əˈnæl.ə.ɡəs/', 'adj', 'Comparable in function or underlying problem despite differing contexts.', 'Engineers study how shells solve analogous impact-resistance challenges.'],
      ['ambient', '/ˈæm.bi.ənt/', 'adj', 'Relating to ordinary surrounding environmental temperature and pressure.', 'Mollusks assemble ultra-tough mineral shells at ambient ocean temperatures.'],
      ['passive-ventilation', '/ˌpæs.ɪv ˌven.tɪˈleɪ.ʃən/', 'adj', 'Circulating and cooling indoor air through natural thermal geometry without mechanical chillers.', 'Passive-ventilation chimneys cut cooling electricity by over eighty percent.'],
      ['silhouette', '/ˌsɪl.uˈet/', 'noun', 'The outward visual outline or shape of an object.', 'Effective biomimicry borrows biological mechanics, not merely organic silhouettes.'],
    ],
    [
      ['How does evolutionary design contrast with conventional industrial manufacturing?', ['Evolution relies on high-pressure kilns', 'Living systems build durable structures at ordinary temperatures using modest energy and local chemistry', 'Nature avoids mineral composites', 'Industrial factories use fewer solvents than forests'], 1, 'Paragraph 1 contrasts brute heat and solvents with evolution’s ambient-temperature, energy-efficient chemistry.'],
      ['What two improvements did the kingfisher-inspired Shinkansen nose cone achieve?', ['Doubled seating capacity and cheaper steel', 'Eliminated tunnel sonic booms and cut electrical consumption by fifteen percent', 'Allowed trains to travel underwater', 'Removed overhead power lines'], 1, 'Paragraph 2 cites slashing tunnel sonic booms and trimming electricity use by 15%.'],
      ['What natural structure inspired passive-cooled office architecture in Harare?', ['Honeybee hives', 'Savanna termite mounds', 'Coral reefs', 'Pinecones'], 1, 'Paragraph 2 attributes Harare’s passive-ventilation buildings to studying termite mounds.'],
      ['How does paragraph 3 distinguish genuine biomimicry from superficial imitation?', ['It requires using live plants inside walls', 'It extracts underlying functional mechanisms rather than merely copying decorative shapes', 'It prohibits metal alloys', 'It applies strictly to transportation'], 1, 'Paragraph 3 notes true biomimicry studies functional principles rather than copying organic silhouettes aesthetically.'],
    ],
  ],
  [
    'read-mr-a45', 'The Peril of Single-Metric Education Rankings', 'C1', 'Education Policy', 4,
    [
      'Annual international league tables comparing secondary-school math and reading scores across seventy nations routinely trigger parliamentary panic whenever a country slips four spots. Policymakers demand immediate curriculum overhauls as though education were a quarterly stock ticker.',
      'Yet cross-national testing snapshots capture only a narrow slice of intellectual development. Narrowing classrooms toward timed multiple-choice drills may nudge test averages upward within two years while quietly eroding curiosity, collaborative problem-solving, and deep long-form writing.',
      'Education systems that sustain genuine excellence over decades—combining strong foundational numeracy with creative inquiry—invest steadily in teacher mentorship, equitable early-childhood nutrition, and calm curriculum continuity rather than chasing annual ranking swings.',
    ],
    [
      ['league table', '/ˈliːɡ ˌteɪ.bəl/', 'phrase', 'A published ranked list comparing institutions or nations on numeric scores.', 'Headline-driven league tables often exaggerate minor statistical fluctuations.'],
      ['snapshot', '/ˈsnæp.ʃɒt/', 'noun', 'A brief measurement capturing one moment rather than the full trajectory.', 'A single standardized exam offers a limited snapshot of a student’s intellect.'],
      ['erode', '/ɪˈrəʊd/', 'verb', 'To wear away gradually over time.', 'Relentless test prep can erode students’ intrinsic joy in inquiry.'],
      ['equitable', '/ˈek.wɪ.tə.bəl/', 'adj', 'Fair and impartial, addressing unequal starting conditions.', 'Equitable early funding narrows achievement gaps far better than extra exams.'],
    ],
    [
      ['How do governments frequently react to minor drops in international education rankings?', ['By ignoring standardized data for ten years', 'With hasty curriculum overhauls reminiscent of reacting to stock-market blips', 'By lowering university tuition immediately', 'By closing teacher training colleges'], 1, 'Paragraph 1 describes parliamentary panic and immediate overhauls as though tracking a stock ticker.'],
      ['What unintended damage can narrow test-prep drilling inflict on classrooms?', ['It raises building maintenance costs', 'It can boost short-term scores while weakening curiosity, collaboration, and deep writing', 'It prevents students from learning arithmetic', 'It shortens the school year'], 1, 'Paragraph 2 warns timed drills may nudge averages up while eroding curiosity, collaboration, and long-form writing.'],
      ['Which long-term investments characterize consistently strong school systems?', ['Monthly national rankings and cash prizes', 'Teacher mentorship, equitable early nutrition, and stable curricula', 'Replacing textbooks with flashcards', 'Grouping all students strictly by exam speed'], 1, 'Paragraph 3 points to teacher mentorship, equitable early-childhood nutrition, and curriculum continuity.'],
      ['What core flaw do international score snapshots share?', ['They are never translated accurately', 'They measure only a narrow slice of genuine intellectual growth', 'They omit mathematics entirely', 'They test only university graduates'], 1, 'Paragraph 2 states cross-national snapshots capture only a narrow slice of intellectual development.'],
    ],
  ],
  [
    'read-mr-a46', 'Deep-Sea Hydrothermal Vents and the Origins of Life', 'C2', 'Astrobiology', 4,
    [
      'Until geologists piloted the submersible Alvin along the Galápagos Rift in 1977, biology textbooks asserted as dogma that all complex ecosystems depended ultimately on sunlight and photosynthesis. Two and a half kilometers beneath the waves, in pitch blackness and crushing pressure, they encountered chimneys gushing mineral-rich water teeming with giant tube worms and blind shrimp.',
      'These abyssal oases run on chemosynthesis: specialized microbes harvest chemical energy from hydrogen sulfide and methane emerging from Earth’s mantle, forming the base of an independent food web. Alkaline vents also generate natural proton gradients across microscopic mineral pores strikingly reminiscent of how living cells manufacture energy.',
      'This discovery revolutionized astrobiology overnight. If life can spark wherever warm rock meets liquid ocean water—without a single photon of starlight—then subsurface oceans beneath the icy crusts of Europa and Enceladus immediately become prime targets in the search for extraterrestrial biology.',
    ],
    [
      ['dogma', '/ˈdɒɡ.mə/', 'noun', 'An established belief accepted unquestioningly as absolute truth.', 'Hydrothermal vent ecosystems overturned decades of biological dogma.'],
      ['chemosynthesis', '/ˌkiː.məʊˈsɪn.θə.sɪs/', 'noun', 'Producing organic nutrients using chemical energy rather than sunlight.', 'Deep-ocean microbes rely on chemosynthesis around volcanic seafloor vents.'],
      ['gradient', '/ˈɡreɪ.di.ənt/', 'noun', 'A measurable difference in concentration, charge, or temperature across a boundary.', 'Natural proton gradients across vent pores mirror cellular energy production.'],
      ['subsurface', '/ˌsʌbˈsɜːr.fɪs/', 'adj', 'Located beneath an outer layer of rock or planetary ice.', 'Robotic probes aim to sample plumes erupting from Enceladus’s subsurface ocean.'],
    ],
    [
      ['What textbook certainty did the 1977 Alvin expedition overturn?', ['That ocean floors are completely flat', 'That all complex food webs require sunlight and photosynthesis', 'That shrimp live exclusively in freshwater', 'That volcanoes exist only on dry land'], 1, 'Paragraph 1 notes biology asserted all complex ecosystems depended on sunlight and photosynthesis.'],
      ['What powers food webs around deep-sea hydrothermal vents?', ['Faint starlight penetrating abyssal water', 'Chemosynthetic microbes deriving energy from hydrogen sulfide and methane', 'Sunken tropical driftwood', 'Tidal electrical currents'], 1, 'Paragraph 2 explains microbes harvest chemical energy from hydrogen sulfide and methane via chemosynthesis.'],
      ['Why do alkaline hydrothermal vents intrigue origin-of-life researchers?', ['They contain fossilized dinosaur bones', 'Their mineral pores form natural proton gradients resembling cellular energy mechanics', 'Their water stays frozen year-round', 'They emit ultraviolet light'], 1, 'Paragraph 2 notes natural proton gradients across mineral pores resemble how living cells generate energy.'],
      ['How did vent ecosystems alter the search for life beyond Earth?', ['They proved life requires warm desert climates', 'They elevated ice-covered moons with subsurface liquid oceans like Europa and Enceladus as prime candidates', 'They shifted focus strictly to Mercury and Venus', 'They showed robotic probes cannot survive cold temperatures'], 1, 'Paragraph 3 identifies subsurface oceans beneath Europa and Enceladus as prime astrobiology targets.'],
    ],
  ],
  [
    'read-mr-a47', 'Why Forecasting Rare Events Demands Humility Over Precision', 'C2', 'Risk Analysis', 4,
    [
      'Financial analysts and geopolitical pundits routinely issue crisp numerical forecasts—a "seventy-two percent probability of mild recession"—because spurious decimal precision projects competence. Yet in complex adaptive systems where feedback loops amplify tiny shocks, historical bell curves consistently underestimate extreme tail events.',
      'Risk theorist Nassim Taleb and meteorologists alike draw a sharp distinction between predictable averages and fragile exposures. You rarely need to predict the exact date of a century-scale flood to design levees, diversify balance sheets, or keep emergency reserves robust enough to survive one.',
      'Mature strategic planning therefore trades brittle point predictions for scenario readiness: asking not "what single future is most likely?" but "which plausible surprises would ruin us, and how can we cap downside exposure today?"',
    ],
    [
      ['spurious', '/ˈspjʊə.ri.əs/', 'adj', 'False, superficial, or lacking genuine validity despite appearing convincing.', 'Spurious decimal precision often masks deep uncertainty in long-range forecasts.'],
      ['tail event', '/ˈteɪl ɪˌvent/', 'phrase', 'An extreme, rare outcome far outside normal historical averages.', 'Rigid debt ratios leave firms exposed when a sudden tail event strikes.'],
      ['brittle', '/ˈbrɪt.əl/', 'adj', 'Fragile and prone to shattering suddenly under unexpected stress.', 'Brittle business models depend on a single optimistic forecast coming true.'],
      ['downside', '/ˈdaʊn.saɪd/', 'noun', 'The potential negative loss or worst-case impact of a decision.', 'Prudent portfolios cap catastrophic downside before chasing marginal yield.'],
    ],
    [
      ['Why do pundits often attach overly exact percentages to uncertain forecasts?', ['Because historical data is always exact', 'Because apparent numerical precision signals authority even when unjustified', 'Because regulators mandate two decimal places', 'Because bell curves eliminate feedback loops'], 1, 'Paragraph 1 notes spurious precision projects competence despite complex adaptive uncertainty.'],
      ['Why do standard bell curves fail in complex adaptive systems?', ['They cannot calculate simple averages', 'Feedback loops amplify small shocks, making extreme tail events far likelier than bell curves suggest', 'They apply only to weather forecasting', 'They require too much computing power'], 1, 'Paragraph 1 explains feedback loops amplify tiny shocks so bell curves underestimate tail events.'],
      ['What practical lesson links flood levees with resilient financial balance sheets?', ['Exact timing predictions are mandatory before preparing', 'You can engineer robustness against severe shocks without knowing their exact arrival date', 'Emergency reserves earn higher interest than equities', 'Meteorology and finance share identical equations'], 1, 'Paragraph 2 argues you need not predict exact dates to design structures robust enough to survive shocks.'],
      ['What mindset replaces point predictions in mature strategic planning?', ['Abandoning all quantitative planning', 'Scenario readiness focused on identifying and capping ruinous downside risks', 'Waiting until crises unfold before reacting', 'Betting strictly on the single most popular forecast'], 1, 'Paragraph 3 advocates scenario readiness and capping catastrophic downside exposure.'],
    ],
  ],
  [
    'read-mr-a48', 'The Slow Architecture of Deliberate Practice', 'C1', 'Skill Acquisition', 4,
    [
      'Popular summaries of Anders Ericsson’s expertise research popularized a seductive slogan: log ten thousand hours in any craft and mastery follows automatically. Ericsson himself spent decades debunking that oversimplification, pointing out that millions of motorists drive twenty thousand hours without ever approaching Grand Prix precision.',
      'Mere repetition automates existing habits—including subtle flaws—into comfortable autopilot. Deliberate practice demands a sterner regimen: isolating a specific weak sub-skill just beyond current competence, soliciting crisp external feedback, and enduring the mental fatigue of continuous error correction.',
      'Whether refining a concerto passage, diagnosing tricky radiographic scans, or sharpening nuanced English register, breakthroughs stem less from accumulating mindless mileage than from designing short, intensely attentive sessions that stretch the edge of one’s current ceiling.',
    ],
    [
      ['debunk', '/diːˈbʌŋk/', 'verb', 'To expose the inaccuracy or exaggeration of a widely held belief.', 'Ericsson repeatedly debunked the simplistic ten-thousand-hour myth.'],
      ['autopilot', '/ˈɔː.təʊ.paɪ.lət/', 'noun', 'Performing familiar actions mechanically without active conscious refinement.', 'Comfortable autopilot cements minor habits instead of pushing skill upward.'],
      ['regimen', '/ˈredʒ.ɪ.mən/', 'noun', 'A structured, disciplined program of training or practice.', 'Her daily pronunciation regimen isolated one tricky vowel contrast at a time.'],
      ['ceiling', '/ˈsiː.lɪŋ/', 'noun', 'The current upper boundary of a person’s capability or performance.', 'Short targeted drills gradually lift a learner’s fluency ceiling.'],
    ],
    [
      ['Why does the author cite everyday drivers with twenty thousand hours behind the wheel?', ['To prove driving is harder than music', 'To demonstrate that sheer accumulated hours do not produce elite mastery by themselves', 'To argue Grand Prix racers practice less than commuters', 'To question traffic safety laws'], 1, 'Paragraph 1 uses experienced motorists to refute the claim that raw hours automatically yield mastery.'],
      ['What happens when learners rely solely on comfortable repetition?', ['Weaknesses vanish naturally over time', 'Existing habits—including hidden errors—solidify into mechanical autopilot', 'Feedback becomes unnecessary', 'Mental fatigue increases dangerously'], 1, 'Paragraph 2 explains mere repetition automates existing habits and subtle flaws into autopilot.'],
      ['Which three ingredients define genuine deliberate practice?', ['Long passive hours, background music, and self-praise', 'Targeting a specific weak sub-skill at one’s edge, getting clear feedback, and correcting errors actively', 'Memorizing textbooks without speaking', 'Practicing only strengths to build morale'], 1, 'Paragraph 2 lists isolating a weak sub-skill beyond current competence, crisp feedback, and error correction.'],
      ['How does the closing paragraph apply this principle to language mastery?', ['By advising learners to memorize ten thousand random nouns', 'By favoring short, focused sessions that stretch specific registers over mindless repetition', 'By claiming fluency takes twenty years minimum', 'By recommending silent reading exclusively'], 1, 'Paragraph 3 explicitly links refining English register to short, intensely attentive sessions stretching one’s ceiling.'],
    ],
  ],
];

export const MERIDIAN_ADVANCED_READINGS_B: ReadingPassage[] = ROWS.map(
  ([id, title, cefr, topic, readTimeMin, paragraphs, glossary, questions]) => ({
    id,
    title,
    level: 'advanced',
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
  }),
);
