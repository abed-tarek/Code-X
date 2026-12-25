import type { Reply } from '../../live/page';
import type { Lesson } from '../types';

/** Answers in the shape of the real service, open-meteo.com. */
const cities = [
  { names: ['cairo', 'القاهرة'], name: 'Cairo', country: 'Egypt', latitude: 30.06, longitude: 31.25, temperature: 31.4, wind: 14.2 },
  { names: ['alexandria', 'الإسكندرية'], name: 'Alexandria', country: 'Egypt', latitude: 31.2, longitude: 29.92, temperature: 26.8, wind: 21.5 },
  { names: ['london', 'لندن'], name: 'London', country: 'United Kingdom', latitude: 51.51, longitude: -0.13, temperature: 9.3, wind: 17.9 },
];

const server: Reply[] = [
  ...cities.flatMap(({ names, name, country, latitude, longitude }) =>
    names.map((text): Reply => ({ url: 'https://geocoding-api.open-meteo.com/v1/search', has: `name=${text}`, body: { results: [{ id: 1, name, country, latitude, longitude }] } })),
  ),
  // The real service leaves "results" out when it finds nothing.
  { url: 'https://geocoding-api.open-meteo.com/v1/search', body: { generationtime_ms: 0.4 } },
  ...cities.map(({ latitude, longitude, temperature, wind }): Reply => ({
    url: 'https://api.open-meteo.com/v1/forecast',
    has: `latitude=${latitude}`,
    body: { latitude, longitude, current_units: { temperature_2m: '°C', wind_speed_10m: 'km/h' }, current: { time: '2026-06-01T12:00', temperature_2m: temperature, wind_speed_10m: wind } },
  })),
  { url: 'https://api.open-meteo.com/v1/forecast', status: 400, body: { error: true, reason: 'Parameter latitude and longitude must have the same number of elements' } },
];

