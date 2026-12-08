import type { Level } from '../lib/placement';

export interface WritingPrompt {
  id: string;
  level: Level;
  topic: string;
  topicAr: string;
  /** Optional helper words with Arabic meaning. */
  helpers: { word: string; ar: string }[];
  /** Suggested length in words. */
  words: [number, number];
}

export const WRITING_PROMPTS: WritingPrompt[] = [
  { id: 'w-a1-me', level: 'A1', topic: 'Introduce yourself', topicAr: 'عرّف عن نفسك: اسمك، عمرك، وين تسكن، وش تحب', words: [30, 60],
    helpers: [{ word: 'my name is', ar: 'اسمي' }, { word: 'I live in', ar: 'أسكن في' }, { word: 'I like', ar: 'أحب' }, { word: 'years old', ar: 'سنة (العمر)' }] },
  { id: 'w-a1-day', level: 'A1', topic: 'Your daily routine', topicAr: 'وش تسوي في يومك العادي من الصبح للّيل؟', words: [40, 70],
    helpers: [{ word: 'every day', ar: 'كل يوم' }, { word: 'wake up', ar: 'أصحى' }, { word: 'then', ar: 'بعدين' }, { word: 'in the evening', ar: 'في المساء' }] },
  { id: 'w-a2-trip', level: 'A2', topic: 'Your last trip', topicAr: 'اكتب عن آخر رحلة سويتها: وين رحت، مع مين، وش سويت', words: [60, 100],
    helpers: [{ word: 'last year', ar: 'السنة الماضية' }, { word: 'we visited', ar: 'زرنا' }, { word: 'it was', ar: 'كان' }, { word: 'the best part', ar: 'أحلى شي' }] },
  { id: 'w-a2-friend', level: 'A2', topic: 'Describe your best friend', topicAr: 'صف أعز صديق عندك: شكله، شخصيته، وليش تحبه', words: [60, 100],
    helpers: [{ word: 'kind', ar: 'طيب' }, { word: 'funny', ar: 'مضحك' }, { word: 'we met', ar: 'تعرفنا' }, { word: 'because', ar: 'لأن' }] },
  { id: 'w-b1-email', level: 'B1', topic: 'An email to your manager asking for a day off', topicAr: 'إيميل لمديرك تطلب فيه إجازة يوم وتشرح السبب', words: [80, 130],
    helpers: [{ word: 'I would like to request', ar: 'أود أن أطلب' }, { word: 'due to', ar: 'بسبب' }, { word: 'I will make sure', ar: 'بتأكد إن' }, { word: 'Best regards', ar: 'مع التحية' }] },
  { id: 'w-b1-app', level: 'B1', topic: 'Your favourite app and why', topicAr: 'وش التطبيق اللي تستخدمه أكثر شي، وليش؟ وش مميزاته وعيوبه؟', words: [80, 130],
    helpers: [{ word: 'useful', ar: 'مفيد' }, { word: 'however', ar: 'لكن' }, { word: 'in my opinion', ar: 'في رأيي' }, { word: 'for example', ar: 'مثلًا' }] },
  { id: 'w-b1-learn', level: 'B1', topic: 'Why I am learning English', topicAr: 'ليش تتعلم الإنقليزي؟ وش أهدافك؟ وش الصعب عليك؟', words: [80, 130],
    helpers: [{ word: 'my goal is', ar: 'هدفي' }, { word: 'improve', ar: 'يحسّن' }, { word: 'difficult', ar: 'صعب' }, { word: 'confident', ar: 'واثق' }] },
  { id: 'w-b2-remote', level: 'B2', topic: 'Is working from home better than working in an office?', topicAr: 'هل العمل من البيت أفضل من المكتب؟ اكتب رأيك مع أسباب وأمثلة', words: [120, 200],
    helpers: [{ word: 'on the other hand', ar: 'من جهة ثانية' }, { word: 'productivity', ar: 'الإنتاجية' }, { word: 'flexibility', ar: 'المرونة' }, { word: 'to sum up', ar: 'باختصار' }] },
  { id: 'w-b2-social', level: 'B2', topic: 'Social media: more harm than good?', topicAr: 'وسائل التواصل: ضررها أكثر ولا نفعها؟', words: [120, 200],
    helpers: [{ word: 'whereas', ar: 'بينما' }, { word: 'addictive', ar: 'إدماني' }, { word: 'raise awareness', ar: 'ينشر الوعي' }, { word: 'overall', ar: 'بشكل عام' }] },
  { id: 'w-c1-ai', level: 'C1', topic: 'Will AI replace teachers?', topicAr: 'هل بيحل الذكاء الاصطناعي محل المعلمين؟ ناقش', words: [180, 280],
    helpers: [{ word: 'arguably', ar: 'يمكن القول' }, { word: 'nuanced', ar: 'دقيق ومتعدد الجوانب' }, { word: 'albeit', ar: 'وإن كان' }, { word: 'in light of', ar: 'في ضوء' }] },
];
