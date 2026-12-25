import type { Lesson } from '../types';
import { checks, css, html, server } from '../weather';

export default {
  minutes: 70,
  intro: {
    en: 'In real teams you rarely start from nothing. You get code that works, and your job is to make it safer without breaking it. That is what you do now with your weather app.',
    ar: 'نادرًا ما تبدأ في الفرق الحقيقية من الصفر. تستلم شيفرة تعمل، ومهمتك أن تجعلها أكثر أمانًا دون أن تعطلها. وهذا ما تفعله الآن بتطبيق الطقس.',
  },
  blocks: [
    { type: 'heading', text: { en: 'One file at a time', ar: 'ملف واحد في كل مرة' } },
    { type: 'text', text: { en: 'Nobody converts a big project in one day. JavaScript and TypeScript files can live next to each other, so teams move one file, repair its complaints, and put it online. Then the next.', ar: 'لا أحد يحوّل مشروعًا كبيرًا في يوم واحد. يمكن لملفات JavaScript وTypeScript أن تعيش جنبًا إلى جنب، لذلك تنقل الفرق ملفًا وتصلح اعتراضاته وتنشره، ثم الملف التالي.' } },
    {
      type: 'list',
      items: {
        en: ['Start with the file that needs no other, here `api.ts`. What it promises helps in all the others.', 'Describe the data first, then the parameters. Many complaints disappear by themselves.', 'Look at each complaint as a question: can this really happen? Sometimes the answer is yes, and you have found a bug.'],
        ar: ['ابدأ بالملف الذي لا يحتاج إلى غيره، وهو هنا `api.ts`. ما يعد به يفيد كل الملفات الأخرى.', 'صف البيانات أولًا ثم الوسائط. ستختفي اعتراضات كثيرة وحدها.', 'انظر إلى كل اعتراض كسؤال: هل يمكن أن يحدث هذا فعلًا؟ أحيانًا تكون الإجابة نعم، وتكون قد وجدت خطأ.'],
      },
    },
    { type: 'heading', text: { en: 'Data from a server', ar: 'بيانات من خادم' } },
    { type: 'text', text: { en: 'TypeScript can’t know what a server sends, so `response.json()` gives you `any`. You name the shape yourself. Describe only what you use, and be honest about what may be missing.', ar: 'لا تستطيع TypeScript معرفة ما يرسله الخادم، لذلك تعطيك `response.json()` النوع `any`. فتسمّي الشكل بنفسك. صف ما تستخدمه فقط، وكن صادقًا بشأن ما قد يغيب.' } },
    { type: 'code', language: 'typescript', code: 'interface Dish {\n  name: string;\n  price: number;\n}\n\nasync function getJson<T>(url: string): Promise<T> {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(`Status ${response.status}`);\n  }\n  return response.json();\n}\n\nconst dishes = await getJson<Dish[]>("/api/menu");', caption: { en: 'The caller says what `T` is. It is a promise you make to TypeScript, not a check of the answer.', ar: 'من يستدعي الدالة يحدد ما هو `T`. هذا وعد تقطعه لـ TypeScript وليس فحصًا للجواب.' } },
    { type: 'heading', text: { en: 'Elements of a page', ar: 'عناصر الصفحة' } },
    { type: 'text', text: { en: 'TypeScript doesn’t read your HTML. For all it knows, `querySelector` finds nothing, or an element without `hidden`. A small helper answers both doubts in one place.', ar: 'لا تقرأ TypeScript شيفرة HTML. فبحسب علمها قد لا تجد `querySelector` شيئًا، أو تجد عنصرًا بلا `hidden`. دالة مساعدة صغيرة تجيب عن الشكّين في مكان واحد.' } },
    {
      type: 'live',
      html: { en: '<p class="hello"></p>', ar: '<p class="hello"></p>' },
      files: [{ name: 'app.ts', code: 'function need(selector: string): HTMLElement {\n  const element = document.querySelector<HTMLElement>(selector);\n  if (!element) {\n    throw new Error(`No ${selector} in the page`);\n  }\n  return element;\n}\n\nneed(".hello").textContent = "Found!";' }],
      caption: { en: 'Ask for `.helo` and run it. The error now names exactly what is missing.', ar: 'اطلب `.helo` وشغّله. يذكر الخطأ الآن ما ينقص بالضبط.' },
    },
    { type: 'note', text: { en: 'You will see `element!` in other people’s code. The exclamation mark says "trust me, it is there". It silences the complaint and proves nothing, so use it rarely.', ar: 'سترى `element!` في شيفرة الآخرين. تقول علامة التعجب «ثق بي، إنه موجود». هي تُسكت الاعتراض ولا تثبت شيئًا، فاستخدمها نادرًا.' } },
  ],
  exercise: {
    type: 'live',
    server,
    storage: true,
    task: { en: 'This app works, but TypeScript has many questions. Answer all of them without changing what the page does.', ar: 'هذا التطبيق يعمل، لكن لدى TypeScript أسئلة كثيرة. أجب عنها كلها دون تغيير ما تفعله الصفحة.' },
    steps: {
      en: ['In `api.ts`, describe a place (`name`, `latitude`, `longitude`) and the weather (`temperature_2m`, `wind_speed_10m`).', 'Give the three functions types for what they take and what they return. A city may not be found.', 'In `app.ts`, use a helper such as `need` for the elements of the page.', 'Work through the remaining complaints. `textContent` wants text, not a number.'],
      ar: ['في `api.ts` صف المكان (`name` و`latitude` و`longitude`) والطقس (`temperature_2m` و`wind_speed_10m`).', 'أعطِ الدوال الثلاث أنواعًا لما تأخذه وما تعيده. قد لا توجد المدينة.', 'في `app.ts` استخدم دالة مساعدة مثل `need` لعناصر الصفحة.', 'عالج الاعتراضات الباقية. تريد `textContent` نصًا لا عددًا.'],
    },
    html,
    css,
    files: [
      { name: 'app.ts', code: 'import { findCity, loadWeather } from "./api.ts";\n\nconst form = document.querySelector("form");\nconst waiting = document.querySelector(".waiting");\nconst unknown = document.querySelector(".unknown");\nconst problem = document.querySelector(".problem");\nconst weather = document.querySelector(".weather");\n\n// Shows one part of the page and hides the others.\nfunction show(part) {\n  for (const other of [waiting, unknown, problem, weather]) {\n    other.hidden = other !== part;\n  }\n}\n\nasync function search(name) {\n  show(waiting);\n  try {\n    const place = await findCity(name);\n    if (!place) {\n      show(unknown);\n      return;\n    }\n    const now = await loadWeather(place);\n    document.querySelector(".city").textContent = place.name;\n    document.querySelector(".temperature").textContent = Math.round(now.temperature_2m);\n    document.querySelector(".wind").textContent = Math.round(now.wind_speed_10m);\n    show(weather);\n    localStorage.setItem("city", place.name);\n  } catch {\n    show(problem);\n  }\n}\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  search(form.city.value.trim());\n});\n\nconst last = localStorage.getItem("city");\nif (last) {\n  search(last);\n}\n' },
      { name: 'api.ts', code: 'async function getJson(url) {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(`Status ${response.status}`);\n  }\n  return response.json();\n}\n\nexport async function findCity(name) {\n  const found = await getJson(\n    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`\n  );\n  return found.results?.[0];\n}\n\nexport async function loadWeather(place) {\n  const data = await getJson(\n    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`\n  );\n  return data.current;\n}\n' },
    ],
    solution: [
      { name: 'app.ts', code: 'import { findCity, loadWeather } from "./api.ts";\n\n// Finds an element, or says clearly which one is missing.\nfunction need(selector: string): HTMLElement {\n  const element = document.querySelector<HTMLElement>(selector);\n  if (!element) {\n    throw new Error(`No ${selector} in the page`);\n  }\n  return element;\n}\n\nconst form = need("form");\nconst input = document.querySelector("input");\nconst waiting = need(".waiting");\nconst unknown = need(".unknown");\nconst problem = need(".problem");\nconst weather = need(".weather");\n\n// Shows one part of the page and hides the others.\nfunction show(part: HTMLElement): void {\n  for (const other of [waiting, unknown, problem, weather]) {\n    other.hidden = other !== part;\n  }\n}\n\nasync function search(name: string): Promise<void> {\n  show(waiting);\n  try {\n    const place = await findCity(name);\n    if (!place) {\n      show(unknown);\n      return;\n    }\n    const now = await loadWeather(place);\n    need(".city").textContent = place.name;\n    need(".temperature").textContent = String(Math.round(now.temperature_2m));\n    need(".wind").textContent = String(Math.round(now.wind_speed_10m));\n    show(weather);\n    localStorage.setItem("city", place.name);\n  } catch {\n    show(problem);\n  }\n}\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  if (input) {\n    search(input.value.trim());\n  }\n});\n\nconst last = localStorage.getItem("city");\nif (last) {\n  search(last);\n}\n' },
      { name: 'api.ts', code: 'export interface Place {\n  name: string;\n  latitude: number;\n  longitude: number;\n}\n\nexport interface Weather {\n  temperature_2m: number;\n  wind_speed_10m: number;\n}\n\n// What the service sends. "results" is missing if it finds nothing.\ninterface Places {\n  results?: Place[];\n}\n\ninterface Forecast {\n  current: Weather;\n}\n\nasync function getJson<T>(url: string): Promise<T> {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(`Status ${response.status}`);\n  }\n  return response.json();\n}\n\nexport async function findCity(name: string): Promise<Place | undefined> {\n  const found = await getJson<Places>(\n    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`\n  );\n  return found.results?.[0];\n}\n\nexport async function loadWeather(place: Place): Promise<Weather> {\n  const data = await getJson<Forecast>(\n    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`\n  );\n  return data.current;\n}\n' },
    ],
    types: [
      {
        label: { en: '`findCity` takes text, and gives a place or `undefined`', ar: 'تأخذ `findCity` نصًا وتعيد مكانًا أو `undefined`' },
        allows: ['const a: string | undefined = (await findCity("Cairo"))?.name;', 'const a: number | undefined = (await findCity("Cairo"))?.latitude;'],
        refuses: ['findCity(5);', 'const a: string = (await findCity("Cairo")).name;', 'const a: number | undefined = (await findCity("Cairo"))?.name;'],
      },
      {
        label: { en: '`loadWeather` takes a place, and gives two numbers', ar: 'تأخذ `loadWeather` مكانًا وتعيد عددين' },
        allows: ['const p = await findCity("Cairo"); if (p) { const w = await loadWeather(p); const a: number = w.temperature_2m + w.wind_speed_10m; }'],
        refuses: ['loadWeather("Cairo");', 'loadWeather({ name: "Cairo" });', 'const p = await findCity("Cairo"); if (p) { const a: string = (await loadWeather(p)).temperature_2m; }'],
      },
    ],
    checks,
  },
  quiz: [
    {
      text: { en: 'How does a team move a project with 300 files to TypeScript?', ar: 'كيف ينقل فريق مشروعًا من 300 ملف إلى TypeScript؟' },
      options: [
        { text: { en: 'It stops all other work until everything is converted', ar: 'يوقف كل عمل آخر حتى يتحول كل شيء' }, why: { en: 'That would take weeks, and nobody could test it.', ar: 'سيستغرق ذلك أسابيع ولن يستطيع أحد اختباره.' } },
        { text: { en: 'File by file, while the app keeps working', ar: 'ملفًا بعد ملف بينما يظل التطبيق يعمل' }, correct: true, why: { en: 'Right. Both kinds of files work together.', ar: 'صحيح. يعمل النوعان من الملفات معًا.' } },
        { text: { en: 'It renames all files and writes `any` everywhere', ar: 'يعيد تسمية كل الملفات ويكتب `any` في كل مكان' }, why: { en: 'Then the names are new, but nothing is checked.', ar: 'تصبح الأسماء جديدة دون أن يُفحص شيء.' } },
      ],
    },
    {
      text: { en: 'What does `getJson<Place[]>(url)` guarantee?', ar: 'ماذا يضمن `getJson<Place[]>(url)`؟' },
      options: [
        { text: { en: 'That the server really sends places', ar: 'أن الخادم يرسل أماكن فعلًا' }, why: { en: 'Types are gone when the answer arrives.', ar: 'تكون الأنواع قد اختفت حين يصل الجواب.' } },
        { text: { en: 'That a wrong answer throws an error', ar: 'أن الجواب الخاطئ يرمي خطأ' }, why: { en: 'Only a check you write yourself can do that.', ar: 'لا يفعل ذلك إلا فحص تكتبه بنفسك.' } },
        { text: { en: 'Only that your own code treats the answer as places', ar: 'فقط أن شيفرتك تتعامل مع الجواب كأماكن' }, correct: true, why: { en: 'Right. For important data, check the answer as well.', ar: 'صحيح. وافحص الجواب أيضًا إذا كانت البيانات مهمة.' } },
      ],
    },
    {
      text: { en: 'TypeScript says that `element` is possibly `null`. What is the best answer?', ar: 'تقول TypeScript إن `element` قد يكون `null`. ما أفضل رد؟' },
      options: [
        { text: { en: 'Decide what should happen then, and write it down', ar: 'قرر ما يجب أن يحدث عندها واكتبه' }, correct: true, why: { en: 'Right. A clear error message is also an answer.', ar: 'صحيح. ورسالة خطأ واضحة هي رد أيضًا.' } },
        { text: { en: 'Write `element!` so that it is quiet', ar: 'اكتب `element!` لتسكت' }, why: { en: 'The complaint goes away, the possible crash stays.', ar: 'يختفي الاعتراض ويبقى احتمال التعطل.' } },
        { text: { en: 'Turn off strict mode', ar: 'أوقف الوضع الصارم' }, why: { en: 'Then you lose the most useful check of all.', ar: 'عندها تفقد أكثر الفحوص فائدة.' } },
      ],
    },
  ],
  reading: [
    { title: 'Migrating from JavaScript', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html', note: { en: 'The official advice for real projects. In English.', ar: 'النصائح الرسمية للمشاريع الحقيقية. بالإنجليزية.' } },
    { title: 'DOM Manipulation', source: 'TypeScript', url: 'https://www.typescriptlang.org/docs/handbook/dom-manipulation.html', note: { en: 'Which types the elements of a page have. In English.', ar: 'أنواع عناصر الصفحة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
