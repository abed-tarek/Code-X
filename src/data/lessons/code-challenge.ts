import type { Lesson } from '../types';

export default {
  minutes: 45,
  intro: {
    en: 'In many interviews you solve a small problem while others watch. They don’t want to see magic. They want to know how you think, so think out loud.',
    ar: 'في كثير من المقابلات تحل مسألة صغيرة والآخرون يشاهدون. لا يريدون رؤية سحر، بل يريدون معرفة كيف تفكر. ففكر بصوت مسموع.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Five steps for every problem', ar: 'خمس خطوات لكل مسألة' } },
    {
      type: 'list',
      items: {
        en: ['**Say it again** in your own words, and ask about what is unclear.', '**Take an example** and solve it by hand.', '**Write the simplest solution** that works, even if it is slow.', '**Test it** with normal and strange input.', '**Make it better**, and say what it costs.'],
        ar: ['**أعد صياغتها** بكلماتك واسأل عما ليس واضحًا.', '**خذ مثالًا** وحله بيدك.', '**اكتب أبسط حل** يعمل حتى لو كان بطيئًا.', '**اختبره** بمدخلات عادية وغريبة.', '**حسّنه** واذكر ثمن ذلك.'],
      },
    },
    { type: 'text', text: { en: 'Let’s do it with a real one: "Find the first letter in a word that appears only once."', ar: 'لنجرّب ذلك مع مسألة حقيقية: «جد أول حرف في كلمة لا يظهر إلا مرة واحدة».' } },
    { type: 'heading', text: { en: 'Ask before you type', ar: 'اسأل قبل أن تكتب' } },
    {
      type: 'list',
      items: {
        en: ['"Are A and a the same letter?"', '"What should come back if there is none?"', '"Can the word be empty?"', '"How long can it get? Ten letters, or a whole book?"'],
        ar: ['«هل A وa حرف واحد؟»', '«ماذا يعود إن لم يوجد حرف كهذا؟»', '«هل يمكن أن تكون الكلمة فارغة؟»', '«كم قد يبلغ طولها؟ عشرة أحرف أم كتابًا كاملًا؟»'],
      },
    },
    { type: 'text', text: { en: 'These questions are not a weakness. In a real job, they save days. Now an example: in "level", the l appears twice, the e twice, and v once. So the answer is v.', ar: 'هذه الأسئلة ليست ضعفًا، فهي توفر أيامًا في العمل الحقيقي. والآن مثال: في "level" يظهر l مرتين وe مرتين وv مرة واحدة. فالجواب v.' } },
    { type: 'heading', text: { en: 'First simple, then better', ar: 'البسيط أولًا ثم الأفضل' } },
    { type: 'play', code: 'function firstSingle(word) {\n  for (const letter of word) {\n    if (word.split(letter).length === 2) return letter;\n  }\n  return null;\n}\n\nconsole.log(firstSingle("level")); // v\nconsole.log(firstSingle("noon"));  // null\nconsole.log(firstSingle(""));      // null', caption: { en: 'It works. You could say: "For each letter I look through the whole word again. That is fine for a word, but slow for a book."', ar: 'يعمل. ويمكنك أن تقول: «لكل حرف أمر على الكلمة كلها من جديد. هذا مناسب لكلمة لكنه بطيء لكتاب».' } },
    { type: 'text', text: { en: 'What do we do again and again? We count. So count **once** and remember it. A `Map` is a good memory for this.', ar: 'ما الذي نكرره مرارًا؟ العد. فلنعد **مرة واحدة** ونتذكر. و`Map` ذاكرة جيدة لذلك.' } },
    {
      type: 'trace',
      code: 'const counts = new Map();\nfor (const letter of "noon!") {\n  counts.set(letter, (counts.get(letter) ?? 0) + 1);\n}\nconst found = [...counts].find(([, count]) => count === 1);\nconsole.log(found[0]);',
      steps: [
        { line: 1, set: { counts: '{}' }, note: { en: 'The memory is empty.', ar: 'الذاكرة فارغة.' } },
        { line: 3, set: { letter: '"n"', counts: '{ n: 1 }' }, note: { en: 'The first letter. We haven’t seen it before, so 0 + 1.', ar: 'الحرف الأول. لم نره من قبل، إذن 0 + 1.' } },
        { line: 3, set: { letter: '"o"', counts: '{ n: 1, o: 1 }' }, note: { en: 'A new letter again.', ar: 'حرف جديد مرة أخرى.' } },
        { line: 3, set: { letter: '"o"', counts: '{ n: 1, o: 2 }' }, note: { en: 'We know this one. Its number goes up.', ar: 'نعرف هذا الحرف، فيزيد عدده.' } },
        { line: 3, set: { letter: '"n"', counts: '{ n: 2, o: 2 }' }, note: { en: 'This one too.', ar: 'وهذا أيضًا.' } },
        { line: 3, set: { letter: '"!"', counts: '{ n: 2, o: 2, !: 1 }' }, note: { en: 'The last sign, seen once.', ar: 'العلامة الأخيرة ظهرت مرة واحدة.' } },
        { line: 5, set: { letter: null, found: '["!", 1]' }, note: { en: 'A Map keeps the order, so the first match is the first in the word.', ar: 'يحفظ Map الترتيب، فأول مطابقة هي الأولى في الكلمة.' } },
        { line: 6, out: ['!'], note: { en: 'Each letter was read once. We paid with a little memory.', ar: 'قُرئ كل حرف مرة واحدة، ودفعنا الثمن بقليل من الذاكرة.' } },
      ],
    },
    { type: 'heading', text: { en: 'How fast is it?', ar: 'كم سرعته؟' } },
    { type: 'text', text: { en: 'Interviewers like to ask what happens if the input gets ten times larger. If the work also gets ten times larger, people write **O(n)**. If you go through everything for every item, it gets a hundred times larger: **O(n²)**. A loop inside a loop is often a sign of that.', ar: 'يحب من يجرون المقابلات أن يسألوا ماذا يحدث إذا كبرت المدخلات عشر مرات. إذا كبر العمل عشر مرات أيضًا كتبنا **O(n)**. وإذا كنت تمر على كل شيء من أجل كل عنصر كبر مئة مرة: **O(n²)**. وحلقة داخل حلقة علامة على ذلك غالبًا.' } },
    { type: 'heading', text: { en: 'When you are stuck', ar: 'حين تتعثر' } },
    {
      type: 'list',
      items: {
        en: ['Say what you are thinking: "I know how to do it with two loops. I am looking for a way with one."', 'Go back to the example, and do it by hand very slowly.', 'Solve a smaller problem first.', 'Take the hint if somebody offers one. Using help well is part of the job.'],
        ar: ['قل ما تفكر فيه: «أعرف كيف أفعلها بحلقتين وأبحث عن طريقة بحلقة واحدة».', 'عد إلى المثال وحله بيدك ببطء شديد.', 'حل مسألة أصغر أولًا.', 'اقبل التلميح إذا قدمه أحد. حسن استخدام المساعدة جزء من العمل.'],
      },
    },
    { type: 'note', text: { en: 'Ask before the interview which tools are allowed, such as documentation or an AI assistant. And practise with a friend: being watched feels strange the first time, and normal the fifth.', ar: 'اسأل قبل المقابلة عن الأدوات المسموح بها مثل التوثيق أو مساعد ذكاء اصطناعي. وتدرّب مع صديق: يبدو أن يراقبك أحد غريبًا في المرة الأولى وعاديًا في الخامسة.' } },
  ],
  exercise: {
    type: 'code',
    task: { en: 'A gift card has to be used up completely, with exactly two things. Write `findPair(prices, amount)`. Explain every step out loud, as if somebody were sitting next to you.', ar: 'يجب استهلاك بطاقة هدايا بالكامل بشراء شيئين بالضبط. اكتب `findPair(prices, amount)`. اشرح كل خطوة بصوت مسموع كأن شخصًا يجلس بجانبك.' },
    steps: {
      en: ['Give back an array with the two prices that make exactly `amount`. The order doesn’t matter.', 'If there are none, give back `null`.', 'The same thing can’t be bought twice. But two things may have the same price.', 'First make it work. Then make it read the list only once or twice, not once for every price.'],
      ar: ['أعد مصفوفة فيها السعران اللذان مجموعهما `amount` بالضبط. الترتيب لا يهم.', 'إن لم يوجدا فأعد `null`.', 'لا يمكن شراء الشيء نفسه مرتين. لكن قد يكون لشيئين السعر نفسه.', 'اجعلها تعمل أولًا. ثم اجعلها تقرأ القائمة مرة أو مرتين لا مرة لكل سعر.'],
    },
    starter: 'function findPair(prices, amount) {\n\n}\n\nconsole.log(findPair([40, 15, 60, 25], 85));\nconsole.log(findPair([50, 20], 100));\nconsole.log(findPair([50, 20, 50], 100));\n',
    solution: 'function findPair(prices, amount) {\n  const seen = new Set();\n  for (const price of prices) {\n    // Did the other half come by earlier?\n    const other = amount - price;\n    if (seen.has(other)) return [other, price];\n    seen.add(price);\n  }\n  return null;\n}\n\nconsole.log(findPair([40, 15, 60, 25], 85));\nconsole.log(findPair([50, 20], 100));\nconsole.log(findPair([50, 20, 50], 100));\n',
    checks: [
      { label: { en: 'It finds the two prices', ar: 'تجد السعرين' }, probe: '[findPair([40, 15, 60, 25], 85), findPair([5, 90, 10, 30], 40), findPair([0, 70, 30], 30)]', test: ({ value }) => JSON.stringify((value as number[][] | undefined)?.map((pair) => pair && [...pair].sort((a, b) => a - b))) === '[[25,60],[10,30],[0,30]]' },
      { label: { en: 'It gives back `null` if there are none', ar: 'تعيد `null` إن لم يوجدا' }, probe: '[findPair([10, 20], 100), findPair([], 5), findPair([5], 5)].map((pair) => pair === null)', test: ({ value }) => JSON.stringify(value) === '[true,true,true]' },
      { label: { en: 'It never takes the same thing twice, but accepts equal prices', ar: 'لا تأخذ الشيء نفسه مرتين لكنها تقبل الأسعار المتساوية' }, probe: '[findPair([50, 20], 100) === null, findPair([50, 20, 50], 100)]', test: ({ value }) => Array.isArray(value) && value[0] === true && JSON.stringify(value[1]) === '[50,50]' },
      {
        label: { en: 'With 1000 prices, it reads each one only a few times', ar: 'مع 1000 سعر تقرأ كل سعر مرات قليلة فقط' },
        probe: '(() => { let reads = 0; const list = new Proxy(Array.from({ length: 1000 }, (_, i) => i * 2), { get: (all, key) => { reads += 1; return all[key]; } }); return [findPair(list, 1) === null, reads]; })()',
        test: ({ value }) => Array.isArray(value) && value[0] === true && value[1] >= 1000 && value[1] <= 12000,
      },
    ],
  },
  quiz: [
    {
      text: { en: 'You get a problem and know the answer at once. What do you do first?', ar: 'تُعطى مسألة وتعرف الجواب فورًا. ماذا تفعل أولًا؟' },
      options: [
        { text: { en: 'Type it as fast as you can', ar: 'أكتبه بأسرع ما يمكن' }, why: { en: 'Nobody sees how you got there, and you may have solved another problem.', ar: 'لا أحد يرى كيف وصلت إليه، وربما حللت مسألة أخرى.' } },
        { text: { en: 'Say it in your own words and ask about the edges', ar: 'أعيد صياغتها بكلماتي وأسأل عن الحالات الحدية' }, correct: true, why: { en: 'Right. It takes a minute and avoids most mistakes.', ar: 'صحيح. يستغرق ذلك دقيقة ويجنبك معظم الأخطاء.' } },
        { text: { en: 'Say that it is easy', ar: 'أقول إنها سهلة' }, why: { en: 'It doesn’t help you, and it may turn out not to be.', ar: 'هذا لا يفيدك وقد يتبين أنها ليست كذلك.' } },
      ],
    },
    {
      text: { en: 'For each of 1000 customers, a program looks through all 1000 orders. How much work is that?', ar: 'لكل زبون من 1000 زبون يمر البرنامج على كل الطلبات الـ 1000. كم هذا العمل؟' },
      options: [
        { text: { en: 'About 2000 steps', ar: 'نحو 2000 خطوة' }, why: { en: 'That would be going through both lists once.', ar: 'هذا يعني المرور على القائمتين مرة واحدة.' } },
        { text: { en: 'About 1,000,000 steps', ar: 'نحو 1,000,000 خطوة' }, correct: true, why: { en: 'Right, 1000 times 1000. This is O(n²).', ar: 'صحيح، 1000 في 1000. هذا هو O(n²).' } },
        { text: { en: '1000 steps', ar: '1000 خطوة' }, why: { en: 'Only if each customer needed a single step.', ar: 'فقط لو احتاج كل زبون إلى خطوة واحدة.' } },
      ],
    },
    {
      text: { en: 'You have been stuck for three minutes. What is best?', ar: 'أنت عالق منذ ثلاث دقائق. ما الأفضل؟' },
      options: [
        { text: { en: 'Keep quiet, so that nobody notices', ar: 'أصمت حتى لا يلاحظ أحد' }, why: { en: 'They do notice, and now they can’t help you.', ar: 'سيلاحظون، ولن يستطيعوا مساعدتك.' } },
        { text: { en: 'Give up politely', ar: 'أستسلم بأدب' }, why: { en: 'An unfinished solution with good thoughts is worth a lot.', ar: 'حل غير مكتمل بأفكار جيدة يساوي الكثير.' } },
        { text: { en: 'Say what works, what is missing, and what you have tried', ar: 'أقول ما الذي يعمل وما ينقص وما جربته' }, correct: true, why: { en: 'Right. Often the answer comes while you are talking.', ar: 'صحيح. وكثيرًا ما يأتي الجواب وأنت تتكلم.' } },
      ],
    },
  ],
  reading: [
    { title: 'Exercism', source: 'Exercism', url: 'https://exercism.org/tracks/javascript', note: { en: 'Free exercises, and people who comment on your solutions. In English.', ar: 'تمارين مجانية وأناس يعلقون على حلولك. بالإنجليزية.' } },
    { title: 'Map', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map', note: { en: 'Everything a Map can do. In English.', ar: 'كل ما يستطيعه Map. بالإنجليزية.' } },
  ],
} satisfies Lesson;
