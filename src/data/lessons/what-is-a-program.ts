import type { Lesson } from '../types';

export default {
  minutes: 12,
  intro: {
    en: 'Every app you use, from a calculator to a game, is a list of instructions. In this lesson you will read one, run one, and put one in the right order.',
    ar: 'كل تطبيق تستخدمه، من الآلة الحاسبة إلى الألعاب، هو قائمة من التعليمات. في هذا الدرس ستقرأ واحدة وتشغّل واحدة وترتب واحدة ترتيبًا صحيحًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A program is a list of instructions', ar: 'البرنامج قائمة من التعليمات' } },
    {
      type: 'text',
      text: {
        en: 'Think of a recipe. It says what to do, one step after another, and anyone who follows it gets the same meal. A **program** is a recipe for a computer: a list of small steps, written so that a machine can follow them.',
        ar: 'فكّر في وصفة طعام. هي تخبرك بما تفعله خطوة بعد خطوة، ومن يتبعها يحصل على الطبق نفسه. **البرنامج** وصفة للحاسوب: قائمة من الخطوات الصغيرة مكتوبة بطريقة تستطيع الآلة اتباعها.',
      },
    },
    {
      type: 'text',
      text: {
        en: 'There is one big difference. A cook can guess what you meant. A computer never guesses. It does exactly what is written, in exactly that order, even when the result is silly.',
        ar: 'هناك فرق كبير واحد. الطباخ يستطيع أن يخمّن قصدك، أما الحاسوب فلا يخمّن أبدًا. هو ينفذ المكتوب بالضبط وبالترتيب نفسه، حتى لو كانت النتيجة مضحكة.',
      },
    },
    { type: 'heading', text: { en: 'Run your first program', ar: 'شغّل برنامجك الأول' } },
    {
      type: 'text',
      text: {
        en: 'This robot knows only three instructions: move forward, turn left and turn right. Run its program one step at a time and watch which line is active.',
        ar: 'هذا الروبوت يعرف ثلاث تعليمات فقط: تقدّم، استدر يسارًا، استدر يمينًا. شغّل برنامجه خطوة بخطوة وراقب السطر النشط.',
      },
    },
    { type: 'figure', figure: 'robot' },
    {
      type: 'text',
      text: {
        en: 'Now swap two of its steps and run it again. The robot has the same instructions, but it ends up somewhere else. In a program, **order matters**.',
        ar: 'الآن بدّل خطوتين وشغّله من جديد. لدى الروبوت التعليمات نفسها لكنه يصل إلى مكان آخر. في البرنامج **الترتيب مهم**.',
      },
    },
    { type: 'heading', text: { en: 'What real code looks like', ar: 'كيف تبدو الشيفرة الحقيقية' } },
    {
      type: 'text',
      text: {
        en: 'People write programs in **programming languages**. A language has a small set of words and strict rules for joining them. Here is a tiny program in JavaScript, the language of web pages:',
        ar: 'يكتب الناس البرامج بـ**لغات البرمجة**. للغة كلمات قليلة وقواعد صارمة لربطها. هذا برنامج صغير بلغة JavaScript، وهي لغة صفحات الويب:',
      },
    },
    {
      type: 'code',
      language: 'javascript',
      code: `let price = 20;
let quantity = 3;
let total = price * quantity;
console.log(total);`,
      caption: { en: 'This program shows 60.', ar: 'يعرض هذا البرنامج العدد 60.' },
    },
    {
      type: 'list',
      items: {
        en: [
          'Lines 1 and 2 store two numbers and give them names.',
          'Line 3 multiplies them. The `*` sign means "times".',
          'Line 4 shows the answer. `console.log` is an instruction that displays a value for the developer.',
        ],
        ar: [
          'السطران 1 و2 يحفظان عددين ويعطيانهما اسمين.',
          'السطر 3 يضربهما. العلامة `*` تعني الضرب.',
          'السطر 4 يعرض النتيجة. `console.log` تعليمة تعرض قيمة للمطور.',
        ],
      },
    },
    {
      type: 'note',
      text: {
        en: 'You don’t need to remember any of this code yet. For now, just notice that you can already read it from top to bottom, the way the computer does.',
        ar: 'لا تحتاج إلى حفظ هذه الشيفرة الآن. لاحظ فقط أنك تستطيع قراءتها من الأعلى إلى الأسفل كما يفعل الحاسوب.',
      },
    },
    { type: 'heading', text: { en: 'When a program is wrong', ar: 'حين يخطئ البرنامج' } },
    {
      type: 'text',
      text: {
        en: 'A mistake in a program is called a **bug**. Usually the computer did its job, and the instructions were not what the author meant. Every professional makes bugs every day. The skill you are here to learn is finding them calmly, one step at a time.',
        ar: 'يسمى الخطأ في البرنامج **bug**. في الغالب يكون الحاسوب قد أدى عمله، لكن التعليمات لم تكن ما قصده الكاتب. كل محترف يقع في هذه الأخطاء كل يوم. المهارة التي ستتعلمها هنا هي العثور عليها بهدوء، خطوة بخطوة.',
      },
    },
  ],
  exercise: {
    type: 'order',
    task: {
      en: 'This program should make a cup of tea, but its steps are mixed up. Put them in an order that works.',
      ar: 'هذا البرنامج يجب أن يعدّ كوب شاي، لكن خطواته مختلطة. رتّبها ترتيبًا صحيحًا.',
    },
    steps: [
      { en: 'Fill the kettle with water', ar: 'املأ الغلاية بالماء' },
      { en: 'Boil the water', ar: 'اغلِ الماء' },
      { en: 'Pour the hot water over the tea in the cup', ar: 'اسكب الماء الساخن فوق الشاي في الكوب' },
      { en: 'Wait three minutes', ar: 'انتظر ثلاث دقائق' },
      { en: 'Take the tea bag out', ar: 'أخرج كيس الشاي' },
      { en: 'Drink the tea', ar: 'اشرب الشاي' },
    ],
  },
  quiz: [
    {
      text: { en: 'What is a program?', ar: 'ما هو البرنامج؟' },
      options: [
        {
          text: { en: 'A very smart machine', ar: 'آلة ذكية جدًا' },
          why: { en: 'The machine is the computer. The program is what it is told to do.', ar: 'الآلة هي الحاسوب، أما البرنامج فهو ما يُطلب منها فعله.' },
        },
        {
          text: { en: 'A list of instructions a computer can follow', ar: 'قائمة تعليمات يستطيع الحاسوب اتباعها' },
          correct: true,
          why: { en: 'Right. Small steps, in order, written in a language the machine can follow.', ar: 'صحيح. خطوات صغيرة مرتبة مكتوبة بلغة تستطيع الآلة اتباعها.' },
        },
        {
          text: { en: 'A file that contains pictures', ar: 'ملف يحتوي على صور' },
          why: { en: 'A program can use pictures, but the instructions are what make it a program.', ar: 'قد يستخدم البرنامج صورًا، لكن التعليمات هي ما يجعله برنامجًا.' },
        },
      ],
    },
    {
      text: { en: 'You swap two lines in a program. What happens?', ar: 'بدّلت سطرين في برنامج. ماذا يحدث؟' },
      options: [
        {
          text: { en: 'The computer notices and puts them back', ar: 'يلاحظ الحاسوب ذلك ويعيدهما' },
          why: { en: 'A computer never guesses what you meant.', ar: 'الحاسوب لا يخمّن أبدًا ما قصدته.' },
        },
        {
          text: { en: 'Nothing, because the instructions are the same', ar: 'لا شيء، لأن التعليمات هي نفسها' },
          why: { en: 'Remember the robot: same steps, different place.', ar: 'تذكّر الروبوت: الخطوات نفسها لكن المكان مختلف.' },
        },
        {
          text: { en: 'The result may change, because order matters', ar: 'قد تتغير النتيجة لأن الترتيب مهم' },
          correct: true,
          why: { en: 'Right. The computer follows the new order exactly.', ar: 'صحيح. يتبع الحاسوب الترتيب الجديد بالضبط.' },
        },
      ],
    },
    {
      text: { en: 'What is a bug?', ar: 'ما هو الـ bug؟' },
      options: [
        {
          text: { en: 'A mistake in the instructions', ar: 'خطأ في التعليمات' },
          correct: true,
          why: { en: 'Right. The computer follows the instructions, and the instructions are wrong.', ar: 'صحيح. ينفذ الحاسوب التعليمات، والتعليمات هي الخاطئة.' },
        },
        {
          text: { en: 'A sign that you are not good at programming', ar: 'علامة على أنك لا تجيد البرمجة' },
          why: { en: 'Not at all. Professionals fix bugs every day.', ar: 'أبدًا. المحترفون يصلحون الأخطاء كل يوم.' },
        },
        {
          text: { en: 'A broken keyboard', ar: 'لوحة مفاتيح معطلة' },
          why: { en: 'That is a hardware problem. A bug is in the program.', ar: 'هذه مشكلة في الجهاز، أما الـ bug فيكون في البرنامج.' },
        },
      ],
    },
  ],
  reading: [
    {
      title: 'Week 0: Scratch',
      source: 'CS50, Harvard University',
      url: 'https://cs50.harvard.edu/x/2024/notes/0/',
      note: { en: 'A university-level introduction to the same idea. In English.', ar: 'مقدمة جامعية للفكرة نفسها. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
