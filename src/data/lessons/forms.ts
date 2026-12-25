import { all, isFilled } from '../../html/checks';
import { fieldName } from '../../html/page';
import type { Lesson } from '../types';

const fields = (doc: Document) => all(doc, 'form input:not([type=submit], [type=button], [type=hidden]), form select, form textarea');

export default {
  minutes: 28,
  intro: {
    en: 'Signing up, searching, ordering a pizza: whenever a website asks you something, a form is at work. Today you build one and see exactly what it sends.',
    ar: 'التسجيل والبحث وطلب البيتزا: كلما سألك موقع عن شيء فهناك نموذج يعمل. اليوم تبني نموذجًا وترى بالضبط ما يرسله.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A question and a place for the answer', ar: 'سؤال ومكان للإجابة' } },
    { type: 'text', text: { en: 'Every field needs a `<label>`, which is the question, and an `<input>`, which takes the answer. Fill in this form and send it. Then click the word "Name" and see where the cursor goes.', ar: 'يحتاج كل حقل إلى `<label>` وهو السؤال، وإلى `<input>` يستقبل الإجابة. املأ هذا النموذج وأرسله. ثم اضغط كلمة «الاسم» وانظر أين يذهب المؤشر.' } },
    {
      type: 'page',
      form: true,
      code: {
        en: '<form>\n  <p>\n    <label for="name">Name</label>\n    <input id="name" name="customer" required>\n  </p>\n  <p>\n    <label for="size">Pizza size</label>\n    <select id="size" name="size">\n      <option value="s">Small</option>\n      <option value="l">Large</option>\n    </select>\n  </p>\n  <button>Order</button>\n</form>',
        ar: '<form>\n  <p>\n    <label for="name">الاسم</label>\n    <input id="name" name="customer" required>\n  </p>\n  <p>\n    <label for="size">حجم البيتزا</label>\n    <select id="size" name="size">\n      <option value="s">صغيرة</option>\n      <option value="l">كبيرة</option>\n    </select>\n  </p>\n  <button>اطلب</button>\n</form>',
      },
      caption: { en: 'Delete `name="customer"` and send it again. What does the server miss?', ar: 'احذف `name="customer"` وأرسله من جديد. ماذا ينقص الخادم؟' },
    },
    {
      type: 'list',
      items: {
        en: [
          '`for` in the label and `id` in the field have the same value. That connects them, so a click on the words works too, and a screen reader knows the question.',
          '`name` is what the server calls the answer. **Without a name, the answer isn’t sent.**',
          '`required` stops the form while the field is empty.',
          'A `<button>` inside a form sends it.',
        ],
        ar: [
          '`for` في `<label>` و`id` في الحقل لهما القيمة نفسها. هذا يربطهما، فيعمل الضغط على الكلمات أيضًا ويعرف قارئ الشاشة السؤال.',
          '`name` هو الاسم الذي يعرف به الخادم الإجابة. **بدون الخاصية name لا تُرسل الإجابة.**',
          '`required` توقف النموذج ما دام الحقل فارغًا.',
          'الزر `<button>` داخل النموذج يرسله.',
        ],
      },
    },
    { type: 'heading', text: { en: 'The right field for the answer', ar: 'الحقل المناسب للإجابة' } },
    {
      type: 'list',
      items: {
        en: [
          '`type="email"` checks for an @ and shows it on a phone’s keyboard.',
          '`type="number"`, `type="date"` and `type="password"` do what their names say.',
          '`type="checkbox"` is for yes or no. `type="radio"` is for one of a few, and radios that belong together share one `name`.',
          '`<select>` is for one of many, with an `<option>` for each choice.',
          '`<textarea>` is for long answers.',
        ],
        ar: [
          '`type="email"` تتحقق من وجود @ وتظهرها على لوحة مفاتيح الهاتف.',
          '`type="number"` و`type="date"` و`type="password"` تفعل ما تقوله أسماؤها: رقم وتاريخ وكلمة مرور.',
          '`type="checkbox"` لنعم أو لا. و`type="radio"` لاختيار واحد من قليل، والخيارات التي تنتمي معًا تشترك في `name` واحد.',
          '`<select>` لاختيار واحد من كثير، ولكل خيار `<option>`.',
          '`<textarea>` للإجابات الطويلة.',
        ],
      },
    },
    {
      type: 'page',
      form: true,
      code: {
        en: '<form>\n  <p>\n    <label for="mail">Email</label>\n    <input id="mail" name="email" type="email" required>\n  </p>\n  <p>How did you like it?</p>\n  <p>\n    <label><input type="radio" name="stars" value="5"> Very much</label>\n    <label><input type="radio" name="stars" value="3"> It was fine</label>\n  </p>\n  <p>\n    <label><input type="checkbox" name="news" value="yes"> Send me news</label>\n  </p>\n  <button>Send</button>\n</form>',
        ar: '<form>\n  <p>\n    <label for="mail">البريد الإلكتروني</label>\n    <input id="mail" name="email" type="email" required>\n  </p>\n  <p>ما رأيك؟</p>\n  <p>\n    <label><input type="radio" name="stars" value="5"> أعجبني كثيرًا</label>\n    <label><input type="radio" name="stars" value="3"> لا بأس</label>\n  </p>\n  <p>\n    <label><input type="checkbox" name="news" value="yes"> أرسلوا لي الأخبار</label>\n  </p>\n  <button>أرسل</button>\n</form>',
      },
      caption: { en: 'Try an email without @. A label can also wrap around its field, and then it needs no `for`.', ar: 'جرّب بريدًا بدون @. ويمكن أن يحيط `<label>` بالحقل، وعندها لا يحتاج إلى `for`.' },
    },
    { type: 'heading', text: { en: 'Where does it go?', ar: 'إلى أين يذهب؟' } },
    { type: 'text', text: { en: 'On a real site, the form says where to send the answers: `<form action="/orders" method="post">`. With `post`, the answers travel inside the request. With `get`, they appear in the address, which is right for a search and wrong for a password. The program that receives them runs on a server. You will send data to one yourself in the JavaScript stage.', ar: 'في الموقع الحقيقي يحدد النموذج أين تُرسل الإجابات: `<form action="/orders" method="post">`. مع `post` تنتقل الإجابات داخل الطلب، ومع `get` تظهر في العنوان، وهذا مناسب للبحث وخاطئ لكلمة المرور. والبرنامج الذي يستقبلها يعمل على خادم. ستُرسل بيانات إلى خادم بنفسك في مرحلة JavaScript.' } },
    { type: 'note', text: { en: 'The grey text inside a field, `placeholder`, isn’t a label. It disappears as soon as you type, and then nobody remembers the question. Use it only for an example.', ar: 'النص الرمادي داخل الحقل `placeholder` ليس بديلًا عن `<label>`. يختفي بمجرد الكتابة فينسى الناس السؤال. استخدمه لمثال فقط.' } },
  ],
  exercise: {
    type: 'html',
    form: true,
    task: { en: 'Build the sign-up form of a programming club. Then fill it in, send it, and read what the server receives.', ar: 'ابنِ نموذج التسجيل في نادي برمجة. ثم املأه وأرسله واقرأ ما يصل إلى الخادم.' },
    starter: {
      en: '<h1>Join the club</h1>\n<form>\n  <p>\n    <label for="name">Your name</label>\n    <input id="name">\n  </p>\n\n  <button>Join</button>\n</form>\n',
      ar: '<h1>انضم إلى النادي</h1>\n<form>\n  <p>\n    <label for="name">اسمك</label>\n    <input id="name">\n  </p>\n\n  <button>انضم</button>\n</form>\n',
    },
    solution: {
      en: '<h1>Join the club</h1>\n<form>\n  <p>\n    <label for="name">Your name</label>\n    <input id="name" name="name" required>\n  </p>\n  <p>\n    <label for="email">Email</label>\n    <input id="email" name="email" type="email" required>\n  </p>\n  <p>\n    <label for="level">Your level</label>\n    <select id="level" name="level">\n      <option value="new">I am new</option>\n      <option value="some">I know a little</option>\n      <option value="good">I build things</option>\n    </select>\n  </p>\n  <button>Join</button>\n</form>',
      ar: '<h1>انضم إلى النادي</h1>\n<form>\n  <p>\n    <label for="name">اسمك</label>\n    <input id="name" name="name" required>\n  </p>\n  <p>\n    <label for="email">البريد الإلكتروني</label>\n    <input id="email" name="email" type="email" required>\n  </p>\n  <p>\n    <label for="level">مستواك</label>\n    <select id="level" name="level">\n      <option value="new">أنا جديد</option>\n      <option value="some">أعرف القليل</option>\n      <option value="good">أبني أشياء</option>\n    </select>\n  </p>\n  <button>انضم</button>\n</form>',
    },
    checks: [
      { label: { en: 'The name field is `required`', ar: 'حقل الاسم `required`' }, test: (doc) => doc.querySelector('form #name')?.hasAttribute('required') ?? false },
      { label: { en: 'A field for an email address, also `required`', ar: 'حقل للبريد الإلكتروني، وهو أيضًا `required`' }, test: (doc) => doc.querySelector('form input[type=email]')?.hasAttribute('required') ?? false },
      { label: { en: 'A `<select>` with at least three choices', ar: '`<select>` فيه ثلاثة خيارات على الأقل' }, test: (doc) => all(doc, 'form select').some((select) => all(select, 'option').filter((option) => isFilled(option)).length >= 3) },
      { label: { en: 'Every field is connected to a `<label>`', ar: 'كل حقل متصل بـ `<label>`' }, test: (doc) => fields(doc).length >= 3 && fields(doc).every((field) => fieldName(field) !== '') },
      { label: { en: 'Every field has a `name` of its own', ar: 'لكل حقل `name` خاص به' }, test: (doc) => {
        const names = fields(doc).filter((field) => !field.matches('[type=radio]')).map((field) => field.getAttribute('name')?.trim());
        return names.length >= 3 && names.every(Boolean) && new Set(names).size === names.length;
      } },
      { label: { en: 'A button sends the form', ar: 'زر يرسل النموذج' }, test: (doc) => fields(doc).length >= 3 && all(doc, 'form button:not([type=button], [type=reset])').some((button) => isFilled(button)) },
    ],
  },
  quiz: [
    {
      text: { en: 'People fill in the phone number, but the server never gets it. What is most likely missing?', ar: 'يكتب الناس رقم الهاتف لكنه لا يصل إلى الخادم. ما الناقص على الأرجح؟' },
      options: [
        { text: { en: 'The `id` of the field', ar: '`id` الحقل' }, why: { en: 'That connects the label. The server doesn’t see it.', ar: 'هذا يربط `<label>`، ولا يراه الخادم.' } },
        { text: { en: 'The `name` of the field', ar: '`name` الحقل' }, correct: true, why: { en: 'Right. Answers are sent as name and value.', ar: 'صحيح. تُرسل الإجابات اسمًا وقيمة.' } },
        { text: { en: 'A `placeholder`', ar: '`placeholder`' }, why: { en: 'It is only an example inside the field.', ar: 'هو مجرد مثال داخل الحقل.' } },
      ],
    },
    {
      text: { en: 'What connects `<label for="city">` to its field?', ar: 'ما الذي يربط `<label for="city">` بحقله؟' },
      options: [
        { text: { en: '`id="city"` on the field', ar: '`id="city"` في الحقل' }, correct: true, why: { en: 'Right. `for` and `id` must be the same.', ar: 'صحيح. يجب أن تتطابق `for` و`id`.' } },
        { text: { en: '`name="city"` on the field', ar: '`name="city"` في الحقل' }, why: { en: 'The name is for the server, not for the label.', ar: '`name` للخادم وليس لـ `<label>`.' } },
        { text: { en: 'Standing next to each other', ar: 'وجودهما بجانب بعضهما' }, why: { en: 'It looks connected to you, but the browser doesn’t know.', ar: 'يبدوان متصلين لك، لكن المتصفح لا يعرف ذلك.' } },
      ],
    },
    {
      text: { en: 'A customer chooses one of three delivery times. Which field fits?', ar: 'يختار العميل موعدًا واحدًا من ثلاثة مواعيد للتوصيل. ما الحقل المناسب؟' },
      options: [
        { text: { en: 'Three checkboxes', ar: 'ثلاثة checkbox' }, why: { en: 'Then they could tick all three.', ar: 'عندها يستطيع اختيار الثلاثة معًا.' } },
        { text: { en: 'A `<textarea>`', ar: '`<textarea>`' }, why: { en: 'They would write "in the evening maybe", and your program can’t read that.', ar: 'سيكتب «ربما في المساء»، ولن يفهم برنامجك ذلك.' } },
        { text: { en: 'Three radio buttons with the same `name`', ar: 'ثلاثة radio لها `name` نفسه' }, correct: true, why: { en: 'Right. The shared name makes sure that only one is chosen.', ar: 'صحيح. الاسم المشترك يضمن اختيار واحد فقط.' } },
      ],
    },
  ],
  reading: [
    { title: 'النماذج', source: 'web.dev', url: 'https://web.dev/learn/html/forms?hl=ar', note: { en: 'Every kind of field and how browsers check them. In Arabic.', ar: 'كل أنواع الحقول وكيف يتحقق منها المتصفح، بالعربية.' } },
    { title: 'Forms and buttons in HTML', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms', note: { en: 'Build another form step by step. In English.', ar: 'ابنِ نموذجًا آخر خطوة بخطوة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
