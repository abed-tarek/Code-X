import type { Lesson } from '../types';

export default {
  minutes: 28,
  intro: {
    en: 'A shop has hundreds of products, and a chat has thousands of messages. Nobody creates `message1`, `message2` and `message3`. With lists and objects, one name can hold all of it.',
    ar: 'في المتجر مئات المنتجات، وفي المحادثة آلاف الرسائل. لا أحد ينشئ `message1` و`message2` و`message3`. بالقوائم والكائنات يحمل اسم واحد كل ذلك.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A list keeps things in order', ar: 'القائمة تحفظ الأشياء بالترتيب' } },
    { type: 'text', text: { en: 'A list, called an **array** in JavaScript, is written in square brackets. Every item has a number, its **index**, and counting starts at **zero**.', ar: 'تُكتب القائمة بين قوسين مربعين، وتسمى في JavaScript **مصفوفة (array)**. لكل عنصر رقم هو **الفهرس**، والعد يبدأ من **الصفر**.' } },
    { type: 'play', code: 'const fruits = ["apple", "banana", "mango"];\n\nconsole.log(fruits[0]);\nconsole.log(fruits[2]);\nconsole.log(fruits.length);\n\nfruits.push("fig");\nconsole.log(fruits);', caption: { en: '`push` adds to the end. What do you get for `fruits[10]`?', ar: 'تضيف `push` إلى النهاية. ماذا يعطيك `fruits[10]`؟' } },
    {
      type: 'note',
      text: {
        en: 'The last item is at `length - 1`, not at `length`. Three items have the numbers 0, 1 and 2. This is so easy to get wrong that the mistake has its own name: "off by one".',
        ar: 'العنصر الأخير موجود عند `length - 1` لا عند `length`. فالعناصر الثلاثة أرقامها 0 و1 و2. وهذا الخطأ شائع لدرجة أن له اسمًا خاصًا: «off by one».',
      },
    },
    { type: 'heading', text: { en: 'Do something with every item', ar: 'افعل شيئًا بكل عنصر' } },
    { type: 'text', text: { en: 'The loop `for ... of` takes the items one after another. You don’t have to count at all.', ar: 'تأخذ الحلقة `for ... of` العناصر واحدًا بعد آخر، ولا تحتاج إلى العد أصلًا.' } },
    {
      type: 'trace',
      code: 'const prices = [20, 5, 10];\nlet total = 0;\n\nfor (const price of prices) {\n  total = total + price;\n}\nconsole.log(total);',
      steps: [
        { line: 1, set: { prices: '[20, 5, 10]' }, note: { en: 'One name, three values.', ar: 'اسم واحد وثلاث قيم.' } },
        { line: 2, set: { total: '0' }, note: { en: 'The total starts empty, outside the loop. Inside, it would start over in every round.', ar: 'يبدأ المجموع من الصفر خارج الحلقة. ولو كان داخلها لبدأ من جديد كل جولة.' } },
        { line: 4, set: { price: '20' }, note: { en: 'First round: `price` is the first item.', ar: 'الجولة الأولى: `price` هو العنصر الأول.' } },
        { line: 5, set: { total: '20' }, note: { en: '0 + 20 is 20.', ar: '0 + 20 يساوي 20.' } },
        { line: 4, set: { price: '5' }, note: { en: 'Second round: the next item.', ar: 'الجولة الثانية: العنصر التالي.' } },
        { line: 5, set: { total: '25' }, note: { en: '20 + 5 is 25.', ar: '20 + 5 يساوي 25.' } },
        { line: 4, set: { price: '10' }, note: { en: 'Third round: the last item.', ar: 'الجولة الثالثة: العنصر الأخير.' } },
        { line: 5, set: { total: '35' }, note: { en: '25 + 10 is 35.', ar: '25 + 10 يساوي 35.' } },
        { line: 7, set: { price: null }, out: ['35'], note: { en: 'No items are left, so the loop is over.', ar: 'لم تبقَ عناصر، فانتهت الحلقة.' } },
      ],
    },
    { type: 'heading', text: { en: 'An object describes one thing', ar: 'الكائن يصف شيئًا واحدًا' } },
    { type: 'text', text: { en: 'A list is for many things of the same kind. An **object** is for the different facts about one thing. Each fact has a name, called a **property**, and you reach it with a dot.', ar: 'القائمة لأشياء كثيرة من النوع نفسه. أما **الكائن** فللمعلومات المختلفة عن شيء واحد. لكل معلومة اسم يسمى **خاصية**، وتصل إليها بنقطة.' } },
    { type: 'play', code: 'const student = {\n  name: "Lina",\n  age: 19,\n  isActive: true\n};\n\nconsole.log(student.name);\nstudent.age = student.age + 1;\nstudent.city = "Alexandria";\nconsole.log(student);', caption: { en: '`const` protects the name `student`. What is inside the object can still change.', ar: 'تحمي `const` الاسم `student` نفسه، أما ما بداخل الكائن فيمكن أن يتغير.' } },
    { type: 'heading', text: { en: 'Together they describe the world', ar: 'معًا يصفان العالم' } },
    { type: 'text', text: { en: 'A **list of objects** is the shape of nearly all data you will meet: products, messages, users, songs.', ar: '**قائمة من الكائنات** هي شكل معظم البيانات التي ستقابلها: منتجات ورسائل ومستخدمون وأغانٍ.' } },
    { type: 'play', code: 'const songs = [\n  { title: "Morning", minutes: 3 },\n  { title: "The sea", minutes: 5 },\n  { title: "Home", minutes: 4 }\n];\n\nfor (const song of songs) {\n  if (song.minutes > 3) {\n    console.log(`${song.title} is ${song.minutes} minutes long`);\n  }\n}\n\nconsole.log(songs[0].title);' },
  ],
  exercise: {
    type: 'code',
    task: { en: 'This is a shopping cart. Add a product and work out what everything costs.', ar: 'هذه سلة مشتريات. أضف منتجًا واحسب تكلفة كل شيء.' },
    steps: {
      en: ['Add a product with the name `"Ruler"` and the price 10.', 'Create `total`, and add up every price with a loop.', 'Create `first`: the name of the first product.'],
      ar: ['أضف منتجًا اسمه `"Ruler"` وسعره 10.', 'أنشئ `total` واجمع فيه كل الأسعار بحلقة.', 'أنشئ `first`: اسم المنتج الأول.'],
    },
    starter: 'const cart = [\n  { name: "Notebook", price: 25 },\n  { name: "Pen", price: 5 },\n  { name: "Bag", price: 150 }\n];\n\n// 1\n\n// 2\n\n// 3\n\nconsole.log(total);\n',
    solution: 'const cart = [\n  { name: "Notebook", price: 25 },\n  { name: "Pen", price: 5 },\n  { name: "Bag", price: 150 }\n];\n\ncart.push({ name: "Ruler", price: 10 });\n\nlet total = 0;\nfor (const product of cart) {\n  total = total + product.price;\n}\n\nconst first = cart[0].name;\n\nconsole.log(total);',
    checks: [
      { label: { en: 'The cart has a fourth product, a ruler for 10', ar: 'في السلة منتج رابع هو مسطرة (Ruler) سعرها 10' }, probe: 'cart.length === 4 && cart[3].name === "Ruler" && cart[3].price === 10', test: ({ value }) => value === true },
      { label: { en: '`total` is 190, added up in a loop', ar: '`total` يساوي 190 ومجموع بحلقة' }, probe: 'total', test: ({ value, code }) => value === 190 && /\b(for|while)\s*\(|\.(forEach|reduce)\(/.test(code) },
      { label: { en: '`first` is the name of the first product, taken from the cart', ar: '`first` هو اسم المنتج الأول مأخوذًا من السلة' }, probe: 'first', test: ({ value, code }) => value === 'Notebook' && /first\s*=\s*cart/.test(code) },
    ],
  },
  quiz: [
    {
      text: { en: 'What is `days[1]` in `const days = ["Sat", "Sun", "Mon"]`?', ar: 'ما قيمة `days[1]` في `const days = ["Sat", "Sun", "Mon"]`؟' },
      options: [
        { text: { en: 'Sat', ar: 'Sat' }, why: { en: 'That is `days[0]`. Counting starts at zero.', ar: 'تلك هي `days[0]`. العد يبدأ من الصفر.' } },
        { text: { en: 'Mon', ar: 'Mon' }, why: { en: 'That is `days[2]`.', ar: 'تلك هي `days[2]`.' } },
        { text: { en: 'Sun', ar: 'Sun' }, correct: true, why: { en: 'Right. Number 1 is the second item.', ar: 'صحيح. الرقم 1 هو العنصر الثاني.' } },
      ],
    },
    {
      text: { en: 'You want to store a phone’s brand, price and color. What fits best?', ar: 'تريد حفظ ماركة هاتف وسعره ولونه. ما الأنسب؟' },
      options: [
        { text: { en: 'An object', ar: 'كائن' }, correct: true, why: { en: 'Right. They are different facts about one thing, and each deserves a name.', ar: 'صحيح. هي معلومات مختلفة عن شيء واحد، وكل منها يستحق اسمًا.' } },
        { text: { en: 'A list', ar: 'قائمة' }, why: { en: 'It would work, but who will remember that number 2 is the color?', ar: 'ممكن، لكن من سيتذكر أن الرقم 2 هو اللون؟' } },
        { text: { en: 'Three separate programs', ar: 'ثلاثة برامج منفصلة' }, why: { en: 'These facts belong together, so keep them together.', ar: 'هذه المعلومات مترابطة، فاحفظها معًا.' } },
      ],
    },
    {
      text: { en: 'How do you get the price of the second product in `products`?', ar: 'كيف تحصل على سعر المنتج الثاني في `products`؟' },
      options: [
        { text: { en: '`products.price[2]`', ar: '`products.price[2]`' }, why: { en: 'The list itself has no price. First choose the product.', ar: 'القائمة نفسها ليس لها سعر. اختر المنتج أولًا.' } },
        { text: { en: '`products[1].price`', ar: '`products[1].price`' }, correct: true, why: { en: 'Right. First the item, then the fact about it.', ar: 'صحيح. العنصر أولًا ثم المعلومة عنه.' } },
        { text: { en: '`products[2].price`', ar: '`products[2].price`' }, why: { en: 'Close, but number 2 is the third product.', ar: 'قريب، لكن الرقم 2 هو المنتج الثالث.' } },
      ],
    },
  ],
  reading: [
    { title: 'Arrays', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays', note: { en: 'More things lists can do. In English.', ar: 'أشياء أخرى تستطيع القوائم فعلها. بالإنجليزية.' } },
    { title: 'JavaScript object basics', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Object_basics', note: { en: 'Objects step by step. In English.', ar: 'الكائنات خطوة بخطوة. بالإنجليزية.' } },
    { title: 'المصفوفات', source: 'javascript.info', url: 'https://ar.javascript.info/array', note: { en: 'Arrays in detail, mostly in Arabic.', ar: 'المصفوفات بالتفصيل، ومعظمه بالعربية.' } },
  ],
} satisfies Lesson;
