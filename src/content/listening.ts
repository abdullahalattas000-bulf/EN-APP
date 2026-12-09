import type { Level } from '../lib/placement';
import { LIBRARY_LISTENING } from './library';
import type { Sentence } from './reading-texts';

export interface ListeningLine {
  /** Speaker key (see `speakers`); omit for a single narrator. */
  speaker?: string;
  sentences: Sentence[];
}

export interface ListeningQuestion {
  prompt: string;
  /** First option is correct; the UI shuffles them. */
  options: [string, string, string, string];
}

export interface ListeningItem {
  id: string;
  title: string;
  titleAr: string;
  level: Level;
  kind: 'dialogue' | 'monologue';
  category: string;
  speakers?: Record<string, string>;
  lines: ListeningLine[];
  glossary: Record<string, string>;
  questions: ListeningQuestion[];
}

// Original scripts written for this app, read aloud by the device voice.
// (VOA Learning English audio will be added once we can import it; see docs/PLAN.md.)
const HANDWRITTEN: ListeningItem[] = [
  {
    id: 'l-a1-cafe',
    title: 'At the Café',
    titleAr: 'في الكوفي',
    level: 'A1',
    kind: 'dialogue',
    category: 'daily',
    speakers: { A: 'Barista', B: 'Sara' },
    lines: [
      { speaker: 'A', sentences: [{ en: 'Good morning! What can I get you?', ar: 'صباح الخير! وش أجيب لك؟' }] },
      { speaker: 'B', sentences: [{ en: 'Hi. Can I have a latte, please?', ar: 'هلا. ممكن لاتيه لو سمحت؟' }] },
      { speaker: 'A', sentences: [{ en: 'Sure. Small, medium or large?', ar: 'أكيد. صغير، وسط، ولا كبير؟' }] },
      { speaker: 'B', sentences: [{ en: 'Medium, please.', ar: 'وسط لو سمحت.' }, { en: 'How much is it?', ar: 'بكم؟' }] },
      { speaker: 'A', sentences: [{ en: "It's fifteen riyals.", ar: 'بخمسة عشر ريال.' }, { en: 'Anything else?', ar: 'تبغى شي ثاني؟' }] },
      { speaker: 'B', sentences: [{ en: 'No, thank you.', ar: 'لا، شكرًا.' }, { en: 'Can I pay by card?', ar: 'أقدر أدفع بالبطاقة؟' }] },
      { speaker: 'A', sentences: [{ en: 'Of course. Here you are. Have a nice day!', ar: 'أكيد. تفضلي. يومك سعيد!' }] },
    ],
    glossary: { medium: 'وسط', large: 'كبير', pay: 'يدفع', card: 'بطاقة', else: 'غير ذلك / ثاني', much: 'كم (للسعر)' },
    questions: [
      { prompt: 'What does Sara order?', options: ['A medium latte', 'A small latte', 'A large coffee', 'A cup of tea'] },
      { prompt: 'How much does it cost?', options: ['15 riyals', '50 riyals', '5 riyals', '13 riyals'] },
      { prompt: 'How does Sara want to pay?', options: ['By card', 'In cash', 'By phone', 'She does not pay'] },
    ],
  },
  {
    id: 'l-a2-airport',
    title: 'Checking In at the Airport',
    titleAr: 'إجراءات السفر في المطار',
    level: 'A2',
    kind: 'dialogue',
    category: 'travel',
    speakers: { A: 'Agent', B: 'Fahad' },
    lines: [
      { speaker: 'A', sentences: [{ en: 'Good evening. Where are you flying today?', ar: 'مساء الخير. وين مسافر اليوم؟' }] },
      { speaker: 'B', sentences: [{ en: "I'm going to London.", ar: 'رايح لندن.' }, { en: 'Here is my passport.', ar: 'هذا جوازي.' }] },
      { speaker: 'A', sentences: [{ en: 'Thank you. Do you have any bags to check in?', ar: 'شكرًا. عندك شنط تبغى تشحنها؟' }] },
      { speaker: 'B', sentences: [{ en: 'Yes, just one suitcase.', ar: 'إيه، شنطة وحدة بس.' }] },
      { speaker: 'A', sentences: [{ en: 'Would you like a window seat or an aisle seat?', ar: 'تبغى كرسي جنب الشباك ولا جنب الممر؟' }] },
      { speaker: 'B', sentences: [{ en: 'A window seat, please.', ar: 'جنب الشباك لو سمحت.' }, { en: 'I want to see the view.', ar: 'أبغى أشوف المنظر.' }] },
      { speaker: 'A', sentences: [{ en: 'No problem. Your flight boards at nine thirty from gate twelve.', ar: 'ولا يهمك. الصعود للطيارة الساعة تسع ونص من البوابة رقم اثنعش.' }] },
      { speaker: 'B', sentences: [{ en: 'Great, thanks for your help.', ar: 'ممتاز، شكرًا على مساعدتك.' }] },
    ],
    glossary: {
      passport: 'جواز سفر', bags: 'شنط', suitcase: 'شنطة سفر', aisle: 'ممر', seat: 'مقعد / كرسي',
      flight: 'رحلة طيران', boards: 'يصعد (الركاب)', gate: 'بوابة', view: 'منظر', check: 'يشحن (check in)',
    },
    questions: [
      { prompt: 'Where is Fahad flying to?', options: ['London', 'Paris', 'Dubai', 'New York'] },
      { prompt: 'Which seat does he choose?', options: ['A window seat', 'An aisle seat', 'A middle seat', 'He has no seat'] },
      { prompt: 'Which gate is his flight at?', options: ['Gate 12', 'Gate 20', 'Gate 2', 'Gate 9'] },
    ],
  },
  {
    id: 'l-b1-interview',
    title: 'A Job Interview',
    titleAr: 'مقابلة وظيفية',
    level: 'B1',
    kind: 'dialogue',
    category: 'work',
    speakers: { A: 'Manager', B: 'Noura' },
    lines: [
      { speaker: 'A', sentences: [{ en: 'Thanks for coming in, Noura.', ar: 'شكرًا على حضورك يا نورة.' }, { en: 'Could you tell me a little about yourself?', ar: 'ممكن تعطيني نبذة عن نفسك؟' }] },
      { speaker: 'B', sentences: [{ en: "Of course. I graduated in computer science two years ago, and since then I've been working as a junior developer.", ar: 'أكيد. تخرجت من علوم الحاسب قبل سنتين، ومن وقتها أشتغل مطوّرة مبتدئة.' }] },
      { speaker: 'A', sentences: [{ en: 'Why are you interested in this position?', ar: 'ليش مهتمة بهالوظيفة؟' }] },
      { speaker: 'B', sentences: [{ en: "I'd like to work on bigger projects and learn from an experienced team.", ar: 'أبغى أشتغل على مشاريع أكبر وأتعلم من فريق عنده خبرة.' }, { en: 'Your company has a great reputation for that.', ar: 'وشركتكم سمعتها ممتازة في هذا الشي.' }] },
      { speaker: 'A', sentences: [{ en: 'What would you say is your biggest weakness?', ar: 'وش تقولين أكبر نقطة ضعف عندك؟' }] },
      { speaker: 'B', sentences: [{ en: 'Sometimes I spend too long trying to make things perfect.', ar: 'أحيانًا آخذ وقت طويل وأنا أحاول أخلي الأشياء مثالية.' }, { en: "I'm learning to set clear deadlines for myself.", ar: 'وقاعدة أتعلم أحط لنفسي مواعيد نهائية واضحة.' }] },
      { speaker: 'A', sentences: [{ en: "That's a very honest answer.", ar: 'هذا جواب صريح جدًا.' }, { en: "We'll be in touch by the end of the week.", ar: 'بنتواصل معك قبل نهاية الأسبوع.' }] },
    ],
    glossary: {
      graduated: 'تخرّج', junior: 'مبتدئ (في وظيفة)', developer: 'مطوّر', position: 'وظيفة / منصب',
      experienced: 'خبير / عنده خبرة', reputation: 'سمعة', weakness: 'نقطة ضعف', perfect: 'مثالي',
      deadlines: 'مواعيد نهائية', honest: 'صادق / صريح',
    },
    questions: [
      { prompt: 'What did Noura study?', options: ['Computer science', 'Business', 'Medicine', 'Engineering'] },
      { prompt: 'Why does she want this job?', options: ['To work on bigger projects with an experienced team', 'To earn more money', 'Because the office is near her home', 'Because she wants to be a manager'] },
      { prompt: 'What is her weakness?', options: ['She spends too long making things perfect', 'She is often late', 'She does not like teamwork', 'She forgets deadlines'] },
    ],
  },
  {
    id: 'l-b1-voicemail',
    title: 'A Voicemail from the Dentist',
    titleAr: 'رسالة صوتية من عيادة الأسنان',
    level: 'B1',
    kind: 'monologue',
    category: 'health',
    lines: [
      {
        sentences: [
          { en: 'Hello, this is Lina calling from Smile Dental Clinic.', ar: 'أهلًا، معك لينا من عيادة سمايل للأسنان.' },
          { en: "I'm calling about your appointment on Tuesday at four o'clock.", ar: 'أتصل بخصوص موعدك يوم الثلاثاء الساعة أربع.' },
        ],
      },
      {
        sentences: [
          { en: "Unfortunately, the doctor won't be available that afternoon.", ar: 'للأسف، الدكتور ما راح يكون موجود ذاك العصر.' },
          { en: 'We can offer you Wednesday at ten in the morning or Thursday at five in the evening.', ar: 'نقدر نعطيك الأربعاء الساعة عشر الصبح أو الخميس الساعة خمس المغرب.' },
        ],
      },
      {
        sentences: [
          { en: 'Please call us back on 920 000 123 to confirm.', ar: 'فضلًا اتصل علينا على 920000123 عشان تأكد.' },
          { en: 'Thank you, and sorry for the inconvenience.', ar: 'شكرًا لك، ونعتذر عن الإزعاج.' },
        ],
      },
    ],
    glossary: {
      appointment: 'موعد', unfortunately: 'للأسف', available: 'متوفر / موجود', offer: 'يعرض / يقدّم',
      confirm: 'يؤكد', inconvenience: 'إزعاج / إحراج', clinic: 'عيادة',
    },
    questions: [
      { prompt: 'Why is the clinic calling?', options: ['To change an appointment', 'To ask for payment', 'To share test results', 'To book a new patient'] },
      { prompt: 'When was the original appointment?', options: ["Tuesday at four o'clock", 'Wednesday at ten', 'Thursday at five', "Monday at four o'clock"] },
      { prompt: 'What should the listener do?', options: ['Call the clinic back', 'Go to the clinic on Tuesday', 'Send an email', 'Do nothing'] },
    ],
  },
  {
    id: 'l-b2-habits',
    title: 'How Habits Are Formed',
    titleAr: 'كيف تتكوّن العادات',
    level: 'B2',
    kind: 'monologue',
    category: 'culture',
    lines: [
      {
        sentences: [
          { en: 'Have you ever wondered why it is so hard to stick to a new habit?', ar: 'عمرك تساءلت ليش صعب تلتزم بعادة جديدة؟' },
          { en: 'According to many researchers, habits follow a simple loop: a cue, a routine and a reward.', ar: 'حسب باحثين كثير، العادات تمشي على حلقة بسيطة: إشارة، ثم روتين، ثم مكافأة.' },
        ],
      },
      {
        sentences: [
          { en: 'The cue is the trigger that tells your brain to start the behaviour.', ar: 'الإشارة هي المحفّز اللي يقول لمخك يبدأ السلوك.' },
          { en: 'The routine is the behaviour itself, and the reward is what makes your brain want to repeat it.', ar: 'الروتين هو السلوك نفسه، والمكافأة هي اللي تخلي مخك يبغى يكرره.' },
        ],
      },
      {
        sentences: [
          { en: 'So if you want to build a habit like studying English every day, attach it to a clear cue, such as finishing your morning coffee.', ar: 'فإذا تبغى تبني عادة مثل مذاكرة الإنقليزي كل يوم، اربطها بإشارة واضحة، مثل لما تخلص قهوتك الصباحية.' },
          { en: 'Then give yourself a small reward, and keep the routine short enough that you never feel like skipping it.', ar: 'وبعدين كافئ نفسك بشي بسيط، وخلّ الروتين قصير لدرجة إنك ما تحس إنك تبغى تفوّته.' },
        ],
      },
    ],
    glossary: {
      wondered: 'تساءل', stick: 'يلتزم (stick to)', habit: 'عادة', researchers: 'باحثون', loop: 'حلقة',
      cue: 'إشارة / تلميح', routine: 'روتين', reward: 'مكافأة', trigger: 'محفّز', behaviour: 'سلوك',
      attach: 'يربط', skipping: 'تفويت / تخطّي',
    },
    questions: [
      { prompt: 'What are the three parts of the habit loop?', options: ['Cue, routine, reward', 'Goal, plan, result', 'Start, middle, end', 'Morning, afternoon, evening'] },
      { prompt: 'What does the reward do?', options: ['It makes the brain want to repeat the behaviour', 'It starts the behaviour', 'It replaces the routine', 'It stops bad habits'] },
      { prompt: 'What advice does the speaker give?', options: ['Attach the habit to a clear cue and keep it short', 'Study for many hours at once', 'Avoid all rewards', 'Change your routine every day'] },
    ],
  },
];

export const LISTENING: ListeningItem[] = [...HANDWRITTEN, ...LIBRARY_LISTENING];
