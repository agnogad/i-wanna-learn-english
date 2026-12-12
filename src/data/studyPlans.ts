import type { Level } from '../types';
import type { DrillType } from '../components/ExercisesView';
import { ATLAS_STUDY_PLANS } from './studyPlansAtlas';
import { MERIDIAN_STUDY_PLANS } from './studyPlansMeridian';
import { SOLSTICE_STUDY_PLANS } from './studyPlansSolstice';

export type RefTabId =
  | 'irregular'
  | 'phrasal'
  | 'idioms'
  | 'families'
  | 'confusables'
  | 'pronunciation'
  | 'phonetics';

export type PlanTaskAction =
  | { type: 'grammar'; level: Level }
  | { type: 'vocabulary'; level: Level }
  | { type: 'practice'; drillType: DrillType; level: Level }
  | { type: 'shadowing'; level: Level }
  | { type: 'reference'; tab: RefTabId }
  | { type: 'dailymix' };

export interface StudyPlanTask {
  id: string;
  title: { en: string; tr: string };
  detail: { en: string; tr: string };
  estMin: number;
  xp: number;
  action: PlanTaskAction;
}

export interface StudyPlanDay {
  day: number;
  focus: { en: string; tr: string };
  tasks: StudyPlanTask[];
}

export interface StudyPlan {
  id: string;
  badge: { en: string; tr: string };
  title: { en: string; tr: string };
  subtitle: { en: string; tr: string };
  targetCefr: string;
  dailyMinutes: string;
  days: StudyPlanDay[];
}

