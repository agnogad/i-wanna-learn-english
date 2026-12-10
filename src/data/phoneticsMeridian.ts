import type { ConnectedSpeechItem, TongueTwisterItem } from './phoneticsLab';

type CsTuple = [
  id: string,
  category: ConnectedSpeechItem['category'],
  titleEn: string,
  titleTr: string,
  written: string,
  spoken: string,
  ipa: string,
  expEn: string,
  expTr: string,
  sentence: string,
  spokenHint: string,
];

const CS_ROWS: CsTuple[] = [
  // LINKING (8)
  ['cs-33', 'linking', 'Turn it off → Tur-ni-toff', 'Turn it off → Tur-ni-toff', 'Please turn it off before leaving.', 'Please tur-ni-toff before leaving.', '/pliːz ˈtɜːr.nɪ.tɒf bɪˈfɔːr ˈliːvɪŋ/', 'Final consonants /n/ and /t/ jump smoothly onto the following vowel words "it" and "off".', 'Sondaki /n/ ve /t/ ünsüzleri sonraki ünlüyle başlayan "it" ve "off" kelimelerine akıcı biçimde bağlanır.', 'Please turn it off before leaving the quiet studio.', 'tur-ni-toff before leaving'],
  ['cs-34', 'linking', 'Pick it up → Pi-ki-tup', 'Pick it up → Pi-ki-tup', 'I will pick it up on my way home.', 'I’ll pi-ki-tup on my way home.', '/aɪl ˈpɪ.kɪ.tʌp ɒn maɪ weɪ hoʊm/', 'Three separate words fuse into one crisp rhythmic pulse when consonant-to-vowel linking flows naturally.', 'Üç ayrı kelime ünsüzden ünlüye bağlama sayesinde tek bir akıcı ritim öbeğine dönüşür.', 'I will pick it up on my way home from the station.', 'I’ll pi-ki-tup on my way'],
  ['cs-35', 'linking', 'Check it out → Che-ki-tout', 'Check it out → Che-ki-tout', 'You should check it out tonight.', 'You should che-ki-tout tonight.', '/ju ʃʊd ˈtʃe.kɪ.taʊt təˈnaɪt/', 'Keep the /k/ and /t/ light and connected directly to the next vowel without pausing.', '/k/ ve /t/ seslerini duraksamadan doğrudan sonraki ünlüye bağla.', 'You should check it out tonight when you have five free minutes.', 'che-ki-tout tonight'],
  ['cs-36', 'linking', 'Intrusive /w/: Go away → Go-waway', 'Araya Giren /w/: Go away → Go-waway', 'Wait for the rain to go away.', 'Wait for the rain to go-waway.', '/weɪt fər ðə reɪn tə ɡoʊ.wəˈweɪ/', 'Rounded vowels /oʊ/ and /uː/ glide naturally into a following vowel through a gentle /w/ bridge.', '/oʊ/ ve /uː/ gibi yuvarlak ünlüler sonraki ünlüye yumuşak bir /w/ geçişiyle bağlanır.', 'Let us wait ten minutes for the heavy rain to go away.', 'to go-waway'],
  ['cs-37', 'linking', 'Intrusive /j/: See it → See-yit', 'Araya Giren /j/: See it → See-yit', 'Did you see it on the top shelf?', 'Didja see-yit on the top shelf?', '/ˈdɪdʒə ˈsiː.jɪt ɒn ðə tɒp ʃelf/', 'High front vowels /iː/, /eɪ/, and /aɪ/ link seamlessly to the next vowel with a light /j/ glide.', '/iː/, /eɪ/ ve /aɪ/ sesleri sonraki ünlüye hafif bir /y/ (j) kaymasıyla pürüzsüz bağlanır.', 'Did you see it sitting on the top wooden shelf?', 'didja see-yit'],
  ['cs-38', 'linking', 'Linking /r/: Far away → Fa-raway', 'R Bağlaması: Far away → Fa-raway', 'The harbor is not far away.', 'The harbor is not fa-raway.', '/ðə ˈhɑːrbər ɪz nɒt ˈfɑː.rəˈweɪ/', 'Final "r" flows straight into the opening vowel of "away" in both American and British English.', 'Sondaki "r" sesi hem Amerikan hem İngiliz İngilizcesinde "away" kelimesinin başına doğrudan ulanır.', 'The ferry harbor is not far away from the old square.', 'not fa-raway'],
  ['cs-39', 'linking', 'Geminate /t/: Next time → Nex-time', 'Çift Ünsüz: Next time → Nex-time', 'Let us try that route next time.', 'Let’s try that route nex-time.', '/lets traɪ ðæt ruːt ˈneks.taɪm/', 'When identical consonants meet across words, hold one clean release instead of firing two separate bursts.', 'Aynı iki ünsüz yan yana geldiğinde iki ayrı patlama yerine tek temiz bırakış yapılır.', 'Let us take the riverside footpath next time we visit.', 'nex-time we visit'],
  ['cs-40', 'linking', 'Geminate /s/: This seat → Thi-sseat', 'Çift Ünsüz: This seat → Thi-sseat', 'Is this seat already taken?', 'Is thi-sseat already taken?', '/ɪz ðɪsːiːt ɔːlˈredi ˈteɪkən/', 'Merge the two /s/ sounds into one slightly lengthened, smooth hiss rather than pausing between words.', 'İki /s/ sesini arada durmadan hafifçe uzatılmış tek akıcı /s/ olarak birleştir.', 'Excuse me, is this seat already taken?', 'is thi-sseat taken'],

  // REDUCTION (8)
  ['cs-41', 'reduction', 'Should have → Shoulda', 'Should have → Shoulda', 'We should have booked earlier.', 'We shoulda booked earlier.', '/wi ˈʃʊdə bʊkt ˈɜːrliər/', 'Unstressed "have" after "should" compresses cleanly to /ə/ in everyday speech; always write "should have".', '"Should" sonrası vurgusuz "have" günlük konuşmada /ə/ sesine sıkışır; yazıda daima "should have" kullanılır.', 'We should have booked the morning express train earlier.', 'we shoulda booked'],
  ['cs-42', 'reduction', 'Must have → Musta', 'Must have → Musta', 'She must have left her keys here.', 'She musta left her keys here.', '/ʃi ˈmʌstə left hər kiːz hɪr/', 'In fast deduction ("must have"), "have" shrinks to a quick schwa /ə/ attached to "must".', 'Hızlı çıkarım cümlelerinde "must have" birleşerek "musta" şeklinde duyulur.', 'She must have left her reading glasses beside the kettle.', 'she musta left'],
  ['cs-43', 'reduction', 'Might have → Mighta', 'Might have → Mighta', 'They might have missed the tram.', 'They mighta missed the tram.', '/ðeɪ ˈmaɪɾə mɪst ðə træm/', 'The /t/ softens into a quick tap in American speech as "have" reduces to /ə/.', 'Amerikan konuşmasında /t/ yumuşarken "have" kısa /ə/ sesine indirgenir.', 'They might have missed the quarter-past tram in the rain.', 'they mighta missed'],
  ['cs-44', 'reduction', 'Sort of → Sorta', 'Sort of → Sorta', 'It feels sort of quiet today.', 'It feels sorta quiet today.', '/ɪt fiːlz ˈsɔːrɾə ˈkwaɪət təˈdeɪ/', 'Before adjectives or nouns, "of" drops its /v/ and merges smoothly into "sorta".', 'Sıfat veya isim öncesinde "of" /v/ sesini düşürerek "sorta" biçiminde yumuşar.', 'The office feels sort of unusually quiet this Friday.', 'feels sorta quiet'],
  ['cs-45', 'reduction', 'Kind of → Kinda', 'Kind of → Kinda', 'That phrasing is kind of formal.', 'That phrasing’s kinda formal.', '/ðæt ˈfreɪzɪŋz ˈkaɪndə ˈfɔːrməl/', 'Unstressed "of" reduces to /ə/, turning "kind of" into a soft casual hedge /ˈkaɪndə/.', 'Vurgusuz "of" /ə/ sesine düşerek "kind of" kalıbını yumuşak "kinda" hâline getirir.', 'That email opening sounds kind of overly formal for a colleague.', 'sounds kinda formal'],
  ['cs-46', 'reduction', 'Out of → Outta', 'Out of → Outta', 'We are out of oat milk.', 'We’re outta oat milk.', '/wɪr ˈaʊɾə oʊt mɪlk/', '"Out of" drops /v/ and softens /t/ in rapid everyday conversation.', 'Günlük hızlı konuşmada "out of" /v/ sesini düşürüp "outta" biçimine geçer.', 'We are completely out of coffee beans before Monday.', 'we’re outta coffee'],
  ['cs-47', 'reduction', 'Give me → Gimme', 'Give me → Gimme', 'Give me just two seconds.', 'Gimme just two seconds.', '/ˈɡɪmi dʒʌst tuː ˈsekəndz/', 'The /v/ in "give" assimilates completely into the nasal /m/ of "me" in casual talk.', 'Samimi konuşmada "give" içindeki /v/ sesi "me" başındaki /m/ ile tamamen kaynaşır.', 'Give me just two seconds to pull up the calendar.', 'gimme just two seconds'],
  ['cs-48', 'reduction', 'Let me → Lemme', 'Let me → Lemme', 'Let me double-check that date.', 'Lemme double-check that date.', '/ˈlemi ˈdʌbəl tʃek ðæt deɪt/', 'The /t/ before /m/ disappears cleanly in informal offers ("lemme check").', 'Samimi tekliflerde /m/ önündeki /t/ düşerek akıcı "lemme" duyulur.', 'Let me double-check the exact boarding gate for you.', 'lemme double-check'],

  // ASSIMILATION (6)
  ['cs-49', 'assimilation', 'Would you → Wouldja', 'Would you → Wouldja', 'Would you like a quiet corner?', 'Wouldja like a quiet corner?', '/ˈwʊdʒə laɪk ə ˈkwaɪət ˈkɔːrnər/', 'Final /d/ + initial /j/ fuse naturally into palatal /dʒ/ ("would-ja").', 'Sondaki /d/ ile sonraki /j/ sesi birleşerek yumuşak /dʒ/ sesini oluşturur.', 'Would you like a quiet corner table near the window?', 'wouldja like a quiet corner'],
  ['cs-50', 'assimilation', 'Could you → Couldja', 'Could you → Couldja', 'Could you send the updated PDF?', 'Couldja send the updated PDF?', '/ˈkʊdʒə send ði ʌpˈdeɪtɪd ˌpiːdiːˈef/', 'Just like "would you", /d/ + /j/ palatalizes effortlessly into /dʒ/ at conversational speed.', '"Would you" örneğinde olduğu gibi /d/ + /j/ doğal hızda /dʒ/ sesine dönüşür.', 'Could you send the updated timetable before noon?', 'couldja send the updated'],
  ['cs-51', 'assimilation', 'Don’t you → Doncha', 'Don’t you → Doncha', 'Don’t you prefer morning flights?', 'Doncha prefer morning flights?', '/ˈdoʊntʃə prɪˈfɜːr ˈmɔːrnɪŋ flaɪts/', 'Voiceless /t/ + /j/ blends smoothly into /tʃ/ ("don-cha") in friendly questions.', 'Ötümsüz /t/ + /j/ samimi sorularda yumuşak /tʃ/ sesine dönüşür.', 'Don’t you prefer direct morning trains over late connections?', 'doncha prefer'],
  ['cs-52', 'assimilation', 'Got you → Gotcha', 'Got you → Gotcha', 'Got you—I will update the slide.', 'Gotcha—I’ll update the slide.', '/ˈɡɑːtʃə aɪl ʌpˈdeɪt ðə slaɪd/', '/t/ + /j/ merges into crisp /tʃ/, commonly used informally to mean "Understood!"', '/t/ + /j/ birleşerek günlük konuşmada "Anladım!" anlamında "gotcha" oluşturur.', 'Got you—I will fix that typo right before we publish.', 'gotcha—I’ll fix that'],
  ['cs-53', 'assimilation', 'In Paris → Im-Paris', 'In Paris → Im-Paris', 'We met in Paris last October.', 'We met im-Paris last October.', '/wi met ɪm ˈpærɪs læst ɑːkˈtoʊbər/', 'Before bilabial /p/, /b/, or /m/, alveolar /n/ naturally shifts lips closed to /m/.', 'Dudak sesleri /p/, /b/, /m/ öncesinde /n/ sesi kendiliğinden /m/ sesine kayar.', 'We attended a design workshop in Paris last October.', 'met im-Paris'],
  ['cs-54', 'assimilation', 'Good morning → Goob-morning', 'Good morning → Goob-morning', 'Good morning, everyone.', 'Goob-morning, everyone.', '/ɡʊb ˈmɔːrnɪŋ ˈevriwʌn/', 'In rapid greeting, final /d/ anticipates the bilabial /m/ of "morning", softening toward /b/.', 'Hızlı selamlamada sondaki /d/, "morning" başındaki /m/ sesine hazırlanırken /b/ yönüne yumuşar.', 'Good morning, everyone—let us start with a quick check-in.', 'goob-morning everyone'],

  // ELISION (5)
  ['cs-55', 'elision', 'Most people → Mos-people', 'Most people → Mos-people', 'Most people read faster silently.', 'Mos-people read faster silently.', '/moʊs ˈpiːpəl riːd ˈfæstər ˈsaɪləntli/', 'Sandwiched between /s/ and /p/, the middle /t/ quietly drops for smoother flow.', '/s/ ile /p/ arasında sıkışan /t/ sesi akıcılık için sessizce düşer.', 'Most people notice smoother listening after three weeks.', 'mos-people notice'],
  ['cs-56', 'elision', 'Best friend → Bes-friend', 'Best friend → Bes-friend', 'She visited her best friend in Lyon.', 'She visited her bes-friend in Lyon.', '/ʃi ˈvɪzɪtɪd hər bes frend ɪn liˈɒn/', 'In consonant clusters (-st + f-), dropping the middle /t/ sounds completely natural and fluent.', 'Üçlü ünsüz kümesinde (-st + f-) ortadaki /t/ sesinin düşmesi tamamen doğaldır.', 'She met her best friend for tea beside the river.', 'her bes-friend'],
  ['cs-57', 'elision', 'Handbag → Hambag', 'Handbag → Hambag', 'My notebook is in my handbag.', 'My notebook’s in my hambag.', '/maɪ ˈnoʊtbʊks ɪn maɪ ˈhæmbæɡ/', 'First /d/ drops between /n/ and /b/, then /n/ shifts to /m/ before /b/—classic double simplification.', 'Önce /d/ düşer, ardından /n/ sesi /b/ önünde /m/ olur; tipik çift kolaylaşmadır.', 'I keep a pocket notebook inside my leather handbag.', 'in my hambag'],
  ['cs-58', 'elision', 'Comfortable → Comf-table', 'Comfortable → Comf-table', 'This chair is remarkably comfortable.', 'This chair’s remarkably comf-table.', '/ðɪs tʃerz rɪˈmɑːrkəbli ˈkʌmftəbəl/', 'The unstressed middle syllable "-or-" vanishes completely, making it a smooth three-syllable word.', 'Vurgusuz orta hece "-or-" tamamen düşerek kelimeyi akıcı üç heceli hâle getirir.', 'Take a moment to get comfortable before the session begins.', 'get comf-table'],
  ['cs-59', 'elision', 'Probably → Prob-ly', 'Probably → Prob-ly', 'We will probably arrive by eight.', 'We’ll prob-ly arrive by eight.', '/wiːl ˈprɑːbli əˈraɪv baɪ eɪt/', 'The weak middle syllable "-ab-" compresses tightly in fluent everyday speech.', 'Akıcı günlük konuşmada zayıf orta hece "-ab-" sıkışarak iki hece gibi duyulur.', 'We will probably stop by the bookshop after lunch.', 'we’ll prob-ly stop'],

  // WEAK-FORM (5)
  ['cs-60', 'weak-form', 'Weak "and" → ’n', 'Zayıf "and" → ’n', 'Bread and butter, salt and pepper.', 'Bread ’n butter, salt ’n pepper.', '/bred ən ˈbʌtər sɔːlt ən ˈpepər/', 'Unstressed "and" rarely sounds like full /ænd/—it glides through as a brief /ən/.', 'Vurgusuz "and" nadiren tam /ænd/ söylenir; çoğu zaman kısa bir /ən/ olarak akar.', 'We ordered fresh sourdough bread and olive oil.', 'bread-n-butter'],
  ['cs-61', 'weak-form', 'Weak "for" → fər', 'Zayıf "for" → fər', 'Thank you for waiting patiently.', 'Thank you fər waiting patiently.', '/ˈθæŋk ju fər ˈweɪtɪŋ ˈpeɪʃəntli/', 'Unless emphasized, "for" shrinks from /fɔːr/ to a light schwa /fər/ so key content words stand out.', 'Özel olarak vurgulanmadıkça "for" hafif /fər/ sesine küçülür ve anlamlı kelimeler öne çıkar.', 'Thank you for waiting patiently while we fixed the audio.', 'thank you fər waiting'],
  ['cs-62', 'weak-form', 'Weak "can" → kən', 'Zayıf "can" → kən', 'I can finish that by Tuesday.', 'I kən finish that by Tuesday.', '/aɪ kən ˈfɪnɪʃ ðæt baɪ ˈtuːzdeɪ/', 'Positive "can" reduces to /kən/, whereas negative "can’t" stays stressed and clear—critical for listening!', 'Olumlu "can" /kən/ diye kısalırken olumsuz "can’t" vurgulu kalır; dinlemede kritik ayrımdır.', 'I can review the entire appendix before Tuesday noon.', 'I kən review'],
  ['cs-63', 'weak-form', 'Weak "to" → tə', 'Zayıf "to" → tə', 'We decided to walk to the harbor.', 'We decided tə walk tə the harbor.', '/wi dɪˈsaɪdɪd tə wɔːk tə ðə ˈhɑːrbər/', 'Before consonants, "to" relaxes to a featherlight /tə/, keeping sentence rhythm lively.', 'Ünsüzlerden önce "to" hafif bir /tə/ sesine gevşeyerek cümle ritmini canlı tutar.', 'We decided to walk to the harbor before sunset.', 'decided tə walk tə'],
  ['cs-64', 'weak-form', 'Weak "that" → ðət', 'Zayıf "that" → ðət', 'The book that she lent me was great.', 'The book ðət she lent me was great.', '/ðə bʊk ðət ʃi lent mi wəz ɡreɪt/', 'Conjunction/relative "that" shrinks to /ðət/, unlike demonstrative "THAT book" (/ðæt/).', 'Bağlaç olan "that" /ðət/ diye kısalır; işaret sıfatı olan "THAT book" ise vurgulu kalır.', 'The essay that she recommended completely changed my view.', 'essay ðət she'],
];

