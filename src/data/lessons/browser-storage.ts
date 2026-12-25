import type { Lesson } from '../types';

export default {
  minutes: 24,
  intro: {
    en: 'Reload a page, and every variable is gone. For small things, such as a dark mode or a half-written note, the browser has a notebook that stays. It is called `localStorage`.',
    ar: 'أعد تحميل صفحة فتضيع كل المتغيرات. وللأشياء الصغيرة، كالوضع الداكن أو ملاحظة لم تكتمل، لدى المتصفح دفتر يبقى. اسمه `localStorage`.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Write down, look up', ar: 'دوّن ثم ارجع' } },
    { type: 'text', text: { en: 'The notebook has names and values. `setItem` writes, `getItem` reads. Below the page you can see what is in it. Press the button a few times and then reload the page.', ar: 'في الدفتر أسماء وقيم. تكتب `setItem` وتقرأ `getItem`. وترى تحت الصفحة ما فيه. اضغط الزر عدة مرات ثم أعد تحميل الصفحة.' } },
    {
      type: 'live',
      storage: true,
      html: { en: '<button class="add">+1</button>\n<p>Glasses of water: <strong class="count"></strong></p>', ar: '<button class="add">+1</button>\n<p>أكواب الماء: <strong class="count"></strong></p>' },
      files: [{ name: 'app.js', code: 'const count = document.querySelector(".count");\nlet glasses = Number(localStorage.getItem("glasses") ?? 0);\ncount.textContent = glasses;\n\ndocument.querySelector(".add").addEventListener("click", () => {\n  glasses = glasses + 1;\n  count.textContent = glasses;\n  localStorage.setItem("glasses", glasses);\n});' }],
      caption: { en: 'A name that was never written gives `null`. `?? 0` means: if there is nothing, take 0.', ar: 'الاسم الذي لم يُكتب من قبل يعطي `null`. و`?? 0` تعني: إن لم يوجد شيء فخذ 0.' },
    },
    { type: 'heading', text: { en: 'It only knows text', ar: 'لا يعرف إلا النص' } },
    { type: 'text', text: { en: 'Whatever you store is turned into text. A number comes back as `"3"`, and an object as the useless `"[object Object]"`. So pack lists and objects as JSON, and unpack them when you read.', ar: 'كل ما تخزنه يتحول إلى نص. يعود الرقم `"3"`، ويعود الكائن `"[object Object]"` بلا فائدة. لذلك غلّف القوائم والكائنات على شكل JSON، وفكها عند القراءة.' } },
    {
      type: 'live',
      storage: true,
      html: { en: '<p>Look at the output and the notebook.</p>', ar: '<p>انظر إلى الناتج والدفتر.</p>' },
      files: [{ name: 'app.js', code: 'const settings = { dark: true, size: 18 };\n\nlocalStorage.setItem("wrong", settings);\nlocalStorage.setItem("right", JSON.stringify(settings));\n\nconst back = JSON.parse(localStorage.getItem("right"));\nconsole.log(back.size + 2);' }],
    },
    { type: 'code', language: 'javascript', code: 'const saved = localStorage.getItem("notes");\nconst notes = saved ? JSON.parse(saved) : [];\n\nfunction save() {\n  localStorage.setItem("notes", JSON.stringify(notes));\n}', caption: { en: 'You will write these lines in almost every small project: read once at the start, save after every change.', ar: 'ستكتب هذه الأسطر في كل مشروع صغير تقريبًا: اقرأ مرة في البداية، واحفظ بعد كل تغيير.' } },
    { type: 'heading', text: { en: 'What it is not for', ar: 'ما لا يصلح له' } },
    {
      type: 'list',
      items: {
        en: ['**Secrets.** Every script on the page can read it. No passwords, no card numbers.', '**Important data.** It lives in this one browser. Visitors can delete it, and their phone knows nothing about their laptop. What must not get lost belongs on a server.', '**Large data.** About 5 megabytes per site is the limit.'],
        ar: ['**الأسرار.** يستطيع كل سكربت في الصفحة قراءته. لا كلمات مرور ولا أرقام بطاقات.', '**البيانات المهمة.** يعيش في هذا المتصفح وحده. يستطيع الزائر حذفه، ولا يعرف هاتفه شيئًا عن حاسوبه. ما يجب ألا يضيع مكانه الخادم.', '**البيانات الكبيرة.** الحد نحو 5 ميغابايت لكل موقع.'],
      },
    },
    { type: 'note', text: { en: 'There is also `sessionStorage`. It works the same way, but forgets everything when the tab is closed.', ar: 'يوجد أيضًا `sessionStorage`. يعمل بالطريقة نفسها لكنه ينسى كل شيء عند إغلاق علامة التبويب.' } },
  ],
  exercise: {
    type: 'live',
    storage: true,
    task: { en: 'This notes page works, but it forgets everything. Give it a memory. Test it with "Reload the page".', ar: 'صفحة الملاحظات هذه تعمل لكنها تنسى كل شيء. أعطها ذاكرة، واختبرها بزر «أعد تحميل الصفحة».' },
    steps: {
      en: ['Store the list `notes` under the name `notes` after every change, as JSON.', 'When the page opens, start with the stored list, or with an empty one.', 'Remember under the name `dark` whether the dark mode is on, and bring it back after a reload.'],
      ar: ['خزّن القائمة `notes` بالاسم `notes` بعد كل تغيير على شكل JSON.', 'عند فتح الصفحة ابدأ بالقائمة المخزنة، أو بقائمة فارغة.', 'تذكّر بالاسم `dark` هل الوضع الداكن مفعّل، وأعده بعد إعادة التحميل.'],
    },
    html: {
      en: '<button class="mode">Light or dark</button>\n<form>\n  <p><label>Note <input name="note" required></label>\n  <button>Save</button></p>\n</form>\n<ul class="notes"></ul>',
      ar: '<button class="mode">فاتح أو داكن</button>\n<form>\n  <p><label>ملاحظة <input name="note" required></label>\n  <button>احفظ</button></p>\n</form>\n<ul class="notes"></ul>',
    },
    css: '.dark{background:#07212b;color:#e9f4f2}.dark button{background:#6fe3d2;color:#07212b}',
    files: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst list = document.querySelector(".notes");\nconst mode = document.querySelector(".mode");\n\nconst notes = [];\n\nfunction draw() {\n  list.replaceChildren(...notes.map((note) => {\n    const item = document.createElement("li");\n    item.textContent = note;\n    return item;\n  }));\n}\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  notes.push(form.note.value);\n  form.reset();\n  draw();\n});\n\nmode.addEventListener("click", () => {\n  document.body.classList.toggle("dark");\n});\n\ndraw();\n' }],
    solution: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst list = document.querySelector(".notes");\nconst mode = document.querySelector(".mode");\n\nconst saved = localStorage.getItem("notes");\nconst notes = saved ? JSON.parse(saved) : [];\n\nfunction draw() {\n  list.replaceChildren(...notes.map((note) => {\n    const item = document.createElement("li");\n    item.textContent = note;\n    return item;\n  }));\n}\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  notes.push(form.note.value);\n  localStorage.setItem("notes", JSON.stringify(notes));\n  form.reset();\n  draw();\n});\n\nmode.addEventListener("click", () => {\n  const isDark = document.body.classList.toggle("dark");\n  localStorage.setItem("dark", isDark);\n});\n\nif (localStorage.getItem("dark") === "true") {\n  document.body.classList.add("dark");\n}\n\ndraw();' }],
    checks: [
      { label: { en: 'The notes are stored as JSON', ar: 'الملاحظات مخزنة على شكل JSON' }, test: ({ type, send, stored }) => {
        for (const note of ['Buy "flour"', 'Call Mona']) {
          type('form input', note);
          send('form');
        }
        return JSON.stringify(JSON.parse(stored().notes)) === '["Buy \\"flour\\"","Call Mona"]';
      } },
      { label: { en: 'They are back after a reload, and new ones join them', ar: 'تعود بعد إعادة التحميل وتنضم إليها الجديدة' }, test: ({ type, send, all }) => {
        type('form input', 'First');
        send('form');
        return all('.notes li').length === 1;
      }, again: ({ type, send, all, stored }) => {
        const before = all('.notes li').map((item) => item.textContent).join();
        type('form input', 'Second');
        send('form');
        return before === 'First' && all('.notes li').length === 2 && JSON.parse(stored().notes).length === 2;
      } },
      { label: { en: 'Dark mode survives a reload', ar: 'يبقى الوضع الداكن بعد إعادة التحميل' }, test: ({ click, one }) => {
        click('.mode');
        return one('body.dark') !== null;
      }, again: ({ one }) => one('body.dark') !== null },
      { label: { en: 'So does light mode, after switching twice', ar: 'وكذلك الفاتح بعد التبديل مرتين' }, test: ({ click, one, stored }) => {
        click('.mode');
        click('.mode');
        return one('body.dark') === null && 'dark' in stored();
      }, again: ({ one }) => one('body.dark') === null },
      { label: { en: 'The very first visit works, with an empty notebook', ar: 'تعمل الزيارة الأولى والدفتر فارغ' }, test: ({ type, send, all, one, code }) => {
        const start = all('.notes li').length;
        type('form input', 'Hello');
        send('form');
        return code.includes('getItem') && start === 0 && one('body.dark') === null && all('.notes li').length === 1;
      } },
    ],
  },
  quiz: [
    {
      text: { en: '`localStorage.setItem("dark", false)`. What does `if (localStorage.getItem("dark"))` do later?', ar: '`localStorage.setItem("dark", false)`. ماذا تفعل `if (localStorage.getItem("dark"))` لاحقًا؟' },
      options: [
        { text: { en: 'It runs, because the text "false" is not empty', ar: 'تعمل، لأن النص "false" ليس فارغًا' }, correct: true, why: { en: 'Right. Compare it with the text: `=== "true"`.', ar: 'صحيح. قارنه بالنص: `=== "true"`.' } },
        { text: { en: 'It is skipped, because the value is false', ar: 'تُتخطى لأن القيمة false' }, why: { en: 'It was false. Now it is the text "false".', ar: 'كانت false، وهي الآن النص "false".' } },
        { text: { en: 'It throws an error', ar: 'ترمي خطأ' }, why: { en: 'It doesn’t, which makes this mistake so hard to see.', ar: 'لا ترمي، ولهذا يصعب ملاحظة هذا الخطأ.' } },
      ],
    },
    {
      text: { en: 'What may go into `localStorage`?', ar: 'ما الذي يجوز وضعه في `localStorage`؟' },
      options: [
        { text: { en: 'The password, so nobody has to type it again', ar: 'كلمة المرور حتى لا يعيد أحد كتابتها' }, why: { en: 'Every script on the page could read it.', ar: 'يستطيع كل سكربت في الصفحة قراءتها.' } },
        { text: { en: 'The only copy of somebody’s thesis', ar: 'النسخة الوحيدة من رسالة جامعية' }, why: { en: 'One click on "clear browsing data", and it is gone.', ar: 'نقرة على «مسح بيانات التصفح» وتضيع.' } },
        { text: { en: 'The language somebody chose', ar: 'اللغة التي اختارها الزائر' }, correct: true, why: { en: 'Right. Useful, small, and no drama if it is lost.', ar: 'صحيح. مفيدة وصغيرة ولا مشكلة إن ضاعت.' } },
      ],
    },
    {
      text: { en: 'A visitor saves notes on a phone and opens the page on a laptop. What is there?', ar: 'حفظ زائر ملاحظات على هاتفه وفتح الصفحة على حاسوبه. ماذا يجد؟' },
      options: [
        { text: { en: 'The same notes', ar: 'الملاحظات نفسها' }, why: { en: 'For that you need accounts and a server.', ar: 'هذا يحتاج إلى حسابات وخادم.' } },
        { text: { en: 'An empty page', ar: 'صفحة فارغة' }, correct: true, why: { en: 'Right. Every browser has a notebook of its own.', ar: 'صحيح. لكل متصفح دفتره الخاص.' } },
        { text: { en: 'An error message', ar: 'رسالة خطأ' }, why: { en: '`getItem` simply gives `null`.', ar: 'تعطي `getItem` ببساطة `null`.' } },
      ],
    },
  ],
  reading: [
    { title: 'Client-side storage', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Client-side_storage', note: { en: 'Also shows IndexedDB, for larger data. In English.', ar: 'يعرض أيضًا IndexedDB للبيانات الأكبر. بالإنجليزية.' } },
    { title: 'Window: localStorage property', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage', note: { en: 'The short reference. In English.', ar: 'المرجع المختصر. بالإنجليزية.' } },
  ],
} satisfies Lesson;
