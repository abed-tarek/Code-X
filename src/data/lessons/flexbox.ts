import { gapsInRow, middle, near, px } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 27,
  intro: {
    en: 'Elements stand under each other, like lines in a letter. With one line of CSS you can put them side by side, spread them out and center them. For years this was the hardest part of CSS.',
    ar: 'تقف العناصر تحت بعضها كأسطر الرسالة. وبسطر واحد من CSS تضعها جنبًا إلى جنب وتوزعها وتوسّطها. وقد كان هذا لسنوات أصعب ما في CSS.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Parent and children', ar: 'الأب والأبناء' } },
    { type: 'text', text: { en: 'You write `display: flex` on the **container**, not on the items. From then on, the elements directly inside it stand in a row and share the space. Try every menu:', ar: 'تكتب `display: flex` على **الحاوية** لا على العناصر. عندها تقف العناصر الموجودة بداخلها مباشرة في صف وتتقاسم المساحة. جرّب كل القوائم:' } },
    { type: 'figure', figure: 'flex' },
    {
      type: 'list',
      items: {
        en: ['`justify-content` places the items **along** the row.', '`align-items` places them **across** it: top, middle or bottom.', '`gap` is the space between them, and only between them.', '`flex-wrap: wrap` lets them move to a new line when there is no room.', '`flex-direction: column` turns the whole thing. Then "along" means up and down, so the first two properties trade places.'],
        ar: ['`justify-content` توزع العناصر **على طول** الصف.', '`align-items` تحدد موضعها **في عرض** الصف: الأعلى أو الوسط أو الأسفل.', '`gap` هي المسافة بين العناصر، وبينها فقط.', '`flex-wrap: wrap` تسمح لها بالانتقال إلى سطر جديد حين لا يبقى مكان.', '`flex-direction: column` تقلب كل شيء. عندها يصبح «الطول» من الأعلى إلى الأسفل، فتتبادل أول خاصيتين دوريهما.'],
      },
    },
    { type: 'note', text: { en: 'A flex row follows the language. In an Arabic page, the first item stands on the right without any extra work. That is why the values are called `flex-start` and `flex-end`, not left and right.', ar: 'يتبع صف flex لغة الصفحة. ففي الصفحة العربية يقف العنصر الأول على اليمين دون أي عمل إضافي. ولهذا تسمى القيم `flex-start` و`flex-end` لا يسارًا ويمينًا.' } },
    { type: 'heading', text: { en: 'Who gets the free space?', ar: 'من يأخذ المساحة الفارغة؟' } },
    { type: 'text', text: { en: 'An item with `flex: 1` takes all the space that is left. If several have it, they share it equally. That is how a search field fills a row while its button stays small.', ar: 'العنصر الذي له `flex: 1` يأخذ كل المساحة المتبقية. وإذا كانت لعدة عناصر تقاسمتها بالتساوي. هكذا يملأ حقل البحث الصف بينما يبقى زره صغيرًا.' } },
    {
      type: 'style',
      html: { en: '<form class="search">\n  <input aria-label="Search" placeholder="Olive bread">\n  <button>Search</button>\n</form>', ar: '<form class="search">\n  <input aria-label="بحث" placeholder="خبز الزيتون">\n  <button>ابحث</button>\n</form>' },
      css: '.search {\n  display: flex;\n  gap: 8px;\n}\n\n.search input {\n  flex: 1;\n  padding: 12px;\n}\n\n.search button {\n  padding: 12px 20px;\n}',
      caption: { en: 'Give the button `flex: 1` too. Then try `flex: 2` on the input.', ar: 'أعطِ الزر `flex: 1` أيضًا، ثم جرّب `flex: 2` على الحقل.' },
    },
    { type: 'heading', text: { en: 'The famous question: how do I center this?', ar: 'السؤال الشهير: كيف أوسّط هذا؟' } },
    {
      type: 'style',
      html: { en: '<div class="stage">\n  <p>Right in the middle</p>\n</div>', ar: '<div class="stage">\n  <p>في المنتصف تمامًا</p>\n</div>' },
      css: '.stage {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 180px;\n  background: #e2f7f3;\n}',
      caption: { en: 'Without a height, there is nothing to center in from top to bottom. Try deleting it.', ar: 'بدون ارتفاع لا توجد مساحة للتوسيط من الأعلى إلى الأسفل. جرّب حذفه.' },
    },
  ],
  exercise: {
    type: 'style',
    task: { en: 'Build the bar at the top of a website: the name on one side, the links on the other, all on one line.', ar: 'ابنِ الشريط أعلى الموقع: الاسم في جهة والروابط في الجهة الأخرى، وكلها في سطر واحد.' },
    steps: {
      en: ['Put the children of `.bar` in a row, as far apart as possible.', 'Center them from top to bottom.', 'Put the links in `.links` in a row too, with at least 16 pixels between them.'],
      ar: ['ضع أبناء `.bar` في صف متباعدين قدر الإمكان.', 'وسّطهم من الأعلى إلى الأسفل.', 'ضع الروابط داخل `.links` في صف أيضًا وبينها 16 بكسل على الأقل.'],
    },
    html: {
      en: '<header class="bar">\n  <strong class="logo">Nile Bakery</strong>\n  <nav class="links">\n    <a href="#">Bread</a>\n    <a href="#">Cakes</a>\n    <a href="#">Contact</a>\n  </nav>\n</header>',
      ar: '<header class="bar">\n  <strong class="logo">مخبز النيل</strong>\n  <nav class="links">\n    <a href="#">الخبز</a>\n    <a href="#">الكعك</a>\n    <a href="#">تواصل</a>\n  </nav>\n</header>',
    },
    starter: '.bar {\n  padding: 16px;\n  background: #07313d;\n}\n\n.logo {\n  color: white;\n  font-size: 1.75rem;\n}\n\n.links a {\n  color: gold;\n}\n',
    solution: '.bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px;\n  background: #07313d;\n}\n\n.logo {\n  color: white;\n  font-size: 1.75rem;\n}\n\n.links {\n  display: flex;\n  gap: 24px;\n}\n\n.links a {\n  color: gold;\n}',
    checks: [
      { label: { en: 'The name and the links stand side by side', ar: 'الاسم والروابط جنبًا إلى جنب' }, test: ({ one }) => one('.bar').style.display === 'flex' && gapsInRow([one('.logo'), one('.links')])[0] >= 0 },
      { label: { en: 'Each of them touches its end of the bar', ar: 'كل منهما عند طرفه من الشريط' }, test: ({ one }) => {
        const bar = one('.bar');
        const [left, right] = [one('.logo'), one('.links')].sort((a, b) => a.x - b.x);
        return near(left.x, bar.x + px(bar.style.paddingLeft)) && near(right.x + right.width, bar.x + bar.width - px(bar.style.paddingRight)) && gapsInRow([left, right])[0] > 40;
      } },
      { label: { en: 'Both are centered from top to bottom', ar: 'كلاهما في الوسط من الأعلى إلى الأسفل' }, test: ({ one }) => one('.bar').style.display === 'flex' && near(middle(one('.logo')), middle(one('.links')), 1.5) && one('.links').height < one('.logo').height },
      { label: { en: 'At least 16 pixels between the links', ar: '16 بكسل على الأقل بين الروابط' }, test: ({ all }) => gapsInRow(all('.links a')).every((space) => space >= 16) },
    ],
  },
  quiz: [
    {
      text: { en: 'You want three pictures in a row. Where do you write `display: flex`?', ar: 'تريد ثلاث صور في صف. أين تكتب `display: flex`؟' },
      options: [
        { text: { en: 'On each picture', ar: 'على كل صورة' }, why: { en: 'Then each picture arranges its own inside, which is empty.', ar: 'عندها ترتب كل صورة ما بداخلها، وهو فارغ.' } },
        { text: { en: 'On the element around them', ar: 'على العنصر المحيط بها' }, correct: true, why: { en: 'Right. The parent arranges its children.', ar: 'صحيح. الأب يرتب أبناءه.' } },
        { text: { en: 'On `body`, always', ar: 'على `body` دائمًا' }, why: { en: 'Only if they are directly inside it. Then everything else there joins the row too.', ar: 'فقط إذا كانت بداخله مباشرة، وعندها ينضم كل شيء آخر إلى الصف.' } },
      ],
    },
    {
      text: { en: 'In a normal row, what does `align-items: center` do?', ar: 'في صف عادي، ماذا تفعل `align-items: center`؟' },
      options: [
        { text: { en: 'Centers from top to bottom', ar: 'توسّط من الأعلى إلى الأسفل' }, correct: true, why: { en: 'Right. It works across the row.', ar: 'صحيح. تعمل في عرض الصف.' } },
        { text: { en: 'Centers from left to right', ar: 'توسّط من اليسار إلى اليمين' }, why: { en: 'That is `justify-content`, along the row.', ar: 'تلك `justify-content` على طول الصف.' } },
        { text: { en: 'Centers the text inside each item', ar: 'توسّط النص داخل كل عنصر' }, why: { en: 'That is `text-align`.', ar: 'تلك `text-align`.' } },
      ],
    },
    {
      text: { en: 'On a phone, the last item of a row sticks out of the screen. What helps?', ar: 'على الهاتف يخرج آخر عنصر في الصف عن الشاشة. ما الذي يساعد؟' },
      options: [
        { text: { en: '`gap: 0`', ar: '`gap: 0`' }, why: { en: 'It saves a few pixels, until the next smaller phone.', ar: 'توفر بضعة بكسلات، إلى أن يأتي هاتف أصغر.' } },
        { text: { en: '`justify-content: flex-end`', ar: '`justify-content: flex-end`' }, why: { en: 'Then the first item sticks out instead.', ar: 'عندها يخرج العنصر الأول بدلًا منه.' } },
        { text: { en: '`flex-wrap: wrap`', ar: '`flex-wrap: wrap`' }, correct: true, why: { en: 'Right. It moves to the next line.', ar: 'صحيح. ينتقل إلى السطر التالي.' } },
      ],
    },
  ],
  reading: [
    { title: 'Flexbox Froggy', source: 'Codepip', url: 'https://flexboxfroggy.com/', note: { en: 'A game: bring the frogs home with flexbox. Arabic is in its language menu.', ar: 'لعبة: أوصل الضفادع إلى بيوتها باستخدام flexbox. العربية موجودة في قائمة اللغات.' } },
    { title: 'Flexbox', source: 'web.dev', url: 'https://web.dev/learn/css/flexbox?hl=ar', note: { en: 'Everything flexbox can do. In Arabic.', ar: 'كل ما يستطيع flexbox فعله، بالعربية.' } },
    { title: 'Flexbox', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox', note: { en: 'The same topic with exercises. In English.', ar: 'الموضوع نفسه مع تمارين. بالإنجليزية.' } },
  ],
} satisfies Lesson;
