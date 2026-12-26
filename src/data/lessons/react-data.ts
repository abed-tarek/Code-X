import type { Reply } from '../../live/page';
import { page } from '../react';
import type { Lesson } from '../types';

const facts: Reply[] = [{ url: 'api/fact', body: { text: 'Honey never goes bad.' }, wait: 900 }];

const books: Reply[] = [
  { url: 'api/books', has: 'topic=history', wait: 900, body: [{ id: 1, title: 'The Silk Roads', author: 'Peter Frankopan' }, { id: 2, title: 'The Muqaddimah', author: 'Ibn Khaldun' }] },
  { url: 'api/books', has: 'topic=science', wait: 250, body: [{ id: 3, title: 'Cosmos', author: 'Carl Sagan' }, { id: 4, title: 'The Selfish Gene', author: 'Richard Dawkins' }, { id: 5, title: 'Book of Optics', author: 'Ibn al-Haytham' }] },
  { url: 'api/books', has: 'topic=cooking', wait: 250, body: [] },
];

export default {
  minutes: 42,
  intro: {
    en: 'Data from a server arrives late, arrives empty, or doesn’t arrive at all. A good app has an answer for each of these. A bad one shows a white page. Here you put together `fetch`, unions and effects.',
    ar: 'تصل البيانات من الخادم متأخرة، أو تصل فارغة، أو لا تصل أبدًا. لدى التطبيق الجيد جواب لكل حالة، أما السيئ فيعرض صفحة بيضاء. هنا تجمع بين `fetch` والاتحادات والتأثيرات.',
  },
  blocks: [
    { type: 'heading', text: { en: 'One state with a few faces', ar: 'حالة واحدة بعدة وجوه' } },
    { type: 'text', text: { en: 'Three separate states, `loading`, `error` and `data`, allow nonsense: loading and failed at once. You know a better way from TypeScript, a union. The page is always in **exactly one** of these situations.', ar: 'تسمح ثلاث حالات منفصلة `loading` و`error` و`data` بما لا معنى له: تحميل وفشل معًا. أنت تعرف طريقة أفضل من TypeScript وهي الاتحاد. الصفحة دائمًا في **وضع واحد بالضبط** من هذه الأوضاع.' } },
    {
      type: 'live',
      react: true,
      html: page,
      server: facts,
      files: [{ name: 'App.tsx', code: 'import { useEffect, useState } from "react";\n\ntype State =\n  | { status: "waiting" }\n  | { status: "failed" }\n  | { status: "ready"; text: string };\n\nexport default function App() {\n  const [state, setState] = useState<State>({ status: "waiting" });\n\n  useEffect(() => {\n    async function load() {\n      try {\n        const response = await fetch("/api/fact");\n        if (!response.ok) throw new Error(`Status ${response.status}`);\n        const fact: { text: string } = await response.json();\n        setState({ status: "ready", text: fact.text });\n      } catch {\n        setState({ status: "failed" });\n      }\n    }\n    load();\n  }, []);\n\n  if (state.status === "waiting") return <p>One moment…</p>;\n  if (state.status === "failed") return <p>That didn’t work.</p>;\n  return <blockquote>{state.text}</blockquote>;\n}' }],
      caption: { en: 'Let the server be slow or fail, and run it again. An effect itself can’t be `async`, so the function `load` lives inside it.', ar: 'اجعل الخادم بطيئًا أو فاشلًا وشغّله من جديد. لا يمكن أن يكون التأثير نفسه `async`، لذلك تعيش الدالة `load` داخله.' },
    },
    { type: 'heading', text: { en: 'Empty is not broken', ar: 'الفراغ ليس عطلًا' } },
    { type: 'text', text: { en: 'A search without results worked. Say so: "No books on this topic." If you only show an empty list, people wait for something that never comes.', ar: 'البحث الذي لا نتائج له قد نجح. قل ذلك: «لا كتب في هذا الموضوع». إذا عرضت قائمة فارغة فقط انتظر الناس شيئًا لن يأتي.' } },
    { type: 'heading', text: { en: 'When answers overtake each other', ar: 'حين تتسابق الأجوبة' } },
    { type: 'text', text: { en: 'Somebody clicks "History" and right after it "Science". Science answers faster, and then the answer for History arrives and replaces it. The page says Science and shows History. This mistake is hard to see, because your own computer is fast.', ar: 'ينقر شخص على «التاريخ» ثم على «العلوم» فورًا. تجيب العلوم أسرع، ثم يصل جواب التاريخ ويستبدلها. تقول الصفحة علوم وتعرض تاريخًا. يصعب رؤية هذا الخطأ لأن حاسوبك أنت سريع.' } },
    { type: 'text', text: { en: 'The cure is the tidying up from the last lesson. When the topic changes, cancel the old question.', ar: 'العلاج هو الترتيب الذي تعلمته في الدرس السابق. حين يتغير الموضوع ألغِ السؤال القديم.' } },
    { type: 'code', language: 'tsx', code: 'useEffect(() => {\n  const controller = new AbortController();\n\n  async function load() {\n    try {\n      const response = await fetch(url, { signal: controller.signal });\n      // …\n    } catch {\n      // A cancelled question is not a failure.\n      if (!controller.signal.aborted) setState({ status: "failed" });\n    }\n  }\n  load();\n\n  return () => controller.abort();\n}, [url]);' },
    { type: 'heading', text: { en: 'Try again', ar: 'حاول مجددًا' } },
    { type: 'text', text: { en: 'A failure needs a way out. The trick: keep a number `attempt` in state and put it into the list of the effect. The button adds one, and the effect runs again.', ar: 'الفشل يحتاج إلى مخرج. الحيلة: احتفظ بعدد `attempt` في الحالة وضعه في قائمة التأثير. يزيده الزر واحدًا فيعمل التأثير من جديد.' } },
    { type: 'note', text: { en: 'Larger apps use a library for all of this, for example TanStack Query. It also remembers answers, so the same question isn’t asked twice. Now you know what it does for you.', ar: 'تستخدم التطبيقات الأكبر مكتبة لكل هذا، مثل TanStack Query. وهي تتذكر الأجوبة أيضًا فلا يُطرح السؤال نفسه مرتين. أنت تعرف الآن ما الذي تفعله عنك.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    server: books,
    task: { en: 'Build a library page that loads books by topic from `/api/books?topic=history` and never leaves anyone guessing.', ar: 'ابنِ صفحة مكتبة تحمّل الكتب حسب الموضوع من `/api/books?topic=history` ولا تترك أحدًا يخمّن.' },
    steps: {
      en: ['Describe the situations as a union: waiting, failed, ready with books.', 'Load the books whenever the topic changes. Until they are here, show `.waiting`.', 'Show each book as an `li` with title and author. If there are none, show `.empty`.', 'If the server fails, show `.problem` with a button `.retry` that asks again.', 'Cancel the old question when the topic changes. History answers slowly, so you can test it.'],
      ar: ['صف الأوضاع كاتحاد: انتظار، فشل، جاهز مع كتب.', 'حمّل الكتب كلما تغيّر الموضوع. وحتى تصل اعرض `.waiting`.', 'اعرض كل كتاب في `li` مع عنوانه ومؤلفه. إن لم توجد كتب فاعرض `.empty`.', 'إذا فشل الخادم فاعرض `.problem` مع زر `.retry` يسأل مجددًا.', 'ألغِ السؤال القديم حين يتغير الموضوع. يجيب التاريخ ببطء فتستطيع التجربة.'],
    },
    html: page,
    css: 'nav{display:flex;flex-wrap:wrap;gap:8px}nav button{background:#a9c6cb;color:#07313d}nav button[aria-pressed=true]{background:#07313d;color:#fff}.problem{color:#a3261b}',
    files: [{ name: 'App.tsx', code: 'import { useEffect, useState } from "react";\n\nconst topics = ["history", "science", "cooking"];\n\ninterface Book {\n  id: number;\n  title: string;\n  author: string;\n}\n\nexport default function App() {\n  const [topic, setTopic] = useState("history");\n\n  return (\n    <main>\n      <h1>Library</h1>\n      <nav>\n        {topics.map((name) => (\n          <button key={name} aria-pressed={name === topic} onClick={() => setTopic(name)}>\n            {name}\n          </button>\n        ))}\n      </nav>\n    </main>\n  );\n}\n' }],
    solution: [{ name: 'App.tsx', code: 'import { useEffect, useState } from "react";\n\nconst topics = ["history", "science", "cooking"];\n\ninterface Book {\n  id: number;\n  title: string;\n  author: string;\n}\n\ntype State =\n  | { status: "waiting" }\n  | { status: "failed" }\n  | { status: "ready"; books: Book[] };\n\nfunction Books({ topic }: { topic: string }) {\n  const [state, setState] = useState<State>({ status: "waiting" });\n  const [attempt, setAttempt] = useState(0);\n\n  useEffect(() => {\n    const controller = new AbortController();\n\n    async function load() {\n      setState({ status: "waiting" });\n      try {\n        const response = await fetch(`/api/books?topic=${topic}`, { signal: controller.signal });\n        if (!response.ok) throw new Error(`Status ${response.status}`);\n        const books: Book[] = await response.json();\n        if (!controller.signal.aborted) setState({ status: "ready", books });\n      } catch {\n        // A cancelled question is not a failure.\n        if (!controller.signal.aborted) setState({ status: "failed" });\n      }\n    }\n    load();\n\n    return () => controller.abort();\n  }, [topic, attempt]);\n\n  if (state.status === "waiting") return <p className="waiting">Looking for books…</p>;\n  if (state.status === "failed") {\n    return (\n      <p className="problem">\n        The library doesn’t answer.{" "}\n        <button className="retry" onClick={() => setAttempt(attempt + 1)}>Try again</button>\n      </p>\n    );\n  }\n  if (state.books.length === 0) return <p className="empty">No books on this topic yet.</p>;\n  return (\n    <ul>\n      {state.books.map((book) => (\n        <li key={book.id}>\n          <strong>{book.title}</strong>, {book.author}\n        </li>\n      ))}\n    </ul>\n  );\n}\n\nexport default function App() {\n  const [topic, setTopic] = useState("history");\n\n  return (\n    <main>\n      <h1>Library</h1>\n      <nav>\n        {topics.map((name) => (\n          <button key={name} aria-pressed={name === topic} onClick={() => setTopic(name)}>\n            {name}\n          </button>\n        ))}\n      </nav>\n      <Books topic={topic} />\n    </main>\n  );\n}\n' }],
    checks: [
      { label: { en: 'First `.waiting`, then the two books on history', ar: 'أولًا `.waiting` ثم كتابا التاريخ' }, test: async ({ all, one, until }) => {
        const waited = await until(() => one('.waiting') && all('li').length === 0, 700);
        return waited && until(() => !one('.waiting') && all('li').length === 2 && all('li')[1].textContent!.includes('The Muqaddimah') && all('li')[1].textContent!.includes('Ibn Khaldun'), 3000);
      } },
      { label: { en: 'Another topic waits again and shows its own books', ar: 'الموضوع الآخر ينتظر مجددًا ويعرض كتبه' }, test: async ({ all, one, until }) => {
        await until(() => all('li').length === 2, 3000);
        all('nav button')[1].click();
        const waited = await until(() => one('.waiting') && all('li').length === 0, 200);
        return waited && until(() => all('li').length === 3 && all('li')[0].textContent!.includes('Cosmos') && !one('.waiting'), 2000);
      } },
      { label: { en: 'No books on cooking shows only `.empty`', ar: 'لا كتب في الطبخ: يظهر `.empty` وحده' }, test: async ({ all, one, until }) => {
        await until(() => all('nav button').length === 3);
        const early = one('.empty') !== null;
        all('nav button')[2].click();
        return !early && until(() => one('.empty') && !one('.waiting') && !one('.problem') && all('li').length === 0, 2000);
      } },
      { label: { en: 'If the server fails, `.retry` asks once more', ar: 'إذا فشل الخادم يسأل `.retry` مرة أخرى' }, trouble: 'error', test: async ({ all, one, click, asked, until }) => {
        const failed = await until(() => one('.problem') && !one('.waiting') && !one('.empty') && all('li').length === 0, 3000);
        const before = asked.length;
        click('.retry');
        return failed && before === 1 && (await until(() => asked.length === 2 && one('.waiting') && !one('.problem'))) && until(() => one('.problem'), 3000);
      } },
      { label: { en: 'A server that can’t be reached is a problem too', ar: 'الخادم الذي لا يمكن الوصول إليه مشكلة أيضًا' }, trouble: 'offline', test: async ({ one, until }) => until(() => one('.problem') && !one('.waiting'), 3000) },
      { label: { en: 'The slow answer about history doesn’t replace science', ar: 'جواب التاريخ البطيء لا يستبدل العلوم' }, test: async ({ all, one, until, wait }) => {
        await until(() => all('nav button').length === 3);
        await wait(100);
        all('nav button')[1].click();
        const science = await until(() => all('li').length === 3, 2000);
        await wait(1300);
        return science && all('li').length === 3 && !one('.problem');
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'Why one union instead of `loading`, `error` and `data`?', ar: 'لماذا اتحاد واحد بدل `loading` و`error` و`data`؟' },
      options: [
        { text: { en: 'It loads faster', ar: 'يحمّل أسرع' }, why: { en: 'The server takes just as long.', ar: 'يستغرق الخادم الوقت نفسه.' } },
        { text: { en: 'Situations that can’t happen can’t be written either', ar: 'الأوضاع التي لا تحدث لا يمكن كتابتها أيضًا' }, correct: true, why: { en: 'Right. "Loading and failed at once" doesn’t exist any more.', ar: 'صحيح. لم يعد «تحميل وفشل معًا» موجودًا.' } },
        { text: { en: 'React allows only one state', ar: 'تسمح React بحالة واحدة فقط' }, why: { en: 'You can have as many as you like.', ar: 'يمكنك استخدام ما تشاء.' } },
      ],
    },
    {
      text: { en: 'Why does the effect return `controller.abort()`?', ar: 'لماذا يعيد التأثير `controller.abort()`؟' },
      options: [
        { text: { en: 'So an old answer can’t replace a newer one', ar: 'كي لا يستبدل جواب قديم جوابًا أحدث' }, correct: true, why: { en: 'Right. And nothing is loaded that nobody needs any more.', ar: 'صحيح. ولا يُحمّل ما لم يعد أحد يحتاجه.' } },
        { text: { en: 'So the server is switched off', ar: 'كي يتوقف الخادم' }, why: { en: 'Only this one question is cancelled.', ar: 'يُلغى هذا السؤال وحده.' } },
        { text: { en: 'So the first question is never asked', ar: 'كي لا يُطرح السؤال الأول أبدًا' }, why: { en: 'It is asked. It is only cancelled when a new one comes.', ar: 'بل يُطرح، ولا يُلغى إلا حين يأتي سؤال جديد.' } },
      ],
    },
    {
      text: { en: 'The server answers with `[]`. What does the visitor see?', ar: 'يجيب الخادم بـ `[]`. ماذا يرى الزائر؟' },
      options: [
        { text: { en: 'An error', ar: 'خطأ' }, why: { en: 'Nothing went wrong.', ar: 'لم يحدث أي خطأ.' } },
        { text: { en: 'Nothing at all', ar: 'لا شيء إطلاقًا' }, why: { en: 'Then they don’t know whether it is still loading.', ar: 'عندها لا يعرف هل ما زال التحميل جاريًا.' } },
        { text: { en: 'A sentence that nothing was found', ar: 'جملة تقول إنه لم يُعثر على شيء' }, correct: true, why: { en: 'Right. Best with an idea of what to do next.', ar: 'صحيح. والأفضل مع اقتراح للخطوة التالية.' } },
      ],
    },
  ],
  reading: [
    { title: 'Fetching data with Effects', source: 'React', url: 'https://react.dev/reference/react/useEffect#fetching-data-with-effects', note: { en: 'What the official pages advise, and what speaks against it. In English.', ar: 'ما تنصح به الصفحات الرسمية وما يعيبه. بالإنجليزية.' } },
    { title: 'AbortController', source: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController', note: { en: 'How to cancel a question to a server. In English.', ar: 'كيف تلغي سؤالًا إلى خادم. بالإنجليزية.' } },
  ],
} satisfies Lesson;
