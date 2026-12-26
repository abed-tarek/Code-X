import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 38,
  intro: {
    en: 'Nearly every app is a list and a form: messages and a text box, products and a search, tasks and "add". In React both follow one idea: the data is in state, and the page is a picture of it.',
    ar: 'كل تطبيق تقريبًا قائمة ونموذج: رسائل ومربع نص، منتجات وبحث، مهام وزر «أضف». في React يتبع الاثنان فكرة واحدة: البيانات في الحالة، والصفحة صورة لها.',
  },
  blocks: [
    { type: 'heading', text: { en: 'From a list of data to a list on the page', ar: 'من قائمة بيانات إلى قائمة في الصفحة' } },
    { type: 'text', text: { en: 'You know `map`: it turns each element into something new. Here it turns each object into JSX.', ar: 'أنت تعرف `map`: تحوّل كل عنصر إلى شيء جديد. وهنا تحوّل كل كائن إلى JSX.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'const cities = [\n  { id: 1, name: "Cairo", people: 10 },\n  { id: 2, name: "Alexandria", people: 5 },\n  { id: 3, name: "Aswan", people: 1 },\n];\n\nexport default function App() {\n  const large = cities.filter((city) => city.people > 2);\n  return (\n    <ul>\n      {large.map((city) => (\n        <li key={city.id}>\n          {city.name}: {city.people} million\n        </li>\n      ))}\n    </ul>\n  );\n}' }],
      caption: { en: 'Remove `key={city.id}`, run it, and read the output.', ar: 'احذف `key={city.id}` وشغّل المثال واقرأ الناتج.' },
    },
    { type: 'heading', text: { en: 'What the key is for', ar: 'ما فائدة المفتاح (key)' } },
    { type: 'text', text: { en: 'If a list changes, React has to know which row is which. The `key` is the name tag. It must be **different** for each row and stay **the same** for as long as the thing exists. Use the `id` of your data.', ar: 'إذا تغيرت القائمة فعلى React أن تعرف أي صف هو أي صف. المفتاح `key` هو بطاقة الاسم. يجب أن يكون **مختلفًا** لكل صف وأن يبقى **نفسه** ما دام الشيء موجودًا. استخدم `id` من بياناتك.' } },
    { type: 'note', text: { en: 'The position in the list is a bad key. If you delete the first row, every other row gets a new number, and what was typed in row 2 suddenly stands in row 1.', ar: 'الموضع في القائمة مفتاح سيئ. إذا حذفت الصف الأول حصلت كل الصفوف الأخرى على رقم جديد، وما كُتب في الصف 2 يظهر فجأة في الصف 1.' } },
    { type: 'heading', text: { en: 'Show something only sometimes', ar: 'أظهر شيئًا أحيانًا فقط' } },
    { type: 'code', language: 'tsx', code: '// Either this or that\n{items.length === 0 ? <p>Nothing here yet.</p> : <List items={items} />}\n\n// This or nothing\n{isNew && <strong>New!</strong>}', caption: { en: 'Be careful with `count && …`: if `count` is 0, the page shows a 0. Write `count > 0 && …`.', ar: 'انتبه مع `count && …`: إذا كان `count` صفرًا عرضت الصفحة 0. اكتب `count > 0 && …`.' } },
    { type: 'heading', text: { en: 'Inputs with a memory', ar: 'حقول لها ذاكرة' } },
    { type: 'text', text: { en: 'Give an input its `value` from state, and change the state in `onChange`. Then your code always knows what is in the field, can react while the visitor types, and can also empty it.', ar: 'أعطِ الحقل قيمته `value` من الحالة، وغيّر الحالة في `onChange`. عندها تعرف شيفرتك دائمًا ما في الحقل، وتستطيع التفاعل أثناء الكتابة، وتستطيع تفريغه أيضًا.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { useState } from "react";\n\nconst names = ["Amal", "Basma", "Karim", "Lina", "Omar"];\n\nexport default function App() {\n  const [search, setSearch] = useState("");\n  const found = names.filter((name) =>\n    name.toLowerCase().includes(search.toLowerCase())\n  );\n\n  return (\n    <>\n      <label>\n        Search{" "}\n        <input value={search} onChange={(event) => setSearch(event.target.value)} />\n      </label>\n      {search !== "" && <button onClick={() => setSearch("")}>Clear</button>}\n      <ul>\n        {found.map((name) => <li key={name}>{name}</li>)}\n      </ul>\n      {found.length === 0 && <p>Nobody called “{search}”.</p>}\n    </>\n  );\n}' }],
      caption: { en: '`found` is not state. It is calculated again with every letter.', ar: '`found` ليست حالة، بل تُحسب من جديد مع كل حرف.' },
    },
    { type: 'heading', text: { en: 'Sending a form', ar: 'إرسال نموذج' } },
    { type: 'text', text: { en: 'Put the fields in a `<form>` and listen to `onSubmit`. Then Enter works too, and phones show the right key. As before, `preventDefault` stops the browser from loading a new page.', ar: 'ضع الحقول داخل `<form>` واستمع إلى `onSubmit`. عندها يعمل Enter أيضًا وتعرض الهواتف المفتاح المناسب. وكما سبق تمنع `preventDefault` المتصفح من تحميل صفحة جديدة.' } },
    { type: 'code', language: 'tsx', code: 'function add(event: React.FormEvent) {\n  event.preventDefault();\n  const text = draft.trim();\n  if (text === "") return;\n  setItems([...items, { id: crypto.randomUUID(), text }]);\n  setDraft("");\n}\n\n<form onSubmit={add}>…</form>', caption: { en: 'For new entries, `crypto.randomUUID()` creates an `id` that nobody else has.', ar: 'تنشئ `crypto.randomUUID()` للعناصر الجديدة `id` لا يملكه غيرها.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    task: { en: 'Build a shopping list to which you can add things, tick them off, and remove them.', ar: 'ابنِ قائمة مشتريات تستطيع الإضافة إليها والتأشير على عناصرها وحذفها.' },
    steps: {
      en: ['Show each item as an `li` with a checkbox, its name and a button `.remove`.', 'Sending the form adds the item at the end and empties the field. Empty text, or only spaces, adds nothing.', 'The checkbox shows whether the item is `done`, and changes it.', '`.remove` takes away only this item.', '`.left` shows how many are still to buy. If the list is empty, show the text `Nothing to buy` in `.empty`.'],
      ar: ['اعرض كل عنصر في `li` فيه مربع اختيار واسمه وزر `.remove`.', 'يضيف إرسال النموذج العنصر في النهاية ويفرغ الحقل. النص الفارغ أو المسافات وحدها لا تضيف شيئًا.', 'يعرض مربع الاختيار هل العنصر `done` ويغيّر ذلك.', 'يحذف `.remove` هذا العنصر فقط.', 'يعرض `.left` عدد ما بقي للشراء. إذا كانت القائمة فارغة فاعرض النص `Nothing to buy` في `.empty`.'],
    },
    html: page,
    css: 'ul{padding:0;list-style:none}li{display:flex;align-items:center;gap:10px;margin-block:8px}li span{flex:1}.done{text-decoration:line-through;opacity:.6}form{display:flex;gap:8px}',
    files: [{ name: 'App.tsx', code: 'import { useState } from "react";\n\ninterface Item {\n  id: string;\n  name: string;\n  done: boolean;\n}\n\nconst start: Item[] = [\n  { id: "a", name: "Bread", done: false },\n  { id: "b", name: "Milk", done: true },\n];\n\nexport default function App() {\n  const [items, setItems] = useState(start);\n\n  return (\n    <main>\n      <h1>Shopping</h1>\n      <form>\n        <input name="name" aria-label="What do you need?" />\n        <button>Add</button>\n      </form>\n      <ul></ul>\n      <p>\n        To buy: <span className="left"></span>\n      </p>\n    </main>\n  );\n}\n' }],
    solution: [{ name: 'App.tsx', code: 'import { useState } from "react";\n\ninterface Item {\n  id: string;\n  name: string;\n  done: boolean;\n}\n\nconst start: Item[] = [\n  { id: "a", name: "Bread", done: false },\n  { id: "b", name: "Milk", done: true },\n];\n\nexport default function App() {\n  const [items, setItems] = useState(start);\n  const [draft, setDraft] = useState("");\n  const left = items.filter((item) => !item.done).length;\n\n  function add(event: React.FormEvent) {\n    event.preventDefault();\n    const name = draft.trim();\n    if (name === "") return;\n    setItems([...items, { id: crypto.randomUUID(), name, done: false }]);\n    setDraft("");\n  }\n\n  function toggle(id: string) {\n    setItems(items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));\n  }\n\n  function remove(id: string) {\n    setItems(items.filter((item) => item.id !== id));\n  }\n\n  return (\n    <main>\n      <h1>Shopping</h1>\n      <form onSubmit={add}>\n        <input\n          name="name"\n          aria-label="What do you need?"\n          value={draft}\n          onChange={(event) => setDraft(event.target.value)}\n        />\n        <button>Add</button>\n      </form>\n      <ul>\n        {items.map((item) => (\n          <li key={item.id}>\n            <input\n              type="checkbox"\n              aria-label={item.name}\n              checked={item.done}\n              onChange={() => toggle(item.id)}\n            />\n            <span className={item.done ? "done" : ""}>{item.name}</span>\n            <button className="remove" onClick={() => remove(item.id)}>Remove</button>\n          </li>\n        ))}\n      </ul>\n      {items.length === 0 && <p className="empty">Nothing to buy</p>}\n      <p>\n        To buy: <span className="left">{left}</span>\n      </p>\n    </main>\n  );\n}\n' }],
    checks: [
      { label: { en: 'Bread and Milk are in the list, and only Milk is ticked', ar: 'Bread وMilk في القائمة، والتأشير على Milk فقط' }, test: async ({ all, until }) => until(() => all('li').length === 2 && all('li')[0].textContent!.includes('Bread') && all('li')[1].textContent!.includes('Milk') && all<HTMLInputElement>('li input[type=checkbox]').map((box) => box.checked).join() === 'false,true') },
      { label: { en: 'A new item is added at the end, and the field is empty again', ar: 'يضاف العنصر الجديد في النهاية ويفرغ الحقل' }, test: async ({ all, one, type, send, until, reloaded, text }) => {
        await until(() => all('li').length === 2);
        type('form input', 'Rice');
        await until(() => one<HTMLInputElement>('form input')!.value === 'Rice');
        send('form');
        return until(() => all('li').length === 3 && all('li')[2].textContent!.includes('Rice') && one<HTMLInputElement>('form input')!.value === '' && text('.left') === '2' && !reloaded());
      } },
      { label: { en: 'Only spaces add nothing', ar: 'المسافات وحدها لا تضيف شيئًا' }, test: async ({ all, type, send, until, wait, reloaded }) => {
        await until(() => all('li').length === 2);
        type('form input', '   ');
        await wait(50);
        send('form');
        await wait(150);
        const same = all('li').length === 2;
        type('form input', 'Tea');
        await wait(50);
        send('form');
        return same && !reloaded() && until(() => all('li').length === 3);
      } },
      { label: { en: 'Ticking an item changes how many are left', ar: 'التأشير على عنصر يغيّر عدد الباقي' }, test: async ({ all, text, until }) => {
        const before = await until(() => text('.left') === '1');
        all('li input[type=checkbox]')[0].click();
        const none = await until(() => text('.left') === '0' && all<HTMLInputElement>('li input[type=checkbox]')[0].checked);
        all('li input[type=checkbox]')[1].click();
        return before && none && until(() => text('.left') === '1' && !all<HTMLInputElement>('li input[type=checkbox]')[1].checked);
      } },
      { label: { en: 'Removing takes away the right item, and in the end `.empty` appears', ar: 'يحذف الزر العنصر الصحيح، وفي النهاية يظهر `.empty`' }, test: async ({ all, one, text, until }) => {
        await until(() => all('.remove').length === 2);
        const early = one('.empty') !== null;
        all('.remove')[0].click();
        const right = await until(() => all('li').length === 1 && all('li')[0].textContent!.includes('Milk'));
        all('.remove')[0].click();
        return !early && right && until(() => all('li').length === 0 && text('.empty') === 'Nothing to buy');
      } },
      { label: { en: 'Every row has a `key`, so React has nothing to warn about', ar: 'لكل صف `key`، فلا تحذير لدى React' }, test: async ({ all, lines, until }) => (await until(() => all('li').length === 2)) && !lines.some((line) => line.includes('key')) },
    ],
  },
  quiz: [
    {
      text: { en: 'Which is the best `key` for a list of messages?', ar: 'ما أفضل `key` لقائمة رسائل؟' },
      options: [
        { text: { en: 'The position in the list', ar: 'الموضع في القائمة' }, why: { en: 'It changes as soon as something is added or removed before it.', ar: 'يتغير بمجرد إضافة شيء أو حذفه قبله.' } },
        { text: { en: '`message.id`', ar: '`message.id`' }, correct: true, why: { en: 'Right. It is unique and never changes.', ar: 'صحيح. هو فريد ولا يتغير أبدًا.' } },
        { text: { en: '`Math.random()`', ar: '`Math.random()`' }, why: { en: 'Then every row is new each time, and React builds all of them again.', ar: 'عندها يكون كل صف جديدًا في كل مرة فتبنيها React كلها من جديد.' } },
      ],
    },
    {
      text: { en: 'An input has `value={name}` but no `onChange`. What happens when you type?', ar: 'لحقل `value={name}` دون `onChange`. ماذا يحدث عند الكتابة؟' },
      options: [
        { text: { en: 'Nothing, the field keeps showing the state', ar: 'لا شيء، يظل الحقل يعرض الحالة' }, correct: true, why: { en: 'Right. The state didn’t change, so the picture doesn’t either.', ar: 'صحيح. لم تتغير الحالة فلا تتغير الصورة.' } },
        { text: { en: '`name` changes by itself', ar: 'تتغير `name` وحدها' }, why: { en: 'State only changes when you call its function.', ar: 'لا تتغير الحالة إلا حين تستدعي دالتها.' } },
        { text: { en: 'The page crashes', ar: 'تتعطل الصفحة' }, why: { en: 'React only writes a warning.', ar: 'تكتب React تحذيرًا فقط.' } },
      ],
    },
    {
      text: { en: 'You filter products by a search text. What belongs in state?', ar: 'ترشّح المنتجات بنص بحث. ما الذي يوضع في الحالة؟' },
      options: [
        { text: { en: 'The search text and the filtered list', ar: 'نص البحث والقائمة المرشّحة' }, why: { en: 'The list follows from the text, so you can calculate it.', ar: 'القائمة تنتج عن النص فيمكنك حسابها.' } },
        { text: { en: 'Only the filtered list', ar: 'القائمة المرشّحة فقط' }, why: { en: 'Then nobody knows what is in the field.', ar: 'عندها لا يعرف أحد ما في الحقل.' } },
        { text: { en: 'Only the search text', ar: 'نص البحث فقط' }, correct: true, why: { en: 'Right. Everything else is calculated while drawing.', ar: 'صحيح. ويُحسب الباقي أثناء الرسم.' } },
      ],
    },
  ],
  reading: [
    { title: 'Rendering Lists', source: 'React', url: 'https://react.dev/learn/rendering-lists', note: { en: 'More about map and keys. In English.', ar: 'المزيد عن map والمفاتيح. بالإنجليزية.' } },
    { title: 'Reacting to Input with State', source: 'React', url: 'https://react.dev/learn/reacting-to-input-with-state', note: { en: 'How to plan a form before you write it. In English.', ar: 'كيف تخطط لنموذج قبل كتابته. بالإنجليزية.' } },
  ],
} satisfies Lesson;
