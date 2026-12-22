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
  { id: 'w-a1-home', level: 'A1', topic: 'Your home', topicAr: 'صف بيتك: كم غرفة فيه، وش فيه، ووش أكثر مكان تحبه', words: [40, 70],
    helpers: [{ word: 'there is', ar: 'فيه (مفرد)' }, { word: 'there are', ar: 'فيه (جمع)' }, { word: 'next to', ar: 'جنب' }, { word: 'my favourite room', ar: 'غرفتي المفضلة' }] },
  { id: 'w-a1-family', level: 'A1', topic: 'Your family', topicAr: 'اكتب عن عائلتك: مين هم، أعمارهم، ووش يشتغلون', words: [40, 70],
    helpers: [{ word: 'I have', ar: 'عندي' }, { word: 'older than', ar: 'أكبر من' }, { word: 'he works as', ar: 'يشتغل' }, { word: 'together', ar: 'مع بعض' }] },
  { id: 'w-a2-trip', level: 'A2', topic: 'Your last trip', topicAr: 'اكتب عن آخر رحلة سويتها: وين رحت، مع مين، وش سويت', words: [60, 100],
    helpers: [{ word: 'last year', ar: 'السنة الماضية' }, { word: 'we visited', ar: 'زرنا' }, { word: 'it was', ar: 'كان' }, { word: 'the best part', ar: 'أحلى شي' }] },
  { id: 'w-a2-friend', level: 'A2', topic: 'Describe your best friend', topicAr: 'صف أعز صديق عندك: شكله، شخصيته، وليش تحبه', words: [60, 100],
    helpers: [{ word: 'kind', ar: 'طيب' }, { word: 'funny', ar: 'مضحك' }, { word: 'we met', ar: 'تعرفنا' }, { word: 'because', ar: 'لأن' }] },
  { id: 'w-a2-food', level: 'A2', topic: 'A meal you love and how to make it', topicAr: 'أكلة تحبها وكيف تتسوى خطوة بخطوة', words: [60, 100],
    helpers: [{ word: 'first', ar: 'أول شي' }, { word: 'after that', ar: 'بعد كذا' }, { word: 'add', ar: 'يضيف' }, { word: 'delicious', ar: 'لذيذ' }] },
  { id: 'w-a2-plans', level: 'A2', topic: 'Your plans for next weekend', topicAr: 'وش خططك لنهاية الأسبوع الجاي؟', words: [60, 100],
    helpers: [{ word: 'I am going to', ar: 'ناوي' }, { word: 'maybe', ar: 'يمكن' }, { word: 'if the weather is nice', ar: 'إذا كان الجو حلو' }, { word: 'relax', ar: 'يرتاح' }] },
  { id: 'w-b1-email', level: 'B1', topic: 'An email to your manager asking for a day off', topicAr: 'إيميل لمديرك تطلب فيه إجازة يوم وتشرح السبب', words: [80, 130],
    helpers: [{ word: 'I would like to request', ar: 'أود أن أطلب' }, { word: 'due to', ar: 'بسبب' }, { word: 'I will make sure', ar: 'بتأكد إن' }, { word: 'Best regards', ar: 'مع التحية' }] },
  { id: 'w-b1-app', level: 'B1', topic: 'Your favourite app and why', topicAr: 'وش التطبيق اللي تستخدمه أكثر شي، وليش؟ وش مميزاته وعيوبه؟', words: [80, 130],
    helpers: [{ word: 'useful', ar: 'مفيد' }, { word: 'however', ar: 'لكن' }, { word: 'in my opinion', ar: 'في رأيي' }, { word: 'for example', ar: 'مثلًا' }] },
  { id: 'w-b1-learn', level: 'B1', topic: 'Why I am learning English', topicAr: 'ليش تتعلم الإنقليزي؟ وش أهدافك؟ وش الصعب عليك؟', words: [80, 130],
    helpers: [{ word: 'my goal is', ar: 'هدفي' }, { word: 'improve', ar: 'يحسّن' }, { word: 'difficult', ar: 'صعب' }, { word: 'confident', ar: 'واثق' }] },
  { id: 'w-b1-advice', level: 'B1', topic: 'Advice for a friend who wants to save money', topicAr: 'صديقك يبغى يوفر فلوس، اكتب له نصايح عملية', words: [80, 130],
    helpers: [{ word: 'you should', ar: 'المفروض' }, { word: 'instead of', ar: 'بدل' }, { word: 'spend on', ar: 'يصرف على' }, { word: 'in the long run', ar: 'على المدى الطويل' }] },
  { id: 'w-b2-remote', level: 'B2', topic: 'Is working from home better than working in an office?', topicAr: 'هل العمل من البيت أفضل من المكتب؟ اكتب رأيك مع أسباب وأمثلة', words: [120, 200],
    helpers: [{ word: 'on the other hand', ar: 'من جهة ثانية' }, { word: 'productivity', ar: 'الإنتاجية' }, { word: 'flexibility', ar: 'المرونة' }, { word: 'to sum up', ar: 'باختصار' }] },
  { id: 'w-b2-social', level: 'B2', topic: 'Social media: more harm than good?', topicAr: 'وسائل التواصل: ضررها أكثر ولا نفعها؟', words: [120, 200],
    helpers: [{ word: 'whereas', ar: 'بينما' }, { word: 'addictive', ar: 'إدماني' }, { word: 'raise awareness', ar: 'ينشر الوعي' }, { word: 'overall', ar: 'بشكل عام' }] },
  { id: 'w-b2-complaint', level: 'B2', topic: 'A formal complaint about a delayed order', topicAr: 'اكتب شكوى رسمية لمتجر تأخر عليك طلبه، ووضح الحل اللي تبغاه', words: [120, 200],
    helpers: [{ word: 'I am writing to complain about', ar: 'أكتب لكم لتقديم شكوى بخصوص' }, { word: 'despite', ar: 'رغم' }, { word: 'refund', ar: 'استرداد المبلغ' }, { word: 'I look forward to hearing from you', ar: 'بانتظار ردكم' }] },
  { id: 'w-b2-city', level: 'B2', topic: 'How would you improve your city?', topicAr: 'لو كنت مسؤول عن مدينتك، وش بتغير فيها وليش؟', words: [120, 200],
    helpers: [{ word: 'if I were in charge', ar: 'لو كنت المسؤول' }, { word: 'public transport', ar: 'النقل العام' }, { word: 'residents', ar: 'السكان' }, { word: 'as a result', ar: 'نتيجة لذلك' }] },
  { id: 'w-c1-ai', level: 'C1', topic: 'Will AI replace teachers?', topicAr: 'هل بيحل الذكاء الاصطناعي محل المعلمين؟ ناقش', words: [180, 280],
    helpers: [{ word: 'arguably', ar: 'يمكن القول' }, { word: 'nuanced', ar: 'دقيق ومتعدد الجوانب' }, { word: 'albeit', ar: 'وإن كان' }, { word: 'in light of', ar: 'في ضوء' }] },
  { id: 'w-c1-success', level: 'C1', topic: 'Is success more about luck or hard work?', topicAr: 'النجاح حظ ولا تعب؟ ناقش الرأيين وادعم موقفك بأمثلة', words: [180, 280],
    helpers: [{ word: 'to a large extent', ar: 'إلى حد كبير' }, { word: 'it could be argued that', ar: 'ممكن يقال إن' }, { word: 'privilege', ar: 'امتياز' }, { word: 'nevertheless', ar: 'ومع ذلك' }] },
  { id: 'w-c1-report', level: 'C1', topic: 'A report on why staff are leaving a company', topicAr: 'اكتب تقرير يشرح ليش الموظفين يتركون شركة، مع توصيات', words: [180, 280],
    helpers: [{ word: 'the findings suggest', ar: 'النتائج تشير إلى' }, { word: 'turnover', ar: 'معدل ترك الموظفين' }, { word: 'contributing factor', ar: 'عامل مساهم' }, { word: 'it is recommended that', ar: 'يوصى بأن' }] },
  { id: 'w-c1-tourism', level: 'C1', topic: 'Does tourism help or damage local culture?', topicAr: 'السياحة تخدم الثقافة المحلية ولا تضرها؟', words: [180, 280],
    helpers: [{ word: 'authentic', ar: 'أصيل' }, { word: 'commercialise', ar: 'يحوّله لشي تجاري' }, { word: 'preserve', ar: 'يحافظ على' }, { word: 'by contrast', ar: 'في المقابل' }] },
  { id: 'w-c2-privacy', level: 'C2', topic: 'Is privacy still possible in a connected world?', topicAr: 'هل بقى للخصوصية معنى في عالم كله متصل؟ اكتب مقال رأي', words: [250, 350],
    helpers: [{ word: 'surveillance', ar: 'مراقبة' }, { word: 'trade-off', ar: 'مقايضة' }, { word: 'erode', ar: 'يتآكل تدريجيًا' }, { word: 'tacit consent', ar: 'موافقة ضمنية' }] },
  { id: 'w-c2-review', level: 'C2', topic: 'A critical review of a book or film', topicAr: 'مراجعة نقدية لكتاب أو فيلم: وش نجح فيه ووش ما نجح وليش', words: [250, 350],
    helpers: [{ word: 'compelling', ar: 'آسر ومقنع' }, { word: 'fall short of', ar: 'ما يوصل لمستوى' }, { word: 'underlying theme', ar: 'الفكرة الضمنية' }, { word: 'heavy-handed', ar: 'مباشر زيادة عن اللزوم' }] },
  { id: 'w-c2-language', level: 'C2', topic: 'Does the language we speak shape how we think?', topicAr: 'هل اللغة اللي نتكلمها تشكّل طريقة تفكيرنا؟', words: [250, 350],
    helpers: [{ word: 'perception', ar: 'إدراك' }, { word: 'compelling evidence', ar: 'دليل قوي' }, { word: 'overstate', ar: 'يبالغ في' }, { word: 'inextricably linked', ar: 'مرتبط بشكل ما ينفصل' }] },
  { id: 'w-c2-speech', level: 'C2', topic: 'A speech to persuade a sceptical audience', topicAr: 'اكتب خطاب تقنع فيه جمهور متشكك بفكرة تؤمن فيها', words: [250, 350],
    helpers: [{ word: 'I urge you to', ar: 'أحثكم على' }, { word: 'sceptical', ar: 'متشكك' }, { word: 'let us not forget', ar: 'خلونا ما ننسى' }, { word: 'at stake', ar: 'على المحك' }] },
];
