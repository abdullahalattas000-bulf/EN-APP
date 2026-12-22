import type { Level } from '../lib/placement';
import { ADVANCED_GRAMMAR } from './grammar-advanced';

export interface GrammarLesson {
  id: string;
  level: Level;
  title: string;
  titleAr: string;
  /** Short explanation in Arabic (2-4 sentences). */
  explain: string[];
  /** Form table: [label, pattern]. */
  form: [string, string][];
  examples: { en: string; ar: string }[];
  /** Common mistakes Arabic speakers make. */
  mistakes: { wrong: string; right: string; note: string }[];
  /** First option is correct. */
  questions: {
    prompt: string;
    options: [string, string, string, string];
    explanation: string;
  }[];
}

export const GRAMMAR: GrammarLesson[] = [
  // ---------------- A1 ----------------
  {
    id: 'g-a1-be',
    level: 'A1',
    title: 'The verb "to be" (am / is / are)',
    titleAr: 'فعل الكون: am / is / are',
    explain: [
      'في العربي نقول «أنا طالب» بدون فعل، لكن في الإنقليزي لازم فعل be بين الفاعل والوصف.',
      'I معها am، و he / she / it معها is، و you / we / they معها are.',
    ],
    form: [
      ['إثبات', 'I am / He is / They are + ...'],
      ['نفي', "I am not / He is not (isn't) / They are not (aren't)"],
      ['سؤال', 'Am I...? / Is he...? / Are they...?'],
    ],
    examples: [
      { en: 'I am a student.', ar: 'أنا طالب.' },
      { en: 'She is tired today.', ar: 'هي تعبانة اليوم.' },
      { en: 'Are you from Jeddah?', ar: 'أنت من جدة؟' },
    ],
    mistakes: [
      {
        wrong: 'He teacher.',
        right: 'He is a teacher.',
        note: 'لا تنسى is، ولا تنسى a قبل المهنة.',
      },
      {
        wrong: 'They is happy.',
        right: 'They are happy.',
        note: 'they دايمًا معها are.',
      },
    ],
    questions: [
      {
        prompt: 'My brother ___ an engineer.',
        options: ['is', 'are', 'am', 'be'],
        explanation: 'my brother = he، فنستخدم is.',
      },
      {
        prompt: 'We ___ ready.',
        options: ['are', 'is', 'am', 'be'],
        explanation: 'we معها are.',
      },
      {
        prompt: '___ you hungry?',
        options: ['Are', 'Is', 'Am', 'Do'],
        explanation: 'السؤال مع you يبدأ بـ Are.',
      },
      {
        prompt: 'I ___ not late.',
        options: ['am', 'is', 'are', 'be'],
        explanation: 'I معها am.',
      },
      {
        prompt: 'Choose the correct sentence:',
        options: [
          'She is a doctor.',
          'She doctor.',
          'She are a doctor.',
          'She is doctor a.',
        ],
        explanation: 'فاعل + is + a + مهنة.',
      },
    ],
  },
  {
    id: 'g-a1-present-simple',
    level: 'A1',
    title: 'Present simple',
    titleAr: 'المضارع البسيط',
    explain: [
      'نستخدمه للعادات والأشياء اللي تتكرر والحقائق: «أشرب قهوة كل يوم».',
      'مع he / she / it نضيف s للفعل: she works. وفي النفي والسؤال نستخدم do / does والفعل يرجع بدون s.',
    ],
    form: [
      ['إثبات', 'I/you/we/they work · he/she/it works'],
      ['نفي', "I don't work · she doesn't work"],
      ['سؤال', 'Do you work? · Does she work?'],
    ],
    examples: [
      { en: 'I drink coffee every morning.', ar: 'أشرب قهوة كل صباح.' },
      { en: 'He lives in Riyadh.', ar: 'هو يسكن في الرياض.' },
      { en: "She doesn't like tea.", ar: 'هي ما تحب الشاي.' },
    ],
    mistakes: [
      {
        wrong: 'She work in a bank.',
        right: 'She works in a bank.',
        note: 'مع she لازم s.',
      },
      {
        wrong: "He don't play football.",
        right: "He doesn't play football.",
        note: "مع he نستخدم doesn't.",
      },
      {
        wrong: 'Does she works?',
        right: 'Does she work?',
        note: 'بعد does الفعل بدون s.',
      },
    ],
    questions: [
      {
        prompt: 'My father ___ to work by car.',
        options: ['goes', 'go', 'going', 'is go'],
        explanation: 'he → goes (go تاخذ es).',
      },
      {
        prompt: 'They ___ TV in the evening.',
        options: ['watch', 'watches', 'watching', 'are watch'],
        explanation: 'they بدون s.',
      },
      {
        prompt: '___ your sister speak English?',
        options: ['Does', 'Do', 'Is', 'Are'],
        explanation: 'your sister = she → Does.',
      },
      {
        prompt: 'I ___ like spicy food.',
        options: ["don't", "doesn't", 'not', "isn't"],
        explanation: "I → don't.",
      },
      {
        prompt: 'Water ___ at 100 degrees.',
        options: ['boils', 'boil', 'is boil', 'boiling'],
        explanation: 'حقيقة علمية، و water = it → boils.',
      },
    ],
  },
  {
    id: 'g-a1-articles',
    level: 'A1',
    title: 'Articles: a / an / the',
    titleAr: 'أدوات التعريف والتنكير: a / an / the',
    explain: [
      'a و an تعني «واحد» لشي غير محدد: a car (سيارة). نستخدم an قبل الصوت المتحرك: an apple, an hour.',
      'the مثل «الـ» للشي المعروف أو اللي ذكرناه قبل: the car (السيارة اللي نعرفها).',
      'ما نستخدم the مع الأشياء العامة بالجمع: I like cats (أحب القطط بشكل عام).',
    ],
    form: [
      ['a', 'a + صوت ساكن: a book, a university'],
      ['an', 'an + صوت متحرك: an egg, an hour'],
      ['the', 'شي محدد: the sun, the book on the table'],
    ],
    examples: [
      {
        en: 'I bought a phone. The phone is black.',
        ar: 'اشتريت جوال. الجوال أسود.',
      },
      { en: 'She is an engineer.', ar: 'هي مهندسة.' },
      { en: 'The moon is bright tonight.', ar: 'القمر منوّر الليلة.' },
    ],
    mistakes: [
      {
        wrong: 'I am student.',
        right: 'I am a student.',
        note: 'المهنة والوصف المفرد يحتاج a.',
      },
      {
        wrong: 'The life is beautiful.',
        right: 'Life is beautiful.',
        note: 'الأشياء العامة بدون the.',
      },
      {
        wrong: 'a hour',
        right: 'an hour',
        note: 'h هنا ما تنطق، فالصوت متحرك.',
      },
    ],
    questions: [
      {
        prompt: 'I need ___ umbrella.',
        options: ['an', 'a', 'the', '—'],
        explanation: 'umbrella تبدأ بصوت متحرك.',
      },
      {
        prompt: 'Can you close ___ door, please?',
        options: ['the', 'a', 'an', '—'],
        explanation: 'باب محدد نعرفه.',
      },
      {
        prompt: 'He wants to be ___ pilot.',
        options: ['a', 'an', 'the', '—'],
        explanation: 'مهنة → a.',
      },
      {
        prompt: 'I love ___ music.',
        options: ['—', 'the', 'a', 'an'],
        explanation: 'موسيقى بشكل عام، بدون أداة.',
      },
      {
        prompt: 'It takes ___ hour to get there.',
        options: ['an', 'a', 'the', '—'],
        explanation: 'hour تنطق «أور».',
      },
    ],
  },
  {
    id: 'g-a1-there-is',
    level: 'A1',
    title: 'There is / There are',
    titleAr: 'يوجد: There is / There are',
    explain: [
      'نستخدمها عشان نقول «فيه» أو «يوجد».',
      'There is مع المفرد وغير المعدود، و There are مع الجمع.',
    ],
    form: [
      ['مفرد', 'There is a park near my house.'],
      ['جمع', 'There are two banks on this street.'],
      [
        'نفي / سؤال',
        "There isn't / There aren't · Is there...? / Are there...?",
      ],
    ],
    examples: [
      { en: 'There is a problem with my phone.', ar: 'فيه مشكلة في جوالي.' },
      { en: 'There are many people here.', ar: 'فيه ناس كثير هنا.' },
      { en: 'Is there a pharmacy near here?', ar: 'فيه صيدلية قريبة؟' },
    ],
    mistakes: [
      {
        wrong: 'There is many cars.',
        right: 'There are many cars.',
        note: 'الجمع معه are.',
      },
      {
        wrong: 'It has a mall in my city.',
        right: 'There is a mall in my city.',
        note: 'ترجمة «فيه» الحرفية بـ has غلط.',
      },
    ],
    questions: [
      {
        prompt: '___ a cat in the garden.',
        options: ['There is', 'There are', 'It has', 'Have'],
        explanation: 'a cat مفرد.',
      },
      {
        prompt: '___ three rooms in my flat.',
        options: ['There are', 'There is', 'It is', 'They are'],
        explanation: 'three rooms جمع.',
      },
      {
        prompt: '___ any milk in the fridge?',
        options: ['Is there', 'Are there', 'There is', 'Has it'],
        explanation: 'milk غير معدود → Is there.',
      },
      {
        prompt: 'There ___ any shops open now.',
        options: ["aren't", "isn't", 'not', "don't"],
        explanation: "shops جمع → aren't.",
      },
      {
        prompt: 'Choose the correct sentence:',
        options: [
          'There is a good restaurant here.',
          'It has a good restaurant here.',
          'There are a good restaurant here.',
          'Have a good restaurant here.',
        ],
        explanation: '«فيه» = There is.',
      },
    ],
  },
  // ---------------- A2 ----------------
  {
    id: 'g-a2-past-simple',
    level: 'A2',
    title: 'Past simple',
    titleAr: 'الماضي البسيط',
    explain: [
      'لحدث بدأ وخلص في الماضي: yesterday, last week, in 2020.',
      'الأفعال المنتظمة ناخذها بـ ed: worked. والشاذة لها شكل خاص: go → went, eat → ate.',
      "في النفي والسؤال نستخدم did والفعل يرجع لأصله: I didn't go / Did you go?",
    ],
    form: [
      ['إثبات', 'I worked · She went'],
      ['نفي', "I didn't work · She didn't go"],
      ['سؤال', 'Did you work? · Did she go?'],
    ],
    examples: [
      {
        en: 'We visited my grandmother last Friday.',
        ar: 'زرنا جدتي الجمعة الماضية.',
      },
      { en: 'I saw a great film yesterday.', ar: 'شفت فيلم رهيب أمس.' },
      { en: "He didn't call me.", ar: 'ما اتصل علي.' },
    ],
    mistakes: [
      {
        wrong: 'Yesterday I go to the mall.',
        right: 'Yesterday I went to the mall.',
        note: 'yesterday تعني ماضي → went.',
      },
      {
        wrong: "I didn't went.",
        right: "I didn't go.",
        note: "بعد didn't الفعل بأصله.",
      },
      {
        wrong: 'Did you saw it?',
        right: 'Did you see it?',
        note: 'بعد did الفعل بأصله.',
      },
    ],
    questions: [
      {
        prompt: 'Last year we ___ to Egypt.',
        options: ['travelled', 'travel', 'travelling', 'travels'],
        explanation: 'last year → ماضي.',
      },
      {
        prompt: 'She ___ her keys this morning.',
        options: ['lost', 'loses', 'lose', 'losed'],
        explanation: 'lose فعل شاذ → lost.',
      },
      {
        prompt: '___ you finish your homework?',
        options: ['Did', 'Do', 'Were', 'Have'],
        explanation: 'سؤال في الماضي → Did.',
      },
      {
        prompt: "I didn't ___ him at the party.",
        options: ['see', 'saw', 'seen', 'sees'],
        explanation: "بعد didn't الأصل.",
      },
      {
        prompt: 'They ___ dinner at 9 pm.',
        options: ['ate', 'eated', 'eat', 'eaten'],
        explanation: 'eat → ate.',
      },
    ],
  },
  {
    id: 'g-a2-present-continuous',
    level: 'A2',
    title: 'Present continuous',
    titleAr: 'المضارع المستمر',
    explain: [
      "لشي قاعد يصير الحين: «قاعد أذاكر». ونستخدمه بعد لخطط قريبة مرتبة: I'm meeting Ali tomorrow.",
      'الصيغة: am / is / are + الفعل مع ing.',
    ],
    form: [
      ['إثبات', "I'm working · She's working"],
      ['نفي', "I'm not working · They aren't working"],
      ['سؤال', 'Are you working? · Is he working?'],
    ],
    examples: [
      {
        en: "I'm studying English right now.",
        ar: 'قاعد أذاكر إنقليزي الحين.',
      },
      { en: 'Look! It is raining.', ar: 'شوف! قاعدة تمطر.' },
      { en: "We're flying to Dubai on Sunday.", ar: 'مسافرين دبي يوم الأحد.' },
    ],
    mistakes: [
      {
        wrong: 'I studying now.',
        right: "I'm studying now.",
        note: 'لا تنسى am / is / are.',
      },
      {
        wrong: 'I am knowing the answer.',
        right: 'I know the answer.',
        note: 'أفعال مثل know / like / want ما تجي مع ing عادة.',
      },
    ],
    questions: [
      {
        prompt: 'Be quiet! The baby ___.',
        options: ['is sleeping', 'sleeps', 'sleep', 'are sleeping'],
        explanation: 'الحين → is sleeping.',
      },
      {
        prompt: 'What ___ you doing?',
        options: ['are', 'is', 'do', 'does'],
        explanation: 'you → are.',
      },
      {
        prompt: 'I ___ this song.',
        options: ['love', 'am loving', 'loving', 'am love'],
        explanation: 'love فعل حالة، عادة بدون ing.',
      },
      {
        prompt: 'They ___ football at the moment.',
        options: ['are playing', 'play', 'is playing', 'playing'],
        explanation: 'at the moment → مستمر.',
      },
      {
        prompt: "She ___ working today; it's her day off.",
        options: ["isn't", "doesn't", "aren't", 'not'],
        explanation: 'she + is not.',
      },
    ],
  },
  {
    id: 'g-a2-comparatives',
    level: 'A2',
    title: 'Comparatives and superlatives',
    titleAr: 'المقارنة والتفضيل',
    explain: [
      'للمقارنة بين شيئين: الصفة القصيرة + er + than (taller than)، والطويلة more + الصفة + than (more expensive than).',
      'للأفضلية (الأكثر): the + est (the tallest) أو the most + الصفة (the most expensive).',
      'شواذ مهمة: good → better → the best · bad → worse → the worst.',
    ],
    form: [
      ['قصيرة', 'cheap → cheaper → the cheapest'],
      ['تنتهي بـ y', 'easy → easier → the easiest'],
      ['طويلة', 'interesting → more interesting → the most interesting'],
    ],
    examples: [
      { en: 'Riyadh is bigger than Abha.', ar: 'الرياض أكبر من أبها.' },
      {
        en: 'This is the best restaurant in town.',
        ar: 'هذا أحسن مطعم في المدينة.',
      },
      {
        en: 'English is more useful than I thought.',
        ar: 'الإنقليزي أفيد مما توقعت.',
      },
    ],
    mistakes: [
      { wrong: 'more bigger', right: 'bigger', note: 'لا تجمع more مع er.' },
      {
        wrong: 'He is taller from me.',
        right: 'He is taller than me.',
        note: '«من» في المقارنة = than.',
      },
      { wrong: 'the most good', right: 'the best', note: 'good شاذة.' },
    ],
    questions: [
      {
        prompt: 'My car is ___ than yours.',
        options: ['faster', 'more fast', 'fastest', 'the faster'],
        explanation: 'fast قصيرة → faster.',
      },
      {
        prompt: 'This is ___ film I have ever seen.',
        options: ['the worst', 'the baddest', 'worse', 'the most bad'],
        explanation: 'bad → the worst.',
      },
      {
        prompt: 'Gold is ___ than silver.',
        options: [
          'more expensive',
          'expensiver',
          'most expensive',
          'the more expensive',
        ],
        explanation: 'expensive طويلة → more.',
      },
      {
        prompt: 'She is taller ___ her sister.',
        options: ['than', 'from', 'that', 'of'],
        explanation: 'than للمقارنة.',
      },
      {
        prompt: 'Today is ___ day of the year.',
        options: ['the hottest', 'the hotter', 'hottest', 'the most hot'],
        explanation: 'hot → the hottest (نضاعف t).',
      },
    ],
  },
  {
    id: 'g-a2-future',
    level: 'A2',
    title: 'Future: will vs going to',
    titleAr: 'المستقبل: will أو going to',
    explain: [
      "going to: لخطة قررتها قبل، أو شي بيصير لأنك تشوف دليله: Look at the clouds, it's going to rain.",
      "will: لقرار لحظي، أو وعد، أو توقع عام: I'll help you. / I think it will be fine.",
    ],
    form: [
      ['going to', "I'm going to + الفعل"],
      ['will', "I'll / She will + الفعل"],
      ['نفي', "I'm not going to · I won't"],
    ],
    examples: [
      {
        en: "I'm going to start a new course next month.",
        ar: 'ناوي أبدأ دورة جديدة الشهر الجاي.',
      },
      {
        en: "The phone is ringing. I'll answer it.",
        ar: 'الجوال يدق. برد عليه.',
      },
      {
        en: "Don't worry, I won't tell anyone.",
        ar: 'لا تشيل هم، ما بقول لأحد.',
      },
    ],
    mistakes: [
      {
        wrong: 'I will to go.',
        right: 'I will go.',
        note: 'بعد will الفعل بدون to.',
      },
      {
        wrong: 'I going to travel.',
        right: "I'm going to travel.",
        note: 'لا تنسى am / is / are.',
      },
    ],
    questions: [
      {
        prompt: "We've booked the tickets. We ___ visit London in May.",
        options: ['are going to', 'will to', 'going to', 'are will'],
        explanation: 'خطة مرتبة → going to.',
      },
      {
        prompt: "It's cold in here. I ___ close the window.",
        options: ['will', 'am going', 'going to', 'will to'],
        explanation: 'قرار لحظي → will.',
      },
      {
        prompt: 'I promise I ___ be late again.',
        options: ["won't", "don't", 'am not', "willn't"],
        explanation: "وعد → won't.",
      },
      {
        prompt: 'Look at that car! It ___ crash!',
        options: ['is going to', 'will to', 'goes to', 'going'],
        explanation: 'تشوف الدليل → going to.',
      },
      {
        prompt: 'I think Saudi Arabia ___ win the match.',
        options: ['will', 'is will', 'going', 'will to'],
        explanation: 'توقع → will.',
      },
    ],
  },
  // ---------------- B1 ----------------
  {
    id: 'g-b1-present-perfect',
    level: 'B1',
    title: 'Present perfect',
    titleAr: 'المضارع التام',
    explain: [
      "يربط الماضي بالحين: خبرة في حياتك (I have been to London)، أو شي بدأ وما زال مستمر (I have lived here for 5 years)، أو شي صار وأثره الحين (I've lost my keys).",
      'الصيغة: have / has + التصريف الثالث. لو ذكرت وقت محدد في الماضي (yesterday) استخدم الماضي البسيط بدله.',
      'for مع المدة (for 3 years) و since مع نقطة البداية (since 2020).',
    ],
    form: [
      ['إثبات', "I have (I've) worked · She has (she's) gone"],
      ['نفي', "I haven't finished · He hasn't called"],
      ['سؤال', 'Have you ever...? · Has she...?'],
    ],
    examples: [
      { en: "I've never eaten sushi.", ar: 'عمري ما أكلت سوشي.' },
      { en: 'She has worked here since 2021.', ar: 'تشتغل هنا من 2021.' },
      { en: 'Have you finished the report yet?', ar: 'خلصت التقرير؟' },
    ],
    mistakes: [
      {
        wrong: 'I have seen him yesterday.',
        right: 'I saw him yesterday.',
        note: 'مع وقت محدد في الماضي → ماضي بسيط.',
      },
      {
        wrong: 'I live here since 2019.',
        right: "I've lived here since 2019.",
        note: 'شي مستمر من الماضي للحين → present perfect.',
      },
      {
        wrong: 'I am here for two years.',
        right: "I've been here for two years.",
        note: 'ترجمة حرفية من العربي.',
      },
    ],
    questions: [
      {
        prompt: 'I ___ to Japan twice.',
        options: ['have been', 'was', 'am', 'have go'],
        explanation: 'خبرة في الحياة.',
      },
      {
        prompt: 'She ___ here since 2018.',
        options: ['has lived', 'lives', 'lived', 'is living'],
        explanation: 'since + مستمر للحين.',
      },
      {
        prompt: 'We ___ the film last night.',
        options: ['watched', 'have watched', 'has watched', 'watch'],
        explanation: 'last night وقت محدد → ماضي.',
      },
      {
        prompt: "I've known him ___ ten years.",
        options: ['for', 'since', 'from', 'during'],
        explanation: 'مدة → for.',
      },
      {
        prompt: '___ you ever tried camel milk?',
        options: ['Have', 'Did', 'Do', 'Are'],
        explanation: 'ever + خبرة → Have.',
      },
    ],
  },
  {
    id: 'g-b1-first-conditional',
    level: 'B1',
    title: 'First conditional',
    titleAr: 'الشرط الأول (احتمال حقيقي)',
    explain: [
      'لشي ممكن يصير في المستقبل ونتيجته: إذا ذاكرت بتنجح.',
      'If + مضارع بسيط، will + الفعل. ولا نستخدم will بعد if.',
    ],
    form: [
      ['الصيغة', 'If + present simple, will + verb'],
      ['ممكن نعكس', 'will + verb + if + present simple'],
      ['unless', 'unless = if not'],
    ],
    examples: [
      {
        en: "If it rains, we'll stay at home.",
        ar: 'إذا أمطرت، بنقعد في البيت.',
      },
      {
        en: "You'll miss the bus if you don't hurry.",
        ar: 'بيفوتك الباص إذا ما استعجلت.',
      },
      {
        en: "I won't go unless you come with me.",
        ar: 'ما بروح إلا إذا جيت معي.',
      },
    ],
    mistakes: [
      {
        wrong: 'If it will rain, ...',
        right: 'If it rains, ...',
        note: 'بعد if مضارع، مو will.',
      },
      {
        wrong: 'If you study, you pass.',
        right: 'If you study, you will pass.',
        note: 'النتيجة المستقبلية بـ will.',
      },
    ],
    questions: [
      {
        prompt: 'If you ___ early, you will catch the train.',
        options: ['leave', 'will leave', 'left', 'leaving'],
        explanation: 'بعد if مضارع.',
      },
      {
        prompt: 'If she calls, I ___ you.',
        options: ['will tell', 'tell', 'told', 'would tell'],
        explanation: 'النتيجة → will.',
      },
      {
        prompt: "We won't finish ___ we work together.",
        options: ['unless', 'if', 'when', 'because'],
        explanation: 'unless = إلا إذا.',
      },
      {
        prompt: 'What will you do if you ___ the job?',
        options: ["don't get", "won't get", "didn't get", 'not get'],
        explanation: 'بعد if مضارع منفي.',
      },
      {
        prompt: 'If it ___ sunny tomorrow, we will go to the beach.',
        options: ['is', 'will be', 'was', 'be'],
        explanation: 'بعد if مضارع.',
      },
    ],
  },
  {
    id: 'g-b1-passive',
    level: 'B1',
    title: 'The passive voice',
    titleAr: 'المبني للمجهول',
    explain: [
      'نستخدمه لما يكون الأهم هو الشي اللي صار له الفعل، مو مين سواه: The road was built in 2010.',
      'الصيغة: be (بالزمن المناسب) + التصريف الثالث. ولو نبغى نذكر الفاعل نستخدم by.',
    ],
    form: [
      ['مضارع', 'is / are + made'],
      ['ماضي', 'was / were + built'],
      ['تام', 'has / have been + sent'],
    ],
    examples: [
      {
        en: 'English is spoken all over the world.',
        ar: 'الإنقليزي يُتكلم في كل العالم.',
      },
      { en: 'The museum was opened in 2019.', ar: 'المتحف افتُتح في 2019.' },
      { en: 'Your order has been shipped.', ar: 'طلبك تم شحنه.' },
    ],
    mistakes: [
      {
        wrong: 'The car was build in Japan.',
        right: 'The car was built in Japan.',
        note: 'نستخدم التصريف الثالث.',
      },
      {
        wrong: 'The letter sent yesterday.',
        right: 'The letter was sent yesterday.',
        note: 'لا تنسى was.',
      },
    ],
    questions: [
      {
        prompt: 'This bridge ___ in 1995.',
        options: ['was built', 'built', 'is build', 'has built'],
        explanation: 'ماضي مجهول → was built.',
      },
      {
        prompt: 'Arabic ___ in more than 20 countries.',
        options: ['is spoken', 'speaks', 'is speaking', 'spoken'],
        explanation: 'مضارع مجهول.',
      },
      {
        prompt: 'The emails ___ already ___.',
        options: [
          'have / been sent',
          'has / been sent',
          'have / sent',
          'are / send',
        ],
        explanation: 'جمع + تام → have been sent.',
      },
      {
        prompt: 'The book was written ___ a Saudi author.',
        options: ['by', 'from', 'with', 'of'],
        explanation: 'الفاعل بعد by.',
      },
      {
        prompt: 'Choose the passive: "They clean the office every day."',
        options: [
          'The office is cleaned every day.',
          'The office cleans every day.',
          'The office was cleaning every day.',
          'The office is clean every day.',
        ],
        explanation: 'is + cleaned.',
      },
    ],
  },
  {
    id: 'g-b1-modals',
    level: 'B1',
    title: 'Modals: should / must / have to',
    titleAr: 'أفعال النصيحة والإلزام',
    explain: [
      'should للنصيحة: You should sleep early.',
      "must إلزام قوي (غالبًا من المتكلم أو قانون)، و have to إلزام من الظروف. mustn't = ممنوع، لكن don't have to = مو ضروري.",
      'بعدها الفعل بأصله بدون to (ما عدا have to).',
    ],
    form: [
      ['نصيحة', "should / shouldn't + verb"],
      ['إلزام', 'must / have to + verb'],
      ['ممنوع × مو لازم', "mustn't ≠ don't have to"],
    ],
    examples: [
      { en: 'You should drink more water.', ar: 'المفروض تشرب موية أكثر.' },
      { en: 'You must wear a seatbelt.', ar: 'لازم تلبس الحزام.' },
      {
        en: "You don't have to come if you're busy.",
        ar: 'مو لازم تجي إذا أنت مشغول.',
      },
    ],
    mistakes: [
      {
        wrong: 'You should to rest.',
        right: 'You should rest.',
        note: 'بعد should بدون to.',
      },
      {
        wrong: "You mustn't pay, it's free.",
        right: "You don't have to pay, it's free.",
        note: "mustn't يعني ممنوع، مو «مو لازم».",
      },
    ],
    questions: [
      {
        prompt: 'You look tired. You ___ take a break.',
        options: ['should', 'must to', 'have', 'should to'],
        explanation: 'نصيحة → should.',
      },
      {
        prompt: "You ___ smoke here. It's forbidden.",
        options: ["mustn't", "don't have to", "shouldn't to", "haven't"],
        explanation: "ممنوع → mustn't.",
      },
      {
        prompt: 'Tomorrow is a holiday, so I ___ wake up early.',
        options: ["don't have to", "mustn't", "shouldn't to", 'must not to'],
        explanation: "مو ضروري → don't have to.",
      },
      {
        prompt: 'Students ___ bring their ID to the exam.',
        options: ['must', 'should to', 'musts', 'have'],
        explanation: 'إلزام → must.',
      },
      {
        prompt: 'She ___ work on Saturdays because the shop is open.',
        options: ['has to', 'have to', 'must to', 'has'],
        explanation: 'she → has to.',
      },
    ],
  },
  // ---------------- B2 ----------------
  {
    id: 'g-b2-conditionals',
    level: 'B2',
    title: 'Second and third conditionals',
    titleAr: 'الشرط الثاني والثالث (خيالي)',
    explain: [
      'الثاني: موقف خيالي أو بعيد في الحاضر/المستقبل: If I had more time, I would travel. (بس ما عندي وقت)',
      'الثالث: ماضي ما صار، نتخيل نتيجة مختلفة: If I had studied, I would have passed. (بس ما ذاكرت)',
      'في الثاني نقدر نقول If I were بدل was في الأسلوب الرسمي.',
    ],
    form: [
      ['الثاني', 'If + past simple, would + verb'],
      ['الثالث', 'If + had + p.p., would have + p.p.'],
      ['مثال', 'If I were you, I would apply.'],
    ],
    examples: [
      {
        en: "If I won the lottery, I'd buy a house.",
        ar: 'لو ربحت اليانصيب، كان اشتريت بيت.',
      },
      {
        en: 'If I were you, I would accept the offer.',
        ar: 'لو كنت مكانك، كان قبلت العرض.',
      },
      {
        en: "If we had left earlier, we wouldn't have missed the flight.",
        ar: 'لو طلعنا بدري، ما كان فاتتنا الرحلة.',
      },
    ],
    mistakes: [
      {
        wrong: 'If I would have money, ...',
        right: 'If I had money, ...',
        note: 'بعد if ما نستخدم would.',
      },
      {
        wrong: 'If I had known, I would come.',
        right: 'If I had known, I would have come.',
        note: 'الثالث نتيجته would have + p.p.',
      },
    ],
    questions: [
      {
        prompt: 'If I ___ rich, I would travel the world.',
        options: ['were', 'am', 'will be', 'would be'],
        explanation: 'خيالي في الحاضر → were.',
      },
      {
        prompt: 'If she had asked me, I ___ her.',
        options: ['would have helped', 'would help', 'will help', 'helped'],
        explanation: 'الثالث → would have + p.p.',
      },
      {
        prompt: 'What would you do if you ___ a million riyals?',
        options: ['found', 'find', 'will find', 'would find'],
        explanation: 'الثاني → past simple.',
      },
      {
        prompt: "If we ___ the map, we wouldn't have got lost.",
        options: ['had checked', 'checked', 'have checked', 'would check'],
        explanation: 'الثالث → had + p.p.',
      },
      {
        prompt: 'If I were you, I ___ that job.',
        options: ['would take', 'will take', 'took', 'take'],
        explanation: 'would + verb.',
      },
    ],
  },
  {
    id: 'g-b2-reported-speech',
    level: 'B2',
    title: 'Reported speech',
    titleAr: 'الكلام المنقول',
    explain: [
      'لما ننقل كلام أحد بعد ما قاله، عادة نرجع الزمن خطوة للماضي: "I am tired" → He said (that) he was tired.',
      'نغير الضمائر وكلمات الزمن: today → that day, tomorrow → the next day.',
      'الأسئلة المنقولة ترتيبها مثل الجملة العادية: She asked where I lived (مو where did I live).',
    ],
    form: [
      ['present → past', '"I work" → he said he worked'],
      ['will → would', '"I will call" → she said she would call'],
      ['سؤال', '"Where do you live?" → he asked where I lived'],
    ],
    examples: [
      { en: 'She said she was busy.', ar: 'قالت إنها مشغولة.' },
      {
        en: 'He told me he would come the next day.',
        ar: 'قال لي إنه بيجي اليوم اللي بعده.',
      },
      { en: 'They asked if I liked my job.', ar: 'سألوني إذا كنت أحب شغلي.' },
    ],
    mistakes: [
      {
        wrong: 'He said me that...',
        right: 'He told me that... / He said that...',
        note: 'said بدون مفعول، told معها مفعول.',
      },
      {
        wrong: 'She asked where did I go.',
        right: 'She asked where I went.',
        note: 'السؤال المنقول بدون did وترتيب عادي.',
      },
    ],
    questions: [
      {
        prompt: '"I am hungry." → He said he ___ hungry.',
        options: ['was', 'is', 'were', 'has been'],
        explanation: 'am → was.',
      },
      {
        prompt: '"I will help you." → She said she ___ help me.',
        options: ['would', 'will', 'can', 'is'],
        explanation: 'will → would.',
      },
      {
        prompt: 'He ___ me that he was leaving.',
        options: ['told', 'said', 'spoke', 'talked'],
        explanation: 'told + me.',
      },
      {
        prompt: '"Where do you work?" → She asked me where I ___.',
        options: ['worked', 'did work', 'do work', 'work did'],
        explanation: 'ترتيب عادي + ماضي.',
      },
      {
        prompt: '"I\'ll see you tomorrow." → He said he would see me ___.',
        options: ['the next day', 'tomorrow', 'yesterday', 'the day before'],
        explanation: 'tomorrow → the next day.',
      },
    ],
  },
  {
    id: 'g-b2-relative-clauses',
    level: 'B2',
    title: 'Relative clauses (who / which / that / where)',
    titleAr: 'جمل الوصل: اللي',
    explain: [
      'نستخدمها بدل «اللي»: who للناس، which للأشياء، that للاثنين (في الجمل اللي تحدد)، where للأماكن، whose للملكية.',
      'لو فيه فواصل (معلومة إضافية) ما نستخدم that: My brother, who lives in Dammam, is a doctor.',
      'لا تكرر الضمير بعد who/which: The man who he called → The man who called.',
    ],
    form: [
      ['ناس', 'the woman who / that helped me'],
      ['أشياء', 'the phone which / that I bought'],
      ['مكان / ملكية', 'the city where I was born · the man whose car...'],
    ],
    examples: [
      {
        en: 'The teacher who taught me English was patient.',
        ar: 'المعلم اللي درّسني إنقليزي كان صبور.',
      },
      {
        en: 'This is the café where we first met.',
        ar: 'هذا الكوفي اللي تقابلنا فيه أول مرة.',
      },
      {
        en: 'I have a friend whose father is a pilot.',
        ar: 'عندي صديق أبوه طيار.',
      },
    ],
    mistakes: [
      {
        wrong: 'The book that I read it was great.',
        right: 'The book that I read was great.',
        note: 'لا تكرر it، العربي يكرر الضمير والإنقليزي لا.',
      },
      {
        wrong: 'The man which called you...',
        right: 'The man who called you...',
        note: 'للناس who.',
      },
    ],
    questions: [
      {
        prompt: 'The girl ___ won the prize is my cousin.',
        options: ['who', 'which', 'where', 'whose'],
        explanation: 'شخص → who.',
      },
      {
        prompt: 'This is the house ___ I grew up.',
        options: ['where', 'which', 'who', 'whose'],
        explanation: 'مكان → where.',
      },
      {
        prompt: 'The laptop ___ I bought last week is already broken.',
        options: ['that', 'who', 'where', 'whose'],
        explanation: 'شي → that / which.',
      },
      {
        prompt: 'I met a man ___ son plays for Al Hilal.',
        options: ['whose', 'who', 'which', 'that'],
        explanation: 'ملكية → whose.',
      },
      {
        prompt: 'Choose the correct sentence:',
        options: [
          'The film that we watched was long.',
          'The film that we watched it was long.',
          'The film who we watched was long.',
          'The film where we watched was long.',
        ],
        explanation: 'بدون تكرار it.',
      },
    ],
  },
  // ---------------- C1 and C2 ----------------
  ...ADVANCED_GRAMMAR,
];
