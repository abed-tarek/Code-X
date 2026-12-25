import type { Lesson } from '../types';

export default {
  minutes: 30,
  intro: {
    en: 'So far your code ran once, from top to bottom, and was done. A real page waits: for a click, a key, a finger. In this lesson your code learns to listen.',
    ar: 'حتى الآن كانت شيفرتك تعمل مرة واحدة من الأعلى إلى الأسفل ثم تنتهي. أما الصفحة الحقيقية فتنتظر: نقرة أو مفتاحًا أو لمسة. في هذا الدرس تتعلم شيفرتك الإصغاء.',
  },
  blocks: [
    { type: 'heading', text: { en: 'When this happens, do that', ar: 'حين يحدث هذا، افعل ذلك' } },
    { type: 'text', text: { en: 'Everything a visitor does causes an **event**. With `addEventListener` you tell an element which event you are waiting for, and which function should then run.', ar: 'كل ما يفعله الزائر يسبب **حدثًا (event)**. تخبر العنصرَ بـ `addEventListener` أي حدث تنتظره وأي دالة تعمل عندها.' } },
    {
      type: 'live',
      html: { en: '<button class="like">Like</button>\n<p>Likes: <strong class="count">0</strong></p>', ar: '<button class="like">أعجبني</button>\n<p>الإعجابات: <strong class="count">0</strong></p>' },
      files: [{ name: 'app.js', code: 'const button = document.querySelector(".like");\nconst count = document.querySelector(".count");\nlet likes = 0;\n\nbutton.addEventListener("click", () => {\n  likes = likes + 1;\n  count.textContent = likes;\n});' }],
      caption: { en: 'Press the button on the page. `() => { ... }` is a short way to write a function without a name. It runs again with every click.', ar: 'اضغط الزر في الصفحة. `() => { ... }` طريقة قصيرة لكتابة دالة بلا اسم، وتعمل من جديد مع كل نقرة.' },
    },
    { type: 'note', text: { en: 'You hand the function over, you don’t call it. `addEventListener("click", save)` is right. With `save()` it would run at once, and never again when somebody clicks.', ar: 'أنت تسلّم الدالة ولا تستدعيها. الصحيح `addEventListener("click", save)`. أما `save()` فتعمل فورًا ولا تعمل بعدها عند النقر.' } },
    { type: 'heading', text: { en: 'Listen while somebody types', ar: 'أصغِ أثناء الكتابة' } },
    { type: 'text', text: { en: 'The event `input` comes with every letter. What is written in a field is in its `value`, and that is **always text**, even in a number field. Use `Number()` before you calculate.', ar: 'يأتي الحدث `input` مع كل حرف. وما كُتب في الحقل موجود في `value`، وهو **نص دائمًا** حتى في حقول الأرقام. استخدم `Number()` قبل أن تحسب.' } },
    {
      type: 'live',
      html: { en: '<label>Tickets <input class="tickets" type="number" min="0" value="1"></label>\n<p>To pay: <strong class="total">80</strong></p>', ar: '<label>التذاكر <input class="tickets" type="number" min="0" value="1"></label>\n<p>المطلوب: <strong class="total">80</strong></p>' },
      files: [{ name: 'app.js', code: 'const tickets = document.querySelector(".tickets");\nconst total = document.querySelector(".total");\n\ntickets.addEventListener("input", () => {\n  const amount = Number(tickets.value);\n  total.textContent = amount * 80;\n});' }],
    },
    { type: 'heading', text: { en: 'Stop the form', ar: 'أوقف النموذج' } },
    { type: 'text', text: { en: 'When a form is sent, the browser loads a new page. That is its normal behavior, and it would throw away everything your code has done. Every listener gets an **event object**, and `event.preventDefault()` says: thank you, I will do this myself.', ar: 'حين يُرسل نموذج يحمّل المتصفح صفحة جديدة. هذا سلوكه المعتاد، وسيُضيع كل ما فعلته شيفرتك. تتلقى كل دالة مستمعة **كائن الحدث**، وتقول `event.preventDefault()`: شكرًا، سأتولى الأمر بنفسي.' } },
    {
      type: 'live',
      html: { en: '<form>\n  <label>Your name <input name="visitor" required></label>\n  <button>Enter</button>\n</form>\n<p>Welcome, <strong class="name">stranger</strong>!</p>', ar: '<form>\n  <label>اسمك <input name="visitor" required></label>\n  <button>دخول</button>\n</form>\n<p>أهلًا يا <strong class="name">غريب</strong>!</p>' },
      files: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst name = document.querySelector(".name");\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  name.textContent = form.visitor.value;\n  form.reset();\n});' }],
      caption: { en: 'Delete the line with `preventDefault` and send the form again.', ar: 'احذف السطر الذي فيه `preventDefault` وأرسل النموذج من جديد.' },
    },
    { type: 'note', text: { en: 'Listen to `submit` on the form, not to `click` on its button. Many people press Enter, and on a phone they use the key on the keyboard.', ar: 'أصغِ إلى `submit` على النموذج لا إلى `click` على زره. كثير من الناس يضغطون Enter، وفي الهاتف يستخدمون زر لوحة المفاتيح.' } },
    { type: 'heading', text: { en: 'One listener for a whole list', ar: 'مستمع واحد لقائمة كاملة' } },
    { type: 'text', text: { en: 'An event rises through the tree like a bubble: from the element that was clicked to its parent, and on to the top. So a list can listen for all of its items, even for those that don’t exist yet. `event.target` is what was clicked, and `closest` goes up from there to the element you mean.', ar: 'يصعد الحدث في الشجرة كالفقاعة: من العنصر المنقور إلى أبيه ثم إلى الأعلى. لذلك تستطيع القائمة الإصغاء نيابة عن كل عناصرها، حتى التي لم توجد بعد. `event.target` هو ما نُقر عليه، وتصعد `closest` منه إلى العنصر الذي تقصده.' } },
    { type: 'code', language: 'javascript', code: 'list.addEventListener("click", (event) => {\n  const item = event.target.closest("li");\n  if (item) {\n    item.classList.toggle("done");\n  }\n});' },
  ],
  exercise: {
    type: 'live',
    task: { en: 'Build a packing list for a trip.', ar: 'ابنِ قائمة تجهيز لرحلة.' },
    steps: {
      en: ['When the form is sent, add its text to the list as an `<li>`. The page must not reload.', 'Empty the field afterwards, and don’t add empty text.', 'Keep the number in `.count` right.', 'A click on an item gives it the class `done`, and another click takes it away.'],
      ar: ['حين يُرسل النموذج أضف نصه إلى القائمة في `<li>` دون إعادة تحميل الصفحة.', 'أفرغ الحقل بعدها، ولا تضف نصًا فارغًا.', 'حافظ على صحة الرقم في `.count`.', 'النقر على عنصر يعطيه الصنف `done`، ونقرة أخرى تزيله.'],
    },
    html: {
      en: '<form>\n  <label>To pack <input name="thing"></label>\n  <button>Add</button>\n</form>\n<p>Things: <strong class="count">0</strong></p>\n<ul class="things"></ul>',
      ar: '<form>\n  <label>سأحزم <input name="thing"></label>\n  <button>أضف</button>\n</form>\n<p>الأشياء: <strong class="count">0</strong></p>\n<ul class="things"></ul>',
    },
    css: '.things li{padding:6px;cursor:pointer}.done{opacity:.5;text-decoration:line-through}',
    files: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst count = document.querySelector(".count");\nconst things = document.querySelector(".things");\n\n' }],
    solution: [{ name: 'app.js', code: 'const form = document.querySelector("form");\nconst count = document.querySelector(".count");\nconst things = document.querySelector(".things");\n\nform.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const text = form.thing.value.trim();\n  if (text === "") {\n    return;\n  }\n  const item = document.createElement("li");\n  item.textContent = text;\n  things.append(item);\n  count.textContent = things.children.length;\n  form.reset();\n});\n\nthings.addEventListener("click", (event) => {\n  const item = event.target.closest("li");\n  if (item) {\n    item.classList.toggle("done");\n  }\n});' }],
    checks: [
      { label: { en: 'Sending the form adds the text, without a reload', ar: 'إرسال النموذج يضيف النص دون إعادة تحميل' }, test: ({ type, send, all, reloaded }) => {
        for (const thing of ['Towel', 'Charger']) {
          type('input', thing);
          send('form');
        }
        return !reloaded() && all('.things li').map((item) => item.textContent!.trim()).join() === 'Towel,Charger';
      } },
      { label: { en: 'The field is empty again', ar: 'يعود الحقل فارغًا' }, test: ({ type, send, one, all, reloaded }) => {
        type('input', 'Towel');
        send('form');
        return !reloaded() && all('.things li').length === 1 && one<HTMLInputElement>('input')!.value === '';
      } },
      { label: { en: 'Empty text and spaces add nothing', ar: 'النص الفارغ والمسافات لا تضيف شيئًا' }, test: ({ type, send, all }) => {
        send('form');
        type('input', '   ');
        send('form');
        type('input', 'Map');
        send('form');
        return all('.things li').length === 1;
      } },
      { label: { en: 'The number is right', ar: 'الرقم صحيح' }, test: ({ type, send, text }) => {
        for (const thing of ['Towel', 'Map', '', 'Hat']) {
          type('input', thing);
          send('form');
        }
        return text('.count') === '3';
      } },
      { label: { en: 'A click marks an item, another click takes the mark away', ar: 'نقرة تعلّم العنصر ونقرة أخرى تزيل العلامة' }, test: ({ type, send, click, all }) => {
        for (const thing of ['Towel', 'Map']) {
          type('input', thing);
          send('form');
        }
        click('.things li:last-child');
        const marked = all('.things li').map((item) => item.classList.contains('done')).join();
        click('.things li:last-child');
        return marked === 'false,true' && all('.things .done').length === 0;
      } },
    ],
  },
  quiz: [
    {
      text: { en: '`button.addEventListener("click", save())` runs once when the page opens, and never on a click. Why?', ar: '`button.addEventListener("click", save())` تعمل مرة عند فتح الصفحة ولا تعمل عند النقر. لماذا؟' },
      options: [
        { text: { en: 'The brackets call the function at once, and only its result is handed over', ar: 'القوسان يستدعيان الدالة فورًا ولا يُسلَّم إلا ناتجها' }, correct: true, why: { en: 'Right. Write `save` without brackets.', ar: 'صحيح. اكتب `save` بلا قوسين.' } },
        { text: { en: 'The event must be called "press"', ar: 'يجب أن يسمى الحدث "press"' }, why: { en: '`click` is right. It also comes from a finger and from the keyboard.', ar: '`click` صحيح، ويأتي أيضًا من الإصبع ولوحة المفاتيح.' } },
        { text: { en: 'A button can only have one listener', ar: 'لا يقبل الزر إلا مستمعًا واحدًا' }, why: { en: 'It can have as many as you like.', ar: 'يمكن أن يكون له أي عدد من المستمعين.' } },
      ],
    },
    {
      text: { en: 'A field shows 5. What does `field.value + 1` give?', ar: 'يعرض حقل الرقم 5. ماذا تعطي `field.value + 1`؟' },
      options: [
        { text: { en: '6', ar: '6' }, why: { en: 'Only with `Number(field.value) + 1`.', ar: 'فقط مع `Number(field.value) + 1`.' } },
        { text: { en: 'An error', ar: 'خطأ' }, why: { en: 'JavaScript says nothing, and that is the trap.', ar: 'لا تقول JavaScript شيئًا، وهذا هو الفخ.' } },
        { text: { en: '"51"', ar: '"51"' }, correct: true, why: { en: 'Right. The value is text, so + joins them.', ar: 'صحيح. القيمة نص، فعلامة + تلصقهما.' } },
      ],
    },
    {
      text: { en: 'Items are added to a list later on. How do you react to clicks on all of them?', ar: 'تُضاف عناصر إلى القائمة لاحقًا. كيف تستجيب للنقر عليها كلها؟' },
      options: [
        { text: { en: 'With `querySelectorAll("li")` when the page opens', ar: 'باستخدام `querySelectorAll("li")` عند فتح الصفحة' }, why: { en: 'It only finds the items that exist at that moment.', ar: 'لا تجد إلا العناصر الموجودة في تلك اللحظة.' } },
        { text: { en: 'With one listener on the list, and `event.target`', ar: 'بمستمع واحد على القائمة مع `event.target`' }, correct: true, why: { en: 'Right. The clicks rise up to the list.', ar: 'صحيح. تصعد النقرات إلى القائمة.' } },
        { text: { en: 'By reloading the page after each new item', ar: 'بإعادة تحميل الصفحة بعد كل عنصر جديد' }, why: { en: 'Then the new item would be gone.', ar: 'عندها يضيع العنصر الجديد.' } },
      ],
    },
  ],
  reading: [
    { title: 'تفويض الحدث', source: 'javascript.info', url: 'https://ar.javascript.info/event-delegation', note: { en: 'One listener for many elements. In Arabic.', ar: 'مستمع واحد لعناصر كثيرة، بالعربية.' } },
    { title: 'Introduction to events', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events', note: { en: 'Many examples to play with. In English.', ar: 'أمثلة كثيرة للتجربة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
