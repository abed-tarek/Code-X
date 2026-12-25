import { all, isFilled } from '../../html/checks';
import type { Lesson } from '../types';

export default {
  minutes: 25,
  intro: {
    en: 'So far you wrote pieces of a page. Today you write a whole document, from its very first line, and give each part of it a name that computers understand.',
    ar: 'كتبت حتى الآن أجزاء من صفحة. اليوم تكتب مستندًا كاملًا من سطره الأول، وتعطي كل جزء منه اسمًا يفهمه الحاسوب.',
  },
  blocks: [
    { type: 'heading', text: { en: 'The frame around every page', ar: 'الإطار المحيط بكل صفحة' } },
    { type: 'text', text: { en: 'Every HTML file starts with the same few lines. Try it: change the title and look at the tab above the page.', ar: 'يبدأ كل ملف HTML بالأسطر القليلة نفسها. جرّب: غيّر العنوان وانظر إلى علامة التبويب فوق الصفحة.' } },
    {
      type: 'page',
      code: {
        en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Nile Bakery</title>\n  </head>\n  <body>\n    <h1>Fresh bread every day</h1>\n  </body>\n</html>',
        ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>مخبز النيل</title>\n  </head>\n  <body>\n    <h1>خبز طازج كل يوم</h1>\n  </body>\n</html>',
      },
      caption: { en: 'Now try `lang="ar" dir="rtl"` in the second line. An Arabic page needs both.', ar: 'احذف `dir="rtl"` من السطر الثاني. إلى أي جهة تذهب الكلمات؟' },
    },
    {
      type: 'list',
      items: {
        en: [
          '`<!DOCTYPE html>` says: this is modern HTML.',
          '`lang` names the language. Screen readers choose the right voice with it. `dir="rtl"` turns the page from right to left.',
          '`<head>` holds facts **about** the page. Visitors don’t see it on the page itself.',
          '`charset="utf-8"` makes sure that Arabic letters and emoji arrive correctly.',
          '`viewport` makes the page fit a phone instead of shrinking it.',
          '`<title>` is the name in the browser tab and in search results.',
          '`<body>` holds everything people see.',
        ],
        ar: [
          '`<!DOCTYPE html>` تقول: هذه HTML حديثة.',
          '`lang` تحدد اللغة، وبها يختار قارئ الشاشة الصوت المناسب. و`dir="rtl"` تجعل الصفحة من اليمين إلى اليسار.',
          '`<head>` يحمل معلومات **عن** الصفحة، ولا يراها الزائر في الصفحة نفسها.',
          '`charset="utf-8"` تضمن وصول الحروف العربية والرموز التعبيرية سليمة.',
          '`viewport` تجعل الصفحة تناسب الهاتف بدل أن تصغّرها.',
          '`<title>` هو الاسم في علامة تبويب المتصفح وفي نتائج البحث.',
          '`<body>` يحمل كل ما يراه الناس.',
        ],
      },
    },
    { type: 'note', text: { en: 'Nobody types this from memory. In VS Code, open an empty `.html` file, type `!` and press Tab.', ar: 'لا أحد يكتب هذا من ذاكرته. في VS Code افتح ملف `.html` فارغًا واكتب `!` ثم اضغط Tab.' } },
    { type: 'heading', text: { en: 'The regions of a page', ar: 'مناطق الصفحة' } },
    { type: 'text', text: { en: 'Look at a few websites and you will see the same plan again and again. HTML has a name for each region. Click them.', ar: 'انظر إلى بعض المواقع وستجد المخطط نفسه مرة بعد مرة. وفي HTML اسم لكل منطقة. اضغط عليها.' } },
    { type: 'figure', figure: 'regions' },
    { type: 'heading', text: { en: 'Why not just use a div?', ar: 'لماذا لا نستخدم div فقط؟' } },
    {
      type: 'text',
      text: {
        en: '`<div>` is a box without any meaning. A page made only of them looks the same on the screen, so why care? Because of everyone who doesn’t look at the screen. A screen reader can jump to `<main>`, a search engine sees what is important, and the next programmer finds their way. Use a `<div>` when no other element fits, mostly to help CSS.',
        ar: '`<div>` صندوق بلا أي معنى. والصفحة المبنية منه وحده تبدو كما هي على الشاشة، فلماذا نهتم؟ بسبب كل من لا ينظر إلى الشاشة. فقارئ الشاشة يستطيع القفز إلى `<main>`، ومحرك البحث يرى المهم، والمبرمج التالي يعرف طريقه. استخدم `<div>` حين لا يناسبك عنصر آخر، وغالبًا لمساعدة CSS.',
      },
    },
    { type: 'heading', text: { en: 'Headings are the table of contents', ar: 'العناوين هي فهرس المحتويات' } },
    { type: 'text', text: { en: 'One `<h1>` for the page, an `<h2>` for each topic, and an `<h3>` for a part of a topic. Don’t skip a level on the way down. Read only the headings of your page: they should tell the whole story.', ar: 'عنوان `<h1>` واحد للصفحة، و`<h2>` لكل موضوع، و`<h3>` لجزء من موضوع. لا تتخطَّ مستوى وأنت تنزل. اقرأ عناوين صفحتك وحدها: يجب أن تحكي القصة كلها.' } },
  ],
  exercise: {
    type: 'html',
    reader: true,
    task: { en: 'This bakery page is made of nothing but `<div>`. Give every part the element it deserves, and give the page a title.', ar: 'صفحة المخبز هذه مبنية من `<div>` وحده. أعطِ كل جزء العنصر الذي يستحقه، وأعطِ الصفحة عنوانًا.' },
    starter: {
      en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title></title>\n  </head>\n  <body>\n    <div>\n      <p>Nile Bakery</p>\n      <div>\n        <a href="index.html">Home</a>\n        <a href="contact.html">Contact</a>\n      </div>\n    </div>\n\n    <div>\n      <h1>Our bread</h1>\n      <div>\n        <h2>Fresh today</h2>\n        <p>Olive bread and sourdough.</p>\n      </div>\n    </div>\n\n    <div>\n      <p>Open every day from 8:00</p>\n    </div>\n  </body>\n</html>',
      ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <title></title>\n  </head>\n  <body>\n    <div>\n      <p>مخبز النيل</p>\n      <div>\n        <a href="index.html">الرئيسية</a>\n        <a href="contact.html">تواصل</a>\n      </div>\n    </div>\n\n    <div>\n      <h1>خبزنا</h1>\n      <div>\n        <h2>طازج اليوم</h2>\n        <p>خبز الزيتون وخبز العجين المخمر.</p>\n      </div>\n    </div>\n\n    <div>\n      <p>مفتوح كل يوم من 8:00</p>\n    </div>\n  </body>\n</html>',
    },
    solution: {
      en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>Nile Bakery</title>\n  </head>\n  <body>\n    <header>\n      <p>Nile Bakery</p>\n      <nav>\n        <a href="index.html">Home</a>\n        <a href="contact.html">Contact</a>\n      </nav>\n    </header>\n\n    <main>\n      <h1>Our bread</h1>\n      <section>\n        <h2>Fresh today</h2>\n        <p>Olive bread and sourdough.</p>\n      </section>\n    </main>\n\n    <footer>\n      <p>Open every day from 8:00</p>\n    </footer>\n  </body>\n</html>',
      ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <title>مخبز النيل</title>\n  </head>\n  <body>\n    <header>\n      <p>مخبز النيل</p>\n      <nav>\n        <a href="index.html">الرئيسية</a>\n        <a href="contact.html">تواصل</a>\n      </nav>\n    </header>\n\n    <main>\n      <h1>خبزنا</h1>\n      <section>\n        <h2>طازج اليوم</h2>\n        <p>خبز الزيتون وخبز العجين المخمر.</p>\n      </section>\n    </main>\n\n    <footer>\n      <p>مفتوح كل يوم من 8:00</p>\n    </footer>\n  </body>\n</html>',
    },
    checks: [
      { label: { en: 'The page has a `<title>`', ar: 'للصفحة `<title>`' }, test: (doc) => isFilled(doc.querySelector('head > title')) },
      { label: { en: 'The top is a `<header>`, with the links in a `<nav>`', ar: 'الأعلى `<header>` والروابط داخل `<nav>`' }, test: (doc) => all(doc, 'body > header').length === 1 && all(doc, 'nav a').length >= 2 },
      { label: { en: 'One `<main>` with the `<h1>` inside', ar: '`<main>` واحد وبداخله `<h1>`' }, test: (doc) => all(doc, 'main').length === 1 && all(doc, 'main h1').length === 1 && all(doc, 'h1').length === 1 },
      { label: { en: '"Fresh today" is a `<section>` with its heading', ar: '«طازج اليوم» داخل `<section>` مع عنوانه' }, test: (doc) => all(doc, 'main section h2, main article h2').some((heading) => isFilled(heading)) },
      { label: { en: 'The end is a `<footer>`, outside `<main>`', ar: 'النهاية `<footer>` خارج `<main>`' }, test: (doc) => all(doc, 'body > footer').length === 1 && isFilled(doc.querySelector('body > footer')) },
      { label: { en: 'No `<div>` is left', ar: 'لم يبقَ أي `<div>`' }, test: (doc) => all(doc, 'div').length === 0 && doc.body.children.length > 0 },
    ],
  },
  quiz: [
    {
      text: { en: 'Where do people see the text of `<title>`?', ar: 'أين يرى الناس نص `<title>`؟' },
      options: [
        { text: { en: 'In the browser tab', ar: 'في علامة تبويب المتصفح' }, correct: true, why: { en: 'Right, and in search results and bookmarks.', ar: 'صحيح، وفي نتائج البحث والمفضلة أيضًا.' } },
        { text: { en: 'At the top of the page, in large letters', ar: 'أعلى الصفحة بحروف كبيرة' }, why: { en: 'That is the `<h1>`, which belongs in the `<body>`.', ar: 'ذلك هو `<h1>` ومكانه في `<body>`.' } },
        { text: { en: 'Nowhere', ar: 'لا يرونه' }, why: { en: 'It isn’t on the page, but look a little higher.', ar: 'ليس في الصفحة، لكن انظر إلى الأعلى قليلًا.' } },
      ],
    },
    {
      text: { en: 'How many `<main>` elements should people find on a page?', ar: 'كم عنصر `<main>` يجب أن يكون في الصفحة؟' },
      options: [
        { text: { en: 'One for each section', ar: 'واحد لكل قسم' }, why: { en: 'Sections have `<section>`. If everything is the main thing, nothing is.', ar: 'للأقسام `<section>`. وإذا كان كل شيء رئيسيًا فلا شيء رئيسي.' } },
        { text: { en: 'None. It is only for large sites', ar: 'لا شيء، فهو للمواقع الكبيرة فقط' }, why: { en: 'A small page also has something it is about.', ar: 'للصفحة الصغيرة أيضًا موضوع.' } },
        { text: { en: 'One', ar: 'واحد' }, correct: true, why: { en: 'Right. It holds what this page is about.', ar: 'صحيح. يحمل موضوع هذه الصفحة.' } },
      ],
    },
    {
      text: { en: 'An Arabic page shows its text on the left side. What is missing?', ar: 'صفحة عربية يظهر نصها في الجهة اليسرى. ما الناقص؟' },
      options: [
        { text: { en: '`charset="utf-8"`', ar: '`charset="utf-8"`' }, why: { en: 'Without that, the letters themselves would look like nonsense.', ar: 'بدونها تظهر الحروف نفسها كرموز غير مفهومة.' } },
        { text: { en: '`dir="rtl"`', ar: '`dir="rtl"`' }, correct: true, why: { en: 'Right. `lang` names the language, but only `dir` turns the page.', ar: 'صحيح. `lang` تسمّي اللغة، لكن `dir` وحدها تقلب اتجاه الصفحة.' } },
        { text: { en: 'A `<div>` around the text', ar: '`<div>` حول النص' }, why: { en: 'A box has no direction of its own.', ar: 'الصندوق ليس له اتجاه خاص به.' } },
      ],
    },
  ],
  reading: [
    { title: 'بنية المستند', source: 'web.dev', url: 'https://web.dev/learn/html/document-structure?hl=ar', note: { en: 'Everything about the frame around a page. In Arabic.', ar: 'كل شيء عن الإطار المحيط بالصفحة، بالعربية.' } },
    { title: 'العناوين والأقسام', source: 'web.dev', url: 'https://web.dev/learn/html/headings-and-sections?hl=ar', note: { en: 'Regions and headings with examples. In Arabic.', ar: 'المناطق والعناوين مع أمثلة، بالعربية.' } },
    { title: 'Structuring documents', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents', note: { en: 'How to plan the structure of a site. In English.', ar: 'كيف تخطط بنية موقع. بالإنجليزية.' } },
  ],
} satisfies Lesson;
