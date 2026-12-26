import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 38,
  intro: {
    en: 'A React app is a single HTML file. Still, people want to send a friend the link to one product, and press the back button. A router looks at the address and shows the matching component, without loading a new page.',
    ar: 'تطبيق React ملف HTML واحد. ومع ذلك يريد الناس إرسال رابط منتج بعينه إلى صديق، والضغط على زر الرجوع. ينظر الموجّه إلى العنوان ويعرض المكوّن المناسب دون تحميل صفحة جديدة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Addresses and components', ar: 'العناوين والمكوّنات' } },
    { type: 'text', text: { en: 'React itself has no router. Most teams add **React Router** with `npm install react-router`. Wrap the app in `BrowserRouter`, and write one `Route` for each kind of page.', ar: 'لا تملك React نفسها موجّهًا. تضيف معظم الفرق **React Router** بالأمر `npm install react-router`. غلّف التطبيق بـ `BrowserRouter` واكتب `Route` لكل نوع من الصفحات.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { BrowserRouter, Link, Route, Routes } from "react-router";\n\nfunction Home() {\n  return <h1>Welcome to Aswan</h1>;\n}\n\nfunction Boats() {\n  return <h1>Boat trips on the Nile</h1>;\n}\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to="/">Home</Link> <Link to="/boats">Boats</Link>\n      </nav>\n      <Routes>\n        <Route path="/" element={<Home />} />\n        <Route path="/boats" element={<Boats />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}' }],
      caption: { en: 'The bar at the top stands for the address bar of the browser. Click the links, or write `/boats` in it and press Enter.', ar: 'يمثل الشريط في الأعلى شريط العنوان في المتصفح. انقر على الروابط أو اكتب فيه `/boats` واضغط Enter.' },
    },
    { type: 'heading', text: { en: 'Link instead of a', ar: 'وسم Link بدل a' } },
    { type: 'text', text: { en: 'An ordinary `<a href>` loads the whole app again, and all state is lost. `Link` only changes the address, and the router does the rest. On the page it is still a real link, so opening it in a new tab works. For other websites, keep using `<a>`.', ar: 'يحمّل `<a href>` العادي التطبيق كله من جديد وتضيع كل الحالة. أما `Link` فيغيّر العنوان فقط ويكمل الموجّه الباقي. وهو في الصفحة رابط حقيقي، فيعمل فتحه في تبويب جديد. وللمواقع الأخرى استمر في استخدام `<a>`.' } },
    { type: 'heading', text: { en: 'One route for a thousand products', ar: 'مسار واحد لألف منتج' } },
    { type: 'text', text: { en: 'A part of the path that starts with a colon fits anything. The component reads it with `useParams`. It is always **text**, and somebody may have typed nonsense, so check whether you find something.', ar: 'الجزء الذي يبدأ بنقطتين في المسار يناسب أي شيء. يقرؤه المكوّن بواسطة `useParams`. وهو دائمًا **نص**، وقد يكتب شخص أي شيء، فتحقق من أنك وجدت ما تبحث عنه.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { BrowserRouter, Link, Route, Routes, useParams } from "react-router";\n\nconst boats = [\n  { id: 1, name: "Felucca", hours: 2 },\n  { id: 2, name: "Dahabiya", hours: 48 },\n];\n\nfunction List() {\n  return (\n    <ul>\n      {boats.map((boat) => (\n        <li key={boat.id}>\n          <Link to={`/boats/${boat.id}`}>{boat.name}</Link>\n        </li>\n      ))}\n    </ul>\n  );\n}\n\nfunction Boat() {\n  const { id } = useParams();\n  const boat = boats.find((one) => String(one.id) === id);\n  if (!boat) return <p>There is no boat number {id}.</p>;\n  return (\n    <>\n      <h1>{boat.name}</h1>\n      <p>{boat.hours} hours</p>\n      <Link to="/">Back to all boats</Link>\n    </>\n  );\n}\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path="/" element={<List />} />\n        <Route path="/boats/:id" element={<Boat />} />\n        <Route path="*" element={<p>This page doesn’t exist.</p>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}' }],
      caption: { en: 'Try `/boats/2`, `/boats/9` and `/hotels`. The star catches every address that no other route knows.', ar: 'جرّب `/boats/2` و`/boats/9` و`/hotels`. تلتقط النجمة كل عنوان لا يعرفه أي مسار آخر.' },
    },
    { type: 'heading', text: { en: 'A frame around all pages', ar: 'إطار حول كل الصفحات' } },
    { type: 'text', text: { en: 'What stands outside of `Routes` stays on every page, such as the menu. `NavLink` is a `Link` that knows whether you are there: it gets the class `active`, and screen readers hear "current page".', ar: 'ما يقع خارج `Routes` يبقى في كل الصفحات، مثل القائمة. و`NavLink` هو `Link` يعرف هل أنت في صفحته: يحصل على الفئة `active` وتسمع قارئات الشاشة «الصفحة الحالية».' } },
    { type: 'heading', text: { en: 'Go somewhere from code', ar: 'الانتقال من الشيفرة' } },
    { type: 'code', language: 'tsx', code: 'const navigate = useNavigate();\n\nasync function order(event: React.FormEvent) {\n  event.preventDefault();\n  await send(cart);\n  navigate("/thanks");\n}', caption: { en: 'For things that happen after an action. If people click on something to get somewhere, use a `Link`.', ar: 'لما يحدث بعد إجراء ما. أما إذا نقر الناس على شيء ليصلوا إلى مكان فاستخدم `Link`.' } },
    { type: 'note', text: { en: 'What belongs in the address? Everything a person would want to send or to find again: the product, the page of results, the search text. Not whether a menu is open.', ar: 'ما الذي يوضع في العنوان؟ كل ما يريد الشخص إرساله أو العثور عليه ثانية: المنتج وصفحة النتائج ونص البحث. لا حالة قائمة مفتوحة.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    task: { en: 'Give this recipe book real pages, so that every recipe has an address of its own.', ar: 'أعطِ كتاب الوصفات هذا صفحات حقيقية، ليكون لكل وصفة عنوانها.' },
    steps: {
      en: ['Set up the routes in `App.tsx`: `/` shows `Home`, `/recipes/:id` shows `Recipe`, and everything else an element `.missing`.', 'In `Home`, each recipe is a `Link` to its page.', '`Recipe` finds its recipe by the `id` in the address. If there is none, it shows `.missing` too.', 'The menu with a `NavLink` called `Recipes` to `/` stays on every page. Give it `end`, so that it isn’t active on the pages below.'],
      ar: ['أعدّ المسارات في `App.tsx`: يعرض `/` المكوّن `Home`، و`/recipes/:id` المكوّن `Recipe`، وكل ما عداهما عنصر `.missing`.', 'في `Home` تكون كل وصفة `Link` إلى صفحتها.', 'يجد `Recipe` وصفته عبر `id` في العنوان. وإن لم توجد فيعرض `.missing` أيضًا.', 'تبقى القائمة وفيها `NavLink` باسم `Recipes` إلى `/` في كل الصفحات. أعطه `end` كي لا يكون نشطًا في الصفحات التي تحته.'],
    },
    html: page,
    css: 'nav{padding-bottom:12px;border-bottom:2px solid #dfeef0}nav a{color:inherit}nav a.active{font-weight:700;text-decoration:none}',
    files: [
      { name: 'App.tsx', code: 'import Home from "./Home.tsx";\nimport Recipe from "./Recipe.tsx";\n\nexport default function App() {\n  return (\n    <>\n      <Home />\n      <Recipe />\n    </>\n  );\n}\n' },
      { name: 'Home.tsx', code: 'import { recipes } from "./recipes.ts";\n\nexport default function Home() {\n  return (\n    <main>\n      <h1>Recipes</h1>\n      <ul>\n        {recipes.map((recipe) => (\n          <li key={recipe.id}>{recipe.name}</li>\n        ))}\n      </ul>\n    </main>\n  );\n}\n' },
      { name: 'Recipe.tsx', code: 'import { recipes } from "./recipes.ts";\n\nexport default function Recipe() {\n  const recipe = recipes[0];\n  return (\n    <main>\n      <h1>{recipe.name}</h1>\n      <p className="needs">{recipe.needs.join(", ")}</p>\n    </main>\n  );\n}\n' },
      { name: 'recipes.ts', code: 'export const recipes = [\n  { id: "koshari", name: "Koshari", needs: ["rice", "lentils", "pasta"] },\n  { id: "shakshuka", name: "Shakshuka", needs: ["eggs", "tomatoes"] },\n  { id: "tabbouleh", name: "Tabbouleh", needs: ["parsley", "bulgur", "lemon"] },\n];\n' },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { BrowserRouter, NavLink, Route, Routes } from "react-router";\nimport Home from "./Home.tsx";\nimport Recipe from "./Recipe.tsx";\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <NavLink to="/" end>Recipes</NavLink>\n      </nav>\n      <Routes>\n        <Route path="/" element={<Home />} />\n        <Route path="/recipes/:id" element={<Recipe />} />\n        <Route path="*" element={<p className="missing">This page doesn’t exist.</p>} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n' },
      { name: 'Home.tsx', code: 'import { Link } from "react-router";\nimport { recipes } from "./recipes.ts";\n\nexport default function Home() {\n  return (\n    <main>\n      <h1>Recipes</h1>\n      <ul>\n        {recipes.map((recipe) => (\n          <li key={recipe.id}>\n            <Link to={`/recipes/${recipe.id}`}>{recipe.name}</Link>\n          </li>\n        ))}\n      </ul>\n    </main>\n  );\n}\n' },
      { name: 'Recipe.tsx', code: 'import { useParams } from "react-router";\nimport { recipes } from "./recipes.ts";\n\nexport default function Recipe() {\n  const { id } = useParams();\n  const recipe = recipes.find((one) => one.id === id);\n  if (!recipe) return <p className="missing">We don’t have this recipe.</p>;\n  return (\n    <main>\n      <h1>{recipe.name}</h1>\n      <p className="needs">{recipe.needs.join(", ")}</p>\n    </main>\n  );\n}\n' },
      { name: 'recipes.ts', code: 'export const recipes = [\n  { id: "koshari", name: "Koshari", needs: ["rice", "lentils", "pasta"] },\n  { id: "shakshuka", name: "Shakshuka", needs: ["eggs", "tomatoes"] },\n  { id: "tabbouleh", name: "Tabbouleh", needs: ["parsley", "bulgur", "lemon"] },\n];\n' },
    ],
    checks: [
      { label: { en: 'The start page shows three links and no recipe', ar: 'تعرض الصفحة الأولى ثلاثة روابط ولا وصفة' }, test: async ({ all, one, text, until }) => until(() => all('li a').length === 3 && text('h1') === 'Recipes' && !one('.needs')) },
      { label: { en: 'A click on Shakshuka leads to its own address', ar: 'النقر على Shakshuka يقود إلى عنوانها' }, test: async ({ all, one, text, until }) => {
        await until(() => all('li a').length === 3);
        all('li a')[1].click();
        return until(() => one<HTMLInputElement>('.codex-address input')!.value === '/recipes/shakshuka' && text('h1') === 'Shakshuka' && text('.needs').includes('eggs') && all('h1').length === 1);
      } },
      { label: { en: 'Someone who opens `/recipes/tabbouleh` directly sees it too', ar: 'من يفتح `/recipes/tabbouleh` مباشرة يراها أيضًا' }, test: async ({ one, type, send, text, until }) => {
        await until(() => one('.codex-address'));
        type('.codex-address input', '/recipes/tabbouleh');
        send('.codex-address');
        return until(() => text('h1') === 'Tabbouleh' && text('.needs').includes('bulgur'));
      } },
      { label: { en: 'Unknown recipes and unknown pages show `.missing`', ar: 'الوصفات والصفحات المجهولة تعرض `.missing`' }, test: async ({ one, all, type, send, until }) => {
        await until(() => one('.codex-address'));
        const early = one('.missing') !== null;
        type('.codex-address input', '/recipes/pizza');
        send('.codex-address');
        const recipe = await until(() => one('.missing') && !one('.needs'));
        type('.codex-address input', '/');
        send('.codex-address');
        const home = await until(() => all('li a').length === 3 && !one('.missing'));
        type('.codex-address input', '/about/us');
        send('.codex-address');
        return !early && recipe && home && until(() => one('.missing') && all('li').length === 0);
      } },
      { label: { en: 'The menu is on every page, leads back, and is only active at the start', ar: 'القائمة في كل صفحة، وتعيدك، ولا تكون نشطة إلا في البداية' }, test: async ({ all, one, click, until }) => {
        const start = await until(() => one('nav a')?.getAttribute('aria-current') === 'page');
        all('li a')[0].click();
        const inside = await until(() => one('.needs') && one('nav a') && !one('nav a')!.hasAttribute('aria-current'));
        click('nav a');
        return start && inside && until(() => all('li a').length === 3 && !one('.needs'));
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'What is lost if you use `<a href="/cart">` inside your app?', ar: 'ماذا يضيع إذا استخدمت `<a href="/cart">` داخل تطبيقك؟' },
      options: [
        { text: { en: 'Nothing, it is the same as `Link`', ar: 'لا شيء، هو مثل `Link`' }, why: { en: 'It looks the same, but the whole app starts again.', ar: 'يبدو مثله لكن التطبيق كله يبدأ من جديد.' } },
        { text: { en: 'All state, because the app is loaded again', ar: 'كل الحالة، لأن التطبيق يُحمّل من جديد' }, correct: true, why: { en: 'Right. And the visitor waits for no reason.', ar: 'صحيح. وينتظر الزائر بلا سبب.' } },
        { text: { en: 'The address', ar: 'العنوان' }, why: { en: 'The address is correct in both cases.', ar: 'العنوان صحيح في الحالتين.' } },
      ],
    },
    {
      text: { en: 'The address is `/users/7`, the path is `/users/:id`. What is `id`?', ar: 'العنوان `/users/7` والمسار `/users/:id`. ما قيمة `id`؟' },
      options: [
        { text: { en: 'The number 7', ar: 'العدد 7' }, why: { en: 'Everything in an address is text. `id === 7` would never be true.', ar: 'كل ما في العنوان نص، ولن يكون `id === 7` صحيحًا أبدًا.' } },
        { text: { en: 'The user with number 7', ar: 'المستخدم رقم 7' }, why: { en: 'You have to look that up yourself.', ar: 'عليك أن تبحث عنه بنفسك.' } },
        { text: { en: 'The text "7"', ar: 'النص "7"' }, correct: true, why: { en: 'Right. Compare it with text, or turn it into a number.', ar: 'صحيح. قارنه بنص أو حوّله إلى عدد.' } },
      ],
    },
    {
      text: { en: 'Which of these belongs in the address?', ar: 'أي من هذه يوضع في العنوان؟' },
      options: [
        { text: { en: 'The search text of a results page', ar: 'نص البحث في صفحة نتائج' }, correct: true, why: { en: 'Right. Then you can share the results, and the back button works.', ar: 'صحيح. عندها يمكن مشاركة النتائج ويعمل زر الرجوع.' } },
        { text: { en: 'Whether the mouse is over a card', ar: 'هل الفأرة فوق بطاقة' }, why: { en: 'Nobody wants to come back to that.', ar: 'لا أحد يريد العودة إلى ذلك.' } },
        { text: { en: 'The password', ar: 'كلمة المرور' }, why: { en: 'Never. Addresses are saved and shared in many places.', ar: 'أبدًا. تُحفظ العناوين وتُشارك في أماكن كثيرة.' } },
      ],
    },
  ],
  reading: [
    { title: 'Routing', source: 'React Router', url: 'https://reactrouter.com/start/declarative/routing', note: { en: 'Routes inside routes, and layouts. In English.', ar: 'مسارات داخل مسارات وتخطيطات. بالإنجليزية.' } },
    { title: 'Navigating', source: 'React Router', url: 'https://reactrouter.com/start/declarative/navigating', note: { en: 'Everything about Link, NavLink and useNavigate. In English.', ar: 'كل شيء عن Link وNavLink وuseNavigate. بالإنجليزية.' } },
  ],
} satisfies Lesson;