export default {
  minutes: 75,
  intro: {
    en: 'Everything from this stage in one app: a form, two requests that depend on each other, all four faces of a page, and a memory. In the lesson a pretend server answers. The file you save at the end asks a real weather service.',
    ar: 'كل ما في هذه المرحلة في تطبيق واحد: نموذج، وطلبان يعتمد أحدهما على الآخر، ووجوه الصفحة الأربعة، وذاكرة. في الدرس يجيبك خادم تجريبي، أما الملف الذي تحفظه في النهاية فيسأل خدمة طقس حقيقية.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Two questions for the weather', ar: 'سؤالان عن الطقس' } },
    { type: 'text', text: { en: 'Open-Meteo is a free weather service that needs no key for non-commercial projects. It doesn’t know "Cairo", only coordinates. So you ask twice: where is this city, and what is the weather there?', ar: 'Open-Meteo خدمة طقس مجانية لا تحتاج إلى مفتاح في المشاريع غير التجارية. لا تعرف «القاهرة» بل الإحداثيات فقط. لذلك تسأل مرتين: أين هذه المدينة؟ وما الطقس هناك؟' } },
    {
      type: 'live',
      server,
      html: { en: '<p>Look at the output.</p>', ar: '<p>انظر إلى الناتج.</p>' },
      files: [{ name: 'app.js', code: 'const places = await fetch(\n  "https://geocoding-api.open-meteo.com/v1/search?name=Cairo&count=1"\n);\nconst found = await places.json();\nconsole.log(found);\n\nconst weather = await fetch(\n  "https://api.open-meteo.com/v1/forecast?latitude=30.06&longitude=31.25&current=temperature_2m,wind_speed_10m"\n);\nconsole.log(await weather.json());' }],
      caption: { en: 'Look for the values you need, and note the way to them, such as `found.results[0].latitude`. Then ask for a city that doesn’t exist.', ar: 'ابحث عن القيم التي تحتاجها ودوّن الطريق إليها، مثل `found.results[0].latitude`. ثم اسأل عن مدينة غير موجودة.' },
    },
    { type: 'heading', text: { en: 'Put the city in the address', ar: 'ضع المدينة في العنوان' } },
    { type: 'text', text: { en: 'A visitor may type spaces, Arabic letters or an `&`. `encodeURIComponent` packs any text so that it can travel in an address.', ar: 'قد يكتب الزائر مسافات أو حروفًا عربية أو `&`. تغلّف `encodeURIComponent` أي نص ليصلح للسفر داخل عنوان.' } },
    { type: 'code', language: 'javascript', code: 'const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;' },
    { type: 'heading', text: { en: 'A plan', ar: 'خطة' } },
    {
      type: 'list',
      items: {
        en: ['Write `findCity(name)`. It returns the first place, or `undefined`. Here `found.results?.[0]` helps: `?.` stops quietly if there is nothing on its left.', 'Write `loadWeather(place)`. It returns the object `current`.', 'Write `getJson(url)` for what both have in common: fetch, check `ok`, read JSON.', 'Then the form: hide everything old, show `.waiting`, ask, show the result.', 'Last of all the memory: store the city after a success, and search for it when the page opens.'],
        ar: ['اكتب `findCity(name)` لتعيد أول مكان أو `undefined`. يفيدك هنا `found.results?.[0]`: تتوقف `?.` بهدوء إذا لم يكن على يسارها شيء.', 'اكتب `loadWeather(place)` لتعيد الكائن `current`.', 'اكتب `getJson(url)` لما هو مشترك بينهما: الطلب وفحص `ok` وقراءة JSON.', 'ثم النموذج: أخفِ كل ما هو قديم، وأظهر `.waiting`، واسأل، واعرض النتيجة.', 'وأخيرًا الذاكرة: خزّن المدينة بعد النجاح، وابحث عنها عند فتح الصفحة.'],
      },
    },
    { type: 'note', text: { en: 'Build one step at a time, and run it after each. Print what you get with `console.log` before you show it. That is not a beginner’s trick, it is how everybody works.', ar: 'ابنِ خطوة واحدة في كل مرة وشغّلها بعدها. اطبع ما يصلك بـ `console.log` قبل أن تعرضه. ليست هذه حيلة للمبتدئين، بل هكذا يعمل الجميع.' } },
  ],
  exercise: {
    type: 'live',
    server,
    storage: true,
    save: true,
    task: { en: 'Write the weather app. Try `Cairo`, `Alexandria`, `London`, and a city that doesn’t exist.', ar: 'اكتب تطبيق الطقس. جرّب `Cairo` و`Alexandria` و`London` ومدينة غير موجودة.' },
    steps: {
      en: ['When the form is sent, find the city and load its weather.', 'Show `.weather` with the name from the server in `.city`, and with `.temperature` and `.wind`.', '`.waiting` is visible while the page asks, and only then.', 'Show `.unknown` for a city that isn’t found, and `.problem` if the server has an error or can’t be reached. Only one of the messages is visible at a time.', 'Store the last city that was found under the name `city`, and show its weather when the page opens.'],
      ar: ['حين يُرسل النموذج ابحث عن المدينة وحمّل طقسها.', 'أظهر `.weather` مع الاسم القادم من الخادم في `.city`، ومع `.temperature` و`.wind`.', 'تظهر `.waiting` أثناء السؤال فقط.', 'أظهر `.unknown` للمدينة غير الموجودة، و`.problem` إذا كان في الخادم خطأ أو تعذر الوصول إليه. لا تظهر إلا رسالة واحدة في كل مرة.', 'خزّن آخر مدينة وُجدت بالاسم `city`، واعرض طقسها عند فتح الصفحة.'],
    },
    html: {
      en: '<form>\n  <label>City <input name="city" required></label>\n  <button>Show</button>\n</form>\n\n<p class="waiting" hidden>Looking at the sky…</p>\n<p class="unknown" hidden>We don’t know this city.</p>\n<p class="problem" hidden>The weather service doesn’t answer. Try again later.</p>\n\n<section class="weather" hidden>\n  <h1 class="city"></h1>\n  <p class="large"><span class="temperature"></span>°</p>\n  <p>Wind: <span class="wind"></span> km/h</p>\n</section>\n\n<footer>Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a></footer>',
      ar: '<form>\n  <label>المدينة <input name="city" required></label>\n  <button>اعرض</button>\n</form>\n\n<p class="waiting" hidden>ننظر إلى السماء…</p>\n<p class="unknown" hidden>لا نعرف هذه المدينة.</p>\n<p class="problem" hidden>خدمة الطقس لا تجيب. حاول لاحقًا.</p>\n\n<section class="weather" hidden>\n  <h1 class="city"></h1>\n  <p class="large"><span class="temperature"></span>°</p>\n  <p>الرياح: <span class="wind"></span> كم/س</p>\n</section>\n\n<footer>بيانات الطقس من <a href="https://open-meteo.com/">Open-Meteo.com</a></footer>',
    },
    css: 'body{max-width:420px;margin:0 auto;padding:20px}.weather{margin-block:16px;padding:20px 24px;border-radius:20px;background:#0f6b7a;color:#fff}.weather h1,.weather p{margin:0}.large{font-size:3.5rem;font-weight:700;line-height:1.3}footer{margin-top:24px;font-size:.9rem}',
    files: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst waiting = document.querySelector(".waiting");\nconst unknown = document.querySelector(".unknown");\nconst problem = document.querySelector(".problem");\nconst weather = document.querySelector(".weather");\n\n' }],
    solution: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst waiting = document.querySelector(".waiting");\nconst unknown = document.querySelector(".unknown");\nconst problem = document.querySelector(".problem");\nconst weather = document.querySelector(".weather");\n\nasync function getJson(url) {\n  const response = await fetch(url);\n  if (!response.ok) {\n    throw new Error(`Status ${response.status}`);\n  }\n  return response.json();\n}\n\nasync function findCity(name) {\n  const found = await getJson(\n    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`\n  );\n  return found.results?.[0];\n}\n\nasync function loadWeather(place) {\n  const data = await getJson(\n    `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m`\n  );\n  return data.current;\n}\n\n// Shows one part of the page and hides the others.\nfunction show(part) {\n  for (const other of [waiting, unknown, problem, weather]) {\n    other.hidden = other !== part;\n  }\n}\n\nasync function search(name) {\n  show(waiting);\n  try {\n    const place = await findCity(name);\n    if (!place) {\n      show(unknown);\n      return;\n    }\n    const now = await loadWeather(place);\n    document.querySelector(".city").textContent = place.name;\n    document.querySelector(".temperature").textContent = Math.round(now.temperature_2m);\n    document.querySelector(".wind").textContent = Math.round(now.wind_speed_10m);\n    show(weather);\n    localStorage.setItem("city", place.name);\n  } catch {\n    show(problem);\n  }\n}\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  search(form.city.value.trim());\n});\n\nconst last = localStorage.getItem("city");\nif (last) {\n  search(last);\n}' }],
    checks: [
      { label: { en: 'Cairo has 31 degrees and 14 km/h of wind', ar: 'في القاهرة 31 درجة ورياح 14 كم/س' }, test: async ({ type, send, one, text, until, reloaded }) => {
        type('form input', 'Cairo');
        send('form');
        return !reloaded() && until(() => !one('.weather')!.hidden && text('.city').includes('Cairo') && text('.temperature').startsWith('31') && text('.wind').startsWith('14'), 3000);
      } },
      { label: { en: 'London, searched after it, replaces everything', ar: 'لندن بعدها تستبدل كل شيء' }, test: async ({ type, send, one, text, until }) => {
        type('form input', 'Cairo');
        send('form');
        await until(() => text('.city').includes('Cairo'), 3000);
        type('form input', 'london');
        send('form');
        return until(() => !one('.weather')!.hidden && text('.city') === 'London' && text('.temperature').startsWith('9') && /^1[78]/.test(text('.wind')), 3000);
      } },
      { label: { en: '`.waiting` is visible while the page asks, and gone afterwards', ar: 'تظهر `.waiting` أثناء السؤال وتختفي بعده' }, test: async ({ type, send, one, wait, until }) => {
        type('form input', 'Cairo');
        send('form');
        await wait(150);
        const during = !one('.waiting')!.hidden;
        return during && until(() => one('.waiting')!.hidden && !one('.weather')!.hidden, 3000);
      } },
      { label: { en: 'An unknown city shows only `.unknown`, and the next search works', ar: 'المدينة المجهولة تُظهر `.unknown` وحدها، ويعمل البحث التالي' }, test: async ({ type, send, one, until }) => {
        type('form input', 'Atlantis');
        send('form');
        const seen = await until(() => !one('.unknown')!.hidden && one('.weather')!.hidden && one('.waiting')!.hidden && one('.problem')!.hidden, 2500);
        type('form input', 'Cairo');
        send('form');
        return seen && until(() => one('.unknown')!.hidden && !one('.weather')!.hidden, 3000);
      } },
      { label: { en: 'An error of the server shows only `.problem`', ar: 'خطأ الخادم يُظهر `.problem` وحدها' }, trouble: 'error', test: async ({ type, send, one, until }) => {
        type('form input', 'Cairo');
        send('form');
        return until(() => !one('.problem')!.hidden && one('.waiting')!.hidden && one('.unknown')!.hidden && one('.weather')!.hidden, 3000);
      } },
      { label: { en: 'So does a server that can’t be reached', ar: 'وكذلك الخادم الذي لا يمكن الوصول إليه' }, trouble: 'offline', test: async ({ type, send, one, until }) => {
        type('form input', 'Cairo');
        send('form');
        return until(() => !one('.problem')!.hidden && one('.waiting')!.hidden && one('.unknown')!.hidden && one('.weather')!.hidden, 3000);
      } },
      { label: { en: 'After a reload, the last city that was found is back', ar: 'بعد إعادة التحميل تعود آخر مدينة وُجدت' }, test: async ({ type, send, one, text, until, wait, stored }) => {
        type('form input', 'Alexandria');
        send('form');
        await until(() => text('.city') === 'Alexandria', 3000);
        type('form input', 'Atlantis');
        send('form');
        await until(() => !one('.unknown')!.hidden, 2500);
        await wait(50);
        return /alexandria/i.test(stored().city);
      }, again: async ({ one, text, until }) => until(() => !one('.weather')!.hidden && text('.city') === 'Alexandria', 3000) },
    ],
  },
  quiz: [
    {
      text: { en: 'Can both requests of this app run at once with `Promise.all`?', ar: 'هل يمكن تنفيذ طلبي هذا التطبيق معًا بـ `Promise.all`؟' },
      options: [
        { text: { en: 'Yes, that is always faster', ar: 'نعم، هذا أسرع دائمًا' }, why: { en: 'Only if they don’t need each other.', ar: 'فقط إذا لم يحتج أحدهما إلى الآخر.' } },
        { text: { en: 'No, a page can only send one request', ar: 'لا، لا ترسل الصفحة إلا طلبًا واحدًا' }, why: { en: 'It can send many at the same time.', ar: 'تستطيع إرسال الكثير في الوقت نفسه.' } },
        { text: { en: 'No, the second needs the coordinates from the first', ar: 'لا، فالثاني يحتاج إلى إحداثيات الأول' }, correct: true, why: { en: 'Right. One depends on the other.', ar: 'صحيح. أحدهما يعتمد على الآخر.' } },
      ],
    },
    {
      text: { en: '`found.results?.[0]`: what is the question mark for?', ar: '`found.results?.[0]`: ما فائدة علامة الاستفهام؟' },
      options: [
        { text: { en: 'It asks the server again', ar: 'تسأل الخادم من جديد' }, why: { en: 'It has nothing to do with the server.', ar: 'لا علاقة لها بالخادم.' } },
        { text: { en: 'If `results` is missing, you get `undefined` instead of an error', ar: 'إذا غابت `results` تحصل على `undefined` بدل الخطأ' }, correct: true, why: { en: 'Right. And that is easy to check with `if`.', ar: 'صحيح. ومن السهل فحص ذلك بـ `if`.' } },
        { text: { en: 'It makes the value a boolean', ar: 'تجعل القيمة منطقية' }, why: { en: 'The value stays what it is.', ar: 'تبقى القيمة كما هي.' } },
      ],
    },
    {
      text: { en: 'Your app works. What makes it a good piece for your portfolio?', ar: 'تطبيقك يعمل. ما الذي يجعله عملًا جيدًا لمعرض أعمالك؟' },
      options: [
        { text: { en: 'An idea of your own in it, and a sentence about what was hard', ar: 'فكرة خاصة بك فيه، وجملة عما كان صعبًا' }, correct: true, why: { en: 'Right. Many people have built a weather app. Yours should show how you think.', ar: 'صحيح. كثيرون بنوا تطبيق طقس، فليُظهر تطبيقك طريقة تفكيرك.' } },
        { text: { en: 'As many cities as possible', ar: 'أكبر عدد ممكن من المدن' }, why: { en: 'They all come from the same service.', ar: 'كلها تأتي من الخدمة نفسها.' } },
        { text: { en: 'Nothing, it is finished', ar: 'لا شيء، لقد اكتمل' }, why: { en: 'It is a good start. One idea of your own turns it into your work.', ar: 'بداية جيدة. فكرة واحدة منك تجعله عملك أنت.' } },
      ],
    },
  ],
  reading: [
    { title: 'Weather Forecast API', source: 'Open-Meteo', url: 'https://open-meteo.com/en/docs', note: { en: 'Everything you can ask for: rain, sunrise, the next seven days. In English.', ar: 'كل ما يمكنك طلبه: المطر والشروق والأيام السبعة القادمة. بالإنجليزية.' } },
    { title: 'Working with JSON', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON', note: { en: 'Practice finding your way in nested data. In English.', ar: 'تدرب على إيجاد طريقك في البيانات المتداخلة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
