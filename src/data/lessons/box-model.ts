import { near, px } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 24,
  intro: {
    en: 'To a browser, everything on a page is a rectangle: every word in a paragraph, every button, even a round picture. Once you see the boxes, most of CSS makes sense.',
    ar: 'كل ما في الصفحة مستطيل في نظر المتصفح: كل فقرة وكل زر وحتى الصورة الدائرية. وحين ترى الصناديق يصبح معظم CSS مفهومًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Four layers', ar: 'أربع طبقات' } },
    {
      type: 'list',
      items: {
        en: ['**Content**: the text or picture itself.', '**Padding**: space inside the box, between the content and the border. It has the background color of the box.', '**Border**: the line around it.', '**Margin**: space outside, which keeps the neighbors away. It is always transparent.'],
        ar: ['**المحتوى (content)**: النص أو الصورة نفسها.', '**الحشوة (padding)**: مسافة داخل الصندوق بين المحتوى والإطار، ولها لون خلفية الصندوق.', '**الإطار (border)**: الخط المحيط به.', '**الهامش (margin)**: مسافة في الخارج تُبعد الجيران، وهي شفافة دائمًا.'],
      },
    },
    { type: 'text', text: { en: 'Move the sliders and read the width under the drawing. Then tick the last box.', ar: 'حرّك أشرطة التمرير واقرأ العرض تحت الرسم، ثم فعّل الخيار الأخير.' } },
    { type: 'figure', figure: 'box' },
    { type: 'heading', text: { en: 'The surprise with width', ar: 'مفاجأة العرض' } },
    { type: 'text', text: { en: 'Normally `width` counts only the content, so padding and border make the box larger than you asked for. Almost every project therefore starts with this rule, which makes `width` mean the whole box:', ar: 'في العادة يحسب `width` المحتوى فقط، فتجعل الحشوة والإطار الصندوق أكبر مما طلبت. لذلك يبدأ كل مشروع تقريبًا بهذه القاعدة التي تجعل `width` تعني الصندوق كله:' } },
    { type: 'code', language: 'css', code: '* {\n  box-sizing: border-box;\n}', caption: { en: 'The star finds every element.', ar: 'النجمة تجد كل العناصر.' } },
    { type: 'heading', text: { en: 'One side, two sides, all sides', ar: 'جهة أو جهتان أو كل الجهات' } },
    {
      type: 'list',
      items: {
        en: ['`padding: 20px;` is for all four sides.', '`padding: 10px 24px;` is top and bottom, then left and right.', '`margin-bottom: 16px;` is for one side only.', '`margin: 0 auto;` with a width puts a box in the middle of the page.', '`padding-inline-start` is the side where the text starts: left in English, right in Arabic. Use it if your site speaks both.'],
        ar: ['`padding: 20px;` لكل الجهات الأربع.', '`padding: 10px 24px;` للأعلى والأسفل ثم لليسار واليمين.', '`margin-bottom: 16px;` لجهة واحدة فقط.', '`margin: 0 auto;` مع عرض محدد تضع الصندوق في منتصف الصفحة.', '`padding-inline-start` هي الجهة التي يبدأ منها النص: اليسار في الإنجليزية واليمين في العربية. استخدمها إذا كان موقعك باللغتين.'],
      },
    },
    {
      type: 'style',
      html: { en: '<p class="tip">Bring your own bag and save 5.</p>\n<a class="button" href="#">Order now</a>', ar: '<p class="tip">أحضر حقيبتك ووفّر 5.</p>\n<a class="button" href="#">اطلب الآن</a>' },
      css: '.tip {\n  padding: 16px 20px;\n  background: #e2f7f3;\n  border-inline-start: 6px solid teal;\n  border-radius: 8px;\n}\n\n.button {\n  display: inline-block;\n  padding: 12px 24px;\n  background: tomato;\n  color: black;\n  border-radius: 999px;\n}',
      caption: { en: 'Delete `display: inline-block` and add `margin-top: 60px` to the button. A link sits inside a line of text like a word, and there it has no margin above.', ar: 'احذف `display: inline-block` وأضف `margin-top: 60px` إلى الزر. يجلس الرابط داخل سطر النص كأنه كلمة، وهناك لا هامش فوقه.' },
    },
    { type: 'heading', text: { en: 'See the boxes on any website', ar: 'شاهد الصناديق في أي موقع' } },
    { type: 'text', text: { en: 'On a computer, right-click anything on a page and choose **Inspect**. The browser shows the HTML, the CSS rules that apply, and a drawing of the box with all its numbers. You can even change the values there. Nobody else sees it, and a reload brings everything back.', ar: 'على الحاسوب اضغط بالزر الأيمن على أي شيء في صفحة واختر **Inspect (فحص)**. يعرض المتصفح HTML وقواعد CSS المطبقة ورسمًا للصندوق بكل أرقامه. ويمكنك حتى تغيير القيم هناك. لن يرى ذلك غيرك، وإعادة التحميل تعيد كل شيء كما كان.' } },
    { type: 'note', text: { en: 'Pick a few distances, for example 8, 16, 24 and 40 pixels, and use only those. Pages look calm when the same spaces return.', ar: 'اختر مسافات قليلة، مثل 8 و16 و24 و40 بكسل، ولا تستخدم غيرها. تبدو الصفحات هادئة حين تتكرر المسافات نفسها.' } },
  ],
  exercise: {
    type: 'style',
    task: { en: 'Turn these two cramped boxes into friendly cards.', ar: 'حوّل هذين الصندوقين الضيقين إلى بطاقتين مريحتين.' },
    steps: {
      en: ['Give `.card` a padding of at least 16 pixels on every side.', 'Give it a border and round corners.', 'Keep at least 16 pixels between the two cards.', 'With all of this, each card must stay exactly 260 pixels wide.'],
      ar: ['أعطِ `.card` حشوة لا تقل عن 16 بكسل من كل جهة.', 'أعطها إطارًا وزوايا دائرية.', 'اترك 16 بكسل على الأقل بين البطاقتين.', 'ومع كل ذلك يجب أن يبقى عرض كل بطاقة 260 بكسل بالضبط.'],
    },
    html: {
      en: '<div class="card">\n  <h2>Olive bread</h2>\n  <p>Baked at six in the morning.</p>\n</div>\n<div class="card">\n  <h2>Baguette</h2>\n  <p>Best on the same day.</p>\n</div>',
      ar: '<div class="card">\n  <h2>خبز الزيتون</h2>\n  <p>يُخبز في السادسة صباحًا.</p>\n</div>\n<div class="card">\n  <h2>باغيت</h2>\n  <p>الأفضل في اليوم نفسه.</p>\n</div>',
    },
    starter: '.card {\n  width: 260px;\n  background: #fff3d6;\n}\n\n.card h2,\n.card p {\n  margin: 0;\n}\n',
    solution: '.card {\n  box-sizing: border-box;\n  width: 260px;\n  background: #fff3d6;\n  padding: 20px;\n  border: 2px solid #e0a75c;\n  border-radius: 16px;\n  margin-bottom: 16px;\n}\n\n.card h2,\n.card p {\n  margin: 0;\n}',
    checks: [
      { label: { en: 'Padding of at least 16 pixels on every side', ar: 'حشوة لا تقل عن 16 بكسل من كل جهة' }, test: ({ all }) => all('.card').every(({ style }) => [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft].every((side) => px(side) >= 16)) },
      { label: { en: 'A border you can see', ar: 'إطار ظاهر' }, test: ({ one }) => px(one('.card').style.borderTopWidth) >= 1 && one('.card').style.borderTopStyle !== 'none' },
      { label: { en: 'Round corners', ar: 'زوايا دائرية' }, test: ({ one }) => px(one('.card').style.borderTopLeftRadius) >= 4 },
      { label: { en: 'At least 16 pixels between the cards', ar: '16 بكسل على الأقل بين البطاقتين' }, test: ({ all }) => {
        const [first, second] = all('.card');
        return second.y - (first.y + first.height) >= 16;
      } },
      { label: { en: 'Still 260 pixels wide, with the padding', ar: 'ما زال العرض 260 بكسل مع الحشوة' }, test: ({ all }) => all('.card').every((card) => near(card.width, 260, 0.6) && px(card.style.paddingLeft) >= 16) },
    ],
  },
  quiz: [
    {
      text: { en: 'The text of a button touches its edge. What do you add?', ar: 'نص الزر يلامس حافته. ماذا تضيف؟' },
      options: [
        { text: { en: 'Margin', ar: 'هامشًا margin' }, why: { en: 'That moves the neighbors away. The text would still touch.', ar: 'هذا يُبعد الجيران، ويبقى النص ملامسًا للحافة.' } },
        { text: { en: 'Padding', ar: 'حشوة padding' }, correct: true, why: { en: 'Right. Padding is the space inside.', ar: 'صحيح. الحشوة هي المسافة في الداخل.' } },
        { text: { en: 'A thicker border', ar: 'إطارًا أكثر سمكًا' }, why: { en: 'Then the text touches a thicker line.', ar: 'عندها يلامس النص خطًا أكثر سمكًا.' } },
      ],
    },
    {
      text: { en: '`width: 200px; padding: 20px; border: 5px solid;` without `box-sizing`. How wide is the box?', ar: '`width: 200px; padding: 20px; border: 5px solid;` بدون `box-sizing`. ما عرض الصندوق؟' },
      options: [
        { text: { en: '250 pixels', ar: '250 بكسل' }, correct: true, why: { en: 'Right. 200, plus 20 and 5 on each of the two sides.', ar: 'صحيح. 200 مع 20 و5 في كل من الجهتين.' } },
        { text: { en: '200 pixels', ar: '200 بكسل' }, why: { en: 'Only with `box-sizing: border-box`.', ar: 'فقط مع `box-sizing: border-box`.' } },
        { text: { en: '225 pixels', ar: '225 بكسل' }, why: { en: 'You counted one side. There are two.', ar: 'حسبت جهة واحدة، وهناك جهتان.' } },
      ],
    },
    {
      text: { en: 'What does `margin: 10px 30px;` mean?', ar: 'ماذا تعني `margin: 10px 30px;`؟' },
      options: [
        { text: { en: '10 at the top, 30 at the bottom', ar: '10 في الأعلى و30 في الأسفل' }, why: { en: 'The first value is for both of them.', ar: 'القيمة الأولى للاثنين معًا.' } },
        { text: { en: '10 on the left and right, 30 above and below', ar: '10 لليسار واليمين و30 للأعلى والأسفل' }, why: { en: 'Nearly, but the other way around.', ar: 'قريب، لكن بالعكس.' } },
        { text: { en: '10 above and below, 30 on the left and right', ar: '10 للأعلى والأسفل و30 لليسار واليمين' }, correct: true, why: { en: 'Right. Vertical first, then horizontal.', ar: 'صحيح. العمودي أولًا ثم الأفقي.' } },
      ],
    },
  ],
  reading: [
    { title: 'نموذج المربع', source: 'web.dev', url: 'https://web.dev/learn/css/box-model?hl=ar', note: { en: 'The box model in detail. In Arabic.', ar: 'نموذج الصندوق بالتفصيل، بالعربية.' } },
    { title: 'The box model', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model', note: { en: 'More about inline and block boxes. In English.', ar: 'المزيد عن الصناديق السطرية والكتلية. بالإنجليزية.' } },
  ],
} satisfies Lesson;
