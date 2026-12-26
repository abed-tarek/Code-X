import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 32,
  intro: {
    en: 'So far you gave the page orders: find this element, change that text. In React you describe what the page should look like, in small pieces, and React does the changing. Most frontend teams work this way.',
    ar: 'حتى الآن كنت تعطي الصفحة أوامر: ابحث عن هذا العنصر، غيّر ذلك النص. في React تصف كيف يجب أن تبدو الصفحة على شكل قطع صغيرة، وتتولى React التغيير. هكذا تعمل معظم فرق الواجهات.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A component is a function that returns a piece of page', ar: 'المكوّن دالة تعيد قطعة من الصفحة' } },
    { type: 'text', text: { en: 'Think of building blocks. You make a block once, give it a name with a **capital letter**, and use it as if it were an HTML tag of your own.', ar: 'فكّر في مكعبات البناء. تصنع المكعب مرة واحدة، وتعطيه اسمًا يبدأ **بحرف كبير**، ثم تستخدمه كأنه وسم HTML من صنعك.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'function Welcome() {\n  return <h1>Nile Books</h1>;\n}\n\nexport default function App() {\n  return (\n    <main>\n      <Welcome />\n      <p>Open every day from 10 to 6.</p>\n    </main>\n  );\n}' }],
      caption: { en: 'Write `<Welcome />` a second time. Then add a component `Footer` of your own and use it.', ar: 'اكتب `<Welcome />` مرة ثانية. ثم أضف مكوّنًا من صنعك باسم `Footer` واستخدمه.' },
    },
    { type: 'text', text: { en: 'The HTML inside the JavaScript is called **JSX**. The browser doesn’t understand it. As with types, a tool turns it into plain JavaScript first. That is why these files end with `.tsx`.', ar: 'كتابة HTML داخل JavaScript تسمى **JSX**. لا يفهمها المتصفح، وكما في الأنواع تحوّلها أداة إلى JavaScript عادية أولًا. لذلك تنتهي هذه الملفات بـ `.tsx`.' } },
    { type: 'heading', text: { en: 'Four rules of JSX', ar: 'أربع قواعد في JSX' } },
    {
      type: 'list',
      items: {
        en: ['A component returns **one** element. If you need two side by side, wrap them in `<>` and `</>`.', 'Every tag is closed, also `<img />` and `<br />`.', 'The class of an element is called `className`, because `class` already means something else in JavaScript.', 'Curly brackets open a window to JavaScript: `{price * 2}` shows the result.'],
        ar: ['يعيد المكوّن عنصرًا **واحدًا**. إذا احتجت إلى عنصرين متجاورين فضعهما داخل `<>` و`</>`.', 'كل وسم يُغلق، حتى `<img />` و`<br />`.', 'تُكتب فئة العنصر `className` لأن كلمة `class` لها معنى آخر في JavaScript.', 'تفتح الأقواس المعقوفة نافذة على JavaScript: تعرض `{price * 2}` الناتج.'],
      },
    },
    { type: 'heading', text: { en: 'Props make a component useful more than once', ar: 'الخصائص تجعل المكوّن مفيدًا أكثر من مرة' } },
    { type: 'text', text: { en: 'A component that always shows the same is not worth much. So you pass it values, written like attributes. They arrive together in one object, the **props**. Text goes in quotes, and everything else in curly brackets.', ar: 'المكوّن الذي يعرض الشيء نفسه دائمًا قليل الفائدة. لذلك تمرر إليه قيمًا تُكتب مثل السمات، فتصل معًا في كائن واحد اسمه **الخصائص (props)**. يوضع النص بين علامتي تنصيص، وكل ما عداه بين قوسين معقوفين.' } },
    {
      type: 'live',
      react: true,
      html: page,
      css: '.tag{display:inline-block;margin:4px;padding:6px 14px;border-radius:99px;background:#dff5ee}',
      files: [{ name: 'App.tsx', code: 'interface TagProps {\n  name: string;\n  count: number;\n}\n\nfunction Tag({ name, count }: TagProps) {\n  return (\n    <span className="tag">\n      {name}: {count > 0 ? count : "none"}\n    </span>\n  );\n}\n\nexport default function App() {\n  return (\n    <>\n      <Tag name="Novels" count={12} />\n      <Tag name="Poetry" count={5} />\n      <Tag name="Comics" count={0} />\n    </>\n  );\n}' }],
      caption: { en: 'Leave out a `count`, or pass it as text, and read what TypeScript says.', ar: 'احذف أحد الـ `count` أو مرره نصًا، واقرأ ما تقوله TypeScript.' },
    },
    { type: 'heading', text: { en: 'Where to cut', ar: 'أين تقطع؟' } },
    { type: 'text', text: { en: 'Take a drawing of the page and put a frame around each part you can name: header, search box, product, cart. Those are your components. Make a new one when something **repeats**, or when a component gets too long to understand at a glance.', ar: 'خذ رسمًا للصفحة وضع إطارًا حول كل جزء تستطيع تسميته: رأس الصفحة، مربع البحث، المنتج، السلة. تلك هي مكوّناتك. اصنع مكوّنًا جديدًا حين **يتكرر** شيء، أو حين يطول المكوّن فلا تفهمه بنظرة.' } },
    { type: 'note', text: { en: 'Each larger component usually lives in a file of its own, named like the component: `Book.tsx`. One of them, `App`, holds all the others.', ar: 'يعيش كل مكوّن كبير عادة في ملف خاص يحمل اسمه: `Book.tsx`. وواحد منها هو `App` يضم كل الباقي.' } },
    { type: 'heading', text: { en: 'How it gets onto the page', ar: 'كيف يصل إلى الصفحة' } },
    { type: 'text', text: { en: 'The HTML file of a React app is nearly empty. A small file finds the one element in it and hands it to React. The lessons do this for you.', ar: 'ملف HTML في تطبيق React شبه فارغ. يجد ملف صغير العنصر الوحيد فيه ويسلمه إلى React. تقوم الدروس بهذا عنك.' } },
    { type: 'code', language: 'tsx', code: '// main.tsx\nimport { createRoot } from "react-dom/client";\nimport App from "./App.tsx";\n\ncreateRoot(document.getElementById("root")!).render(<App />);', caption: { en: 'On your computer, `npm create vite@latest` creates all of this. Choose React, then TypeScript.', ar: 'على حاسوبك ينشئ الأمر `npm create vite@latest` كل هذا. اختر React ثم TypeScript.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    task: { en: 'This page repeats the same HTML three times. Turn it into one component that is used three times.', ar: 'تكرر هذه الصفحة شيفرة HTML نفسها ثلاث مرات. حوّلها إلى مكوّن واحد يُستخدم ثلاث مرات.' },
    steps: {
      en: ['In `Book.tsx`, write the component `Book` and export it as `default`. It takes `title`, `author` and `price` (a number).', 'It returns the same `article` that is in `App.tsx` now, with the values from the props.', 'Import it in `App.tsx` and use it for all three books. The page looks the same as before.'],
      ar: ['اكتب في `Book.tsx` المكوّن `Book` وصدّره كـ `default`. يأخذ `title` و`author` و`price` (عدد).', 'يعيد عنصر `article` نفسه الموجود الآن في `App.tsx`، لكن بالقيم القادمة من الخصائص.', 'استورده في `App.tsx` واستخدمه للكتب الثلاثة. تبقى الصفحة كما كانت.'],
    },
    html: page,
    css: '.book{margin-block:12px;padding:14px 18px;border-radius:14px;background:#eaf6f3}.book h2,.book p{margin:0}.price{font-weight:700}',
    files: [
      { name: 'App.tsx', code: 'export default function App() {\n  return (\n    <main>\n      <h1>Nile Books</h1>\n      <article className="book">\n        <h2>The Cairo Trilogy</h2>\n        <p>Naguib Mahfouz</p>\n        <p className="price">320 pounds</p>\n      </article>\n      <article className="book">\n        <h2>Season of Migration to the North</h2>\n        <p>Tayeb Salih</p>\n        <p className="price">150 pounds</p>\n      </article>\n      <article className="book">\n        <h2>Men in the Sun</h2>\n        <p>Ghassan Kanafani</p>\n        <p className="price">90 pounds</p>\n      </article>\n    </main>\n  );\n}\n' },
      { name: 'Book.tsx', code: '// 1\n' },
    ],
    solution: [
      { name: 'App.tsx', code: 'import Book from "./Book.tsx";\n\nexport default function App() {\n  return (\n    <main>\n      <h1>Nile Books</h1>\n      <Book title="The Cairo Trilogy" author="Naguib Mahfouz" price={320} />\n      <Book title="Season of Migration to the North" author="Tayeb Salih" price={150} />\n      <Book title="Men in the Sun" author="Ghassan Kanafani" price={90} />\n    </main>\n  );\n}\n' },
      { name: 'Book.tsx', code: 'interface BookProps {\n  title: string;\n  author: string;\n  price: number;\n}\n\nexport default function Book({ title, author, price }: BookProps) {\n  return (\n    <article className="book">\n      <h2>{title}</h2>\n      <p>{author}</p>\n      <p className="price">{price} pounds</p>\n    </article>\n  );\n}\n' },
    ],
    types: [
      { label: { en: '`Book` needs a title, an author and a price that is a number', ar: 'يحتاج `Book` إلى عنوان ومؤلف وسعر من نوع عدد' }, allows: ['const a = <Book title="A" author="B" price={5} />;'], refuses: ['const a = <Book title="A" author="B" />;', 'const a = <Book title="A" author="B" price="5" />;', 'const a = <Book author="B" price={5} />;'] },
    ],
    checks: [
      { label: { en: '`article` is written only once, in `Book.tsx`', ar: 'كُتب `article` مرة واحدة فقط في `Book.tsx`' }, test: async ({ code, load }) => typeof (await load('Book.tsx')).default === 'function' && (code.match(/["']article["']/g) ?? []).length === 1 },
      { label: { en: 'The page still shows the three books, each with its author and price', ar: 'ما زالت الصفحة تعرض الكتب الثلاثة، ولكل منها مؤلفه وسعره' }, test: async ({ all, until, load }) => typeof (await load('Book.tsx')).default === 'function' && until(() => all('.book').map((book) => [...book.children].map((part) => part.textContent!.trim()).join('|')).join('\n') === 'The Cairo Trilogy|Naguib Mahfouz|320 pounds\nSeason of Migration to the North|Tayeb Salih|150 pounds\nMen in the Sun|Ghassan Kanafani|90 pounds') },
    ],
  },
  quiz: [
    {
      text: { en: 'Why does `<welcome />` not show your component `Welcome`?', ar: 'لماذا لا يعرض `<welcome />` مكوّنك `Welcome`؟' },
      options: [
        { text: { en: 'A lowercase name means an HTML tag', ar: 'الاسم بحرف صغير يعني وسم HTML' }, correct: true, why: { en: 'Right. The capital letter is how React tells them apart.', ar: 'صحيح. بالحرف الكبير تميّز React بينهما.' } },
        { text: { en: 'It must be written as `welcome()`', ar: 'يجب كتابته `welcome()`' }, why: { en: 'You use it like a tag, React calls the function.', ar: 'تستخدمه كوسم، وReact هي من تستدعي الدالة.' } },
        { text: { en: 'Components can only be used once', ar: 'يُستخدم المكوّن مرة واحدة فقط' }, why: { en: 'You can use them as often as you like.', ar: 'يمكنك استخدامه كما تشاء.' } },
      ],
    },
    {
      text: { en: 'How do you pass the number 5 to `<Stars />`?', ar: 'كيف تمرر العدد 5 إلى `<Stars />`؟' },
      options: [
        { text: { en: '`<Stars count="5" />`', ar: '`<Stars count="5" />`' }, why: { en: 'That passes the text "5".', ar: 'هذا يمرر النص "5".' } },
        { text: { en: '`<Stars count={5} />`', ar: '`<Stars count={5} />`' }, correct: true, why: { en: 'Right. Curly brackets for everything that isn’t text.', ar: 'صحيح. الأقواس المعقوفة لكل ما ليس نصًا.' } },
        { text: { en: '`<Stars>count = 5</Stars>`', ar: '`<Stars>count = 5</Stars>`' }, why: { en: 'That puts the text between the tags.', ar: 'هذا يضع النص بين الوسمين.' } },
      ],
    },
    {
      text: { en: 'Which part of a page is a good candidate for a component?', ar: 'أي جزء من الصفحة يصلح أن يكون مكوّنًا؟' },
      options: [
        { text: { en: 'Every single `<p>`', ar: 'كل `<p>` على حدة' }, why: { en: 'Then you would only be renaming HTML.', ar: 'عندها لن تفعل إلا إعادة تسمية HTML.' } },
        { text: { en: 'Only the whole page', ar: 'الصفحة كلها فقط' }, why: { en: 'Then nothing gets smaller or can be reused.', ar: 'عندها لا يصغر شيء ولا يُعاد استخدامه.' } },
        { text: { en: 'A product card that appears twenty times', ar: 'بطاقة منتج تظهر عشرين مرة' }, correct: true, why: { en: 'Right. It has a name, and it repeats.', ar: 'صحيح. لها اسم وتتكرر.' } },
      ],
    },
  ],
  reading: [
    { title: 'Your First Component', source: 'React', url: 'https://react.dev/learn/your-first-component', note: { en: 'The official course, which is very good. In English.', ar: 'الدورة الرسمية، وهي ممتازة. بالإنجليزية.' } },
    { title: 'Thinking in React', source: 'React', url: 'https://react.dev/learn/thinking-in-react', note: { en: 'From a drawing to components, step by step. In English.', ar: 'من الرسم إلى المكوّنات خطوة بخطوة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
