import type { Lesson } from '../types';

export default {
  minutes: 24,
  intro: {
    en: 'Your program runs, there is no error, and the answer is still wrong. Welcome to the everyday work of a programmer. Finding the cause is detective work, and good detectives follow a method.',
    ar: 'يعمل برنامجك ولا يظهر أي خطأ، لكن الإجابة غير صحيحة. أهلًا بك في العمل اليومي للمبرمج. البحث عن السبب عمل محقق، والمحقق الجيد يتبع طريقة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Loud bugs and quiet bugs', ar: 'أخطاء صاخبة وأخطاء صامتة' } },
    {
      type: 'text',
      text: {
        en: 'A **bug** is a mistake in a program. Loud ones stop the program with a message, and you already know how to read those. Quiet ones say nothing and simply give a wrong result. For them you need more than your eyes.',
        ar: 'الخطأ في البرنامج يسمى **bug**. الأخطاء الصاخبة توقف البرنامج برسالة، وأنت تعرف كيف تقرؤها. أما الصامتة فلا تقول شيئًا، بل تعطي نتيجة خاطئة فقط. ولهذه تحتاج إلى أكثر من النظر.',
      },
    },
    { type: 'heading', text: { en: 'The detective’s method', ar: 'طريقة المحقق' } },
    {
      type: 'list',
      items: {
        en: [
          '**Make it happen again.** Find the smallest input that gives a wrong answer. "It fails for the list with one number" is a great clue.',
          '**Say what you expected.** Work out the right answer by hand. Without it, you can’t know which step went wrong.',
          '**Look inside.** Print the values on the way with `console.log`, and find the first one that surprises you.',
          '**Fix the cause.** Change one thing, run it again, and check the old cases too.',
        ],
        ar: [
          '**اجعله يحدث من جديد.** ابحث عن أصغر مدخل يعطي إجابة خاطئة. «يفشل مع قائمة فيها عدد واحد» دليل رائع.',
          '**قل ما كنت تتوقعه.** احسب الإجابة الصحيحة بيدك. بدونها لن تعرف أي خطوة أخطأت.',
          '**انظر إلى الداخل.** اطبع القيم في الطريق باستخدام `console.log`، وابحث عن أول قيمة تفاجئك.',
          '**أصلح السبب.** غيّر شيئًا واحدًا وشغّل من جديد، وتحقق من الحالات القديمة أيضًا.',
        ],
      },
    },
    { type: 'heading', text: { en: 'Watch a quiet bug', ar: 'راقب خطأً صامتًا' } },
    { type: 'text', text: { en: 'This program should find the largest number in the list, which is -2. It says 0. Step through it and find the moment it goes wrong.', ar: 'يجب أن يجد هذا البرنامج أكبر عدد في القائمة وهو -2، لكنه يقول 0. تقدّم خطوة خطوة وابحث عن لحظة الخطأ.' } },
    {
      type: 'trace',
      code: 'const numbers = [-5, -2];\nlet largest = 0;\n\nfor (const number of numbers) {\n  if (number > largest) {\n    largest = number;\n  }\n}\nconsole.log(largest);',
      steps: [
        { line: 1, set: { numbers: '[-5, -2]' }, note: { en: 'Two numbers below zero.', ar: 'عددان أصغر من الصفر.' } },
        { line: 2, set: { largest: '0' }, note: { en: 'It starts at 0. Keep an eye on this line.', ar: 'يبدأ من 0. انتبه لهذا السطر.' } },
        { line: 4, set: { number: '-5' }, note: { en: 'First round.', ar: 'الجولة الأولى.' } },
        { line: 5, note: { en: 'Is -5 more than 0? No.', ar: 'هل -5 أكبر من 0؟ لا.' } },
        { line: 4, set: { number: '-2' }, note: { en: 'Second round.', ar: 'الجولة الثانية.' } },
        { line: 5, note: { en: 'Is -2 more than 0? No. So `largest` never changes.', ar: 'هل -2 أكبر من 0؟ لا. إذن لا يتغير `largest` أبدًا.' } },
        { line: 9, set: { number: null }, out: ['0'], note: { en: 'The loop is fine. The bug is on line 2: 0 isn’t even in the list. Starting with `numbers[0]` fixes it.', ar: 'الحلقة سليمة. الخطأ في السطر 2: فالرقم 0 ليس في القائمة أصلًا. والبدء بـ `numbers[0]` يصلحه.' } },
      ],
    },
    { type: 'text', text: { en: 'With positive numbers this program works perfectly. That is why the bug could hide. Now look inside it yourself: add `console.log(number, largest);` as the first line in the loop.', ar: 'يعمل هذا البرنامج تمامًا مع الأعداد الموجبة، ولهذا استطاع الخطأ أن يختبئ. انظر إلى داخله بنفسك: أضف `console.log(number, largest);` كأول سطر في الحلقة.' } },
    { type: 'play', code: 'const numbers = [-5, -2];\nlet largest = 0;\n\nfor (const number of numbers) {\n  if (number > largest) {\n    largest = number;\n  }\n}\nconsole.log(largest);' },
    { type: 'heading', text: { en: 'The usual suspects', ar: 'المشتبه بهم المعتادون' } },
    {
      type: 'list',
      items: {
        en: ['Off by one: `<` instead of `<=`, or counting from 1 instead of 0.', 'A misspelled property. `list.lenght` gives `undefined` without any error, and math with it gives `NaN`.', 'Text where a number should be, so `+` joins instead of adding.', 'Two rules in the wrong order in an `else if`.', 'A missing `return`.'],
        ar: ['خطأ بمقدار واحد: `<` بدل `<=`، أو العد من 1 بدل 0.', 'خاصية مكتوبة خطأ. `list.lenght` تعطي `undefined` دون أي خطأ، والحساب بها يعطي `NaN`.', 'نص في مكان عدد، فتلصق `+` بدل أن تجمع.', 'قاعدتان بترتيب خاطئ في `else if`.', 'كلمة `return` ناقصة.'],
      },
    },
    {
      type: 'note',
      text: {
        en: 'Stuck for half an hour? Explain the program out loud, line by line, to a friend or even to a rubber duck. Programmers really do this. Take a walk if the duck can’t help. Many bugs are solved away from the screen.',
        ar: 'عالق منذ نصف ساعة؟ اشرح البرنامج بصوت مسموع سطرًا سطرًا لصديق أو حتى لبطة مطاطية. المبرمجون يفعلون ذلك حقًا. وإذا لم تساعدك البطة فامشِ قليلًا، فكثير من الأخطاء تُحل بعيدًا عن الشاشة.',
      },
    },
  ],
  exercise: {
    type: 'code',
    task: {
      en: 'This program works out an average grade. It contains three bugs. The average of 80, 90 and 70 is 80, and an average of 80 or more is a pass. Find all three.',
      ar: 'يحسب هذا البرنامج متوسط الدرجات، وفيه ثلاثة أخطاء. متوسط 80 و90 و70 هو 80، ومن كان متوسطه 80 أو أكثر ينجح. اعثر على الأخطاء الثلاثة.',
    },
    starter: 'function average(list) {\n  let sum = 0;\n  for (let i = 1; i < list.length; i++) {\n    sum = sum + list[i];\n  }\n  return sum / list.lenght;\n}\n\nfunction hasPassed(list) {\n  return average(list) > 80;\n}\n\nconst grades = [80, 90, 70];\nconsole.log(`Average: ${average(grades)}`);\nconsole.log(`Passed: ${hasPassed(grades)}`);\n',
    solution: 'function average(list) {\n  let sum = 0;\n  for (let i = 0; i < list.length; i++) {\n    sum = sum + list[i];\n  }\n  return sum / list.length;\n}\n\nfunction hasPassed(list) {\n  return average(list) >= 80;\n}\n\nconst grades = [80, 90, 70];\nconsole.log(`Average: ${average(grades)}`);\nconsole.log(`Passed: ${hasPassed(grades)}`);',
    checks: [
      { label: { en: 'The average is a number and no longer `NaN`', ar: 'المتوسط عدد ولم يعد `NaN`' }, probe: 'average([80, 90, 70])', test: ({ value }) => typeof value === 'number' && !Number.isNaN(value) },
      { label: { en: '`average` counts every grade, even in a list with only one', ar: 'تحسب `average` كل الدرجات، حتى لو كانت درجة واحدة' }, probe: '[average([80, 90, 70]), average([50]), average([10, 20])]', test: ({ value }) => JSON.stringify(value) === '[80,50,15]' },
      { label: { en: 'Exactly 80 is a pass, and 79 is not', ar: 'المتوسط 80 بالضبط ناجح، و79 غير ناجح' }, probe: '[hasPassed([80]), hasPassed([79]), hasPassed([95])]', test: ({ value }) => JSON.stringify(value) === '[true,false,true]' },
    ],
  },
  quiz: [
    {
      text: { en: 'Your program prints `NaN`. What is the best first step?', ar: 'يطبع برنامجك `NaN`. ما أفضل خطوة أولى؟' },
      options: [
        { text: { en: 'Print the values that go into the calculation', ar: 'أطبع القيم التي تدخل في الحساب' }, correct: true, why: { en: 'Right. One of them isn’t a number, and now you will see which.', ar: 'صحيح. إحداها ليست عددًا، وسترى الآن أيها.' } },
        { text: { en: 'Rewrite the program from the beginning', ar: 'أعيد كتابة البرنامج من البداية' }, why: { en: 'You might write the same bug again, because you still don’t know what it was.', ar: 'قد تكتب الخطأ نفسه من جديد لأنك لا تعرف بعد ما هو.' } },
        { text: { en: 'Change signs until it looks right', ar: 'أغيّر الرموز إلى أن تبدو النتيجة صحيحة' }, why: { en: 'It may look right for this case and be wrong for the next.', ar: 'قد تبدو صحيحة في هذه الحالة وخاطئة في التالية.' } },
      ],
    },
    {
      text: { en: 'Which bug is the most dangerous?', ar: 'أي خطأ هو الأخطر؟' },
      options: [
        { text: { en: 'One with a long red message', ar: 'خطأ برسالة حمراء طويلة' }, why: { en: 'That one tells you where it is.', ar: 'هذا يخبرك بمكانه.' } },
        { text: { en: 'One that stops the program on line 1', ar: 'خطأ يوقف البرنامج في السطر الأول' }, why: { en: 'Annoying, but you notice it at once and it is easy to find.', ar: 'مزعج، لكنك تلاحظه فورًا ويسهل إيجاده.' } },
        { text: { en: 'One that gives a wrong price without a message', ar: 'خطأ يعطي سعرًا غير صحيح دون أي رسالة' }, correct: true, why: { en: 'Right. Nobody notices until customers do.', ar: 'صحيح. لا يلاحظه أحد إلى أن يلاحظه العملاء.' } },
      ],
    },
    {
      text: { en: 'You fixed a bug. What should you do before you move on?', ar: 'أصلحت خطأً. ماذا تفعل قبل أن تتابع؟' },
      options: [
        { text: { en: 'Delete the test values quickly', ar: 'أحذف قيم الاختبار بسرعة' }, why: { en: 'They are useful. Try them once more first.', ar: 'هي مفيدة. جرّبها مرة أخرى أولًا.' } },
        { text: { en: 'Try the cases that worked before, too', ar: 'أجرّب أيضًا الحالات التي كانت تعمل من قبل' }, correct: true, why: { en: 'Right. A fix in one place can break another.', ar: 'صحيح. إصلاح في مكان قد يفسد مكانًا آخر.' } },
        { text: { en: 'Nothing. It is fixed', ar: 'لا شيء، فقد أُصلح' }, why: { en: 'Probably. But "probably" is how bugs come back.', ar: 'على الأرجح. لكن «على الأرجح» هي طريق عودة الأخطاء.' } },
      ],
    },
  ],
  reading: [
    { title: 'Debugging JavaScript and handling errors', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Debugging_JavaScript', note: { en: 'The professional tools inside your browser. In English.', ar: 'الأدوات الاحترافية داخل متصفحك. بالإنجليزية.' } },
    { title: 'تصحيح الأخطاء في كروم', source: 'javascript.info', url: 'https://ar.javascript.info/debugging-chrome', note: { en: 'Stop a real program in the middle and look inside. In Arabic.', ar: 'أوقف برنامجًا حقيقيًا في منتصفه وانظر إلى داخله، بالعربية.' } },
  ],
} satisfies Lesson;
