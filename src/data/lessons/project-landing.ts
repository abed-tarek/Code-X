import { behind, columns, gapsInRow, middle, near, px, reactsTo, readable, seconds } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 60,
  intro: {
    en: 'A new shop needs its first page. The text and the pictures are ready, and the HTML is written. The design is your job, all of it, from an empty stylesheet.',
    ar: 'متجر جديد يحتاج إلى صفحته الأولى. النص والصور جاهزة، وHTML مكتوبة. أما التصميم فمهمتك أنت، كله، من ملف أنماط فارغ.',
  },
  blocks: [
    { type: 'heading', text: { en: 'What a landing page has to do', ar: 'ما وظيفة صفحة الهبوط؟' } },
    { type: 'text', text: { en: 'A visitor decides within seconds whether to stay. In that time, the page has to answer three questions: What is this? Why is it good for me? What do I do now? The large area at the top that answers them is called the **hero**.', ar: 'يقرر الزائر خلال ثوانٍ هل يبقى أم لا. في هذا الوقت يجب أن تجيب الصفحة عن ثلاثة أسئلة: ما هذا؟ وما فائدته لي؟ وماذا أفعل الآن؟ والمساحة الكبيرة في الأعلى التي تجيب عنها تسمى **hero**.' } },
    { type: 'heading', text: { en: 'Decide on a few things first', ar: 'قرّر بعض الأمور أولًا' } },
    {
      type: 'list',
      items: {
        en: ['**Three colors:** a dark one for text, a light one for the background, and a strong one only for what people should press.', '**One font** and three sizes.', '**Four distances**, for example 8, 16, 32 and 64 pixels.'],
        ar: ['**ثلاثة ألوان:** غامق للنص، وفاتح للخلفية، وقوي فقط لما يجب أن يضغط عليه الناس.', '**خط واحد** وثلاثة أحجام.', '**أربع مسافات**، مثل 8 و16 و32 و64 بكسل.'],
      },
    },
    { type: 'text', text: { en: 'Write them down once, as **variables** in CSS. Their names start with two hyphens. If you change your mind, you change one line.', ar: 'اكتبها مرة واحدة كـ **متغيرات** في CSS تبدأ أسماؤها بشرطتين. وإذا غيّرت رأيك غيّرت سطرًا واحدًا.' } },
    {
      type: 'style',
      html: { en: '<p>Handmade in Cairo</p>\n<a class="button" href="#">See the shop</a>', ar: '<p>صناعة يدوية في القاهرة</p>\n<a class="button" href="#">شاهد المتجر</a>' },
      css: ':root {\n  --ink: #07313d;\n  --paper: #fff8ea;\n  --strong: #ff7d5c;\n}\n\nbody {\n  background: var(--paper);\n  color: var(--ink);\n}\n\n.button {\n  display: inline-block;\n  padding: 12px 24px;\n  border-radius: 12px;\n  background: var(--strong);\n  color: var(--ink);\n}',
      caption: { en: 'Try your own three colors here before you start.', ar: 'جرّب هنا ألوانك الثلاثة قبل أن تبدأ.' },
    },
    { type: 'heading', text: { en: 'A good order of work', ar: 'ترتيب جيد للعمل' } },
    {
      type: 'list',
      items: {
        en: ['Set the slider to 360 and design the phone first.', 'Start with `body`: no margin, colors, font and line height.', 'Then go from top to bottom: header, hero, products, footer.', 'Then widen the page and add a `@media (min-width: …)` where it starts to look empty.', 'At the end add the small answers: `:hover`, `:focus-visible` and a `transition`.'],
        ar: ['اضبط الشريط على 360 وصمّم للهاتف أولًا.', 'ابدأ بـ `body`: بلا هامش، مع الألوان والخط وارتفاع السطر.', 'ثم انتقل من الأعلى إلى الأسفل: رأس الصفحة ثم hero ثم المنتجات ثم التذييل.', 'ثم وسّع الصفحة وأضف `@media (min-width: …)` حيث تبدأ بالظهور فارغة.', 'وفي النهاية أضف الاستجابات الصغيرة: `:hover` و`:focus-visible` و`transition`.'],
      },
    },
    { type: 'note', text: { en: 'Look at three shops you like before you start. Don’t copy them. Ask what they did: how much empty space, how many colors, how large is the largest text?', ar: 'انظر إلى ثلاثة متاجر تعجبك قبل أن تبدأ. لا تنسخها، بل اسأل ماذا فعلت: كم المساحة الفارغة؟ وكم عدد الألوان؟ وما حجم أكبر نص؟' } },
  ],
  exercise: {
    type: 'style',
    save: true,
    widths: [360, 1000],
    task: { en: 'Design the page of the shop. The checks make sure it works. Whether it is beautiful is up to you.', ar: 'صمّم صفحة المتجر. تتأكد الفحوص من أنها تعمل، أما جمالها فيعود إليك.' },
    html: {
      en: '<header class="top">\n  <strong>Khan Studio</strong>\n  <nav>\n    <a href="#products">Products</a>\n    <a href="#contact">Contact</a>\n  </nav>\n</header>\n\n<main>\n  <section class="hero">\n    <h1>Things made by hand, for every day</h1>\n    <p>Bags, lamps and cups from small workshops in Cairo.</p>\n    <a class="button" href="#products">See the shop</a>\n  </section>\n\n  <section class="products" id="products">\n    <article>\n      <img src="images/bag.jpg" alt="A red leather bag">\n      <h2>City bag</h2>\n      <p>450 pounds</p>\n    </article>\n    <article>\n      <img src="images/lamp.jpg" alt="A lamp with a yellow shade">\n      <h2>Evening lamp</h2>\n      <p>620 pounds</p>\n    </article>\n    <article>\n      <img src="images/cup.jpg" alt="A blue cup of hot coffee">\n      <h2>Coffee cup</h2>\n      <p>90 pounds</p>\n    </article>\n  </section>\n</main>\n\n<footer id="contact">\n  <p>Write to us: hello@example.com</p>\n</footer>',
      ar: '<header class="top">\n  <strong>استوديو الخان</strong>\n  <nav>\n    <a href="#products">المنتجات</a>\n    <a href="#contact">تواصل</a>\n  </nav>\n</header>\n\n<main>\n  <section class="hero">\n    <h1>أشياء مصنوعة باليد لكل يوم</h1>\n    <p>حقائب ومصابيح وأكواب من ورش صغيرة في القاهرة.</p>\n    <a class="button" href="#products">شاهد المتجر</a>\n  </section>\n\n  <section class="products" id="products">\n    <article>\n      <img src="images/bag.jpg" alt="حقيبة جلدية حمراء">\n      <h2>حقيبة المدينة</h2>\n      <p>450 جنيهًا</p>\n    </article>\n    <article>\n      <img src="images/lamp.jpg" alt="مصباح بغطاء أصفر">\n      <h2>مصباح المساء</h2>\n      <p>620 جنيهًا</p>\n    </article>\n    <article>\n      <img src="images/cup.jpg" alt="كوب أزرق فيه قهوة ساخنة">\n      <h2>كوب القهوة</h2>\n      <p>90 جنيهًا</p>\n    </article>\n  </section>\n</main>\n\n<footer id="contact">\n  <p>راسلنا: hello@example.com</p>\n</footer>',
    },
    starter: 'body {\n\n}\n',
    solution: ':root {\n  --ink: #07313d;\n  --paper: #fff8ea;\n  --strong: #ff7d5c;\n}\n\n* {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  background: var(--paper);\n  color: var(--ink);\n  line-height: 1.6;\n}\n\n.top {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px 24px;\n  padding: 16px 24px;\n}\n\n.top nav {\n  display: flex;\n  gap: 24px;\n}\n\na {\n  color: inherit;\n}\n\n.hero {\n  padding: 48px 24px;\n  background: #ffe08a;\n}\n\n.hero h1 {\n  max-width: 14ch;\n  margin: 0;\n  font-size: 2.5rem;\n  line-height: 1.2;\n}\n\n.button {\n  display: inline-block;\n  padding: 14px 28px;\n  border-radius: 12px;\n  background: var(--strong);\n  font-weight: bold;\n  text-decoration: none;\n  transition: transform 0.2s;\n}\n\n.button:hover {\n  transform: translateY(-3px);\n}\n\n.button:focus-visible {\n  outline: 3px solid var(--ink);\n  outline-offset: 3px;\n}\n\n.products {\n  display: grid;\n  gap: 24px;\n  padding: 48px 24px;\n}\n\n.products article {\n  padding: 16px;\n  border-radius: 16px;\n  background: white;\n}\n\n.products img {\n  width: 100%;\n  height: auto;\n  border-radius: 8px;\n}\n\n.products h2 {\n  margin: 12px 0 0;\n  font-size: 1.25rem;\n}\n\n.products p {\n  margin: 0;\n}\n\nfooter {\n  padding: 24px;\n  background: var(--ink);\n  color: var(--paper);\n}\n\n@media (min-width: 700px) {\n  .products {\n    grid-template-columns: repeat(3, 1fr);\n  }\n\n  .hero {\n    padding: 96px 48px;\n  }\n\n  .hero h1 {\n    font-size: 3.5rem;\n  }\n}',
    checks: [
      { label: { en: 'The page has a background, and all text is easy to read', ar: 'للصفحة خلفية، وكل النصوص سهلة القراءة' }, test: ({ one }) => {
        const body = one('body');
        return body.paper[3] > 0 && ([['.top strong', '.top'], ['h1', '.hero'], ['.hero p', '.hero'], ['.button', '.button'], ['article h2', 'article', '.products'], ['article p', 'article', '.products'], ['footer p', 'footer']]).every(([text, ...around]) => readable(one(text), ...around.map((selector) => one(selector)), body));
      } },
      { label: { en: 'Name and menu share one line on a laptop, at both ends', ar: 'الاسم والقائمة في سطر واحد على الحاسوب، كل في طرف' }, test: ({ one }) => near(middle(one('.top strong', 1000)), middle(one('.top nav', 1000)), 4) && gapsInRow([one('.top strong', 1000), one('.top nav', 1000)])[0] > 300 },
      { label: { en: 'The main heading is the largest text, at least 32 pixels', ar: 'العنوان الرئيسي أكبر نص، 32 بكسل على الأقل' }, test: ({ one, all }) => px(one('h1', 360).style.fontSize) >= 32 && all('h2', 360).every((title) => px(title.style.fontSize) < px(one('h1', 360).style.fontSize) * 0.8) && px(one('.hero', 360).style.paddingTop) >= 24 },
      { label: { en: 'The link in the hero looks like a button that a thumb can hit', ar: 'رابط hero يبدو زرًا يسهل ضغطه بالإبهام' }, test: ({ one }) => one('.button', 360).paper[3] > 0.9 && behind(one('.button', 360)).join() !== behind(one('.hero', 360), one('body', 360)).join() && one('.button', 360).height >= 44 && px(one('.button', 360).style.paddingLeft) >= 12 && one('.button', 360).style.display !== 'inline' },
      { label: { en: 'Products: one column on a phone, three on a laptop', ar: 'المنتجات: عمود واحد على الهاتف وثلاثة على الحاسوب' }, test: ({ all }) => columns(all('.products article', 360)) === 1 && columns(all('.products article', 1000)) === 3 && gapsInRow(all('.products article', 1000)).every((space) => space >= 12) },
      { label: { en: 'Pictures stay inside their card, and nothing scrolls sideways', ar: 'تبقى الصور داخل بطاقاتها ولا شيء يتحرك جانبيًا' }, test: ({ all, one, overflows }) => one('body').paper[3] > 0 && !overflows(360) && !overflows(1000) && [360, 1000].every((width) => all('article img', width).every((image, i) => image.width > 60 && image.width <= all('article', width)[i].width + 1)) },
      { label: { en: 'The button answers to mouse and keyboard, softly', ar: 'يستجيب الزر للفأرة ولوحة المفاتيح بنعومة' }, test: (seen) => reactsTo(seen, ':hover') && reactsTo(seen, ':focus-visible') && seconds(seen.one('.button').style.transitionDuration) >= 0.1 },
    ],
  },
  quiz: [
    {
      text: { en: 'What should the strong color be used for?', ar: 'فيمَ يُستخدم اللون القوي؟' },
      options: [
        { text: { en: 'For every heading and every border', ar: 'في كل عنوان وكل إطار' }, why: { en: 'If it is everywhere, it no longer shows the way.', ar: 'إذا كان في كل مكان فلن يدل على شيء.' } },
        { text: { en: 'For what the visitor should press', ar: 'فيما يجب أن يضغطه الزائر' }, correct: true, why: { en: 'Right. The eye finds it at once.', ar: 'صحيح. تجده العين فورًا.' } },
        { text: { en: 'For long texts', ar: 'في النصوص الطويلة' }, why: { en: 'Those need calm and contrast.', ar: 'تلك تحتاج إلى الهدوء والتباين.' } },
      ],
    },
    {
      text: { en: 'What do you gain from `--strong: #ff7d5c;` and `var(--strong)`?', ar: 'ماذا تكسب من `--strong: #ff7d5c;` و`var(--strong)`؟' },
      options: [
        { text: { en: 'You can change the color of the whole page in one place', ar: 'تغيّر لون الصفحة كلها من مكان واحد' }, correct: true, why: { en: 'Right, and the name says what the color is for.', ar: 'صحيح، والاسم يقول ما وظيفة اللون.' } },
        { text: { en: 'The color looks brighter', ar: 'يبدو اللون أكثر سطوعًا' }, why: { en: 'It is exactly the same color.', ar: 'هو اللون نفسه تمامًا.' } },
        { text: { en: 'It only works on phones', ar: 'تعمل على الهواتف فقط' }, why: { en: 'It works in every modern browser.', ar: 'تعمل في كل المتصفحات الحديثة.' } },
      ],
    },
    {
      text: { en: 'Your page is finished. What is the most useful next step?', ar: 'انتهت صفحتك. ما الخطوة الأكثر فائدة؟' },
      options: [
        { text: { en: 'Add more colors', ar: 'إضافة ألوان أكثر' }, why: { en: 'Finished designs usually get better when something is taken away.', ar: 'غالبًا ما يتحسن التصميم المكتمل حين تحذف منه شيئًا.' } },
        { text: { en: 'Start over with another shop', ar: 'البدء من جديد بمتجر آخر' }, why: { en: 'A good idea for next week. First learn from this one.', ar: 'فكرة جيدة للأسبوع القادم. تعلّم من هذه أولًا.' } },
        { text: { en: 'Watch somebody use it on their phone', ar: 'مشاهدة شخص يستخدمها على هاتفه' }, correct: true, why: { en: 'Right. Say nothing and watch where they stop.', ar: 'صحيح. لا تقل شيئًا وراقب أين يتوقف.' } },
      ],
    },
  ],
  reading: [
    { title: 'What is CSS?', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS', note: { en: 'Look something up while you work. In English.', ar: 'مرجع تعود إليه أثناء العمل. بالإنجليزية.' } },
    { title: 'Community school homepage', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Typesetting_a_homepage', note: { en: 'Another page to design, as a challenge. In English.', ar: 'صفحة أخرى تصممها كتحدٍّ. بالإنجليزية.' } },
    { title: 'مرحبًا بك في دورة CSS', source: 'web.dev', url: 'https://web.dev/learn/css/?hl=ar', note: { en: 'A whole free course about CSS. In Arabic.', ar: 'دورة مجانية كاملة عن CSS، بالعربية.' } },
  ],
} satisfies Lesson;
