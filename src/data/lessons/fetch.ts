import type { Reply } from '../../live/page';
import type { Lesson } from '../types';

const server: Reply[] = [
  { url: 'api/menu', body: [{ name: 'Koshari', price: 45 }, { name: 'Falafel', price: 20 }, { name: 'Molokhia', price: 60 }], wait: 600 },
  { url: 'api/orders', body: { id: 731, state: 'accepted' }, status: 201, wait: 500 },
];

export default {
  minutes: 32,
  intro: {
    en: 'Prices, messages, the weather: the interesting data lives on servers. With `fetch`, your page asks for it while it is open, without loading a new page. In this lesson a pretend server answers you, and you can break it on purpose.',
    ar: 'الأسعار والرسائل والطقس: البيانات المهمة تعيش على الخوادم. تطلبها صفحتك بـ `fetch` وهي مفتوحة، دون تحميل صفحة جديدة. في هذا الدرس يجيبك خادم تجريبي تستطيع تعطيله عمدًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Ask and wait, twice', ar: 'اطلب وانتظر، مرتين' } },
    { type: 'text', text: { en: 'A server that answers with data instead of pages is called an **API**. The answer comes in two parts. First the **response** arrives, with its status. Then you read the data in it, which can take a moment longer. So there are two `await`s.', ar: 'الخادم الذي يجيب ببيانات بدل الصفحات يسمى **API**. يصل الجواب على جزأين: أولًا **الاستجابة (response)** ومعها حالتها، ثم تقرأ البيانات التي بداخلها، وقد يستغرق ذلك لحظة أخرى. لذلك نكتب `await` مرتين.' } },
    {
      type: 'live',
      server,
      html: { en: '<h2>Menu</h2>\n<ul class="menu"></ul>', ar: '<h2>القائمة</h2>\n<ul class="menu"></ul>' },
      files: [{ name: 'app.js', code: 'const response = await fetch("/api/menu");\nconsole.log(response.status);\n\nconst dishes = await response.json();\nconsole.log(dishes);\n\nfor (const dish of dishes) {\n  const item = document.createElement("li");\n  item.textContent = `${dish.name}: ${dish.price}`;\n  document.querySelector(".menu").append(item);\n}' }],
      caption: { en: 'Now press "is slow", "has an error" and "can’t be reached". What does a visitor see each time?', ar: 'اضغط الآن «بطيء» و«فيه خطأ» و«لا يمكن الوصول إليه». ماذا يرى الزائر في كل مرة؟' },
    },
    { type: 'heading', text: { en: 'JSON: data as text', ar: 'JSON: بيانات على شكل نص' } },
    { type: 'text', text: { en: 'Only text can travel over the network. **JSON** is a way to write lists and objects as text. It looks like JavaScript, but every name needs double quotes. `response.json()` turns it back into real data.', ar: 'لا ينتقل عبر الشبكة إلا النص. و**JSON** طريقة لكتابة القوائم والكائنات نصًا. تشبه JavaScript لكن كل اسم فيها يحتاج إلى علامتي تنصيص مزدوجتين. وتعيدها `response.json()` بيانات حقيقية.' } },
    { type: 'code', language: 'text', code: '[\n  { "name": "Koshari", "price": 45 },\n  { "name": "Falafel", "price": 20 }\n]' },
    { type: 'heading', text: { en: 'Two ways to fail', ar: 'طريقتان للفشل' } },
    {
      type: 'list',
      items: {
        en: ['**Nobody answers**: no internet, or a wrong address. Then `fetch` itself throws an error.', '**The server answers with bad news**: 404 for "not found", 500 for "something broke here". For `fetch` this is still an answer, so **no error is thrown**. You have to look at `response.ok` yourself. It is true from 200 to 299.'],
        ar: ['**لا أحد يجيب**: لا إنترنت أو العنوان خاطئ. عندها ترمي `fetch` نفسها خطأ.', '**يجيب الخادم بخبر سيئ**: 404 تعني «غير موجود» و500 تعني «تعطل شيء هنا». بالنسبة إلى `fetch` هذا جواب أيضًا، لذلك **لا يُرمى خطأ**. عليك أن تفحص `response.ok` بنفسك، وهي true من 200 إلى 299.'],
      },
    },
    { type: 'code', language: 'javascript', code: 'async function loadMenu() {\n  const response = await fetch("/api/menu");\n  if (!response.ok) {\n    throw new Error(`Status ${response.status}`);\n  }\n  return response.json();\n}', caption: { en: 'Throwing an error yourself brings both kinds of failure to the same `catch`.', ar: 'حين ترمي الخطأ بنفسك يصل نوعا الفشل إلى `catch` نفسها.' } },
    { type: 'note', text: { en: 'A page that loads data has **four faces**: waiting, data, no data, and a problem. Beginners build one of them. Professionals build all four.', ar: 'للصفحة التي تحمّل بيانات **أربعة وجوه**: انتظار، وبيانات، ولا بيانات، ومشكلة. المبتدئ يبني واحدًا منها، والمحترف يبني الأربعة.' } },
    { type: 'heading', text: { en: 'Send something', ar: 'أرسل شيئًا' } },
    { type: 'text', text: { en: 'Without more words, `fetch` only reads (`GET`). To send data, name the method and put the data in the `body`, as JSON.', ar: 'بدون إضافات تقرأ `fetch` فقط (`GET`). ولإرسال البيانات سمِّ الطريقة وضع البيانات في `body` على شكل JSON.' } },
    {
      type: 'live',
      server,
      html: { en: '<button class="order">Order koshari</button>\n<p>Order number: <strong class="number">…</strong></p>', ar: '<button class="order">اطلب كشري</button>\n<p>رقم الطلب: <strong class="number">…</strong></p>' },
      files: [{ name: 'app.js', code: 'document.querySelector(".order").addEventListener("click", async () => {\n  const response = await fetch("/api/orders", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify({ dish: "Koshari", amount: 1 })\n  });\n  const order = await response.json();\n  document.querySelector(".number").textContent = order.id;\n});' }],
    },
    { type: 'note', text: { en: 'Everything in your page can be read by every visitor, the addresses and the keys too. Secret keys belong on a server, never in frontend code.', ar: 'كل ما في صفحتك يستطيع أي زائر قراءته، بما فيه العناوين والمفاتيح. المفاتيح السرية مكانها الخادم، لا شيفرة الواجهة أبدًا.' } },
  ],
  exercise: {
    type: 'live',
    server,
    task: { en: 'Build the menu page with all its faces. Try your page with every setting of the server.', ar: 'ابنِ صفحة القائمة بكل وجوهها. جرّب صفحتك مع كل أوضاع الخادم.' },
    steps: {
      en: ['Load `/api/menu` when the page opens.', '`.waiting` is visible at first. Hide it when the answer is there, good or bad.', 'Show each dish as an `<li>` in `.menu`, with name and price.', 'If the list is empty, show `.empty`.', 'If the server has an error or can’t be reached, show `.problem`.'],
      ar: ['حمّل `/api/menu` عند فتح الصفحة.', '`.waiting` ظاهرة في البداية. أخفها حين يصل الجواب، جيدًا كان أو سيئًا.', 'اعرض كل طبق في `<li>` داخل `.menu` باسمه وسعره.', 'إذا كانت القائمة فارغة فأظهر `.empty`.', 'إذا كان في الخادم خطأ أو تعذر الوصول إليه فأظهر `.problem`.'],
    },
    html: {
      en: '<h2>Today</h2>\n<p class="waiting">One moment…</p>\n<ul class="menu"></ul>\n<p class="empty" hidden>Nothing left for today.</p>\n<p class="problem" hidden>We can’t show the menu right now. Please try again.</p>',
      ar: '<h2>اليوم</h2>\n<p class="waiting">لحظة…</p>\n<ul class="menu"></ul>\n<p class="empty" hidden>نفد كل شيء اليوم.</p>\n<p class="problem" hidden>لا يمكننا عرض القائمة الآن. حاول من جديد.</p>',
    },
    files: [{ name: 'app.js', code: 'const waiting = document.querySelector(".waiting");\nconst menu = document.querySelector(".menu");\nconst empty = document.querySelector(".empty");\nconst problem = document.querySelector(".problem");\n\n' }],
    solution: [{ name: 'app.js', code: 'const waiting = document.querySelector(".waiting");\nconst menu = document.querySelector(".menu");\nconst empty = document.querySelector(".empty");\nconst problem = document.querySelector(".problem");\n\ntry {\n  const response = await fetch("/api/menu");\n  if (!response.ok) {\n    throw new Error(`Status ${response.status}`);\n  }\n  const dishes = await response.json();\n\n  for (const dish of dishes) {\n    const item = document.createElement("li");\n    item.textContent = `${dish.name}: ${dish.price}`;\n    menu.append(item);\n  }\n  empty.hidden = dishes.length > 0;\n} catch {\n  problem.hidden = false;\n} finally {\n  waiting.hidden = true;\n}' }],
    checks: [
      { label: { en: 'The three dishes from the server appear with their prices', ar: 'تظهر الأطباق الثلاثة من الخادم بأسعارها' }, test: async ({ all, until, asked }) => (await until(() => all('.menu li').length === 3, 2500)) && asked.length > 0 && [['Koshari', '45'], ['Falafel', '20'], ['Molokhia', '60']].every((words, i) => words.every((word) => all('.menu li')[i].textContent!.includes(word))) },
      { label: { en: '`.waiting` disappears when the answer is there', ar: 'تختفي `.waiting` حين يصل الجواب' }, test: async ({ one, all, until }) => (await until(() => all('.menu li').length > 0, 2500)) && (await until(() => one('.waiting')!.hidden, 200)) && one('.empty')!.hidden === true && one('.problem')!.hidden === true },
      { label: { en: 'Another menu from the server gives another page', ar: 'قائمة أخرى من الخادم تعطي صفحة أخرى' }, server: [{ url: 'api/menu', body: [{ name: 'Lentils', price: 30 }] }], test: async ({ all, until }) => until(() => all('.menu li').length === 1 && all('.menu li')[0].textContent!.includes('Lentils'), 2000) },
      { label: { en: 'An empty menu shows `.empty`', ar: 'القائمة الفارغة تُظهر `.empty`' }, server: [{ url: 'api/menu', body: [] }], test: async ({ one, until }) => until(() => !one('.empty')!.hidden && one('.waiting')!.hidden && one('.problem')!.hidden, 2000) },
      { label: { en: 'An error of the server (500) shows `.problem`', ar: 'خطأ الخادم (500) يُظهر `.problem`' }, trouble: 'error', test: async ({ one, all, until }) => (await until(() => !one('.problem')!.hidden && one('.waiting')!.hidden, 2500)) && all('.menu li').length === 0 && one('.empty')!.hidden === true },
      { label: { en: 'So does a server that can’t be reached', ar: 'وكذلك الخادم الذي لا يمكن الوصول إليه' }, trouble: 'offline', test: async ({ one, until }) => until(() => !one('.problem')!.hidden && one('.waiting')!.hidden, 2500) },
    ],
  },
  quiz: [
    {
      text: { en: 'The server answers with status 404. What does `fetch` do?', ar: 'يجيب الخادم بالحالة 404. ماذا تفعل `fetch`؟' },
      options: [
        { text: { en: 'It throws an error', ar: 'ترمي خطأ' }, why: { en: 'Only when no answer comes at all.', ar: 'فقط حين لا يصل أي جواب.' } },
        { text: { en: 'It gives you a response with `ok` set to false', ar: 'تعطيك استجابة قيمة `ok` فيها false' }, correct: true, why: { en: 'Right. Looking at it is your job.', ar: 'صحيح. وفحصها مهمتك.' } },
        { text: { en: 'It tries again', ar: 'تحاول من جديد' }, why: { en: 'It asks exactly once.', ar: 'تطلب مرة واحدة فقط.' } },
      ],
    },
    {
      text: { en: 'What is wrong with `{ name: "Koshari" }` as JSON?', ar: 'ما الخطأ في `{ name: "Koshari" }` كنص JSON؟' },
      options: [
        { text: { en: 'A semicolon is missing', ar: 'تنقصه فاصلة منقوطة' }, why: { en: 'JSON has none.', ar: 'لا فواصل منقوطة في JSON.' } },
        { text: { en: 'Nothing', ar: 'لا شيء' }, why: { en: 'It is fine as JavaScript, but JSON is stricter.', ar: 'مقبول في JavaScript، لكن JSON أكثر صرامة.' } },
        { text: { en: '`name` needs double quotes', ar: '`name` تحتاج إلى علامتي تنصيص مزدوجتين' }, correct: true, why: { en: 'Right: `{ "name": "Koshari" }`.', ar: 'صحيح: `{ "name": "Koshari" }`.' } },
      ],
    },
    {
      text: { en: 'Why should a page say that it is waiting?', ar: 'لماذا يجب أن تقول الصفحة إنها تنتظر؟' },
      options: [
        { text: { en: 'So that visitors don’t think it is broken', ar: 'حتى لا يظن الزوار أنها معطلة' }, correct: true, why: { en: 'Right. On a slow connection, an empty page looks like a mistake.', ar: 'صحيح. مع اتصال بطيء تبدو الصفحة الفارغة كأنها خطأ.' } },
        { text: { en: 'It makes the server faster', ar: 'لأن ذلك يسرّع الخادم' }, why: { en: 'The server doesn’t know about it.', ar: 'لا يعلم الخادم بذلك.' } },
        { text: { en: '`fetch` demands it', ar: 'لأن `fetch` تشترطه' }, why: { en: 'It works without, but your visitors don’t.', ar: 'تعمل بدونه، لكن زوارك لا يصبرون.' } },
      ],
    },
  ],
  reading: [
    { title: 'Making network requests with JavaScript', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests', note: { en: 'Two complete examples, step by step. In English.', ar: 'مثالان كاملان خطوة بخطوة. بالإنجليزية.' } },
    { title: 'Using the Fetch API', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', note: { en: 'Everything fetch can do, to look things up. In English.', ar: 'كل ما تستطيعه fetch، للرجوع إليه عند الحاجة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
