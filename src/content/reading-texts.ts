import type { Level } from '../lib/placement';
import { LIBRARY_READING } from './library';

export interface Sentence {
  en: string;
  /** Ready-made Arabic translation. If missing, the app translates online. */
  ar?: string;
}

export interface ReadingText {
  id: string;
  title: string;
  titleAr: string;
  level: Level;
  category: string;
  /** Paragraphs, each a list of sentences. */
  paragraphs: Sentence[][];
  /** Ready-made word translations (lowercase keys). Other words are translated online. */
  glossary: Record<string, string>;
  source?: string;
  /** Original recording (e.g. VOA mp3). */
  audioUrl?: string;
}

export const CATEGORIES: Record<string, string> = {
  daily: 'الحياة اليومية',
  travel: 'السفر',
  work: 'العمل',
  tech: 'التقنية',
  health: 'الصحة',
  culture: 'ثقافة ومجتمع',
  mine: 'نصوصي',
  voa: 'VOA',
};

// Original texts written for this app (no third-party copyright).
const HANDWRITTEN: ReadingText[] = [
  {
    id: 'a1-my-day',
    title: 'My Day',
    titleAr: 'يومي',
    level: 'A1',
    category: 'daily',
    paragraphs: [
      [
        { en: 'My name is Khalid.', ar: 'اسمي خالد.' },
        { en: 'I am twenty-five years old.', ar: 'عمري خمسة وعشرون سنة.' },
        { en: 'I live in Riyadh with my family.', ar: 'أعيش في الرياض مع عائلتي.' },
      ],
      [
        { en: 'I wake up at six o\'clock every morning.', ar: 'أصحى الساعة السادسة كل صباح.' },
        { en: 'I drink coffee and eat bread with cheese.', ar: 'أشرب قهوة وآكل خبزًا مع جبن.' },
        { en: 'Then I go to work by car.', ar: 'بعدها أروح للدوام بالسيارة.' },
      ],
      [
        { en: 'In the evening, I play football with my friends.', ar: 'في المساء، ألعب كورة مع أصحابي.' },
        { en: 'I go to bed at eleven.', ar: 'أنام الساعة الحادية عشرة.' },
      ],
    ],
    glossary: {
      wake: 'يصحى / يستيقظ', morning: 'صباح', evening: 'مساء', family: 'عائلة', bread: 'خبز',
      cheese: 'جبن', friends: 'أصدقاء', work: 'عمل / دوام', bed: 'سرير', live: 'يعيش / يسكن',
    },
  },
  {
    id: 'a2-weekend-trip',
    title: 'A Weekend Trip',
    titleAr: 'رحلة نهاية الأسبوع',
    level: 'A2',
    category: 'travel',
    paragraphs: [
      [
        { en: 'Last weekend, my brother and I drove to AlUla.', ar: 'نهاية الأسبوع الماضي، سقت أنا وأخوي إلى العلا.' },
        { en: 'The trip took about four hours.', ar: 'أخذت الرحلة حوالي أربع ساعات.' },
        { en: 'We stopped twice to buy water and snacks.', ar: 'وقفنا مرتين عشان نشتري موية وأكل خفيف.' },
      ],
      [
        { en: 'When we arrived, the weather was cool and the sky was clear.', ar: 'لما وصلنا، كان الجو بارد والسماء صافية.' },
        { en: 'We visited the old town and took a lot of photos.', ar: 'زرنا البلدة القديمة وأخذنا صور كثيرة.' },
        { en: 'At night, we looked at the stars for a long time.', ar: 'في الليل، طالعنا النجوم وقت طويل.' },
      ],
      [
        { en: 'It was one of the best trips of my life.', ar: 'كانت من أحلى الرحلات في حياتي.' },
        { en: 'I want to go back next year.', ar: 'أبغى أرجع السنة الجاية.' },
      ],
    ],
    glossary: {
      weekend: 'نهاية الأسبوع', drove: 'ساق (ماضي drive)', trip: 'رحلة', snacks: 'وجبات خفيفة',
      arrived: 'وصل (ماضي arrive)', weather: 'الطقس / الجو', cool: 'بارد / لطيف', clear: 'صافي',
      stars: 'نجوم', visited: 'زار', photos: 'صور', twice: 'مرتين',
    },
  },
  {
    id: 'b1-first-job',
    title: 'Starting a New Job',
    titleAr: 'بداية وظيفة جديدة',
    level: 'B1',
    category: 'work',
    paragraphs: [
      [
        { en: 'Starting a new job can be exciting, but it can also be stressful.', ar: 'بداية وظيفة جديدة ممكن تكون ممتعة، لكنها ممكن تكون مرهقة بعد.' },
        { en: 'On your first day, you meet many new people and you have to remember a lot of information.', ar: 'في أول يوم، تقابل ناس جدد كثير ولازم تتذكر معلومات كثيرة.' },
      ],
      [
        { en: 'One useful tip is to write down your colleagues\' names and their roles.', ar: 'من النصائح المفيدة إنك تكتب أسماء زملائك وأدوارهم.' },
        { en: 'It is also a good idea to ask questions instead of guessing.', ar: 'ومن الأفكار الزينة بعد إنك تسأل بدل ما تخمّن.' },
        { en: 'Most managers would rather answer a question than fix a mistake later.', ar: 'أغلب المدراء يفضّلون يجاوبون على سؤال بدل ما يصلحون غلطة بعدين.' },
      ],
      [
        { en: 'Finally, be patient with yourself.', ar: 'وأخيرًا، اصبر على نفسك.' },
        { en: 'It usually takes a few months before you feel completely comfortable in a new workplace.', ar: 'عادةً ياخذ كم شهر قبل ما ترتاح تمامًا في مكان شغل جديد.' },
      ],
    ],
    glossary: {
      exciting: 'مثير / ممتع', stressful: 'مرهق / مسبب للضغط', remember: 'يتذكر', information: 'معلومات',
      useful: 'مفيد', tip: 'نصيحة', colleagues: 'زملاء العمل', roles: 'أدوار / مهام', guessing: 'التخمين',
      managers: 'مدراء', 'rather': 'يفضّل (would rather)', mistake: 'غلطة / خطأ', patient: 'صبور',
      usually: 'عادةً', comfortable: 'مرتاح', workplace: 'مكان العمل',
    },
  },
  {
    id: 'b1-sleep',
    title: 'Why Sleep Matters',
    titleAr: 'ليش النوم مهم',
    level: 'B1',
    category: 'health',
    paragraphs: [
      [
        { en: 'Many people sleep less than seven hours a night because they are busy with work, study or their phones.', ar: 'ناس كثير ينامون أقل من سبع ساعات بالليل لأنهم مشغولين بالشغل أو الدراسة أو جوالاتهم.' },
        { en: 'However, doctors say that adults need between seven and nine hours of sleep.', ar: 'لكن الأطباء يقولون إن البالغين يحتاجون بين سبع وتسع ساعات نوم.' },
      ],
      [
        { en: 'When you do not sleep enough, it becomes harder to concentrate and to control your mood.', ar: 'لما ما تنام كفاية، يصير أصعب إنك تركز وتتحكم بمزاجك.' },
        { en: 'Over time, poor sleep can also affect your heart and your weight.', ar: 'ومع الوقت، قلة النوم ممكن تأثر على قلبك ووزنك.' },
      ],
      [
        { en: 'To sleep better, try to go to bed at the same time every night and avoid screens for an hour before sleeping.', ar: 'عشان تنام أفضل، حاول تنام في نفس الوقت كل ليلة وابتعد عن الشاشات ساعة قبل النوم.' },
      ],
    ],
    glossary: {
      busy: 'مشغول', however: 'لكن / ومع ذلك', adults: 'البالغين', enough: 'كفاية / بما يكفي',
      concentrate: 'يركّز', control: 'يتحكم', mood: 'مزاج', affect: 'يؤثر على', weight: 'وزن',
      avoid: 'يتجنب', screens: 'شاشات', poor: 'ضعيف / سيئ',
    },
  },
  {
    id: 'b2-ai-learning',
    title: 'Learning Languages with AI',
    titleAr: 'تعلم اللغات بالذكاء الاصطناعي',
    level: 'B2',
    category: 'tech',
    paragraphs: [
      [
        { en: 'Artificial intelligence is changing the way people learn languages.', ar: 'الذكاء الاصطناعي قاعد يغيّر طريقة تعلم الناس للغات.' },
        { en: 'Instead of memorising long lists of words, learners can now practise real conversations at any time of day.', ar: 'بدل حفظ قوائم طويلة من الكلمات، يقدر المتعلم الحين يتدرب على محادثات حقيقية في أي وقت.' },
      ],
      [
        { en: 'Supporters argue that instant feedback helps learners notice their mistakes before they become habits.', ar: 'المؤيدون يقولون إن التصحيح الفوري يساعد المتعلم يلاحظ أخطاءه قبل ما تصير عادة.' },
        { en: 'Critics, on the other hand, worry that relying too heavily on technology may reduce the motivation to communicate with real people.', ar: 'أما المنتقدين، فخايفين إن الاعتماد الزايد على التقنية يقلل الحماس للتواصل مع ناس حقيقيين.' },
      ],
      [
        { en: 'Perhaps the most effective approach is a balanced one, where AI tools complement, rather than replace, human interaction.', ar: 'يمكن أنجح طريقة هي المتوازنة، اللي فيها أدوات الذكاء الاصطناعي تكمّل التواصل البشري بدل ما تحل محله.' },
      ],
    ],
    glossary: {
      artificial: 'اصطناعي', intelligence: 'ذكاء', memorising: 'الحفظ', learners: 'المتعلمين',
      practise: 'يتدرب / يمارس', supporters: 'المؤيدون', argue: 'يجادل / يرى', instant: 'فوري',
      feedback: 'ملاحظات / تصحيح', habits: 'عادات', critics: 'المنتقدون', relying: 'الاعتماد',
      heavily: 'بشكل كبير', reduce: 'يقلّل', motivation: 'الحافز / الحماس', effective: 'فعّال',
      approach: 'طريقة / أسلوب', balanced: 'متوازن', complement: 'يكمّل', replace: 'يستبدل / يحل محل',
      interaction: 'تفاعل / تواصل',
    },
  },
  {
    id: 'c1-remote-cities',
    title: 'The Rise of Remote Work Towns',
    titleAr: 'صعود مدن العمل عن بُعد',
    level: 'C1',
    category: 'culture',
    paragraphs: [
      [
        { en: 'Since remote work became mainstream, a number of small towns have reinvented themselves as hubs for digital professionals.', ar: 'من يوم صار العمل عن بُعد شي سائد، عدد من المدن الصغيرة أعادت تقديم نفسها كمراكز للمحترفين الرقميين.' },
        { en: 'Offering fast internet, affordable housing and a slower pace of life, they hope to reverse decades of population decline.', ar: 'بتقديمها إنترنت سريع وسكن بسعر معقول وحياة أهدى، تأمل إنها تعكس عقود من تناقص السكان.' },
      ],
      [
        { en: 'The results, however, have been mixed.', ar: 'لكن النتائج كانت متفاوتة.' },
        { en: 'While newcomers bring income and fresh ideas, long-standing residents sometimes complain that rising rents are pricing them out of the communities they grew up in.', ar: 'صحيح إن القادمين الجدد يجيبون دخل وأفكار جديدة، لكن السكان القدامى أحيانًا يشتكون إن ارتفاع الإيجارات قاعد يطلعهم من المجتمعات اللي تربوا فيها.' },
      ],
      [
        { en: 'Policymakers are therefore faced with a delicate balancing act: attracting talent without eroding the very character that made these places appealing in the first place.', ar: 'عشان كذا صنّاع القرار قدامهم معادلة حساسة: يجذبون الكفاءات بدون ما يضيّعون نفس الطابع اللي خلّى هالأماكن جذابة من الأساس.' },
      ],
    ],
    glossary: {
      mainstream: 'سائد', reinvented: 'أعاد ابتكار / أعاد تقديم', hubs: 'مراكز', affordable: 'بسعر معقول',
      housing: 'سكن', pace: 'وتيرة / إيقاع', reverse: 'يعكس', decades: 'عقود', decline: 'تراجع / انخفاض',
      mixed: 'متفاوتة / مختلطة', newcomers: 'القادمون الجدد', residents: 'السكان', complain: 'يشتكي',
      rents: 'إيجارات', policymakers: 'صنّاع السياسات', delicate: 'حساس / دقيق', attracting: 'جذب',
      talent: 'المواهب / الكفاءات', eroding: 'تآكل / إضعاف', appealing: 'جذاب',
    },
  },
];

export const READING_TEXTS: ReadingText[] = [...HANDWRITTEN, ...LIBRARY_READING];
