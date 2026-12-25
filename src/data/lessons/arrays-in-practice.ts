import type { Lesson } from '../types';

const products = 'const products = [\n  { name: "Desk lamp", price: 620 },\n  { name: "Coffee cup", price: 90 },\n  { name: "City bag", price: 450 },\n  { name: "Tea cup", price: 70 }\n];\n';

export default {
  minutes: 30,
  intro: {
    en: 'Search results, a cart, a news feed: nearly every page is a list of data turned into elements. A few array methods do most of that work, and they read almost like sentences.',
    ar: 'نتائج البحث والسلة وآخر الأخبار: تكاد كل صفحة تكون قائمة بيانات تحولت إلى عناصر. وتقوم بضع دوال للمصفوفات بمعظم هذا العمل، وتُقرأ وكأنها جمل.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Keep some, change all', ar: 'أبقِ بعضها أو غيّرها كلها' } },
    { type: 'text', text: { en: 'You give these methods a small function. They call it for every item and collect what comes out.', ar: 'تعطي هذه الدوال دالة صغيرة، فتستدعيها لكل عنصر وتجمع ما يخرج منها.' } },
    {
      type: 'play',
      code: 'const prices = [620, 90, 450, 70];\n\nconst cheap = prices.filter((price) => price < 100);\nconsole.log(cheap);\n\nconst sale = prices.map((price) => price / 2);\nconsole.log(sale);\n\nconsole.log(prices);',
      caption: { en: '`filter` keeps the items for which the answer is true. `map` makes something new out of each one. The original list stays as it was.', ar: 'تُبقي `filter` العناصر التي يكون جوابها true، وتصنع `map` من كل عنصر شيئًا جديدًا. وتبقى القائمة الأصلية كما هي.' },
    },
    { type: 'note', text: { en: '`(price) => price < 100` is a function in one line. Without curly brackets, the result is returned by itself. With curly brackets, you have to write `return`.', ar: '`(price) => price < 100` دالة في سطر واحد. بلا أقواس معقوفة تعود النتيجة وحدها، ومع الأقواس المعقوفة يجب أن تكتب `return`.' } },
    { type: 'heading', text: { en: 'The tools you need most', ar: 'أكثر الأدوات استخدامًا' } },
    {
      type: 'list',
      items: {
        en: ['`filter`: all items that fit. The answer is a list, maybe an empty one.', '`find`: the first item that fits, or `undefined`.', '`map`: a new list of the same length.', '`some` and `every`: is it true for one, or for all?', '`includes`: is this value in it? It works for text too: `"Coffee cup".includes("cup")`.', '`toSorted((a, b) => a.price - b.price)`: a sorted copy, the smallest first. The older `sort` changes the list itself.', '`reduce((sum, item) => sum + item.price, 0)`: one result from all items, starting at 0.'],
        ar: ['`filter`: كل العناصر المناسبة. الجواب قائمة، وقد تكون فارغة.', '`find`: أول عنصر مناسب، أو `undefined`.', '`map`: قائمة جديدة بالطول نفسه.', '`some` و`every`: هل يصح ذلك لواحد منها أم لها كلها؟', '`includes`: هل هذه القيمة موجودة؟ تعمل مع النصوص أيضًا: `"Coffee cup".includes("cup")`.', '`toSorted((a, b) => a.price - b.price)`: نسخة مرتبة، الأصغر أولًا. أما `sort` الأقدم فتغيّر القائمة نفسها.', '`reduce((sum, item) => sum + item.price, 0)`: نتيجة واحدة من كل العناصر، بدءًا من 0.'],
      },
    },
    {
      type: 'play',
      code: `${products}\nconst bag = products.find((product) => product.name === "City bag");\nconsole.log(bag.price);\n\nconst names = products\n  .filter((product) => product.price < 500)\n  .toSorted((a, b) => a.price - b.price)\n  .map((product) => product.name);\nconsole.log(names);\n\nconst total = products.reduce((sum, product) => sum + product.price, 0);\nconsole.log(total);`,
      caption: { en: 'Read the chain aloud: take the products, keep the ones under 500, sort them by price, take their names.', ar: 'اقرأ السلسلة بصوت مرتفع: خذ المنتجات، وأبقِ ما دون 500، ورتبها حسب السعر، وخذ أسماءها.' },
    },
    { type: 'heading', text: { en: 'From data to page', ar: 'من البيانات إلى الصفحة' } },
    { type: 'text', text: { en: 'Here is a habit that will follow you into React: keep the data in one place, and write one function that draws the page from it. When something changes, change the data and draw again. Never collect your data back out of the page.', ar: 'هذه عادة سترافقك حتى React: احتفظ بالبيانات في مكان واحد، واكتب دالة واحدة ترسم الصفحة منها. وحين يتغير شيء غيّر البيانات وارسم من جديد. لا تجمع بياناتك من الصفحة أبدًا.' } },
    {
      type: 'live',
      html: { en: '<button class="more">One more</button>\n<ol class="queue"></ol>', ar: '<button class="more">واحد آخر</button>\n<ol class="queue"></ol>' },
      files: [{ name: 'app.js', code: 'const queue = [12, 13, 14];\nconst list = document.querySelector(".queue");\n\nfunction draw() {\n  const items = queue.map((number) => {\n    const item = document.createElement("li");\n    item.textContent = number;\n    return item;\n  });\n  list.replaceChildren(...items);\n}\n\ndocument.querySelector(".more").addEventListener("click", () => {\n  queue.push(queue.at(-1) + 1);\n  draw();\n});\n\ndraw();' }],
      caption: { en: '`replaceChildren` empties the list and puts the new items in. The three dots hand over the items one by one.', ar: 'تُفرغ `replaceChildren` القائمة وتضع العناصر الجديدة. والنقاط الثلاث تسلّم العناصر واحدًا واحدًا.' },
    },
  ],
  exercise: {
    type: 'live',
    task: { en: 'Make the search of this shop work. The list should follow every letter.', ar: 'اجعل البحث في هذا المتجر يعمل. يجب أن تتبع القائمة كل حرف.' },
    steps: {
      en: ['In `draw`, keep only the products whose name contains the text in the field. Capital and small letters are the same.', 'Sort them by price, the cheapest first.', 'Show each as an `<li>` with its name and price.', 'Write the sum of the prices you see into `.total`.', 'Draw when the page opens, and again with every letter.'],
      ar: ['أبقِ في `draw` المنتجات التي يحتوي اسمها على نص الحقل فقط، دون تفريق بين الأحرف الكبيرة والصغيرة.', 'رتبها حسب السعر، الأرخص أولًا.', 'اعرض كل منتج في `<li>` باسمه وسعره.', 'اكتب مجموع الأسعار الظاهرة في `.total`.', 'ارسم عند فتح الصفحة، ومن جديد مع كل حرف.'],
    },
    html: {
      en: '<label>Search <input class="search" type="search" placeholder="cup"></label>\n<ul class="products"></ul>\n<p>Together: <strong class="total">0</strong> pounds</p>',
      ar: '<label>بحث <input class="search" type="search" placeholder="cup"></label>\n<ul class="products"></ul>\n<p>المجموع: <strong class="total">0</strong> جنيه</p>',
    },
    files: [{ name: 'app.js', code: `${products}\nconst search = document.querySelector(".search");\nconst list = document.querySelector(".products");\nconst total = document.querySelector(".total");\n\nfunction draw() {\n\n}\n` }],
    solution: [{ name: 'app.js', code: `${products}\nconst search = document.querySelector(".search");\nconst list = document.querySelector(".products");\nconst total = document.querySelector(".total");\n\nfunction draw() {\n  const wanted = search.value.trim().toLowerCase();\n  const found = products\n    .filter((product) => product.name.toLowerCase().includes(wanted))\n    .toSorted((a, b) => a.price - b.price);\n\n  const items = found.map((product) => {\n    const item = document.createElement("li");\n    item.textContent = \`\${product.name}: \${product.price}\`;\n    return item;\n  });\n  list.replaceChildren(...items);\n\n  total.textContent = found.reduce((sum, product) => sum + product.price, 0);\n}\n\nsearch.addEventListener("input", draw);\ndraw();` }],
    checks: [
      { label: { en: 'At the start, all four products are there with name and price', ar: 'في البداية تظهر المنتجات الأربعة بالاسم والسعر' }, test: ({ all }) => {
        const shown = all('.products li').map((item) => item.textContent!);
        return shown.length === 4 && [['Desk lamp', '620'], ['Coffee cup', '90'], ['City bag', '450'], ['Tea cup', '70']].every(([name, price]) => shown.some((text) => text.includes(name) && text.includes(price)));
      } },
      { label: { en: 'The cheapest comes first', ar: 'الأرخص أولًا' }, test: ({ all }) => all('.products li').map((item) => /\d+/.exec(item.textContent!)?.[0]).join() === '70,90,450,620' },
      { label: { en: 'Typing "cup" leaves two, and "CITY" finds the bag', ar: 'كتابة "cup" تُبقي اثنين، و"CITY" تجد الحقيبة' }, test: ({ type, all }) => {
        type('.search', 'cup');
        const cups = all('.products li').length;
        type('.search', 'CITY');
        const bags = all('.products li').map((item) => item.textContent!);
        return cups === 2 && bags.length === 1 && bags[0].includes('City bag');
      } },
      { label: { en: 'An empty field brings all of them back', ar: 'الحقل الفارغ يعيدها كلها' }, test: ({ type, all }) => {
        type('.search', 'zzz');
        const none = all('.products li').length;
        type('.search', '');
        return none === 0 && all('.products li').length === 4;
      } },
      { label: { en: 'The sum fits what is on the page', ar: 'المجموع يطابق ما في الصفحة' }, test: ({ type, text }) => {
        const start = text('.total');
        type('.search', 'cup');
        const cups = text('.total');
        type('.search', 'zzz');
        return `${start},${cups},${text('.total')}` === '1230,160,0';
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'You need the one user whose id is 7. Which method fits?', ar: 'تريد المستخدم الوحيد الذي رقمه 7. أي دالة تناسب؟' },
      options: [
        { text: { en: '`map`', ar: '`map`' }, why: { en: 'It gives you something for every user.', ar: 'تعطيك شيئًا لكل مستخدم.' } },
        { text: { en: '`filter`', ar: '`filter`' }, why: { en: 'It works, but you get a list with one user in it.', ar: 'تعمل، لكنك تحصل على قائمة فيها مستخدم واحد.' } },
        { text: { en: '`find`', ar: '`find`' }, correct: true, why: { en: 'Right. You get the user itself, or `undefined`.', ar: 'صحيح. تحصل على المستخدم نفسه أو `undefined`.' } },
      ],
    },
    {
      text: { en: '`[1, 2, 3].map((n) => { n * 2 })` gives three times `undefined`. Why?', ar: '`[1, 2, 3].map((n) => { n * 2 })` تعطي `undefined` ثلاث مرات. لماذا؟' },
      options: [
        { text: { en: 'With curly brackets, it needs `return`', ar: 'مع الأقواس المعقوفة تحتاج إلى `return`' }, correct: true, why: { en: 'Right. Or leave the curly brackets out.', ar: 'صحيح. أو احذف الأقواس المعقوفة.' } },
        { text: { en: '`map` can’t work with numbers', ar: '`map` لا تعمل مع الأرقام' }, why: { en: 'It works with everything.', ar: 'تعمل مع كل شيء.' } },
        { text: { en: 'The list is too short', ar: 'القائمة قصيرة جدًا' }, why: { en: 'Even an empty list would be fine.', ar: 'حتى القائمة الفارغة مقبولة.' } },
      ],
    },
    {
      text: { en: 'What does `prices.filter((price) => price > 1000)` give if nothing costs that much?', ar: 'ماذا تعطي `prices.filter((price) => price > 1000)` إذا لم يكن شيء بهذا السعر؟' },
      options: [
        { text: { en: '`null`', ar: '`null`' }, why: { en: '`filter` always gives a list.', ar: 'تعطي `filter` قائمة دائمًا.' } },
        { text: { en: 'An empty list', ar: 'قائمة فارغة' }, correct: true, why: { en: 'Right. So the code after it works without a special case.', ar: 'صحيح. لذلك تعمل الشيفرة التالية دون حالة خاصة.' } },
        { text: { en: 'An error', ar: 'خطأ' }, why: { en: 'Finding nothing is a normal answer.', ar: 'عدم وجود شيء جواب طبيعي.' } },
      ],
    },
  ],
  reading: [
    { title: 'توابع المصفوفات', source: 'javascript.info', url: 'https://ar.javascript.info/array-methods', note: { en: 'All methods with examples and exercises. In Arabic.', ar: 'كل الدوال مع أمثلة وتمارين، بالعربية.' } },
    { title: 'Array', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array', note: { en: 'The reference that professionals look into every week. In English.', ar: 'المرجع الذي يعود إليه المحترفون كل أسبوع. بالإنجليزية.' } },
  ],
} satisfies Lesson;
