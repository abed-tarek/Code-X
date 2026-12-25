import type { Lesson } from '../types';

export default {
  minutes: 34,
  intro: {
    en: 'The angle brackets `<T>` scare many people. The idea behind them is simple: a box doesn’t care what is inside, but you want to remember what you put in. After this lesson you can read them, and write small ones yourself.',
    ar: 'تخيف الأقواس الزاوية `<T>` كثيرين، مع أن فكرتها بسيطة: لا يهم الصندوق ما بداخله، لكنك تريد أن تتذكر ما وضعته فيه. بعد هذا الدرس ستستطيع قراءتها وكتابة الصغير منها بنفسك.',
  },
  blocks: [
    { type: 'heading', text: { en: 'You already use them', ar: 'أنت تستخدمها بالفعل' } },
    { type: 'text', text: { en: 'A list can hold anything, so its type needs one more piece of information: a list **of what**? That is what the angle brackets are for. `string[]` is only the short way to write `Array<string>`.', ar: 'يمكن للقائمة أن تحمل أي شيء، لذلك يحتاج نوعها إلى معلومة أخرى: قائمة **من ماذا**؟ هذه وظيفة الأقواس الزاوية. وما `string[]` إلا اختصار لـ `Array<string>`.' } },
    {
      type: 'typed',
      complaints: [2345],
      code: 'const names: Array<string> = ["Lina", "Omar"];\n\n// A Map needs two: the type of the keys and of the values\nconst ages = new Map<string, number>();\nages.set("Lina", 19);\nages.set("Omar", "20");\n\nconst waiting: Promise<string> = Promise.resolve("done");\nconst age = ages.get("Lina");\nconsole.log(names, age);',
      caption: { en: 'Repair the mistake, then click `age`. Its type says that a Map may not know the name you ask for.', ar: 'أصلح الخطأ، ثم انقر على `age`. يقول نوعه إن الـ Map قد لا تعرف الاسم الذي تسأل عنه.' },
    },
    { type: 'heading', text: { en: 'A function that forgets', ar: 'دالة تنسى' } },
    { type: 'text', text: { en: 'You want one function that returns the first element of any list. Which type does it give back? With `unknown` it accepts everything, but forgets what it was.', ar: 'تريد دالة واحدة تعيد أول عنصر من أي قائمة. فما النوع الذي تعيده؟ مع `unknown` تقبل كل شيء لكنها تنسى ما كان.' } },
    {
      type: 'typed',
      complaints: [2571],
      code: 'function first(list: unknown[]) {\n  return list[0];\n}\n\nconst names = ["Lina", "Omar"];\nconsole.log(first(names).toUpperCase());',
      caption: { en: 'We know that this is text. TypeScript lost track of it in `first`.', ar: 'نحن نعرف أن هذا نص، لكن TypeScript فقدت أثره داخل `first`.' },
    },
    { type: 'heading', text: { en: 'A placeholder for a type', ar: 'مكان محجوز لنوع' } },
    { type: 'text', text: { en: 'Now say it in one sentence: "Give me a list of **something**, and I give you one of that **something**." Write `T` for something, and announce it in angle brackets before the parameters.', ar: 'قلها الآن في جملة واحدة: «أعطني قائمة من **شيء ما** أعطِك واحدًا من **ذلك الشيء**». اكتب `T` مكان الشيء، وأعلن عنه بين قوسين زاويين قبل الوسائط.' } },
    {
      type: 'typed',
      complaints: [],
      code: 'function first<T>(list: T[]): T | undefined {\n  return list[0];\n}\n\nconst name = first(["Lina", "Omar"]);\nconst price = first([45, 20, 60]);\nconst nothing = first([]);\n\nconsole.log(name?.toUpperCase(), price, nothing);',
      caption: { en: 'Click `name` and `price`. You never said what `T` is. TypeScript saw it in the list you passed.', ar: 'انقر على `name` و`price`. لم تحدد أبدًا ما هو `T`، بل رأته TypeScript في القائمة التي مررتها.' },
    },
    { type: 'note', text: { en: '`T` is an ordinary name, and stands for "type". `Item` works just as well, and is often easier to read.', ar: '`T` اسم عادي اختصارًا لكلمة type. ويصلح `Item` أيضًا، وكثيرًا ما يكون أسهل قراءة.' } },
    { type: 'heading', text: { en: 'Anything, as long as it has an id', ar: 'أي شيء، بشرط أن يكون له id' } },
    { type: 'text', text: { en: 'Sometimes you need a promise about `T`. With `extends` you say what it must have at least. The rest is not forgotten.', ar: 'تحتاج أحيانًا إلى ضمان بشأن `T`. تحدد بـ `extends` أقل ما يجب أن يملكه، ولا يُنسى الباقي.' } },
    {
      type: 'typed',
      complaints: [2345],
      code: 'function newest<T extends { year: number }>(list: T[]): T {\n  return list.reduce((best, item) => (item.year > best.year ? item : best));\n}\n\nconst film = newest([\n  { title: "The Mummy", year: 1969 },\n  { title: "Cairo Station", year: 1958 },\n]);\nconsole.log(film.title);\n\nconst drafts = [{ title: "No date yet" }];\nnewest(drafts);',
      caption: { en: 'The function only knows about `year`, and still `film.title` works.', ar: 'لا تعرف الدالة إلا `year`، ومع ذلك يعمل `film.title`.' },
    },
    { type: 'heading', text: { en: 'Types made from types', ar: 'أنواع مصنوعة من أنواع' } },
    { type: 'text', text: { en: 'TypeScript comes with helpers that build a new type from an old one, so that you never describe the same thing twice.', ar: 'تأتي TypeScript بأدوات تبني نوعًا جديدًا من نوع موجود، فلا تصف الشيء نفسه مرتين.' } },
    {
      type: 'list',
      items: {
        en: ['`Partial<User>`: every property becomes optional. Good for a form that changes only some of them.', '`Pick<User, "id" | "name">`: only these properties.', '`Omit<User, "password">`: all except this one.', '`Record<string, number>`: an object in which every name has a number.'],
        ar: ['`Partial<User>`: تصبح كل الخصائص اختيارية. مناسب لنموذج يغيّر بعضها فقط.', '`Pick<User, "id" | "name">`: هذه الخصائص فقط.', '`Omit<User, "password">`: كلها ما عدا هذه.', '`Record<string, number>`: كائن لكل اسم فيه عدد.'],
      },
    },
    {
      type: 'typed',
      complaints: [2353],
      code: 'interface User {\n  id: number;\n  name: string;\n  city: string;\n}\n\nfunction change(user: User, changes: Partial<User>): User {\n  return { ...user, ...changes };\n}\n\nconst lina: User = { id: 1, name: "Lina", city: "Cairo" };\nconsole.log(change(lina, { city: "Giza" }));\nconsole.log(change(lina, { town: "Giza" }));',
    },
  ],
  exercise: {
    type: 'typed',
    task: { en: 'Write three small tools that work for every kind of list and never forget what is in it.', ar: 'اكتب ثلاث أدوات صغيرة تعمل مع كل أنواع القوائم ولا تنسى ما بداخلها.' },
    steps: {
      en: ['`last(list)` returns the last element, or `undefined` if the list is empty.', '`findById(list, id)` accepts lists of anything that has an `id` (a number). It returns the matching element or `undefined`.', '`countBy(words)` takes a list of texts. It returns a `Record<string, number>` that says how often each occurs, for example `{ tea: 2, milk: 1 }`.'],
      ar: ['تعيد `last(list)` آخر عنصر، أو `undefined` إذا كانت القائمة فارغة.', 'تقبل `findById(list, id)` قوائم من أي شيء له `id` (عدد). وتعيد العنصر المطابق أو `undefined`.', 'تأخذ `countBy(words)` قائمة نصوص، وتعيد `Record<string, number>` يحدد عدد مرات ظهور كل منها، مثل `{ tea: 2, milk: 1 }`.'],
    },
    starter: 'const users = [\n  { id: 4, name: "Lina" },\n  { id: 7, name: "Omar" },\n];\n\n// 1\n\n// 2\n\n// 3\n\nconsole.log(last([3, 5, 8]));\nconsole.log(findById(users, 7)?.name);\nconsole.log(countBy(["tea", "milk", "tea"]));\n',
    solution: 'const users = [\n  { id: 4, name: "Lina" },\n  { id: 7, name: "Omar" },\n];\n\nfunction last<T>(list: T[]): T | undefined {\n  return list[list.length - 1];\n}\n\nfunction findById<T extends { id: number }>(list: T[], id: number): T | undefined {\n  return list.find((item) => item.id === id);\n}\n\nfunction countBy(words: string[]): Record<string, number> {\n  const counts: Record<string, number> = {};\n  for (const word of words) {\n    counts[word] = (counts[word] ?? 0) + 1;\n  }\n  return counts;\n}\n\nconsole.log(last([3, 5, 8]));\nconsole.log(findById(users, 7)?.name);\nconsole.log(countBy(["tea", "milk", "tea"]));\n',
    checks: [
      { label: { en: '`last` works for every list, and an empty one gives `undefined`', ar: 'تعمل `last` مع كل قائمة، وتعيد `undefined` للفارغة' }, probe: '[last([1, 2]), last(["a"]), last([]) === undefined]', test: ({ value }) => JSON.stringify(value) === '[2,"a",true]' },
      { label: { en: '`last` remembers the type: text in, text or `undefined` out', ar: 'تتذكر `last` النوع: يدخل نص فيخرج نص أو `undefined`' }, allows: ['const a: string | undefined = last(["a"]);', 'const a: number | undefined = last([1]);'], refuses: ['const a: string = last(["a"]);', 'const a: number | undefined = last(["a"]);'] },
      { label: { en: '`findById` finds the right element, or gives `undefined`', ar: 'تجد `findById` العنصر الصحيح أو تعيد `undefined`' }, probe: '[findById(users, 4), findById(users, 5) === undefined]', test: ({ value }) => JSON.stringify(value) === '[{"id":4,"name":"Lina"},true]' },
      { label: { en: '`findById` keeps all properties, and refuses lists without an `id`', ar: 'تحتفظ `findById` بكل الخصائص وترفض القوائم التي لا `id` فيها' }, allows: ['const a: string | undefined = findById(users, 7)?.name;', 'const a: boolean | undefined = findById([{ id: 1, done: true }], 1)?.done;'], refuses: ['findById([{ name: "Lina" }], 1);', 'findById(users, "7");', 'const a: number | undefined = findById(users, 7)?.name;'] },
      { label: { en: '`countBy` counts every text', ar: 'تعدّ `countBy` كل نص' }, probe: 'countBy(["a", "b", "a", "a"])', test: ({ value }) => JSON.stringify(value) === '{"a":3,"b":1}', allows: ['const a: Record<string, number> = countBy(["a"]);'], refuses: ['countBy([1, 2]);', 'const a: Record<string, string> = countBy(["a"]);'] },
    ],
  },
  quiz: [
    {
      text: { en: 'What does `Promise<Weather>` mean?', ar: 'ماذا يعني `Promise<Weather>`؟' },
      options: [
        { text: { en: 'A promise that later becomes a `Weather`', ar: 'وعد يصبح لاحقًا `Weather`' }, correct: true, why: { en: 'Right. After `await` you have the `Weather` itself.', ar: 'صحيح. وبعد `await` تحصل على `Weather` نفسها.' } },
        { text: { en: 'A `Weather` that is smaller than a promise', ar: '`Weather` أصغر من وعد' }, why: { en: 'The angle brackets are not a comparison here.', ar: 'الأقواس الزاوية ليست مقارنة هنا.' } },
        { text: { en: 'Either a promise or a `Weather`', ar: 'إما وعد أو `Weather`' }, why: { en: 'That would be a union, with `|`.', ar: 'ذلك اتحاد يُكتب بـ `|`.' } },
      ],
    },
    {
      text: { en: '`function wrap<T>(value: T): T[]`. What is the type of `wrap("tea")`?', ar: '`function wrap<T>(value: T): T[]`. ما نوع `wrap("tea")`؟' },
      options: [
        { text: { en: '`T[]`', ar: '`T[]`' }, why: { en: '`T` is only a placeholder. Here something real takes its place.', ar: '`T` مجرد مكان محجوز، ويأخذ شيء حقيقي مكانه هنا.' } },
        { text: { en: '`string[]`', ar: '`string[]`' }, correct: true, why: { en: 'Right. Text went in, so `T` is `string`.', ar: 'صحيح. دخل نص، إذن `T` هو `string`.' } },
        { text: { en: '`string`', ar: '`string`' }, why: { en: 'Look at the brackets after `T` in the result.', ar: 'انظر إلى القوسين بعد `T` في النتيجة.' } },
      ],
    },
    {
      text: { en: 'When should you write a generic function?', ar: 'متى تكتب دالة عامة (generic)؟' },
      options: [
        { text: { en: 'Always, to be safe', ar: 'دائمًا للاحتياط' }, why: { en: 'It makes simple code harder to read.', ar: 'يجعل ذلك الشيفرة البسيطة أصعب قراءة.' } },
        { text: { en: 'When the result has the same type as something you pass in', ar: 'حين يرتبط نوع النتيجة بنوع ما تمرره' }, correct: true, why: { en: 'Right. If `T` appears only once, you probably don’t need it.', ar: 'صحيح. وإذا ظهر `T` مرة واحدة فقط فغالبًا لا تحتاجه.' } },
        { text: { en: 'When you don’t feel like writing types', ar: 'حين لا ترغب في كتابة الأنواع' }, why: { en: 'Then leave them to inference.', ar: 'عندها اتركها للاستنتاج.' } },
      ],
    },
  ],
  reading: [
    { title: 'Generics', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html', note: { en: 'The official chapter, step by step. In English.', ar: 'الفصل الرسمي خطوة بخطوة. بالإنجليزية.' } },
    { title: 'Utility Types', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/utility-types.html', note: { en: 'All helpers such as Partial, each with an example. In English.', ar: 'كل الأدوات مثل Partial مع مثال لكل منها. بالإنجليزية.' } },
  ],
} satisfies Lesson;
