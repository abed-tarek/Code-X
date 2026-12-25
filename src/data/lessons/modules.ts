import type { Lesson } from '../types';

export default {
  minutes: 24,
  intro: {
    en: 'One file with two thousand lines is like a kitchen with one enormous drawer. Modules give every kind of thing a drawer of its own, and each file says openly what it needs from the others.',
    ar: 'ملف واحد من ألفي سطر يشبه مطبخًا بدرج واحد ضخم. تعطي الوحدات كل نوع من الأشياء درجًا خاصًا، ويقول كل ملف صراحة ما يحتاجه من الملفات الأخرى.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Export and import', ar: 'صدّر واستورد' } },
    { type: 'text', text: { en: 'What you create in a module belongs to that file alone. `export` puts a name in the shop window, and `import` in another file takes it from there. This example has two files. Open both.', ar: 'ما تنشئه في وحدة يخص ذلك الملف وحده. تضع `export` الاسم في واجهة العرض، وتأخذه `import` من هناك في ملف آخر. في هذا المثال ملفان، فافتح كليهما.' } },
    {
      type: 'live',
      html: { en: '<p>A room of 4 by 5 meters: <strong class="area"></strong> m²</p>', ar: '<p>غرفة 4 في 5 أمتار: <strong class="area"></strong> م²</p>' },
      files: [
        { name: 'app.js', code: 'import { area } from "./math.js";\n\ndocument.querySelector(".area").textContent = area(4, 5);' },
        { name: 'math.js', code: 'export function area(width, length) {\n  return width * length;\n}\n\nfunction secret() {\n  return 42;\n}' },
      ],
      caption: { en: 'Import `secret` too, separated by a comma, and read the message. Then export it.', ar: 'استورد `secret` أيضًا مفصولة بفاصلة واقرأ الرسالة. ثم صدّرها.' },
    },
    {
      type: 'list',
      items: {
        en: ['The names in curly brackets must be exactly the exported ones.', 'The path starts with `./`, which means "next to this file", and ends with `.js`.', 'All imports stand at the top of the file, so that one look shows what it depends on.'],
        ar: ['يجب أن تطابق الأسماء بين القوسين المعقوفين الأسماء المصدّرة تمامًا.', 'يبدأ المسار بـ `./` أي «بجانب هذا الملف»، وينتهي بـ `.js`.', 'تقف كل الاستيرادات في أعلى الملف، فتكفي نظرة لمعرفة ما يعتمد عليه.'],
      },
    },
    { type: 'heading', text: { en: 'Two ways to export', ar: 'طريقتان للتصدير' } },
    { type: 'code', language: 'javascript', code: '// math.js\nexport const tax = 0.14;\nexport function area(width, length) { return width * length; }\n\n// cart.js\nexport default function createCart() { return []; }\n\n// app.js\nimport { tax, area } from "./math.js";\nimport createCart from "./cart.js";', caption: { en: 'A file can have one `default`. It is imported without curly brackets, under any name you like.', ar: 'يمكن أن يكون للملف `default` واحد، ويُستورد بلا أقواس معقوفة وبأي اسم تختاره.' } },
    { type: 'heading', text: { en: 'What goes into which file?', ar: 'ماذا أضع في كل ملف؟' } },
    { type: 'text', text: { en: 'Put together what changes together, and give each file **one job** you can say in a sentence. "Everything about prices" is a good one. "All kinds of helpers" is the enormous drawer again.', ar: 'اجمع ما يتغير معًا، وأعطِ كل ملف **مهمة واحدة** تستطيع قولها في جملة. «كل ما يخص الأسعار» مهمة جيدة. أما «أدوات متنوعة» فهي الدرج الضخم من جديد.' } },
    { type: 'note', text: { en: 'Separate thinking from showing. A file that only calculates, and never touches `document`, is easy to test and can be used in any project.', ar: 'افصل التفكير عن العرض. الملف الذي يحسب فقط ولا يلمس `document` سهل الاختبار ويصلح لأي مشروع.' } },
    { type: 'text', text: { en: 'On your own computer, modules only work over a server, not when you double-click the HTML file. In VS Code, the extension Live Server starts a small one with a click.', ar: 'على حاسوبك تعمل الوحدات عبر خادم فقط، لا عند النقر المزدوج على ملف HTML. في VS Code تشغّل إضافة Live Server خادمًا صغيرًا بنقرة.' } },
  ],
  exercise: {
    type: 'live',
    task: { en: 'This receipt works, but everything is in one file. Tidy it up without changing what the page shows.', ar: 'هذا الإيصال يعمل، لكن كل شيء في ملف واحد. رتّبه دون أن يتغير ما تعرضه الصفحة.' },
    steps: {
      en: ['Move `sumOf` and `withTax` to `prices.js` and export both.', 'Import them in `app.js`.', '`prices.js` must not use `document`.'],
      ar: ['انقل `sumOf` و`withTax` إلى `prices.js` وصدّرهما.', 'استوردهما في `app.js`.', 'يجب ألا يستخدم `prices.js` كلمة `document`.'],
    },
    html: {
      en: '<p>Sum: <strong class="sum"></strong></p>\n<p>With tax: <strong class="all"></strong></p>',
      ar: '<p>المجموع: <strong class="sum"></strong></p>\n<p>مع الضريبة: <strong class="all"></strong></p>',
    },
    files: [
      { name: 'app.js', code: 'const cart = [200, 50, 150];\n\nfunction sumOf(prices) {\n  return prices.reduce((sum, price) => sum + price, 0);\n}\n\nfunction withTax(price) {\n  return Math.round(price * 1.14);\n}\n\nconst sum = sumOf(cart);\ndocument.querySelector(".sum").textContent = sum;\ndocument.querySelector(".all").textContent = withTax(sum);\n' },
      { name: 'prices.js', code: '' },
    ],
    solution: [
      { name: 'app.js', code: 'import { sumOf, withTax } from "./prices.js";\n\nconst cart = [200, 50, 150];\n\nconst sum = sumOf(cart);\ndocument.querySelector(".sum").textContent = sum;\ndocument.querySelector(".all").textContent = withTax(sum);\n' },
      { name: 'prices.js', code: 'export function sumOf(prices) {\n  return prices.reduce((sum, price) => sum + price, 0);\n}\n\nexport function withTax(price) {\n  return Math.round(price * 1.14);\n}\n' },
    ],
    checks: [
      { label: { en: '`prices.js` exports `sumOf`, and it adds up any list', ar: 'يصدّر `prices.js` الدالة `sumOf` وتجمع أي قائمة' }, test: async ({ load }) => {
        const { sumOf } = await load('prices.js');
        return sumOf([1, 2, 3]) === 6 && sumOf([]) === 0;
      } },
      { label: { en: '`prices.js` exports `withTax`, which adds 14 percent', ar: 'يصدّر `prices.js` الدالة `withTax` التي تضيف 14 بالمئة' }, test: async ({ load }) => (await load('prices.js')).withTax(100) === 114 },
      { label: { en: 'Each function exists only once, and `app.js` imports it', ar: 'كل دالة موجودة مرة واحدة ويستوردها `app.js`' }, test: ({ code }) => /import\s*\{[^}]*\}\s*from/.test(code) && ['sumOf', 'withTax'].every((name) => (code.match(new RegExp(`(function|const|let)\\s+${name}\\b`, 'g')) ?? []).length === 1) },
      { label: { en: 'The page still shows 400 and 456', ar: 'ما زالت الصفحة تعرض 400 و456' }, test: async ({ text, load }) => typeof (await load('prices.js')).sumOf === 'function' && text('.sum') === '400' && text('.all') === '456' },
    ],
  },
  quiz: [
    {
      text: { en: 'Two modules both have a `const total`. What happens?', ar: 'في وحدتين اثنتين `const total`. ماذا يحدث؟' },
      options: [
        { text: { en: 'The second one replaces the first', ar: 'تحل الثانية محل الأولى' }, why: { en: 'That used to happen with plain scripts. It is one reason why modules exist.', ar: 'كان هذا يحدث في الملفات العادية قديمًا، وهو أحد أسباب وجود الوحدات.' } },
        { text: { en: 'Nothing, each belongs to its own file', ar: 'لا شيء، فكل منهما يخص ملفه' }, correct: true, why: { en: 'Right. Only exported names leave a module.', ar: 'صحيح. لا يخرج من الوحدة إلا ما صُدّر.' } },
        { text: { en: 'The browser reports an error', ar: 'يبلّغ المتصفح عن خطأ' }, why: { en: 'Only if both were in the same file.', ar: 'فقط لو كانا في الملف نفسه.' } },
      ],
    },
    {
      text: { en: 'Which import finds the file `cart.js` in the same folder?', ar: 'أي استيراد يجد الملف `cart.js` في المجلد نفسه؟' },
      options: [
        { text: { en: '`from "cart"`', ar: '`from "cart"`' }, why: { en: 'Without `./`, the browser takes it for the name of a package.', ar: 'بدون `./` يظنه المتصفح اسم حزمة.' } },
        { text: { en: '`from "/js/cart"`', ar: '`from "/js/cart"`' }, why: { en: 'A slash alone starts at the top of the site.', ar: 'الشرطة وحدها تبدأ من أعلى الموقع.' } },
        { text: { en: '`from "./cart.js"`', ar: '`from "./cart.js"`' }, correct: true, why: { en: 'Right. Next to this file, with its full name.', ar: 'صحيح. بجانب هذا الملف وباسمه الكامل.' } },
      ],
    },
    {
      text: { en: 'Which file has one clear job?', ar: 'أي ملف له مهمة واحدة واضحة؟' },
      options: [
        { text: { en: '`dates.js`: turns dates into text', ar: '`dates.js`: يحول التواريخ إلى نص' }, correct: true, why: { en: 'Right. Everybody knows what is in it, and what isn’t.', ar: 'صحيح. يعرف الجميع ما فيه وما ليس فيه.' } },
        { text: { en: '`stuff.js`: things I needed', ar: '`stuff.js`: أشياء احتجتها' }, why: { en: 'In a month, not even you will find anything there.', ar: 'بعد شهر لن تجد فيه شيئًا حتى أنت.' } },
        { text: { en: '`app2.js`: the rest of app.js', ar: '`app2.js`: بقية app.js' }, why: { en: 'It is shorter, but not tidier.', ar: 'أقصر لكنه ليس أكثر ترتيبًا.' } },
      ],
    },
  ],
  reading: [
    { title: 'مقدّمة إلى الوحدات', source: 'javascript.info', url: 'https://ar.javascript.info/modules-intro', note: { en: 'What makes modules different from plain scripts. In Arabic.', ar: 'ما الذي يميز الوحدات عن الملفات العادية، بالعربية.' } },
    { title: 'JavaScript modules', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules', note: { en: 'The full guide, for later. In English.', ar: 'الدليل الكامل، لوقت لاحق. بالإنجليزية.' } },
  ],
} satisfies Lesson;
