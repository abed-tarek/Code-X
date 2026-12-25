import { sameColor } from '../../css/color';
import { px, readable } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 26,
  intro: {
    en: 'HTML says what things are. CSS says how they look: every color, every space and every shape on the web. This is where your pages start to look like yours.',
    ar: 'تقول HTML ما هي الأشياء، وتقول CSS كيف تبدو: كل لون وكل مسافة وكل شكل على الويب. من هنا تبدأ صفحاتك تشبهك أنت.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A rule has two parts', ar: 'للقاعدة جزآن' } },
    { type: 'code', language: 'css', code: 'h1 {\n  color: tomato;\n}' },
    {
      type: 'list',
      items: {
        en: ['`h1` is the **selector**: who is this about?', '`color: tomato;` is a **declaration**: what should change? The **property** comes first, then a colon, the **value** and a semicolon.', 'The curly brackets can hold as many declarations as you like.'],
        ar: ['`h1` هو **المحدِّد (selector)**: عمّن نتحدث؟', '`color: tomato;` **تصريح**: ماذا يتغير؟ تأتي **الخاصية** أولًا ثم نقطتان ثم **القيمة** ثم فاصلة منقوطة.', 'يمكن للقوسين المعقوفين أن يحملا أي عدد من التصريحات.'],
      },
    },
    { type: 'text', text: { en: 'Try it. Change the color to `teal`, then add `background: gold;` on a line of its own.', ar: 'جرّب. غيّر اللون إلى `teal`، ثم أضف `background: gold;` في سطر مستقل.' } },
    {
      type: 'style',
      html: { en: '<h1>Nile Bakery</h1>\n<p>Fresh bread every day.</p>', ar: '<h1>مخبز النيل</h1>\n<p>خبز طازج كل يوم.</p>' },
      css: 'h1 {\n  color: tomato;\n}\n\np {\n  color: gray;\n}',
    },
    { type: 'heading', text: { en: 'Who is it about?', ar: 'عمّن نتحدث؟' } },
    { type: 'text', text: { en: 'A selector can be wide or very exact. Choose one and see which elements it finds.', ar: 'يمكن للمحدد أن يكون عامًا أو دقيقًا جدًا. اختر واحدًا وانظر أي العناصر يجد.' } },
    { type: 'figure', figure: 'selectors' },
    { type: 'note', text: { en: 'You will use **classes** the most. In HTML you write `class="new"` without a dot, and in CSS `.new` with a dot. One element can have several classes: `class="card new"`.', ar: 'ستستخدم **الفئات (classes)** أكثر من غيرها. في HTML تكتب `class="new"` بلا نقطة، وفي CSS تكتب `.new` بنقطة. ويمكن أن يحمل العنصر الواحد عدة فئات: `class="card new"`.' } },
    { type: 'heading', text: { en: 'Ways to name a color', ar: 'طرق لتسمية اللون' } },
    {
      type: 'list',
      items: {
        en: ['A name: `tomato`, `teal`, `gold`. There are about 140 of them.', 'A hex code: `#ff6347`. Two digits each for red, green and blue. Design tools give you these.', '`hsl(9 100% 64%)`: a place on the color wheel, how strong it is, and how light. The easiest one to change by hand.'],
        ar: ['اسم: `tomato` و`teal` و`gold`. يوجد نحو 140 اسمًا.', 'رمز سداسي: `#ff6347`. رقمان لكل من الأحمر والأخضر والأزرق. وهو ما تعطيك إياه أدوات التصميم.', '`hsl(9 100% 64%)`: موضع على عجلة الألوان ثم قوة اللون ثم سطوعه. وهو الأسهل في التعديل باليد.'],
      },
    },
    { type: 'heading', text: { en: 'When two rules disagree', ar: 'حين تختلف قاعدتان' } },
    {
      type: 'text',
      text: {
        en: 'The more exact selector wins: an id beats a class, and a class beats an element name. If they are equally exact, the later one wins. Some properties, such as `color` and `font-family`, are also passed on to everything inside, so you can set them once on `body`.',
        ar: 'يفوز المحدد الأدق: المعرّف id يغلب الفئة، والفئة تغلب اسم العنصر. وإذا تساوت الدقة فازت القاعدة الأخيرة. كما تنتقل بعض الخصائص مثل `color` و`font-family` إلى كل ما في الداخل، فيمكنك ضبطها مرة واحدة على `body`.',
      },
    },
    { type: 'heading', text: { en: 'Where does CSS live?', ar: 'أين توضع CSS؟' } },
    { type: 'text', text: { en: 'In a file of its own, such as `style.css`. The page asks for it in its `<head>`. Then every page of your site can share one design.', ar: 'في ملف مستقل مثل `style.css`، وتطلبه الصفحة في `<head>`. وهكذا تشترك كل صفحات موقعك في تصميم واحد.' } },
    { type: 'code', language: 'markup', code: '<link rel="stylesheet" href="style.css">' },
  ],
  exercise: {
    type: 'style',
    task: { en: 'Color this menu. Open the HTML of the page to find the names of the classes.', ar: 'لوّن هذه القائمة. افتح شيفرة HTML للصفحة لتجد أسماء الفئات.' },
    html: {
      en: '<h1>Today’s bread</h1>\n<ul>\n  <li>Sourdough <span class="price">30</span></li>\n  <li class="new">Olive bread <span class="price">35</span></li>\n  <li>Baguette <span class="price">20</span></li>\n</ul>',
      ar: '<h1>خبز اليوم</h1>\n<ul>\n  <li>خبز العجين المخمر <span class="price">30</span></li>\n  <li class="new">خبز الزيتون <span class="price">35</span></li>\n  <li>باغيت <span class="price">20</span></li>\n</ul>',
    },
    starter: 'body {\n\n}\n\nh1 {\n\n}\n',
    solution: 'body {\n  background: #fff6e5;\n}\n\nh1 {\n  color: #8a3a22;\n}\n\n.price {\n  color: #a33a16;\n  font-weight: bold;\n}\n\n.new {\n  background: #ffe08a;\n}',
    checks: [
      { label: { en: 'The page has a background color', ar: 'للصفحة لون خلفية' }, test: ({ one }) => one('body').paper[3] > 0 && !one('body').paper.slice(0, 3).every((part) => part === 255) },
      { label: { en: 'The heading has a color of its own', ar: 'للعنوان لون خاص به' }, test: ({ one }) => !sameColor(one('h1').ink, one('body').ink) },
      { label: { en: 'Every `.price` is bold and has another color than the text around it', ar: 'كل `.price` عريض ولونه مختلف عن النص حوله' }, test: ({ all, one }) => all('.price').every((price) => px(price.style.fontWeight) >= 600 && !sameColor(price.ink, one('li').ink)) },
      { label: { en: 'Only the `.new` item has a background', ar: 'عنصر `.new` وحده له خلفية' }, test: ({ all, one }) => one('.new').paper[3] > 0 && all('li:not(.new)').every((item) => item.paper[3] === 0) },
      { label: { en: 'Everything is still easy to read', ar: 'ما زال كل شيء سهل القراءة' }, test: ({ all, one }) => one('body').paper[3] > 0 && one('.new').paper[3] > 0 && [...all('h1'), ...all('.price')].every((text) => readable(text, one('body'))) && readable(one('.new .price'), one('.new')) && readable(one('.new'), one('body')) },
    ],
  },
  quiz: [
    {
      text: { en: 'Which selector finds `<p class="intro">`?', ar: 'أي محدد يجد `<p class="intro">`؟' },
      options: [
        { text: { en: '`intro`', ar: '`intro`' }, why: { en: 'That looks for an element called `<intro>`.', ar: 'هذا يبحث عن عنصر اسمه `<intro>`.' } },
        { text: { en: '`.intro`', ar: '`.intro`' }, correct: true, why: { en: 'Right. The dot means class.', ar: 'صحيح. النقطة تعني فئة.' } },
        { text: { en: '`#intro`', ar: '`#intro`' }, why: { en: 'The hash is for `id="intro"`.', ar: 'علامة # تخص `id="intro"`.' } },
      ],
    },
    {
      text: { en: 'You write `p { color: red; }`, and below it `p { color: blue; }`. What color is the text?', ar: 'كتبت `p { color: red; }` وتحتها `p { color: blue; }`. ما لون النص؟' },
      options: [
        { text: { en: 'Red, because it came first', ar: 'أحمر لأنه جاء أولًا' }, why: { en: 'It is the other way around: the later rule replaces the earlier one.', ar: 'العكس هو الصحيح: القاعدة اللاحقة تحل محل السابقة.' } },
        { text: { en: 'Purple', ar: 'بنفسجي' }, why: { en: 'Rules don’t mix. One of them wins.', ar: 'القواعد لا تمتزج، بل تفوز واحدة.' } },
        { text: { en: 'Blue', ar: 'أزرق' }, correct: true, why: { en: 'Right. Both are equally exact, so the last one wins.', ar: 'صحيح. الدقة متساوية، فتفوز الأخيرة.' } },
      ],
    },
    {
      text: { en: 'What does `nav a { color: white; }` change?', ar: 'ماذا تغيّر `nav a { color: white; }`؟' },
      options: [
        { text: { en: 'Links inside a `<nav>`', ar: 'الروابط داخل `<nav>`' }, correct: true, why: { en: 'Right. Read it from the end: links, inside nav.', ar: 'صحيح. اقرأها من النهاية: روابط داخل nav.' } },
        { text: { en: 'All links and every `<nav>`', ar: 'كل الروابط وكل `<nav>`' }, why: { en: 'That would need a comma: `nav, a`.', ar: 'ذلك يحتاج إلى فاصلة: `nav, a`.' } },
        { text: { en: 'The first link of the page', ar: 'أول رابط في الصفحة' }, why: { en: 'A selector finds every match, not only the first.', ar: 'يجد المحدد كل ما يطابقه، لا الأول فقط.' } },
      ],
    },
  ],
  reading: [
    { title: 'المحددات', source: 'web.dev', url: 'https://web.dev/learn/css/selectors?hl=ar', note: { en: 'Every kind of selector. In Arabic.', ar: 'كل أنواع المحددات، بالعربية.' } },
    { title: 'Basic selectors', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors', note: { en: 'The same selectors with more examples. In English.', ar: 'المحددات نفسها مع أمثلة أكثر. بالإنجليزية.' } },
    { title: 'Handling conflicts', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts', note: { en: 'Why a rule sometimes does nothing. In English.', ar: 'لماذا لا تفعل القاعدة شيئًا أحيانًا. بالإنجليزية.' } },
  ],
} satisfies Lesson;
