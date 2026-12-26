import { page } from '../react';
import type { Lesson } from '../types';

const picture = '// A small drawing, written as an address.\nexport const cup =\n  "data:image/svg+xml," +\n  encodeURIComponent(\n    \'<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120"><rect width="160" height="120" fill="#ffe3b8"/><path d="M50 40h50v35a20 20 0 0 1-20 20h-10a20 20 0 0 1-20-20z" fill="#07313d"/><path d="M100 50h8a10 10 0 0 1 0 20h-8" fill="none" stroke="#07313d" stroke-width="6"/></svg>\',\n  );\n';

export default {
  minutes: 38,
  intro: {
    en: 'You already know how to build pages that everybody can use. Now you learn to check it: first with a program that finds the common mistakes in a second, then by hand for the rest.',
    ar: 'تعرف بالفعل كيف تبني صفحات يستطيع الجميع استخدامها. الآن تتعلم كيف تتحقق من ذلك: أولًا ببرنامج يجد الأخطاء الشائعة في ثانية، ثم بيدك لما تبقى.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Let a program look first', ar: 'دع برنامجًا ينظر أولًا' } },
    { type: 'text', text: { en: 'The most used checker is called **axe**. It reads the finished page and compares it with rules. Here it runs below the example.', ar: 'أكثر الفاحصات استخدامًا اسمه **axe**. يقرأ الصفحة الجاهزة ويقارنها بالقواعد. وهو يعمل هنا أسفل المثال.' } },
    {
      type: 'live',
      react: true,
      html: page,
      audit: true,
      files: [{ name: 'App.tsx', code: 'export default function App() {\n  return (\n    <main>\n      <h1>Tell us what you think</h1>\n      <p style={{ color: "#9fb3b8" }}>We read every message.</p>\n      <p>\n        Your message <input />\n      </p>\n      <button>Send</button>\n    </main>\n  );\n}' }],
      caption: { en: 'Two problems. For the field, put a `label` around the text and the `input`. For the text, take the color `#41616a`. Then run it again.', ar: 'مشكلتان. للحقل ضع `label` حول النص و`input`. وللنص خذ اللون `#41616a`. ثم شغّله من جديد.' },
    },
    { type: 'heading', text: { en: 'What it finds most often', ar: 'أكثر ما يجده' } },
    {
      type: 'list',
      items: {
        en: ['Text that is too pale. Normal text needs a contrast of at least **4.5 to 1**, large text 3 to 1.', 'Pictures without `alt`.', 'Fields without a label.', 'Buttons and links that only hold an icon. Give them a name with `aria-label="Close"`.', 'Heading levels that are left out.'],
        ar: ['نص باهت جدًا. يحتاج النص العادي إلى تباين **4.5 إلى 1** على الأقل، والنص الكبير إلى 3 إلى 1.', 'صور بلا `alt`.', 'حقول بلا تسمية.', 'أزرار وروابط فيها أيقونة فقط. أعطها اسمًا بـ `aria-label="Close"`.', 'مستويات عناوين مفقودة.'],
      },
    },
    { type: 'heading', text: { en: 'What it can’t know', ar: 'ما لا يستطيع معرفته' } },
    { type: 'text', text: { en: 'This page gets no complaint at all. Now click into it and try to order with the Tab and Enter keys only.', ar: 'لا يعترض الفاحص على هذه الصفحة إطلاقًا. انقر داخلها الآن وحاول أن تطلب بمفتاحي Tab وEnter فقط.' } },
    {
      type: 'live',
      react: true,
      html: page,
      audit: true,
      files: [
        { name: 'App.tsx', code: 'import { useState } from "react";\nimport { cup } from "./cup.ts";\n\nexport default function App() {\n  const [ordered, setOrdered] = useState(false);\n  return (\n    <main>\n      <h1>Tea time</h1>\n      <img src={cup} alt="IMG_2041.jpg" />\n      <div onClick={() => setOrdered(true)} style={{ cursor: "pointer" }}>\n        Order a cup\n      </div>\n      {ordered && <p>It is on its way.</p>}\n    </main>\n  );\n}' },
        { name: 'cup.ts', code: picture },
      ],
      caption: { en: 'The `div` looks fine to a program, but no key reaches it. And there is an `alt`, but it helps nobody.', ar: 'يبدو `div` سليمًا للبرنامج لكن لا مفتاح يصل إليه. ويوجد `alt` لكنه لا يفيد أحدًا.' },
    },
    { type: 'heading', text: { en: 'Five minutes by hand', ar: 'خمس دقائق بيدك' } },
    {
      type: 'list',
      items: {
        en: ['**Put the mouse away.** Do you reach everything with Tab? Do you always see where you are? Does Escape close what has opened?', '**Zoom to 200 percent.** Is anything cut off?', '**Read only the `alt` texts.** Do they say what matters in the picture?', '**Listen to the page.** VoiceOver is on every Mac and iPhone, TalkBack on Android, and NVDA is free for Windows.', '**Imagine it without color.** Does an error still look like an error?'],
        ar: ['**ضع الفأرة جانبًا.** هل تصل إلى كل شيء بـ Tab؟ هل ترى دائمًا أين أنت؟ هل يغلق Escape ما انفتح؟', '**كبّر إلى 200 بالمئة.** هل انقطع شيء؟', '**اقرأ نصوص `alt` وحدها.** هل تقول ما يهم في الصورة؟', '**استمع إلى الصفحة.** يوجد VoiceOver على كل Mac وiPhone، وTalkBack على Android، وNVDA مجاني لنظام Windows.', '**تخيلها بلا ألوان.** هل يبقى الخطأ ظاهرًا كخطأ؟'],
      },
    },
    { type: 'heading', text: { en: 'In your own projects', ar: 'في مشاريعك' } },
    { type: 'text', text: { en: 'Lighthouse in Chrome uses axe too, and there is an extension called axe DevTools. The rules behind it all are called **WCAG**. When a customer or a law asks for something, it is usually level **AA** of these rules.', ar: 'يستخدم Lighthouse في Chrome فاحص axe أيضًا، وهناك إضافة اسمها axe DevTools. القواعد وراء كل ذلك اسمها **WCAG**. وحين يطلب عميل أو قانون شيئًا فالمقصود عادة المستوى **AA** منها.' } },
    { type: 'note', text: { en: 'Your tests help as well. If `getByRole("button", { name: "Close" })` finds the button, a screen reader finds it too.', ar: 'اختباراتك تساعد أيضًا. إذا وجد `getByRole("button", { name: "Close" })` الزر فسيجده قارئ الشاشة كذلك.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    html: page,
    audit: true,
    task: { en: 'A café asks you to check its order page. Repair everything the checker finds, and then what it can’t see.', ar: 'يطلب منك مقهى فحص صفحة الطلبات. أصلح كل ما يجده الفاحص، ثم ما لا يستطيع رؤيته.' },
    steps: {
      en: ['Go through the list of the checker until it finds nothing.', 'Describe the picture for somebody who can’t see it.', 'Then put the mouse away. Something on this page can’t be reached with the keyboard.'],
      ar: ['اعمل على قائمة الفاحص حتى لا يجد شيئًا.', 'صف الصورة لمن لا يستطيع رؤيتها.', 'ثم ضع الفأرة جانبًا. في هذه الصفحة شيء لا تصل إليه لوحة المفاتيح.'],
    },
    files: [
      { name: 'App.tsx', code: 'import { useState } from "react";\nimport { cup } from "./cup.ts";\n\nexport default function App() {\n  const [cups, setCups] = useState(0);\n\n  return (\n    <main>\n      <h1>Café Nile</h1>\n      <img src={cup} />\n      <h3>Mint tea</h3>\n      <p style={{ color: "#a9b8bc" }}>Fresh from our garden, 25 pounds</p>\n      <div className="add" onClick={() => setCups(cups + 1)}>\n        Add a cup\n      </div>\n      <p>\n        Table number <input inputMode="numeric" />\n      </p>\n      <p role="status">Your order: {cups}</p>\n      <button className="empty" onClick={() => setCups(0)}>\n        <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2">\n          <path d="M3 3l10 10M13 3L3 13" />\n        </svg>\n      </button>\n    </main>\n  );\n}\n' },
      { name: 'cup.ts', code: picture },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { useState } from "react";\nimport { cup } from "./cup.ts";\n\nexport default function App() {\n  const [cups, setCups] = useState(0);\n\n  return (\n    <main>\n      <h1>Café Nile</h1>\n      <img src={cup} alt="A dark blue cup of tea" />\n      <h2>Mint tea</h2>\n      <p style={{ color: "#41616a" }}>Fresh from our garden, 25 pounds</p>\n      <button className="add" onClick={() => setCups(cups + 1)}>\n        Add a cup\n      </button>\n      <p>\n        <label>\n          Table number <input inputMode="numeric" />\n        </label>\n      </p>\n      <p role="status">Your order: {cups}</p>\n      <button className="empty" aria-label="Empty the order" onClick={() => setCups(0)}>\n        <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2">\n          <path d="M3 3l10 10M13 3L3 13" />\n        </svg>\n      </button>\n    </main>\n  );\n}\n' },
      { name: 'cup.ts', code: picture },
    ],
    checks: [
      { label: { en: 'The checker finds nothing more', ar: 'لم يعد الفاحص يجد شيئًا' }, test: async ({ until, one, audit }) => (await until(() => one('main h1'))) && Boolean(one('img')) && Boolean(one('input')) && (await audit()).length === 0 },
      { label: { en: 'The picture has a description in words', ar: 'للصورة وصف بالكلمات' }, test: async ({ until, one }) => {
        await until(() => one('img'));
        const alt = one('img')!.getAttribute('alt')?.trim() ?? '';
        return alt.length > 4 && /\s/.test(alt) && !/\.(jpe?g|png|svg|webp)|^(image|picture|photo|صورة) *$/i.test(alt);
      } },
      { label: { en: 'The keyboard reaches "Add a cup", and it counts', ar: 'تصل لوحة المفاتيح إلى "Add a cup" ويزيد العدد' }, test: async ({ until, all, text }) => {
        await until(() => text('[role="status"]'));
        const add = all('button').find((button) => /cup/i.test(button.textContent! + button.ariaLabel) && button.tabIndex >= 0);
        if (!add) return false;
        add.click();
        return until(() => /1/.test(text('[role="status"]')));
      } },
      { label: { en: 'The cross still empties the order, and has a name that says so', ar: 'ما زالت العلامة × تفرغ الطلب ولها اسم يقول ذلك' }, test: async ({ until, one, all, text }) => {
        await until(() => text('[role="status"]'));
        const add = all('button, .add').find((item) => /cup/i.test(item.textContent!));
        const empty = one('svg')!.closest('button');
        if (!add || !empty) return false;
        const name = empty.ariaLabel || empty.title || empty.textContent || (empty.hasAttribute('aria-labelledby') && 'named');
        add.click();
        if (!name || !(await until(() => /1/.test(text('[role="status"]'))))) return false;
        empty.click();
        return until(() => /0/.test(text('[role="status"]')));
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'The checker finds nothing. What do you know now?', ar: 'لا يجد الفاحص شيئًا. ماذا تعرف الآن؟' },
      options: [
        { text: { en: 'Everybody can use the page', ar: 'يستطيع الجميع استخدام الصفحة' }, why: { en: 'You saw a page above without complaints that no keyboard could use.', ar: 'رأيت أعلاه صفحة بلا اعتراض لا تستطيع أي لوحة مفاتيح استخدامها.' } },
        { text: { en: 'The common mistakes are gone, and the check by hand can start', ar: 'زالت الأخطاء الشائعة ويمكن أن يبدأ الفحص اليدوي' }, correct: true, why: { en: 'Right. A program finds only part of the problems.', ar: 'صحيح. لا يجد البرنامج إلا جزءًا من المشكلات.' } },
        { text: { en: 'The page is fast', ar: 'الصفحة سريعة' }, why: { en: 'It doesn’t measure that.', ar: 'هو لا يقيس ذلك.' } },
      ],
    },
    {
      text: { en: 'A button only shows a magnifying glass. How does it get a name?', ar: 'زر لا يظهر فيه إلا عدسة مكبرة. كيف يحصل على اسم؟' },
      options: [
        { text: { en: '`aria-label="Search"`', ar: '`aria-label="Search"`' }, correct: true, why: { en: 'Right. A screen reader now says "Search, button".', ar: 'صحيح. يقول قارئ الشاشة الآن «Search، زر».' } },
        { text: { en: '`class="search"`', ar: '`class="search"`' }, why: { en: 'Nobody reads class names out.', ar: 'لا أحد يقرأ أسماء الفئات بصوت.' } },
        { text: { en: 'It needs none, the picture is clear', ar: 'لا يحتاج إلى اسم فالصورة واضحة' }, why: { en: 'Only for those who see it.', ar: 'فقط لمن يراها.' } },
      ],
    },
    {
      text: { en: 'Why is `<div onClick={...}>` a bad button?', ar: 'لماذا يُعد `<div onClick={...}>` زرًا سيئًا؟' },
      options: [
        { text: { en: 'React doesn’t allow it', ar: 'لا تسمح به React' }, why: { en: 'It does, and that is why it happens so often.', ar: 'تسمح به، ولهذا يحدث كثيرًا.' } },
        { text: { en: 'It is slower', ar: 'إنه أبطأ' }, why: { en: 'There is no difference in speed.', ar: 'لا فرق في السرعة.' } },
        { text: { en: 'Tab skips it, Enter does nothing, and nobody hears that it is a button', ar: 'يتخطاه Tab ولا يفعل Enter شيئًا ولا يسمع أحد أنه زر' }, correct: true, why: { en: 'Right. A real `button` gives you all three for free.', ar: 'صحيح. يمنحك `button` الحقيقي الثلاثة مجانًا.' } },
      ],
    },
  ],
  reading: [
    { title: 'Easy Checks', source: 'W3C', url: 'https://www.w3.org/WAI/test-evaluate/easy-checks/', note: { en: 'Simple checks by hand, step by step. In English.', ar: 'فحوص يدوية بسيطة خطوة بخطوة. بالإنجليزية.' } },
    { title: 'WebAIM Contrast Checker', source: 'WebAIM', url: 'https://webaim.org/resources/contrastchecker/', note: { en: 'Tells you whether two colors are far enough apart.', ar: 'يخبرك إن كان اللونان متباعدين بما يكفي. بالإنجليزية.' } },
  ],
} satisfies Lesson;
