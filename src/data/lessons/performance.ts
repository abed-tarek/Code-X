import { page } from '../react';
import type { Lesson } from '../types';

const movies = 'export interface Movie {\n  name: string;\n  votes: number;\n}\n\nconst colors = ["Blue", "Golden", "Silent", "Last", "Hidden"];\nconst things = ["River", "Garden", "Letter", "Train", "Moon", "House", "Song"];\n\nexport const movies: Movie[] = Array.from({ length: 2000 }, (_, i) => ({\n  name: `${colors[i % 5]} ${things[i % 7]} ${i + 1}`,\n  votes: (i * 7919) % 10007,\n}));\n\n/** The movies with the most votes first. This takes a moment. */\nexport function rank(list: Movie[]): Movie[] {\n  console.log(`Ranking ${list.length} movies`);\n  return [...list].sort((a, b) => b.votes - a.votes);\n}\n';

const map = '// Imagine a big library for maps in here.\nconsole.log("Loading the map");\n\nexport default function CinemaMap() {\n  return <p id="map">Cinema Zawya, 15 Emad El-Din Street</p>;\n}\n';

export default {
  minutes: 42,
  intro: {
    en: 'Every second of waiting costs visitors. But don’t guess what is slow. Measure, repair the biggest thing, and measure again.',
    ar: 'كل ثانية انتظار تكلفك زوارًا. لكن لا تخمّن سبب البطء. قِس، وأصلح أكبر مشكلة، ثم قِس من جديد.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Three numbers that visitors feel', ar: 'ثلاثة أرقام يشعر بها الزوار' } },
    {
      type: 'list',
      items: {
        en: ['**LCP**: when is the largest picture or text there? Good is up to 2.5 seconds.', '**CLS**: how much does the page jump while it loads? Good is up to 0.1.', '**INP**: how long after a tap does something happen? Good is up to 200 milliseconds.'],
        ar: ['**LCP**: متى تظهر أكبر صورة أو أكبر نص؟ الجيد حتى 2.5 ثانية.', '**CLS**: كم تقفز الصفحة أثناء التحميل؟ الجيد حتى 0.1.', '**INP**: كم يمر بعد النقرة حتى يحدث شيء؟ الجيد حتى 200 ميلي ثانية.'],
      },
    },
    { type: 'text', text: { en: 'Together they are called **Core Web Vitals**. In Chrome, open the developer tools and then **Lighthouse**. It measures your page and lists what to repair. Your computer is probably faster than the phone of a visitor, so in **Network** also try a slow connection.', ar: 'تسمى معًا **Core Web Vitals**. في Chrome افتح أدوات المطور ثم **Lighthouse**، فيقيس صفحتك ويسرد ما يجب إصلاحه. حاسوبك أسرع غالبًا من هاتف الزائر، فجرّب أيضًا اتصالًا بطيئًا من **Network**.' } },
    { type: 'heading', text: { en: 'Pictures come first', ar: 'ابدأ بالصور' } },
    { type: 'text', text: { en: 'On most slow pages, the pictures are to blame. They are too large, or they push everything down when they arrive. Click the button while you read the text below.', ar: 'في معظم الصفحات البطيئة تكون الصور هي السبب. إما أنها أكبر من اللازم، أو أنها تدفع كل شيء إلى الأسفل حين تصل. انقر الزر وأنت تقرأ النص تحته.' } },
    {
      type: 'live',
      html: {
        en: '<button id="load">Load both pictures</button>\n<div class="columns">\n  <section>\n    <div class="picture"></div>\n    <p>This text jumps away while you read it.</p>\n  </section>\n  <section>\n    <div class="picture reserved"></div>\n    <p>This text stays, because the place was kept free.</p>\n  </section>\n</div>',
        ar: '<button id="load">حمّل الصورتين</button>\n<div class="columns">\n  <section>\n    <div class="picture"></div>\n    <p>يقفز هذا النص بعيدًا وأنت تقرؤه.</p>\n  </section>\n  <section>\n    <div class="picture reserved"></div>\n    <p>يبقى هذا النص مكانه لأن المساحة كانت محجوزة.</p>\n  </section>\n</div>',
      },
      css: '.columns{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}.picture{border-radius:8px}.reserved,.loaded{aspect-ratio:16/9}.reserved{background:#dfeef0}.loaded{background:linear-gradient(#ffb36b,#c2578a)}',
      files: [{ name: 'app.js', code: 'document.querySelector("#load").addEventListener("click", () => {\n  setTimeout(() => {\n    for (const picture of document.querySelectorAll(".picture")) {\n      picture.classList.toggle("loaded");\n    }\n  }, 700);\n});' }],
      caption: { en: 'With `width` and `height` on every `img`, the browser knows the shape and keeps the place free.', ar: 'بوجود `width` و`height` في كل `img` يعرف المتصفح الشكل فيحجز المكان.' },
    },
    { type: 'code', language: 'markup', code: '<!-- The large picture at the top: as soon as possible -->\n<img src="hero.webp" width="1200" height="675" alt="..." fetchpriority="high">\n\n<!-- Pictures further down: only when the visitor comes near -->\n<img src="menu.webp" width="600" height="400" alt="..." loading="lazy">', caption: { en: 'Never put `loading="lazy"` on the picture at the top. It would come later, not sooner.', ar: 'لا تضع `loading="lazy"` أبدًا على الصورة العليا. ستصل متأخرة لا مبكرة.' } },
    { type: 'heading', text: { en: 'Send less JavaScript', ar: 'أرسل JavaScript أقل' } },
    { type: 'text', text: { en: 'A phone has to download, read and run every line you send. So load the big parts that few people open only when they are needed. In React, `lazy` does that, and `Suspense` shows something in the meantime.', ar: 'على الهاتف أن ينزّل كل سطر ترسله ويقرأه ويشغّله. فحمّل الأجزاء الكبيرة التي يفتحها القليلون عند الحاجة فقط. في React تفعل `lazy` ذلك، وتعرض `Suspense` شيئًا في هذه الأثناء.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [
        { name: 'App.tsx', code: 'import { lazy, Suspense, useState } from "react";\n\nconst Editor = lazy(() => import("./Editor.tsx"));\n\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <button onClick={() => setOpen(true)}>Edit the picture</button>\n      {open && (\n        <Suspense fallback={<p>One moment…</p>}>\n          <Editor />\n        </Suspense>\n      )}\n    </>\n  );\n}' },
        { name: 'Editor.tsx', code: 'console.log("The editor has arrived");\n\nexport default function Editor() {\n  return <p>Many large tools…</p>;\n}' },
      ],
      caption: { en: 'The output stays empty until you click. A lazy component has to be the default export of its file.', ar: 'تبقى المخرجات فارغة حتى تنقر. ويجب أن يكون المكوّن المؤجل هو التصدير الافتراضي لملفه.' },
    },
    { type: 'heading', text: { en: 'Don’t do the same work twice', ar: 'لا تكرر العمل نفسه' } },
    { type: 'text', text: { en: 'When a state changes, React runs the component again, and all components inside it. Usually that is so fast that nobody notices. If one step really is slow, there are two tools: **`useMemo`** keeps a result until something it depends on changes, and **`memo`** skips a component whose props are the same as before.', ar: 'عندما تتغير حالة تشغّل React المكوّن من جديد وكل المكوّنات داخله. هذا سريع عادة فلا يلاحظه أحد. وإن كانت خطوة ما بطيئة فعلًا فهناك أداتان: **`useMemo`** تحتفظ بالنتيجة حتى يتغير ما تعتمد عليه، و**`memo`** تتخطى مكوّنًا لم تتغير خصائصه.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { memo, useMemo, useState } from "react";\n\nfunction sum(numbers: number[]) {\n  console.log("Adding up");\n  return numbers.reduce((total, number) => total + number, 0);\n}\n\nconst Total = memo(function Total({ value }: { value: number }) {\n  console.log("Showing the total");\n  return <p>Total: {value}</p>;\n});\n\nexport default function App() {\n  const [numbers, setNumbers] = useState([5, 10]);\n  const [dark, setDark] = useState(false);\n  const total = useMemo(() => sum(numbers), [numbers]);\n\n  return (\n    <div style={{ padding: 12, background: dark ? "#07313d" : "#dfeef0", color: dark ? "white" : "black" }}>\n      <Total value={total} />\n      <button onClick={() => setNumbers([...numbers, 5])}>Add 5</button>{" "}\n      <button onClick={() => setDark(!dark)}>Light or dark</button>\n    </div>\n  );\n}' }],
      caption: { en: 'Changing the colors prints nothing. Now remove `useMemo` and only write `sum(numbers)`, and try again.', ar: 'تغيير الألوان لا يطبع شيئًا. احذف الآن `useMemo` واكتب `sum(numbers)` فقط ثم جرّب من جديد.' },
    },
    { type: 'note', text: { en: 'Don’t wrap everything in these two. Find the slow part first, with the **Profiler** of the React developer tools. New projects can also use the **React Compiler**, which adds most of this by itself.', ar: 'لا تغلّف كل شيء بهاتين الأداتين. ابحث أولًا عن الجزء البطيء بـ **Profiler** في أدوات مطوري React. ويمكن للمشاريع الجديدة أيضًا استخدام **React Compiler** الذي يضيف معظم ذلك وحده.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    html: page,
    task: { en: 'Search in this movie app and watch the output. It ranks 2000 movies again with every letter. Make it do each thing only once.', ar: 'ابحث في تطبيق الأفلام هذا وراقب المخرجات. إنه يرتّب 2000 فيلم من جديد مع كل حرف. اجعله يفعل كل شيء مرة واحدة فقط.' },
    steps: {
      en: ['Rank the movies only once, however much somebody types.', 'The chart shows the same bars while you type. Don’t let it draw them again.', 'Hardly anybody opens the map. Load `CinemaMap.tsx` only after the click.', 'Leave `movies.ts` and `CinemaMap.tsx` as they are.'],
      ar: ['رتّب الأفلام مرة واحدة فقط مهما كتب المستخدم.', 'يعرض الرسم الأعمدة نفسها أثناء الكتابة. لا تدعه يرسمها من جديد.', 'لا يكاد أحد يفتح الخريطة. حمّل `CinemaMap.tsx` بعد النقرة فقط.', 'اترك `movies.ts` و`CinemaMap.tsx` كما هما.'],
    },
    files: [
      { name: 'App.tsx', code: 'import { useState } from "react";\nimport Chart from "./Chart.tsx";\nimport CinemaMap from "./CinemaMap.tsx";\nimport { movies, rank } from "./movies.ts";\n\nexport default function App() {\n  const [query, setQuery] = useState("");\n  const [mapOpen, setMapOpen] = useState(false);\n\n  const ranked = rank(movies);\n  const found = ranked.filter(({ name }) => name.toLowerCase().includes(query.toLowerCase()));\n\n  return (\n    <>\n      <h1>Movies of the year</h1>\n      <Chart movies={ranked} />\n      <label>\n        Search <input value={query} onChange={(event) => setQuery(event.target.value)} />\n      </label>\n      <ol>\n        {found.slice(0, 5).map(({ name }) => <li key={name}>{name}</li>)}\n      </ol>\n      <button onClick={() => setMapOpen(true)}>Where to watch</button>\n      {mapOpen && <CinemaMap />}\n    </>\n  );\n}\n' },
      { name: 'Chart.tsx', code: 'import type { Movie } from "./movies.ts";\n\nexport default function Chart({ movies }: { movies: Movie[] }) {\n  console.log("Drawing the chart");\n  return (\n    <div id="chart">\n      {movies.slice(0, 5).map(({ name, votes }) => (\n        <div key={name} style={{ width: `${votes / 101}%`, margin: "4px 0", background: "#ffd166" }}>{votes}</div>\n      ))}\n    </div>\n  );\n}\n' },
      { name: 'CinemaMap.tsx', code: map },
      { name: 'movies.ts', code: movies },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { lazy, Suspense, useMemo, useState } from "react";\nimport Chart from "./Chart.tsx";\nimport { movies, rank } from "./movies.ts";\n\nconst CinemaMap = lazy(() => import("./CinemaMap.tsx"));\n\nexport default function App() {\n  const [query, setQuery] = useState("");\n  const [mapOpen, setMapOpen] = useState(false);\n\n  const ranked = useMemo(() => rank(movies), []);\n  const found = ranked.filter(({ name }) => name.toLowerCase().includes(query.toLowerCase()));\n\n  return (\n    <>\n      <h1>Movies of the year</h1>\n      <Chart movies={ranked} />\n      <label>\n        Search <input value={query} onChange={(event) => setQuery(event.target.value)} />\n      </label>\n      <ol>\n        {found.slice(0, 5).map(({ name }) => <li key={name}>{name}</li>)}\n      </ol>\n      <button onClick={() => setMapOpen(true)}>Where to watch</button>\n      {mapOpen && (\n        <Suspense fallback={<p>One moment…</p>}>\n          <CinemaMap />\n        </Suspense>\n      )}\n    </>\n  );\n}\n' },
      { name: 'Chart.tsx', code: 'import { memo } from "react";\nimport type { Movie } from "./movies.ts";\n\nexport default memo(function Chart({ movies }: { movies: Movie[] }) {\n  console.log("Drawing the chart");\n  return (\n    <div id="chart">\n      {movies.slice(0, 5).map(({ name, votes }) => (\n        <div key={name} style={{ width: `${votes / 101}%`, margin: "4px 0", background: "#ffd166" }}>{votes}</div>\n      ))}\n    </div>\n  );\n});\n' },
      { name: 'CinemaMap.tsx', code: map },
      { name: 'movies.ts', code: movies },
    ],
    checks: [
      { label: { en: 'The movies are ranked once, and the search still works', ar: 'تُرتَّب الأفلام مرة واحدة ويظل البحث يعمل' }, test: async ({ until, type, all, wait, lines }) => {
        await until(() => all('li').length === 5);
        for (const text of ['g', 'gar', 'garden']) {
          type('input', text);
          await wait(40);
        }
        return all('li').length === 5 && all('li').every((item) => item.textContent!.includes('Garden')) && lines.filter((line) => line === 'Ranking 2000 movies').length === 1;
      } },
      { label: { en: 'The chart is drawn once, however much you type', ar: 'يُرسم المخطط مرة واحدة مهما كتبت' }, test: async ({ until, type, all, wait, lines }) => {
        await until(() => all('#chart > div').length === 5);
        for (const text of ['b', 'bl', 'blue']) {
          type('input', text);
          await wait(40);
        }
        return all('#chart > div').length === 5 && all('li').every((item) => item.textContent!.includes('Blue')) && lines.filter((line) => line === 'Drawing the chart').length === 1;
      } },
      { label: { en: 'The map is loaded only after the click', ar: 'تُحمَّل الخريطة بعد النقرة فقط' }, test: async ({ until, one, all, click, wait, lines }) => {
        await until(() => all('li').length === 5);
        await wait(200);
        if (lines.includes('Loading the map')) return false;
        click('button');
        return (await until(() => one('#map'))) && lines.includes('Loading the map');
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'Your page feels slow. What do you do first?', ar: 'تبدو صفحتك بطيئة. ماذا تفعل أولًا؟' },
      options: [
        { text: { en: 'Put `useMemo` everywhere', ar: 'أضع `useMemo` في كل مكان' }, why: { en: 'If a large picture is the problem, this changes nothing.', ar: 'إذا كانت المشكلة صورة كبيرة فلن يغيّر هذا شيئًا.' } },
        { text: { en: 'Measure it, for example with Lighthouse', ar: 'أقيسها، مثلًا بـ Lighthouse' }, correct: true, why: { en: 'Right. Then you repair what really takes the time.', ar: 'صحيح. ثم تصلح ما يستغرق الوقت فعلًا.' } },
        { text: { en: 'Write it again without React', ar: 'أكتبها من جديد بلا React' }, why: { en: 'A lot of work, and nobody knows whether it helps.', ar: 'عمل كثير ولا أحد يعرف إن كان سيفيد.' } },
      ],
    },
    {
      text: { en: 'You want to tap a button, but the page jumps and you hit an advert. Which number is bad?', ar: 'تريد النقر على زر لكن الصفحة تقفز فتصيب إعلانًا. أي رقم سيئ؟' },
      options: [
        { text: { en: 'LCP', ar: 'LCP' }, why: { en: 'It says when the largest thing is there.', ar: 'يخبرك متى يظهر أكبر عنصر.' } },
        { text: { en: 'INP', ar: 'INP' }, why: { en: 'It says how fast the page answers a tap.', ar: 'يخبرك بسرعة استجابة الصفحة للنقرة.' } },
        { text: { en: 'CLS', ar: 'CLS' }, correct: true, why: { en: 'Right. Keep the place free for things that arrive later.', ar: 'صحيح. احجز المكان لما يصل لاحقًا.' } },
      ],
    },
    {
      text: { en: '`Chart` is wrapped in `memo`, but it still draws every time. Why could that be?', ar: '`Chart` مغلّف بـ `memo` لكنه يُرسم كل مرة. ما السبب المحتمل؟' },
      options: [
        { text: { en: 'It gets a new array each time, such as `movies.slice(0, 5)`', ar: 'يحصل كل مرة على مصفوفة جديدة مثل `movies.slice(0, 5)`' }, correct: true, why: { en: 'Right. The same content is not the same array. Keep it with `useMemo`.', ar: 'صحيح. المحتوى نفسه لا يعني المصفوفة نفسها. احتفظ بها بـ `useMemo`.' } },
        { text: { en: '`memo` only works for buttons', ar: '`memo` تعمل مع الأزرار فقط' }, why: { en: 'It works for every component.', ar: 'تعمل مع كل المكوّنات.' } },
        { text: { en: 'The chart has too many bars', ar: 'في المخطط أعمدة كثيرة' }, why: { en: 'That makes drawing slower, but not more frequent.', ar: 'هذا يبطئ الرسم لكنه لا يزيد مراته.' } },
      ],
    },
  ],
  reading: [
    { title: 'Web Vitals', source: 'web.dev', url: 'https://web.dev/articles/vitals', note: { en: 'The three numbers, explained by the people who chose them.', ar: 'الأرقام الثلاثة كما يشرحها من اختاروها. بالإنجليزية.' } },
    { title: 'useMemo', source: 'React', url: 'https://react.dev/reference/react/useMemo', note: { en: 'Also explains when you don’t need it. In English.', ar: 'تشرح أيضًا متى لا تحتاج إليها. بالإنجليزية.' } },
  ],
} satisfies Lesson;
