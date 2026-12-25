import type { Lesson } from '../types';

export default {
  minutes: 34,
  intro: {
    en: 'A size is small, medium or large. A search finds a person or nobody. A page is loading, ready or broken. TypeScript can say exactly that, and then it makes sure you think of every case.',
    ar: 'المقاس صغير أو متوسط أو كبير. والبحث يجد شخصًا أو لا يجد أحدًا. والصفحة تحمّل أو جاهزة أو معطلة. تستطيع TypeScript قول ذلك بدقة، ثم تتأكد أنك فكرت في كل حالة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'This or that', ar: 'هذا أو ذاك' } },
    { type: 'text', text: { en: 'A vertical bar `|` means "or". `string | null` is text or nothing. Such a type is called a **union**. Before you use the value, you have to find out which of the two you have.', ar: 'الخط العمودي `|` يعني «أو». فالنوع `string | null` نص أو لا شيء. يسمى هذا النوع **اتحادًا (union)**. وقبل استخدام القيمة عليك معرفة أيهما لديك.' } },
    {
      type: 'typed',
      complaints: [18047],
      code: 'function findPhone(name: string): string | null {\n  if (name === "Lina") return "0100 555 210";\n  return null;\n}\n\nconst phone = findPhone("Omar");\nconsole.log(phone.length);',
      caption: { en: 'Put the last line inside `if (phone !== null) { }`. Then click `phone` inside and outside the `if`: its type changes.', ar: 'ضع السطر الأخير داخل `if (phone !== null) { }`. ثم انقر على `phone` داخل `if` وخارجها: نوعه يتغير.' },
    },
    { type: 'text', text: { en: 'What you just saw is called **narrowing**. TypeScript reads your `if` like a person would: after this check it can’t be `null`.', ar: 'ما رأيته الآن يسمى **التضييق (narrowing)**. تقرأ TypeScript عبارة `if` كما يقرؤها إنسان: بعد هذا الفحص لا يمكن أن تكون القيمة `null`.' } },
    { type: 'heading', text: { en: 'Only these words', ar: 'هذه الكلمات فقط' } },
    { type: 'text', text: { en: 'An exact text can be a type too. A union of texts is a menu to choose from, and your editor offers the choices while you type.', ar: 'يمكن للنص المحدد أن يكون نوعًا أيضًا. واتحاد من النصوص قائمةٌ تختار منها، ويعرض محررك الخيارات أثناء الكتابة.' } },
    {
      type: 'typed',
      complaints: [2367, 2345],
      code: 'type Size = "small" | "medium" | "large";\n\nfunction priceOf(size: Size): number {\n  if (size === "small") return 30;\n  if (size === "medum") return 40;\n  return 50;\n}\n\nconsole.log(priceOf("medium"));\nconsole.log(priceOf("huge"));',
      caption: { en: 'Two mistakes, both found without running anything. In JavaScript, a medium coffee would silently cost 50.', ar: 'خطآن، وكلاهما وُجد دون تشغيل شيء. في JavaScript كان سعر القهوة المتوسطة سيصبح 50 بصمت.' },
    },
    { type: 'heading', text: { en: 'Shapes that tell you what they are', ar: 'أشكال تخبرك ما هي' } },
    { type: 'text', text: { en: 'Do you remember the four faces of a page? With separate variables such as `loading`, `error` and `data`, impossible mixtures happen: loading and broken at once. Better describe each face as a shape of its own, with one property that all have. That property is the label on the box.', ar: 'هل تذكر وجوه الصفحة الأربعة؟ مع متغيرات منفصلة مثل `loading` و`error` و`data` تحدث خلطات مستحيلة: تحميل وعطل معًا. الأفضل أن تصف كل وجه بشكل خاص، مع خاصية واحدة مشتركة بينها جميعًا. تلك الخاصية هي الملصق على الصندوق.' } },
    {
      type: 'typed',
      complaints: [2339],
      code: 'type Page =\n  | { state: "loading" }\n  | { state: "ready"; items: string[] }\n  | { state: "failed"; message: string };\n\nfunction textOf(page: Page): string {\n  if (page.state === "loading") return "One moment…";\n  if (page.state === "failed") return page.items.join(", ");\n  return page.items.join(", ");\n}\n\nconsole.log(textOf({ state: "ready", items: ["Lamp", "Desk"] }));\nconsole.log(textOf({ state: "failed", message: "No connection" }));',
      caption: { en: 'After checking `state`, TypeScript knows which other properties exist. Repair line 8 so that it shows the message.', ar: 'بعد فحص `state` تعرف TypeScript الخصائص الأخرى الموجودة. أصلح السطر 8 ليعرض الرسالة.' },
    },
    { type: 'heading', text: { en: 'Forget nothing', ar: 'لا تنسَ شيئًا' } },
    { type: 'text', text: { en: 'If a function promises a result and one case has no answer, TypeScript notices. So when somebody adds a new case months later, every place that has to deal with it lights up.', ar: 'إذا وعدت دالة بنتيجة وبقيت حالة بلا جواب فإن TypeScript تلاحظ ذلك. وهكذا حين يضيف أحدهم حالة جديدة بعد أشهر، يضيء كل مكان عليه التعامل معها.' } },
    {
      type: 'typed',
      complaints: [2366],
      code: 'type Light = "red" | "yellow" | "green";\n\nfunction advice(light: Light): string {\n  switch (light) {\n    case "red":\n      return "Stop";\n    case "green":\n      return "Go";\n  }\n}\n\nconsole.log(advice("red"));',
      caption: { en: 'Add the missing case.', ar: 'أضف الحالة الناقصة.' },
    },
    { type: 'note', text: { en: 'You may also meet `any`. It means "anything goes" and turns the checks off for that value. If you really don’t know a type, use `unknown`: it also accepts everything, but makes you check before you use it.', ar: 'قد تقابل أيضًا `any`. تعني «كل شيء مسموح» وتوقف الفحص لتلك القيمة. إذا كنت لا تعرف النوع حقًا فاستخدم `unknown`: تقبل كل شيء أيضًا، لكنها تلزمك بالفحص قبل الاستخدام.' } },
  ],
  exercise: {
    type: 'typed',
    task: { en: 'A parcel is waiting, on its way, or delivered. Describe these cases, so that no parcel can be in an impossible state.', ar: 'الطرد ينتظر أو في الطريق أو سُلّم. صف هذه الحالات حتى لا يكون أي طرد في حالة مستحيلة.' },
    steps: {
      en: ['Create the type `Parcel` from three shapes. `state` is `"waiting"`, `"moving"` or `"delivered"`. A moving parcel also has a `city` (text), a delivered one has `signedBy` (text or `null`).', 'Write `track(parcel)`. It returns `Waiting for pickup`, `Now in Giza`, `Signed by Lina`, or `Left at the door` if nobody signed.'],
      ar: ['أنشئ النوع `Parcel` من ثلاثة أشكال. تكون `state` إما `"waiting"` أو `"moving"` أو `"delivered"`. للطرد المتحرك أيضًا `city` (نص)، وللمسلَّم `signedBy` (نص أو `null`).', 'اكتب `track(parcel)`. تعيد `Waiting for pickup` أو `Now in Giza` أو `Signed by Lina`، أو `Left at the door` إذا لم يوقّع أحد.'],
    },
    starter: '// 1\n\n// 2\n\nconsole.log(track({ state: "waiting" }));\nconsole.log(track({ state: "moving", city: "Giza" }));\nconsole.log(track({ state: "delivered", signedBy: "Lina" }));\nconsole.log(track({ state: "delivered", signedBy: null }));\n',
    solution: 'type Parcel =\n  | { state: "waiting" }\n  | { state: "moving"; city: string }\n  | { state: "delivered"; signedBy: string | null };\n\nfunction track(parcel: Parcel): string {\n  switch (parcel.state) {\n    case "waiting":\n      return "Waiting for pickup";\n    case "moving":\n      return `Now in ${parcel.city}`;\n    case "delivered":\n      return parcel.signedBy === null ? "Left at the door" : `Signed by ${parcel.signedBy}`;\n  }\n}\n\nconsole.log(track({ state: "waiting" }));\nconsole.log(track({ state: "moving", city: "Giza" }));\nconsole.log(track({ state: "delivered", signedBy: "Lina" }));\nconsole.log(track({ state: "delivered", signedBy: null }));\n',
    checks: [
      {
        label: { en: '`Parcel` accepts the three cases, and nothing else', ar: 'يقبل `Parcel` الحالات الثلاث ولا شيء غيرها' },
        allows: ['const a: Parcel = { state: "waiting" };', 'const a: Parcel = { state: "moving", city: "Giza" };', 'const a: Parcel = { state: "delivered", signedBy: null };', 'const a: Parcel = { state: "delivered", signedBy: "Lina" };'],
        refuses: ['const a: Parcel = { state: "lost" };', 'const a: Parcel = { state: "moving", city: 5 };', 'const a: Parcel = { state: "delivered", signedBy: 5 };'],
      },
      {
        label: { en: 'Impossible mixtures are refused, such as a moving parcel without a city', ar: 'تُرفض الخلطات المستحيلة، مثل طرد متحرك بلا مدينة' },
        allows: ['const a: Parcel = { state: "waiting" };'],
        refuses: ['const a: Parcel = { state: "moving" };', 'const a: Parcel = { state: "delivered" };', 'const a: Parcel = { state: "waiting", city: "Giza" };'],
      },
      { label: { en: '`track` gives the right text for each case', ar: 'تعيد `track` النص الصحيح لكل حالة' }, probe: '[track({ state: "waiting" }), track({ state: "moving", city: "Luxor" }), track({ state: "delivered", signedBy: "Omar" }), track({ state: "delivered", signedBy: null })]', test: ({ value }) => JSON.stringify(value) === '["Waiting for pickup","Now in Luxor","Signed by Omar","Left at the door"]', allows: ['const a: string = track({ state: "waiting" });'], refuses: ['track("waiting");'] },
    ],
  },
  quiz: [
    {
      text: { en: 'What can you put into `let answer: "yes" | "no"`?', ar: 'ماذا تستطيع أن تضع في `let answer: "yes" | "no"`؟' },
      options: [
        { text: { en: 'Any text', ar: 'أي نص' }, why: { en: 'That would be `string`.', ar: 'ذلك هو `string`.' } },
        { text: { en: '`true` or `false`', ar: '`true` أو `false`' }, why: { en: 'Those are booleans, not these two texts.', ar: 'هاتان قيمتان منطقيتان وليستا هذين النصين.' } },
        { text: { en: 'Only the text yes or the text no', ar: 'النص yes أو النص no فقط' }, correct: true, why: { en: 'Right. Even "Yes" with a capital letter is refused.', ar: 'صحيح. حتى "Yes" بحرف كبير مرفوضة.' } },
      ],
    },
    {
      text: { en: '`value` is `string | number`. How can you use `toUpperCase()`?', ar: 'نوع `value` هو `string | number`. كيف تستخدم `toUpperCase()`؟' },
      options: [
        { text: { en: 'After `if (typeof value === "string")`', ar: 'بعد `if (typeof value === "string")`' }, correct: true, why: { en: 'Right. Inside the `if` it can only be text.', ar: 'صحيح. داخل `if` لا يمكن أن تكون إلا نصًا.' } },
        { text: { en: 'Directly, TypeScript picks the right one', ar: 'مباشرة، وتختار TypeScript المناسب' }, why: { en: 'Numbers don’t have this method, so it is refused.', ar: 'لا تملك الأعداد هذه الدالة لذلك يُرفض ذلك.' } },
        { text: { en: 'Never', ar: 'لا يمكن أبدًا' }, why: { en: 'It works once you have checked.', ar: 'يمكن ذلك بعد الفحص.' } },
      ],
    },
    {
      text: { en: 'Why is `{ state: "failed"; message: string }` better than separate `isLoading` and `error` variables?', ar: 'لماذا `{ state: "failed"; message: string }` أفضل من متغيرين منفصلين `isLoading` و`error`؟' },
      options: [
        { text: { en: 'It is faster in the browser', ar: 'أسرع في المتصفح' }, why: { en: 'You won’t notice a difference in speed.', ar: 'لن تلاحظ فرقًا في السرعة.' } },
        { text: { en: 'Impossible combinations can’t be written at all', ar: 'لا يمكن كتابة التركيبات المستحيلة أصلًا' }, correct: true, why: { en: 'Right. What can’t exist can’t break.', ar: 'صحيح. ما لا يمكن أن يوجد لا يمكن أن يتعطل.' } },
        { text: { en: 'The page needs no error message anymore', ar: 'لم تعد الصفحة بحاجة إلى رسالة خطأ' }, why: { en: 'It still does. Now you just can’t forget it.', ar: 'ما زالت تحتاجها، لكنك الآن لن تنساها.' } },
      ],
    },
  ],
  reading: [
    { title: 'Narrowing', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html', note: { en: 'All the checks TypeScript understands. In English.', ar: 'كل طرق الفحص التي تفهمها TypeScript. بالإنجليزية.' } },
    { title: 'switch', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch', note: { en: 'How switch works in JavaScript. In English.', ar: 'كيف تعمل switch في JavaScript. بالإنجليزية.' } },
  ],
} satisfies Lesson;
