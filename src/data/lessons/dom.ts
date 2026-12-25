import type { Lesson } from '../types';

export default {
  minutes: 28,
  intro: {
    en: 'HTML says what is on a page and CSS says how it looks. Then the page stands still. JavaScript can reach into an open page and change it while somebody is looking at it.',
    ar: 'تحدد HTML ما في الصفحة وتحدد CSS شكلها، ثم تبقى الصفحة ساكنة. أما JavaScript فتستطيع الدخول إلى صفحة مفتوحة وتغييرها أمام عيني الزائر.',
  },
  blocks: [
    { type: 'heading', text: { en: 'The page is a tree', ar: 'الصفحة شجرة' } },
    { type: 'text', text: { en: 'The browser reads your HTML once and builds a tree of objects from it: the **DOM** (Document Object Model). What you see on the screen is that tree. Change the tree, and the screen follows at once.', ar: 'يقرأ المتصفح شيفرة HTML مرة واحدة ويبني منها شجرة من الكائنات تسمى **DOM** (نموذج كائن المستند). وما تراه على الشاشة هو تلك الشجرة. غيّر الشجرة فتتبعها الشاشة فورًا.' } },
    { type: 'figure', figure: 'dom' },
    { type: 'heading', text: { en: 'Find an element', ar: 'ابحث عن عنصر' } },
    { type: 'text', text: { en: 'Before you can change something, you need to have it in your hand. `document.querySelector` takes a selector, the same kind as in CSS, and gives you the first element that fits.', ar: 'قبل أن تغيّر شيئًا يجب أن تمسك به. تأخذ `document.querySelector` محددًا من النوع نفسه المستخدم في CSS وتعطيك أول عنصر يطابقه.' } },
    {
      type: 'live',
      html: { en: '<h1>Nile Bakery</h1>\n<p class="price">30</p>', ar: '<h1>مخبز النيل</h1>\n<p class="price">30</p>' },
      files: [{ name: 'app.js', code: 'const price = document.querySelector(".price");\n\nconsole.log(price.textContent);\nprice.textContent = 25;' }],
      caption: { en: 'The HTML still says 30. Only the open page has changed. Now misspell `".price"` and read the message: it is the most common one in this stage.', ar: 'ما زالت شيفرة HTML تقول 30، والصفحة المفتوحة فقط هي التي تغيرت. اكتب الآن `".price"` بخطأ إملائي واقرأ الرسالة: إنها الأكثر شيوعًا في هذه المرحلة.' },
    },
    {
      type: 'list',
      items: {
        en: ['`querySelector` finds one element, or gives `null` if there is none.', '`querySelectorAll` finds all of them. You can go through them with `for ... of`.', 'The dot belongs to the selector: `".price"` is a class, `"#menu"` an id, `"h1"` an element.'],
        ar: ['تجد `querySelector` عنصرًا واحدًا، أو تعطي `null` إن لم يوجد.', 'تجد `querySelectorAll` كل العناصر، وتمر عليها باستخدام `for ... of`.', 'النقطة جزء من المحدد: `".price"` صنف و`"#menu"` معرّف و`"h1"` عنصر.'],
      },
    },
    { type: 'heading', text: { en: 'Change it', ar: 'غيّره' } },
    {
      type: 'list',
      items: {
        en: ['`element.textContent` is the text inside.', '`element.classList.add("sale")` gives it a class. There are also `remove` and `toggle`.', '`image.src`, `link.href`, `button.disabled`: attributes have names of their own.', '`element.hidden = true` hides it.'],
        ar: ['`element.textContent` هو النص بداخله.', '`element.classList.add("sale")` تعطيه صنفًا، وهناك أيضًا `remove` و`toggle`.', '`image.src` و`link.href` و`button.disabled`: للخصائص أسماؤها.', '`element.hidden = true` تخفيه.'],
      },
    },
    { type: 'text', text: { en: 'Leave the looks to CSS. JavaScript only says **what** something is now, for example "sold out", and a class in the stylesheet says how that looks.', ar: 'اترك المظهر لـ CSS. تقول JavaScript فقط **ما حالة** الشيء الآن، مثل «نفد»، ويحدد صنف في ملف الأنماط كيف يبدو ذلك.' } },
    { type: 'heading', text: { en: 'Make new elements', ar: 'أنشئ عناصر جديدة' } },
    { type: 'text', text: { en: 'It takes three steps: create the element, fill it, and hang it in the tree. Until the third step, nobody can see it.', ar: 'ثلاث خطوات: أنشئ العنصر، ثم املأه، ثم علّقه في الشجرة. ولا يراه أحد قبل الخطوة الثالثة.' } },
    {
      type: 'live',
      html: { en: '<h2>Winning numbers</h2>\n<ul class="numbers"></ul>', ar: '<h2>الأرقام الفائزة</h2>\n<ul class="numbers"></ul>' },
      files: [{ name: 'app.js', code: 'const list = document.querySelector(".numbers");\nconst numbers = [7, 21, 34];\n\nfor (const number of numbers) {\n  const item = document.createElement("li");\n  item.textContent = number;\n  list.append(item);\n}' }],
      caption: { en: 'Add a number to the array. Then put two slashes before `list.append(item)` and run it again.', ar: 'أضف رقمًا إلى المصفوفة. ثم ضع شرطتين مائلتين قبل `list.append(item)` وشغّلها من جديد.' },
    },
    { type: 'note', text: { en: 'You will also meet `innerHTML`, which reads text as HTML. Never give it text that a visitor wrote: they could put a script in it. `textContent` always stays plain text, so it is safe.', ar: 'ستقابل أيضًا `innerHTML` التي تقرأ النص على أنه HTML. لا تعطها أبدًا نصًا كتبه زائر، فقد يضع فيه شيفرة ضارة. أما `textContent` فتبقى نصًا عاديًا دائمًا، فهي آمنة.' } },
    { type: 'text', text: { en: 'In your own project, the page loads the file with `<script src="app.js" type="module"></script>` in the `<head>`. With `type="module"`, the browser waits until the page has been read, so `querySelector` finds everything.', ar: 'في مشروعك تحمّل الصفحة الملف بـ `<script src="app.js" type="module"></script>` داخل `<head>`. ومع `type="module"` ينتظر المتصفح حتى تُقرأ الصفحة كاملة، فتجد `querySelector` كل شيء.' } },
  ],
  exercise: {
    type: 'live',
    task: { en: 'The shop has new data. Bring it into the page.', ar: 'لدى المتجر بيانات جديدة. أدخلها إلى الصفحة.' },
    steps: {
      en: ['Write `shop.name` into the heading.', 'Add one `<li>` for every product to the list, with its name in it.', 'Give the element `.status` the class `open` if `shop.isOpen` is true.'],
      ar: ['اكتب `shop.name` في العنوان.', 'أضف إلى القائمة عنصر `<li>` لكل منتج وفيه اسمه.', 'أعطِ العنصر `.status` الصنف `open` إذا كانت `shop.isOpen` تساوي true.'],
    },
    html: {
      en: '<h1>…</h1>\n<p class="status">Lamp at the door</p>\n<ul class="products"></ul>',
      ar: '<h1>…</h1>\n<p class="status">مصباح الباب</p>\n<ul class="products"></ul>',
    },
    css: '.status{width:fit-content;padding:6px 14px;border-radius:99px;background:#e3e9ea}.open{background:#ffd04d}',
    files: [{ name: 'app.js', code: 'const shop = {\n  name: "Khan Studio",\n  isOpen: true,\n  products: ["Bag", "Lamp", "Cup"]\n};\n\n// 1\n\n// 2\n\n// 3\n' }],
    solution: [{ name: 'app.js', code: 'const shop = {\n  name: "Khan Studio",\n  isOpen: true,\n  products: ["Bag", "Lamp", "Cup"]\n};\n\nconst title = document.querySelector("h1");\ntitle.textContent = shop.name;\n\nconst list = document.querySelector(".products");\nfor (const product of shop.products) {\n  const item = document.createElement("li");\n  item.textContent = product;\n  list.append(item);\n}\n\nif (shop.isOpen) {\n  document.querySelector(".status").classList.add("open");\n}' }],
    checks: [
      { label: { en: 'The heading shows the name of the shop', ar: 'يعرض العنوان اسم المتجر' }, test: ({ text }) => text('h1') === 'Khan Studio' },
      { label: { en: 'The list has three products, each in its own `<li>`', ar: 'في القائمة ثلاثة منتجات، كل منها في `<li>`' }, test: ({ all }) => all('.products > li').map((item) => item.textContent!.trim()).join() === 'Bag,Lamp,Cup' },
      { label: { en: 'They come from `shop.products`, not from your keyboard', ar: 'تأتي من `shop.products` لا من لوحة مفاتيحك' }, test: ({ all, code }) => all('.products > li').length === 3 && (code.match(/["'`]Lamp["'`]/g) ?? []).length === 1 },
      { label: { en: 'The lamp is on, because the shop is open', ar: 'المصباح مضاء لأن المتجر مفتوح' }, test: ({ one, code }) => one('.status.open') !== null && /if\s*\(|\?|toggle/.test(code) },
    ],
  },
  quiz: [
    {
      text: { en: 'The console says: Cannot set properties of null. What happened?', ar: 'تقول الطرفية: Cannot set properties of null. ماذا حدث؟' },
      options: [
        { text: { en: 'The page has no text', ar: 'لا نص في الصفحة' }, why: { en: 'An empty element is still an element.', ar: 'العنصر الفارغ يبقى عنصرًا.' } },
        { text: { en: '`querySelector` found nothing, and the code used the result anyway', ar: 'لم تجد `querySelector` شيئًا واستخدمت الشيفرة الناتج رغم ذلك' }, correct: true, why: { en: 'Right. Check the selector first: a missing dot, a typo.', ar: 'صحيح. افحص المحدد أولًا: نقطة ناقصة أو خطأ إملائي.' } },
        { text: { en: 'The browser is too old', ar: 'المتصفح قديم' }, why: { en: 'Every browser says this, old and new.', ar: 'كل المتصفحات تقول هذا، قديمها وحديثها.' } },
      ],
    },
    {
      text: { en: 'You create an `<li>` and fill it, but it doesn’t appear. What is missing?', ar: 'أنشأت `<li>` وملأته لكنه لا يظهر. ما الناقص؟' },
      options: [
        { text: { en: '`list.append(item)`', ar: '`list.append(item)`' }, correct: true, why: { en: 'Right. It exists, but it doesn’t hang in the tree yet.', ar: 'صحيح. العنصر موجود لكنه غير معلّق في الشجرة بعد.' } },
        { text: { en: 'Reloading the page', ar: 'إعادة تحميل الصفحة' }, why: { en: 'That builds the tree from the HTML again, and your item is gone.', ar: 'هذا يبني الشجرة من HTML من جديد فيضيع عنصرك.' } },
        { text: { en: 'A CSS class', ar: 'صنف CSS' }, why: { en: 'Elements are visible without one.', ar: 'تظهر العناصر بدونه.' } },
      ],
    },
    {
      text: { en: 'A visitor’s comment should appear on the page. Which way is safe?', ar: 'يجب أن يظهر تعليق زائر في الصفحة. أي طريقة آمنة؟' },
      options: [
        { text: { en: '`box.innerHTML = comment`', ar: '`box.innerHTML = comment`' }, why: { en: 'If the comment contains HTML, the browser carries it out.', ar: 'إذا احتوى التعليق على HTML فسينفذها المتصفح.' } },
        { text: { en: 'Both are the same', ar: 'كلتاهما سواء' }, why: { en: 'They look the same until somebody writes `<img onerror=...>`.', ar: 'تبدوان متماثلتين إلى أن يكتب أحدهم `<img onerror=...>`.' } },
        { text: { en: '`box.textContent = comment`', ar: '`box.textContent = comment`' }, correct: true, why: { en: 'Right. It stays text, whatever is in it.', ar: 'صحيح. يبقى نصًا مهما كان فيه.' } },
      ],
    },
  ],
  reading: [
    { title: 'تعديل الوثيقة', source: 'javascript.info', url: 'https://ar.javascript.info/modifying-document', note: { en: 'All the ways to create and move elements. In Arabic.', ar: 'كل طرق إنشاء العناصر ونقلها، بالعربية.' } },
    { title: 'DOM scripting introduction', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting', note: { en: 'The tree explained slowly, with exercises. In English.', ar: 'شرح متأنٍ للشجرة مع تمارين. بالإنجليزية.' } },
  ],
} satisfies Lesson;
