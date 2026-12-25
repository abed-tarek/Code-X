import type { Lesson } from '../types';

export default {
  minutes: 22,
  intro: {
    en: 'Today you write your first real program. It will remember things: a price, a name, a score. Every program ever made does this, from a calculator to a game.',
    ar: 'اليوم تكتب أول برنامج حقيقي لك. سيتذكر أشياء: سعرًا أو اسمًا أو نتيجة. وهذا ما يفعله كل برنامج في العالم، من الآلة الحاسبة إلى الألعاب.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Say something', ar: 'اطبع شيئًا' } },
    {
      type: 'text',
      text: {
        en: 'We will use **JavaScript**, the language every browser understands. The ideas are the same in nearly all languages. `console.log` prints whatever you put between its brackets. Press Run. Then change the text and run it again.',
        ar: 'سنستخدم **JavaScript**، وهي اللغة التي يفهمها كل متصفح. والأفكار نفسها موجودة في معظم اللغات. يطبع `console.log` ما تضعه بين قوسيه. اضغط «شغّل»، ثم غيّر النص وشغّله من جديد.',
      },
    },
    { type: 'play', code: 'console.log("Hello! I am learning to program.");\nconsole.log(7 * 6);', caption: { en: 'Text goes in quotes. Numbers don’t.', ar: 'النص يوضع بين علامتي تنصيص، والأرقام بدونهما.' } },
    { type: 'heading', text: { en: 'Give a value a name', ar: 'أعطِ القيمة اسمًا' } },
    {
      type: 'text',
      text: {
        en: 'A **variable** is a name for a value. Think of a box in the computer’s memory with a label on it. You put something in once, and from then on you use the label.',
        ar: '**المتغير** اسم لقيمة. تخيّل صندوقًا في ذاكرة الحاسوب عليه ملصق. تضع فيه شيئًا مرة واحدة، ثم تستخدم الملصق بعد ذلك.',
      },
    },
    { type: 'text', text: { en: 'Step through this program and watch the box.', ar: 'تقدّم في هذا البرنامج خطوة خطوة وراقب الصندوق.' } },
    {
      type: 'trace',
      code: 'let score = 0;\nscore = 10;\nscore = score + 5;\nconsole.log(score);',
      steps: [
        { line: 1, set: { score: '0' }, note: { en: '`let` creates a new name, `score`, and puts 0 in it.', ar: 'ينشئ `let` اسمًا جديدًا هو `score` ويضع فيه 0.' } },
        { line: 2, set: { score: '10' }, note: { en: 'No `let` this time, because the name already exists. The 0 is replaced by 10.', ar: 'لا نكتب `let` هذه المرة لأن الاسم موجود. تحل 10 محل 0.' } },
        { line: 3, set: { score: '15' }, note: { en: 'The right side is worked out first: 10 + 5. Then the result goes into `score`.', ar: 'يُحسب الجانب الأيمن من علامة = أولًا: 10 + 5. ثم توضع النتيجة في `score`.' } },
        { line: 4, out: ['15'], note: { en: 'There are no quotes around `score`, so the computer prints what is in the box, not the word.', ar: 'لا توجد علامتا تنصيص حول `score`، لذلك يطبع الحاسوب ما في الصندوق لا الكلمة نفسها.' } },
      ],
    },
    {
      type: 'note',
      text: {
        en: 'In code, `=` doesn’t mean "is equal to". It means "put this into". That is why `score = score + 5` makes sense, even though it would be nonsense in math.',
        ar: 'في البرمجة لا تعني `=` «يساوي»، بل «ضع هذا في». لذلك فإن `score = score + 5` صحيحة هنا مع أنها بلا معنى في الرياضيات.',
      },
    },
    { type: 'heading', text: { en: 'const and let', ar: 'الفرق بين const و let' } },
    {
      type: 'list',
      items: {
        en: ['`const` is for a value that keeps its place. If you try to replace it, you get an error, and that protects you.', '`let` is for a value that will change, such as a score or a counter.', 'Start with `const`. Switch to `let` when you find that you need to change it.'],
        ar: ['`const` لقيمة لا تُستبدل. وإذا حاولت استبدالها يظهر خطأ، وهذا يحميك.', '`let` لقيمة ستتغير، مثل نتيجة أو عدّاد.', 'ابدأ دائمًا بـ `const`، وانتقل إلى `let` حين تجد أنك تحتاج إلى تغييرها.'],
      },
    },
    { type: 'play', code: 'const name = "Sara";\nlet coins = 20;\n\ncoins = coins - 5;\n\nconsole.log(name);\nconsole.log(coins);', caption: { en: 'Try to break it: add the line `name = "Omar";` and read the error.', ar: 'حاول إفساده: أضف السطر `name = "Omar";` واقرأ الخطأ.' } },
    { type: 'heading', text: { en: 'Good names', ar: 'أسماء جيدة' } },
    {
      type: 'list',
      items: {
        en: [
          'A name can’t contain spaces or start with a digit. When you need two words, write `ticketPrice`.',
          'Capital letters matter: `price` and `Price` are two different names.',
          'Say what is inside. `ticketPrice` explains itself. `x` makes the next reader guess, and that reader is usually you.',
        ],
        ar: [
          'لا يحتوي الاسم على مسافات ولا يبدأ برقم. وإذا احتجت إلى كلمتين فاكتب `ticketPrice`.',
          'الحروف الكبيرة مهمة: `price` و`Price` اسمان مختلفان.',
          'صف ما بداخله. `ticketPrice` يشرح نفسه، أما `x` فيجعل القارئ التالي يخمّن، وغالبًا سيكون هو أنت.',
        ],
      },
    },
    { type: 'text', text: { en: 'For math you have `+`, `-`, `*` for times and `/` for divided by. Brackets work as you know them from school.', ar: 'للحساب لديك `+` و`-` و`*` للضرب و`/` للقسمة. وتعمل الأقواس كما تعرفها من المدرسة.' } },
  ],
  exercise: {
    type: 'code',
    task: { en: 'Write the end of this shop’s receipt. The names `price` and `quantity` are ready for you to use.', ar: 'أكمل فاتورة هذا المتجر. الاسمان `price` و`quantity` جاهزان لتستخدمهما.' },
    steps: {
      en: ['Create `total`: the price times the quantity.', 'A coupon takes 10 off. Change `total`.', 'Print `total`.'],
      ar: ['أنشئ `total`: السعر مضروبًا في الكمية.', 'هناك قسيمة تخصم 10. غيّر `total`.', 'اطبع `total`.'],
    },
    starter: 'const price = 30;\nconst quantity = 3;\n\n// 1\n\n// 2\n\n// 3\n',
    solution: 'const price = 30;\nconst quantity = 3;\n\nlet total = price * quantity;\ntotal = total - 10;\nconsole.log(total);',
    checks: [
      { label: { en: '`total` is made from `price` and `quantity`', ar: '`total` محسوب من `price` و`quantity`' }, test: ({ code }) => /let\s+total\s*=\s*\(?\s*(price\s*\*\s*quantity|quantity\s*\*\s*price)/.test(code) },
      { label: { en: 'After the coupon, `total` is 80', ar: 'قيمة `total` بعد القسيمة هي 80' }, probe: 'total', test: ({ value }) => value === 80 },
      { label: { en: 'The program prints 80', ar: 'يطبع البرنامج 80' }, test: ({ lines, code }) => lines.at(-1) === '80' && /console\.log\(\s*total\s*\)/.test(code) },
    ],
  },
  quiz: [
    {
      text: { en: 'What does this print? `let a = 5; a = a + 1; console.log(a);`', ar: 'ماذا يطبع هذا؟ `let a = 5; a = a + 1; console.log(a);`' },
      options: [
        { text: { en: '5', ar: '5' }, why: { en: 'The second part puts a new value into `a`.', ar: 'الجزء الثاني يضع قيمة جديدة في `a`.' } },
        { text: { en: '6', ar: '6' }, correct: true, why: { en: 'Right. 5 + 1 is worked out first, then stored in `a`.', ar: 'صحيح. يُحسب 5 + 1 أولًا ثم يُحفظ في `a`.' } },
        { text: { en: 'The letter a', ar: 'الحرف a' }, why: { en: 'Without quotes, `a` is a name, so you get what is in it.', ar: 'بدون علامتي تنصيص يكون `a` اسمًا، فتحصل على ما بداخله.' } },
      ],
    },
    {
      text: { en: 'The number of lives in a game goes down when you lose one. How do you create it?', ar: 'عدد المحاولات في لعبة ينقص كلما خسرت. كيف تنشئه؟' },
      options: [
        { text: { en: '`const lives = 3;`', ar: '`const lives = 3;`' }, why: { en: 'Then the game stops with an error at the first lost life.', ar: 'عندها تتوقف اللعبة بخطأ عند أول خسارة.' } },
        { text: { en: '`lives = 3 let;`', ar: '`lives = 3 let;`' }, why: { en: '`let` comes first, before the name.', ar: 'تأتي `let` أولًا قبل الاسم.' } },
        { text: { en: '`let lives = 3;`', ar: '`let lives = 3;`' }, correct: true, why: { en: 'Right. The value has to change, so it needs `let`.', ar: 'صحيح. القيمة ستتغير فتحتاج إلى `let`.' } },
      ],
    },
    {
      text: { en: 'Which name is best for the year someone was born?', ar: 'ما أفضل اسم لسنة ميلاد شخص؟' },
      options: [
        { text: { en: '`birthYear`', ar: '`birthYear`' }, correct: true, why: { en: 'Right. Clear, no spaces, and easy to read.', ar: 'صحيح. واضح وبلا مسافات وسهل القراءة.' } },
        { text: { en: '`birth year`', ar: '`birth year`' }, why: { en: 'A name can’t contain a space.', ar: 'لا يمكن أن يحتوي الاسم على مسافة.' } },
        { text: { en: '`b`', ar: '`b`' }, why: { en: 'It works, but in a week you won’t remember what it means.', ar: 'يعمل، لكنك بعد أسبوع لن تتذكر معناه.' } },
      ],
    },
  ],
  reading: [
    { title: 'المتغيرات', source: 'javascript.info', url: 'https://ar.javascript.info/variables', note: { en: 'A deeper look at variables, in Arabic. The site has an English version too.', ar: 'نظرة أعمق على المتغيرات، بالعربية.' } },
    { title: 'Storing the information you need: Variables', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables', note: { en: 'The same topic with more examples. In English.', ar: 'الموضوع نفسه مع أمثلة أكثر. بالإنجليزية.' } },
  ],
} satisfies Lesson;