export const MERIDIAN_CONNECTED_SPEECH: ConnectedSpeechItem[] = CS_ROWS.map(
  ([id, category, titleEn, titleTr, written, spoken, ipa, expEn, expTr, sentence, spokenHint]) => ({
    id,
    category,
    title: { en: titleEn, tr: titleTr },
    written,
    spoken,
    ipa,
    explanation: { en: expEn, tr: expTr },
    sentence,
    spokenHint,
  }),
);

type TtTuple = [
  id: string,
  level: TongueTwisterItem['level'],
  cefr: string,
  targetSounds: string,
  text: string,
  tipEn: string,
  tipTr: string,
];

const TT_ROWS: TtTuple[] = [
  // BEGINNER (8)
  ['tt-25', 'beginner', 'A2', '/b/ & /p/', 'Big blue bikes pass busy bakeries briskly.', 'Keep /b/ softly voiced and release a crisp puff of air on /p/.', '/b/ sesini ötümlü, /p/ sesini ise hafif hava patlamasıyla net söyle.'],
  ['tt-26', 'beginner', 'A2', '/f/ & /v/', 'Five fine violins vibrate softly every Friday.', 'Touch upper teeth gently to your lower lip—voiceless /f/, buzzing /v/.', 'Üst dişlerini alt dudağına hafifçe değdir: /f/ sessiz, /v/ titreşimli.'],
  ['tt-27', 'beginner', 'A2', '/l/ & /r/', 'Light rain rolls gently along low red lanes.', 'Tap the ridge behind your teeth for /l/; curl the tongue back slightly without touching for /r/.', '/l/ için dil ucunu damağa dokundur; /r/ için dokundurmadan hafif geriye kıvır.'],
  ['tt-28', 'beginner', 'A2', '/s/ & /ʃ/', 'Six calm ships sail safely past shiny shores.', 'Keep lips relaxed on /s/, then round lips smoothly forward for /ʃ/.', '/s/ sesinde dudakları düz tut, /ʃ/ sesinde hafif öne yuvarla.'],
  ['tt-29', 'beginner', 'A2', '/w/ & /v/', 'Warm winds visit very wide western valleys.', 'Round both lips cleanly on /w/ before switching teeth-to-lip for /v/.', '/w/ için dudakları yuvarla, /v/ için üst dişleri alt dudağa değdir.'],
  ['tt-30', 'beginner', 'A2', '/iː/ & /ɪ/', 'Keen kids keep crisp green figs in clean tins.', 'Stretch long smiling /iː/ clearly, then snap short relaxed /ɪ/.', 'Uzun /iː/ sesini belirgin uzat, kısa /ɪ/ sesini hemen kes.'],
  ['tt-31', 'beginner', 'A2', '/t/ & /d/', 'Ten tidy trains depart down dusty tracks daily.', 'Notice crisp unvoiced bursts on /t/ contrasting with warm voiced /d/.', '/t/ sesindeki keskin hava çıkışını sıcak ötümlü /d/ ile dengeli ayır.'],
  ['tt-32', 'beginner', 'A2', '/k/ & /ɡ/', 'Kind cooks grind good green cardamom quickly.', 'Release both velar stops cleanly from the back of the tongue.', 'Her iki arka damak sesini dilin arkasından temiz biçimde bırak.'],

  // INTERMEDIATE (8)
  ['tt-33', 'intermediate', 'B1', '/θ/ & /s/', 'Three thoughtful speakers summarized sixty subtle themes.', 'Slide the tongue tip cleanly between teeth on /θ/ instead of turning it into /s/.', '/θ/ sesinde dil ucunu dişlerin arasına çıkarıp /s/ sesine kaymasını önle.'],
  ['tt-34', 'intermediate', 'B1', '/ð/ & /d/', 'These weathered wooden doors gather dusk smoothly together.', 'Feel gentle vocal vibration on /ð/ without turning it into a hard /d/.', '/ð/ sesinde dil ucunu yumuşak titreştir, sert /d/ sesine dönüştürme.'],
  ['tt-35', 'intermediate', 'B2', '/tʃ/ & /dʒ/', 'Cheerful judges chose generous ginger jam jars.', 'Keep voiceless /tʃ/ crisp and voiced /dʒ/ resonant without blurring them.', 'Ötümsüz /tʃ/ ile ötümlü /dʒ/ seslerini birbirine karıştırmadan temiz ayır.'],
  ['tt-36', 'intermediate', 'B2', '/æ/ & /e/', 'Clever editors checked every travel satchel carefully.', 'Open the jaw clearly on /æ/ ("travel", "satchel") while keeping /e/ compact.', '/æ/ sesinde çeneyi belirgin aç, /e/ sesinde daha toplu kal.'],
  ['tt-37', 'intermediate', 'B2', '/ŋ/ vs /ŋɡ/', 'Strong singers lingering along quiet evening landings.', 'Avoid adding an extra hard /ɡ/ at the end of "-ing" words.', '"-ing" ile biten kelimelerin sonuna fazladan sert /ɡ/ ekleme.'],
  ['tt-38', 'intermediate', 'B2', '/pr/ & /pl/', 'Practical planners promptly polish plain project blueprints.', 'Switch smoothly between curled /r/ and crisp tongue-tip /l/ after /p/.', '/p/ sonrasında kıvrılan /r/ ile net /l/ arasında temiz geçiş yap.'],
  ['tt-39', 'intermediate', 'B2', '/st/ & /str/', 'Steady streetcars cross steep stone bridges straight westward.', 'Avoid inserting an extra vowel ("e-steady") before initial "st-" clusters.', '"St-" ile başlayan kelimelerin başına fazladan "i/e" ünlüsü ekleme.'],
  ['tt-40', 'intermediate', 'B2', '/h/ & Ø', 'Honest harbor hosts hurry uphill holding hot herbal tea.', 'Sound clear breathy /h/ on every word except silent-H "honest".', 'Sessiz H’li "honest" dışında tüm sözcüklerde hafif nefesli /h/ sesini duyur.'],

  // ADVANCED (8)
  ['tt-41', 'advanced', 'C1', '/θ/ & /ð/ & /r/', 'Thoroughly weathered leather thermometers rarely measure northern frost accurately.', 'Maintain calm tempo so dental fricatives and rhotic /r/ stay crisp.', 'Dişler arası sesler ile /r/ geçişlerinin net kalması için ölçülü tempo koru.'],
  ['tt-42', 'advanced', 'C1', '/s/ & /z/ & /ʃ/', 'Seasoned acoustic specialists swiftly isolated subtle sizzling static.', 'Switch rapidly between voiceless /s/, buzzing /z/, and rounded /ʃ/.', '/s/, titreşimli /z/ ve yuvarlak /ʃ/ arasında hızla ama temiz geçiş yap.'],
  ['tt-43', 'advanced', 'C1', '/sk/ & /ks/ clusters', 'Exacting executives expect crisp syntax across six complex texts.', 'Articulate every final /-ks/ and /-sts/ cluster cleanly without swallowing endings.', 'Sondaki /-ks/ ve /-sts/ ünsüz kümelerini yutmadan net biçimde tamamla.'],
  ['tt-44', 'advanced', 'C1', '/ɜːr/ & /ɔːr/', 'Worried journalists worked orderly morning shifts observing northern storms.', 'Distinguish central /ɜːr/ ("work", "word") from rounded back /ɔːr/ ("orderly", "storms").', 'Merkezi /ɜːr/ sesiyle yuvarlak arka /ɔːr/ sesini belirgin biçimde ayır.'],
  ['tt-45', 'advanced', 'C2', '/r/ & /l/ multisyllable', 'Rural literary librarians reliably curate plural architectural journals.', 'Slow down by 15% and anchor stressed syllables so /r/ and /l/ never swap.', 'Hızı hafif düşürüp vurgulu hecelere yaslanarak /r/ ve /l/ kaymasını önle.'],
  ['tt-46', 'advanced', 'C2', '/p/ /t/ /k/ precision', 'Pragmatic copyeditors tactfully prune cryptic paragraphs into crisp prose.', 'Keep word-initial /p/, /t/, and /k/ lightly aspirated for broadcast-grade clarity.', 'Kelime başındaki /p/, /t/ ve /k/ seslerini yayın kalitesinde netlikle söyle.'],
  ['tt-47', 'advanced', 'C2', '/θs/ & /ðz/ plurals', 'Sixth-month health audits smoothed both northern baths’ steep footpaths.', 'Glide smoothly from /θ/ into /s/ and /ð/ into /z/ without pausing.', '/θ/ sesinden /s/’ye ve /ð/ sesinden /z/’ye duraksamadan kayarak geç.'],
  ['tt-48', 'advanced', 'C2', 'Stress & Schwa agility', 'Photographers photographing historic architecture appreciate atmospheric clarity.', 'Relax every unstressed vowel to quick schwa /ə/ while punching main stresses cleanly.', 'Ana vurguları net verirken tüm vurgusuz ünlüleri hızlı schwa /ə/ ile gevşet.'],
];

export const MERIDIAN_TONGUE_TWISTERS: TongueTwisterItem[] = TT_ROWS.map(
  ([id, level, cefr, targetSounds, text, tipEn, tipTr]) => ({
    id,
    level,
    cefr,
    targetSounds,
    text,
    tip: { en: tipEn, tr: tipTr },
  }),
);
