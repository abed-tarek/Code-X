import type { Lesson } from '../types';

export default {
  minutes: 32,
  intro: {
    en: 'Real apps pass objects around: products, users, messages. If you describe their shape once, your editor knows every property, completes its name, and notices every typing mistake.',
    ar: 'تتبادل التطبيقات الحقيقية كائنات: منتجات ومستخدمين ورسائل. إذا وصفت شكلها مرة واحدة عرف محررك كل خاصية، وأكمل اسمها، ولاحظ كل خطأ في الكتابة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Give a shape a name', ar: 'أعطِ الشكل اسمًا' } },
    { type: 'text', text: { en: 'An `interface` lists the properties of an object and the type of each. Its name starts with a capital letter, and you use it like `number` or `string`.', ar: 'تسرد `interface` خصائص الكائن ونوع كل منها. يبدأ اسمها بحرف كبير، وتستخدمها كما تستخدم `number` أو `string`.' } },
    {
      type: 'typed',
      complaints: [2551],
      code: 'interface Product {\n  name: string;\n  price: number;\n  inStock: boolean;\n}\n\nfunction label(product: Product): string {\n  return `${product.name}: ${product.pirce}`;\n}\n\nconst lamp: Product = { name: "Lamp", price: 250, inStock: true };\nconsole.log(label(lamp));',
      caption: { en: 'JavaScript would print "Lamp: undefined". TypeScript even suggests the right spelling. Repair it, then remove `price` from the lamp and read the next complaint.', ar: 'كانت JavaScript ستطبع «Lamp: undefined». أما TypeScript فتقترح حتى الكتابة الصحيحة. أصلح الخطأ، ثم احذف `price` من المصباح واقرأ الاعتراض التالي.' },
    },
    { type: 'heading', text: { en: 'Things that may be missing', ar: 'أشياء قد تكون غائبة' } },
    { type: 'text', text: { en: 'A question mark makes a property **optional**. From then on TypeScript reminds you, each time you use it, that it may be `undefined`.', ar: 'تجعل علامة الاستفهام الخاصية **اختيارية**. ومنذ ذلك الحين تذكّرك TypeScript كلما استخدمتها أنها قد تكون `undefined`.' } },
    {
      type: 'typed',
      complaints: [18048],
      code: 'interface User {\n  name: string;\n  bio?: string;\n}\n\nconst omar: User = { name: "Omar" };\n\nconsole.log(omar.bio.length);',
      caption: { en: 'Run it to see the crash that TypeScript warns about. Then repair it with `omar.bio?.length ?? 0`.', ar: 'شغّله لترى التعطل الذي تحذّر منه TypeScript. ثم أصلحه بـ `omar.bio?.length ?? 0`.' },
    },
    { type: 'heading', text: { en: 'Lists, and shapes inside shapes', ar: 'القوائم والأشكال داخل الأشكال' } },
    { type: 'text', text: { en: 'Square brackets after a type mean "a list of these": `string[]`, `Product[]`. And a property can have a shape of its own.', ar: 'القوسان المربعان بعد النوع يعنيان «قائمة من هذا النوع»: `string[]` و`Product[]`. ويمكن أن يكون للخاصية شكل خاص بها.' } },
    {
      type: 'typed',
      complaints: [2322],
      code: 'interface Address {\n  city: string;\n  street: string;\n}\n\ninterface Order {\n  id: number;\n  items: string[];\n  address: Address;\n}\n\nconst orders: Order[] = [\n  { id: 1, items: ["Lamp", "Desk"], address: { city: "Giza", street: "Nile St." } },\n  { id: 2, items: "Chair", address: { city: "Cairo", street: "Tahrir St." } },\n];\n\nconst cities = orders.map((order) => order.address.city);\nconsole.log(cities);',
      caption: { en: 'Repair order 2. Then click `cities` and `order` in line 17: TypeScript follows the types through `map` by itself.', ar: 'أصلح الطلب 2. ثم انقر على `cities` و`order` في السطر 17: تتبع TypeScript الأنواع عبر `map` وحدها.' },
    },
    { type: 'heading', text: { en: '`interface` or `type`?', ar: '`interface` أم `type`؟' } },
    { type: 'text', text: { en: 'You will see both. For the shape of an object they do nearly the same. `type` can also give a name to anything else, which you need in the next lesson.', ar: 'سترى الاثنين. لوصف شكل كائن يفعلان الشيء نفسه تقريبًا. لكن `type` تستطيع أيضًا تسمية أي شيء آخر، وهذا ما ستحتاجه في الدرس القادم.' } },
    { type: 'code', language: 'typescript', code: 'interface Point { x: number; y: number }\n\ntype Point3D = { x: number; y: number; z: number };\n\ntype Price = number;\n\n// A function: what it takes, and what it gives back\ntype Compare = (a: Point, b: Point) => number;' },
    { type: 'note', text: { en: 'Describe your data **before** you write the code that uses it. Many professionals begin a new feature with nothing but its types, because that shows them early what is still unclear.', ar: 'صف بياناتك **قبل** كتابة الشيفرة التي تستخدمها. يبدأ كثير من المحترفين أي ميزة جديدة بأنواعها فقط، لأن ذلك يكشف مبكرًا ما ليس واضحًا بعد.' } },
  ],
  exercise: {
    type: 'typed',
    task: { en: 'A library lends books. Describe a book, so that nobody can add a broken one.', ar: 'مكتبة تعير الكتب. صف الكتاب حتى لا يستطيع أحد إضافة كتاب ناقص أو خاطئ.' },
    steps: {
      en: ['Create the interface `Book`: `title` is text, `pages` is a number, and `author` is text that may be missing.', 'Say that `books` is a list of books.', 'Write `describe(book)`. It returns `Clean Code by Robert Martin`, or `One Thousand and One Nights by unknown` if there is no author.', 'Write `pagesOf(books)`. It returns the pages of all books together.'],
      ar: ['أنشئ الواجهة `Book`: `title` نص، و`pages` عدد، و`author` نص قد يغيب.', 'حدد أن `books` قائمة كتب.', 'اكتب `describe(book)`. تعيد `Clean Code by Robert Martin`، أو `One Thousand and One Nights by unknown` إذا لم يوجد مؤلف.', 'اكتب `pagesOf(books)`. تعيد مجموع صفحات كل الكتب.'],
    },
    starter: '// 1\n\n// 2\nconst books = [\n  { title: "Clean Code", pages: 464, author: "Robert Martin" },\n  { title: "One Thousand and One Nights", pages: 1049 },\n];\n\n// 3\n\n// 4\n\nfor (const book of books) {\n  console.log(describe(book));\n}\nconsole.log(pagesOf(books));\n',
    solution: 'interface Book {\n  title: string;\n  pages: number;\n  author?: string;\n}\n\nconst books: Book[] = [\n  { title: "Clean Code", pages: 464, author: "Robert Martin" },\n  { title: "One Thousand and One Nights", pages: 1049 },\n];\n\nfunction describe(book: Book): string {\n  return `${book.title} by ${book.author ?? "unknown"}`;\n}\n\nfunction pagesOf(books: Book[]): number {\n  return books.reduce((sum, book) => sum + book.pages, 0);\n}\n\nfor (const book of books) {\n  console.log(describe(book));\n}\nconsole.log(pagesOf(books));\n',
    checks: [
      {
        label: { en: 'A `Book` needs a title and pages, and may have an author', ar: 'يحتاج `Book` إلى عنوان وصفحات، وقد يكون له مؤلف' },
        allows: ['const a: Book = { title: "A", pages: 1 };', 'const a: Book = { title: "A", pages: 1, author: "B" };'],
        refuses: ['const a: Book = { title: "A" };', 'const a: Book = { pages: 1 };', 'const a: Book = { title: "A", pages: "1" };', 'const a: Book = { title: 1, pages: 1 };', 'const a: Book = { title: "A", pages: 1, author: 5 };'],
      },
      { label: { en: '`books` only takes real books', ar: 'لا تقبل `books` إلا كتبًا صحيحة' }, allows: ['const a: Book[] = books;', 'books.push({ title: "A", pages: 1 });', 'const a: string | undefined = books[0].author;'], refuses: ['books.push({ title: "A" });', 'books.push("A");', 'const a: string = books[0].author;'] },
      { label: { en: '`describe` works with and without an author', ar: 'تعمل `describe` مع المؤلف ومن دونه' }, probe: '[describe({ title: "A", pages: 1, author: "B" }), describe({ title: "C", pages: 2 })]', test: ({ value }) => JSON.stringify(value) === '["A by B","C by unknown"]', allows: ['const a: string = describe({ title: "A", pages: 1 });'], refuses: ['describe("A");', 'describe({ title: "A" });'] },
      { label: { en: '`pagesOf` adds up any list of books', ar: 'تجمع `pagesOf` صفحات أي قائمة كتب' }, probe: '[pagesOf([]), pagesOf([{ title: "A", pages: 3 }, { title: "B", pages: 4 }]), pagesOf(books)]', test: ({ value }) => JSON.stringify(value) === '[0,7,1513]', allows: ['const a: number = pagesOf([]);'], refuses: ['pagesOf({ title: "A", pages: 1 });', 'const a: string = pagesOf([]);'] },
    ],
  },
  quiz: [
    {
      text: { en: 'What does the question mark in `phone?: string` mean?', ar: 'ماذا تعني علامة الاستفهام في `phone?: string`؟' },
      options: [
        { text: { en: 'The type isn’t decided yet', ar: 'لم يُحدد النوع بعد' }, why: { en: 'It is decided: text. Only its presence is open.', ar: 'بل هو محدد: نص. وجوده فقط هو غير المضمون.' } },
        { text: { en: 'The property may be missing', ar: 'قد تكون الخاصية غائبة' }, correct: true, why: { en: 'Right. So check it before you use it.', ar: 'صحيح. لذلك افحصها قبل استخدامها.' } },
        { text: { en: 'It is a yes-or-no value', ar: 'هي قيمة نعم أو لا' }, why: { en: 'That would be `boolean`.', ar: 'ذلك هو `boolean`.' } },
      ],
    },
    {
      text: { en: 'How do you describe a list of users?', ar: 'كيف تصف قائمة مستخدمين؟' },
      options: [
        { text: { en: '`User[]`', ar: '`User[]`' }, correct: true, why: { en: 'Right. First the type, then the brackets.', ar: 'صحيح. النوع أولًا ثم القوسان.' } },
        { text: { en: '`[User]`', ar: '`[User]`' }, why: { en: 'That means a list with exactly one user.', ar: 'هذا يعني قائمة فيها مستخدم واحد بالضبط.' } },
        { text: { en: '`Users`', ar: '`Users`' }, why: { en: 'Only if you create a type with this name.', ar: 'فقط إذا أنشأت نوعًا بهذا الاسم.' } },
      ],
    },
    {
      text: { en: 'You rename `price` to `amount` in the interface. What happens to the 40 places that still say `price`?', ar: 'غيّرت `price` إلى `amount` في الواجهة. ماذا يحدث للأماكن الأربعين التي ما زالت تكتب `price`؟' },
      options: [
        { text: { en: 'They are renamed as well', ar: 'يتغير اسمها أيضًا' }, why: { en: 'Not by editing the word. In VS Code, "Rename Symbol" (F2) can do that.', ar: 'ليس بمجرد تعديل الكلمة. لكن «Rename Symbol» ‏(F2) في VS Code يفعل ذلك.' } },
        { text: { en: 'They silently become `undefined`', ar: 'تصبح `undefined` بصمت' }, why: { en: 'In plain JavaScript, yes. That is what you now avoid.', ar: 'نعم في JavaScript وحدها، وهذا ما تتجنبه الآن.' } },
        { text: { en: 'TypeScript lists every one of them', ar: 'تعرض TypeScript كل واحد منها' }, correct: true, why: { en: 'Right. This is why teams dare to change old code.', ar: 'صحيح. لهذا تجرؤ الفرق على تغيير الشيفرة القديمة.' } },
      ],
    },
  ],
  reading: [
    { title: 'Everyday Types', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html', note: { en: 'The types you will meet every day. In English.', ar: 'الأنواع التي ستقابلها كل يوم. بالإنجليزية.' } },
    { title: 'Object Types', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html', note: { en: 'Everything about shapes, for example how one can extend another. In English.', ar: 'كل شيء عن الأشكال، مثل بناء شكل على آخر. بالإنجليزية.' } },
  ],
} satisfies Lesson;
