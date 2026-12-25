import { all, isDescribed, isFilled, isVague, words } from '../../html/checks';
import { fieldName } from '../../html/page';
import type { Lesson } from '../types';

const levels = (doc: Document) => all(doc, 'h1, h2, h3, h4, h5, h6').map((heading) => Number(heading.tagName[1]));

export default {
  minutes: 26,
  intro: {
    en: 'Some people listen to your page. Some can’t hold a mouse. Some read it in bright sunlight with one hand on a bus. A good page works for all of them, and most of that work is simply good HTML.',
    ar: 'بعض الناس يستمعون إلى صفحتك، وبعضهم لا يستطيع إمساك الفأرة، وبعضهم يقرؤها تحت الشمس بيد واحدة في الحافلة. الصفحة الجيدة تناسبهم جميعًا، ومعظم ذلك العمل هو ببساطة HTML جيدة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Listen to a page', ar: 'استمع إلى صفحة' } },
    { type: 'text', text: { en: 'A **screen reader** is a program that reads a page aloud, from top to bottom. Below the page you see what it would say, a little simplified. Both parts of this page look fine. Read what a listener gets.', ar: '**قارئ الشاشة** برنامج يقرأ الصفحة بصوت مسموع من أعلى إلى أسفل. تحت الصفحة ترى ما سيقوله، بشكل مبسط قليلًا. الجزآن في هذه الصفحة يبدوان جيدين. اقرأ ما يصل إلى المستمع.' } },
    {
      type: 'page',
      reader: true,
      code: {
        en: '<div><strong>Shoes</strong></div>\n<img src="images/me.jpg">\n<input placeholder="Search">\n<a href="sale.html">Click here</a>\n\n<h2>Shoes</h2>\n<img src="images/me.jpg" alt="Our seller Karim, smiling">\n<label>Search the shop <input></label>\n<a href="sale.html">See the shoes on sale</a>',
        ar: '<div><strong>أحذية</strong></div>\n<img src="images/me.jpg">\n<input placeholder="بحث">\n<a href="sale.html">اضغط هنا</a>\n\n<h2>أحذية</h2>\n<img src="images/me.jpg" alt="البائع كريم مبتسمًا">\n<label>ابحث في المتجر <input></label>\n<a href="sale.html">شاهد الأحذية المخفضة</a>',
      },
      caption: { en: 'The first four lines and the last four show nearly the same. Only one half can be understood by ear.', ar: 'الأسطر الأربعة الأولى والأخيرة تعرض الشيء نفسه تقريبًا، لكن نصفًا واحدًا فقط يُفهم بالسمع.' },
    },
    { type: 'heading', text: { en: 'Put the mouse away', ar: 'ضع الفأرة جانبًا' } },
    { type: 'text', text: { en: 'Many people move with the keyboard only: Tab goes to the next link, button or field, and Enter or Space presses it. Try it on this lesson. Real `<button>` and `<a>` elements do all of this for free. A `<div>` that only looks like a button can’t be reached at all.', ar: 'كثير من الناس يتنقلون بلوحة المفاتيح فقط: ينقلك Tab إلى الرابط أو الزر أو الحقل التالي، ويضغطه Enter أو مفتاح المسافة. جرّب ذلك في هذا الدرس. عناصر `<button>` و`<a>` الحقيقية تفعل كل هذا مجانًا، أما `<div>` الذي يشبه الزر فلا يمكن الوصول إليه أصلًا.' } },
    {
      type: 'list',
      items: {
        en: ['`<a href>` **goes** somewhere: another page or another part of this one.', '`<button>` **does** something here: opens a menu, sends a form, adds to the cart.'],
        ar: ['`<a href>` **ينقلك** إلى مكان: صفحة أخرى أو جزء آخر من هذه الصفحة.', '`<button>` **يفعل** شيئًا هنا: يفتح قائمة أو يرسل نموذجًا أو يضيف إلى السلة.'],
      },
    },
    { type: 'heading', text: { en: 'Seven questions for every page', ar: 'سبعة أسئلة لكل صفحة' } },
    {
      type: 'list',
      items: {
        en: [
          'Does `<html>` name the right language?',
          'Does the page have a `<title>` and one `<h1>`?',
          'Do the headings go down one level at a time?',
          'Does every picture have an `alt`, even if it is empty?',
          'Does every field have a `<label>`?',
          'Do links make sense when read alone?',
          'Can you do everything with the keyboard?',
        ],
        ar: [
          'هل يحدد `<html>` اللغة الصحيحة؟',
          'هل للصفحة `<title>` و`<h1>` واحد؟',
          'هل تنزل العناوين مستوى واحدًا كل مرة؟',
          'هل لكل صورة `alt` حتى لو كان فارغًا؟',
          'هل لكل حقل `<label>`؟',
          'هل الروابط مفهومة حين تُقرأ وحدها؟',
          'هل يمكنك فعل كل شيء بلوحة المفاتيح؟',
        ],
      },
    },
    { type: 'text', text: { en: 'Your computer already has a screen reader: Narrator on Windows, VoiceOver on Mac and iPhone, TalkBack on Android. Try one for five minutes with your eyes closed. You will never forget an `alt` again.', ar: 'في جهازك قارئ شاشة بالفعل: Narrator في Windows وVoiceOver في Mac وiPhone وTalkBack في Android. جرّبه خمس دقائق وعيناك مغمضتان، ولن تنسى `alt` بعدها أبدًا.' } },
    { type: 'note', text: { en: 'The World Health Organization estimates that about 1 in 6 people live with a significant disability. In many countries the websites of public services, and often shops too, must work for them by law.', ar: 'تقدّر منظمة الصحة العالمية أن نحو شخص من كل 6 يعيش مع إعاقة كبيرة. وفي دول كثيرة يُلزم القانون مواقع الخدمات العامة، والمتاجر أحيانًا، بأن تناسبهم.' } },
  ],
  exercise: {
    type: 'html',
    reader: true,
    task: { en: 'This page looks fine and sounds terrible. Repair it until the screen reader makes sense.', ar: 'تبدو هذه الصفحة جيدة لكنها سيئة عند الاستماع. أصلحها إلى أن يصبح كلام قارئ الشاشة مفهومًا.' },
    starter: {
      en: '<h1>City cat home</h1>\n<h4>Meet Mishmish</h4>\n<img src="images/cat.jpg">\n<p>He is two years old. To read his story, <a href="mishmish.html">click here</a>.</p>\n\n<h2>Visit us</h2>\n<p>Your email</p>\n<input type="email" name="email">\n<div>Book a visit</div>\n',
      ar: '<h1>بيت قطط المدينة</h1>\n<h4>تعرّف على مشمش</h4>\n<img src="images/cat.jpg">\n<p>عمره سنتان. لقراءة قصته <a href="mishmish.html">اضغط هنا</a>.</p>\n\n<h2>زرنا</h2>\n<p>بريدك الإلكتروني</p>\n<input type="email" name="email">\n<div>احجز زيارة</div>\n',
    },
    solution: {
      en: '<h1>City cat home</h1>\n<h2>Meet Mishmish</h2>\n<img src="images/cat.jpg" alt="An orange cat with a white belly">\n<p>He is two years old. <a href="mishmish.html">Read the story of Mishmish</a>.</p>\n\n<h2>Visit us</h2>\n<label for="email">Your email</label>\n<input type="email" name="email" id="email">\n<button>Book a visit</button>\n',
      ar: '<h1>بيت قطط المدينة</h1>\n<h2>تعرّف على مشمش</h2>\n<img src="images/cat.jpg" alt="قط برتقالي بطنه أبيض">\n<p>عمره سنتان. <a href="mishmish.html">اقرأ قصة مشمش</a>.</p>\n\n<h2>زرنا</h2>\n<label for="email">بريدك الإلكتروني</label>\n<input type="email" name="email" id="email">\n<button>احجز زيارة</button>\n',
    },
    checks: [
      { label: { en: 'The headings don’t skip a level', ar: 'العناوين لا تتخطى أي مستوى' }, test: (doc) => {
        const found = levels(doc);
        return found.length >= 3 && found[0] === 1 && found.every((level, i) => i === 0 || level <= found[i - 1] + 1);
      } },
      { label: { en: 'The picture has a description', ar: 'للصورة وصف' }, test: (doc) => all(doc, 'img').length > 0 && all(doc, 'img').every(isDescribed) },
      { label: { en: 'The link says where it goes', ar: 'الرابط يقول إلى أين يذهب' }, test: (doc) => all(doc, 'a[href]').length > 0 && all(doc, 'a[href]').every((link) => words(link) !== '' && !isVague(words(link))) },
      { label: { en: 'The email field has a `<label>`', ar: 'لحقل البريد `<label>`' }, test: (doc) => all(doc, 'input').length > 0 && all(doc, 'input').every((field) => fieldName(field) !== '') },
      { label: { en: '"Book a visit" is a real button', ar: '«احجز زيارة» زر حقيقي' }, test: (doc) => all(doc, 'button').some((button) => isFilled(button)) },
    ],
  },
  quiz: [
    {
      text: { en: 'A menu opens when you click a picture of three lines. Which element should it be?', ar: 'تُفتح قائمة عند الضغط على رمز من ثلاثة خطوط. أي عنصر يجب أن يكون؟' },
      options: [
        { text: { en: '`<div>`, and color it with CSS', ar: '`<div>` مع تلوينه بـ CSS' }, why: { en: 'The keyboard can’t reach it, and a screen reader doesn’t say that it can be pressed.', ar: 'لا تصل إليه لوحة المفاتيح، ولا يقول قارئ الشاشة إنه قابل للضغط.' } },
        { text: { en: '`<button>`, with a name such as "Menu"', ar: '`<button>` مع اسم مثل «القائمة»' }, correct: true, why: { en: 'Right. It does something on this page, and the name tells a listener what.', ar: 'صحيح. يفعل شيئًا في هذه الصفحة، والاسم يخبر المستمع ما هو.' } },
        { text: { en: '`<a>`', ar: '`<a>`' }, why: { en: 'A link goes somewhere. This one stays here and does something.', ar: 'الرابط ينقلك إلى مكان، وهذا يبقى هنا ويفعل شيئًا.' } },
      ],
    },
    {
      text: { en: 'A thin wavy line separates two parts of the page. What is its `alt`?', ar: 'خط متموج رفيع يفصل بين جزأين من الصفحة. ما `alt` المناسب له؟' },
      options: [
        { text: { en: '`alt=""`', ar: '`alt=""`' }, correct: true, why: { en: 'Right. It is decoration, so screen readers may skip it.', ar: 'صحيح. إنه زينة، فيمكن لقارئ الشاشة أن يتخطاه.' } },
        { text: { en: '`alt="wavy blue line, 2 pixels"`', ar: '`alt="خط أزرق متموج"`' }, why: { en: 'Would you mention it on the phone? It only takes the listener’s time.', ar: 'هل كنت ستذكره في الهاتف؟ إنه يضيّع وقت المستمع فقط.' } },
        { text: { en: 'Leave `alt` out', ar: 'أحذف `alt`' }, why: { en: 'Then some screen readers say the file name instead.', ar: 'عندها تنطق بعض القارئات اسم الملف بدلًا منه.' } },
      ],
    },
    {
      text: { en: 'What is the quickest useful test you can do yourself?', ar: 'ما أسرع اختبار مفيد يمكنك إجراؤه بنفسك؟' },
      options: [
        { text: { en: 'Ask whether the page looks modern', ar: 'أسأل هل تبدو الصفحة عصرية' }, why: { en: 'Looks say nothing about who can use it.', ar: 'الشكل لا يخبرك بمن يستطيع استخدامها.' } },
        { text: { en: 'Count the lines of code', ar: 'أعدّ أسطر الشيفرة' }, why: { en: 'Short pages can be hard to use too.', ar: 'الصفحات القصيرة قد تكون صعبة الاستخدام أيضًا.' } },
        { text: { en: 'Use the page with only the keyboard', ar: 'أستخدم الصفحة بلوحة المفاتيح فقط' }, correct: true, why: { en: 'Right. It takes a minute and finds the worst problems.', ar: 'صحيح. يستغرق دقيقة ويكشف أسوأ المشكلات.' } },
      ],
    },
  ],
  reading: [
    { title: 'HTML: A good basis for accessibility', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML', note: { en: 'Good and bad examples side by side. In English.', ar: 'أمثلة جيدة وسيئة جنبًا إلى جنب. بالإنجليزية.' } },
    { title: 'Easy Checks', source: 'W3C', url: 'https://www.w3.org/WAI/test-evaluate/preliminary/', note: { en: 'Test any website in a few minutes. In English.', ar: 'اختبر أي موقع في دقائق. بالإنجليزية.' } },
    { title: 'العناوين والأقسام', source: 'web.dev', url: 'https://web.dev/learn/html/headings-and-sections?hl=ar', note: { en: 'Why headings and regions help listeners. In Arabic.', ar: 'لماذا تساعد العناوين والمناطق المستمعين. بالعربية.' } },
  ],
} satisfies Lesson;
