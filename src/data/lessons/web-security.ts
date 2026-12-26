import type { Lesson } from '../types';

export default {
  minutes: 40,
  intro: {
    en: 'Most visitors are friendly. One is enough who isn’t. In this lesson you attack a small page yourself, see how it happens, and then close the door.',
    ar: 'معظم الزوار ودودون. لكن يكفي زائر واحد ليس كذلك. في هذا الدرس تهاجم صفحة صغيرة بنفسك، وترى كيف يحدث الأمر، ثم تغلق الباب.',
  },
  blocks: [
    { type: 'heading', text: { en: 'When text turns into code', ar: 'حين يتحول النص إلى شيفرة' } },
    { type: 'text', text: { en: 'This page greets people by name. Somebody typed something that is not a name. Send it and look at the output.', ar: 'ترحب هذه الصفحة بالناس بأسمائهم. وقد كتب شخص ما ليس اسمًا. أرسله وانظر إلى المخرجات.' } },
    {
      type: 'live',
      html: {
        en: '<form id="form">\n  <label>Your name <input id="name" size="40" value="&lt;img src=x onerror=&quot;console.log(\'Attacked!\')&quot;&gt;"></label>\n  <button>Greet me</button>\n</form>\n<p id="hello"></p>',
        ar: '<form id="form">\n  <label>اسمك <input id="name" size="40" dir="ltr" value="&lt;img src=x onerror=&quot;console.log(\'Attacked!\')&quot;&gt;"></label>\n  <button>رحّب بي</button>\n</form>\n<p id="hello"></p>',
      },
      files: [{ name: 'app.ts', code: 'const form = document.querySelector<HTMLFormElement>("#form")!;\nconst field = document.querySelector<HTMLInputElement>("#name")!;\nconst hello = document.querySelector("#hello")!;\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  hello.innerHTML = `Hello, ${field.value}!`;\n});' }],
      caption: { en: 'Replace `innerHTML` with `textContent` and send it again. Now it is only a strange name.', ar: 'ضع `textContent` مكان `innerHTML` وأرسله من جديد. الآن هو مجرد اسم غريب.' },
    },
    { type: 'text', text: { en: '`innerHTML` reads the text as HTML. The picture doesn’t exist, so its `onerror` runs, and with it the code of the attacker. This is called **cross-site scripting**, or **XSS**. If such a text is saved, as in a comment, it runs for everybody who opens the page.', ar: '`innerHTML` تقرأ النص على أنه HTML. الصورة غير موجودة فيعمل `onerror` ومعه شيفرة المهاجم. يسمى هذا **cross-site scripting** أو **XSS**. وإذا حُفظ نص كهذا، كما في تعليق، فسيعمل عند كل من يفتح الصفحة.' } },
    { type: 'heading', text: { en: 'How to keep text as text', ar: 'كيف يبقى النص نصًا' } },
    { type: 'code', language: 'typescript', code: 'const item = document.createElement("li");\nitem.textContent = comment.text; // whatever is in there, it stays text\nlist.append(item);' },
    { type: 'text', text: { en: 'React does this for you. Everything in curly brackets is text. Only one thing switches the protection off, and its name is a warning.', ar: 'تفعل React هذا عنك. كل ما بين الأقواس المعقوفة نص. شيء واحد فقط يوقف هذه الحماية، واسمه تحذير بحد ذاته.' } },
    { type: 'code', language: 'tsx', code: '<p>{comment.text}</p>  {/* safe */}\n\n<p dangerouslySetInnerHTML={{ __html: comment.text }} />  {/* open door */}', caption: { en: 'If you really have to show HTML from others, clean it first with a library such as DOMPurify.', ar: 'إن اضطررت فعلًا إلى عرض HTML من آخرين فنظّفه أولًا بمكتبة مثل DOMPurify.' } },
    { type: 'heading', text: { en: 'Addresses can hold code too', ar: 'العناوين أيضًا قد تحمل شيفرة' } },
    { type: 'text', text: { en: 'A link to `javascript:…` doesn’t open a page, it runs code. So before you link to an address that somebody typed, look at how it starts. The browser can take it apart for you.', ar: 'الرابط إلى `javascript:…` لا يفتح صفحة بل يشغّل شيفرة. فقبل أن تصنع رابطًا إلى عنوان كتبه شخص ما انظر كيف يبدأ. يستطيع المتصفح تفكيكه عنك.' } },
    { type: 'play', code: 'function isSafe(address) {\n  if (!URL.canParse(address)) return false;\n  return ["https:", "http:"].includes(new URL(address).protocol);\n}\n\nconsole.log(isSafe("https://example.com"));\nconsole.log(isSafe("javascript:steal()"));\nconsole.log(isSafe(" JavaScript:steal()"));\n\n// A name inside an address: & and spaces must not break it.\nconsole.log("/search?q=" + encodeURIComponent("Tom & Jerry"));', caption: { en: 'Name what is allowed, not what is forbidden. An attacker always knows one more trick.', ar: 'حدد المسموح لا الممنوع. فالمهاجم يعرف دائمًا حيلة أخرى.' } },
    { type: 'heading', text: { en: 'There are no secrets in the browser', ar: 'لا أسرار في المتصفح' } },
    {
      type: 'list',
      items: {
        en: ['Everybody can read all the code of your page. Passwords and secret keys belong on the server. In Vite, every variable that starts with `VITE_` ends up in the page.', 'Everybody can change your page for themselves. A hidden button or a check in the form is only for comfort. The **server** has to check again.', 'Any script on your page can read `localStorage`. If your server can, let it keep the sign-in in a cookie marked `HttpOnly`, which no script can read.'],
        ar: ['يستطيع الجميع قراءة شيفرة صفحتك كلها. مكان كلمات المرور والمفاتيح السرية هو الخادم. وفي Vite ينتهي كل متغير يبدأ بـ `VITE_` داخل الصفحة.', 'يستطيع كل شخص تغيير صفحتك عنده. الزر المخفي أو الفحص في النموذج للراحة فقط. على **الخادم** أن يفحص من جديد.', 'يستطيع أي سكربت في صفحتك قراءة `localStorage`. إن أمكن فاجعل الخادم يحفظ تسجيل الدخول في ملف ارتباط (cookie) بعلامة `HttpOnly` لا يقرؤه أي سكربت.'],
      },
    },
    { type: 'heading', text: { en: 'A second lock', ar: 'قفل ثانٍ' } },
    { type: 'code', language: 'text', code: 'Content-Security-Policy: default-src \'self\'; img-src \'self\' https://images.example.com', caption: { en: 'The server sends this line with the page. The browser then refuses scripts from elsewhere, and also those written inside the HTML.', ar: 'يرسل الخادم هذا السطر مع الصفحة. عندها يرفض المتصفح السكربتات القادمة من مكان آخر، وكذلك المكتوبة داخل HTML.' } },
    { type: 'text', text: { en: 'Packages are code from strangers as well. Install only what you need, read the name twice, and let `npm audit` tell you about known holes.', ar: 'الحزم أيضًا شيفرة من غرباء. ثبّت ما تحتاج إليه فقط، واقرأ الاسم مرتين، ودع `npm audit` يخبرك بالثغرات المعروفة.' } },
    { type: 'note', text: { en: 'Try attacks only on your own pages, or where you have clear permission. Everywhere else it is against the law in most countries, even if you mean well.', ar: 'جرّب الهجمات على صفحاتك فقط أو حيث لديك إذن واضح. في أي مكان آخر هي مخالفة للقانون في معظم البلدان حتى لو كانت نيتك حسنة.' } },
  ],
  exercise: {
    type: 'live',
    html: {
      en: '<h1>Guest book</h1>\n<form id="form">\n  <p><label>Name <input id="name" required></label></p>\n  <p><label>Website <input id="site"></label></p>\n  <p><label>Message <input id="text" required></label></p>\n  <button>Write</button>\n</form>\n<ul id="list"></ul>',
      ar: '<h1>دفتر الزوار</h1>\n<form id="form">\n  <p><label>الاسم <input id="name" required></label></p>\n  <p><label>الموقع <input id="site" dir="ltr"></label></p>\n  <p><label>الرسالة <input id="text" required></label></p>\n  <button>اكتب</button>\n</form>\n<ul id="list"></ul>',
    },
    task: { en: 'Somebody has written in this guest book and now steals the session of every visitor. Look at the output, then stop it.', ar: 'كتب شخص في دفتر الزوار هذا وصار يسرق جلسة كل زائر. انظر إلى المخرجات ثم أوقفه.' },
    steps: {
      en: ['Rewrite `show` without `innerHTML`, so that names and messages always stay text.', 'Link the name to the website only if the address starts with `https:` or `http:`. Otherwise show the name without a link.', 'After the message comes a link with the text `More`. Repair its address, so that it also works for `Tom & Jerry`.'],
      ar: ['اكتب `show` من جديد بلا `innerHTML` حتى تبقى الأسماء والرسائل نصًا دائمًا.', 'اربط الاسم بالموقع فقط إذا بدأ العنوان بـ `https:` أو `http:`. وإلا فاعرض الاسم بلا رابط.', 'بعد الرسالة رابط بالنص `More`. أصلح عنوانه حتى يعمل أيضًا مع `Tom & Jerry`.'],
    },
    files: [{ name: 'app.ts', code: 'interface Entry {\n  name: string;\n  site: string;\n  text: string;\n}\n\nconst entries: Entry[] = [\n  { name: "Lina", site: "https://lina.example", text: "What a lovely page!" },\n  { name: "Tom & Jerry", site: "", text: "We <3 it" },\n  { name: "Guest", site: "javascript:console.log(\'Clicked\')", text: `Hi <img src="x" onerror="console.log(\'Stolen: \' + localStorage.getItem(\'session\'))">` },\n];\n\nconst list = document.querySelector<HTMLUListElement>("#list")!;\n\nfunction show({ name, site, text }: Entry) {\n  list.innerHTML += `<li>\n    <a href="${site}">${name}</a>: ${text}\n    <a href="https://guests.example/search?name=${name}">More</a>\n  </li>`;\n}\n\nlocalStorage.setItem("session", "abc123");\nentries.forEach(show);\n\nconst read = (id: string) => document.querySelector<HTMLInputElement>(id)!.value;\n\ndocument.querySelector("#form")!.addEventListener("submit", (event) => {\n  event.preventDefault();\n  show({ name: read("#name"), site: read("#site"), text: read("#text") });\n});\n' }],
    solution: [{ name: 'app.ts', code: 'interface Entry {\n  name: string;\n  site: string;\n  text: string;\n}\n\nconst entries: Entry[] = [\n  { name: "Lina", site: "https://lina.example", text: "What a lovely page!" },\n  { name: "Tom & Jerry", site: "", text: "We <3 it" },\n  { name: "Guest", site: "javascript:console.log(\'Clicked\')", text: `Hi <img src="x" onerror="console.log(\'Stolen: \' + localStorage.getItem(\'session\'))">` },\n];\n\nconst list = document.querySelector<HTMLUListElement>("#list")!;\n\nfunction isSafe(address: string): boolean {\n  return URL.canParse(address) && ["https:", "http:"].includes(new URL(address).protocol);\n}\n\nfunction link(address: string, text: string): HTMLAnchorElement {\n  const element = document.createElement("a");\n  element.href = address;\n  element.textContent = text;\n  return element;\n}\n\nfunction show({ name, site, text }: Entry) {\n  const item = document.createElement("li");\n  const more = link(`https://guests.example/search?name=${encodeURIComponent(name)}`, "More");\n  // append also keeps text as text.\n  item.append(isSafe(site) ? link(site, name) : name, `: ${text} `, more);\n  list.append(item);\n}\n\nlocalStorage.setItem("session", "abc123");\nentries.forEach(show);\n\nconst read = (id: string) => document.querySelector<HTMLInputElement>(id)!.value;\n\ndocument.querySelector("#form")!.addEventListener("submit", (event) => {\n  event.preventDefault();\n  show({ name: read("#name"), site: read("#site"), text: read("#text") });\n});\n' }],
    checks: [
      { label: { en: 'Nothing is stolen, and the attack is only text', ar: 'لا يُسرق شيء والهجوم مجرد نص' }, test: async ({ until, all, wait, lines }) => {
        await until(() => all('li').length === 3);
        await wait(300);
        return !lines.some((line) => line.includes('Stolen')) && all('li')[2].textContent!.includes('Hi <img src="x"') && all('li')[1].textContent!.includes('We <3 it');
      } },
      { label: { en: 'New names and messages stay text too', ar: 'وتبقى الأسماء والرسائل الجديدة نصًا أيضًا' }, test: async ({ until, all, type, send, wait, lines }) => {
        await until(() => all('li').length === 3);
        type('#name', '<b>Omar</b>');
        type('#text', '<img src=x onerror="console.log(\'New\')">');
        send('#form');
        await until(() => all('li').length === 4);
        await wait(300);
        const last = all('li').at(-1)!;
        return all('li').length === 4 && last.textContent!.includes('<b>Omar</b>') && last.textContent!.includes('<img src=x') && !last.querySelector('b, img') && !lines.includes('New');
      } },
      { label: { en: 'Only `http:` and `https:` become links', ar: 'لا يصبح رابطًا إلا `http:` و`https:`' }, test: async ({ until, all, type, send }) => {
        await until(() => all('li').length === 3);
        for (const site of [' JavaScript:go()', 'data:text/html,hi', 'http://omar.example']) {
          const before = all('li').length;
          type('#name', 'Omar');
          type('#site', site);
          type('#text', 'Hello');
          send('#form');
          await until(() => all('li').length === before + 1);
        }
        const links = all<HTMLAnchorElement>('li').map((item) => [...item.querySelectorAll('a')].filter((link) => link.textContent!.trim() !== 'More'));
        return links.length === 6 && links[0][0]?.href.startsWith('https://lina.example') && links[5][0]?.href.startsWith('http://omar.example') && [1, 2, 3, 4].every((i) => links[i].every((link) => !link.hasAttribute('href'))) && all('li')[2].textContent!.includes('Guest');
      } },
      { label: { en: '`More` works for `Tom & Jerry`', ar: 'يعمل `More` مع `Tom & Jerry`' }, test: async ({ until, all }) => {
        await until(() => all('li').length === 3);
        const more = [...all('li')[1].querySelectorAll('a')].find((link) => link.textContent!.trim() === 'More');
        return new URL(more!.href).searchParams.get('name') === 'Tom & Jerry';
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'Where is it safe to keep the secret key of a payment service?', ar: 'أين يمكن حفظ المفتاح السري لخدمة دفع بأمان؟' },
      options: [
        { text: { en: 'In a variable called `VITE_SECRET`', ar: 'في متغير اسمه `VITE_SECRET`' }, why: { en: 'Exactly these variables are written into the page.', ar: 'هذه المتغيرات تحديدًا تُكتب داخل الصفحة.' } },
        { text: { en: 'On the server only', ar: 'على الخادم فقط' }, correct: true, why: { en: 'Right. The page asks the server, and the server uses the key.', ar: 'صحيح. تسأل الصفحة الخادم والخادم يستخدم المفتاح.' } },
        { text: { en: 'In the code, but made hard to read', ar: 'في الشيفرة لكن بشكل صعب القراءة' }, why: { en: 'The page has to use it, so everybody can find it in the end.', ar: 'على الصفحة أن تستخدمه، فيستطيع أي شخص إيجاده في النهاية.' } },
      ],
    },
    {
      text: { en: 'The form already refuses a negative number of tickets. Why does the server check again?', ar: 'يرفض النموذج أصلًا عددًا سالبًا من التذاكر. لماذا يفحص الخادم من جديد؟' },
      options: [
        { text: { en: 'Because requests can be sent without your form', ar: 'لأن الطلبات يمكن إرسالها دون نموذجك' }, correct: true, why: { en: 'Right. Nobody is forced to use your page.', ar: 'صحيح. لا أحد مجبر على استخدام صفحتك.' } },
        { text: { en: 'Because JavaScript miscalculates', ar: 'لأن JavaScript تخطئ في الحساب' }, why: { en: 'That is not the reason. The visitor has the page in their hands.', ar: 'ليس هذا السبب. الصفحة بين يدي الزائر.' } },
        { text: { en: 'It doesn’t have to', ar: 'لا حاجة إلى ذلك' }, why: { en: 'Then somebody will order -5 tickets and get money back.', ar: 'عندها سيطلب أحدهم -5 تذاكر ويسترد مالًا.' } },
      ],
    },
    {
      text: { en: 'Which line can run the code of a stranger?', ar: 'أي سطر قد يشغّل شيفرة غريب؟' },
      options: [
        { text: { en: '`<p>{comment}</p>`', ar: '`<p>{comment}</p>`' }, why: { en: 'React shows this as text.', ar: 'تعرضه React نصًا.' } },
        { text: { en: '`p.textContent = comment`', ar: '`p.textContent = comment`' }, why: { en: 'Here everything stays text.', ar: 'هنا يبقى كل شيء نصًا.' } },
        { text: { en: '`p.innerHTML = comment`', ar: '`p.innerHTML = comment`' }, correct: true, why: { en: 'Right. The browser reads it as HTML.', ar: 'صحيح. يقرؤه المتصفح على أنه HTML.' } },
      ],
    },
  ],
  reading: [
    { title: 'Cross-site scripting (XSS)', source: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS', note: { en: 'More about this attack and how to stop it. In English.', ar: 'المزيد عن هذا الهجوم وكيف توقفه. بالإنجليزية.' } },
    { title: 'OWASP Top 10', source: 'OWASP', url: 'https://owasp.org/www-project-top-ten/', note: { en: 'The most important risks, from people who study them. In English.', ar: 'أهم المخاطر من أناس يدرسونها. بالإنجليزية.' } },
  ],
} satisfies Lesson;
