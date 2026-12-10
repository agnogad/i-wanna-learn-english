import type { PlanTaskAction, StudyPlan } from './studyPlans';

type TaskTuple = [
  titleEn: string,
  titleTr: string,
  detailEn: string,
  detailTr: string,
  estMin: number,
  xp: number,
  action: PlanTaskAction,
];

type DayTuple = [focusEn: string, focusTr: string, tasks: TaskTuple[]];

type PlanTuple = [
  id: string,
  badgeEn: string,
  badgeTr: string,
  titleEn: string,
  titleTr: string,
  subEn: string,
  subTr: string,
  targetCefr: string,
  dailyMinutes: string,
  days: DayTuple[],
];

function buildPlans(rows: PlanTuple[]): StudyPlan[] {
  return rows.map(
    ([id, badgeEn, badgeTr, titleEn, titleTr, subEn, subTr, targetCefr, dailyMinutes, days]) => ({
      id,
      badge: { en: badgeEn, tr: badgeTr },
      title: { en: titleEn, tr: titleTr },
      subtitle: { en: subEn, tr: subTr },
      targetCefr,
      dailyMinutes,
      days: days.map(([focusEn, focusTr, tasks], dIdx) => ({
        day: dIdx + 1,
        focus: { en: focusEn, tr: focusTr },
        tasks: tasks.map(([tEn, tTr, dEn, dTr, estMin, xp, action], tIdx) => ({
          id: `${id}-d${dIdx + 1}-t${tIdx + 1}`,
          title: { en: tEn, tr: tTr },
          detail: { en: dEn, tr: dTr },
          estMin,
          xp,
          action,
        })),
      })),
    }),
  );
}

