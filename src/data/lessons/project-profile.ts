import { all, isDescribed, isFilled } from '../../html/checks';
import type { Lesson } from '../types';

export default {
  minutes: 45,
  intro: {
    en: 'This is your page. It starts here with plain HTML, gets its design in the CSS stage, and ends up on the internet later on this map. At the end of the lesson you take it home as a file.',
    ar: 'هذه صفحتك أنت. تبدأ هنا بـ HTML بسيطة، وتأخذ تصميمها في مرحلة CSS، ثم تصل إلى الإنترنت لاحقًا على هذه الخريطة. وفي نهاية الدرس تأخذها معك في ملف.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Decide what to say', ar: 'قرّر ماذا تقول' } },
    { type: 'text', text: { en: 'Take a piece of paper before you touch the keyboard. Who will read this page: a friend, a teacher, someone who might hire you? Write down three things that this person should know about you.', ar: 'خذ ورقة قبل أن تلمس لوحة المفاتيح. من سيقرأ هذه الصفحة: صديق أم معلم أم شخص قد يوظفك؟ اكتب ثلاثة أشياء يجب أن يعرفها هذا الشخص عنك.' } },
    {
      type: 'list',
      items: {
        en: ['**Who you are**, in one sentence.', '**What you are learning or making.** This course counts.', '**What you like**, so that people remember you.', '**How to reach you.**'],
        ar: ['**من أنت** في جملة واحدة.', '**ماذا تتعلم أو تصنع.** وهذه الدورة تُحسب.', '**ماذا تحب** ليتذكرك الناس.', '**كيف يتواصلون معك.**'],
      },
    },
    { type: 'heading', text: { en: 'Draw boxes, then write the outline', ar: 'ارسم مربعات ثم اكتب المخطط' } },
    { type: 'text', text: { en: 'Draw the page as a few boxes and write the element next to each one. Then type the skeleton first and the text last. That way you never lose track of what is open and what is closed.', ar: 'ارسم الصفحة كمربعات قليلة واكتب بجانب كل مربع اسم العنصر. ثم اكتب الهيكل أولًا والنص أخيرًا. هكذا لا تفقد أثر ما هو مفتوح وما هو مغلق.' } },
    { type: 'code', language: 'markup', code: '<body>\n  <header> name and links </header>\n  <main>\n    <h1> … </h1>\n    <section> about me </section>\n    <section> what I like </section>\n  </main>\n  <footer> how to reach me </footer>\n</body>' },
    { type: 'heading', text: { en: 'Think before you publish yourself', ar: 'فكّر قبل أن تنشر عن نفسك' } },
    { type: 'text', text: { en: 'A page on the internet can be read and copied by anyone. Leave out your home address, your phone number, your school timetable and photos of people who didn’t agree. An email address that you use only for this page is a good idea.', ar: 'أي شخص يستطيع قراءة صفحة على الإنترنت ونسخها. لا تضع عنوان بيتك ولا رقم هاتفك ولا جدول دراستك ولا صور أشخاص لم يوافقوا. ومن الجيد أن تخصص بريدًا لهذه الصفحة فقط.' } },
    { type: 'heading', text: { en: 'From here to your computer', ar: 'من هنا إلى حاسوبك' } },
    {
      type: 'list',
      items: {
        en: [
          'When every check is done, a button appears that saves your page as `index.html`.',
          'Put it in the folder `my-first-site` that you made in the "Your tools" stage.',
          'Make a folder `images` next to it, and put a photo in it with the name you used in `src`. The drawing you see here exists only in this lesson.',
          'Double-click `index.html`, and your browser opens it. Edit it in VS Code, save, and reload the page.',
        ],
        ar: [
          'حين تكتمل كل الفحوص يظهر زر يحفظ صفحتك باسم `index.html`.',
          'ضعها في المجلد `my-first-site` الذي أنشأته في مرحلة «أدواتك».',
          'أنشئ بجانبها مجلد `images` وضع فيه صورة بالاسم الذي كتبته في `src`. فالرسمة التي تراها هنا موجودة في هذا الدرس فقط.',
          'انقر نقرًا مزدوجًا على `index.html` فيفتحها متصفحك. عدّلها في VS Code واحفظ ثم أعد تحميل الصفحة.',
        ],
      },
    },
    { type: 'note', text: { en: 'It will look plain, black on white. That is right. Good structure first, good looks next.', ar: 'ستبدو بسيطة، أسود على أبيض. هذا صحيح. البنية الجيدة أولًا ثم الشكل الجميل.' } },
  ],
  exercise: {
    type: 'html',
    reader: true,
    save: true,
    task: { en: 'Build your personal page. The picture `images/me.jpg` is ready for you. Write about yourself or about somebody you invent.', ar: 'ابنِ صفحتك الشخصية. الصورة `images/me.jpg` جاهزة لك. اكتب عن نفسك أو عن شخصية من خيالك.' },
    starter: {
      en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>...</title>\n  </head>\n  <body>\n\n  </body>\n</html>\n',
      ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>...</title>\n  </head>\n  <body>\n\n  </body>\n</html>\n',
    },
    solution: {
      en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Omar, future developer</title>\n  </head>\n  <body>\n    <header>\n      <nav>\n        <a href="#about">About me</a>\n        <a href="#likes">What I like</a>\n      </nav>\n    </header>\n    <main>\n      <h1>Omar Adel</h1>\n      <img src="images/me.jpg" alt="Omar smiling, in an orange shirt" width="200">\n      <section id="about">\n        <h2>About me</h2>\n        <p>I study computer science and build small games.</p>\n      </section>\n      <section id="likes">\n        <h2>What I like</h2>\n        <ul>\n          <li>Chess</li>\n          <li>Swimming</li>\n          <li>Old radios</li>\n        </ul>\n      </section>\n    </main>\n    <footer>\n      <p><a href="mailto:omar@example.com">Write to Omar</a></p>\n    </footer>\n  </body>\n</html>',
      ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>عمر، مطور المستقبل</title>\n  </head>\n  <body>\n    <header>\n      <nav>\n        <a href="#about">نبذة عني</a>\n        <a href="#likes">ما أحب</a>\n      </nav>\n    </header>\n    <main>\n      <h1>عمر عادل</h1>\n      <img src="images/me.jpg" alt="عمر مبتسمًا بقميص برتقالي" width="200">\n      <section id="about">\n        <h2>نبذة عني</h2>\n        <p>أدرس علوم الحاسوب وأصنع ألعابًا صغيرة.</p>\n      </section>\n      <section id="likes">\n        <h2>ما أحب</h2>\n        <ul>\n          <li>الشطرنج</li>\n          <li>السباحة</li>\n          <li>أجهزة الراديو القديمة</li>\n        </ul>\n      </section>\n    </main>\n    <footer>\n      <p><a href="mailto:omar@example.com">اكتب إلى عمر</a></p>\n    </footer>\n  </body>\n</html>',
    },
    checks: [
      { label: { en: 'A `<title>` of your own, and the language in `lang`', ar: '`<title>` من كتابتك، واللغة في `lang`' }, test: (doc) => isFilled(doc.querySelector('head > title')) && Boolean(doc.documentElement.lang) },
      { label: { en: '`<header>`, `<main>` and `<footer>`', ar: '`<header>` و`<main>` و`<footer>`' }, test: (doc) => ['header', 'main', 'footer'].every((name) => all(doc, `body > ${name}`).length === 1) },
      { label: { en: 'One `<h1>` with a name', ar: '`<h1>` واحد فيه اسم' }, test: (doc) => all(doc, 'h1').length === 1 && isFilled(doc.querySelector('h1')) },
      { label: { en: 'A picture with a description', ar: 'صورة لها وصف' }, test: (doc) => all(doc, 'img[src]').length > 0 && all(doc, 'img').every(isDescribed) },
      { label: { en: 'Two sections, each with an `<h2>`', ar: 'قسمان لكل منهما `<h2>`' }, test: (doc) => all(doc, 'main section').filter((section) => isFilled(section.querySelector('h2'))).length >= 2 },
      { label: { en: 'A paragraph about you and a list of at least three things', ar: 'فقرة عنك وقائمة من ثلاثة أشياء على الأقل' }, test: (doc) => all(doc, 'main p').some((text) => isFilled(text, 15)) && all(doc, 'main ul, main ol').some((list) => all(list, ':scope > li').filter((item) => isFilled(item)).length >= 3) },
      { label: { en: 'A link in the footer to reach you', ar: 'رابط في التذييل للتواصل معك' }, test: (doc) => all(doc, 'footer a[href]').some((link) => /^(mailto:\S+@\S+|https:\/\/\S+)/.test(link.getAttribute('href') ?? '') && isFilled(link)) },
    ],
  },
  quiz: [
    {
      text: { en: 'What do you type first?', ar: 'ماذا تكتب أولًا؟' },
      options: [
        { text: { en: 'All of the text, then the tags around it', ar: 'كل النص، ثم الوسوم حوله' }, why: { en: 'It can work, but you easily lose track of what is open.', ar: 'قد ينجح، لكنك تفقد بسهولة أثر ما هو مفتوح.' } },
        { text: { en: 'The skeleton: the regions, opened and closed', ar: 'الهيكل: المناطق مفتوحة ومغلقة' }, correct: true, why: { en: 'Right. Then you fill in one part at a time.', ar: 'صحيح. ثم تملأ جزءًا بعد جزء.' } },
        { text: { en: 'The colors', ar: 'الألوان' }, why: { en: 'They come with CSS, in the next stage.', ar: 'تأتي مع CSS في المرحلة التالية.' } },
      ],
    },
    {
      text: { en: 'Which one is safe to put on a public page?', ar: 'ما الذي يمكنك وضعه بأمان في صفحة عامة؟' },
      options: [
        { text: { en: 'What you are learning at the moment', ar: 'ما تتعلمه الآن' }, correct: true, why: { en: 'Right, and it interests people who might work with you.', ar: 'صحيح، وهو يهم من قد يعملون معك.' } },
        { text: { en: 'Your home address', ar: 'عنوان بيتك' }, why: { en: 'Strangers don’t need it, and you can’t take it back.', ar: 'الغرباء لا يحتاجون إليه، ولا يمكنك استرجاعه بعد نشره.' } },
        { text: { en: 'A photo of your class', ar: 'صورة لزملاء صفك' }, why: { en: 'Everyone in the photo has to agree first.', ar: 'يجب أن يوافق كل من في الصورة أولًا.' } },
      ],
    },
    {
      text: { en: 'Your page works here, but on your computer the picture is missing. Why?', ar: 'تعمل صفحتك هنا، لكن الصورة ناقصة على حاسوبك. لماذا؟' },
      options: [
        { text: { en: 'HTML files can’t show pictures', ar: 'ملفات HTML لا تعرض الصور' }, why: { en: 'They can. They only need to find them.', ar: 'تعرضها، لكنها تحتاج إلى أن تجدها.' } },
        { text: { en: 'The browser is too old', ar: 'المتصفح قديم جدًا' }, why: { en: 'Browsers have shown pictures for about 30 years.', ar: 'تعرض المتصفحات الصور منذ نحو 30 سنة.' } },
        { text: { en: 'There is no file at the path in `src`', ar: 'لا يوجد ملف في المسار المكتوب في `src`' }, correct: true, why: { en: 'Right. Put a photo at `images/me.jpg`, next to your page.', ar: 'صحيح. ضع صورة في `images/me.jpg` بجانب صفحتك.' } },
      ],
    },
  ],
  reading: [
    { title: 'Structuring a page of content', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_a_page_of_content', note: { en: 'One more page to build, as a challenge. In English.', ar: 'صفحة أخرى تبنيها كتحدٍّ. بالإنجليزية.' } },
    { title: 'Debugging HTML', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML', note: { en: 'How to find the tag you forgot to close. In English.', ar: 'كيف تجد الوسم الذي نسيت إغلاقه. بالإنجليزية.' } },
  ],
} satisfies Lesson;
