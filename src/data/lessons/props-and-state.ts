import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 38,
  intro: {
    en: 'Props come from outside, like the settings of a machine. State is what a component remembers by itself. Once you know which of the two a value is, half of React is clear.',
    ar: 'تأتي الخصائص من الخارج مثل إعدادات آلة. أما الحالة فهي ما يتذكره المكوّن بنفسه. متى عرفت أيهما تكون القيمة اتضح لك نصف React.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Why a normal variable is not enough', ar: 'لماذا لا يكفي متغير عادي' } },
    { type: 'text', text: { en: 'Click the button and watch the output. The variable counts, but the page stays at 0, because nobody told React to look again.', ar: 'انقر على الزر وراقب الناتج. المتغير يعدّ، لكن الصفحة تبقى عند 0 لأن أحدًا لم يخبر React أن تنظر من جديد.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'export default function App() {\n  let likes = 0;\n\n  function like() {\n    likes = likes + 1;\n    console.log("likes is now", likes);\n  }\n\n  return <button onClick={like}>Likes: {likes}</button>;\n}' }],
    },
    { type: 'heading', text: { en: 'useState: a memory that updates the page', ar: 'useState: ذاكرة تحدّث الصفحة' } },
    { type: 'text', text: { en: '`useState` gives you two things: the current value, and a function to change it. When you call that function, React runs your component again with the new value and updates only what is different on the page.', ar: 'تعطيك `useState` شيئين: القيمة الحالية ودالة لتغييرها. حين تستدعي تلك الدالة تشغّل React مكوّنك من جديد بالقيمة الجديدة، ولا تحدّث في الصفحة إلا ما اختلف.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { useState } from "react";\n\nfunction LikeButton({ name }: { name: string }) {\n  const [likes, setLikes] = useState(0);\n  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      {name}: {likes}\n    </button>\n  );\n}\n\nexport default function App() {\n  return (\n    <p>\n      <LikeButton name="Tea" /> <LikeButton name="Coffee" />\n    </p>\n  );\n}' }],
      caption: { en: 'Each button has a memory of its own. `name` is a prop, `likes` is state.', ar: 'لكل زر ذاكرته الخاصة. `name` خاصية و`likes` حالة.' },
    },
    { type: 'note', text: { en: 'Pass the function, don’t call it: `onClick={like}`. With `onClick={like()}` it would run while the page is being drawn, not when somebody clicks.', ar: 'مرر الدالة ولا تستدعها: `onClick={like}`. أما `onClick={like()}` فتشغّلها أثناء رسم الصفحة لا عند النقر.' } },
    { type: 'heading', text: { en: 'Replace, never repair', ar: 'استبدل ولا تعدّل' } },
    { type: 'text', text: { en: 'React notices a change because it gets a **new** value. If you change something inside the old object or list, it is still the same object, and nothing happens. So make a copy with `...` and change that.', ar: 'تلاحظ React التغيير لأنها تحصل على قيمة **جديدة**. إذا غيّرت شيئًا داخل الكائن أو القائمة القديمة بقي الكائن نفسه ولم يحدث شيء. لذلك انسخ بـ `...` وغيّر النسخة.' } },
    { type: 'code', language: 'tsx', code: 'const [user, setUser] = useState({ name: "Lina", city: "Cairo" });\nconst [tags, setTags] = useState(["news"]);\n\n// Wrong: the same object as before\nuser.city = "Giza";\nsetUser(user);\n\n// Right: a new object, a new list\nsetUser({ ...user, city: "Giza" });\nsetTags([...tags, "sport"]);\nsetTags(tags.filter((tag) => tag !== "news"));' },
    { type: 'heading', text: { en: 'When two components need the same value', ar: 'حين يحتاج مكوّنان إلى القيمة نفسها' } },
    { type: 'text', text: { en: 'Then it belongs to neither of them, but to the component that **contains both**. The value travels down as a prop. And the child reports back through a function that also came as a prop. Values go down, events go up.', ar: 'عندها لا تخص أيًا منهما، بل المكوّن الذي **يضمهما معًا**. تنزل القيمة كخاصية، ويبلغ الابن عن الأحداث عبر دالة وصلته كخاصية أيضًا. القيم تنزل والأحداث تصعد.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { useState } from "react";\n\ninterface SliderProps {\n  value: number;\n  onChange: (value: number) => void;\n}\n\nfunction Slider({ value, onChange }: SliderProps) {\n  return (\n    <input\n      type="range"\n      min={14}\n      max={48}\n      value={value}\n      onChange={(event) => onChange(Number(event.target.value))}\n    />\n  );\n}\n\nfunction Preview({ size }: { size: number }) {\n  return <p style={{ fontSize: size }}>Hello in {size} pixels</p>;\n}\n\nexport default function App() {\n  const [size, setSize] = useState(20);\n  return (\n    <>\n      <Slider value={size} onChange={setSize} />\n      <Preview size={size} />\n    </>\n  );\n}' }],
      caption: { en: '`Slider` remembers nothing. It shows what it is told, and reports what the visitor does.', ar: 'لا يتذكر `Slider` شيئًا. يعرض ما يقال له ويبلغ عما يفعله الزائر.' },
    },
    { type: 'heading', text: { en: 'Don’t remember what you can calculate', ar: 'لا تتذكر ما تستطيع حسابه' } },
    { type: 'text', text: { en: 'A total, a filtered list, "is the cart empty": all of these follow from other values. Calculate them while drawing. State that repeats other state will sooner or later contradict it.', ar: 'المجموع، والقائمة المرشّحة، و«هل السلة فارغة»: كلها تنتج عن قيم أخرى، فاحسبها أثناء الرسم. الحالة التي تكرر حالة أخرى ستناقضها عاجلًا أو آجلًا.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    task: { en: 'Build the ticket picker of a museum. An adult pays 80 pounds, a child 40.', ar: 'ابنِ أداة اختيار تذاكر لمتحف. يدفع البالغ 80 جنيهًا والطفل 40.' },
    steps: {
      en: ['Complete `Counter.tsx`. It gets `count` and `onChange` as props, and has no state of its own.', 'Its button `+` reports one more, and `−` one less. At 0, the minus button is `disabled`.', 'In `App.tsx`, remember the number of adults and children, and show a counter for each.', 'Show the total in `.total`. Calculate it, don’t put it into state.'],
      ar: ['أكمل `Counter.tsx`. يحصل على `count` و`onChange` كخصائص، ولا حالة خاصة به.', 'يبلغ زر `+` عن واحد أكثر، و`−` عن واحد أقل. عند 0 يكون زر الناقص `disabled`.', 'تذكّر في `App.tsx` عدد البالغين وعدد الأطفال، واعرض عدّادًا لكل منهما.', 'اعرض المجموع في `.total`. احسبه ولا تضعه في الحالة.'],
    },
    html: page,
    css: '.counter{display:flex;align-items:center;gap:12px;margin-block:12px}.counter span:first-child{min-width:90px}.count{min-width:2ch;text-align:center;font-weight:700}.total{font-size:1.5rem;font-weight:700}',
    files: [
      { name: 'App.tsx', code: 'import Counter from "./Counter.tsx";\n\nexport default function App() {\n  return (\n    <main>\n      <h1>Museum tickets</h1>\n      <Counter label="Adults" />\n      <Counter label="Children" />\n      <p>\n        Total: <span className="total">0</span> pounds\n      </p>\n    </main>\n  );\n}\n' },
      { name: 'Counter.tsx', code: 'interface CounterProps {\n  label: string;\n}\n\nexport default function Counter({ label }: CounterProps) {\n  return (\n    <div className="counter">\n      <span>{label}</span>\n      <button className="minus">−</button>\n      <span className="count">0</span>\n      <button className="plus">+</button>\n    </div>\n  );\n}\n' },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { useState } from "react";\nimport Counter from "./Counter.tsx";\n\nexport default function App() {\n  const [adults, setAdults] = useState(0);\n  const [children, setChildren] = useState(0);\n  const total = adults * 80 + children * 40;\n\n  return (\n    <main>\n      <h1>Museum tickets</h1>\n      <Counter label="Adults" count={adults} onChange={setAdults} />\n      <Counter label="Children" count={children} onChange={setChildren} />\n      <p>\n        Total: <span className="total">{total}</span> pounds\n      </p>\n    </main>\n  );\n}\n' },
      { name: 'Counter.tsx', code: 'interface CounterProps {\n  label: string;\n  count: number;\n  onChange: (count: number) => void;\n}\n\nexport default function Counter({ label, count, onChange }: CounterProps) {\n  return (\n    <div className="counter">\n      <span>{label}</span>\n      <button className="minus" disabled={count === 0} onClick={() => onChange(count - 1)}>−</button>\n      <span className="count">{count}</span>\n      <button className="plus" onClick={() => onChange(count + 1)}>+</button>\n    </div>\n  );\n}\n' },
    ],
    types: [
      { label: { en: '`Counter` needs `label`, `count` and `onChange`', ar: 'يحتاج `Counter` إلى `label` و`count` و`onChange`' }, allows: ['const a = <Counter label="A" count={1} onChange={(n: number) => {}} />;'], refuses: ['const a = <Counter label="A" />;', 'const a = <Counter label="A" count="1" onChange={() => {}} />;', 'const a = <Counter label="A" count={1} />;'] },
    ],
    checks: [
      { label: { en: 'Two adults and one child cost 200 pounds', ar: 'بالغان وطفل واحد يدفعون 200 جنيه' }, test: async ({ all, text, until }) => {
        await until(() => all('.plus').length === 2);
        const [adults, children] = all('.plus');
        adults.click();
        await until(() => all('.count')[0].textContent === '1');
        adults.click();
        children.click();
        return until(() => all('.count').map((item) => item.textContent).join() === '2,1' && text('.total') === '200');
      } },
      { label: { en: 'Minus takes one away again', ar: 'زر الناقص ينقص واحدًا' }, test: async ({ all, text, until }) => {
        await until(() => all('.plus').length === 2);
        all('.plus')[1].click();
        const one = await until(() => text('.total') === '40');
        all('.minus')[1].click();
        return one && until(() => all('.count')[1].textContent === '0' && text('.total') === '0');
      } },
      { label: { en: 'At 0, minus can’t be pressed, but it can after a plus', ar: 'عند 0 لا يمكن ضغط الناقص، ويمكن ذلك بعد الزيادة' }, test: async ({ all, until }) => {
        await until(() => all('.minus').length === 2);
        const [minus] = all<HTMLButtonElement>('.minus');
        const before = minus.disabled;
        all('.plus')[0].click();
        return before && until(() => !all<HTMLButtonElement>('.minus')[0].disabled && all<HTMLButtonElement>('.minus')[1].disabled);
      } },
      { label: { en: 'There are only two states, and `Counter` has none', ar: 'توجد حالتان فقط، ولا حالة في `Counter`' }, test: async ({ code, load }) => (code.match(/useState\(/g) ?? []).length === 2 && !String((await load('Counter.tsx')).default).includes('useState') },
    ],
  },
  quiz: [
    {
      text: { en: 'Which of these is state?', ar: 'أي من هذه حالة؟' },
      options: [
        { text: { en: 'The text the visitor is typing right now', ar: 'النص الذي يكتبه الزائر الآن' }, correct: true, why: { en: 'Right. It changes over time, and nothing else tells you what it is.', ar: 'صحيح. يتغير مع الوقت ولا يخبرك به شيء آخر.' } },
        { text: { en: 'The number of items in a list you already have', ar: 'عدد العناصر في قائمة لديك' }, why: { en: 'That is `list.length`. Calculate it.', ar: 'هذا هو `list.length`، فاحسبه.' } },
        { text: { en: 'The title a parent passes in', ar: 'العنوان الذي يمرره المكوّن الأب' }, why: { en: 'That is a prop.', ar: 'هذه خاصية.' } },
      ],
    },
    {
      text: { en: '`items.push("tea"); setItems(items);` Why does the page not change?', ar: '`items.push("tea"); setItems(items);` لماذا لا تتغير الصفحة؟' },
      options: [
        { text: { en: '`push` doesn’t work in React', ar: 'لا تعمل `push` في React' }, why: { en: 'It works, but it changes the old list.', ar: 'تعمل، لكنها تغيّر القائمة القديمة.' } },
        { text: { en: 'It is still the same list, so React sees no change', ar: 'ما زالت القائمة نفسها، فلا ترى React تغييرًا' }, correct: true, why: { en: 'Right. `setItems([...items, "tea"])` gives it a new one.', ar: 'صحيح. تعطيها `setItems([...items, "tea"])` قائمة جديدة.' } },
        { text: { en: 'You have to reload the page', ar: 'يجب إعادة تحميل الصفحة' }, why: { en: 'Then the state would be gone.', ar: 'عندها تضيع الحالة.' } },
      ],
    },
    {
      text: { en: 'A search box and a result list both need the search text. Where does it live?', ar: 'يحتاج مربع البحث وقائمة النتائج كلاهما إلى نص البحث. أين يعيش؟' },
      options: [
        { text: { en: 'In both, and you keep them equal', ar: 'في كليهما مع إبقائهما متساويين' }, why: { en: 'Two copies drift apart sooner or later.', ar: 'ستختلف النسختان عاجلًا أو آجلًا.' } },
        { text: { en: 'In a global variable', ar: 'في متغير عام' }, why: { en: 'React doesn’t notice when it changes.', ar: 'لا تلاحظ React تغيّره.' } },
        { text: { en: 'In the component that contains both', ar: 'في المكوّن الذي يضمهما معًا' }, correct: true, why: { en: 'Right. From there it goes down to both as a prop.', ar: 'صحيح. ومن هناك ينزل إليهما كخاصية.' } },
      ],
    },
  ],
  reading: [
    { title: 'State: A Component’s Memory', source: 'React', url: 'https://react.dev/learn/state-a-components-memory', note: { en: 'The official chapter, with exercises. In English.', ar: 'الفصل الرسمي مع تمارين. بالإنجليزية.' } },
    { title: 'Sharing State Between Components', source: 'React', url: 'https://react.dev/learn/sharing-state-between-components', note: { en: 'More about values going down and events going up. In English.', ar: 'المزيد عن نزول القيم وصعود الأحداث. بالإنجليزية.' } },
  ],
} satisfies Lesson;
