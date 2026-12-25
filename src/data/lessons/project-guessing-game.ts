import type { Lesson } from '../types';

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

export default {
  minutes: 40,
  intro: {
    en: 'Time to build something you can play. The computer thinks of a number from 1 to 100, and you try to find it. After every guess it tells you "too low" or "too high". You already know everything you need.',
    ar: 'حان وقت بناء شيء تلعبه. يفكر الحاسوب في رقم من 1 إلى 100 وتحاول أنت معرفته. وبعد كل تخمين يخبرك هل هو أصغر أم أكبر من اللازم. أنت تعرف بالفعل كل ما تحتاج إليه.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Plan before you type', ar: 'خطّط قبل أن تكتب' } },
    { type: 'text', text: { en: 'Professionals don’t start with code. They start by breaking the problem into pieces that are small enough to solve. For this game there are three:', ar: 'لا يبدأ المحترفون بالشيفرة، بل بتقسيم المشكلة إلى أجزاء صغيرة يسهل حلها. وفي هذه اللعبة ثلاثة أجزاء:' } },
    {
      type: 'list',
      items: {
        en: ['Choose a secret number.', 'Compare a guess with the secret, and give an answer.', 'Repeat until the guess is right.'],
        ar: ['اختيار رقم سري.', 'مقارنة التخمين بالرقم السري وإعطاء إجابة.', 'التكرار إلى أن يصبح التخمين صحيحًا.'],
      },
    },
    { type: 'heading', text: { en: 'Piece 1: a secret number', ar: 'الجزء 1: رقم سري' } },
    {
      type: 'list',
      items: {
        en: ['`Math.random()` gives a random number from 0 up to, but not including, 1, such as 0.4273.', 'Times 100, that is somewhere from 0 to 99.99.', '`Math.floor()` cuts off everything after the dot, which leaves 0 to 99.', 'Plus 1, and you have 1 to 100.'],
        ar: ['تعطي `Math.random()` رقمًا عشوائيًا من 0 إلى ما قبل 1، مثل 0.4273.', 'اضربه في 100 فيصبح بين 0 و99.99.', 'تحذف `Math.floor()` كل ما بعد النقطة، فيبقى 0 إلى 99.', 'أضف 1 فتحصل على 1 إلى 100.'],
      },
    },
    { type: 'play', code: 'function pickNumber() {\n  return Math.floor(Math.random() * 100) + 1;\n}\n\nconsole.log(pickNumber());\nconsole.log(pickNumber());\nconsole.log(pickNumber());', caption: { en: 'Run it a few times. How would you roll a die, from 1 to 6?', ar: 'شغّله عدة مرات. كيف ترمي حجر نرد من 1 إلى 6؟' } },
    { type: 'heading', text: { en: 'Piece 2: the answer', ar: 'الجزء 2: الإجابة' } },
    {
      type: 'text',
      text: {
        en: 'This is the heart of the game, and you will write it below. It is a function with two parameters, `guess` and `secret`. It **returns** a text, so the game can decide where to show it. Remember to test the edges.',
        ar: 'هذا قلب اللعبة، وستكتبه أنت في الأسفل. هو دالة لها مُعامِلان: `guess` و`secret`. وهي **تعيد** نصًا، فتقرر اللعبة أين تعرضه. ولا تنسَ اختبار الحدود.',
      },
    },
    { type: 'heading', text: { en: 'Piece 3: repeat', ar: 'الجزء 3: التكرار' } },
    { type: 'text', text: { en: 'In a real game, a person types the guesses. To see the loop at work, here the computer plays against itself. It always guesses the middle of what is left.', ar: 'في اللعبة الحقيقية يكتب شخص التخمينات. ولترى الحلقة وهي تعمل يلعب الحاسوب هنا ضد نفسه، ويخمّن دائمًا منتصف ما تبقى.' } },
    { type: 'play', code: 'const secret = Math.floor(Math.random() * 100) + 1;\nlet low = 1;\nlet high = 100;\nlet guess = 50;\nlet tries = 1;\n\nwhile (guess !== secret) {\n  console.log(`Is it ${guess}? No.`);\n  if (guess < secret) {\n    low = guess + 1;\n  } else {\n    high = guess - 1;\n  }\n  guess = Math.floor((low + high) / 2);\n  tries++;\n}\n\nconsole.log(`It is ${guess}! Tries: ${tries}`);' },
    {
      type: 'note',
      text: {
        en: 'It never needs more than 7 tries, because every guess removes half of the numbers. This idea is called **binary search**, and it can find one name among a million in about 20 steps.',
        ar: 'لا يحتاج أبدًا إلى أكثر من 7 محاولات، لأن كل تخمين يستبعد نصف الأرقام. تسمى هذه الفكرة **البحث الثنائي**، وتستطيع إيجاد اسم بين مليون اسم في نحو 20 خطوة.',
      },
    },
    { type: 'heading', text: { en: 'After this', ar: 'بعد ذلك' } },
    { type: 'text', text: { en: 'When your code passes every check, the game opens right below it and runs on your function. Afterwards, change the texts, make them funny, or give a hint when the guess is very close.', ar: 'حين تنجح شيفرتك في كل الفحوص تُفتح اللعبة تحتها مباشرة وتعمل بدالتك. بعدها غيّر النصوص واجعلها مضحكة، أو أضف تلميحًا حين يكون التخمين قريبًا جدًا.' } },
  ],
  exercise: {
    type: 'code',
    task: { en: 'Write the function `answer(guess, secret)`. The words are up to you, in any language.', ar: 'اكتب الدالة `answer(guess, secret)`. الكلمات من اختيارك وبأي لغة.' },
    steps: {
      en: ['The guess is below 1 or above 100: say that it is not allowed.', 'The guess is too low.', 'The guess is too high.', 'Otherwise it is right!'],
      ar: ['التخمين أقل من 1 أو أكبر من 100: قل إنه غير مسموح.', 'التخمين أصغر من اللازم.', 'التخمين أكبر من اللازم.', 'وإلا فهو صحيح!'],
    },
    starter: 'function answer(guess, secret) {\n  // 1\n\n  // 2\n\n  // 3\n\n  // 4\n\n}\n\nconsole.log(answer(30, 50));\nconsole.log(answer(70, 50));\nconsole.log(answer(50, 50));\nconsole.log(answer(500, 50));\n',
    solution: 'function answer(guess, secret) {\n  if (guess < 1 || guess > 100) {\n    return "Only 1 to 100, please";\n  }\n  if (guess < secret) {\n    return "Too low";\n  }\n  if (guess > secret) {\n    return "Too high";\n  }\n  return "You found it!";\n}\n\nconsole.log(answer(30, 50));\nconsole.log(answer(70, 50));\nconsole.log(answer(50, 50));\nconsole.log(answer(500, 50));',
    checks: [
      { label: { en: '`answer` returns a text for a low, a high and a right guess', ar: 'تعيد `answer` نصًا للتخمين الأصغر والأكبر والصحيح' }, probe: '[answer(30, 50), answer(70, 50), answer(50, 50)]', test: ({ value }) => Array.isArray(value) && value.every(isText) },
      { label: { en: 'The three texts are different', ar: 'النصوص الثلاثة مختلفة' }, probe: '[answer(30, 50), answer(70, 50), answer(50, 50)]', test: ({ value }) => Array.isArray(value) && value.every(isText) && new Set(value).size === 3 },
      { label: { en: 'It is right only for the secret itself, even at the edges 1 and 100', ar: 'تكون الإجابة صحيحة للرقم السري وحده، حتى عند الحدين 1 و100' }, probe: '[answer(50, 50), answer(1, 1), answer(100, 100), answer(49, 50), answer(51, 50)]', test: ({ value }) => Array.isArray(value) && isText(value[0]) && value[1] === value[0] && value[2] === value[0] && value[3] !== value[0] && value[4] !== value[0] },
      { label: { en: '0 and 101 get their own answer', ar: 'يحصل 0 و101 على إجابة خاصة بهما' }, probe: '[answer(0, 50), answer(101, 50), answer(30, 50), answer(70, 50), answer(50, 50)]', test: ({ value }) => Array.isArray(value) && value.slice(0, 2).every(isText) && value.slice(2).every((other) => other !== value[0] && other !== value[1]) },
    ],
    game: true,
  },
  quiz: [
    {
      text: { en: 'What can `Math.floor(Math.random() * 6) + 1` give?', ar: 'ماذا يمكن أن تعطي `Math.floor(Math.random() * 6) + 1`؟' },
      options: [
        { text: { en: 'A whole number from 0 to 6', ar: 'عددًا صحيحًا من 0 إلى 6' }, why: { en: 'The + 1 at the end lifts the smallest result to 1.', ar: 'ترفع + 1 في النهاية أصغر نتيجة إلى 1.' } },
        { text: { en: 'A whole number from 1 to 6', ar: 'عددًا صحيحًا من 1 إلى 6' }, correct: true, why: { en: 'Right. It is a die.', ar: 'صحيح. إنه حجر نرد.' } },
        { text: { en: 'Any number up to 7, such as 6.8', ar: 'أي رقم حتى 7، مثل 6.8' }, why: { en: '`Math.floor` removes everything after the dot.', ar: 'تحذف `Math.floor` كل ما بعد النقطة.' } },
      ],
    },
    {
      text: { en: 'Why does `answer` return the text instead of printing it?', ar: 'لماذا تعيد `answer` النص بدل أن تطبعه؟' },
      options: [
        { text: { en: 'So the game can show it wherever it likes', ar: 'لتعرضه اللعبة حيث تشاء' }, correct: true, why: { en: 'Right. The same function works in the console, on a web page or in an app.', ar: 'صحيح. تعمل الدالة نفسها في وحدة التحكم أو صفحة ويب أو تطبيق.' } },
        { text: { en: 'Because printing is slower', ar: 'لأن الطباعة أبطأ' }, why: { en: 'Speed isn’t the point here. Think about who needs the text next.', ar: 'السرعة ليست السبب. فكّر فيمن يحتاج إلى النص بعد ذلك.' } },
        { text: { en: 'Because functions can’t print', ar: 'لأن الدوال لا تستطيع الطباعة' }, why: { en: 'They can. You did it in the lesson about functions.', ar: 'تستطيع ذلك. وقد فعلتها في درس الدوال.' } },
      ],
    },
    {
      text: { en: 'What is the first step in a new project?', ar: 'ما الخطوة الأولى في مشروع جديد؟' },
      options: [
        { text: { en: 'Choose colors', ar: 'اختيار الألوان' }, why: { en: 'That comes later, once it is clear what you are building.', ar: 'يأتي هذا لاحقًا، حين يتضح ما تبنيه.' } },
        { text: { en: 'Write the longest function', ar: 'كتابة أطول دالة' }, why: { en: 'Long functions usually mean the plan is missing.', ar: 'الدوال الطويلة تعني غالبًا أن الخطة غائبة.' } },
        { text: { en: 'Break it into small pieces', ar: 'تقسيمه إلى أجزاء صغيرة' }, correct: true, why: { en: 'Right. Then you solve one piece at a time and test it.', ar: 'صحيح. ثم تحل جزءًا واحدًا كل مرة وتختبره.' } },
      ],
    },
  ],
  reading: [
    { title: 'A first splash into JavaScript', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/A_first_splash', note: { en: 'The same game on a real web page. Try it after the HTML stage. In English.', ar: 'اللعبة نفسها على صفحة ويب حقيقية. جرّبها بعد مرحلة HTML. بالإنجليزية.' } },
  ],
} satisfies Lesson;