const MERIDIAN_PLAN_ROWS: PlanTuple[] = [
  [
    'legal-contract-c1',
    'Legal Track',
    'Hukuk Parkuru',
    'Legal, Contract & Policy English',
    'Hukuk, Sözleşme ve Politika İngilizcesi',
    'Seven-day executive sprint focused on contract clauses, precision hedging, formal modals, and ambiguity spotting.',
    'Sözleşme maddeleri, kesin ifadeler, resmî kipler ve anlam belirsizliği tespitine odaklanan 7 günlük uzmanlık programı.',
    'B2 → C2',
    '25–30 min/day',
    [
      ['Obligation & Conditional Clauses', 'Yükümlülük ve Koşul Cümleleri', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Tamamla', 'Review formal conditionals and "provided that" structures', '"Provided that" ve resmî koşul yapılarını çalış', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Review 15 Legal & Policy Words', '15 Hukuk ve Politika Kelimesi Tekrar Et', 'Focus on binding terms, covenants, and remedies', 'Bağlayıcı terimler ve sözleşme kavramlarına odaklan', 8, 15, { type: 'vocabulary', level: 'advanced' }],
        ['Spot 10 Precision Errors', '10 İfade Hatası Yakala', 'Catch subtle clause agreement slips', 'İnce cümle ve uyum hatalarını fark et', 8, 15, { type: 'practice', drillType: 'error', level: 'advanced' }],
      ]],
      ['Confusable Legal & Formal Terms', 'Karıştırılan Resmî Terimler', [
        ['Study 15 Confusable Pairs', '15 Karıştırılan Kelime Çifti Çalış', 'Distinguish appraise/apprise, imply/infer, elicit/illicit', 'Yakın anlamlı resmî kelimeleri ayırt et', 10, 20, { type: 'reference', tab: 'confusables' }],
        ['Build 8 Formal Sentences', '8 Resmî Cümle Kur', 'Practice clean front-loaded clause order', 'Akıcı resmî cümle dizilimi alıştırması yap', 8, 15, { type: 'practice', drillType: 'builder', level: 'advanced' }],
        ['Complete 1 Cloze Briefing', '1 Boşluk Doldurma Metni Tamamla', 'Select exact formal collocations in context', 'Bağlama uygun resmî eşdizimleri seç', 8, 15, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
      ]],
      ['Spoken Briefings & Oral Clarity', 'Sözlü Brifing ve Net İfade', [
        ['Shadow 2 Advanced Briefings', '2 İleri Düzey Metinde Shadowing Yap', 'Practice measured, authoritative pacing', 'Ölçülü ve güvenli konuşma temposunu pekiştir', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Dictation Accuracy Check', 'Dikte Doğruluk Kontrolü', 'Transcribe complex multi-clause sentences cleanly', 'Çok cümlecikli resmî ifadeleri hatasız yaz', 10, 20, { type: 'practice', drillType: 'dictation', level: 'advanced' }],
        ['Review 15 Word Families', '15 Kelime Ailesi Gözden Geçir', 'Switch cleanly between verb, noun, and adjective forms', 'Fiil, isim ve sıfat türevleri arasında akıcı geç', 8, 15, { type: 'reference', tab: 'families' }],
      ]],
      ['Formal Idioms & Diplomatic Register', 'Resmî Deyimler ve Diplomatik Üslup', [
        ['Study 20 Workplace & Academic Idioms', '20 İş ve Akademik Deyim Çalış', 'Master "in good faith", "in lieu of", and "set a precedent"', 'Diplomatik ve kurumsal kalıpları öğren', 10, 20, { type: 'reference', tab: 'idioms' }],
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Focus on nominalization and passive voice clarity', 'İsimleştirme ve edilgen çatı netliğine odaklan', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Daily Mix Synthesis', 'Günlük Karma Tekrar', 'Lock in retention across mixed question formats', 'Karışık soru tipleriyle kalıcılığı pekiştir', 8, 15, { type: 'dailymix' }],
      ]],
      ['Evidence, Hedging & Rebuttal', 'Kanıt, Ölçülü İfade ve Karşı Argüman', [
        ['Review 20 Advanced Words', '20 İleri Düzey Kelime Tekrar Et', 'Focus on corroboration, stipulation, and arbitration', 'Kanıt, şart ve tahkim kelimelerine odaklan', 10, 20, { type: 'vocabulary', level: 'advanced' }],
        ['Error Spotter Deep Drill', 'Hata Avı Derin Alıştırması', 'Eliminate dangling modifiers and pronoun ambiguity', 'Sarkan niteleyicileri ve zamir belirsizliğini temizle', 10, 20, { type: 'practice', drillType: 'error', level: 'advanced' }],
        ['Pronunciation Traps Check', 'Telaffuz Tuzakları Kontrolü', 'Polish Latinate stress and silent letters', 'Resmî kelimelerdeki vurgu ve sessiz harfleri düzelt', 8, 15, { type: 'reference', tab: 'pronunciation' }],
      ]],
      ['Clause Cohesion & Transitions', 'Cümle Bütünlüğü ve Geçişler', [
        ['Complete 2 Cloze Passages', '2 Boşluk Doldurma Parçası Bitir', 'Master cohesive markers and contrast links', 'Zıtlık ve bağlaç bütünlüğünü pekiştir', 12, 20, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
        ['Shadow 2 Formal Dialogues', '2 Resmî Diyalogda Shadowing Yap', 'Rehearse polite disagreement and concession', 'Nazik itiraz ve uzlaşma tonlamasını çalış', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Phrasal Verbs in Policy', 'Politika Metinlerinde Phrasal Verbler', 'Review "abide by", "adhere to", and "dispense with"', 'Resmî bağlamda kullanılan phrasal verbleri incele', 8, 15, { type: 'reference', tab: 'phrasal' }],
      ]],
      ['Executive Legal Mastery Review', 'Haftalık Uzmanlık Değerlendirmesi', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Test recall across vocabulary, grammar, and listening', 'Kelime, dilbilgisi ve dinlemede haftalık ölçüm yap', 10, 25, { type: 'dailymix' }],
        ['Sentence Builder Finale', 'Cümle Kurma Finali', 'Assemble high-precision formal statements smoothly', 'Yüksek doğruluklu resmî cümleler kur', 10, 20, { type: 'practice', drillType: 'builder', level: 'advanced' }],
        ['Review 15 Saved Vocab Cards', '15 Kayıtlı Kelime Kartını Tekrar Et', 'Consolidate your personal legal glossary', 'Kişisel hukuk sözlüğünü kalıcılaştır', 8, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
    ],
  ],
  [
    'finance-investor-b2c1',
    'Finance Track',
    'Finans Parkuru',
    'Finance, Strategy & Investor Fluency',
    'Finans, Strateji ve Yatırımcı İngilizcesi',
    'Master quarterly reviews, trend commentary, risk language, and crisp executive storytelling in seven focused days.',
    'Çeyreklik değerlendirmeler, trend anlatımı, risk dili ve net yönetici sunumları için 7 günlük odaklı plan.',
    'B2 → C1',
    '20–25 min/day',
    [
      ['Trend Verbs & Financial Core', 'Trend Fiilleri ve Finans Temeli', [
        ['Review 15 Business & Finance Words', '15 İş ve Finans Kelimesi Çalış', 'Master margin, accrual, dividend, and overhead', 'Kâr marjı, temettü ve sabit gider terimlerini pekiştir', 8, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Düzey Dilbilgisi Ünitesi Bitir', 'Tighten Present Perfect vs. Past Simple for reporting', 'Raporlamada zaman farklarını netleştir', 10, 20, { type: 'grammar', level: 'intermediate' }],
        ['Build 8 Analytical Sentences', '8 Analitik Cümle Kur', 'Express growth, variance, and outlook cleanly', 'Büyüme ve öngörü cümlelerini akıcı kur', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
      ]],
      ['Earnings Calls & Listening Precision', 'Finansal Sunumlar ve Dinleme Netliği', [
        ['Dictation: Numbers & Forecasts', 'Dikte: Sayılar ve Öngörüler', 'Catch spoken figures, dates, and cautious hedges', 'Sözlü rakam, tarih ve temkinli ifadeleri yakala', 10, 20, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Shadow 2 Executive Briefings', '2 Yönetici Brifinginde Shadowing Yap', 'Practice calm vocal emphasis on key metrics', 'Önemli metriklerde sakin ses vurgusu çalış', 10, 20, { type: 'shadowing', level: 'intermediate' }],
        ['Study 12 Business Idioms', '12 İş Dünyası Deyimi Öğren', 'Review "bottom line", "break even", and "ballpark figure"', 'Finansal konuşma kalıplarını incele', 7, 15, { type: 'reference', tab: 'idioms' }],
      ]],
      ['Risk, Hedging & Scenario Language', 'Risk, Ölçülü Dil ve Senaryo Anlatımı', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Use conditionals and modal hedging accurately', 'Koşul cümleleri ve olasılık kiplerini doğru kullan', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Error Spotter: Report Editing', 'Hata Avı: Rapor Düzeltme', 'Catch subject-verb slips in dense metric sentences', 'Yoğun analiz cümlelerindeki uyum hatalarını yakala', 8, 15, { type: 'practice', drillType: 'error', level: 'advanced' }],
        ['Review 15 Advanced Terms', '15 İleri Düzey Terim Tekrar Et', 'Focus on liquidity, fiduciary, and depreciation', 'Likidite, amortisman ve risk kelimelerini çalış', 7, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
      ['Phrasal Verbs for Strategy Meetings', 'Strateji Toplantıları İçin Phrasal Verbler', [
        ['Drill 20 Strategy Phrasal Verbs', '20 Strateji Phrasal Verbi Çalış', 'Practice "scale up", "pare back", "factor in", and "level off"', 'İş toplantılarındaki doğal fiil kalıplarını pekiştir', 10, 20, { type: 'reference', tab: 'phrasal' }],
        ['Complete 2 Cloze Passages', '2 Boşluk Doldurma Metni Çöz', 'Choose natural verbs for market commentary', 'Piyasa yorumlarına uygun fiilleri seç', 10, 20, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
        ['Daily Mix Refresh', 'Günlük Karma Tekrar', 'Reinforce multi-skill agility', 'Çok yönlü reflekslerini tazele', 7, 15, { type: 'dailymix' }],
      ]],
      ['Word Families & Executive Concision', 'Kelime Aileleri ve Yönetici Özeti', [
        ['Drill 15 Economic Word Families', '15 Ekonomi Kelime Ailesi Çalış', 'Alternate smoothly between analyze, allocate, and sustain', 'Ekonomi kökenli türevleri akıcı kullan', 10, 20, { type: 'reference', tab: 'families' }],
        ['Review 15 Confusable Pairs', '15 Karıştırılan Kelime Çifti İncele', 'Avoid capital/capitol, principal/principle slips', 'Yazışmalarda sık yapılan kelime hatalarını önle', 8, 15, { type: 'reference', tab: 'confusables' }],
        ['Shadow 2 Investor Updates', '2 Yatırımcı Güncellemesinde Shadowing Yap', 'Smooth transitions between slides and caveats', 'Slayt geçişlerinde akıcı tonlama çalış', 8, 15, { type: 'shadowing', level: 'advanced' }],
      ]],
      ['Q&A Composure & Connected Speech', 'Soru-Cevap Soğukkanlılığı ve Akıcı Konuşma', [
        ['Connected Speech Clinic', 'Bağlantılı Konuşma Kliniği', 'Understand fast native analyst questions clearly', 'Hızlı sorulan analist sorularını rahat anla', 10, 20, { type: 'reference', tab: 'phonetics' }],
        ['Dictation: Analyst Q&A', 'Dikte: Analist Soru-Cevap', 'Capture concise spoken answers verbatim', 'Kısa ve net yanıtları dinleyerek yaz', 8, 15, { type: 'practice', drillType: 'dictation', level: 'advanced' }],
        ['Build 8 Concise Takeaways', '8 Özet Cümle Kur', 'Summarize complex trade-offs in one clean line', 'Karmaşık kararları tek net cümlede topla', 8, 15, { type: 'practice', drillType: 'builder', level: 'advanced' }],
      ]],
      ['Quarterly Readiness Check', 'Haftalık Hazırlık Kontrolü', [
        ['Run Complete Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Benchmark weekly accuracy across all skills', 'Haftalık tüm beceri performansını ölç', 10, 25, { type: 'dailymix' }],
        ['Review 20 Saved Finance Cards', '20 Kayıtlı Finans Kartını Tekrar Et', 'Lock key vocabulary into active memory', 'Temel terimleri aktif belleğe al', 8, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Error Spotter Finale', 'Hata Avı Finali', 'Final polish on executive report accuracy', 'Yönetici raporu doğruluğunda son kontrol', 8, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'academic-thesis-c1c2',
    'Research Track',
    'Akademik Parkur',
    'Academic Research, Papers & Seminars',
    'Akademik Araştırma, Makale ve Seminer',
    'Designed for graduate students and researchers writing peer-reviewed papers, literature reviews, and conference talks.',
    'Yüksek lisans öğrencileri ve araştırmacılar için makale yazımı, literatür taraması ve konferans sunumu planı.',
    'C1 → C2',
    '25–30 min/day',
    [
      ['Methodology & Passive Precision', 'Yöntem ve Edilgen Çatı Netliği', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Master reporting verbs and academic passive choices', 'Aktarım fiilleri ve akademik edilgen yapıları çalış', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Review 20 Academic Words', '20 Akademik Kelime Tekrar Et', 'Build precision in hypothesis, nuance, and methodology', 'Hipotez, yöntem ve kanıt sözcüklerini güçlendir', 10, 20, { type: 'vocabulary', level: 'advanced' }],
        ['Drill 15 Academic Word Families', '15 Akademik Kelime Ailesi Çalış', 'Transform clauses into concise noun phrases', 'Cümleleri yoğun akademik isim tamlamalarına çevir', 8, 15, { type: 'reference', tab: 'families' }],
      ]],
      ['Synthesis & Literature Cohesion', 'Sentez ve Literatür Bütünlüğü', [
        ['Complete 2 Advanced Cloze Texts', '2 İleri Boşluk Doldurma Metni Çöz', 'Master academic signposting and contrast markers', 'Akademik yönlendirme ve zıtlık bağlaçlarını seç', 10, 20, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
        ['Error Spotter: Peer Review', 'Hata Avı: Hakem Kontrolü', 'Eliminate modifier ambiguity and register slips', 'Niteleyici belirsizliğini ve üslup kaymalarını temizle', 10, 20, { type: 'practice', drillType: 'error', level: 'advanced' }],
        ['Study 15 Academic Idioms', '15 Akademik Kalıp İncele', 'Master "in light of", "by the same token", and "hold water"', 'Akademik söylem kalıplarını öğren', 8, 15, { type: 'reference', tab: 'idioms' }],
      ]],
      ['Conference Keynote Delivery', 'Konferans Sunumu ve Konuşma', [
        ['Shadow 2 Academic Talks', '2 Akademik Konuşmada Shadowing Yap', 'Practice calm pausing before key claims', 'Temel iddialardan önce etkili duraklama çalış', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Pronunciation Traps: Latin & Greek', 'Telaffuz Tuzakları: Bilimsel Terimler', 'Verify stress on multi-syllable scholarly nouns', 'Çok heceli akademik kelimelerde vurguyu doğrula', 10, 20, { type: 'reference', tab: 'pronunciation' }],
        ['Build 8 Thesis Statements', '8 Tez Cümlesi Kur', 'Construct balanced, claim-first topic sentences', 'Dengeli ve net ana fikir cümleleri kur', 8, 15, { type: 'practice', drillType: 'builder', level: 'advanced' }],
      ]],
      ['Critical Evaluation & Nuance', 'Eleştirel Değerlendirme ve Nüans', [
        ['Study 15 Advanced Confusables', '15 İleri Düzey Karıştırılan Çift', 'Separate continual/continuous, comprise/constitute', 'İnce akademik kelime farklarını netleştir', 10, 20, { type: 'reference', tab: 'confusables' }],
        ['Dictation: Lecture Excerpts', 'Dikte: Ders Kesitleri', 'Capture dense spoken arguments accurately', 'Yoğun akademik argümanları eksiksiz yaz', 10, 20, { type: 'practice', drillType: 'dictation', level: 'advanced' }],
        ['Daily Mix Calibration', 'Günlük Karma Kalibrasyon', 'Maintain cross-skill sharpness', 'Tüm becerilerde çevikliği koru', 8, 15, { type: 'dailymix' }],
      ]],
      ['Hedging Claims & Avoiding Overstatement', 'Ölçülü İddia ve Abartıdan Kaçınma', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Calibrate epistemic modals and cautious adverbs', 'Olasılık kipleri ve temkinli zarfları ayarla', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Review 20 Analytical Terms', '20 Analitik Terim Tekrar Et', 'Focus on extrapolate, corroborate, and caveat', 'Çıkarım ve sınırlılık sözcüklerini pekiştir', 10, 20, { type: 'vocabulary', level: 'advanced' }],
        ['Academic Phrasal Verbs', 'Akademik Phrasal Verbler', 'Review "delve into", "stem from", and "bear out"', 'Araştırma metinlerindeki phrasal verbleri incele', 8, 15, { type: 'reference', tab: 'phrasal' }],
      ]],
      ['Seminar Q&A Agility', 'Seminer Soru-Cevap Çevikliği', [
        ['Shadow 2 Seminar Discussions', '2 Seminer Tartışmasında Shadowing Yap', 'Practice thoughtful transitions during live questions', 'Canlı sorularda düşünceli geçiş kalıpları çalış', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Connected Speech Listening', 'Bağlantılı Konuşma Dinlemesi', 'Follow rapid international academic accents cleanly', 'Hızlı akademik konuşmaları net takip et', 10, 20, { type: 'reference', tab: 'phonetics' }],
        ['Cloze Cohesion Drill', 'Bütünlük Boşluk Doldurma', 'Refine linking adverbs across long paragraphs', 'Uzun paragraflarda geçiş zarflarını pekiştir', 8, 15, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
      ]],
      ['Publication Readiness Review', 'Yayın Hazırlık Değerlendirmesi', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Comprehensive check of weekly research fluency', 'Haftalık akademik akıcılık kontrolü yap', 10, 25, { type: 'dailymix' }],
        ['Final Error Spotter Audit', 'Son Hata Avı Denetimi', 'Catch final syntax and punctuation pitfalls', 'Son sözdizimi ve noktalama tuzaklarını yakala', 10, 20, { type: 'practice', drillType: 'error', level: 'advanced' }],
        ['Review 15 Core Glossary Cards', '15 Temel Sözlük Kartını Tekrar Et', 'Reinforce active scholarly vocabulary', 'Aktif akademik sözcük dağarcığını pekiştir', 8, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
    ],
  ],
  [
    'interview-negotiation-b2',
    'Career Track',
    'Kariyer Parkuru',
    'Job Interview & Salary Negotiation',
    'Mülakat ve Maaş Pazarlığı Kampı',
    'Prepare crisp STAR stories, behavioral answers, thoughtful interviewer questions, and calm compensation discussions.',
    'STAR tekniğiyle net hikâyeler, davranışsal sorular ve soğukkanlı ücret görüşmesi için 7 günlük hazırlık.',
    'B1 → C1',
    '20–25 min/day',
    [
      ['STAR Storytelling Foundations', 'STAR Hikâye Anlatımı Temelleri', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Master Past Simple + Past Continuous narrative framing', 'Geçmiş zaman akışıyla deneyim anlatımını netleştir', 10, 20, { type: 'grammar', level: 'intermediate' }],
        ['Build 8 Achievement Sentences', '8 Başarı Cümlesi Kur', 'Lead with strong action verbs and measurable results', 'Güçlü eylem fiilleri ve somut sonuçlarla cümle kur', 8, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Review 15 Career Vocabulary Cards', '15 Kariyer Kelime Kartı Çalış', 'Focus on impact, ownership, and cross-functional work', 'Etki, sorumluluk ve ekip çalışması kelimelerini çalış', 7, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
      ['Vocal Presence & First Impressions', 'Ses Duruşu ve İlk İzlenim', [
        ['Shadow 2 Career Dialogues', '2 Kariyer Diyaloğunda Shadowing Yap', 'Train warm, confident introductory cadence', 'Sıcak ve kendinden emin giriş tonlaması çalış', 10, 20, { type: 'shadowing', level: 'intermediate' }],
        ['Pronunciation Lab: Clarity Pairs', 'Telaffuz Laboratuvarı: Netlik Çiftleri', 'Sharpen tricky vowel contrasts under interview nerves', 'Heyecan anında karışabilen ünlüleri netleştir', 8, 15, { type: 'reference', tab: 'pronunciation' }],
        ['Dictation: Interview Questions', 'Dikte: Mülakat Soruları', 'Train instant comprehension of behavioral prompts', 'Davranışsal mülakat sorularını anında kavra', 8, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Handling Difficult & Weakness Questions', 'Zorlu Sorulara Dengeli Yanıtlar', [
        ['Error Spotter: Interview Polishes', 'Hata Avı: Mülakat İfadeleri', 'Fix common tense and preposition errors in answers', 'Yanıtlardaki yaygın zaman ve edat hatalarını düzelt', 10, 20, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Study 15 Workplace Phrasal Verbs', '15 İş Hayatı Phrasal Verbi Çalış', 'Use "step up", "follow through", and "iron out" naturally', 'Doğal iş konuşma fiillerini öğren', 8, 15, { type: 'reference', tab: 'phrasal' }],
        ['Complete 1 Cloze Scenario', '1 Boşluk Doldurma Senaryosu Çöz', 'Choose diplomatic phrasing for team conflict stories', 'Ekip içi çözüm hikâyelerinde diplomatik dil seç', 8, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
      ]],
      ['Role Fit & Thoughtful Questions', 'Rol Uyumu ve Nitelikli Sorular', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Tamamla', 'Use polite indirect questions ("Could you share how...")', 'Nazik dolaylı soru kalıplarını pekiştir', 10, 20, { type: 'grammar', level: 'intermediate' }],
        ['Review 15 Confusable Career Words', '15 Karıştırılan Kariyer Kelimesi', 'Distinguish job/work, role/roll, assure/ensure', 'Mülakatlarda sık karıştırılan kelimeleri ayırt et', 8, 15, { type: 'reference', tab: 'confusables' }],
        ['Daily Mix Practice', 'Günlük Karma Pratik', 'Keep listening and grammar reflexes sharp', 'Dinleme ve dilbilgisi reflekslerini canlı tut', 8, 15, { type: 'dailymix' }],
      ]],
      ['Compensation & Scope Negotiation', 'Ücret ve Kapsam Müzakeresi', [
        ['Study 15 Negotiation Idioms', '15 Müzakere Deyimi İncele', 'Master "on the same page", "ballpark figure", and "common ground"', 'Pazarlık ve uzlaşma kalıplarını öğren', 10, 20, { type: 'reference', tab: 'idioms' }],
        ['Shadow 2 Negotiation Clips', '2 Müzakere Kaydında Shadowing Yap', 'Rehearse calm, collaborative salary phrasing', 'Sakin ve işbirlikçi ücret konuşma tonunu çalış', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Review 15 Negotiation Words', '15 Müzakere Kelimesi Tekrar Et', 'Focus on equity, stipend, benchmark, and scope', 'Yan hak, kapsam ve piyasa verisi kelimelerini çalış', 7, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
      ['Connected Speech & Rapid Follow-Ups', 'Doğal Hız ve Hızlı Takip Soruları', [
        ['Connected Speech Clinic', 'Bağlantılı Konuşma Kliniği', 'Catch fast recruiter phrasing ("gonna", "wanna", linking)', 'İşe alımcıların doğal hızlı konuşmasını rahat anla', 10, 20, { type: 'reference', tab: 'phonetics' }],
        ['Build 8 Polite Follow-Up Lines', '8 Nazik Takip Cümlesi Kur', 'Craft crisp thank-you and closing statements', 'Net teşekkür ve kapanış cümleleri oluştur', 8, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Drill 12 Career Word Families', '12 Kariyer Kelime Ailesi Çalış', 'Vary your vocabulary without repeating the same verb', 'Aynı fiili tekrar etmeden zengin anlatım kur', 8, 15, { type: 'reference', tab: 'families' }],
      ]],
      ['Mock Interview Readiness Finale', 'Mülakat Hazırlık Finali', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Simulate multi-skill agility under mild time focus', 'Çok yönlü mülakat çevikliğini test et', 10, 25, { type: 'dailymix' }],
        ['Dictation: Closing Summary', 'Dikte: Kapanış Özeti', 'Verify clean listening under pressure', 'Baskı altında dinleme doğruluğunu test et', 8, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Review 15 Saved Career Cards', '15 Kayıtlı Kariyer Kartını Tekrar Et', 'Final confidence boost before interview day', 'Görüşme öncesi son özgüven tekrarı', 7, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'public-speaking-keynote-c1',
    'Speaking Track',
    'Sunum Parkuru',
    'Public Speaking & Keynote Delivery',
    'Topluluk Önünde Konuşma ve Keynote',
    'Build commanding rhythm, memorable signposting, rhetorical contrast, and effortless microphone clarity in one week.',
    'Etkileyici konuşma ritmi, net yönlendirme, güçlü retorik ve mikrofon netliği için 7 günlük program.',
    'B2 → C2',
    '20–25 min/day',
    [
      ['Opening Hooks & Vocal Pacing', 'Etkili Açılış ve Konuşma Temposu', [
        ['Shadow 2 Keynote Openings', '2 Açılış Konuşmasında Shadowing Yap', 'Practice deliberate pauses after strong opening lines', 'Güçlü giriş cümlelerinden sonra bilinçli duraklama çalış', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Phonetics: Thought Groups & Stress', 'Fonetik: Vurgu ve Anlam Öbekleri', 'Learn where native speakers link vs. pause for impact', 'Etkili vurgu için nerede durup nerede bağlayacağını öğren', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Review 15 Rhetoric Words', '15 Hitabet Kelimesi Çalış', 'Focus on poise, cadence, anecdote, and clarity', 'Duruş, ritim ve hikâyeleştirme sözcüklerini çalış', 7, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
      ['Signposting & Structural Flow', 'Yönlendirme ve Akış Mimarisi', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Master cleft sentences ("What matters most is...")', 'Vurgu cümleleriyle dinleyicinin dikkatini yönlendir', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Build 8 Transition Lines', '8 Geçiş Cümlesi Kur', 'Guide audiences smoothly from data to takeaway', 'Dinleyiciyi veriden sonuca pürüzsüz taşı', 8, 15, { type: 'practice', drillType: 'builder', level: 'advanced' }],
        ['Complete 1 Cloze Speech', '1 Boşluk Doldurma Konuşması Çöz', 'Select vivid spoken transitions in context', 'Konuşma akışına uygun canlı geçişler seç', 8, 15, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
      ]],
      ['Articulation & Clarity Drills', 'Artikülasyon ve Net Telaffuz', [
        ['Practice 6 Tongue Twisters', '6 Tekerleme Alıştırması Yap', 'Warm up consonant clusters cleanly before speaking', 'Konuşma öncesi ünsüz kümelerini netleştir', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Minimal Pairs Clarity Clinic', 'Minimal Çiftler Netlik Kliniği', 'Keep /θ/, /ð/, /v/, /w/, and long vowels unmistakable', 'Kritik ses ayrımlarını sahnede kusursuzlaştır', 10, 20, { type: 'reference', tab: 'pronunciation' }],
        ['Dictation: Keynote Rhythm', 'Dikte: Keynote Ritmi', 'Internalize crisp spoken sentence length', 'Kısa ve etkili konuşma cümlelerini içselleştir', 8, 15, { type: 'practice', drillType: 'dictation', level: 'advanced' }],
      ]],
      ['Memorable Idioms & Storytelling', 'Akılda Kalıcı Deyimler ve Hikâye', [
        ['Study 15 Vivid Idioms', '15 Etkili Deyim Öğren', 'Use "watershed moment", "silver lining", and "big picture"', 'Konuşmana renk katan doğal deyimleri pekiştir', 10, 20, { type: 'reference', tab: 'idioms' }],
        ['Shadow 2 Storytelling Clips', '2 Hikâye Anlatımında Shadowing Yap', 'Vary pitch naturally to hold listener attention', 'İlgiyi canlı tutmak için ton değişimi çalış', 10, 20, { type: 'shadowing', level: 'intermediate' }],
        ['Daily Mix Sprint', 'Günlük Karma Sprint', 'Stay nimble across skills', 'Tüm dil becerilerinde dinamik kal', 7, 15, { type: 'dailymix' }],
      ]],
      ['Rhetorical Parallelism & Polish', 'Retorik Paralellik ve Akıcılık', [
        ['Error Spotter: Speech Polish', 'Hata Avı: Konuşma Cilası', 'Fix broken parallel structures and wordy fillers', 'Bozuk paralellikleri ve gereksiz dolgu sözleri temizle', 10, 20, { type: 'practice', drillType: 'error', level: 'advanced' }],
        ['Drill 15 Persuasive Word Families', '15 İkna Kelime Ailesi Çalış', 'Sharpen vivid verbs over weak generic nouns', 'Zayıf isimler yerine canlı fiiller kullan', 8, 15, { type: 'reference', tab: 'families' }],
        ['Review 15 Stage Vocabulary Cards', '15 Sunum Kelime Kartı Tekrar Et', 'Expand expressive adjectives and framing nouns', 'Etkileyici sıfat ve çerçeve sözcükleri genişlet', 7, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
      ['Live Q&A Poise', 'Canlı Soru-Cevap Soğukkanlılığı', [
        ['Study 15 Spoken Phrasal Verbs', '15 Konuşma Phrasal Verbi Çalış', 'Master "circle back", "zero in on", and "flesh out"', 'Soru-cevapta doğal geçiş fiillerini kullan', 10, 20, { type: 'reference', tab: 'phrasal' }],
        ['Shadow 2 Panel Exchanges', '2 Panel Diyaloğunda Shadowing Yap', 'Practice bridging politely from tough questions', 'Zor sorulardan yapıcı yanıtlara köprü kur', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Confusables Quick Audit', 'Karıştırılan Kelimeler Hızlı Kontrol', 'Avoid slip-ups under spotlight pressure', 'Sahne heyecanında kelime karışıklığını önle', 7, 15, { type: 'reference', tab: 'confusables' }],
      ]],
      ['Stage-Ready Final Rehearsal', 'Sahneye Hazır Final Provası', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Full-spectrum fluency warmup', 'Kapsamlı akıcılık ısınması yap', 10, 25, { type: 'dailymix' }],
        ['Build 8 Closing Calls to Action', '8 Güçlü Kapanış Cümlesi Kur', 'End talks with crisp, memorable clarity', 'Konuşmaları akılda kalıcı netlikle bitir', 8, 15, { type: 'practice', drillType: 'builder', level: 'advanced' }],
        ['Shadow 1 Inspiring Finale', '1 Etkileyici Finalde Shadowing Yap', 'Rehearse warm, unhurried closing intonation', 'Sıcak ve telaşsız kapanış tonlamasını uygula', 8, 15, { type: 'shadowing', level: 'advanced' }],
      ]],
    ],
  ],
  [
    'podcast-native-ear-b1b2',
    'Listening Track',
    'Dinleme Parkuru',
    'Native Speed & Podcast Ear Trainer',
    'Doğal Hız ve Podcast Kulağı Eğitimi',
    'Bridge the gap between textbook audio and real conversational English through reductions, linking, and daily dictation.',
    'Ders kitabı sesleri ile gerçek konuşma hızı arasındaki farkı bağlantılı konuşma ve günlük dikteyle kapatın.',
    'B1 → B2',
    '20 min/day',
    [
      ['Reductions & Weak Forms', 'Ses Düşmeleri ve Zayıf Biçimler', [
        ['Connected Speech: Reductions', 'Bağlantılı Konuşma: Kısalmalar', 'Train your ear on "gonna", "coulda", and weak "to/for"', 'Hızlı konuşmadaki kısalmaları ve zayıf biçimleri tanı', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Dictation: Everyday Clips', 'Dikte: Günlük Kesitler', 'Write exactly what you hear at natural pace', 'Doğal hızda duyduğun cümleleri eksiksiz yaz', 8, 20, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Shadow 1 Conversational Clip', '1 Sohbet Kaydında Shadowing Yap', 'Echo rhythm rather than isolated dictionary words', 'Tek tek kelimeler yerine cümle ritmini taklit et', 6, 15, { type: 'shadowing', level: 'intermediate' }],
      ]],
      ['Linking Across Word Boundaries', 'Kelime Sınırlarında Bağlama', [
        ['Connected Speech: Linking', 'Bağlantılı Konuşma: Ululama', 'Hear consonant-to-vowel glides ("an_apple", "turn_it_off")', 'Ünsüzden ünlüye doğal ulamaları yakala', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Minimal Pairs Ear Check', 'Minimal Çiftler Kulak Kontrolü', 'Distinguish fast vowel pairs without subtitles', 'Altyazısız hızlı ünlü farklarını ayırt et', 8, 15, { type: 'reference', tab: 'pronunciation' }],
        ['Review 15 Everyday Phrasal Verbs', '15 Günlük Phrasal Verb Tekrar Et', 'Recognize spoken verb+particle clusters instantly', 'Konuşmada sık geçen deyimsel fiilleri anında tanı', 6, 15, { type: 'reference', tab: 'phrasal' }],
      ]],
      ['Conversational Idioms & Discourse', 'Sohbet Deyimleri ve Akış', [
        ['Study 15 Everyday Idioms', '15 Günlük Deyim Öğren', 'Catch "out of the blue", "fair enough", and "hang in there"', 'Podcastlerde sık duyulan doğal kalıpları öğren', 8, 15, { type: 'reference', tab: 'idioms' }],
        ['Dictation: Story Excerpts', 'Dikte: Hikâye Kesitleri', 'Follow longer spoken clauses smoothly', 'Uzun konuşma cümlelerini takılmadan yakala', 8, 20, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Review 15 Conversational Words', '15 Sohbet Kelimesi Tekrar Et', 'Build rapid auditory recognition of B1–B2 words', 'B1–B2 kelimeleri duyduğunda anında tanı', 6, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
      ['Elision & Dropped Consonants', 'Ses Düşmesi ve Hızlı Ünsüzler', [
        ['Connected Speech: Elision', 'Bağlantılı Konuşma: Düşen Sesler', 'Spot vanished /t/ and /d/ in "next day" and "old friend"', 'Hızlı konuşmada düşen /t/ ve /d/ seslerini fark et', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Shadow 2 Podcast Segments', '2 Podcast Bölümünde Shadowing Yap', 'Match relaxed natural cadence without rushing', 'Acele etmeden doğal sohbet temposunu yakala', 8, 20, { type: 'shadowing', level: 'intermediate' }],
        ['Daily Mix Ear Boost', 'Günlük Karma Kulak Desteği', 'Mix listening recall with grammar structure', 'Dinleme hafızasını dilbilgisiyle birleştir', 6, 15, { type: 'dailymix' }],
      ]],
      ['Context Clues & Prediction', 'Bağlam İpuçları ve Öngörü', [
        ['Complete 2 Cloze Passages', '2 Boşluk Doldurma Parçası Çöz', 'Predict missing spoken connectors automatically', 'Eksik bağlaçları bağlamdan anında tahmin et', 8, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Recognize subtle tense cues in spoken stories', 'Sözlü anlatımlardaki zaman ipuçlarını yakala', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Pronunciation Traps Review', 'Telaffuz Tuzakları Tekrarı', 'Never get thrown off by silent letters when listening', 'Sessiz harfli kelimeleri duyunca şaşırma', 6, 15, { type: 'reference', tab: 'pronunciation' }],
      ]],
      ['Fast Debate & Multi-Speaker Rhythm', 'Hızlı Tartışma ve Çok Sesli Ritim', [
        ['Dictation: Advanced Speed', 'Dikte: İleri Hız Alıştırması', 'Stretch your ear on denser C1 sentences', 'Daha yoğun C1 cümleleriyle kulağını esnet', 8, 20, { type: 'practice', drillType: 'dictation', level: 'advanced' }],
        ['Shadow 2 Interview Clips', '2 Röportaj Kaydında Shadowing Yap', 'Imitate polite interruptions and agreement tones', 'Nazik araya girme ve onay tonlamasını çalış', 8, 20, { type: 'shadowing', level: 'intermediate' }],
        ['Confusable Sound-Alikes', 'Sesçe Yakın Karışan Kelimeler', 'Separate homophones cleanly by context', 'Eş sesli kelimeleri bağlamdan ayır', 6, 15, { type: 'reference', tab: 'confusables' }],
      ]],
      ['Subtitle-Free Readiness Check', 'Altyazısız Hazırlık Kontrolü', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Evaluate listening and overall comprehension gains', 'Haftalık dinleme ve anlama kazanımını ölç', 10, 25, { type: 'dailymix' }],
        ['Dictation Mastery Round', 'Dikte Ustalık Turu', 'Confirm crisp sentence transcription accuracy', 'Cümle yazım doğruluğunu teyit et', 8, 20, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Shadow 1 Favorite Session', '1 Favori Oturumda Shadowing Yap', 'Celebrate smoother cadence and natural flow', 'Daha akıcı ritmini pekiştirerek haftayı tamamla', 6, 15, { type: 'shadowing', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'everyday-a1a2-foundation',
    'Starter Track',
    'Başlangıç Parkuru',
    'Calm Adult A1–A2 Foundation',
    'Yetişkinler İçin Sakin A1–A2 Temeli',
    'Zero-intimidation daily routine building reliable core tenses, survival phrases, and clean basic pronunciation.',
    'Göz korkutmayan günlük adımlarla temel zamanlar, günlük konuşma kalıpları ve temiz telaffuz kazandıran plan.',
    'A1 → A2',
    '15 min/day',
    [
      ['Essential Daily Verbs & Present Simple', 'Temel Günlük Fiiller ve Geniş Zaman', [
        ['Complete 1 Beginner Grammar Unit', '1 Başlangıç Dilbilgisi Ünitesi Bitir', 'Build confident everyday statements and questions', 'Günlük olumlu ve soru cümlelerini sağlamlaştır', 7, 15, { type: 'grammar', level: 'beginner' }],
        ['Learn 12 Core Beginner Words', '12 Temel Başlangıç Kelimesi Öğren', 'Focus on practical home, café, and schedule words', 'Ev, kafe ve günlük program kelimelerine odaklan', 5, 10, { type: 'vocabulary', level: 'beginner' }],
        ['Build 6 Simple Sentences', '6 Basit Cümle Kur', 'Lock in natural Subject-Verb-Object word order', 'Doğal özne-fiil-nesne sırasını oturt', 5, 10, { type: 'practice', drillType: 'builder', level: 'beginner' }],
      ]],
      ['Polite Requests & Clear Sounds', 'Nazik İstekler ve Temiz Sesler', [
        ['Shadow 1 Beginner Dialogue', '1 Başlangıç Diyaloğunda Shadowing Yap', 'Practice ordering coffee and asking politely', 'Sipariş verme ve nazik soru sorma tonunu çalış', 6, 15, { type: 'shadowing', level: 'beginner' }],
        ['Minimal Pairs: Short vs. Long Vowels', 'Minimal Çiftler: Kısa ve Uzun Ünlüler', 'Hear "sheep/ship" and "leave/live" clearly', 'Temel uzun ve kısa ünlü farklarını ayırt et', 5, 10, { type: 'reference', tab: 'pronunciation' }],
        ['Dictation: Short Everyday Lines', 'Dikte: Kısa Günlük Cümleler', 'Connect spoken sound to English spelling gently', 'Duyulan sesi İngilizce yazımla eşleştir', 5, 10, { type: 'practice', drillType: 'dictation', level: 'beginner' }],
      ]],
      ['Past Events & Irregular Verbs', 'Geçmiş Olaylar ve Düzensiz Fiiller', [
        ['Study 15 Essential Irregular Verbs', '15 Temel Düzensiz Fiil Çalış', 'Master go/went, take/took, buy/bought, speak/spoke', 'En sık kullanılan düzensiz fiilleri pekiştir', 6, 15, { type: 'reference', tab: 'irregular' }],
        ['Complete 1 Beginner Grammar Unit', '1 Başlangıç Dilbilgisi Ünitesi Bitir', 'Talk comfortably about yesterday and last weekend', 'Dün ve geçen hafta sonunu rahatça anlat', 6, 15, { type: 'grammar', level: 'beginner' }],
        ['Spot 6 Common Starter Errors', '6 Yaygın Başlangıç Hatasını Bul', 'Catch missing "to", "a/an", and "-ed" slips early', 'Temel edat ve artikellerdeki hataları erkenden düzelt', 5, 10, { type: 'practice', drillType: 'error', level: 'beginner' }],
      ]],
      ['Everyday Phrasal Verbs & Listening', 'Günlük Phrasal Verbler ve Dinleme', [
        ['Learn 10 Starter Phrasal Verbs', '10 Temel Phrasal Verb Öğren', 'Use "wake up", "put on", "turn off", and "look for"', 'Günlük rutinde en sık geçen fiil kalıplarını öğren', 6, 15, { type: 'reference', tab: 'phrasal' }],
        ['Review 12 Beginner Vocab Cards', '12 Başlangıç Kelime Kartı Tekrar Et', 'Refresh city directions, errands, and transport', 'Yön tarifi, ulaşım ve günlük iş kelimelerini tazele', 5, 10, { type: 'vocabulary', level: 'beginner' }],
        ['Daily Mix Warmup', 'Günlük Karma Isınma', 'Short encouraging multi-skill session', 'Kısa ve motive edici karma alıştırma', 5, 15, { type: 'dailymix' }],
      ]],
      ['Plans, Time & Prepositions', 'Planlar, Zaman ve Edatlar', [
        ['Complete 1 Beginner Grammar Unit', '1 Başlangıç Dilbilgisi Ünitesi Bitir', 'Master "in/on/at" for time and future plans', 'Zaman edatları ve gelecek planlarını netleştir', 6, 15, { type: 'grammar', level: 'beginner' }],
        ['Complete 1 Beginner Cloze Text', '1 Başlangıç Boşluk Doldurma Çöz', 'Fill natural daily phrases inside a short story', 'Kısa bir günlük hikâyede doğru kelimeleri seç', 5, 10, { type: 'practice', drillType: 'cloze', level: 'beginner' }],
        ['Study 8 Beginner Confusables', '8 Temel Karıştırılan Çift', 'Separate house/home, borrow/lend, say/tell', 'En yaygın kelime ikililerini net biçimde ayır', 5, 10, { type: 'reference', tab: 'confusables' }],
      ]],
      ['Real-World Speaking Rhythm', 'Gerçek Hayat Konuşma Ritmi', [
        ['Shadow 2 Beginner Sessions', '2 Başlangıç Oturumunda Shadowing Yap', 'Build calm muscle memory for full sentences', 'Tam cümle söyleme alışkanlığı kazan', 7, 15, { type: 'shadowing', level: 'beginner' }],
        ['Build 6 Travel & Café Sentences', '6 Seyahat ve Kafe Cümlesi Kur', 'Practice polite requests with "Could I..."', '"Could I..." ile nazik istek cümleleri kur', 5, 10, { type: 'practice', drillType: 'builder', level: 'beginner' }],
        ['Learn 8 Friendly Idioms', '8 Samimi Günlük Deyim Öğren', 'Understand "take it easy", "make sense", and "no wonder"', 'Günlük sohbette sık geçen samimi kalıpları tanı', 5, 10, { type: 'reference', tab: 'idioms' }],
      ]],
      ['Confidence Celebration Review', 'Haftalık Özgüven Tekrarı', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'See how smoothly your foundation clicks together', 'Temelinin ne kadar güçlendiğini gör', 7, 20, { type: 'dailymix' }],
        ['Review 15 Beginner Cards', '15 Başlangıç Kartını Tekrar Et', 'Lock this week’s vocabulary into memory', 'Bu haftanın kelimelerini kalıcılaştır', 5, 10, { type: 'vocabulary', level: 'beginner' }],
        ['Dictation Confidence Round', 'Dikte Özgüven Turu', 'Verify clear listening on everyday sentences', 'Günlük cümlelerde dinleme netliğini teyit et', 5, 10, { type: 'practice', drillType: 'dictation', level: 'beginner' }],
      ]],
    ],
  ],
  [
    'remote-async-writing-b2',
    'Writing Track',
    'Yazışma Parkuru',
    'Remote Team & Async Writing Clarity',
    'Uzaktan Çalışma ve Asenkron Yazışma Netliği',
    'Write crisp Slack updates, thoughtful code/design reviews, clear memos, and polite boundary emails without fluff.',
    'Net Slack güncellemeleri, yapıcı inceleme notları, kısa raporlar ve nazik iş e-postaları için 7 günlük plan.',
    'B1 → C1',
    '20 min/day',
    [
      ['Crisp Status Updates & Active Voice', 'Net Durum Güncellemeleri ve Etken Çatı', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Eliminate wordy passives in daily team updates', 'Günlük güncellemelerde gereksiz edilgen dili sadeleştir', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Build 8 Concise Team Messages', '8 Kısa Ekip Mesajı Kur', 'Lead every update with status, blocker, and next step', 'Durum, engel ve sonraki adımı net cümlelerle yaz', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Review 15 Workplace Words', '15 İş Yeri Kelimesi Tekrar Et', 'Focus on async handoffs, scope, and deliverables', 'Asenkron devir, kapsam ve teslimat terimlerini çalış', 6, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
      ['Polite Feedback & Tone Calibration', 'Yapıcı Geri Bildirim ve Ton Ayarı', [
        ['Error Spotter: Email Polish', 'Hata Avı: E-posta Düzeltme', 'Spot stiff phrasing, comma splices, and tense slips', 'Sert ifadeleri ve noktalama hatalarını düzelt', 8, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Study 15 Workplace Confusables', '15 İş Yazışması Karışan Kelime', 'Never mix up assure/ensure, advise/advice, lead/led', 'E-postalarda güven veren yazım doğruluğu kazan', 7, 15, { type: 'reference', tab: 'confusables' }],
        ['Complete 1 Cloze Email', '1 Boşluk Doldurma E-postası Çöz', 'Pick warm yet crisp wording for client replies', 'Müşteri yanıtlarında sıcak ve net ifadeler seç', 6, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
      ]],
      ['Documentation & Word Families', 'Dokümantasyon ve Kelime Aileleri', [
        ['Drill 15 Tech & Process Families', '15 Süreç Kelime Ailesi Çalış', 'Keep headings and bullet items grammatically parallel', 'Başlık ve maddelerde dilbilgisi uyumunu koru', 8, 15, { type: 'reference', tab: 'families' }],
        ['Review 15 Workplace Phrasal Verbs', '15 İş Phrasal Verbi Tekrar Et', 'Use "roll out", "sign off on", "follow up", and "hand over"', 'Ekip iletişimindeki doğal fiil kalıplarını kullan', 7, 15, { type: 'reference', tab: 'phrasal' }],
        ['Dictation: Async Voice Notes', 'Dikte: Sesli Ekip Notları', 'Transcribe short project voice memos accurately', 'Kısa proje sesli notlarını hatasız yazıya dök', 6, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Saying No & Setting Calm Boundaries', 'Nazikçe Hayır Demek ve Sınır Koymak', [
        ['Shadow 2 Boundary Dialogues', '2 Sınır Koyma Diyaloğunda Shadowing Yap', 'Practice tactful pushback on scope creep', 'Kapsam artışına nazikçe itiraz etme dilini çalış', 8, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Study 15 Workplace Idioms', '15 İş Hayatı Deyimi Öğren', 'Use "close the loop", "in the loop", and "low-hanging fruit"', 'Kurumsal iletişimde doğal deyimleri tanı', 7, 15, { type: 'reference', tab: 'idioms' }],
        ['Daily Mix Checkpoint', 'Günlük Karma Kontrol', 'Keep grammar and vocabulary synchronized', 'Dilbilgisi ve kelime bilgisini dengeli geliştir', 6, 15, { type: 'dailymix' }],
      ]],
      ['Proposal & Memo Structure', 'Öneri ve Rapor Mimarisi', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Master concise participle clauses and contrast links', 'Yoğun ortaçaç yapıları ve zıtlık bağlaçlarını öğren', 8, 20, { type: 'grammar', level: 'advanced' }],
        ['Complete 2 Cloze Briefs', '2 Boşluk Doldurma Brifingi Çöz', 'Refine executive clarity in project summaries', 'Proje özetlerinde yönetici netliği kazan', 8, 15, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
        ['Review 15 Strategic Words', '15 Strateji Kelimesi Tekrar Et', 'Upgrade vague verbs to exact operational language', 'Belirsiz fiilleri keskin iş fiilleriyle değiştir', 6, 15, { type: 'vocabulary', level: 'advanced' }],
      ]],
      ['Cross-Time-Zone Call Clarity', 'Farklı Saat Dilimi Toplantı Netliği', [
        ['Connected Speech Clinic', 'Bağlantılı Konuşma Kliniği', 'Understand fast international remote teammates easily', 'Farklı ülkelerden ekip arkadaşlarını rahat anla', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Shadow 1 Remote Standup', '1 Uzaktan Standup Kaydında Shadowing Yap', 'Deliver crisp 60-second updates aloud', '60 saniyelik net güncellemeleri sesli prova et', 7, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Error Spotter: Memo Audit', 'Hata Avı: Rapor Denetimi', 'Eliminate redundancy and wordiness cleanly', 'Gereksiz tekrarları ve uzun ifadeleri temizle', 7, 15, { type: 'practice', drillType: 'error', level: 'advanced' }],
      ]],
      ['Async Writing Mastery Review', 'Asenkron Yazışma Finali', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Check weekly clarity gains across drills', 'Haftalık netlik kazanımını ölç', 8, 20, { type: 'dailymix' }],
        ['Build 8 Action-Item Sentences', '8 Aksiyon Maddesi Cümlesi Kur', 'Write unmistakable owners and deadlines', 'Sorumlu ve tarihleri kuşkuya yer bırakmadan yaz', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Review 15 Saved Work Cards', '15 Kayıtlı İş Kartını Tekrar Et', 'Lock in your upgraded work vocabulary', 'Geliştirdiğin iş sözcüklerini kalıcılaştır', 6, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'hospitality-aviation-b1b2',
    'Service Track',
    'Hizmet & Havacılık',
    'Hospitality, Aviation & Guest Care',
    'Turizm, Havacılık ve Misafir İletişimi',
    'Deliver warm five-star service, handle rebookings calmly, explain itineraries clearly, and resolve guest issues gracefully.',
    'Beş yıldızlı misafir iletişimi, sakin bilet/rezervasyon değişikliği ve sorun çözme için 7 günlük plan.',
    'A2 → B2',
    '20 min/day',
    [
      ['Warm Welcomes & Check-In Clarity', 'Sıcak Karşılama ve Giriş Netliği', [
        ['Shadow 2 Travel & Hotel Clips', '2 Seyahat ve Otel Kaydında Shadowing Yap', 'Practice calm, welcoming rising intonation', 'Sıcak ve güven veren karşılama tonlaması çalış', 8, 15, { type: 'shadowing', level: 'beginner' }],
        ['Review 15 Travel & Transit Words', '15 Seyahat ve Ulaşım Kelimesi Çalış', 'Master boarding, itinerary, concourse, and berth', 'Uçuş, otel ve güzergâh terimlerini pekiştir', 7, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Complete 1 Beginner Grammar Unit', '1 Başlangıç Dilbilgisi Ünitesi Bitir', 'Polish polite modal offers ("Would you like...", "May I...")', 'Nazik teklif ve izin kiplerini mükemmelleştir', 7, 15, { type: 'grammar', level: 'beginner' }],
      ]],
      ['Flight Changes, Delays & Solutions', 'Uçuş Değişikliği, Gecikme ve Çözümler', [
        ['Build 8 Calm Service Sentences', '8 Sakin Çözüm Cümlesi Kur', 'Offer alternatives clearly without sounding defensive', 'Savunmaya geçmeden net alternatifler sun', 8, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Study 12 Travel Phrasal Verbs', '12 Seyahat Phrasal Verbi Öğren', 'Use "check out of", "take off", "see off", and "hold up"', 'Seyahat ve uçuş fiil kalıplarını pekiştir', 7, 15, { type: 'reference', tab: 'phrasal' }],
        ['Dictation: Gate & Concierge Calls', 'Dikte: Kapı ve Danışma Anonsları', 'Catch numbers, gate letters, and times effortlessly', 'Kapı numarası, saat ve uçuş bilgilerini anında yakala', 7, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Dining, Allergies & Recommendations', 'Yeme-İçme, Alerjiler ve Öneriler', [
        ['Review 15 Culinary Words', '15 Gastronomi Kelimesi Tekrar Et', 'Describe dishes, herbs, and dietary options accurately', 'Yemek, malzeme ve beslenme tercihlerini doğru anlat', 8, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Pronunciation Traps: Menu & Places', 'Telaffuz Tuzakları: Menü ve Mekanlar', 'Say "suite", "buffet", "valet", "quiche", and "espresso" cleanly', 'Otel ve restoran kelimelerini kusursuz telaffuz et', 7, 15, { type: 'reference', tab: 'pronunciation' }],
        ['Complete 1 Cloze Concierge Note', '1 Boşluk Doldurma Danışma Metni Çöz', 'Craft gracious local recommendations', 'Zarif yerel öneri metinleri oluştur', 6, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
      ]],
      ['De-escalation & Tactful Recovery', 'Gerginlik Azaltma ve Zarif Telafi', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Soften bad news with polite conditionals and hedges', 'Olumsuz durumları nazik koşullu ifadelerle yumuşat', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Error Spotter: Service Polishes', 'Hata Avı: Hizmet Dili Kontrolü', 'Replace blunt phrasing with courteous hospitality English', 'Kaba tınlayan kalıpları zarif hizmet diline çevir', 7, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Daily Mix Refresh', 'Günlük Karma Tekrar', 'Stay sharp across listening and grammar', 'Dinleme ve dilbilgisinde formunu koru', 6, 15, { type: 'dailymix' }],
      ]],
      ['Clear Announcements & Accent Agility', 'Net Anonslar ve Aksan Çevikliği', [
        ['Minimal Pairs: Clear Consonants', 'Minimal Çiftler: Net Ünsüzler', 'Keep seat/sheet, fifteen/fifty, and gate numbers unmistakable', 'Anonslarda karışabilecek ses ve sayıları netleştir', 8, 15, { type: 'reference', tab: 'pronunciation' }],
        ['Connected Speech: Fast Guest Requests', 'Bağlantılı Konuşma: Hızlı Misafir Soruları', 'Decode casual international travelers effortlessly', 'Hızlı konuşan uluslararası konukları rahat anla', 7, 15, { type: 'reference', tab: 'phonetics' }],
        ['Shadow 2 Service Dialogues', '2 Misafir Diyaloğunda Shadowing Yap', 'Rehearse warm, unhurried pace under busy shifts', 'Yoğun anlarda bile sakin konuşma temposu kur', 7, 15, { type: 'shadowing', level: 'intermediate' }],
      ]],
      ['Cultural Nuance & Warm Idioms', 'Kültürel Nüans ve Sıcak Deyimler', [
        ['Study 12 Friendly Hospitality Idioms', '12 Misafirperverlik Deyimi Öğren', 'Use "feel at home", "in good hands", and "safe and sound"', 'Konukları rahatlatan sıcak kalıpları pekiştir', 7, 15, { type: 'reference', tab: 'idioms' }],
        ['Study 10 Travel Confusables', '10 Seyahat Karışan Kelime Çifti', 'Distinguish travel/trip/journey, check/cheque, suite/suit', 'Seyahat İngilizcesinde karışan çiftleri ayır', 7, 15, { type: 'reference', tab: 'confusables' }],
        ['Dictation: Itinerary Details', 'Dikte: Güzergâh Detayları', 'Confirm complex booking changes with zero errors', 'Karmaşık rezervasyon detaylarını hatasız yakala', 7, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Five-Star Readiness Finale', 'Beş Yıldızlı Hazırlık Finali', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Verify complete hospitality fluency', 'Haftalık hizmet iletişimi akıcılığını ölç', 8, 20, { type: 'dailymix' }],
        ['Build 8 Gracious Farewell Lines', '8 Zarif Uğurlama Cümlesi Kur', 'Leave guests with warm, polished closing impressions', 'Sıcak ve özenli kapanış cümleleri kur', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Review 15 Saved Service Cards', '15 Kayıtlı Hizmet Kartını Tekrar Et', 'Keep key hospitality vocabulary active', 'Temel turizm ve havacılık kelimelerini pekiştir', 6, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'literary-longform-c1c2',
    'Reading Track',
    'Okuma Parkuru',
    'Long-Form Essays & Literary Reading',
    'Uzun Makale ve Edebi Okuma Ustalığı',
    'Cultivate deep reading stamina, nuanced idiom comprehension, stylistic awareness, and rich C1–C2 vocabulary.',
    'Derin okuma dayanıklılığı, deyimsel nüans kavrayışı, üslup farkındalığı ve zengin C1–C2 kelime hazinesi kazanın.',
    'B2 → C2',
    '25 min/day',
    [
      ['Nuance, Tone & Connotation', 'Nüans, Ton ve Yan Anlam', [
        ['Review 20 Literary & Critical Words', '20 Edebi ve Eleştirel Kelime Çalış', 'Master evocative adjectives and precise abstract nouns', 'Zengin sıfatlar ve ince soyut isimleri keşfet', 10, 20, { type: 'vocabulary', level: 'advanced' }],
        ['Complete 2 Advanced Cloze Passages', '2 İleri Boşluk Doldurma Parçası Çöz', 'Feel how single word choices shift an essay’s mood', 'Tek bir sözcük seçiminin metin tonunu nasıl değiştirdiğini gör', 10, 20, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
        ['Study 12 Literary Word Families', '12 Edebi Kelime Ailesi Çalış', 'Track subtle shades across verb, noun, and adverb forms', 'Türevler arasındaki ince anlam farklarını incele', 6, 15, { type: 'reference', tab: 'families' }],
      ]],
      ['Complex Syntax & Inversion', 'Zengin Sözdizimi ve Devrik Yapılar', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Decode negative inversion, ellipsis, and literary fronting', 'Devrik yapıları ve edebi vurguları rahatça çöz', 10, 20, { type: 'grammar', level: 'advanced' }],
        ['Error Spotter: Stylistic Precision', 'Hata Avı: Üslup Keskinliği', 'Recognize subtle register and modifier nuances', 'İnce üslup ve niteleyici ayrımlarını yakala', 8, 15, { type: 'practice', drillType: 'error', level: 'advanced' }],
        ['Build 8 Balanced Essay Sentences', '8 Dengeli Deneme Cümlesi Kur', 'Practice graceful rhythm and parallel clauses', 'Zarif ritim ve paralel cümle yapıları kur', 7, 15, { type: 'practice', drillType: 'builder', level: 'advanced' }],
      ]],
      ['Metaphor, Idiom & Cultural Allusion', 'Metafor, Deyim ve Kültürel Gönderme', [
        ['Study 20 C1–C2 Idioms', '20 C1–C2 Deyimi İncele', 'Decode "Pyrrhic victory", "square the circle", and "ring hollow"', 'Edebi ve entelektüel deyimleri bağlamında kavra', 10, 20, { type: 'reference', tab: 'idioms' }],
        ['Study 15 Subtle Confusables', '15 İnce Karıştırılan Kelime Çifti', 'Separate historic/historical, classic/classical, disinterested/uninterested', 'Yazarların özenle ayırdığı kelime çiftlerini öğren', 8, 15, { type: 'reference', tab: 'confusables' }],
        ['Shadow 1 Essay Narration', '1 Deneme Seslendirmesinde Shadowing Yap', 'Hear the musical cadence of crafted prose aloud', 'Özenli nesrin sesli ritmini hissederek oku', 7, 15, { type: 'shadowing', level: 'advanced' }],
      ]],
      ['Phrasal Verbs in Contemporary Nonfiction', 'Güncel Denemelerde Phrasal Verbler', [
        ['Study 20 Advanced Phrasal Verbs', '20 İleri Phrasal Verb Çalış', 'Catch "gloss over", "lay bare", "sift through", and "conjure up"', 'Deneme ve gazetecilikte sık geçen deyimsel fiilleri öğren', 10, 20, { type: 'reference', tab: 'phrasal' }],
        ['Dictation: Literary Sentences', 'Dikte: Edebi Cümleler', 'Train punctuation sense and rhythmic ear together', 'Noktalama sezgisini ve ritim kulağını birlikte geliştir', 8, 20, { type: 'practice', drillType: 'dictation', level: 'advanced' }],
        ['Daily Mix Synthesis', 'Günlük Karma Sentez', 'Reinforce broad cross-skill comprehension', 'Geniş kapsamlı anlama becerisini pekiştir', 7, 15, { type: 'dailymix' }],
      ]],
      ['Loanwords & Literary Pronunciation', 'Alıntı Kelimeler ve Edebi Telaffuz', [
        ['Pronunciation Traps: Literary Gems', 'Telaffuz Tuzakları: Edebi Sözcükler', 'Master "epitome", "milieu", "zeitgeist", and "chiaroscuro"', 'Sık okunan ama telaffuzu şaşırtan kelimeleri doğrula', 10, 20, { type: 'reference', tab: 'pronunciation' }],
        ['Review 20 Advanced Vocabulary Cards', '20 İleri Kelime Kartı Tekrar Et', 'Expand rhetorical, historical, and aesthetic vocabulary', 'Retorik, tarih ve estetik sözcük dağarcığını genişlet', 10, 20, { type: 'vocabulary', level: 'advanced' }],
        ['Complete 1 Cloze Feature', '1 Boşluk Doldurma Makalesi Çöz', 'Navigate subtle argumentative shifts seamlessly', 'İnce argüman geçişlerini akıcı biçimde takip et', 6, 15, { type: 'practice', drillType: 'cloze', level: 'advanced' }],
      ]],
      ['Reading Aloud & Audiobook Flow', 'Sesli Okuma ve Sesli Kitap Akışı', [
        ['Shadow 2 Long-Form Passages', '2 Uzun Metinde Shadowing Yap', 'Sustain relaxed breath across multi-clause prose', 'Çok cümlecikli metinlerde rahat nefes ritmi kur', 10, 20, { type: 'shadowing', level: 'advanced' }],
        ['Connected Speech: Natural Narration', 'Bağlantılı Konuşma: Doğal Anlatım', 'Notice gentle linking in unhurried audiobook delivery', 'Sesli kitap anlatımındaki yumuşak bağlamaları duy', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Master appositives, dashes, and subtle cohesion', 'Ara sözler ve ince metin bütünlüğü araçlarını çalış', 8, 20, { type: 'grammar', level: 'advanced' }],
      ]],
      ['Deep Reader Reflection Finale', 'Derin Okur Değerlendirme Finali', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Measure weekly mastery across nuance and structure', 'Haftalık nüans ve yapı kazanımını ölç', 10, 25, { type: 'dailymix' }],
        ['Review 20 Saved Literary Cards', '20 Kayıtlı Edebi Kartı Tekrar Et', 'Cement prized new vocabulary into long-term memory', 'Yeni edindiğin incelikli kelimeleri kalıcılaştır', 8, 15, { type: 'vocabulary', level: 'advanced' }],
        ['Error Spotter Finale', 'Hata Avı Finali', 'Sharpen your inner editor’s eye', 'İçindeki editör gözünü keskinleştir', 7, 15, { type: 'practice', drillType: 'error', level: 'advanced' }],
      ]],
    ],
  ],
  [
    'uk-us-accent-bridge-b1c1',
    'Accent Track',
    'Aksan Köprüsü',
    'British vs. American Clarity Bridge',
    'İngiliz ve Amerikan İngilizcesi Köprüsü',
    'Navigate transatlantic pronunciation, spelling, everyday vocabulary differences, and rhythm patterns effortlessly.',
    'İngiliz ve Amerikan İngilizcesi arasındaki telaffuz, yazım, kelime ve ritim farklarını zahmetsizce yönetin.',
    'B1 → C1',
    '20 min/day',
    [
      ['Rhotic R & Vowel Shifts', 'R Sesi ve Ünlü Farkları', [
        ['Phonetics: R-Linking & Flapping', 'Fonetik: R Bağlaması ve Yumuşak T', 'Compare American flap /ɾ/ ("water") with British non-rhotic linking', 'Amerikan yumuşak T ile İngiliz R bağlamasını karşılaştır', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Minimal Pairs: Vowel Contrast', 'Minimal Çiftler: Ünlü Ayrımı', 'Sharpen /æ/ vs /ɑː/ and /ɒ/ vs /ɔː/ ear recognition', 'Temel ünlü farklarında kulak hassasiyeti kazan', 8, 15, { type: 'reference', tab: 'pronunciation' }],
        ['Shadow 1 Everyday Session', '1 Günlük Oturumda Shadowing Yap', 'Focus on consistent rhythm without mixing stress', 'Tutarlı vurgu ve akıcı ritim üzerinde çalış', 6, 15, { type: 'shadowing', level: 'intermediate' }],
      ]],
      ['Transatlantic Everyday Vocabulary', 'İki Yakadan Günlük Kelimeler', [
        ['Study 15 Confusable Pairs', '15 Karıştırılan Kelime Çifti', 'Keep everyday UK/US usage and false friends crystal clear', 'Günlük kullanımda anlam kaymalarını önle', 8, 15, { type: 'reference', tab: 'confusables' }],
        ['Review 15 Everyday Words', '15 Günlük Kelime Tekrar Et', 'Notice stress differences in nouns like "schedule" and "garage"', 'Vurgusu değişen yaygın sözcükleri incele', 7, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Dictation: Mixed Accent Phrases', 'Dikte: Karma İfadeler', 'Transcribe fast natural phrasing cleanly', 'Doğal hızdaki ifadeleri doğru yaz', 7, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Grammar Nuances Across Varieties', 'Çeşitler Arası Dilbilgisi Nüansları', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Compare Present Perfect ("just finished") vs. Past Simple usage', 'Tamamlanmış geçmiş ve basit geçmiş tercihlerini gör', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Error Spotter: Preposition Habits', 'Hata Avı: Edat Alışkanlıkları', 'Keep prepositions consistent within a single document', 'Aynı metin içinde edat tutarlılığını koru', 7, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Build 8 Natural Sentences', '8 Doğal Cümle Kur', 'Practice clean everyday conversational structure', 'Doğal günlük cümle akışını pekiştir', 6, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
      ]],
      ['Idioms & Polite Understatement', 'Deyimler ve Nazik İmalı Anlatım', [
        ['Study 15 Everyday & Formal Idioms', '15 Günlük ve Resmî Deyim', 'Decode polite understatement ("not half bad", "quite good")', 'Nazik ve örtük İngilizce kalıplarını anla', 8, 15, { type: 'reference', tab: 'idioms' }],
        ['Shadow 2 Conversational Dialogues', '2 Sohbet Diyaloğunda Shadowing Yap', 'Capture friendly intonation curves accurately', 'Samimi tonlama eğrilerini doğru yakala', 8, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Daily Mix Check', 'Günlük Karma Kontrol', 'Stay agile across all modules', 'Tüm modüllerde çevikliğini koru', 6, 15, { type: 'dailymix' }],
      ]],
      ['Pronunciation Traps & Stress Shifts', 'Telaffuz Tuzakları ve Vurgu Kaymaları', [
        ['Study 15 Pronunciation Traps', '15 Telaffuz Tuzağı İncele', 'Master "laboratory", "advertisement", "privacy", and "leisure"', 'İki aksanda vurgusu farklılaşan kelimeleri öğren', 8, 15, { type: 'reference', tab: 'pronunciation' }],
        ['Complete 2 Cloze Texts', '2 Boşluk Doldurma Metni Çöz', 'Notice natural collocation choices across contexts', 'Bağlama göre doğal eşdizimleri seç', 8, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
        ['Review 15 Word Families', '15 Kelime Ailesi Tekrar Et', 'Notice stress shifts across derived forms', 'Türev kelimelerdeki vurgu kaymalarını fark et', 6, 15, { type: 'reference', tab: 'families' }],
      ]],
      ['Connected Speech & Casual Speed', 'Bağlantılı Konuşma ve Doğal Hız', [
        ['Connected Speech Clinic', 'Bağlantılı Konuşma Kliniği', 'Practice glottal stops, intrusive /r/, and weak forms', 'Gırtlak duraklaması ve zayıf biçimleri tanı', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Study 15 Common Phrasal Verbs', '15 Yaygın Phrasal Verb Çalış', 'Catch spoken expressions common in both London and New York', 'Her iki bölgede de yaygın deyimsel fiilleri öğren', 7, 15, { type: 'reference', tab: 'phrasal' }],
        ['Dictation: Fast Spoken Lines', 'Dikte: Hızlı Konuşma Cümleleri', 'Test effortless listening across natural speed', 'Doğal hızda zahmetsiz dinleme testi yap', 7, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Global English Confidence Review', 'Küresel İngilizce Özgüven Tekrarı', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Consolidate your transatlantic ear and clarity', 'İki aksanda da anlama ve netliğini pekiştir', 8, 20, { type: 'dailymix' }],
        ['Shadow 1 Smooth Finale', '1 Akıcı Finalde Shadowing Yap', 'Speak comfortably in your own natural clear accent', 'Kendi doğal ve net aksanınla rahatça konuş', 7, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Review 15 Saved Cards', '15 Kayıtlı Kartı Tekrar Et', 'Keep new distinctions fresh in memory', 'Yeni öğrendiğin ayrımları taze tut', 6, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'grammar-precision-clinic-b1b2',
    'Accuracy Track',
    'Doğruluk Kliniği',
    'Zero-Mistake Grammar Repair Clinic',
    'Sıfır Hata Dilbilgisi Onarım Kliniği',
    'Target the exact grammar traps that hold intermediate speakers back: articles, prepositions, conditionals, and tense consistency.',
    'Orta düzey konuşanları geride tutan artikel, edat, koşul cümlesi ve zaman tutarlılığı hatalarını 7 günde onarın.',
    'B1 → B2',
    '20 min/day',
    [
      ['Articles (a / an / the / Ø) Repair', 'Artikel (a / an / the) Onarımı', [
        ['Complete 1 Beginner/B1 Grammar Unit', '1 Temel/B1 Dilbilgisi Ünitesi Bitir', 'Master zero-article generalizations vs. specific "the"', 'Genel ifadelerde artikelsiz kullanım ile "the" ayrımını çöz', 8, 15, { type: 'grammar', level: 'beginner' }],
        ['Spot 10 Article & Determiner Errors', '10 Artikel ve Belirteç Hatası Yakala', 'Eliminate subtle "the" omissions and extras', 'Gereksiz veya eksik "the" kullanımını temizle', 7, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Complete 1 Cloze Accuracy Text', '1 Doğruluk Boşluk Doldurma Çöz', 'Pick exact determiners inside flowing paragraphs', 'Akıcı paragraflarda doğru belirteçleri seç', 6, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
      ]],
      ['Prepositions of Time, Place & Verbs', 'Zaman, Yer ve Fiil Edatları', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Lock in verb + preposition pairs ("depend on", "insist on")', 'Fiil + edat eşleşmelerini kalıcılaştır', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Build 8 Preposition-Clean Sentences', '8 Edat Hatasız Cümle Kur', 'Stop translating native-language prepositions literally', 'Ana dilden birebir edat çevirisini bırak', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Study 12 High-Frequency Phrasal Verbs', '12 Sık Kullanılan Phrasal Verb', 'Feel how particles change verb meaning cleanly', 'Edatların fiil anlamını nasıl değiştirdiğini kavra', 6, 15, { type: 'reference', tab: 'phrasal' }],
      ]],
      ['Perfect vs. Simple Tense Discipline', 'Perfect ve Simple Zaman Disiplini', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Tamamla', 'Separate finished past time from present relevance cleanly', 'Bitmiş geçmiş ile bugüne bağlı olayları ayır', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Review 20 Irregular Past Participles', '20 Düzensiz Fiil 3. Hâli Tekrar Et', 'Keep spoken/written V3 forms effortless', 'Fiillerin 3. hâllerini tereddütsüz kullan', 6, 15, { type: 'reference', tab: 'irregular' }],
        ['Error Spotter: Tense Consistency', 'Hata Avı: Zaman Tutarlılığı', 'Catch awkward mid-sentence tense jumps', 'Cümle ortasındaki uyumsuz zaman geçişlerini yakala', 7, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
      ]],
      ['Conditionals & Polite Modals', 'Koşul Cümleleri ve Nazik Kipler', [
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Master 1st, 2nd, and 3rd conditionals without "would" in if-clauses', 'If-cümlelerinde "would" hatasını tamamen bırak', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Build 8 Conditional Sentences', '8 Koşul Cümlesi Kur', 'Express realistic plans and hypotheticals cleanly', 'Gerçekçi ve varsayımsal senaryoları doğru kur', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Daily Mix Calibration', 'Günlük Karma Kalibrasyon', 'Test grammar instincts across mixed prompts', 'Karışık sorularda dilbilgisi sezgini ölç', 6, 15, { type: 'dailymix' }],
      ]],
      ['Relative Clauses & Punctuation', 'İlgi Cümlecikleri ve Noktalama', [
        ['Complete 1 Advanced Grammar Unit', '1 İleri Dilbilgisi Ünitesi Bitir', 'Separate defining "that/which" from non-defining ", which"', 'Tanımlayıcı ve ek bilgi cümleciklerini ayır', 8, 20, { type: 'grammar', level: 'advanced' }],
        ['Complete 2 Cloze Passages', '2 Boşluk Doldurma Parçası Çöz', 'Select who, whom, whose, where, and which accurately', 'Doğru ilgi zamirini bağlamdan seç', 8, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
        ['Drill 12 Word Families', '12 Kelime Ailesi Çalış', 'Never swap adjectives and adverbs in clauses', 'Sıfat ve zarf karışıklığını tamamen gider', 6, 15, { type: 'reference', tab: 'families' }],
      ]],
      ['Spoken Grammar Fluency', 'Konuşmada Doğru Dilbilgisi', [
        ['Shadow 2 Natural Dialogues', '2 Doğal Diyalogda Shadowing Yap', 'Turn written grammar rules into automatic spoken reflex', 'Yazılı kuralları otomatik konuşma refleksine çevir', 8, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Dictation: Grammar Ear Check', 'Dikte: Dilbilgisi Kulak Kontrolü', 'Hear subtle "-s", "-ed", and auxiliary contractions clearly', 'Konuşmada gizlenen ekleri ve yardımcı fiilleri duy', 8, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Study 12 Confusable Grammar Pairs', '12 Karıştırılan Dilbilgisi Çifti', 'Master fewer/less, much/many, its/it’s, who’s/whose', 'Klasik dilbilgisi ikililerini kesinleştir', 6, 15, { type: 'reference', tab: 'confusables' }],
      ]],
      ['Zero-Mistake Diagnostic Finale', 'Sıfır Hata Final Kontrolü', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Verify cleaner accuracy across all formats', 'Tüm soru tiplerinde artan doğruluğunu gör', 8, 20, { type: 'dailymix' }],
        ['Error Spotter Mastery Round', 'Hata Avı Ustalık Turu', 'Score 90%+ on mixed intermediate error spotting', 'Karma hata avında yüksek doğruluk hedefle', 8, 20, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Build 6 Clean Summary Lines', '6 Hatasız Özet Cümlesi Kur', 'Finish the week with calm structural precision', 'Haftayı kusursuz cümle netliğiyle kapat', 6, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
      ]],
    ],
  ],
  [
    'micro-commuter-10min',
    'Busy Schedule',
    'Yoğun Program',
    '10-Minute Commuter Momentum Plan',
    'Günde 10 Dakika Yolculuk Planı',
    'Designed for busy professionals: ultra-focused ten-minute offline bursts that keep English alive every single weekday.',
    'Yoğun çalışanlar için hazırlanmış, internetsiz ortamda bile günde 10 dakikada ivmeyi koruyan mikro program.',
    'A2 → C1',
    '10 min/day',
    [
      ['Quick Vocabulary & Ear Wake-Up', 'Hızlı Kelime ve Kulak Isınması', [
        ['Review 10 Vocabulary Cards', '10 Kelime Kartı Tekrar Et', 'Short high-retention morning flashcard pass', 'Sabah hızlı ve etkili kelime tekrarı', 5, 10, { type: 'vocabulary', level: 'intermediate' }],
        ['Dictation: 4 Short Sentences', 'Dikte: 4 Kısa Cümle', 'Activate listening focus in five minutes', 'Beş dakikada dinleme odağını aç', 5, 10, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['One-Stop Grammar & Sentence Flow', 'Hızlı Dilbilgisi ve Cümle Akışı', [
        ['Build 6 Natural Sentences', '6 Doğal Cümle Kur', 'Keep sentence structure snappy and instinctive', 'Cümle kurma refleksini canlı tut', 5, 10, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Study 6 Everyday Phrasal Verbs', '6 Günlük Phrasal Verb Öğren', 'Absorb high-frequency spoken verbs fast', 'Sık kullanılan konuşma fiillerini hızlıca kap', 5, 10, { type: 'reference', tab: 'phrasal' }],
      ]],
      ['Micro-Shadowing & Connected Speech', 'Mikro Shadowing ve Akıcı Ses', [
        ['Shadow 1 Compact Session', '1 Kısa Oturumda Shadowing Yap', 'Speak softly along with natural cadence', 'Doğal konuşma ritmine eşlik ederek akıcılık kazan', 5, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Connected Speech: 4 Patterns', 'Bağlantılı Konuşma: 4 Kalıp', 'Decode real-world linking on the go', 'Yoldayken gerçek konuşma bağlamalarını çöz', 5, 10, { type: 'reference', tab: 'phonetics' }],
      ]],
      ['Sharp Eye & Confusables', 'Keskin Göz ve Karışan Kelimeler', [
        ['Spot 6 Quick Errors', '6 Hızlı Hata Yakala', 'Keep grammar accuracy sharp in five minutes', 'Beş dakikada dilbilgisi dikkatini tazele', 5, 10, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Study 6 Confusable Pairs', '6 Karıştırılan Çift İncele', 'Clear up everyday word mix-ups effortlessly', 'Günlük kelime karışıklıklarını hızla gider', 5, 10, { type: 'reference', tab: 'confusables' }],
      ]],
      ['Context Reading & Idioms', 'Bağlam Okuma ve Deyimler', [
        ['Complete 1 Short Cloze Passage', '1 Kısa Boşluk Doldurma Çöz', 'Read attentively and choose exact context words', 'Dikkatle okuyup bağlama en uygun sözcüğü seç', 5, 10, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
        ['Learn 6 Practical Idioms', '6 Pratik Deyim Öğren', 'Add natural color to everyday conversation', 'Günlük konuşmana doğal ifadeler ekle', 5, 10, { type: 'reference', tab: 'idioms' }],
      ]],
      ['Pronunciation & Word Families', 'Telaffuz ve Kelime Aileleri', [
        ['Drill 6 Minimal Pairs', '6 Minimal Çift Çalış', 'Keep key vowel and consonant contrasts crisp', 'Kritik ses ayrımlarını net tut', 5, 10, { type: 'reference', tab: 'pronunciation' }],
        ['Review 6 Word Families', '6 Kelime Ailesi Tekrar Et', 'Multiply your usable words from one root', 'Tek kökten birden fazla kullanılabilir kelime kazan', 5, 10, { type: 'reference', tab: 'families' }],
      ]],
      ['Sunday 10-Minute Daily Mix', 'Pazar 10 Dakikalık Karma Tekrar', [
        ['Run Compact Daily Mix', 'Kısa Günlük Karma Testi Çöz', 'Preserve your streak and celebrate consistency', 'Serini koru ve istikrarını kutla', 10, 20, { type: 'dailymix' }],
      ]],
    ],
  ],
  [
    'global-relocation-life-b1b2',
    'Expat Track',
    'Yurt Dışı Yaşam',
    'Living Abroad: Banking, Rent & Civic Life',
    'Yurt Dışında Yaşam: Banka, Kira ve Günlük İşler',
    'Handle leases, clinic appointments, utility setups, neighbor chats, and local paperwork in an English-speaking city.',
    'Kira sözleşmesi, banka, doktor randevusu, fatura kurulumu ve komşuluk sohbetleri için 7 günlük pratik yaşam planı.',
    'A2 → B2',
    '20 min/day',
    [
      ['Renting, Leases & Home Setup', 'Ev Kiralama ve Kurulum', [
        ['Review 15 Home & Architecture Words', '15 Ev ve Yaşam Kelimesi Çalış', 'Master deposit, utility, tenant, insulation, and plumbing', 'Depozito, kiracı, tesisat ve ev terimlerini öğren', 7, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Complete 1 Intermediate Grammar Unit', '1 Orta Dilbilgisi Ünitesi Bitir', 'Ask clear polite questions about lease clauses and repairs', 'Kira şartları ve onarım hakkında net sorular sor', 8, 15, { type: 'grammar', level: 'intermediate' }],
        ['Build 6 Landlord & Utility Requests', '6 Ev Sahibi ve Fatura Talebi Kur', 'Write courteous, clear maintenance messages', 'Nazik ve net bakım-onarım mesajları oluştur', 6, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
      ]],
      ['Banking, Tax & Official Calls', 'Banka, Vergi ve Resmî Görüşmeler', [
        ['Dictation: Phone Details & Codes', 'Dikte: Telefon Bilgileri ve Kodlar', 'Catch postcodes, reference numbers, and office hours cleanly', 'Posta kodu, referans numarası ve mesai saatlerini yakala', 8, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
        ['Study 12 Administrative Phrasal Verbs', '12 Resmî İşlem Phrasal Verbi', 'Use "fill out", "set up", "sort out", and "look into"', 'Resmî işlemlerde sık geçen fiil kalıplarını öğren', 7, 15, { type: 'reference', tab: 'phrasal' }],
        ['Shadow 1 Civic Phone Call', '1 Resmî Telefon Görüşmesinde Shadowing Yap', 'Rehearse spelling your name and confirming appointments', 'İsim kodlama ve randevu teyit tonlamasını çalış', 6, 15, { type: 'shadowing', level: 'intermediate' }],
      ]],
      ['Clinics, Pharmacies & Wellbeing', 'Klinik, Eczane ve Sağlık', [
        ['Review 15 Everyday Health Words', '15 Günlük Sağlık Kelimesi Tekrar Et', 'Describe symptoms, dosage, allergies, and prescriptions clearly', 'Belirti, dozaj, alerji ve reçete terimlerini netleştir', 8, 15, { type: 'vocabulary', level: 'intermediate' }],
        ['Complete 1 Cloze Clinic Guide', '1 Boşluk Doldurma Klinik Metni Çöz', 'Navigate registration and clinic forms smoothly', 'Klinik kayıt ve form diline hâkim ol', 7, 15, { type: 'practice', drillType: 'cloze', level: 'intermediate' }],
        ['Pronunciation Traps: Health & Places', 'Telaffuz Tuzakları: Sağlık ve Adresler', 'Say "asthma", "receipt", "borough", and "chemist" clearly', 'Günlük hayatta sık geçen zor kelimeleri doğru söyle', 6, 15, { type: 'reference', tab: 'pronunciation' }],
      ]],
      ['Neighbors, Cafés & Local Community', 'Komşular, Kafeler ve Sosyal Çevre', [
        ['Shadow 2 Neighborhood Dialogues', '2 Mahalle Diyaloğunda Shadowing Yap', 'Practice relaxed small talk without awkward pauses', 'Tutukluk olmadan doğal komşuluk sohbeti çalış', 8, 15, { type: 'shadowing', level: 'beginner' }],
        ['Study 12 Friendly Everyday Idioms', '12 Samimi Günlük Deyim Öğren', 'Understand "drop in", "fair enough", and "down to earth"', 'Yerel sohbette sık kullanılan deyimleri kavra', 7, 15, { type: 'reference', tab: 'idioms' }],
        ['Daily Mix Balance', 'Günlük Karma Denge', 'Blend practical listening, grammar, and vocabulary', 'Dinleme, dilbilgisi ve kelimeyi bir arada pekiştir', 6, 15, { type: 'dailymix' }],
      ]],
      ['Transit, Commuting & Errands', 'Toplu Taşıma ve Günlük İşler', [
        ['Connected Speech: Local Speed', 'Bağlantılı Konuşma: Yerel Hız', 'Understand bus drivers, baristas, and station staff easily', 'Şoför, barista ve istasyon görevlilerini rahat anla', 8, 15, { type: 'reference', tab: 'phonetics' }],
        ['Error Spotter: Everyday Polishes', 'Hata Avı: Günlük İfadeler', 'Fix common preposition and countable-noun slips', 'Günlük konuşmadaki yaygın edat ve çoğul hatalarını düzelt', 7, 15, { type: 'practice', drillType: 'error', level: 'intermediate' }],
        ['Study 10 Daily Life Confusables', '10 Günlük Yaşam Karışan Çifti', 'Separate receipt/recipe, rent/hire, borrow/lend', 'Günlük hayatta karışan kelime çiftlerini ayır', 6, 15, { type: 'reference', tab: 'confusables' }],
      ]],
      ['Schools, Clubs & Local Paperwork', 'Okul, Kulüp ve Yerel Başvurular', [
        ['Drill 12 Everyday Word Families', '12 Günlük Kelime Ailesi Çalış', 'Fill forms and write short community emails fluently', 'Form ve topluluk e-postalarını akıcı doldur', 8, 15, { type: 'reference', tab: 'families' }],
        ['Build 6 Community Emails', '6 Topluluk E-postası Cümlesi Kur', 'Ask about memberships, schedules, and events politely', 'Üyelik, saat ve etkinlik sorularını nazikçe yaz', 7, 15, { type: 'practice', drillType: 'builder', level: 'intermediate' }],
        ['Dictation: Community Announcements', 'Dikte: Yerel Duyurular', 'Capture dates, fees, and venues with confidence', 'Tarih, ücret ve mekan bilgilerini güvenle yakala', 6, 15, { type: 'practice', drillType: 'dictation', level: 'intermediate' }],
      ]],
      ['Settled & Confident Review', 'Yerleşik Yaşam Özgüven Tekrarı', [
        ['Run Full Daily Mix', 'Tam Günlük Karma Testi Çöz', 'Measure your real-world living-abroad readiness', 'Yurt dışında günlük yaşam hazırlığını ölç', 8, 20, { type: 'dailymix' }],
        ['Shadow 1 Everyday Finale', '1 Günlük Finalde Shadowing Yap', 'Speak with calm, natural local ease', 'Sakin ve doğal bir rahatlıkla konuş', 7, 15, { type: 'shadowing', level: 'intermediate' }],
        ['Review 15 Saved Expat Cards', '15 Kayıtlı Yaşam Kartını Tekrar Et', 'Lock practical city-life vocabulary into memory', 'Pratik şehir yaşamı kelimelerini kalıcılaştır', 6, 15, { type: 'vocabulary', level: 'intermediate' }],
      ]],
    ],
  ],
];

export const MERIDIAN_STUDY_PLANS: StudyPlan[] = buildPlans(MERIDIAN_PLAN_ROWS);
