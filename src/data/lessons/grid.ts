import { columns, gapsInRow, near } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 25,
  intro: {
    en: 'Flexbox arranges things in one direction. Grid does two at once: rows and columns, like squared paper. It is made for galleries, product lists and whole pages.',
    ar: 'يرتب flexbox الأشياء في اتجاه واحد. أما grid فيرتبها في اتجاهين معًا: صفوف وأعمدة كالورق المربّع. وهو مناسب للمعارض وقوائم المنتجات والصفحات الكاملة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Describe the columns', ar: 'صِف الأعمدة' } },
    { type: 'text', text: { en: 'You tell the container how many columns there are and how wide each one is. The items then fill the places by themselves, row after row.', ar: 'تخبر الحاوية بعدد الأعمدة وعرض كل منها، ثم تملأ العناصر الأماكن وحدها صفًا بعد صف.' } },
    { type: 'figure', figure: 'grid' },
    {
      type: 'list',
      items: {
        en: [
          '`fr` is a share of the free space. `1fr 2fr` means the second column gets twice as much as the first.',
          '`80px 1fr` is one fixed column, and one that takes the rest.',
          '`repeat(4, 1fr)` is short for `1fr 1fr 1fr 1fr`.',
          '`repeat(auto-fit, minmax(90px, 1fr))` means: as many columns as fit, none narrower than 90 pixels. With this one line, a list adapts to every screen.',
        ],
        ar: [
          '`fr` حصة من المساحة الفارغة. `1fr 2fr` تعني أن العمود الثاني يأخذ ضعف الأول.',
          '`80px 1fr` عمود ثابت وآخر يأخذ الباقي.',
          '`repeat(4, 1fr)` اختصار لـ `1fr 1fr 1fr 1fr`.',
          '`repeat(auto-fit, minmax(90px, 1fr))` تعني: أكبر عدد ممكن من الأعمدة على ألا يقل عرض أي منها عن 90 بكسل. وبهذا السطر الواحد تتكيف القائمة مع كل شاشة.',
        ],
      },
    },
    { type: 'heading', text: { en: 'One item over several cells', ar: 'عنصر على عدة خلايا' } },
    { type: 'text', text: { en: 'An item can be wider or taller than one cell. You write this on the **item**: `grid-column: span 2` for two columns, `grid-row: span 2` for two rows.', ar: 'يمكن أن يكون العنصر أعرض أو أطول من خلية واحدة. وتكتب ذلك على **العنصر** نفسه: `grid-column: span 2` لعمودين و`grid-row: span 2` لصفين.' } },
    {
      type: 'style',
      html: { en: '<div class="week">\n  <p class="offer">Cake week</p>\n  <p>Mon</p>\n  <p>Tue</p>\n  <p>Wed</p>\n  <p>Thu</p>\n</div>', ar: '<div class="week">\n  <p class="offer">أسبوع الكعك</p>\n  <p>الاثنين</p>\n  <p>الثلاثاء</p>\n  <p>الأربعاء</p>\n  <p>الخميس</p>\n</div>' },
      css: '.week {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}\n\n.week p {\n  margin: 0;\n  padding: 16px;\n  background: #e2f7f3;\n}\n\n.week .offer {\n  grid-row: span 2;\n  background: gold;\n}',
      caption: { en: 'Change `grid-row` to `grid-column`. Which places stay empty?', ar: 'غيّر `grid-row` إلى `grid-column`. أي الأماكن تبقى فارغة؟' },
    },
    { type: 'heading', text: { en: 'Flexbox or grid?', ar: 'flexbox أم grid؟' } },
    {
      type: 'list',
      items: {
        en: ['A row of buttons, a menu, an icon next to a text: **flexbox**. The content decides how much room it gets.', 'Cards that must line up in rows and columns, or the plan of a page: **grid**. You decide, and the content follows.', 'Both in one page is normal. A grid of cards often has flexbox inside each card.'],
        ar: ['صف أزرار أو قائمة أو أيقونة بجانب نص: **flexbox**. المحتوى يحدد مساحته.', 'بطاقات يجب أن تصطف في صفوف وأعمدة، أو مخطط صفحة: **grid**. أنت تقرر والمحتوى يتبع.', 'من الطبيعي استخدام الاثنين في صفحة واحدة. فكثيرًا ما تحتوي شبكة البطاقات على flexbox داخل كل بطاقة.'],
      },
    },
    { type: 'note', text: { en: 'Pictures of different sizes in equal cells? Give them `width: 100%; height: 160px; object-fit: cover;`. They fill the cell and get cropped, not squashed.', ar: 'صور بأحجام مختلفة في خلايا متساوية؟ أعطها `width: 100%; height: 160px; object-fit: cover;`. تملأ الصورة الخلية وتُقص أطرافها بدل أن تنضغط.' } },
  ],
  exercise: {
    type: 'style',
    task: { en: 'Arrange this shop window: three equal columns, with the first product twice as wide.', ar: 'رتّب واجهة العرض هذه: ثلاثة أعمدة متساوية، والمنتج الأول بعرض مضاعف.' },
    html: {
      en: '<div class="window">\n  <div class="big">Bags</div>\n  <div>Cups</div>\n  <div>Lamps</div>\n  <div>Rugs</div>\n  <div>Soap</div>\n</div>',
      ar: '<div class="window">\n  <div class="big">حقائب</div>\n  <div>أكواب</div>\n  <div>مصابيح</div>\n  <div>سجاد</div>\n  <div>صابون</div>\n</div>',
    },
    starter: '.window {\n\n}\n\n.big {\n\n}\n\n.window div {\n  padding: 32px 16px;\n  background: #ffe08a;\n}\n',
    solution: '.window {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}\n\n.big {\n  grid-column: span 2;\n}\n\n.window div {\n  padding: 32px 16px;\n  background: #ffe08a;\n}',
    checks: [
      { label: { en: 'The products stand in three columns', ar: 'المنتجات في ثلاثة أعمدة' }, test: ({ all, one }) => one('.window').style.display === 'grid' && columns(all('.window div')) === 3 },
      { label: { en: 'The columns are equally wide', ar: 'الأعمدة متساوية العرض' }, test: ({ all, one }) => one('.window').style.display === 'grid' && all('.window div:not(.big)').every((item, _, items) => near(item.width, items[0].width)) && one('.window div:not(.big)').width < one('.window').width / 2 },
      { label: { en: 'The first product covers two columns', ar: 'المنتج الأول يغطي عمودين' }, test: ({ one }) => {
        const ratio = one('.big').width / one('.window div:not(.big)').width;
        return ratio >= 1.95 && ratio < 2.6;
      } },
      { label: { en: 'At least 12 pixels between them, in both directions', ar: '12 بكسل على الأقل بينها في الاتجاهين' }, test: ({ all }) => {
        const [big, next, below] = all('.window div');
        return gapsInRow([big, next])[0] >= 11.5 && below.y - (big.y + big.height) >= 11.5;
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'What does `grid-template-columns: 200px 1fr;` make?', ar: 'ماذا تصنع `grid-template-columns: 200px 1fr;`؟' },
      options: [
        { text: { en: '200 columns', ar: '200 عمود' }, why: { en: 'You count the values: there are two.', ar: 'عدد الأعمدة هو عدد القيم: اثنتان.' } },
        { text: { en: 'Two columns: one fixed, one that takes the rest', ar: 'عمودين: أحدهما ثابت والآخر يأخذ الباقي' }, correct: true, why: { en: 'Right. A typical page with a side menu.', ar: 'صحيح. صفحة معتادة لها قائمة جانبية.' } },
        { text: { en: 'Two rows', ar: 'صفين' }, why: { en: 'Rows have their own property, `grid-template-rows`.', ar: 'للصفوف خاصية خاصة بها هي `grid-template-rows`.' } },
      ],
    },
    {
      text: { en: 'Seven items stand in a grid of three columns. How many rows are there?', ar: 'سبعة عناصر في شبكة من ثلاثة أعمدة. كم صفًا فيها؟' },
      options: [
        { text: { en: 'Three', ar: 'ثلاثة' }, correct: true, why: { en: 'Right. Three, three and one. Grid adds rows when it needs them.', ar: 'صحيح. ثلاثة وثلاثة وواحد. تضيف الشبكة الصفوف عند الحاجة.' } },
        { text: { en: 'Two', ar: 'اثنان' }, why: { en: 'Two rows only have six places.', ar: 'في صفين ستة أماكن فقط.' } },
        { text: { en: 'None, until you write them down', ar: 'لا صفوف إلى أن تكتبها' }, why: { en: 'You may, but you don’t have to. They appear by themselves.', ar: 'يمكنك كتابتها، لكنها تظهر وحدها أيضًا.' } },
      ],
    },
    {
      text: { en: 'A row with a logo and three links. What fits best?', ar: 'صف فيه شعار وثلاثة روابط. ما الأنسب؟' },
      options: [
        { text: { en: 'A `<table>`', ar: '`<table>`' }, why: { en: 'Tables are for data.', ar: 'الجداول للبيانات.' } },
        { text: { en: 'Grid with 12 columns', ar: 'شبكة من 12 عمودًا' }, why: { en: 'It can be done, but it is a lot of machinery for one row.', ar: 'ممكن، لكنه تعقيد كبير لصف واحد.' } },
        { text: { en: 'Flexbox', ar: 'flexbox' }, correct: true, why: { en: 'Right. One direction, and the content decides the sizes.', ar: 'صحيح. اتجاه واحد، والمحتوى يحدد الأحجام.' } },
      ],
    },
  ],
  reading: [
    { title: 'CSS Grid', source: 'web.dev', url: 'https://web.dev/learn/css/grid?hl=ar', note: { en: 'The grid from the first line to named areas. In Arabic.', ar: 'الشبكة من أول سطر إلى المناطق المسماة، بالعربية.' } },
    { title: 'CSS grid layout', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids', note: { en: 'Build a whole page with a grid. In English.', ar: 'ابنِ صفحة كاملة باستخدام الشبكة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