export const STUDY_PLANS: StudyPlan[] = [
  {
    id: 'b2-accelerator',
    badge: { en: 'Most Popular', tr: 'En Popüler' },
    title: { en: '30-Day B2 Fluency Sprint', tr: '30 Günde B2 Akıcılık Planı' },
    subtitle: {
      en: 'Balanced daily routine across grammar, active vocabulary, listening, and connected speech.',
      tr: 'Dilbilgisi, aktif kelime hazinesi, dinleme ve doğal konuşmayı dengeleyen günlük rutin.',
    },
    targetCefr: 'B1 → B2',
    dailyMinutes: '15–20 min/day',
    days: [
      {
        day: 1,
        focus: { en: 'Core Tenses & Active Recall', tr: 'Temel Zamanlar ve Aktif Hatırlama' },
        tasks: [
          {
            id: 'b2-d1-t1',
            title: { en: 'Complete a Daily 5-Minute Mix', tr: 'Günlük 5 Dakikalık Karma Tekrarı Bitir' },
            detail: { en: 'Warm up vocabulary & grammar memory', tr: 'Kelime ve dilbilgisi hafızasını ısıt' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
          {
            id: 'b2-d1-t2',
            title: { en: 'Study 1 Intermediate Grammar Unit', tr: '1 Orta Düzey (B1–B2) Dilbilgisi Ünitesi Çalış' },
            detail: { en: 'Read rules & pass the unit check', tr: 'Kuralları incele ve ünite testini geç' },
            estMin: 8,
            xp: 15,
            action: { type: 'grammar', level: 'intermediate' },
          },
          {
            id: 'b2-d1-t3',
            title: { en: 'Review 10 B1–B2 Flashcards', tr: '10 Adet B1–B2 Kelime Kartı Tekrar Et' },
            detail: { en: 'Mark tough words for spaced repetition', tr: 'Zorlandığın kelimeleri tekrar listesine al' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'intermediate' },
          },
        ],
      },
      {
        day: 2,
        focus: { en: 'Natural Listening & Rhythm', tr: 'Doğal Dinleme ve Ritim' },
        tasks: [
          {
            id: 'b2-d2-t1',
            title: { en: 'Finish 1 Video Listening Lesson', tr: '1 Video Dinleme Dersini Tamamla' },
            detail: { en: 'Answer comprehension questions with subtitles off first', tr: 'Önce altyazısız dinleyip soruları yanıtla' },
            estMin: 8,
            xp: 15,
            action: { type: 'practice', drillType: 'listening', level: 'intermediate' },
          },
          {
            id: 'b2-d2-t2',
            title: { en: 'Shadow 5 Lines of Natural Speech', tr: '5 Satır Gölgeleme (Shadowing) Yap' },
            detail: { en: 'Match speaker intonation and pacing', tr: 'Konuşmacının tonlamasını ve hızını taklit et' },
            estMin: 6,
            xp: 15,
            action: { type: 'shadowing', level: 'intermediate' },
          },
          {
            id: 'b2-d2-t3',
            title: { en: 'Explore Connected Speech Patterns', tr: 'Bağlantılı Konuşma (Connected Speech) İncele' },
            detail: { en: 'Listen to linking & reductions in the IPA Lab', tr: 'IPA Laboratuvarında doğal kısaltmaları dinle' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
        ],
      },
      {
        day: 3,
        focus: { en: 'Sentence Precision & Error Spotting', tr: 'Cümle Doğruluğu ve Hata Yakalama' },
        tasks: [
          {
            id: 'b2-d3-t1',
            title: { en: 'Solve 3 Sentence Builder Drills', tr: '3 Cümle Kurma Alıştırması Çöz' },
            detail: { en: 'Build natural English word order quickly', tr: 'Doğal İngilizce söz dizimini hızlandır' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'builder', level: 'intermediate' },
          },
          {
            id: 'b2-d3-t2',
            title: { en: 'Complete 3 Spot-the-Error Challenges', tr: '3 Hata Bulma Alıştırması Tamamla' },
            detail: { en: 'Catch subtle B2 grammar traps', tr: 'İnce B2 dilbilgisi tuzaklarını yakala' },
            estMin: 5,
            xp: 15,
            action: { type: 'practice', drillType: 'error', level: 'intermediate' },
          },
          {
            id: 'b2-d3-t3',
            title: { en: 'Review 8 Phrasal Verbs', tr: '8 Phrasal Verb Tekrar Et' },
            detail: { en: 'Hear example sentences & test recall', tr: 'Örnek cümleleri dinle ve anlamlarını test et' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phrasal' },
          },
        ],
      },
      {
        day: 4,
        focus: { en: 'Reading Depth & Vocabulary in Context', tr: 'Derin Okuma ve Bağlamda Kelime' },
        tasks: [
          {
            id: 'b2-d4-t1',
            title: { en: 'Read 1 B1–B2 Graded Article', tr: '1 B1–B2 Seviye Makale Oku' },
            detail: { en: 'Use tap-to-define glossary & answer quiz', tr: 'Sözlük ipuçlarıyla oku ve anlama testini çöz' },
            estMin: 8,
            xp: 15,
            action: { type: 'practice', drillType: 'reading', level: 'intermediate' },
          },
          {
            id: 'b2-d4-t2',
            title: { en: 'Complete 2 Cloze Context Passages', tr: '2 Boşluk Doldurma Parçası Çöz' },
            detail: { en: 'Pick connectors & collocations in context', tr: 'Bağlaç ve eşdizimleri bağlamdan seç' },
            estMin: 5,
            xp: 15,
            action: { type: 'practice', drillType: 'cloze', level: 'intermediate' },
          },
          {
            id: 'b2-d4-t3',
            title: { en: 'Check Word Families & Confusables', tr: 'Kelime Aileleri ve Karıştırılanlara Bak' },
            detail: { en: 'Master noun/verb/adj transformations', tr: 'İsim, fiil ve sıfat dönüşümlerini pekiştir' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'families' },
          },
        ],
      },
      {
        day: 5,
        focus: { en: 'Active Conversation & Dictation', tr: 'Aktif Diyalog ve Dikte' },
        tasks: [
          {
            id: 'b2-d5-t1',
            title: { en: 'Complete 1 Real-Life Dialogue Roleplay', tr: '1 Gerçek Hayat Diyalog Rolü Tamamla' },
            detail: { en: 'Aim for optimal natural responses', tr: 'En doğal ve akıcı yanıtları seçmeye çalış' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'intermediate' },
          },
          {
            id: 'b2-d5-t2',
            title: { en: 'Pass 3 Audio Dictation Sentences', tr: '3 Sesli Dikte Cümlesini Geç' },
            detail: { en: 'Train exact spelling & weak-form hearing', tr: 'Doğru yazım ve hızlı ses ayrımı çalış' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dictation', level: 'intermediate' },
          },
          {
            id: 'b2-d5-t3',
            title: { en: 'Drill 3 Tongue Twisters in IPA Lab', tr: 'IPA Lab’da 3 Tekerleme Çalış' },
            detail: { en: 'Go from 0.7× slow to 1.0× natural speed', tr: '0.7× yavaş hızdan 1.0× doğal hıza çık' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
        ],
      },
      {
        day: 6,
        focus: { en: 'Guided Writing & Idiomatic Flair', tr: 'Rehberli Yazma ve Deyimler' },
        tasks: [
          {
            id: 'b2-d6-t1',
            title: { en: 'Write 1 Guided B1–B2 Response', tr: '1 B1–B2 Rehberli Yazma Görevi Tamamla' },
            detail: { en: 'Use at least 3 target expressions & compare model', tr: 'En az 3 hedef ifadeyi kullanıp örnek yanıtla kıyasla' },
            estMin: 10,
            xp: 20,
            action: { type: 'practice', drillType: 'writing', level: 'intermediate' },
          },
          {
            id: 'b2-d6-t2',
            title: { en: 'Learn 6 Workplace & Everyday Idioms', tr: '6 Günlük ve İş Hayatı Deyimi Öğren' },
            detail: { en: 'Boost natural expression range', tr: 'Doğal ifade çeşitliliğini artır' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'idioms' },
          },
          {
            id: 'b2-d6-t3',
            title: { en: 'Daily 5-Minute Memory Refresh', tr: 'Günlük 5 Dakikalık Hafıza Tazeliği' },
            detail: { en: 'Lock in this week’s vocabulary', tr: 'Bu haftaki kelimeleri uzun süreli hafızaya al' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
      {
        day: 7,
        focus: { en: 'Weekly Mock Exam Checkpoint', tr: 'Haftalık Deneme Sınavı Kontrolü' },
        tasks: [
          {
            id: 'b2-d7-t1',
            title: { en: 'Take a Quick Mock Exam Simulation', tr: 'Hızlı Deneme Sınavı Simülasyonu Çöz' },
            detail: { en: 'Measure CEFR, IELTS & TOEFL score progress', tr: 'CEFR, IELTS ve TOEFL tahmini puanını ölç' },
            estMin: 12,
            xp: 25,
            action: { type: 'practice', drillType: 'exam', level: 'intermediate' },
          },
          {
            id: 'b2-d7-t2',
            title: { en: 'Shadow Your Favorite Talk', tr: 'Favori Konuşmanda Gölgeleme Yap' },
            detail: { en: 'End the week with confident spoken flow', tr: 'Haftayı akıcı konuşma pratiğiyle kapat' },
            estMin: 6,
            xp: 15,
            action: { type: 'shadowing', level: 'intermediate' },
          },
          {
            id: 'b2-d7-t3',
            title: { en: 'Review Due SRS Flashcards', tr: 'Günü Gelen Kelime Kartlarını Tekrar Et' },
            detail: { en: 'Clear your spaced-repetition queue', tr: 'Aralıklı tekrar kuyruğunu sıfırla' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'intermediate' },
          },
        ],
      },
    ],
  },
  {
    id: 'career-interview',
    badge: { en: 'Career Track', tr: 'Kariyer Odaklı' },
    title: { en: 'Job Interview & Business English', tr: 'İş Görüşmesi ve Profesyonel İngilizce' },
    subtitle: {
      en: 'Speak clearly in interviews, write sharp emails, and master workplace idioms & meetings.',
      tr: 'Mülakatlarda özgüvenli konuş, profesyonel e-postalar yaz ve iş dünyası ifadelerine hakim ol.',
    },
    targetCefr: 'B1 → C1',
    dailyMinutes: '15 min/day',
    days: [
      {
        day: 1,
        focus: { en: 'Professional Vocabulary & First Impressions', tr: 'Profesyonel Kelime ve İlk İzlenim' },
        tasks: [
          {
            id: 'car-d1-t1',
            title: { en: 'Practice a Workplace Dialogue Roleplay', tr: '1 İş Hayatı Diyalog Rolü Tamamla' },
            detail: { en: 'Rehearse polite, confident phrasing', tr: 'Nazik ve profesyonel kalıpları prova et' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'intermediate' },
          },
          {
            id: 'car-d1-t2',
            title: { en: 'Review 10 Intermediate/Advanced Words', tr: '10 Profesyonel Seviye Kelime Çalış' },
            detail: { en: 'Build concise formal vocabulary', tr: 'Etkili resmi kelime hazineni güçlendir' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'advanced' },
          },
          {
            id: 'car-d1-t3',
            title: { en: 'Learn 6 Workplace Idioms', tr: '6 İş Dünyası Deyimi Öğren' },
            detail: { en: 'Understand common meeting expressions', tr: 'Toplantılarda sık geçen ifadeleri öğren' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'idioms' },
          },
        ],
      },
      {
        day: 2,
        focus: { en: 'Executive Clarity & Shadowing', tr: 'Akıcı Sunum ve Gölgeleme' },
        tasks: [
          {
            id: 'car-d2-t1',
            title: { en: 'Shadow a TED / Leadership Talk', tr: 'Bir TED / Liderlik Konuşmasını Gölgele' },
            detail: { en: 'Mirror calm executive pacing & pauses', tr: 'Sakin, net vurgu ve duraklamaları taklit et' },
            estMin: 7,
            xp: 15,
            action: { type: 'shadowing', level: 'advanced' },
          },
          {
            id: 'car-d2-t2',
            title: { en: 'Check Key Tricky Consonants (/θ/, /w/, /v/)', tr: 'Kritik Ünsüzleri (/θ/, /w/, /v/) Çalış' },
            detail: { en: 'Sharpen pronunciation clarity for calls', tr: 'Online görüşmelerde telaffuz netliğini artır' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
          {
            id: 'car-d2-t3',
            title: { en: 'Finish 1 Business-Level Listening Video', tr: '1 İleri Seviye Dinleme Videosu Bitir' },
            detail: { en: 'Catch nuance & main takeaways', tr: 'Ana fikirleri ve nüansları yakala' },
            estMin: 7,
            xp: 15,
            action: { type: 'practice', drillType: 'listening', level: 'intermediate' },
          },
        ],
      },
      {
        day: 3,
        focus: { en: 'Crisp Emails & Formal Writing', tr: 'Net E-posta ve Resmi Yazım' },
        tasks: [
          {
            id: 'car-d3-t1',
            title: { en: 'Draft 1 Guided Professional Writing Task', tr: '1 Profesyonel Yazma Görevi Hazırla' },
            detail: { en: 'Structure clear opening, point & action item', tr: 'Net giriş, ana mesaj ve aksiyon yapısını kur' },
            estMin: 10,
            xp: 20,
            action: { type: 'practice', drillType: 'writing', level: 'intermediate' },
          },
          {
            id: 'car-d3-t2',
            title: { en: 'Check Confusable Pairs (affect/effect)', tr: 'Karıştırılan Kelimeleri Gözden Geçir' },
            detail: { en: 'Avoid embarrassing email typos', tr: 'E-postalarda sık yapılan kelime hatalarını önle' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'confusables' },
          },
          {
            id: 'car-d3-t3',
            title: { en: 'Solve 3 Spot-the-Error Checks', tr: '3 Hata Bulma Testi Çöz' },
            detail: { en: 'Proofread like an editor', tr: 'Editör gözüyle metin kontrol pratiği yap' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'error', level: 'advanced' },
          },
        ],
      },
      {
        day: 4,
        focus: { en: 'Polite Conditionals & Grammar Polish', tr: 'Kibar Koşul Cümleleri ve Dilbilgisi' },
        tasks: [
          {
            id: 'car-d4-t1',
            title: { en: 'Complete 1 Advanced Grammar Unit', tr: '1 İleri Düzey Dilbilgisi Ünitesi Bitir' },
            detail: { en: 'Master modals, conditionals & passive voice', tr: 'Kip, koşul ve edilgen yapıları pekiştir' },
            estMin: 8,
            xp: 15,
            action: { type: 'grammar', level: 'advanced' },
          },
          {
            id: 'car-d4-t2',
            title: { en: 'Complete 2 Cloze Context Drills', tr: '2 Bağlamsal Boşluk Doldurma Çöz' },
            detail: { en: 'Use smooth discourse markers', tr: 'Akıcı geçiş bağlaçlarını doğru yerleştir' },
            estMin: 5,
            xp: 15,
            action: { type: 'practice', drillType: 'cloze', level: 'advanced' },
          },
          {
            id: 'car-d4-t3',
            title: { en: 'Review 8 Business Phrasal Verbs', tr: '8 İş Hayatı Phrasal Verb Tekrar Et' },
            detail: { en: 'e.g., follow up, bring up, carry out', tr: 'Örn. follow up, bring up, carry out' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phrasal' },
          },
        ],
      },
      {
        day: 5,
        focus: { en: 'Analytical Reading & Summarizing', tr: 'Analitik Okuma ve Özetleme' },
        tasks: [
          {
            id: 'car-d5-t1',
            title: { en: 'Read 1 C1–C2 Analytical Article', tr: '1 C1–C2 Analitik Makale Oku' },
            detail: { en: 'Identify arguments & evidence', tr: 'Argümanları ve kanıtları ayrıştır' },
            estMin: 8,
            xp: 15,
            action: { type: 'practice', drillType: 'reading', level: 'advanced' },
          },
          {
            id: 'car-d5-t2',
            title: { en: 'Master 5 Word Families', tr: '5 Kelime Ailesi Dönüşümü Çalış' },
            detail: { en: 'Switch smoothly between noun & verb forms', tr: 'İsim ve fiil formları arasında akıcı geç' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'families' },
          },
          {
            id: 'car-d5-t3',
            title: { en: 'Run a 5-Minute Daily Mix', tr: '5 Dakikalık Karma Tekrar Yap' },
            detail: { en: 'Keep weak spots sharp', tr: 'Zayıf noktalarını taze tut' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
      {
        day: 6,
        focus: { en: 'Interview Q&A & Fast Ear Training', tr: 'Mülakat Soru-Cevap ve Hızlı Dinleme' },
        tasks: [
          {
            id: 'car-d6-t1',
            title: { en: 'Roleplay an Advanced Negotiation Dialogue', tr: 'İleri Düzey Müzakere Diyalogu Oyna' },
            detail: { en: 'Handle pushback diplomatically', tr: 'İtirazları diplomatik biçimde yönet' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'advanced' },
          },
          {
            id: 'car-d6-t2',
            title: { en: 'Pass 3 Advanced Dictation Prompts', tr: '3 İleri Seviye Dikte Cümlesi Çöz' },
            detail: { en: 'Capture fast spoken details accurately', tr: 'Hızlı konuşmadaki ayrıntıları eksiksiz yakala' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dictation', level: 'advanced' },
          },
          {
            id: 'car-d6-t3',
            title: { en: 'Study Connected Speech Reductions', tr: 'Doğal Konuşma Kısaltmalarını Dinle' },
            detail: { en: 'Understand fast native interviewers effortlessly', tr: 'Hızlı konuşan mülakatçıları rahatça anla' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
        ],
      },
      {
        day: 7,
        focus: { en: 'Proficiency Benchmark Simulation', tr: 'Seviye ve Yeterlilik Simülasyonu' },
        tasks: [
          {
            id: 'car-d7-t1',
            title: { en: 'Complete a Timed Mock Exam', tr: 'Süreli Deneme Sınavını Tamamla' },
            detail: { en: 'Check your B2/C1 readiness score', tr: 'B2/C1 yeterlilik puanını ölç' },
            estMin: 12,
            xp: 25,
            action: { type: 'practice', drillType: 'exam', level: 'advanced' },
          },
          {
            id: 'car-d7-t2',
            title: { en: 'Review Saved Business Flashcards', tr: 'Kaydettiğin İş Kelimelerini Tekrar Et' },
            detail: { en: 'Solidify high-impact vocabulary', tr: 'Etkili iş kelimelerini kalıcı hale getir' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'advanced' },
          },
          {
            id: 'car-d7-t3',
            title: { en: 'Write a Short Follow-Up Note', tr: 'Kısa Bir Takip Mesajı Yaz' },
            detail: { en: 'Practice concise, warm closing lines', tr: 'Kısa ve etkili kapanış cümleleri kur' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'writing', level: 'advanced' },
          },
        ],
      },
    ],
  },
  {
    id: 'travel-everyday',
    badge: { en: 'Beginner Friendly', tr: 'Başlangıç Dostu' },
    title: { en: 'Travel & Everyday Survival', tr: 'Seyahat ve Günlük Konuşma Planı' },
    subtitle: {
      en: 'Order food, navigate airports, chat naturally, and build unshakeable everyday confidence.',
      tr: 'Havalimanı, kafe, otel ve günlük sohbetlerde takılmadan iletişim kurmak için pratik plan.',
    },
    targetCefr: 'A1 → B1',
    dailyMinutes: '10–15 min/day',
    days: [
      {
        day: 1,
        focus: { en: 'Essential Greetings & Everyday Words', tr: 'Temel Selamlaşma ve Günlük Kelimeler' },
        tasks: [
          {
            id: 'trv-d1-t1',
            title: { en: 'Learn 10 Everyday A1–A2 Words', tr: '10 Günlük A1–A2 Kelimesi Öğren' },
            detail: { en: 'Listen & repeat each word aloud', tr: 'Her kelimeyi dinleyip sesli tekrar et' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'beginner' },
          },
          {
            id: 'trv-d1-t2',
            title: { en: 'Complete 1 Everyday Dialogue Roleplay', tr: '1 Günlük Diyalog Rolünü Tamamla' },
            detail: { en: 'Practice cafés, directions & check-ins', tr: 'Kafe, yol tarifi ve giriş konuşmaları yap' },
            estMin: 5,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'beginner' },
          },
          {
            id: 'trv-d1-t3',
            title: { en: 'Study 1 Core Beginner Grammar Unit', tr: '1 Temel Başlangıç Dilbilgisi Ünitesi Çalış' },
            detail: { en: 'Master simple present & question order', tr: 'Geniş zaman ve soru yapısını oturt' },
            estMin: 6,
            xp: 15,
            action: { type: 'grammar', level: 'beginner' },
          },
        ],
      },
      {
        day: 2,
        focus: { en: 'Clear Vowels & Everyday Listening', tr: 'Net Ünlüler ve Günlük Dinleme' },
        tasks: [
          {
            id: 'trv-d2-t1',
            title: { en: 'Tap Through Vowel Sounds in IPA Lab', tr: 'IPA Lab’da Ünlü Sesleri Dinle' },
            detail: { en: 'Compare ship/sheep & cup/car clearly', tr: 'ship/sheep ve cup/car farklarını duy' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
          {
            id: 'trv-d2-t2',
            title: { en: 'Watch 1 Beginner Listening Lesson', tr: '1 Başlangıç Dinleme Videosu İzle' },
            detail: { en: 'Build ear comfort at clear natural speed', tr: 'Doğal hızda dinleme rahatlığı kazan' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'listening', level: 'beginner' },
          },
          {
            id: 'trv-d2-t3',
            title: { en: 'Build 3 Everyday Sentences', tr: '3 Günlük Cümle Kurma Pratiği Yap' },
            detail: { en: 'Order words effortlessly without translating', tr: 'Çeviri yapmadan hızlı cümle dizilimi kur' },
            estMin: 4,
            xp: 10,
            action: { type: 'practice', drillType: 'builder', level: 'beginner' },
          },
        ],
      },
      {
        day: 3,
        focus: { en: 'Past Stories & Irregular Verbs', tr: 'Geçmiş Zaman ve Düzensiz Fiiller' },
        tasks: [
          {
            id: 'trv-d3-t1',
            title: { en: 'Review 10 High-Frequency Irregular Verbs', tr: 'En Sık Kullanılan 10 Düzensiz Fiile Bak' },
            detail: { en: 'go-went-gone, take-took-taken, buy-bought', tr: 'go-went-gone, take-took-taken, buy-bought' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'irregular' },
          },
          {
            id: 'trv-d3-t2',
            title: { en: 'Shadow 4 Short Spoken Lines', tr: '4 Kısa Konuşma Satırını Gölgele' },
            detail: { en: 'Practice speaking aloud without hesitation', tr: 'Tereddüt etmeden sesli tekrar pratiği yap' },
            estMin: 5,
            xp: 15,
            action: { type: 'shadowing', level: 'beginner' },
          },
          {
            id: 'trv-d3-t3',
            title: { en: 'Complete a Daily 5-Minute Mix', tr: '5 Dakikalık Karma Tekrarı Yap' },
            detail: { en: 'Refresh words before they fade', tr: 'Kelimeleri unutmadan tazele' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
      {
        day: 4,
        focus: { en: 'Signs, Menus & Short Readings', tr: 'Tabelalar, Menüler ve Kısa Okumalar' },
        tasks: [
          {
            id: 'trv-d4-t1',
            title: { en: 'Read 1 Beginner Short Story', tr: '1 Başlangıç Seviyesi Kısa Metin Oku' },
            detail: { en: 'Tap highlighted words for instant meaning', tr: 'Vurgulu kelimelere dokunarak anlamını gör' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'reading', level: 'beginner' },
          },
          {
            id: 'trv-d4-t2',
            title: { en: 'Pass 2 Audio Dictation Lines', tr: '2 Sesli Dikte Cümlesini Tamamla' },
            detail: { en: 'Connect spoken sounds to written words', tr: 'Duyduğun sesleri yazılı kelimelerle eşleştir' },
            estMin: 5,
            xp: 15,
            action: { type: 'practice', drillType: 'dictation', level: 'beginner' },
          },
          {
            id: 'trv-d4-t3',
            title: { en: 'Check Pronunciation Traps & Silent Letters', tr: 'Sessiz Harfler ve Telaffuz Tuzaklarına Bak' },
            detail: { en: 'e.g., island, receipt, Wednesday, debt', tr: 'Örn. island, receipt, Wednesday, debt' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'pronunciation' },
          },
        ],
      },
      {
        day: 5,
        focus: { en: 'Asking Help & Solving Problems', tr: 'Yardım İsteme ve Sorun Çözme' },
        tasks: [
          {
            id: 'trv-d5-t1',
            title: { en: 'Complete Another Real-Life Roleplay', tr: 'Yeni Bir Gerçek Hayat Diyalogu Tamamla' },
            detail: { en: 'Navigate hotels, tickets & polite requests', tr: 'Otel, bilet ve kibar rica kalıplarını dene' },
            estMin: 5,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'beginner' },
          },
          {
            id: 'trv-d5-t2',
            title: { en: 'Solve 2 Beginner Cloze Passages', tr: '2 Başlangıç Boşluk Doldurma Çöz' },
            detail: { en: 'Pick prepositions (in/on/at) naturally', tr: 'in/on/at edatlarını doğal biçimde seç' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'cloze', level: 'beginner' },
          },
          {
            id: 'trv-d5-t3',
            title: { en: 'Practice 2 Easy Tongue Twisters', tr: '2 Kolay Tekerleme ile Ağız Isıtması Yap' },
            detail: { en: 'Loosen up /r/, /l/, and /sh/ sounds', tr: '/r/, /l/ ve /sh/ seslerini akıcılaştır' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
        ],
      },
      {
        day: 6,
        focus: { en: 'Short Messages & Common Mistakes', tr: 'Kısa Mesajlar ve Sık Hatalar' },
        tasks: [
          {
            id: 'trv-d6-t1',
            title: { en: 'Write a Short Everyday Note', tr: 'Kısa Bir Günlük Mesaj / Not Yaz' },
            detail: { en: 'Use helpful starter phrases from the guide', tr: 'Rehberdeki hazır kalıplarla pratik yap' },
            estMin: 7,
            xp: 15,
            action: { type: 'practice', drillType: 'writing', level: 'beginner' },
          },
          {
            id: 'trv-d6-t2',
            title: { en: 'Fix 3 Common Beginner Errors', tr: '3 Temel Hata Bulma Sorusu Çöz' },
            detail: { en: 'Spot missing articles & verb agreement', tr: 'Eksik artikel ve fiil uyumlarını yakala' },
            estMin: 4,
            xp: 10,
            action: { type: 'practice', drillType: 'error', level: 'beginner' },
          },
          {
            id: 'trv-d6-t3',
            title: { en: 'Review 10 Saved Flashcards', tr: '10 Kelime Kartını Tekrar Et' },
            detail: { en: 'Keep your travel essentials fresh', tr: 'Temel seyahat kelimelerini taze tut' },
            estMin: 4,
            xp: 10,
            action: { type: 'vocabulary', level: 'beginner' },
          },
        ],
      },
      {
        day: 7,
        focus: { en: 'Confidence Check & Mini Exam', tr: 'Özgüven Kontrolü ve Mini Deneme' },
        tasks: [
          {
            id: 'trv-d7-t1',
            title: { en: 'Take an A1–A2 Quick Mock Exam', tr: 'A1–A2 Hızlı Deneme Sınavı Çöz' },
            detail: { en: 'Celebrate how much you understand now', tr: 'Ne kadar ilerlediğini canlı puanla gör' },
            estMin: 10,
            xp: 25,
            action: { type: 'practice', drillType: 'exam', level: 'beginner' },
          },
          {
            id: 'trv-d7-t2',
            title: { en: 'Listen to Connected Speech Basics', tr: 'Temel Bağlantılı Konuşma (gonna/wanna) Dinle' },
            detail: { en: 'Recognize how locals actually speak', tr: 'Yerel halkın gerçekte nasıl konuştuğunu duy' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
          {
            id: 'trv-d7-t3',
            title: { en: 'Finish a 5-Minute Daily Mix', tr: '5 Dakikalık Karma Tekrarla Haftayı Kapat' },
            detail: { en: 'Lock in your 7-day streak', tr: '7 günlük serini koru' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
    ],
  },
  {
    id: 'exam-mastery',
    badge: { en: 'Exam Prep', tr: 'Sınav Odaklı' },
    title: { en: 'IELTS / TOEFL / YDS Prep Track', tr: 'IELTS / TOEFL / YDS Sınav Hazırlık Planı' },
    subtitle: {
      en: 'Timed mock exams, academic reading, advanced grammar accuracy, and formal essay writing.',
      tr: 'Süreli denemeler, akademik okuma, ileri dilbilgisi doğruluğu ve akademik yazma disiplini.',
    },
    targetCefr: 'B2 → C2',
    dailyMinutes: '20–25 min/day',
    days: [
      {
        day: 1,
        focus: { en: 'Diagnostic Baseline Mock Exam', tr: 'Başlangıç Seviye Tespit Denemesi' },
        tasks: [
          {
            id: 'exm-d1-t1',
            title: { en: 'Take a Baseline Mock Exam (IELTS/YDS)', tr: 'Başlangıç Deneme Sınavını Çöz (IELTS/YDS)' },
            detail: { en: 'Identify your weakest section right away', tr: 'En zayıf bölümünü hemen tespit et' },
            estMin: 12,
            xp: 25,
            action: { type: 'practice', drillType: 'exam', level: 'advanced' },
          },
          {
            id: 'exm-d1-t2',
            title: { en: 'Study 10 Academic C1–C2 Words', tr: '10 Akademik C1–C2 Kelimesi Çalış' },
            detail: { en: 'Focus on high-value exam vocabulary', tr: 'Sınavlarda sık çıkan akademik kelimelere odaklan' },
            estMin: 6,
            xp: 10,
            action: { type: 'vocabulary', level: 'advanced' },
          },
          {
            id: 'exm-d1-t3',
            title: { en: 'Review 5 Academic Word Families', tr: '5 Akademik Kelime Ailesi İncele' },
            detail: { en: 'Boost paraphrase & cloze speed', tr: 'Paraphrase ve cloze hızını artır' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'families' },
          },
        ],
      },
      {
        day: 2,
        focus: { en: 'Academic Reading & Paraphrasing', tr: 'Akademik Okuma ve Paraphrase' },
        tasks: [
          {
            id: 'exm-d2-t1',
            title: { en: 'Complete 1 C1–C2 Reading Passage', tr: '1 C1–C2 Akademik Okuma Parçası Çöz' },
            detail: { en: 'Practice skimming & inference questions', tr: 'Hızlı tarama ve çıkarım sorularını çalış' },
            estMin: 10,
            xp: 20,
            action: { type: 'practice', drillType: 'reading', level: 'advanced' },
          },
          {
            id: 'exm-d2-t2',
            title: { en: 'Solve 2 Advanced Cloze Passages', tr: '2 İleri Seviye Cloze Test Çöz' },
            detail: { en: 'Master YDS/IELTS connectors & prepositions', tr: 'YDS/IELTS bağlaç ve edatlarını pekiştir' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'cloze', level: 'advanced' },
          },
          {
            id: 'exm-d2-t3',
            title: { en: 'Drill High-Frequency Confusables', tr: 'Sık Karıştırılan Kelime Çiftlerini Çöz' },
            detail: { en: 'Eliminate tricky distractor traps', tr: 'Sınav çeldirici tuzaklarını ele' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'confusables' },
          },
        ],
      },
      {
        day: 3,
        focus: { en: 'Complex Grammar & Inversion', tr: 'Karmaşık Dilbilgisi ve Devrik Yapılar' },
        tasks: [
          {
            id: 'exm-d3-t1',
            title: { en: 'Pass 1 Advanced Grammar Unit', tr: '1 İleri Düzey Dilbilgisi Ünitesini Geç' },
            detail: { en: 'Score 85%+ on clauses & complex tenses', tr: 'Bağlaç ve karmaşık zamanlarda %85+ hedefle' },
            estMin: 10,
            xp: 15,
            action: { type: 'grammar', level: 'advanced' },
          },
          {
            id: 'exm-d3-t2',
            title: { en: 'Solve 4 Advanced Spot-the-Error Items', tr: '4 İleri Hata Bulma Sorusu Çöz' },
            detail: { en: 'Sharpen grammar radar under pressure', tr: 'Sınav baskısında dilbilgisi refleksi kazan' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'error', level: 'advanced' },
          },
          {
            id: 'exm-d3-t3',
            title: { en: 'Complete a 5-Minute Daily Mix', tr: '5 Dakikalık Karma Tekrarı Bitir' },
            detail: { en: 'Clear missed grammar items', tr: 'Yanlış yaptığın soruları temizle' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
      {
        day: 4,
        focus: { en: 'Lecture Listening & Exact Dictation', tr: 'Akademik Dinleme ve Hassas Dikte' },
        tasks: [
          {
            id: 'exm-d4-t1',
            title: { en: 'Complete 1 Advanced Listening Video', tr: '1 İleri Düzey Dinleme Dersini Bitir' },
            detail: { en: 'Track signpost language & speaker attitude', tr: 'Yönlendirici ifadeleri ve konuşmacı tutumunu takip et' },
            estMin: 9,
            xp: 15,
            action: { type: 'practice', drillType: 'listening', level: 'advanced' },
          },
          {
            id: 'exm-d4-t2',
            title: { en: 'Pass 3 Advanced Dictation Sentences', tr: '3 İleri Seviye Dikte Cümlesi Geç' },
            detail: { en: 'Catch plurals, articles & numbers accurately', tr: 'Çoğul ekleri, artikelleri ve sayıları eksiksiz yakala' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dictation', level: 'advanced' },
          },
          {
            id: 'exm-d4-t3',
            title: { en: 'Review Connected Speech Weak Forms', tr: 'Zayıf Biçimler ve Bağlantıları İncele' },
            detail: { en: 'Decode fast IELTS/TOEFL audio sections', tr: 'Hızlı IELTS/TOEFL dinleme kayıtlarını çöz' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
        ],
      },
      {
        day: 5,
        focus: { en: 'Task 2 Essay & Academic Cohesion', tr: 'Akademik Kompozisyon ve Tutarlılık' },
        tasks: [
          {
            id: 'exm-d5-t1',
            title: { en: 'Write 1 Timed C1–C2 Essay Response', tr: '1 C1–C2 Akademik Yazma Görevi Tamamla' },
            detail: { en: 'Hit target word count & compare model answer', tr: 'Kelime hedefini tuttur ve model cevapla kıyasla' },
            estMin: 12,
            xp: 20,
            action: { type: 'practice', drillType: 'writing', level: 'advanced' },
          },
          {
            id: 'exm-d5-t2',
            title: { en: 'Review 8 Academic Idioms & Collocations', tr: '8 Akademik İfade ve Ezdizim Çalış' },
            detail: { en: 'Upgrade lexical resource score', tr: 'Kelime zenginliği puanını yükselt' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'idioms' },
          },
          {
            id: 'exm-d5-t3',
            title: { en: 'Solve 3 Complex Sentence Builders', tr: '3 Karmaşık Cümle Kurma Pratiği Yap' },
            detail: { en: 'Vary clause structure effortlessly', tr: 'Cümle çeşitliliğini otomatikleştir' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'builder', level: 'advanced' },
          },
        ],
      },
      {
        day: 6,
        focus: { en: 'Speaking Fluency & Pronunciation Band', tr: 'Konuşma Akıcılığı ve Telaffuz Puanı' },
        tasks: [
          {
            id: 'exm-d6-t1',
            title: { en: 'Shadow an Advanced Academic Talk', tr: 'İleri Düzey Akademik Konuşma Gölgele' },
            detail: { en: 'Practice stress-timed fluency & linking', tr: 'Vurgu ritmini ve bağlantılı konuşmayı geliştir' },
            estMin: 8,
            xp: 15,
            action: { type: 'shadowing', level: 'advanced' },
          },
          {
            id: 'exm-d6-t2',
            title: { en: 'Drill 3 Advanced Tongue Twisters', tr: '3 İleri Seviye Tekerleme Çalış' },
            detail: { en: 'Eliminate consonant cluster stumbling', tr: 'Ünsüz kümelerindeki takılmaları gider' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
          {
            id: 'exm-d6-t3',
            title: { en: 'Review All Due Academic Flashcards', tr: 'Günü Gelen Akademik Kelimeleri Tekrar Et' },
            detail: { en: 'Keep retention above 90%', tr: 'Hatırlama oranını %90 üzerinde tut' },
            estMin: 6,
            xp: 10,
            action: { type: 'vocabulary', level: 'advanced' },
          },
        ],
      },
      {
        day: 7,
        focus: { en: 'Full Timed Exam Simulation', tr: 'Tam Süreli Deneme Sınavı' },
        tasks: [
          {
            id: 'exm-d7-t1',
            title: { en: 'Complete a Full 28-Question Mock Exam', tr: '28 Soruluk Tam Deneme Sınavını Bitir' },
            detail: { en: 'Beat your Day 1 IELTS / TOEFL / YDS score', tr: '1. gün IELTS / TOEFL / YDS puanını geç' },
            estMin: 20,
            xp: 30,
            action: { type: 'practice', drillType: 'exam', level: 'advanced' },
          },
          {
            id: 'exm-d7-t2',
            title: { en: 'Review 1 Weak Grammar Unit', tr: 'Zayıf Kaldığın 1 Dilbilgisi Ünitesini Tekrarla' },
            detail: { en: 'Close gaps revealed by your scorecard', tr: 'Karne analizinde çıkan eksikleri kapat' },
            estMin: 8,
            xp: 15,
            action: { type: 'grammar', level: 'advanced' },
          },
          {
            id: 'exm-d7-t3',
            title: { en: 'Lock In Progress with Daily Mix', tr: 'Günlük Karma ile Kazanımları Kilitle' },
            detail: { en: 'Finish the week strong', tr: 'Haftayı güçlü bir seriyle tamamla' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
    ],
  },
  {
    id: 'executive-meetings',
    badge: { en: 'Career & Leadership', tr: 'Kariyer ve Liderlik' },
    title: { en: 'Executive Communication & Meetings', tr: 'Profesyonel İş ve Toplantı İngilizcesi' },
    subtitle: {
      en: '7-day studio sprint for presentations, diplomatic pushback, project memos, and boardroom fluency.',
      tr: 'Sunumlar, diplomatik geri bildirim, iş yazışmaları ve toplantı akıcılığı için 7 günlük program.',
    },
    targetCefr: 'B2 → C1',
    dailyMinutes: '15–20 min/day',
    days: [
      {
        day: 1,
        focus: { en: 'Data Trends & Operations Vocabulary', tr: 'Veri Trendleri ve Operasyon Kelimeleri' },
        tasks: [
          {
            id: 'exec-d1-t1',
            title: { en: 'Study Describing Data & Trends Grammar', tr: 'Veri ve Trend Anlatımı Dilbilgisi Çalış' },
            detail: { en: 'Master "rise by", "whereas", and ratio phrasing', tr: '"rise by", "whereas" ve oran yapılarını pekiştir' },
            estMin: 8,
            xp: 15,
            action: { type: 'grammar', level: 'intermediate' },
          },
          {
            id: 'exec-d1-t2',
            title: { en: 'Review 12 Business & Leadership Words', tr: '12 İş ve Liderlik Kelimesi Tekrar Et' },
            detail: { en: 'Lock in bottleneck, stakeholder, benchmark & more', tr: 'bottleneck, stakeholder, benchmark gibi terimleri öğren' },
            estMin: 6,
            xp: 10,
            action: { type: 'vocabulary', level: 'intermediate' },
          },
          {
            id: 'exec-d1-t3',
            title: { en: 'Complete a 5-Minute Warm-Up Mix', tr: '5 Dakikalık Karma Isınmayı Tamamla' },
            detail: { en: 'Build daily retrieval momentum', tr: 'Günlük aktif hatırlama ritmi kazan' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
      {
        day: 2,
        focus: { en: 'Diplomatic Hedging & Timeline Syncs', tr: 'Diplomatik Üslup ve Proje Toplantıları' },
        tasks: [
          {
            id: 'exec-d2-t1',
            title: { en: 'Practice a Project Negotiation Dialogue', tr: 'Proje Takvimi Pazarlık Diyaloğu Yap' },
            detail: { en: 'Rehearse flagging risks calmly with phased options', tr: 'Riskleri sakin ve çözüm odaklı sunmayı dene' },
            estMin: 7,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'intermediate' },
          },
          {
            id: 'exec-d2-t2',
            title: { en: 'Shadow a Project Kickoff Briefing', tr: 'Proje Başlangıç Konuşmasını Gölgele' },
            detail: { en: 'Match crisp agenda signposting & vocal pace', tr: 'Net gündem geçişlerini ve ses tonunu yakala' },
            estMin: 7,
            xp: 15,
            action: { type: 'shadowing', level: 'intermediate' },
          },
          {
            id: 'exec-d2-t3',
            title: { en: 'Browse Workplace Phrasal Verbs', tr: 'İş Dünyası Deyimsel Fiillerini İncele' },
            detail: { en: 'Review roll out, sign off on, and follow through', tr: 'roll out, sign off on ve follow through kalıplarına bak' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'phrasal' },
          },
        ],
      },
      {
        day: 3,
        focus: { en: 'Concise Memos & Deep-Work Reading', tr: 'Özlük İş Yazışmaları ve Odaklı Okuma' },
        tasks: [
          {
            id: 'exec-d3-t1',
            title: { en: 'Draft a Workflow Proposal Memo', tr: 'İş Akışı İyileştirme Notu Yaz' },
            detail: { en: 'Use target B2 terms and compare with the model', tr: 'Hedef B2 kelimeleri kullan ve model metinle kıyasla' },
            estMin: 10,
            xp: 20,
            action: { type: 'practice', drillType: 'writing', level: 'intermediate' },
          },
          {
            id: 'exec-d3-t2',
            title: { en: 'Read 1 Modern Workplace Essay', tr: '1 Modern İş Kültürü Makalesi Oku' },
            detail: { en: 'Check WPM speed and answer inference questions', tr: 'Okuma hızını ölç ve çıkarım sorularını çöz' },
            estMin: 7,
            xp: 15,
            action: { type: 'practice', drillType: 'reading', level: 'intermediate' },
          },
          {
            id: 'exec-d3-t3',
            title: { en: 'Spot 4 Workplace Grammar Traps', tr: '4 İş İngilizcesi Hatasını Yakala' },
            detail: { en: 'Eliminate subtle preposition and verb slips', tr: 'İnce edat ve fiil kalıbı hatalarını temizle' },
            estMin: 4,
            xp: 10,
            action: { type: 'practice', drillType: 'error', level: 'intermediate' },
          },
        ],
      },
      {
        day: 4,
        focus: { en: 'Presenting Metrics & Listening Clarity', tr: 'Metrik Sunumu ve Dinleme Netliği' },
        tasks: [
          {
            id: 'exec-d4-t1',
            title: { en: 'Finish 1 Business Listening Lesson', tr: '1 İş Odaklı Dinleme Dersini Tamamla' },
            detail: { en: 'Practice catching numbers and subtle caveats', tr: 'Sayıları ve ince şerhleri yakalama pratiği yap' },
            estMin: 8,
            xp: 15,
            action: { type: 'practice', drillType: 'listening', level: 'intermediate' },
          },
          {
            id: 'exec-d4-t2',
            title: { en: 'Complete 4 Audio Dictation Sentences', tr: '4 Sesli Dikte Cümlesi Tamamla' },
            detail: { en: 'Sharpen ear-to-spelling accuracy on formal words', tr: 'Resmi terimlerde dinleyip yazma kesinliğini artır' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dictation', level: 'intermediate' },
          },
          {
            id: 'exec-d4-t3',
            title: { en: 'Review Workplace Idioms & Collocations', tr: 'İş Deyimleri ve Eşdizimleri İncele' },
            detail: { en: 'Study play the long game, set the tone & more', tr: 'play the long game, set the tone gibi ifadeleri çalış' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'idioms' },
          },
        ],
      },
      {
        day: 5,
        focus: { en: 'Executive Rhetoric & Emphasis (C1)', tr: 'Üst Düzey Vurgu ve Retorik (C1)' },
        tasks: [
          {
            id: 'exec-d5-t1',
            title: { en: 'Study Executive Clefts & Inversion', tr: 'Vurgulu Cümle ve Devrik Yapı Çalış' },
            detail: { en: 'Master "What separates..." and "Seldom has..."', tr: '"What separates..." ve "Seldom has..." kalıplarını öğren' },
            estMin: 9,
            xp: 20,
            action: { type: 'grammar', level: 'advanced' },
          },
          {
            id: 'exec-d5-t2',
            title: { en: 'Complete 1 Advanced Cloze Passage', tr: '1 İleri Düzey Boşluk Doldurma Çöz' },
            detail: { en: 'Apply inversion and formal connectors in context', tr: 'Bağlam içinde devrik yapı ve resmi bağlaç kullan' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'cloze', level: 'advanced' },
          },
          {
            id: 'exec-d5-t3',
            title: { en: 'Review 10 Executive C1 Flashcards', tr: '10 İleri Düzey İş Kelimesi Tekrar Et' },
            detail: { en: 'Master corroborate, caveat, equanimity & salient', tr: 'corroborate, caveat, equanimity gibi kelimeleri pekiştir' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'advanced' },
          },
        ],
      },
      {
        day: 6,
        focus: { en: 'High-Stakes Negotiations & Q&A Poise', tr: 'Kritik Müzakereler ve Soru-Cevap Hakimiyeti' },
        tasks: [
          {
            id: 'exec-d6-t1',
            title: { en: 'Complete a Boardroom Risk Roleplay', tr: 'Yönetim Kurulu Risk Senaryosunu Oyna' },
            detail: { en: 'Practice measured pushback backed by metrics', tr: 'Veriye dayalı sakin itiraz ve yönlendirme pratiği yap' },
            estMin: 8,
            xp: 20,
            action: { type: 'practice', drillType: 'dialogue', level: 'advanced' },
          },
          {
            id: 'exec-d6-t2',
            title: { en: 'Shadow a Calm Persuasion Talk', tr: 'Sakin İkna Konuşmasını Gölgele' },
            detail: { en: 'Practice strategic pauses and authoritative cadence', tr: 'Stratejik duraklamaları ve oturaklı ritmi çalış' },
            estMin: 7,
            xp: 15,
            action: { type: 'shadowing', level: 'advanced' },
          },
          {
            id: 'exec-d6-t3',
            title: { en: 'Drill Connected Speech & Linking', tr: 'Bağlantılı Konuşma Akışını Çalış' },
            detail: { en: 'Keep natural rhythm without losing consonant clarity', tr: 'Ünsüz netliğini koruyarak akıcı konuşma kazan' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
        ],
      },
      {
        day: 7,
        focus: { en: 'Synthesis & Executive Readiness Check', tr: 'Bütünleştirme ve Hazırlık Değerlendirmesi' },
        tasks: [
          {
            id: 'exec-d7-t1',
            title: { en: 'Write a Short Policy or Opinion Brief', tr: 'Kısa Bir Görüş veya Politika Özeti Yaz' },
            detail: { en: 'Put plain-language clarity into practice', tr: 'Sade, net ve ikna edici profesyonel üslubu uygula' },
            estMin: 12,
            xp: 20,
            action: { type: 'practice', drillType: 'writing', level: 'advanced' },
          },
          {
            id: 'exec-d7-t2',
            title: { en: 'Take a Quick Mixed Assessment', tr: 'Kısa Bir Karma Değerlendirme Çöz' },
            detail: { en: 'Benchmark your vocabulary, grammar, and reading', tr: 'Kelime, dilbilgisi ve okuma performansını ölç' },
            estMin: 10,
            xp: 20,
            action: { type: 'practice', drillType: 'exam', level: 'intermediate' },
          },
          {
            id: 'exec-d7-t3',
            title: { en: 'Finish with a 5-Minute Daily Mix', tr: '5 Dakikalık Günlük Karma ile Kapat' },
            detail: { en: 'Seal the week’s key words into memory', tr: 'Haftanın kazanımlarını kalıcı hafızaya taşı' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
    ],
  },
  {
    id: 'travel-relocation',
    badge: { en: 'Practical Life', tr: 'Pratik Yaşam' },
    title: { en: 'Travel & Relocation Essentials', tr: 'Seyahat ve Yurt Dışında Yaşam' },
    subtitle: {
      en: '7-day practical routine for hotels, airports, pharmacies, renting apartments, and polite daily interactions.',
      tr: 'Otel, havaalanı, eczane, ev kiralama ve nazik günlük iletişim için 7 günlük pratik program.',
    },
    targetCefr: 'A2 → B1',
    dailyMinutes: '10–15 min/day',
    days: [
      {
        day: 1,
        focus: { en: 'Polite Requests & Everyday Courtesy', tr: 'Nazik Ricalar ve Günlük Nezaket' },
        tasks: [
          {
            id: 'trv-d1-t1',
            title: { en: 'Study Polite Requests & Offers Unit', tr: 'Nazik Ricalar ve Teklifler Ünitesini Çalış' },
            detail: { en: 'Use Could you, Would you mind, and Shall I naturally', tr: 'Could you, Would you mind ve Shall I kalıplarını öğren' },
            estMin: 7,
            xp: 15,
            action: { type: 'grammar', level: 'beginner' },
          },
          {
            id: 'trv-d1-t2',
            title: { en: 'Review 12 Travel & Mobility Words', tr: '12 Seyahat ve Ulaşım Kelimesini Tekrar Et' },
            detail: { en: 'Practice itinerary, layover, voucher, and luggage', tr: 'itinerary, layover, voucher ve luggage kelimelerini pekiştir' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'beginner' },
          },
          {
            id: 'trv-d1-t3',
            title: { en: 'Complete a 5-Minute Daily Mix', tr: '5 Dakikalık Günlük Karmayı Tamamla' },
            detail: { en: 'Start your streak effortlessly', tr: 'Günlük çalışma serini zahmetsizce başlat' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
      {
        day: 2,
        focus: { en: 'Hotels & Airport Rebooking', tr: 'Otel Girişi ve Uçuş Değişikliği' },
        tasks: [
          {
            id: 'trv-d2-t1',
            title: { en: 'Play the Hotel Late Check-In Dialogue', tr: 'Geç Otel Girişi Diyaloğunu Oyna' },
            detail: { en: 'Request a quiet room and confirm breakfast hours', tr: 'Sessiz oda isteme ve kahvaltı saatlerini sorma pratiği yap' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'beginner' },
          },
          {
            id: 'trv-d2-t2',
            title: { en: 'Shadow a Delayed Flight Conversation', tr: 'Geciken Uçuş Konuşmasını Gölgele' },
            detail: { en: 'Speak calmly when rebooking a missed connection', tr: 'Aktarma kaçırma durumunda sakin konuşma ritmi kazan' },
            estMin: 6,
            xp: 15,
            action: { type: 'shadowing', level: 'beginner' },
          },
          {
            id: 'trv-d2-t3',
            title: { en: 'Solve 3 Practical Cloze Passages', tr: '3 Pratik Boşluk Doldurma Metni Çöz' },
            detail: { en: 'Practice hotel and apartment vocabulary in context', tr: 'Otel ve ev kiralama kelimelerini metin içinde kullan' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'cloze', level: 'beginner' },
          },
        ],
      },
      {
        day: 3,
        focus: { en: 'Pharmacy, Clinic & Health Essentials', tr: 'Eczane, Klinik ve Sağlık İletişimi' },
        tasks: [
          {
            id: 'trv-d3-t1',
            title: { en: 'Complete the Pharmacy Roleplay', tr: 'Eczane Danışma Diyaloğunu Tamamla' },
            detail: { en: 'Describe symptoms clearly and ask about dosage', tr: 'Belirtileri net anlat ve kullanım dozunu sor' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'dialogue', level: 'beginner' },
          },
          {
            id: 'trv-d3-t2',
            title: { en: 'Read the Pharmacy Abroad Guide', tr: 'Yurt Dışında Eczane Rehberini Oku' },
            detail: { en: 'Learn active-ingredient tips and answer 4 questions', tr: 'Etken madde ipuçlarını oku ve 4 soruyu yanıtla' },
            estMin: 6,
            xp: 15,
            action: { type: 'practice', drillType: 'reading', level: 'beginner' },
          },
          {
            id: 'trv-d3-t3',
            title: { en: 'Shadow a Clinic Appointment Call', tr: 'Randevu Telefon Görüşmesini Gölgele' },
            detail: { en: 'Confirm dates, times, and text reminders smoothly', tr: 'Tarih, saat ve hatırlatma onayını akıcı söyle' },
            estMin: 5,
            xp: 10,
            action: { type: 'shadowing', level: 'beginner' },
          },
        ],
      },
      {
        day: 4,
        focus: { en: 'Directions, Deadlines & City Navigation', tr: 'Yön Tarifleri, Süreler ve Şehir İçi Ulaşım' },
        tasks: [
          {
            id: 'trv-d4-t1',
            title: { en: 'Master By, Until, Across & Through', tr: 'By, Until, Across ve Through Edatlarını Öğren' },
            detail: { en: 'Stop confusing deadlines and movement prepositions', tr: 'Son tarih ve yön edatlarını netleştir' },
            estMin: 7,
            xp: 15,
            action: { type: 'grammar', level: 'beginner' },
          },
          {
            id: 'trv-d4-t2',
            title: { en: 'Build 4 Natural Travel Sentences', tr: '4 Doğal Seyahat Cümlesi Kur' },
            detail: { en: 'Lock in word order for questions and requests', tr: 'Soru ve rica cümlelerinde söz dizimini oturt' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'builder', level: 'beginner' },
          },
          {
            id: 'trv-d4-t3',
            title: { en: 'Practice 4 Everyday Audio Dictations', tr: '4 Günlük Sesli Dikte Çöz' },
            detail: { en: 'Train spelling of receipt, layover, and prepositions', tr: 'receipt, layover ve edatların yazımını pekiştir' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'dictation', level: 'beginner' },
          },
        ],
      },
      {
        day: 5,
        focus: { en: 'Housing, Receipts & Customer Support', tr: 'Ev Kiralama, Faturalar ve Müşteri Desteği' },
        tasks: [
          {
            id: 'trv-d5-t1',
            title: { en: 'Write a Polite Refund or Exchange Email', tr: 'Nazik İade veya Değişim E-postası Yaz' },
            detail: { en: 'Explain an order issue clearly and calmly', tr: 'Sipariş sorununu net ve nazik biçimde yaz' },
            estMin: 8,
            xp: 15,
            action: { type: 'practice', drillType: 'writing', level: 'beginner' },
          },
          {
            id: 'trv-d5-t2',
            title: { en: 'Review Housing & Finance Vocabulary', tr: 'Konut ve Finans Kelimelerini Tekrar Et' },
            detail: { en: 'Practice tenant, landlord, deposit, and warranty', tr: 'tenant, landlord, deposit ve warranty kelimelerini çalış' },
            estMin: 5,
            xp: 10,
            action: { type: 'vocabulary', level: 'beginner' },
          },
          {
            id: 'trv-d5-t3',
            title: { en: 'Check Practical Everyday Phrasal Verbs', tr: 'Günlük Pratik Deyimsel Fiillere Bak' },
            detail: { en: 'Review book in, check over, and set aside', tr: 'book in, check over ve set aside kalıplarını gör' },
            estMin: 4,
            xp: 10,
            action: { type: 'reference', tab: 'phrasal' },
          },
        ],
      },
      {
        day: 6,
        focus: { en: 'Real-World Listening & Accent Comfort', tr: 'Gerçek Hayat Dinleme ve Aksan Alışkanlığı' },
        tasks: [
          {
            id: 'trv-d6-t1',
            title: { en: 'Finish 1 Beginner Video Listening Lesson', tr: '1 Başlangıç Video Dinleme Dersini Bitir' },
            detail: { en: 'Get comfortable with natural spoken speed', tr: 'Doğal konuşma hızına kulak aşinalığı kazan' },
            estMin: 7,
            xp: 15,
            action: { type: 'practice', drillType: 'listening', level: 'beginner' },
          },
          {
            id: 'trv-d6-t2',
            title: { en: 'Explore Minimal Pairs & Key Sounds', tr: 'Yakın Sesleri ve Telaffuz İpuçlarını Çalış' },
            detail: { en: 'Avoid common vowel mix-ups when speaking aloud', tr: 'Konuşurken sık karışan ünlü sesleri ayırt et' },
            estMin: 5,
            xp: 10,
            action: { type: 'reference', tab: 'phonetics' },
          },
          {
            id: 'trv-d6-t3',
            title: { en: 'Read the Smart Commuting Article', tr: 'Akıllı Yolculuk Makalesini Oku' },
            detail: { en: 'Build reading fluency on everyday city habits', tr: 'Günlük şehir alışkanlıkları üzerine okuma akıcılığı kazan' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'reading', level: 'beginner' },
          },
        ],
      },
      {
        day: 7,
        focus: { en: 'Confidence Check & Weekly Consolidation', tr: 'Özgüven Kontrolü ve Haftalık Pekiştirme' },
        tasks: [
          {
            id: 'trv-d7-t1',
            title: { en: 'Write a Colleague Visit & Directions Note', tr: 'Ziyaret Onayı ve Yol Tarifi Notu Yaz' },
            detail: { en: 'Combine dates, landmarks, and warm hospitality', tr: 'Tarih, yön tarifi ve nazik daveti birleştir' },
            estMin: 8,
            xp: 15,
            action: { type: 'practice', drillType: 'writing', level: 'beginner' },
          },
          {
            id: 'trv-d7-t2',
            title: { en: 'Fix 4 Common Preposition Mistakes', tr: '4 Yaygın Edat Hatasını Düzelt' },
            detail: { en: 'Verify accuracy across by, until, for, and through', tr: 'by, until, for ve through doğruluğunu test et' },
            estMin: 5,
            xp: 10,
            action: { type: 'practice', drillType: 'error', level: 'beginner' },
          },
          {
            id: 'trv-d7-t3',
            title: { en: 'Wrap Up with a 5-Minute Daily Mix', tr: '5 Dakikalık Günlük Karma ile Tamamla' },
            detail: { en: 'Celebrate a full week of practical English', tr: 'Pratik İngilizce haftasını güçlü bitir' },
            estMin: 5,
            xp: 10,
            action: { type: 'dailymix' },
          },
        ],
      },
    ],
  },
  ...ATLAS_STUDY_PLANS,
  ...MERIDIAN_STUDY_PLANS,
  ...SOLSTICE_STUDY_PLANS,
];

export function getStudyPlanById(id: string): StudyPlan {
  return STUDY_PLANS.find((p) => p.id === id) ?? STUDY_PLANS[0];
}
