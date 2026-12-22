// C1 and C2 grammar lessons. Same shape as grammar.ts, which joins them to the list.
import type { GrammarLesson } from './grammar';

export const ADVANCED_GRAMMAR: GrammarLesson[] = [
  // ---------------- C1 ----------------
  {
    id: 'g-c1-inversion',
    level: 'C1',
    title: 'Negative inversion',
    titleAr: 'القلب بعد النفي',
    explain: [
      'لما نبدأ الجملة بعبارة نفي أو حصر مثل never أو rarely أو not only، نقلب الترتيب ويصير مثل السؤال: الفعل المساعد قبل الفاعل.',
      'لو ما فيه فعل مساعد نضيف do أو does أو did، مثل: Rarely does he complain.',
      'الأسلوب رسمي ويعطي تأكيد قوي، تلقاه في المقالات والخطابات أكثر من السوالف.',
      'مع only when و not until القلب يصير في الجملة الثانية، مو بعدها على طول.',
    ],
    form: [
      ['فعل مساعد موجود', 'Never have I seen... · Seldom is it...'],
      ['بدون فعل مساعد', 'Rarely does she... · Little did they...'],
      ['حدثين ورا بعض', 'No sooner had I ... than ... · Hardly had I ... when ...'],
      ['القلب متأخر', 'Only when I left did I realise... · Not until 2020 did they...'],
    ],
    examples: [
      { en: 'Never have I heard such a convincing argument.', ar: 'عمري ما سمعت حجة مقنعة كذا.' },
      { en: 'Not only did he apologise, but he also paid for the damage.', ar: 'مو بس اعتذر، بل دفع قيمة الأضرار بعد.' },
      { en: 'No sooner had we sat down than the lights went out.', ar: 'ما أمدانا نجلس إلا وانطفت الأنوار.' },
      { en: 'Only when I moved abroad did I appreciate my mother’s cooking.', ar: 'ما قدّرت طبخ أمي إلا لما انتقلت للخارج.' },
    ],
    mistakes: [
      { wrong: 'Never I have seen this.', right: 'Never have I seen this.', note: 'بعد never في أول الجملة لازم نقلب.' },
      { wrong: 'Only when did I arrive I noticed it.', right: 'Only when I arrived did I notice it.', note: 'القلب في الجملة الثانية، مو بعد when.' },
      { wrong: 'No sooner had I left when it rained.', right: 'No sooner had I left than it rained.', note: 'no sooner معها than، و hardly معها when.' },
    ],
    questions: [
      {
        prompt: 'Rarely ___ such dedication in a new employee.',
        options: ['have I seen', 'I have seen', 'I saw', 'have seen I'],
        explanation: 'rarely في البداية → الفعل المساعد قبل الفاعل.',
      },
      {
        prompt: 'Not only ___ late, but he also forgot the documents.',
        options: ['did he arrive', 'he arrived', 'he did arrive', 'did he arrived'],
        explanation: 'نضيف did والفعل يرجع لأصله.',
      },
      {
        prompt: 'No sooner had the film started ___ the baby began to cry.',
        options: ['than', 'when', 'then', 'that'],
        explanation: 'no sooner ... than.',
      },
      {
        prompt: 'Not until I read the contract ___ the problem.',
        options: ['did I understand', 'I understood', 'I did understand', 'understood I'],
        explanation: 'مع not until القلب يجي في الجملة الثانية.',
      },
      {
        prompt: 'Little ___ that his life was about to change.',
        options: ['did he know', 'he knew', 'he did know', 'does he knew'],
        explanation: 'little هنا معناها نفي: ما كان يدري → did he know.',
      },
    ],
  },
  {
    id: 'g-c1-mixed-conditionals',
    level: 'C1',
    title: 'Mixed conditionals',
    titleAr: 'الشرط المختلط',
    explain: [
      'أحيانًا الشرط في زمن والنتيجة في زمن ثاني، فنخلط بين الشرط الثاني والثالث.',
      'ماضي ← حاضر: If I had studied medicine, I would be a doctor now. (ما درست، فأنا مو دكتور الحين)',
      'صفة دايمة ← ماضي: If I were more organised, I wouldn’t have missed the deadline. (أنا مو منظم بشكل عام، فراح علي الموعد)',
    ],
    form: [
      ['شرط ماضي، نتيجة الحين', 'If + had + p.p., would + verb (now)'],
      ['شرط عام، نتيجة ماضية', 'If + past simple, would have + p.p.'],
      ['كلمات تدلك', 'now / today / still ← النتيجة في الحاضر'],
    ],
    examples: [
      { en: 'If I had taken that job, I would be living in Berlin now.', ar: 'لو أخذت ذيك الوظيفة، كان أنا ساكن في برلين الحين.' },
      { en: 'If she were less stubborn, she would have accepted our help.', ar: 'لو كانت أقل عناد، كان قبلت مساعدتنا.' },
      { en: 'If they had saved some money, they wouldn’t be in debt today.', ar: 'لو كانوا وفروا فلوس، ما كان عليهم ديون اليوم.' },
    ],
    mistakes: [
      {
        wrong: 'If I had slept early, I would have been fine now.',
        right: 'If I had slept early, I would be fine now.',
        note: 'النتيجة الحين → would + الفعل، بدون have.',
      },
      {
        wrong: 'If I would have known him, I would have called.',
        right: 'If I had known him, I would have called.',
        note: 'بعد if ما نستخدم would.',
      },
    ],
    questions: [
      {
        prompt: 'If I had learned to drive years ago, I ___ on taxis now.',
        options: ["wouldn't depend", "wouldn't have depended", "won't depend", "didn't depend"],
        explanation: 'now → النتيجة في الحاضر: would + الفعل.',
      },
      {
        prompt: 'If he ___ afraid of flying, he would have come with us last summer.',
        options: ["weren't", "isn't", "wouldn't be", "won't be"],
        explanation: 'صفة عامة فيه → ماضي بسيط (weren’t).',
      },
      {
        prompt: "We would be home by now if we ___ the earlier train.",
        options: ['had caught', 'would catch', 'catch', 'would have caught'],
        explanation: 'الشرط في الماضي → had + p.p.',
      },
      {
        prompt: 'If she spoke French, the company ___ her to Paris last year.',
        options: ['would have sent', 'would send', 'had sent', 'will have sent'],
        explanation: 'last year → النتيجة في الماضي.',
      },
      {
        prompt: '"If I had saved more, I would own a house." What does it mean?',
        options: [
          "I didn't save enough, so I don't own a house now.",
          'I saved enough, so I own a house now.',
          'I will save more and buy a house.',
          'I owned a house, but I sold it.',
        ],
        explanation: 'الشرط ما صار في الماضي، والنتيجة ما هي موجودة الحين.',
      },
    ],
  },
  {
    id: 'g-c1-cleft',
    level: 'C1',
    title: 'Cleft sentences',
    titleAr: 'جمل التركيز',
    explain: [
      'نقسم الجملة قسمين عشان نركز على معلومة وحدة. بدل John broke it نقول It was John who broke it (جون هو اللي كسره، مو غيره).',
      'It is / was + المعلومة المهمة + that / who + الباقي.',
      'What + جملة + is / was + المعلومة المهمة: What I need is a holiday (اللي أحتاجه إجازة).',
    ],
    form: [
      ['It-cleft', 'It was Sara who called. · It was in 2019 that we met.'],
      ['What-cleft', 'What I like is the design. · What he did was resign.'],
      ['The reason / thing', 'The reason (why) I left is that... · The thing that matters is...'],
    ],
    examples: [
      { en: 'It was my uncle who taught me how to swim.', ar: 'عمي هو اللي علمني السباحة.' },
      { en: 'What surprised me was how calm she was.', ar: 'اللي فاجأني هو قد إيش كانت هادية.' },
      { en: 'It wasn’t until midnight that we finished.', ar: 'ما خلصنا إلا نص الليل.' },
      { en: 'What we did was cancel the whole order.', ar: 'اللي سويناه إننا ألغينا الطلب كله.' },
    ],
    mistakes: [
      { wrong: 'What I need it is time.', right: 'What I need is time.', note: 'لا تكرر الضمير it، نفس غلطة الجمل الموصولة.' },
      { wrong: 'It was in Jeddah where that I met him.', right: 'It was in Jeddah that I met him.', note: 'كلمة ربط وحدة تكفي: that.' },
      { wrong: 'That I want is a rest.', right: 'What I want is a rest.', note: '«اللي» في أول الجملة هنا = What، مو That.' },
    ],
    questions: [
      {
        prompt: '___ I really want is some peace and quiet.',
        options: ['What', 'That', 'Which', 'It'],
        explanation: '«اللي أبغاه» في البداية = What.',
      },
      {
        prompt: 'It was the manager ___ approved the refund, not me.',
        options: ['who', 'whom', 'what', 'whose'],
        explanation: 'تركيز على شخص وهو الفاعل → who.',
      },
      {
        prompt: 'It ___ until I got home that I noticed my bag was missing.',
        options: ["wasn't", "didn't", "hadn't", "weren't"],
        explanation: "التركيب الثابت: It wasn't until ... that.",
      },
      {
        prompt: 'Focus on "Friday": "We are meeting on Friday."',
        options: [
          "It's on Friday that we are meeting.",
          'What we are meeting is Friday.',
          "It's Friday who we are meeting.",
          'On Friday it is we are meeting.',
        ],
        explanation: "It's + المعلومة المهمة + that.",
      },
      {
        prompt: 'What the company did ___ hire three new engineers.',
        options: ['was', 'were', 'did', 'had'],
        explanation: 'What ... did + was + الفعل.',
      },
    ],
  },
  {
    id: 'g-c1-participle-clauses',
    level: 'C1',
    title: 'Participle clauses',
    titleAr: 'اختصار الجمل',
    explain: [
      'نختصر جملة كاملة إلى فعل بـ ing أو التصريف الثالث، بشرط إن الفاعل واحد في الجملتين.',
      'ing للمعنى الفاعل: Feeling tired, I went to bed (لأني كنت تعبان).',
      'التصريف الثالث للمعنى المبني للمجهول: Built in 1920, the hotel needs repairs (الفندق انبنى).',
      'having + التصريف الثالث لشي خلص قبل الثاني: Having finished the report, she left.',
    ],
    form: [
      ['فاعل', 'Knowing the answer, he smiled.'],
      ['مبني للمجهول', 'Written in simple English, the book is easy to follow.'],
      ['حدث سابق', 'Having + p.p., ...'],
      ['نفي', 'Not knowing what to say, I kept quiet.'],
    ],
    examples: [
      { en: 'Not wanting to wake anyone, he closed the door quietly.', ar: 'ما كان يبغى يصحي أحد، فسكّر الباب بهدوء.' },
      { en: 'Having lived in Riyadh for years, she knows every street.', ar: 'لأنها سكنت الرياض سنين، تعرف كل شارع.' },
      { en: 'Asked about the delay, the minister refused to comment.', ar: 'لما سألوه عن التأخير، رفض الوزير يعلق.' },
    ],
    mistakes: [
      {
        wrong: 'Walking home, the rain started.',
        right: 'Walking home, I got caught in the rain.',
        note: 'الفاعل لازم يكون نفسه. المطر ما كان يمشي للبيت!',
      },
      {
        wrong: 'Writing in 1950, the novel is still popular.',
        right: 'Written in 1950, the novel is still popular.',
        note: 'الرواية انكتبت (مجهول) → التصريف الثالث.',
      },
    ],
    questions: [
      {
        prompt: '___ all her savings, she had to borrow money.',
        options: ['Having spent', 'Spent', 'Have spent', 'Being spent'],
        explanation: 'صرفت قبل، ثم استلفت → Having + p.p.',
      },
      {
        prompt: '___ from the top of the tower, the city looks beautiful.',
        options: ['Seen', 'Seeing', 'Having seen', 'To see'],
        explanation: 'المدينة تُشاهَد (مجهول) → Seen.',
      },
      {
        prompt: '___ how to answer, I just smiled.',
        options: ['Not knowing', 'Not known', "Don't knowing", 'No knowing'],
        explanation: 'النفي: not قبل ing.',
      },
      {
        prompt: 'Choose the correct sentence:',
        options: [
          'Opening the letter, she started to cry.',
          'Opening the letter, tears came to her eyes.',
          'Opened the letter, she started to cry.',
          'Opening the letter, it made her cry.',
        ],
        explanation: 'هي اللي فتحت وهي اللي بكت: نفس الفاعل.',
      },
      {
        prompt: '___ in three languages, the guide is useful for most tourists.',
        options: ['Printed', 'Printing', 'Having printed', 'To print'],
        explanation: 'الدليل مطبوع (مجهول) → Printed.',
      },
    ],
  },
  // ---------------- C2 ----------------
  {
    id: 'g-c2-subjunctive',
    level: 'C2',
    title: 'The subjunctive and unreal past',
    titleAr: 'صيغة الطلب الرسمي',
    explain: [
      'بعد أفعال مثل insist / recommend / demand / suggest، وصفات مثل essential / vital، نستخدم الفعل بأصله مع كل الضمائر: I suggest that he see a doctor (مو sees).',
      'النفي بـ not قبل الفعل بدون do: They asked that she not be told.',
      "بعد it's time و would rather + شخص ثاني نستخدم الماضي، والمعنى الحين أو المستقبل: It's time we left.",
    ],
    form: [
      ['طلب أو توصية', 'recommend / insist / demand that + فاعل + verb'],
      ['صفة', "It is essential / vital that he be informed"],
      ["it's time", "It's (high) time + فاعل + past simple"],
      ['would rather', "I'd rather you didn't + verb"],
    ],
    examples: [
      { en: 'The doctor recommended that he take a month off.', ar: 'الدكتور أوصى إنه ياخذ إجازة شهر.' },
      { en: 'It is vital that every guest be on the list.', ar: 'ضروري جدًا كل ضيف يكون اسمه في القائمة.' },
      { en: "It's high time we talked about this openly.", ar: 'حان الوقت نتكلم عن هالموضوع بصراحة.' },
      { en: "I'd rather you didn't mention it to anyone.", ar: 'أفضّل إنك ما تجيب سيرته لأحد.' },
    ],
    mistakes: [
      {
        wrong: 'They insisted that he pays in advance.',
        right: 'They insisted that he pay in advance.',
        note: 'هنا طلب، فالفعل بأصله بدون s حتى مع he.',
      },
      {
        wrong: "It's time we go.",
        right: "It's time we went.",
        note: 'بعد it’s time + فاعل نستخدم الماضي، أو نقول it’s time to go.',
      },
      {
        wrong: "I'd rather you don't smoke here.",
        right: "I'd rather you didn't smoke here.",
        note: 'would rather + شخص ثاني → ماضي.',
      },
    ],
    questions: [
      {
        prompt: 'The board demanded that the director ___ immediately.',
        options: ['resign', 'resigning', 'to resign', 'will resign'],
        explanation: 'demand that → الفعل بأصله.',
      },
      {
        prompt: 'It is essential that the results ___ confidential.',
        options: ['be kept', 'are keeping', 'to be kept', 'being kept'],
        explanation: 'essential that + be + p.p.',
      },
      {
        prompt: "It's high time you ___ looking for a proper job.",
        options: ['started', 'start to', 'are starting', 'will start'],
        explanation: "it's high time + ماضي، والمعنى الحين.",
      },
      {
        prompt: "I'd rather you ___ my private messages.",
        options: ["didn't read", "don't read", "won't read", 'not reading'],
        explanation: 'would rather + شخص ثاني → ماضي.',
      },
      {
        prompt: 'The lawyer advised that they ___ the document yet.',
        options: ['not sign', "wouldn't signed", 'not to sign', 'not signing'],
        explanation: 'النفي هنا: not + الفعل بأصله، بدون do.',
      },
    ],
  },
  {
    id: 'g-c2-inverted-conditionals',
    level: 'C2',
    title: 'Conditionals without "if"',
    titleAr: 'الشرط بدون if',
    explain: [
      'في الأسلوب الرسمي نقدر نحذف if ونقلب الفعل المساعد مع الفاعل. المعنى ما يتغير.',
      'Should للشرط الأول (إذا حصل إن)، و Were للثاني، و Had للثالث.',
      'وفيه تراكيب جاهزة: Were it not for (لولا، الحين) و Had it not been for (لولا، في الماضي)، و But for + اسم.',
    ],
    form: [
      ['الأول', 'Should you need help, call me. = If you should need...'],
      ['الثاني', 'Were I in charge, I would... = If I were...'],
      ['الثالث', 'Had I known, I would have... = If I had known...'],
      ['لولا', 'Were it not for / Had it not been for / But for + noun'],
    ],
    examples: [
      { en: 'Should you have any questions, please contact our team.', ar: 'إذا عندك أي سؤال، تواصل مع فريقنا.' },
      { en: 'Had I known you were ill, I would have visited you.', ar: 'لو دريت إنك مريض، كان زرتك.' },
      { en: 'Were it not for her support, I would give up.', ar: 'لولا دعمها، كان استسلمت.' },
      { en: 'But for the seatbelt, he would have been badly hurt.', ar: 'لولا حزام الأمان، كان تأذى بشكل كبير.' },
    ],
    mistakes: [
      { wrong: 'If had I known, ...', right: 'Had I known, ... / If I had known, ...', note: 'يا if يا القلب، مو الاثنين.' },
      { wrong: "Hadn't I been ill, I would have come.", right: 'Had I not been ill, I would have come.', note: 'في القلب not ما تنضم للفعل المساعد.' },
      { wrong: 'Should you will need help, ...', right: 'Should you need help, ...', note: 'بعد should الفعل بأصله.' },
    ],
    questions: [
      {
        prompt: '___ they left earlier, they would have avoided the storm.',
        options: ['Had', 'Would', 'Were', 'Should'],
        explanation: 'شرط ثالث بدون if → Had + فاعل + p.p.',
      },
      {
        prompt: '___ you require further information, do not hesitate to call.',
        options: ['Should', 'Would', 'Had', 'Were'],
        explanation: 'احتمال حقيقي بأسلوب رسمي → Should.',
      },
      {
        prompt: '___ it not for the traffic, this would be a perfect place to live.',
        options: ['Were', 'Was', 'Had', 'Would'],
        explanation: 'لولا (الحين) → Were it not for.',
      },
      {
        prompt: 'Had it not ___ for your advice, I would have lost everything.',
        options: ['been', 'be', 'being', 'was'],
        explanation: 'لولا (في الماضي) → Had it not been for.',
      },
      {
        prompt: 'Same meaning: "If I were to resign, who would replace me?"',
        options: [
          'Were I to resign, who would replace me?',
          'Had I to resign, who would replace me?',
          'Were I resign, who would replace me?',
          'If were I to resign, who would replace me?',
        ],
        explanation: 'نحذف if ونقدم were: Were I to + الفعل.',
      },
    ],
  },
  {
    id: 'g-c2-reporting-passive',
    level: 'C2',
    title: 'Impersonal reporting: "is said to"',
    titleAr: 'النقل غير المباشر',
    explain: [
      'في الأخبار والبحوث ننقل المعلومة بدون ما نقول مين قالها: It is believed that... أو He is believed to...',
      'لو المعلومة عن نفس الوقت نستخدم to + الفعل: He is said to be rich.',
      'لو المعلومة عن وقت قبل نستخدم to have + التصريف الثالث: He is said to have been rich.',
    ],
    form: [
      ['It + passive', 'It is said / believed / reported that + جملة'],
      ['نفس الوقت', 'She is thought to live abroad.'],
      ['وقت سابق', 'She is thought to have left the country.'],
      ['مستمر', 'They are reported to be negotiating.'],
    ],
    examples: [
      { en: 'It is widely believed that sleep improves memory.', ar: 'من المعتقد على نطاق واسع إن النوم يحسّن الذاكرة.' },
      { en: 'The suspect is thought to have fled the country.', ar: 'يُعتقد إن المشتبه فيه هرب من البلد.' },
      { en: 'The two companies are said to be discussing a merger.', ar: 'يقال إن الشركتين قاعدين يناقشون الاندماج.' },
    ],
    mistakes: [
      { wrong: 'He is said that he is rich.', right: 'He is said to be rich. / It is said that he is rich.', note: 'مع that نبدأ بـ It، ومع الشخص نستخدم to.' },
      {
        wrong: 'The king is believed to die in 1200.',
        right: 'The king is believed to have died in 1200.',
        note: 'حدث قديم → to have + p.p.',
      },
    ],
    questions: [
      {
        prompt: 'The painting is believed ___ in the 16th century.',
        options: ['to have been stolen', 'to be stealing', 'that it was stolen', 'to have stolen'],
        explanation: 'حدث سابق ومجهول → to have been + p.p.',
      },
      {
        prompt: '___ is reported that prices will rise next year.',
        options: ['It', 'There', 'That', 'He'],
        explanation: 'قبل that جملة كاملة → نبدأ بـ It.',
      },
      {
        prompt: 'She is said ___ one of the best surgeons in the country today.',
        options: ['to be', 'to have been', 'that she is', 'being'],
        explanation: 'today → نفس الوقت: to be.',
      },
      {
        prompt: 'The hackers are thought to ___ from abroad at this moment.',
        options: ['be operating', 'have operated', 'operated', 'been operating'],
        explanation: 'at this moment → to be + ing.',
      },
      {
        prompt: 'Same meaning: "People say that he once owned a castle."',
        options: [
          'He is said to have owned a castle.',
          'He is said to own a castle.',
          'He was said that he owned a castle.',
          'It is said him to own a castle.',
        ],
        explanation: 'النقل الحين والملك قديم → is said to have owned.',
      },
    ],
  },
  {
    id: 'g-c2-ellipsis',
    level: 'C2',
    title: 'Ellipsis and substitution',
    titleAr: 'الحذف والتعويض',
    explain: [
      'المتحدث المتمكن ما يكرر الكلام: يحذف الجزء المفهوم أو يعوض عنه بكلمة قصيرة.',
      'نكتفي بالفعل المساعد: She said she would call, but she didn’t. ونكتفي بـ to: I’d love to.',
      'so و not بدل جملة كاملة: I think so / I hope not. و so / neither + مساعد + فاعل: So do I / Neither can she.',
    ],
    form: [
      ['فعل مساعد', 'He can swim, but I can’t.'],
      ['to بدون فعل', 'You can leave if you want to.'],
      ['so / not', 'I think so. · I hope not. · I’m afraid not.'],
      ['وأنا بعد', 'So do I. · Neither have we. · Nor will he.'],
      ['one / ones', 'the red one · the ones on the left'],
    ],
    examples: [
      { en: 'I haven’t replied yet, but I’m going to.', ar: 'ما رديت للحين، بس برد.' },
      { en: '"Will it rain?" "I hope not."', ar: '«بتمطر؟» «أتمنى لا.»' },
      { en: 'She has never been late, and neither have I.', ar: 'عمرها ما تأخرت، ولا أنا.' },
    ],
    mistakes: [
      { wrong: 'I don’t hope so.', right: 'I hope not.', note: 'مع hope النفي يصير بـ not بعدها.' },
      { wrong: 'So I do. (وأنا بعد)', right: 'So do I.', note: '«وأنا بعد» تحتاج قلب. So I do معناها «إيه والله، صح».' },
      { wrong: 'I would like, but I can’t.', right: 'I would like to, but I can’t.', note: 'لا تحذف to.' },
    ],
    questions: [
      {
        prompt: '"I can\'t stand this noise." "___"',
        options: ['Neither can I.', 'So can I.', "Neither I can.", "So I can't."],
        explanation: 'موافقة على نفي → Neither + مساعد + فاعل.',
      },
      {
        prompt: '"Is the shop closed already?" "I\'m afraid ___."',
        options: ['so', 'it', 'yes it', 'that'],
        explanation: 'so تعوض عن الجملة كاملة.',
      },
      {
        prompt: "He told me to apologise, but I don't want ___.",
        options: ['to', 'it to', 'so', 'to it'],
        explanation: 'نحذف apologise ونبقي to.',
      },
      {
        prompt: "She works harder than I ___.",
        options: ['do', 'am', 'work it', 'does'],
        explanation: 'do تعوض عن work مع I.',
      },
      {
        prompt: '"Do you think we will lose?" "I certainly ___."',
        options: ['hope not', "don't hope so", 'not hope', 'hope no'],
        explanation: 'النفي مع hope → hope not.',
      },
    ],
  },
];
