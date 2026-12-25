import type { Lesson } from '../types';

const ages = [3, 6, 17, 18, 40];
const price = (age: number) => (age < 6 ? 'Free' : age < 18 ? 'Half price' : 'Full price');

export default {
  minutes: 24,
  intro: {
    en: 'So far your programs did the same thing every time. Now they will start to decide: show the menu or ask for a password, let the player continue or end the game.',
    ar: 'حتى الآن تفعل برامجك الشيء نفسه كل مرة. الآن ستبدأ باتخاذ القرارات: هل تعرض القائمة أم تطلب كلمة المرور؟ هل يكمل اللاعب أم تنتهي اللعبة؟',
  },
  blocks: [
    { type: 'heading', text: { en: 'If this, then that', ar: 'إذا حدث هذا فافعل ذاك' } },
    {
      type: 'text',
      text: {
        en: 'You make decisions like this all day: **if** it rains, take an umbrella, **else** leave it at home. In JavaScript the question goes in round brackets, and what to do goes in curly ones.',
        ar: 'تتخذ قرارات كهذه طوال اليوم: **إذا** أمطرت خذ مظلة، **وإلا** اتركها في البيت. في JavaScript يوضع السؤال بين قوسين مستديرين، وما يجب فعله بين قوسين معقوفين.',
      },
    },
    { type: 'play', code: 'const isRaining = true;\n\nif (isRaining) {\n  console.log("Take an umbrella");\n} else {\n  console.log("Leave it at home");\n}', caption: { en: 'Change `true` to `false` and run it again.', ar: 'غيّر `true` إلى `false` وشغّله من جديد.' } },
    { type: 'heading', text: { en: 'More than two ways', ar: 'أكثر من طريقين' } },
    { type: 'text', text: { en: 'With `else if` you can ask one question after another. The computer goes from top to bottom and takes the **first** one that is true. It skips the rest.', ar: 'باستخدام `else if` تطرح سؤالًا بعد آخر. يمر الحاسوب من أعلى إلى أسفل ويأخذ **أول** إجابة صحيحة، ويتجاوز البقية.' } },
    {
      type: 'trace',
      code: 'const degrees = 24;\n\nif (degrees > 30) {\n  console.log("Hot");\n} else if (degrees > 20) {\n  console.log("Nice");\n} else {\n  console.log("Cold");\n}\nconsole.log("Have a good day");',
      steps: [
        { line: 1, set: { degrees: '24' }, note: { en: 'We start with 24 degrees.', ar: 'نبدأ بـ 24 درجة.' } },
        { line: 3, note: { en: 'Is 24 more than 30? No, this is `false`. The computer skips line 4.', ar: 'هل 24 أكبر من 30؟ لا، الإجابة `false`. يتجاوز الحاسوب السطر 4.' } },
        { line: 5, note: { en: 'Is 24 more than 20? Yes, this is `true`. It goes in.', ar: 'هل 24 أكبر من 20؟ نعم، الإجابة `true`، فيدخل.' } },
        { line: 6, out: ['Nice'], note: { en: 'This line runs. After it, the whole `if` is finished.', ar: 'يُنفذ هذا السطر، وبعده ينتهي `if` كله.' } },
        { line: 10, out: ['Have a good day'], note: { en: 'This line stands outside all the brackets, so it always runs.', ar: 'هذا السطر خارج كل الأقواس، لذلك يُنفذ دائمًا.' } },
      ],
    },
    {
      type: 'note',
      text: {
        en: 'The order matters. If the question `degrees > 20` came first, 35 degrees would be "Nice" too, and nobody would ever see "Hot".',
        ar: 'الترتيب مهم. لو جاء السؤال `degrees > 20` أولًا لأصبحت 35 درجة «Nice» أيضًا، ولن يرى أحد «Hot» أبدًا.',
      },
    },
    { type: 'heading', text: { en: 'Combine questions', ar: 'اجمع بين الأسئلة' } },
    {
      type: 'list',
      items: {
        en: ['`&&` means **and**: both must be true.', '`||` means **or**: one is enough.', '`!` means **not**: it turns true into false, and false into true.'],
        ar: ['`&&` تعني **و**: يجب أن يكون الاثنان صحيحين.', '`||` تعني **أو**: يكفي واحد منهما.', '`!` تعني **ليس**: تقلب true إلى false والعكس.'],
      },
    },
    { type: 'play', code: 'const age = 20;\nconst hasTicket = true;\nconst isBanned = false;\n\nif (age >= 18 && hasTicket && !isBanned) {\n  console.log("Welcome in");\n} else {\n  console.log("Sorry");\n}', caption: { en: 'Change one value at a time. How many ways are there to be turned away?', ar: 'غيّر قيمة واحدة كل مرة. كم طريقة تؤدي إلى الرفض؟' } },
    { type: 'heading', text: { en: 'Test the edges', ar: 'اختبر الحدود' } },
    {
      type: 'text',
      text: {
        en: 'Most mistakes in conditions happen right at the border. "Under 18" means that 17 is in and 18 is out. Whenever you write a condition, try the number just before the border and the border itself.',
        ar: 'تقع معظم أخطاء الشروط عند الحد تمامًا. «أقل من 18» تعني أن 17 داخل و18 خارج. كلما كتبت شرطًا فجرّب الرقم الذي قبل الحد مباشرة، ثم الحد نفسه.',
      },
    },
  ],
  exercise: {
    type: 'code',
    task: {
      en: 'Print the right ticket for a museum. Under 6 is `Free`, from 6 to 17 is `Half price`, and from 18 on it is `Full price`. We will try your program with several ages.',
      ar: 'اطبع التذكرة المناسبة لمتحف. أقل من 6 سنوات `Free`، ومن 6 إلى 17 `Half price`، ومن 18 فأكثر `Full price`. سنجرّب برنامجك بعدة أعمار.',
    },
    starter: 'const age = 10;\n\nif (age < 6) {\n\n}\n',
    vary: { name: 'age', values: ages },
    solution: 'const age = 10;\n\nif (age < 6) {\n  console.log("Free");\n} else if (age < 18) {\n  console.log("Half price");\n} else {\n  console.log("Full price");\n}',
    checks: [
      { label: { en: 'A child of 3 gets in free', ar: 'طفل عمره 3 سنوات يدخل مجانًا' }, test: ({ others }) => others[0]?.join() === price(ages[0]) },
      { label: { en: 'Ages 6 and 17 pay half', ar: 'من عمره 6 أو 17 يدفع النصف' }, test: ({ others }) => [1, 2].every((i) => others[i]?.join() === price(ages[i])) },
      { label: { en: 'Ages 18 and 40 pay the full price', ar: 'من عمره 18 أو 40 يدفع السعر الكامل' }, test: ({ others }) => [3, 4].every((i) => others[i]?.join() === price(ages[i])) },
    ],
  },
  quiz: [
    {
      text: { en: 'What does this print when `points` is 95? `if (points > 50) { log("Good") } else if (points > 90) { log("Great") }`', ar: 'ماذا يطبع هذا حين تكون `points` بقيمة 95؟ `if (points > 50) { log("Good") } else if (points > 90) { log("Great") }`' },
      options: [
        { text: { en: 'Good', ar: 'Good' }, correct: true, why: { en: 'Right. The first true answer wins. To fix it, ask about 90 first.', ar: 'صحيح. أول إجابة صحيحة هي التي تُنفذ. ولإصلاحه اسأل عن 90 أولًا.' } },
        { text: { en: 'Great', ar: 'Great' }, why: { en: '95 is more than 90, but the computer never gets to that question.', ar: 'صحيح أن 95 أكبر من 90، لكن الحاسوب لا يصل إلى ذلك السؤال.' } },
        { text: { en: 'Both', ar: 'كلتيهما' }, why: { en: 'With `else if`, only one of them can run.', ar: 'مع `else if` تُنفذ واحدة فقط.' } },
      ],
    },
    {
      text: { en: 'You want to let in people who have a ticket **or** are members. What do you write?', ar: 'تريد إدخال من لديه تذكرة **أو** من هو عضو. ماذا تكتب؟' },
      options: [
        { text: { en: '`hasTicket && isMember`', ar: '`hasTicket && isMember`' }, why: { en: 'This asks for both at once.', ar: 'هذا يطلب الاثنين معًا.' } },
        { text: { en: '`!hasTicket`', ar: '`!hasTicket`' }, why: { en: 'This lets in only people without a ticket.', ar: 'هذا يُدخل فقط من ليست لديه تذكرة.' } },
        { text: { en: '`hasTicket || isMember`', ar: '`hasTicket || isMember`' }, correct: true, why: { en: 'Right. One of the two is enough.', ar: 'صحيح. يكفي واحد من الاثنين.' } },
      ],
    },
    {
      text: { en: 'The rule is "at least 18". Which ages do you test first?', ar: 'القاعدة هي «18 على الأقل». أي عمرين تختبر أولًا؟' },
      options: [
        { text: { en: '5 and 60', ar: '5 و60' }, why: { en: 'Those will probably work even if the border is wrong.', ar: 'سينجح هذان على الأرجح حتى لو كان الحد خاطئًا.' } },
        { text: { en: '17 and 18', ar: '17 و18' }, correct: true, why: { en: 'Right. Mixing up `>` and `>=` shows up exactly here.', ar: 'صحيح. الخلط بين `>` و`>=` يظهر هنا بالضبط.' } },
        { text: { en: '18 and 19', ar: '18 و19' }, why: { en: 'Both should be let in, so you never test the "no".', ar: 'كلاهما مسموح له، فلا تختبر حالة الرفض أبدًا.' } },
      ],
    },
  ],
  reading: [
    { title: 'التفريع الشرطي', source: 'javascript.info', url: 'https://ar.javascript.info/ifelse', note: { en: 'Conditions, and a shorter way to write them. In Arabic.', ar: 'الشروط وطريقة أقصر لكتابتها، بالعربية.' } },
    { title: 'Making decisions in your code: conditionals', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals', note: { en: 'With examples on real pages. In English.', ar: 'مع أمثلة على صفحات حقيقية. بالإنجليزية.' } },
  ],
} satisfies Lesson;
