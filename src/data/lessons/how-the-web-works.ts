import type { Lesson } from '../types';

export default {
  minutes: 15,
  intro: {
    en: 'You type an address, press Enter, and a page appears. In this lesson you will follow that request across the internet and back.',
    ar: 'تكتب عنوانًا وتضغط Enter فتظهر الصفحة. في هذا الدرس ستتبع ذلك الطلب عبر الإنترنت ذهابًا وإيابًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Two computers talking', ar: 'حاسوبان يتحدثان' } },
    {
      type: 'text',
      text: {
        en: 'The web is a conversation between two kinds of computers. The **client** is the one in front of you: your phone or laptop, running a browser such as Chrome or Safari. The **server** is a computer somewhere else that keeps the website and waits for questions.',
        ar: 'الويب محادثة بين نوعين من الحواسيب. **العميل** هو الجهاز الذي أمامك: هاتفك أو حاسوبك، وعليه متصفح مثل Chrome أو Safari. و**الخادم** حاسوب في مكان آخر يحتفظ بالموقع وينتظر الأسئلة.',
      },
    },
    {
      type: 'text',
      text: {
        en: 'The client asks with a **request**: "please send me this page". The server answers with a **response**: the page itself, or a message that says what went wrong.',
        ar: 'يسأل العميل عن طريق **طلب** (request): «أرسل لي هذه الصفحة من فضلك». ويجيب الخادم بـ**استجابة** (response): الصفحة نفسها أو رسالة تشرح المشكلة.',
      },
    },
    { type: 'heading', text: { en: 'Follow one request', ar: 'اتبع طلبًا واحدًا' } },
    {
      type: 'text',
      text: { en: 'Move through the journey step by step. In real life all of it usually takes less than a second.', ar: 'تنقّل في الرحلة خطوة بخطوة. في الواقع تستغرق كلها عادة أقل من ثانية.' },
    },
    { type: 'figure', figure: 'request' },
    { type: 'heading', text: { en: 'Reading an address', ar: 'قراءة العنوان' } },
    {
      type: 'text',
      text: { en: 'A web address is called a **URL**. Each part answers a question:', ar: 'يسمى عنوان الويب **URL**. وكل جزء فيه يجيب عن سؤال:' },
    },
    { type: 'code', language: 'javascript', code: 'https://www.example.com/books/history' },
    {
      type: 'list',
      items: {
        en: [
          '`https` says how to talk. The `s` means the conversation is encrypted, so others can’t read it on the way.',
          '`www.example.com` says who to talk to. This is the **domain name**.',
          '`/books/history` says which page you want from that server. This is the **path**.',
        ],
        ar: [
          '`https` تحدد طريقة التحدث. والحرف `s` يعني أن المحادثة مشفرة، فلا يستطيع الآخرون قراءتها في الطريق.',
          '`www.example.com` يحدد مع من نتحدث. وهذا هو **اسم النطاق**.',
          '`/books/history` يحدد الصفحة التي تريدها من ذلك الخادم. وهذا هو **المسار**.',
        ],
      },
    },
    { type: 'heading', text: { en: 'What comes back', ar: 'ما الذي يعود إلينا' } },
    {
      type: 'text',
      text: { en: 'The server usually sends three kinds of files. The browser puts them together into the page you see.', ar: 'يرسل الخادم عادة ثلاثة أنواع من الملفات، ويجمعها المتصفح في الصفحة التي تراها.' },
    },
    {
      type: 'list',
      items: {
        en: ['**HTML** holds the content: headings, text, images and links.', '**CSS** holds the look: colors, fonts and layout.', '**JavaScript** holds the behavior: what happens when you click.'],
        ar: ['**HTML** يحمل المحتوى: العناوين والنصوص والصور والروابط.', '**CSS** يحمل الشكل: الألوان والخطوط والتخطيط.', '**JavaScript** يحمل السلوك: ما يحدث عند النقر.'],
      },
    },
    {
      type: 'note',
      text: {
        en: 'Try it now: on a computer, open any website, right-click the page and choose "View page source". What you see is the HTML the server sent.',
        ar: 'جرّب الآن: على الحاسوب افتح أي موقع، وانقر بالزر الأيمن على الصفحة، واختر «عرض مصدر الصفحة». ما تراه هو HTML الذي أرسله الخادم.',
      },
    },
    { type: 'heading', text: { en: 'When something goes wrong', ar: 'حين يحدث خطأ' } },
    {
      type: 'text',
      text: {
        en: 'Every response carries a number, the **status code**. `200` means everything went well. `404` means the server has no such page. `500` means the server itself had a problem.',
        ar: 'تحمل كل استجابة رقمًا يسمى **رمز الحالة**. `200` يعني أن كل شيء تم بنجاح. و`404` يعني أن الخادم لا يملك هذه الصفحة. و`500` يعني أن المشكلة في الخادم نفسه.',
      },
    },
  ],
  exercise: {
    type: 'order',
    task: { en: 'Put the journey of a web page in order, from the first key you press to the finished page.', ar: 'رتّب رحلة صفحة الويب من أول زر تضغطه حتى تكتمل الصفحة.' },
    steps: [
      { en: 'You type an address and press Enter', ar: 'تكتب العنوان وتضغط Enter' },
      { en: 'DNS turns the domain name into a number address', ar: 'يحوّل DNS اسم النطاق إلى عنوان رقمي' },
      { en: 'The browser sends a request to the server', ar: 'يرسل المتصفح طلبًا إلى الخادم' },
      { en: 'The server sends back a response with HTML', ar: 'يعيد الخادم استجابة فيها HTML' },
      { en: 'The browser draws the page on your screen', ar: 'يرسم المتصفح الصفحة على شاشتك' },
    ],
  },
  quiz: [
    {
      text: { en: 'You open a news site on your phone. What is your phone in this conversation?', ar: 'فتحت موقع أخبار على هاتفك. ما دور هاتفك في هذه المحادثة؟' },
      options: [
        { text: { en: 'The client', ar: 'العميل' }, correct: true, why: { en: 'Right. It asks for the page.', ar: 'صحيح. هو الذي يطلب الصفحة.' } },
        { text: { en: 'The server', ar: 'الخادم' }, why: { en: 'The server is the computer that keeps the news site and answers.', ar: 'الخادم هو الحاسوب الذي يحتفظ بموقع الأخبار ويجيب.' } },
        { text: { en: 'The domain name', ar: 'اسم النطاق' }, why: { en: 'The domain name is the site’s address, not a device.', ar: 'اسم النطاق هو عنوان الموقع وليس جهازًا.' } },
      ],
    },
    {
      text: { en: 'What does DNS do?', ar: 'ماذا يفعل DNS؟' },
      options: [
        { text: { en: 'It draws the page', ar: 'يرسم الصفحة' }, why: { en: 'The browser draws the page.', ar: 'المتصفح هو الذي يرسم الصفحة.' } },
        { text: { en: 'It finds the number address that belongs to a name', ar: 'يجد العنوان الرقمي الذي يخص الاسم' }, correct: true, why: { en: 'Right. It works like a phone book for the internet.', ar: 'صحيح. يعمل مثل دليل هاتف للإنترنت.' } },
        { text: { en: 'It encrypts the conversation', ar: 'يشفّر المحادثة' }, why: { en: 'That is the job of HTTPS.', ar: 'هذه مهمة HTTPS.' } },
      ],
    },
    {
      text: { en: 'A page shows "404". What happened?', ar: 'ظهر الرقم 404 في الصفحة. ماذا حدث؟' },
      options: [
        { text: { en: 'Your internet is off', ar: 'الإنترنت لديك مقطوع' }, why: { en: 'If it were off, no server could answer you at all.', ar: 'لو كان مقطوعًا لما أجابك أي خادم أصلًا.' } },
        { text: { en: 'The server crashed', ar: 'تعطل الخادم' }, why: { en: 'A problem inside the server is usually 500.', ar: 'مشكلة الخادم الداخلية رقمها عادة 500.' } },
        { text: { en: 'The server answered, but it has no page at that path', ar: 'أجاب الخادم لكن لا توجد صفحة في هذا المسار' }, correct: true, why: { en: 'Right. Often the address was typed wrong or the page was moved.', ar: 'صحيح. غالبًا كُتب العنوان خطأ أو نُقلت الصفحة.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'How the web works',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      note: { en: 'The same journey with more technical detail. In English.', ar: 'الرحلة نفسها بتفاصيل تقنية أكثر. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
