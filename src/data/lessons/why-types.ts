import type { Lesson } from '../types';

export default {
  minutes: 28,
  intro: {
    en: 'JavaScript lets you hand any value to any function and waits until a visitor runs into the mistake. TypeScript reads your code first and tells you while you are still typing.',
    ar: 'تسمح لك JavaScript بتمرير أي قيمة إلى أي دالة، ثم تنتظر حتى يقع الزائر في الخطأ. أما TypeScript فتقرأ شيفرتك أولًا وتخبرك وأنت ما زلت تكتب.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A mistake that nobody notices', ar: 'خطأ لا يلاحظه أحد' } },
    { type: 'text', text: { en: 'A form gives you text, even if the visitor typed digits. Run this and look at the total.', ar: 'يعطيك النموذج نصًا حتى لو كتب الزائر أرقامًا. شغّل هذا المثال وانظر إلى المجموع.' } },
    { type: 'play', code: 'function withDelivery(price, delivery) {\n  return price + delivery;\n}\n\nconst typed = "200"; // from a form\nconsole.log(withDelivery(typed, 30));', caption: { en: 'No error appears. The customer simply gets a bill for 20030.', ar: 'لا يظهر أي خطأ. لكن العميل يحصل على فاتورة بقيمة 20030.' } },
    { type: 'heading', text: { en: 'The same code with types', ar: 'الشيفرة نفسها مع الأنواع' } },
    { type: 'text', text: { en: '**TypeScript** is JavaScript with one addition: after a colon you can write what kind of value belongs there. Everything you have learned stays the same.', ar: '**TypeScript** هي JavaScript مع إضافة واحدة: بعد النقطتين تكتب نوع القيمة التي تنتمي إلى هذا المكان. وكل ما تعلمته يبقى كما هو.' } },
    {
      type: 'typed',
      complaints: [2345],
      code: 'function withDelivery(price: number, delivery: number): number {\n  return price + delivery;\n}\n\nconst typed = "200"; // from a form\nconsole.log(withDelivery(typed, 30));',
      caption: { en: 'The complaint is there before you press Run. Repair line 6 with `Number(typed)`.', ar: 'يظهر الاعتراض قبل أن تضغط «شغّل». أصلح السطر 6 باستخدام `Number(typed)`.' },
    },
    {
      type: 'list',
      items: {
        en: ['`price: number` says what a parameter accepts.', 'The `: number` after the brackets says what the function gives back.', '`const city: string = "Cairo"` does the same for a variable.'],
        ar: ['تحدد `price: number` ما يقبله الوسيط.', 'وتحدد `: number` بعد القوسين ما تعيده الدالة.', 'وتفعل `const city: string = "Cairo"` الشيء نفسه لمتغير.'],
      },
    },
    { type: 'heading', text: { en: 'It works out most types by itself', ar: 'تستنتج معظم الأنواع بنفسها' } },
    { type: 'text', text: { en: 'You don’t have to write a type everywhere. If you create a variable with a value, TypeScript already knows its type. This is called **inference**. Click the names in this example and read the line below the editor.', ar: 'لا تحتاج إلى كتابة النوع في كل مكان. إذا أنشأت متغيرًا بقيمة فإن TypeScript تعرف نوعه. يسمى هذا **الاستنتاج (inference)**. انقر على الأسماء في هذا المثال واقرأ السطر أسفل المحرر.' } },
    {
      type: 'typed',
      complaints: [],
      code: 'const prices = [45, 20, 60];\nconst cheap = prices.filter((price) => price < 50);\nconst names = ["Koshari", "Falafel"];\nconst first = names[0].toUpperCase();\nconst isOpen = cheap.length > 0;\n\nconsole.log(cheap, first, isOpen);',
      caption: { en: 'A rule that works well: write types for the parameters of functions, and let TypeScript find out the rest.', ar: 'قاعدة جيدة: اكتب الأنواع لوسائط الدوال، واترك الباقي لـ TypeScript.' },
    },
    { type: 'heading', text: { en: 'The browser never sees the types', ar: 'لا يرى المتصفح الأنواع أبدًا' } },
    { type: 'text', text: { en: 'Browsers only understand JavaScript. Before your code goes online, a tool checks the types and then removes them. Open "What the browser gets" below any example here to see the result.', ar: 'لا تفهم المتصفحات إلا JavaScript. وقبل نشر شيفرتك تفحص أداةٌ الأنواع ثم تزيلها. افتح «ما يصل إلى المتصفح» أسفل أي مثال هنا لترى النتيجة.' } },
    { type: 'note', text: { en: 'So types protect you while you **write**. They can’t check what a server or a visitor sends later. For that you still need `if`.', ar: 'إذن تحميك الأنواع أثناء **الكتابة**. ولا تستطيع فحص ما يرسله خادم أو زائر لاحقًا، فما زلت تحتاج إلى `if` لذلك.' } },
    { type: 'heading', text: { en: 'On your own computer', ar: 'على حاسوبك' } },
    {
      type: 'list',
      items: {
        en: ['VS Code understands TypeScript without any extension. Name your file `app.ts` instead of `app.js`.', '`npm create vite@latest` starts a new project. Choose TypeScript when it asks.', '`npx tsc --noEmit` checks the whole project. Teams run it before every change goes online.'],
        ar: ['يفهم VS Code لغة TypeScript دون أي إضافة. سمِّ ملفك `app.ts` بدل `app.js`.', 'يبدأ الأمر `npm create vite@latest` مشروعًا جديدًا. اختر TypeScript حين يسألك.', 'يفحص الأمر `npx tsc --noEmit` المشروع كله. وتشغّله الفرق قبل نشر أي تغيير.'],
      },
    },
  ],
  exercise: {
    type: 'typed',
    task: { en: 'This ticket shop calculates a wrong total. Add types until TypeScript finds the mistake, then repair it.', ar: 'متجر التذاكر هذا يحسب مجموعًا خاطئًا. أضف الأنواع حتى تجد TypeScript الخطأ، ثم أصلحه.' },
    steps: {
      en: ['Give both parameters of `totalFor` a type, and its result too.', 'TypeScript now complains about the call further down. Make `count` a real number.', 'Write the function `receipt`. It takes the total, a number, and returns text such as `Total: 130 pounds`.'],
      ar: ['أعطِ وسيطي `totalFor` نوعًا، وكذلك نتيجتها.', 'ستعترض TypeScript الآن على الاستدعاء في الأسفل. اجعل `count` عددًا حقيقيًا.', 'اكتب الدالة `receipt`. تأخذ المجموع وهو عدد، وتعيد نصًا مثل `Total: 130 pounds`.'],
    },
    starter: 'const fee = 10;\nconst typedCount = "3"; // from a form\n\n// 1\nfunction totalFor(price, count) {\n  return fee + count * price;\n}\n\n// 2\nconst count = typedCount;\n\nconst total = totalFor(40, count);\n\n// 3\n\nconsole.log(receipt(total));\n',
    solution: 'const fee = 10;\nconst typedCount = "3"; // from a form\n\nfunction totalFor(price: number, count: number): number {\n  return fee + count * price;\n}\n\nconst count = Number(typedCount);\n\nconst total = totalFor(40, count);\n\nfunction receipt(total: number): string {\n  return `Total: ${total} pounds`;\n}\n\nconsole.log(receipt(total));\n',
    checks: [
      { label: { en: '`totalFor` accepts numbers, refuses text, and gives back a number', ar: 'تقبل `totalFor` الأعداد وترفض النصوص وتعيد عددًا' }, allows: ['const a: number = totalFor(40, 3);'], refuses: ['totalFor("40", 3);', 'totalFor(40, "3");', 'const a: string = totalFor(40, 3);'] },
      { label: { en: '`count` is the number 3', ar: '`count` هو العدد 3' }, probe: 'count', test: ({ value }) => value === 3, allows: ['const a: number = count;'], refuses: ['const a: string = count;'] },
      { label: { en: '`receipt` takes a number and gives back text', ar: 'تأخذ `receipt` عددًا وتعيد نصًا' }, probe: 'receipt(75)', test: ({ value }) => value === 'Total: 75 pounds', allows: ['const a: string = receipt(75);'], refuses: ['receipt("75");', 'const a: number = receipt(75);'] },
      { label: { en: 'It prints `Total: 130 pounds`', ar: 'يطبع `Total: 130 pounds`' }, test: ({ lines }) => lines.includes('Total: 130 pounds') },
    ],
  },
  quiz: [
    {
      text: { en: 'When does TypeScript find a wrong type?', ar: 'متى تجد TypeScript نوعًا خاطئًا؟' },
      options: [
        { text: { en: 'When a visitor opens the page', ar: 'عندما يفتح زائر الصفحة' }, why: { en: 'By then the types are gone. The browser only gets JavaScript.', ar: 'تكون الأنواع قد اختفت حينها، فالمتصفح لا يحصل إلا على JavaScript.' } },
        { text: { en: 'While you write, before the code runs', ar: 'أثناء الكتابة وقبل تشغيل الشيفرة' }, correct: true, why: { en: 'Right. That is the whole point.', ar: 'صحيح، وهذه هي الفائدة كلها.' } },
        { text: { en: 'Only after an error in the console', ar: 'فقط بعد ظهور خطأ في الطرفية' }, why: { en: 'TypeScript doesn’t wait for the code to run.', ar: 'لا تنتظر TypeScript تشغيل الشيفرة.' } },
      ],
    },
    {
      text: { en: 'What is the type of `total` in `const total = 4 * 5`?', ar: 'ما نوع `total` في `const total = 4 * 5`؟' },
      options: [
        { text: { en: '`number`, and you didn’t have to write it', ar: '`number` ولم تكن بحاجة إلى كتابته' }, correct: true, why: { en: 'Right. TypeScript works it out from the value.', ar: 'صحيح. تستنتجه TypeScript من القيمة.' } },
        { text: { en: 'None, because no type is written there', ar: 'لا نوع له لأنه لم يُكتب' }, why: { en: 'Every value has a type. You only write it where TypeScript can’t know.', ar: 'لكل قيمة نوع. تكتبه فقط حيث لا تستطيع TypeScript معرفته.' } },
        { text: { en: '`string`', ar: '`string`' }, why: { en: 'A multiplication gives a number.', ar: 'نتيجة الضرب عدد.' } },
      ],
    },
    {
      text: { en: 'A server sends a price as text, although your type says `number`. What happens?', ar: 'أرسل خادم السعر نصًا مع أن نوعك يقول `number`. ماذا يحدث؟' },
      options: [
        { text: { en: 'TypeScript stops the page', ar: 'توقف TypeScript الصفحة' }, why: { en: 'It isn’t there anymore when the page runs.', ar: 'لا وجود لها حين تعمل الصفحة.' } },
        { text: { en: 'The text becomes a number', ar: 'يتحول النص إلى عدد' }, why: { en: 'A type never changes a value.', ar: 'النوع لا يغيّر القيمة أبدًا.' } },
        { text: { en: 'Nothing stops it. You have to check such data yourself', ar: 'لا شيء يمنعه. عليك فحص هذه البيانات بنفسك' }, correct: true, why: { en: 'Right. Types describe what you expect, they don’t enforce it from outside.', ar: 'صحيح. تصف الأنواع ما تتوقعه ولا تفرضه على ما يأتي من الخارج.' } },
      ],
    },
  ],
  reading: [
    { title: 'TypeScript for JavaScript Programmers', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html', note: { en: 'The official short tour. In English.', ar: 'الجولة الرسمية القصيرة. بالإنجليزية.' } },
    { title: 'TypeScript Playground', source: 'TypeScript', url: 'https://www.typescriptlang.org/play/', note: { en: 'Try any code in the browser and see what it turns into.', ar: 'جرّب أي شيفرة في المتصفح وشاهد ما تتحول إليه.' } },
  ],
} satisfies Lesson;
