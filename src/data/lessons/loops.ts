import type { Lesson } from '../types';

const starts = [3, 1, 8];
const countdown = (from: number) => [...Array.from({ length: from }, (_, i) => String(from - i)), 'Go!'].join();

export default {
  minutes: 25,
  intro: {
    en: 'A computer never gets bored. Ask it to do something a million times, and the last time is as careful as the first. All you have to write is one loop.',
    ar: 'الحاسوب لا يملّ أبدًا. اطلب منه فعل شيء مليون مرة، وستكون المرة الأخيرة بدقة الأولى. وكل ما عليك كتابته حلقة واحدة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Repeat while something is true', ar: 'كرّر ما دام الشرط صحيحًا' } },
    { type: 'text', text: { en: 'A `while` loop looks like an `if`, but when it reaches the closing bracket it goes back up and asks again.', ar: 'تشبه حلقة `while` جملة `if`، لكنها حين تصل إلى قوس الإغلاق تعود إلى الأعلى وتسأل من جديد.' } },
    { type: 'play', code: 'let coins = 20;\n\nwhile (coins >= 6) {\n  coins = coins - 6;\n  console.log(`Bought one. ${coins} coins left`);\n}\n\nconsole.log("Not enough for another one");' },
    { type: 'heading', text: { en: 'Count with for', ar: 'العد باستخدام for' } },
    { type: 'text', text: { en: 'Often you know how many times you want to repeat. A `for` loop keeps the three parts of counting on one line:', ar: 'كثيرًا ما تعرف عدد مرات التكرار. تجمع حلقة `for` أجزاء العد الثلاثة في سطر واحد:' } },
    {
      type: 'list',
      items: {
        en: ['`let i = 1` is where to **start**. It runs once.', '`i <= 3` is how long to **continue**. It is asked before every round.', '`i++` is what to do **after each round**. It is short for `i = i + 1`.'],
        ar: ['`let i = 1` من أين **تبدأ**. يُنفذ مرة واحدة.', '`i <= 3` إلى متى **تستمر**. يُسأل قبل كل جولة.', '`i++` ماذا تفعل **بعد كل جولة**. وهو اختصار `i = i + 1`.'],
      },
    },
    {
      type: 'trace',
      code: 'let sum = 0;\n\nfor (let i = 1; i <= 3; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);',
      steps: [
        { line: 1, set: { sum: '0' }, note: { en: 'We want to add up 1, 2 and 3. We begin with nothing.', ar: 'نريد جمع 1 و2 و3. نبدأ من الصفر.' } },
        { line: 3, set: { i: '1' }, note: { en: 'Start: `i` is 1. Is 1 at most 3? Yes, so go in.', ar: 'البداية: `i` يساوي 1. هل 1 أصغر من 3 أو تساويها؟ نعم، ادخل.' } },
        { line: 4, set: { sum: '1' }, note: { en: '0 + 1 is 1.', ar: '0 + 1 يساوي 1.' } },
        { line: 3, set: { i: '2' }, note: { en: 'Back up. `i++` makes it 2. Still at most 3, so go in again.', ar: 'عُد إلى الأعلى. يجعله `i++` بقيمة 2، وما زال ضمن الحد، فادخل من جديد.' } },
        { line: 4, set: { sum: '3' }, note: { en: '1 + 2 is 3.', ar: '1 + 2 يساوي 3.' } },
        { line: 3, set: { i: '3' }, note: { en: '`i` is 3. "At most 3" includes 3 itself.', ar: '`i` يساوي 3. والشرط «أصغر أو يساوي» يشمل 3 نفسها.' } },
        { line: 4, set: { sum: '6' }, note: { en: '3 + 3 is 6.', ar: '3 + 3 يساوي 6.' } },
        { line: 3, set: { i: null }, note: { en: '`i` becomes 4. Is 4 at most 3? No. The loop ends, and `i` is gone.', ar: 'يصبح `i` بقيمة 4. هل 4 أصغر من 3 أو تساويها؟ لا. تنتهي الحلقة ويختفي `i`.' } },
        { line: 6, out: ['6'], note: { en: 'After the loop, the program goes on as usual.', ar: 'بعد الحلقة يتابع البرنامج كالمعتاد.' } },
      ],
    },
    { type: 'text', text: { en: 'For 1 to 1000, you would change a single number. Try it:', ar: 'ولجمع الأعداد من 1 إلى 1000 يكفي تغيير رقم واحد. جرّب:' } },
    { type: 'play', code: 'let sum = 0;\n\nfor (let i = 1; i <= 1000; i++) {\n  sum = sum + i;\n}\nconsole.log(sum);' },
    { type: 'heading', text: { en: 'The loop that never ends', ar: 'الحلقة التي لا تنتهي' } },
    {
      type: 'text',
      text: {
        en: 'If the condition never becomes false, the loop goes on forever, and a normal page would freeze. Everybody writes one sooner or later. Here you can do it safely, because the app stops your code. In the first example above, remove the line `coins = coins - 6;` and run it.',
        ar: 'إذا لم يصبح الشرط خاطئًا أبدًا تستمر الحلقة إلى الأبد، وتتجمد الصفحة العادية. الجميع يكتب حلقة كهذه عاجلًا أم آجلًا. هنا يمكنك تجربتها بأمان لأن التطبيق يوقف شيفرتك. احذف من المثال الأول أعلاه السطر `coins = coins - 6;` ثم شغّله.',
      },
    },
    {
      type: 'note',
      text: {
        en: 'Before you run a loop, ask two questions: what changes in each round, and when does that make the condition false?',
        ar: 'قبل تشغيل أي حلقة اسأل سؤالين: ما الذي يتغير في كل جولة؟ ومتى يجعل ذلك الشرط خاطئًا؟',
      },
    },
  ],
  exercise: {
    type: 'code',
    task: { en: 'Write a rocket countdown. Starting from 5, print 5, 4, 3, 2, 1, each on its own line, and then `Go!`. It has to work for other starting numbers too.', ar: 'اكتب عدًا تنازليًا لصاروخ. ابدأ من 5 واطبع 5 ثم 4 ثم 3 ثم 2 ثم 1، كل رقم في سطر، ثم `Go!`. ويجب أن يعمل مع أرقام بداية أخرى أيضًا.' },
    starter: 'const start = 5;\n\n\n\n',
    vary: { name: 'start', values: starts },
    solution: 'const start = 5;\n\nfor (let i = start; i >= 1; i--) {\n  console.log(i);\n}\nconsole.log("Go!");',
    checks: [
      { label: { en: 'It uses a loop', ar: 'يستخدم حلقة' }, test: ({ code }) => /\b(for|while)\s*\(/.test(code) },
      { label: { en: 'It prints 5, 4, 3, 2, 1', ar: 'يطبع 5 ثم 4 ثم 3 ثم 2 ثم 1' }, test: ({ lines }) => lines.slice(0, 5).join() === '5,4,3,2,1' },
      { label: { en: 'It ends with a single `Go!`', ar: 'ينتهي بكلمة `Go!` مرة واحدة' }, test: ({ lines }) => lines.length === 6 && lines[5] === 'Go!' },
      { label: { en: 'It also works from 3, 1 and 8', ar: 'يعمل أيضًا بدءًا من 3 و1 و8' }, test: ({ others }) => starts.every((from, i) => others[i]?.join() === countdown(from)) },
    ],
  },
  quiz: [
    {
      text: { en: 'How many times does this loop run? `for (let i = 0; i < 4; i++)`', ar: 'كم مرة تعمل هذه الحلقة؟ `for (let i = 0; i < 4; i++)`' },
      options: [
        { text: { en: '3', ar: '3' }, why: { en: 'Count from zero: 0, 1, 2 and 3.', ar: 'عُدّ من الصفر: 0 و1 و2 و3.' } },
        { text: { en: '4', ar: '4' }, correct: true, why: { en: 'Right. 0, 1, 2 and 3 are four rounds.', ar: 'صحيح. 0 و1 و2 و3 أربع جولات.' } },
        { text: { en: '5', ar: '5' }, why: { en: 'It would be with `<=`. Here 4 itself is out.', ar: 'لو كان الشرط `<=` لكان صحيحًا. هنا لا تدخل 4 نفسها.' } },
      ],
    },
    {
      text: { en: 'What is wrong with this? `let n = 10; while (n > 0) { console.log(n); }`', ar: 'ما المشكلة هنا؟ `let n = 10; while (n > 0) { console.log(n); }`' },
      options: [
        { text: { en: '`n` never changes, so it never stops', ar: '`n` لا يتغير أبدًا فلا تتوقف الحلقة' }, correct: true, why: { en: 'Right. It needs a line such as `n = n - 1`.', ar: 'صحيح. تحتاج إلى سطر مثل `n = n - 1`.' } },
        { text: { en: 'A `while` loop can’t count', ar: 'حلقة `while` لا تستطيع العد' }, why: { en: 'It can, if you change the number yourself.', ar: 'تستطيع ذلك إذا غيّرت الرقم بنفسك.' } },
        { text: { en: 'It never runs at all', ar: 'لا تعمل أبدًا' }, why: { en: '10 is more than 0, so it goes in right away.', ar: '10 أكبر من 0، فتدخل الحلقة مباشرة.' } },
      ],
    },
    {
      text: { en: 'You want to ask for a password until it is right. Which loop fits better?', ar: 'تريد طلب كلمة المرور إلى أن تصبح صحيحة. أي حلقة أنسب؟' },
      options: [
        { text: { en: '`for`, with 10 rounds', ar: '`for` بعشر جولات' }, why: { en: 'You don’t know how many tries it will take.', ar: 'لا تعرف كم محاولة سيحتاج الأمر.' } },
        { text: { en: 'None. Loops only work with numbers', ar: 'لا شيء، فالحلقات تعمل مع الأعداد فقط' }, why: { en: 'A loop works with any condition.', ar: 'تعمل الحلقة مع أي شرط.' } },
        { text: { en: '`while`', ar: '`while`' }, correct: true, why: { en: 'Right. It repeats for as long as the condition is true, however many rounds that takes.', ar: 'صحيح. تتكرر ما دام الشرط صحيحًا مهما كان عدد الجولات.' } },
      ],
    },
  ],
  reading: [
    { title: 'الحلقات التكرارية: while و for', source: 'javascript.info', url: 'https://ar.javascript.info/while-for', note: { en: 'Loops in detail, with tasks at the end. In Arabic.', ar: 'الحلقات بالتفصيل مع تمارين في النهاية، بالعربية.' } },
    { title: 'Looping code', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops', note: { en: 'Why loops matter, shown with drawings. In English.', ar: 'لماذا الحلقات مهمة، مع أمثلة مرسومة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
