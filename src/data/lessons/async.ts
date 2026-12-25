import type { Lesson } from '../types';

const kitchen = {
  name: 'kitchen.js',
  code: '// Cooks for half a second. The soup always burns.\nexport function cook(dish) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (dish === "soup") {\n        reject(new Error("The soup is burnt"));\n      } else {\n        resolve(`${dish} is ready`);\n      }\n    }, 500);\n  });\n}\n',
};

export default {
  minutes: 32,
  intro: {
    en: 'Some things take time: a file, a server, a person. JavaScript doesn’t stop and stare until they are done. It gives you a promise and goes on. This lesson is about living with promises.',
    ar: 'بعض الأشياء تستغرق وقتًا: ملف أو خادم أو إنسان. لا تتوقف JavaScript محدّقة حتى تنتهي، بل تعطيك وعدًا وتتابع. هذا الدرس عن التعامل مع الوعود.',
  },
  blocks: [
    { type: 'heading', text: { en: 'The code goes on', ar: 'الشيفرة تتابع' } },
    { type: 'text', text: { en: '`setTimeout` runs a function later. In which order will the three lines appear? Decide first, then look at the output.', ar: 'تشغّل `setTimeout` دالة لاحقًا. بأي ترتيب ستظهر الأسطر الثلاثة؟ قرّر أولًا ثم انظر إلى الناتج.' } },
    {
      type: 'live',
      html: { en: '<p>Look at the output below.</p>', ar: '<p>انظر إلى الناتج بالأسفل.</p>' },
      files: [{ name: 'app.js', code: 'console.log("1. Order tea");\n\nsetTimeout(() => {\n  console.log("2. The tea is here");\n}, 1000);\n\nconsole.log("3. Read a book");' }],
      caption: { en: 'Set the time to 0. The order stays the same: first the running code finishes, then the waiting functions get their turn.', ar: 'اجعل الزمن 0. يبقى الترتيب كما هو: تنتهي الشيفرة العاملة أولًا، ثم يأتي دور الدوال المنتظرة.' },
    },
    { type: 'heading', text: { en: 'A promise', ar: 'الوعد' } },
    { type: 'text', text: { en: 'A **promise** is an object that stands for a result that isn’t here yet, like the number you get at a counter. It is **pending** at first. Later it is either **fulfilled**, with a value, or **rejected**, with an error.', ar: '**الوعد (promise)** كائن يمثل نتيجة لم تصل بعد، كالرقم الذي تأخذه عند الشباك. يكون **معلّقًا (pending)** في البداية، ثم إما **يتحقق (fulfilled)** ومعه قيمة، أو **يُرفض (rejected)** ومعه خطأ.' } },
    { type: 'text', text: { en: 'With `await` you wait for the result. It is allowed inside a function marked `async`, and at the top level of a module.', ar: 'تنتظر النتيجة بـ `await`. وهي مسموحة داخل دالة عليها `async`، وفي المستوى الأعلى من الوحدة.' } },
    {
      type: 'live',
      html: { en: '<button class="start">Make tea</button>\n<p class="answer">…</p>', ar: '<button class="start">أعدّ الشاي</button>\n<p class="answer">…</p>' },
      files: [{ name: 'app.js', code: 'const answer = document.querySelector(".answer");\n\nfunction makeTea() {\n  return new Promise((resolve) => {\n    setTimeout(() => resolve("Tea with mint"), 1000);\n  });\n}\n\ndocument.querySelector(".start").addEventListener("click", async () => {\n  answer.textContent = "…";\n  const tea = await makeTea();\n  answer.textContent = tea;\n});' }],
      caption: { en: 'Delete the word `await` and press the button. What do you have in your hand now?', ar: 'احذف كلمة `await` واضغط الزر. ماذا في يدك الآن؟' },
    },
    { type: 'note', text: { en: 'While your function waits, the rest of the page keeps working. Clicks, typing and movement go on. That is the whole point.', ar: 'بينما تنتظر دالتك تبقى بقية الصفحة تعمل: النقر والكتابة والحركة. وهذا هو المقصود كله.' } },
    { type: 'heading', text: { en: 'One after another, or all at once?', ar: 'واحدًا بعد آخر أم كلها معًا؟' } },
    { type: 'figure', figure: 'waiting' },
    { type: 'text', text: { en: 'If a task needs the result of the one before, wait for them one by one. If they have nothing to do with each other, start them together with `Promise.all`. You get a list of all results, in the order in which you asked.', ar: 'إذا احتاجت المهمة إلى نتيجة ما قبلها فانتظرها واحدة واحدة. وإذا كانت المهام مستقلة فابدأها معًا بـ `Promise.all`، فتحصل على قائمة بكل النتائج بالترتيب الذي طلبتها به.' } },
    { type: 'heading', text: { en: 'When a promise is broken', ar: 'حين لا يتحقق الوعد' } },
    { type: 'code', language: 'javascript', code: 'try {\n  const tea = await makeTea();\n  show(tea);\n} catch (error) {\n  showProblem(error.message);\n} finally {\n  hideSpinner();\n}', caption: { en: '`try` is the plan. `catch` runs if anything in it goes wrong. `finally` runs in both cases, so it is the place to tidy up.', ar: '`try` هي الخطة. تعمل `catch` إذا حدث أي خطأ فيها. وتعمل `finally` في الحالتين، فهي مكان الترتيب.' } },
    { type: 'text', text: { en: 'In older code you will see `.then(...)` and `.catch(...)` instead. It is the same thing, written differently.', ar: 'في الشيفرات الأقدم سترى `.then(...)` و`.catch(...)` بدلًا من ذلك. إنه الشيء نفسه بكتابة مختلفة.' } },
  ],
  exercise: {
    type: 'live',
    task: { en: 'Run this small restaurant. The kitchen is finished: `cook("rice")` gives you a promise. You write what happens when a guest orders.', ar: 'أدر هذا المطعم الصغير. المطبخ جاهز: `cook("rice")` تعطيك وعدًا. واكتب أنت ما يحدث حين يطلب الضيف.' },
    steps: {
      en: ['On a click, show `.waiting` and switch the button off (`disabled`).', 'Cook all dishes at the same time.', 'When they are ready, write each message in an `<li>` of `.table`.', 'If a dish burns, show `.problem`. The next order hides it again.', 'In both cases, hide `.waiting` and switch the button on again.'],
      ar: ['عند النقر أظهر `.waiting` وعطّل الزر (`disabled`).', 'اطبخ كل الأطباق في الوقت نفسه.', 'حين تجهز اكتب كل رسالة في `<li>` داخل `.table`.', 'إذا احترق طبق فأظهر `.problem`، ويخفيها الطلب التالي.', 'في الحالتين أخفِ `.waiting` وأعد تفعيل الزر.'],
    },
    html: {
      en: '<label><input type="checkbox" class="soup"> with soup</label>\n<p><button class="order">Order</button></p>\n<p class="waiting" hidden>In the kitchen…</p>\n<p class="problem" hidden>Sorry, something burnt.</p>\n<ul class="table"></ul>',
      ar: '<label><input type="checkbox" class="soup"> مع الحساء</label>\n<p><button class="order">اطلب</button></p>\n<p class="waiting" hidden>في المطبخ…</p>\n<p class="problem" hidden>عذرًا، احترق شيء.</p>\n<ul class="table"></ul>',
    },
    files: [
      { name: 'app.js', code: 'import { cook } from "./kitchen.js";\n\nconst button = document.querySelector(".order");\nconst soup = document.querySelector(".soup");\nconst waiting = document.querySelector(".waiting");\nconst problem = document.querySelector(".problem");\nconst table = document.querySelector(".table");\n\nbutton.addEventListener("click", async () => {\n  const dishes = ["rice", "fish", "salad"];\n  if (soup.checked) {\n    dishes.push("soup");\n  }\n\n});\n' },
      kitchen,
    ],
    solution: [
      { name: 'app.js', code: 'import { cook } from "./kitchen.js";\n\nconst button = document.querySelector(".order");\nconst soup = document.querySelector(".soup");\nconst waiting = document.querySelector(".waiting");\nconst problem = document.querySelector(".problem");\nconst table = document.querySelector(".table");\n\nbutton.addEventListener("click", async () => {\n  const dishes = ["rice", "fish", "salad"];\n  if (soup.checked) {\n    dishes.push("soup");\n  }\n\n  waiting.hidden = false;\n  problem.hidden = true;\n  button.disabled = true;\n  table.replaceChildren();\n\n  try {\n    const messages = await Promise.all(dishes.map((dish) => cook(dish)));\n    for (const message of messages) {\n      const item = document.createElement("li");\n      item.textContent = message;\n      table.append(item);\n    }\n  } catch {\n    problem.hidden = false;\n  } finally {\n    waiting.hidden = true;\n    button.disabled = false;\n  }\n});\n' },
      kitchen,
    ],
    checks: [
      { label: { en: 'While the kitchen works, `.waiting` is visible and the button is off', ar: 'أثناء الطبخ تظهر `.waiting` ويكون الزر معطّلًا' }, test: async ({ click, one, wait }) => {
        click('.order');
        await wait(150);
        return !one('.waiting')!.hidden && one<HTMLButtonElement>('.order')!.disabled;
      } },
      { label: { en: 'All three dishes arrive on the table', ar: 'تصل الأطباق الثلاثة إلى الطاولة' }, test: async ({ click, all, until }) => {
        click('.order');
        return until(() => all('.table li').map((item) => item.textContent!.trim()).join() === 'rice is ready,fish is ready,salad is ready', 3000);
      } },
      { label: { en: 'They were cooked at the same time', ar: 'طُبخت في الوقت نفسه' }, test: async ({ click, all, until }) => {
        click('.order');
        return until(() => all('.table li').length === 3, 1100);
      } },
      { label: { en: 'Afterwards the page is ready for the next order', ar: 'بعدها تكون الصفحة جاهزة للطلب التالي' }, test: async ({ click, one, wait, until }) => {
        click('.order');
        await wait(150);
        const busy = one<HTMLButtonElement>('.order')!.disabled;
        return busy && until(() => one('.waiting')!.hidden && !one<HTMLButtonElement>('.order')!.disabled, 3000);
      } },
      { label: { en: 'Burnt soup shows `.problem`, and the page can still be used', ar: 'الحساء المحترق يُظهر `.problem` وتبقى الصفحة صالحة للاستخدام' }, test: async ({ click, one, all, until }) => {
        click('.soup');
        click('.order');
        const seen = await until(() => !one('.problem')!.hidden && one('.waiting')!.hidden && !one<HTMLButtonElement>('.order')!.disabled, 3500);
        click('.soup');
        click('.order');
        return seen && until(() => one('.problem')!.hidden && all('.table li').length >= 3, 3000);
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'The page shows `[object Promise]`. What was forgotten?', ar: 'تعرض الصفحة `[object Promise]`. ماذا نُسي؟' },
      options: [
        { text: { en: '`await`', ar: '`await`' }, correct: true, why: { en: 'Right. You showed the ticket instead of the meal.', ar: 'صحيح. عرضت الرقم بدل الوجبة.' } },
        { text: { en: '`return`', ar: '`return`' }, why: { en: 'Then you would see `undefined`.', ar: 'عندها كنت سترى `undefined`.' } },
        { text: { en: 'Quotation marks', ar: 'علامات التنصيص' }, why: { en: 'Those are not the problem here.', ar: 'ليست هي المشكلة هنا.' } },
      ],
    },
    {
      text: { en: 'Two independent requests take 2 and 3 seconds. How long does `Promise.all` need?', ar: 'طلبان مستقلان يستغرقان ثانيتين و3 ثوانٍ. كم تحتاج `Promise.all`؟' },
      options: [
        { text: { en: '5 seconds', ar: '5 ثوانٍ' }, why: { en: 'That is one after another.', ar: 'هذا عند تنفيذهما واحدًا بعد آخر.' } },
        { text: { en: '2 seconds', ar: 'ثانيتان' }, why: { en: 'Then the slower one would still be missing.', ar: 'عندها يكون الأبطأ ما زال ناقصًا.' } },
        { text: { en: '3 seconds', ar: '3 ثوانٍ' }, correct: true, why: { en: 'Right. As long as the slowest one.', ar: 'صحيح. بقدر أبطأ واحد.' } },
      ],
    },
    {
      text: { en: 'Where do you hide the "loading" message so that it never stays behind?', ar: 'أين تخفي رسالة «جارٍ التحميل» حتى لا تبقى أبدًا؟' },
      options: [
        { text: { en: 'At the end of `try`', ar: 'في نهاية `try`' }, why: { en: 'An error jumps over that line.', ar: 'الخطأ يقفز فوق هذا السطر.' } },
        { text: { en: 'In `finally`', ar: 'في `finally`' }, correct: true, why: { en: 'Right. It runs after success and after an error.', ar: 'صحيح. تعمل بعد النجاح وبعد الخطأ.' } },
        { text: { en: 'In `catch`', ar: 'في `catch`' }, why: { en: 'That only runs when something went wrong.', ar: 'هذه تعمل فقط عند حدوث خطأ.' } },
      ],
    },
  ],
  reading: [
    { title: 'Async/await', source: 'javascript.info', url: 'https://ar.javascript.info/async-await', note: { en: 'Both words in depth, with exercises. In Arabic.', ar: 'الكلمتان بالتفصيل مع تمارين، بالعربية.' } },
    { title: 'How to use promises', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises', note: { en: 'Also explains the older way with then. In English.', ar: 'يشرح أيضًا الطريقة الأقدم باستخدام then. بالإنجليزية.' } },
  ],
} satisfies Lesson;
