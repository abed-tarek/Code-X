import type { Lesson } from '../types';

export default {
  minutes: 26,
  intro: {
    en: 'You have been using functions since the first lesson: `console.log` and `Number` are both functions that somebody else wrote. Today you make your own.',
    ar: 'أنت تستخدم الدوال منذ الدرس الأول: `console.log` و`Number` دالتان كتبهما شخص آخر. اليوم تصنع دوالك بنفسك.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A machine with an entrance and an exit', ar: 'آلة لها مدخل ومخرج' } },
    {
      type: 'text',
      text: {
        en: 'A **function** is a set of steps with a name. Think of a juicer: fruit goes in, juice comes out, and you don’t have to think about what happens inside. You build it once and use it as often as you like.',
        ar: '**الدالة** مجموعة خطوات لها اسم. تخيّل عصّارة: تدخل الفاكهة ويخرج العصير، ولا تحتاج إلى التفكير فيما يحدث بداخلها. تصنعها مرة واحدة وتستخدمها كما تشاء.',
      },
    },
    { type: 'play', code: 'function double(number) {\n  return number * 2;\n}\n\nconsole.log(double(4));\nconsole.log(double(50));\nconsole.log(double(double(3)));' },
    {
      type: 'list',
      items: {
        en: ['`number` is the **parameter**: the name for whatever goes in.', '`return` sends the result out and ends the function.', '`double(4)` **calls** the function. Until you call it, nothing inside runs.'],
        ar: ['`number` هو **المُعامِل**: اسم لما يدخل إلى الدالة.', '`return` تُخرج النتيجة وتُنهي الدالة.', '`double(4)` **تستدعي** الدالة. وقبل استدعائها لا يعمل شيء بداخلها.'],
      },
    },
    { type: 'heading', text: { en: 'Follow a call', ar: 'تتبّع استدعاءً' } },
    { type: 'text', text: { en: 'When you call a function, the computer jumps into it and comes back with the answer.', ar: 'عند استدعاء دالة يقفز الحاسوب إليها ثم يعود بالإجابة.' } },
    {
      type: 'trace',
      code: 'function add(a, b) {\n  const sum = a + b;\n  return sum;\n}\n\nconst total = add(20, 5);\nconsole.log(total);',
      steps: [
        { line: 1, note: { en: 'The computer learns that `add` exists. It doesn’t run it yet.', ar: 'يعرف الحاسوب أن `add` موجودة، لكنه لا يشغّلها بعد.' } },
        { line: 6, note: { en: 'Here is the call. To find `total`, it must first go into `add`.', ar: 'هنا الاستدعاء. ليعرف قيمة `total` عليه أن يدخل أولًا إلى `add`.' } },
        { line: 1, set: { a: '20', b: '5' }, note: { en: 'The values arrive in order: 20 becomes `a`, and 5 becomes `b`.', ar: 'تصل القيم بالترتيب: 20 تصبح `a` و5 تصبح `b`.' } },
        { line: 2, set: { sum: '25' }, note: { en: 'Inside, everything works as usual.', ar: 'في الداخل يعمل كل شيء كالمعتاد.' } },
        { line: 3, note: { en: '25 goes back to the place that asked for it.', ar: 'تعود 25 إلى المكان الذي طلبها.' } },
        { line: 6, set: { a: null, b: null, sum: null, total: '25' }, note: { en: '`total` gets 25. The names `a`, `b` and `sum` lived only inside the function, and now they are gone.', ar: 'تأخذ `total` القيمة 25. أما `a` و`b` و`sum` فكانت تعيش داخل الدالة فقط، واختفت الآن.' } },
        { line: 7, out: ['25'], note: { en: 'And the program goes on.', ar: 'ثم يتابع البرنامج.' } },
      ],
    },
    { type: 'heading', text: { en: 'return is not console.log', ar: 'return ليست console.log' } },
    {
      type: 'text',
      text: {
        en: 'This confuses nearly everyone at first. `console.log` shows a value to **you**. `return` gives a value to **the program**, so it can keep working with it. A function without `return` gives back `undefined`. Run this and compare:',
        ar: 'يربك هذا الجميع تقريبًا في البداية. تعرض `console.log` القيمة **لك أنت**، أما `return` فتعطي القيمة **للبرنامج** ليتابع العمل بها. والدالة التي بلا `return` تعيد `undefined`. شغّل هذا وقارن:',
      },
    },
    { type: 'play', code: 'function shows(price) {\n  console.log(price * 2);\n}\n\nfunction gives(price) {\n  return price * 2;\n}\n\nconst a = shows(10);\nconst b = gives(10);\n\nconsole.log(`a is ${a}`);\nconsole.log(`b is ${b}`);' },
    { type: 'heading', text: { en: 'Why programmers love them', ar: 'لماذا يحبها المبرمجون' } },
    {
      type: 'list',
      items: {
        en: ['**Write once.** If a rule changes, you change it in one place.', '**Give steps a name.** `isWeekend(day)` reads better than five lines of conditions.', '**Test in small pieces.** You can check one function without running the whole app.'],
        ar: ['**اكتب مرة واحدة.** إذا تغيّرت قاعدة غيّرتها في مكان واحد.', '**أعطِ الخطوات اسمًا.** `isWeekend(day)` أوضح من خمسة أسطر من الشروط.', '**اختبر قطعًا صغيرة.** يمكنك فحص دالة واحدة دون تشغيل التطبيق كله.'],
      },
    },
    {
      type: 'note',
      text: {
        en: 'A good function does one thing, and its name is usually a verb: `add`, `findPrice`, `sendEmail`. If you need the word "and" to describe it, make two functions.',
        ar: 'الدالة الجيدة تفعل شيئًا واحدًا، واسمها غالبًا فعل: `add` أو `findPrice` أو `sendEmail`. وإذا احتجت إلى كلمة «و» لوصفها فاجعلها دالتين.',
      },
    },
  ],
  exercise: {
    type: 'code',
    task: { en: 'Write three small functions for an online shop. We will call them with different values.', ar: 'اكتب ثلاث دوال صغيرة لمتجر إلكتروني. سنستدعيها بقيم مختلفة.' },
    steps: {
      en: ['`greet(name)` returns a text such as `Hello, Omar!`', '`cost(price, quantity)` returns the two multiplied.', '`delivery(total)` returns 0 if the total is at least 100, and 15 if it is less.'],
      ar: ['`greet(name)` تعيد نصًا مثل `Hello, Omar!`', '`cost(price, quantity)` تعيد حاصل ضرب الاثنين.', '`delivery(total)` تعيد 0 إذا كان المجموع 100 أو أكثر، و15 إذا كان أقل.'],
    },
    starter: '// 1\nfunction greet(name) {\n\n}\n\n// 2\n\n// 3\n\nconsole.log(greet("Omar"));\n',
    solution: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nfunction cost(price, quantity) {\n  return price * quantity;\n}\n\nfunction delivery(total) {\n  if (total >= 100) {\n    return 0;\n  }\n  return 15;\n}\n\nconsole.log(greet("Omar"));',
    checks: [
      { label: { en: '`greet("Omar")` gives `Hello, Omar!`, and it works for other names', ar: '`greet("Omar")` تعطي `Hello, Omar!` وتعمل مع أسماء أخرى' }, probe: '[greet("Omar"), greet("Mona")]', test: ({ value }) => String(value) === 'Hello, Omar!,Hello, Mona!' },
      { label: { en: '`cost(30, 3)` gives 90', ar: '`cost(30, 3)` تعطي 90' }, probe: '[cost(30, 3), cost(5, 2)]', test: ({ value }) => JSON.stringify(value) === '[90,10]' },
      { label: { en: '`delivery` is free from 100 on, and 15 below that', ar: '`delivery` مجانية من 100 فأكثر، و15 لما دون ذلك' }, probe: '[delivery(99), delivery(100), delivery(250)]', test: ({ value }) => JSON.stringify(value) === '[15,0,0]' },
    ],
  },
  quiz: [
    {
      text: { en: 'A function calculates the right number, but `const x = calculate();` leaves `undefined` in `x`. Why?', ar: 'تحسب الدالة الرقم الصحيح، لكن `const x = calculate();` تترك `undefined` في `x`. لماذا؟' },
      options: [
        { text: { en: 'The function has no parameter', ar: 'لأن الدالة بلا مُعامِل' }, why: { en: 'Many functions need none. Think about how the result gets out.', ar: 'كثير من الدوال لا تحتاج إلى مُعامِل. فكّر كيف تخرج النتيجة.' } },
        { text: { en: '`return` is missing', ar: 'لأن `return` ناقصة' }, correct: true, why: { en: 'Right. Without it, the result stays inside and is lost.', ar: 'صحيح. بدونها تبقى النتيجة في الداخل وتضيع.' } },
        { text: { en: '`x` should be created with `let`', ar: 'لأن `x` يجب أن تُنشأ بـ `let`' }, why: { en: '`const` is fine. It gets a value once, and that value is what came out of the function.', ar: 'لا مشكلة في `const`. تأخذ قيمة مرة واحدة، وهي ما خرج من الدالة.' } },
      ],
    },
    {
      text: { en: 'What does `minus(2, 10)` give? `function minus(a, b) { return a - b; }`', ar: 'ماذا تعطي `minus(2, 10)`؟ `function minus(a, b) { return a - b; }`' },
      options: [
        { text: { en: '-8', ar: '-8' }, correct: true, why: { en: 'Right. The order counts: `a` is 2 and `b` is 10.', ar: 'صحيح. الترتيب مهم: `a` هي 2 و`b` هي 10.' } },
        { text: { en: '8', ar: '8' }, why: { en: 'That would be `minus(10, 2)`.', ar: 'تلك نتيجة `minus(10, 2)`.' } },
        { text: { en: 'An error', ar: 'خطأ' }, why: { en: 'Both parameters got a number, so all is well.', ar: 'أخذ كل مُعامِل عددًا، فلا مشكلة.' } },
      ],
    },
    {
      text: { en: 'You wrote a function, ran the program, and nothing happened. What is the most likely reason?', ar: 'كتبت دالة وشغّلت البرنامج فلم يحدث شيء. ما السبب الأرجح؟' },
      options: [
        { text: { en: 'Functions only work in a browser', ar: 'الدوال تعمل في المتصفح فقط' }, why: { en: 'They work wherever JavaScript does.', ar: 'تعمل حيثما تعمل JavaScript.' } },
        { text: { en: 'The name is too long', ar: 'الاسم طويل جدًا' }, why: { en: 'Names may be as long as you like.', ar: 'يمكن أن يكون الاسم بأي طول.' } },
        { text: { en: 'You never called it', ar: 'لم تستدعها' }, correct: true, why: { en: 'Right. Writing the recipe doesn’t cook the meal.', ar: 'صحيح. كتابة الوصفة لا تطبخ الطعام.' } },
      ],
    },
  ],
  reading: [
    { title: 'الدوال', source: 'javascript.info', url: 'https://ar.javascript.info/function-basics', note: { en: 'Functions in detail, with advice on naming them. In Arabic.', ar: 'الدوال بالتفصيل مع نصائح لتسميتها، بالعربية.' } },
    { title: 'Function return values', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Return_values', note: { en: 'Still unsure about return? Read this one. In English.', ar: 'ما زلت غير متأكد من return؟ اقرأ هذا. بالإنجليزية.' } },
  ],
} satisfies Lesson;
