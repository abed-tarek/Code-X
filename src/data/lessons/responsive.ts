import { columns, px } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 27,
  intro: {
    en: 'More than half of all visits to websites come from phones. The same page has to work on a small screen in one hand and on a large one on a desk. You don’t build two pages. You build one that adapts.',
    ar: 'أكثر من نصف زيارات المواقع تأتي من الهواتف. يجب أن تعمل الصفحة نفسها على شاشة صغيرة في اليد وعلى شاشة كبيرة فوق المكتب. لا تبني صفحتين، بل صفحة واحدة تتكيف.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Pages are born flexible', ar: 'الصفحات مرنة بطبيعتها' } },
    { type: 'text', text: { en: 'Plain HTML already fits every screen. It is our CSS that breaks it, usually with a fixed width. Pull the slider to the left and watch what happens to the box:', ar: 'تناسب HTML البسيطة كل الشاشات من البداية. CSS هي التي تفسد ذلك، غالبًا بعرض ثابت. حرّك الشريط إلى اليسار وراقب ما يحدث للصندوق:' } },
    {
      type: 'style',
      sizes: true,
      html: { en: '<div class="news">\n  <h2>Open on Friday</h2>\n  <p>This week we also bake on Friday, from nine to noon.</p>\n</div>', ar: '<div class="news">\n  <h2>مفتوح يوم الجمعة</h2>\n  <p>هذا الأسبوع نخبز يوم الجمعة أيضًا، من التاسعة إلى الظهر.</p>\n</div>' },
      css: '.news {\n  width: 700px;\n  padding: 24px;\n  background: #ffe08a;\n}',
      caption: { en: 'Now write `max-width` instead of `width`: at most 700, and less when there is less room.', ar: 'اكتب الآن `max-width` بدل `width`: 700 على الأكثر، وأقل حين تضيق المساحة.' },
    },
    {
      type: 'list',
      items: {
        en: ['`max-width` instead of `width`.', '`max-width: 100%; height: auto;` for every picture, so that none is wider than its place.', '`flex-wrap: wrap`, or a grid with `auto-fit`, for things in a row.'],
        ar: ['`max-width` بدل `width`.', '`max-width: 100%; height: auto;` لكل صورة، فلا تتجاوز أي صورة مكانها.', '`flex-wrap: wrap` أو شبكة مع `auto-fit` للأشياء في صف.'],
      },
    },
    { type: 'heading', text: { en: 'Rules with a condition', ar: 'قواعد بشرط' } },
    { type: 'text', text: { en: 'Sometimes the plan itself has to change. A **media query** holds rules that only count when its condition is true. Move the slider past 600:', ar: 'أحيانًا يجب أن يتغير المخطط نفسه. يحمل **استعلام الوسائط (media query)** قواعد لا تُطبق إلا حين يتحقق شرطه. حرّك الشريط إلى ما بعد 600:' } },
    {
      type: 'style',
      sizes: true,
      html: { en: '<div class="page">\n  <main>\n    <h2>Our story</h2>\n    <p>It began with one oven and a lot of flour.</p>\n  </main>\n  <aside>\n    <h2>Hours</h2>\n    <p>8:00 to 22:00</p>\n  </aside>\n</div>', ar: '<div class="page">\n  <main>\n    <h2>قصتنا</h2>\n    <p>بدأت بفرن واحد والكثير من الدقيق.</p>\n  </main>\n  <aside>\n    <h2>أوقات العمل</h2>\n    <p>8:00 إلى 22:00</p>\n  </aside>\n</div>' },
      css: '.page {\n  display: grid;\n  gap: 16px;\n}\n\naside {\n  padding: 16px;\n  background: #e2f7f3;\n}\n\n@media (min-width: 600px) {\n  .page {\n    grid-template-columns: 2fr 1fr;\n  }\n}',
      caption: { en: 'At which width does your eye want the change? Move the border there. Follow the content, not a list of phone models.', ar: 'عند أي عرض تشعر عينك أن التغيير مناسب؟ انقل الحد إلى هناك. اتبع المحتوى لا قائمة بأنواع الهواتف.' },
    },
    { type: 'heading', text: { en: 'Start with the phone', ar: 'ابدأ بالهاتف' } },
    { type: 'text', text: { en: 'Write the simple version for small screens first, with everything in one column. Then add what larger screens can do inside `min-width`. This is called **mobile first**. It makes less code, and it forces you to decide what really matters.', ar: 'اكتب أولًا النسخة البسيطة للشاشات الصغيرة، وكل شيء في عمود واحد. ثم أضف ما تستطيعه الشاشات الأكبر داخل `min-width`. يسمى هذا **الهاتف أولًا (mobile first)**. الشيفرة أقل، ويجبرك على تحديد المهم فعلًا.' } },
    { type: 'note', text: { en: 'None of this works without the line `<meta name="viewport" content="width=device-width, initial-scale=1">` in the `<head>`. And make things to tap at least 44 pixels high. A finger is not a mouse.', ar: 'لا يعمل شيء من هذا بدون السطر `<meta name="viewport" content="width=device-width, initial-scale=1">` في `<head>`. واجعل ارتفاع ما يُضغط عليه 44 بكسل على الأقل، فالإصبع ليس فأرة.' } },
  ],
  exercise: {
    type: 'style',
    widths: [360, 1000],
    task: { en: 'This page was made for a large screen only. Make it fit a phone that is 360 pixels wide without losing the design on a laptop.', ar: 'صُنعت هذه الصفحة لشاشة كبيرة فقط. اجعلها تناسب هاتفًا عرضه 360 بكسل دون أن تفقد تصميمها على الحاسوب.' },
    html: {
      en: '<img class="photo" src="images/koshari.jpg" alt="A bowl of koshari" width="800">\n<h1>Today’s kitchen</h1>\n<div class="dishes">\n  <p>Koshari</p>\n  <p>Molokhia</p>\n  <p>Falafel</p>\n</div>',
      ar: '<img class="photo" src="images/koshari.jpg" alt="طبق كشري" width="800">\n<h1>مطبخ اليوم</h1>\n<div class="dishes">\n  <p>كشري</p>\n  <p>ملوخية</p>\n  <p>فلافل</p>\n</div>',
    },
    starter: '.dishes {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 16px;\n  width: 900px;\n}\n\n.dishes p {\n  margin: 0;\n  padding: 24px;\n  background: #ffe08a;\n}\n',
    solution: '.photo {\n  max-width: 100%;\n  height: auto;\n}\n\n.dishes {\n  display: grid;\n  gap: 16px;\n  max-width: 900px;\n}\n\n.dishes p {\n  margin: 0;\n  padding: 24px;\n  background: #ffe08a;\n}\n\n@media (min-width: 600px) {\n  .dishes {\n    grid-template-columns: 1fr 1fr 1fr;\n  }\n}',
    checks: [
      { label: { en: 'The picture is not wider than the phone', ar: 'الصورة ليست أعرض من الهاتف' }, test: ({ one }) => one('.photo', 360).width > 100 && one('.photo', 360).x >= 0 && one('.photo', 360).x + one('.photo', 360).width <= 361 },
      { label: { en: 'The dishes stand under each other on the phone', ar: 'الأطباق تحت بعضها على الهاتف' }, test: ({ all }) => columns(all('.dishes p', 360)) === 1 },
      { label: { en: 'Nothing makes the phone scroll sideways', ar: 'لا شيء يجعل الهاتف يتحرك جانبيًا' }, test: ({ overflows }) => !overflows(360) },
      { label: { en: 'Three columns on the laptop, from a media query or `auto-fit`', ar: 'ثلاثة أعمدة على الحاسوب، بواسطة media query أو `auto-fit`' }, test: ({ all, rules }) => columns(all('.dishes p', 1000)) === 3 && rules.some(({ media, style }) => /width/.test(media) || /auto-fi/.test(style['grid-template-columns'] ?? '')) },
      { label: { en: 'The dishes keep their padding and space', ar: 'تحتفظ الأطباق بحشوتها ومسافاتها' }, test: ({ all, overflows }) => !overflows(360) && all('.dishes p', 360).every((dish) => px(dish.style.paddingTop) >= 12) },
    ],
  },
  quiz: [
    {
      text: { en: 'When do the rules in `@media (min-width: 800px)` count?', ar: 'متى تُطبق القواعد داخل `@media (min-width: 800px)`؟' },
      options: [
        { text: { en: 'On screens 800 pixels wide or wider', ar: 'على شاشات عرضها 800 بكسل أو أكثر' }, correct: true, why: { en: 'Right. The width has to be at least 800.', ar: 'صحيح. يجب ألا يقل العرض عن 800.' } },
        { text: { en: 'On screens narrower than 800 pixels', ar: 'على شاشات أضيق من 800 بكسل' }, why: { en: 'That is `max-width`.', ar: 'تلك `max-width`.' } },
        { text: { en: 'Only at exactly 800 pixels', ar: 'عند 800 بكسل بالضبط' }, why: { en: 'Hardly any screen would ever match.', ar: 'لن تطابقها أي شاشة تقريبًا.' } },
      ],
    },
    {
      text: { en: 'The phone scrolls sideways. What is the most common reason?', ar: 'الصفحة تتحرك جانبيًا على الهاتف. ما السبب الأكثر شيوعًا؟' },
      options: [
        { text: { en: 'Too much text', ar: 'نص كثير جدًا' }, why: { en: 'Text wraps by itself. It only makes the page longer.', ar: 'ينتقل النص إلى السطر التالي وحده، فتطول الصفحة فقط.' } },
        { text: { en: 'The phone is too old', ar: 'الهاتف قديم' }, why: { en: 'New ones do it too if the page is too wide.', ar: 'الجديد يفعل ذلك أيضًا إذا كانت الصفحة أعرض منه.' } },
        { text: { en: 'Something has a fixed width that is larger than the screen', ar: 'شيء له عرض ثابت أكبر من الشاشة' }, correct: true, why: { en: 'Right. Look for `width` in pixels, and for pictures without `max-width`.', ar: 'صحيح. ابحث عن `width` بالبكسل وعن صور بلا `max-width`.' } },
      ],
    },
    {
      text: { en: 'What does "mobile first" mean?', ar: 'ماذا يعني «الهاتف أولًا»؟' },
      options: [
        { text: { en: 'You build the phone version and forget the rest', ar: 'تبني نسخة الهاتف وتنسى الباقي' }, why: { en: 'The large screen comes too, just second.', ar: 'الشاشة الكبيرة تأتي أيضًا، لكن ثانيًا.' } },
        { text: { en: 'The basic rules are for small screens, and larger ones add to them', ar: 'القواعد الأساسية للشاشات الصغيرة، وتضيف إليها الأكبر' }, correct: true, why: { en: 'Right. Simple first, then more.', ar: 'صحيح. البسيط أولًا ثم المزيد.' } },
        { text: { en: 'You write the code on a phone', ar: 'تكتب الشيفرة على الهاتف' }, why: { en: 'You could, but your thumbs won’t thank you.', ar: 'يمكنك ذلك، لكن أصابعك لن تشكرك.' } },
      ],
    },
  ],
  reading: [
    { title: 'وحدات المقاسات', source: 'web.dev', url: 'https://web.dev/learn/css/sizing?hl=ar', note: { en: 'Units that adapt, such as rem, % and vw. In Arabic.', ar: 'وحدات تتكيف مثل rem و% وvw، بالعربية.' } },
    { title: 'Responsive design', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design', note: { en: 'The whole idea with more examples. In English.', ar: 'الفكرة كاملة مع أمثلة أكثر. بالإنجليزية.' } },
    { title: 'Learn Responsive Design', source: 'web.dev', url: 'https://web.dev/learn/design', note: { en: 'A free course about nothing else. In English.', ar: 'دورة مجانية كاملة عن هذا الموضوع وحده. بالإنجليزية.' } },
  ],
} satisfies Lesson;
