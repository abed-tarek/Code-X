import type { Lesson } from '../types';

export default {
  minutes: 16,
  intro: {
    en: 'Beginners see red text and feel they have failed. Professionals see the same text and feel relieved, because the computer has just told them where to look. This lesson teaches you to read it their way.',
    ar: 'يرى المبتدئ النص الأحمر فيشعر بأنه فشل. ويرى المحترف النص نفسه فيرتاح، لأن الحاسوب أخبره للتو أين ينظر. هذا الدرس يعلّمك أن تقرأه بطريقة المحترفين.',
  },
  blocks: [
    { type: 'heading', text: { en: 'An error is information', ar: 'الخطأ معلومة' } },
    {
      type: 'text',
      text: {
        en: 'Everybody gets errors, all day long, after twenty years too. The hard bugs are the ones without a message. When you do get one, it answers three questions: **what** went wrong, **where** it was noticed, and often **which name or sign** caused it.',
        ar: 'الجميع يواجه الأخطاء طوال اليوم، حتى بعد عشرين سنة من الخبرة. والأخطاء الصعبة هي التي بلا رسالة. أما الرسالة فتجيب عن ثلاثة أسئلة: **ماذا** حدث، و**أين** لوحظ، وغالبًا **أي اسم أو علامة** سبّبه.',
      },
    },
    { type: 'heading', text: { en: 'Take one apart', ar: 'فكّك رسالة' } },
    {
      type: 'text',
      text: {
        en: 'This error comes from a small JavaScript program. You don’t need to know JavaScript to read it. Press each part.',
        ar: 'هذا الخطأ من برنامج JavaScript صغير. لا تحتاج إلى معرفة JavaScript لقراءته. اضغط على كل جزء.',
      },
    },
    { type: 'figure', figure: 'error' },
    { type: 'text', text: { en: 'Now open `cart.js`, go to line 12, and the mistake is easy to see:', ar: 'افتح الآن `cart.js` واذهب إلى السطر 12، فيسهل عليك رؤية الخطأ:' } },
    { type: 'code', language: 'javascript', code: 'console.log(totl);', caption: { en: 'Line 12 of cart.js. The name should be total.', ar: 'السطر 12 من cart.js. الاسم الصحيح هو total.' } },
    { type: 'heading', text: { en: 'The steps to follow every time', ar: 'خطوات تتبعها كل مرة' } },
    {
      type: 'list',
      items: {
        en: [
          '**Read the whole message, slowly.** Most people skip this. Say it in your own words.',
          '**Start with the first error.** One mistake can cause ten messages. Fix the first, run again, and the others often disappear.',
          '**Go to the file and the line.** Then compare the code with the message.',
          '**Nothing wrong there? Look above it.** The computer reports where it got stuck, and the cause can be earlier.',
          '**Change one thing, then run it again.** If you change five things, you won’t know which one helped.',
        ],
        ar: [
          '**اقرأ الرسالة كاملة وببطء.** معظم الناس يتجاوزون هذه الخطوة. ثم قلها بكلماتك.',
          '**ابدأ بأول خطأ.** خطأ واحد قد يسبب عشر رسائل. أصلح الأول وشغّل من جديد، فتختفي البقية غالبًا.',
          '**اذهب إلى الملف والسطر.** ثم قارن الشيفرة بالرسالة.',
          '**لا ترى خطأ هناك؟ انظر إلى ما قبله.** الحاسوب يذكر المكان الذي تعثّر فيه، وقد يكون السبب أسبق.',
          '**غيّر شيئًا واحدًا ثم شغّل من جديد.** لو غيّرت خمسة أشياء فلن تعرف أيها أفاد.',
        ],
      },
    },
    { type: 'heading', text: { en: 'Three kinds you will meet often', ar: 'ثلاثة أنواع ستقابلها كثيرًا' } },
    {
      type: 'list',
      items: {
        en: [
          '`SyntaxError`: the computer can’t read the code. Usually a bracket, comma or quote is missing.',
          '`ReferenceError`: the code uses a name that doesn’t exist. Usually a spelling mistake.',
          '`TypeError`: the code tries to do something with a value that can’t do it. Often the value is `undefined`, which means "there is nothing here".',
        ],
        ar: [
          '`SyntaxError`: لا يستطيع الحاسوب قراءة الشيفرة. غالبًا ينقصها قوس أو فاصلة أو علامة تنصيص.',
          '`ReferenceError`: تستخدم الشيفرة اسمًا غير موجود. غالبًا خطأ إملائي.',
          '`TypeError`: تحاول الشيفرة فعل شيء بقيمة لا تقبله. وغالبًا تكون القيمة `undefined`، أي «لا يوجد شيء هنا».',
        ],
      },
    },
    { type: 'heading', text: { en: 'Where web pages hide their errors', ar: 'أين تخفي صفحات الويب أخطاءها' } },
    {
      type: 'text',
      text: {
        en: 'A web page doesn’t show its errors to visitors. To see them, open the browser’s developer tools: press `F12`, or right-click the page and choose **Inspect**. Then choose the **Console** tab. Keep it open whenever you work on a page.',
        ar: 'لا تعرض صفحة الويب أخطاءها للزوار. لتراها افتح أدوات المطور في المتصفح: اضغط `F12`، أو اضغط على الصفحة بالزر الأيمن واختر **Inspect**. ثم اختر تبويب **Console**. وأبقِه مفتوحًا كلما عملت على صفحة.',
      },
    },
  ],
  exercise: {
    type: 'mistake',
    task: { en: 'Read each message, then press the line that has to be fixed. It is not always the line in the message.', ar: 'اقرأ كل رسالة ثم اضغط على السطر الذي يجب إصلاحه. ليس دائمًا السطر المذكور في الرسالة.' },
    rounds: [
      {
        error: 'Uncaught ReferenceError: pirce is not defined at shop.js:3:13',
        code: ['const price = 20;', 'const tax = 2;', 'console.log(pirce + tax);'],
        line: 3,
        hint: { en: 'Which name does the message complain about? Look for exactly those letters.', ar: 'ما الاسم الذي تشتكي منه الرسالة؟ ابحث عن الحروف نفسها تمامًا.' },
        why: { en: 'Right. Line 1 creates `price`, but line 3 asks for `pirce`.', ar: 'صحيح. السطر 1 ينشئ `price` لكن السطر 3 يطلب `pirce`.' },
      },
      {
        error: "Uncaught SyntaxError: Unexpected identifier 'console' at colors.js:2:1",
        code: ['const colors = ["red", "blue"', 'console.log(colors);'],
        line: 1,
        hint: { en: 'Line 2 is fine on its own. The computer was still waiting for something from the line before.', ar: 'السطر 2 سليم وحده. كان الحاسوب ما زال ينتظر شيئًا من السطر السابق.' },
        why: { en: 'Right. The list opens with `[` and never closes. The computer only noticed on line 2, when the next thing made no sense.', ar: 'صحيح. تبدأ القائمة بالقوس `[` ولا تُغلق. ولم يلاحظ الحاسوب ذلك إلا في السطر 2 حين لم يعد لما يليه معنى.' },
      },
      {
        error: "Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase') at hello.js:3:19",
        code: ['const student = { name: "Omar" };', 'const shown = student.nmae;', 'console.log(shown.toUpperCase());'],
        line: 2,
        hint: { en: 'The message says there was nothing in `shown` on line 3. Follow it back: where does `shown` get its value, and is that name spelled right?', ar: 'تقول الرسالة إن `shown` كان فارغًا في السطر 3. تتبّعه إلى الوراء: من أين يأخذ `shown` قيمته، وهل كُتب الاسم هناك صحيحًا؟' },
        why: { en: 'Right. The student has a `name`, but line 2 asks for `nmae` and gets nothing. Line 3 is only where it came to light.', ar: 'صحيح. لدى الطالب `name` لكن السطر 2 يطلب `nmae` فلا يحصل على شيء. أما السطر 3 فهو فقط حيث ظهرت المشكلة.' },
      },
    ],
  },
  quiz: [
    {
      text: { en: 'You run your program and get twelve errors. Where do you start?', ar: 'شغّلت برنامجك فظهر اثنا عشر خطأ. من أين تبدأ؟' },
      options: [
        { text: { en: 'With the last one', ar: 'من الأخير' }, why: { en: 'The later ones are often only results of an earlier one.', ar: 'الأخطاء المتأخرة غالبًا مجرد نتائج لخطأ سابق.' } },
        { text: { en: 'By deleting the program and starting over', ar: 'أحذف البرنامج وأبدأ من جديد' }, why: { en: 'There is probably one small mistake. Fixing it is much faster.', ar: 'الأرجح أنه خطأ صغير واحد، وإصلاحه أسرع بكثير.' } },
        { text: { en: 'With the first one', ar: 'من الأول' }, correct: true, why: { en: 'Right. Fix it and run again. Many of the others may be gone.', ar: 'صحيح. أصلحه وشغّل من جديد، فقد يختفي كثير من البقية.' } },
      ],
    },
    {
      text: { en: 'The message says line 8, but line 8 looks perfect. What now?', ar: 'تذكر الرسالة السطر 8، لكنه يبدو سليمًا تمامًا. ماذا الآن؟' },
      options: [
        { text: { en: 'Look at the lines before it', ar: 'أنظر إلى الأسطر التي قبله' }, correct: true, why: { en: 'Right. Something above it may be missing its closing sign or have a wrong value.', ar: 'صحيح. ربما ينقص شيءٌ قبله علامةَ إغلاق أو يحمل قيمة خاطئة.' } },
        { text: { en: 'Ignore the message', ar: 'أتجاهل الرسالة' }, why: { en: 'The message is still true. It tells you where the computer got stuck.', ar: 'الرسالة ما زالت صحيحة، فهي تخبرك أين تعثّر الحاسوب.' } },
        { text: { en: 'Delete line 8', ar: 'أحذف السطر 8' }, why: { en: 'That hides the sign, not the problem.', ar: 'هذا يخفي العَرَض لا المشكلة.' } },
      ],
    },
    {
      text: { en: 'What does `undefined` tell you?', ar: 'بماذا تخبرك كلمة `undefined`؟' },
      options: [
        { text: { en: 'The computer is out of memory', ar: 'امتلأت ذاكرة الحاسوب' }, why: { en: 'It has nothing to do with the computer’s memory.', ar: 'لا علاقة لها بذاكرة الحاسوب.' } },
        { text: { en: 'There is no value here', ar: 'لا توجد قيمة هنا' }, correct: true, why: { en: 'Right. So ask where the value should have come from.', ar: 'صحيح. فاسأل من أين كان يجب أن تأتي القيمة.' } },
        { text: { en: 'The internet is not connected', ar: 'لا يوجد اتصال بالإنترنت' }, why: { en: 'A lost connection has its own messages.', ar: 'لانقطاع الاتصال رسائله الخاصة.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'What went wrong? Troubleshooting JavaScript',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong',
      note: { en: 'Fix a broken game step by step. Come back to it after the programming stage. In English.', ar: 'أصلح لعبة معطلة خطوة بخطوة. عُد إليه بعد مرحلة البرمجة. بالإنجليزية.' },
    },
    {
      title: 'JavaScript error reference',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors',
      note: { en: 'Look up any JavaScript message here to see what it means. In English.', ar: 'ابحث هنا عن أي رسالة من JavaScript لتعرف معناها. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
