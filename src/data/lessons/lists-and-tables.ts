import { all, isFilled } from '../../html/checks';
import type { Lesson } from '../types';

const rowsOf = (doc: Document) => [...(doc.querySelector('table')?.rows ?? [])];

export default {
  minutes: 22,
  intro: {
    en: 'A recipe has steps, a menu has dishes, and a timetable has rows and columns. HTML has an element for each of them, and choosing the right one does half of the work.',
    ar: 'للوصفة خطوات، وللقائمة أطباق، وللجدول الدراسي صفوف وأعمدة. وفي HTML عنصر لكل منها، واختيار العنصر المناسب ينجز نصف العمل.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Two kinds of list', ar: 'نوعان من القوائم' } },
    {
      type: 'text',
      text: {
        en: 'Ask one question: **would it matter if I mixed the items?** If not, use `<ul>`, an unordered list with dots. If yes, use `<ol>`, an ordered list. The browser counts for you, so a new step in the middle never means renumbering.',
        ar: 'اسأل سؤالًا واحدًا: **هل يهم لو خلطت العناصر؟** إذا كان الجواب لا فاستخدم `<ul>`، وهي قائمة غير مرتبة بنقاط. وإذا كان نعم فاستخدم `<ol>`، وهي قائمة مرتبة. المتصفح يعدّ عنك، فلا تعيد الترقيم حين تضيف خطوة في المنتصف.',
      },
    },
    {
      type: 'page',
      code: {
        en: '<h2>You need</h2>\n<ul>\n  <li>Mint</li>\n  <li>Tea</li>\n  <li>Sugar</li>\n</ul>\n\n<h2>Steps</h2>\n<ol>\n  <li>Boil the water</li>\n  <li>Add the tea and wait 3 minutes</li>\n  <li>Add the mint</li>\n</ol>',
        ar: '<h2>تحتاج إلى</h2>\n<ul>\n  <li>نعناع</li>\n  <li>شاي</li>\n  <li>سكر</li>\n</ul>\n\n<h2>الخطوات</h2>\n<ol>\n  <li>اغلِ الماء</li>\n  <li>أضف الشاي وانتظر 3 دقائق</li>\n  <li>أضف النعناع</li>\n</ol>',
      },
      caption: { en: 'Add a step between 1 and 2 and watch the numbers.', ar: 'أضف خطوة بين 1 و2 وراقب الأرقام.' },
    },
    { type: 'heading', text: { en: 'A list inside a list', ar: 'قائمة داخل قائمة' } },
    { type: 'text', text: { en: 'An item can hold a whole list of its own. Put the inner list **inside** the `<li>`, before that `<li>` closes. Menus on websites are often built this way.', ar: 'يستطيع العنصر أن يحمل قائمة كاملة خاصة به. ضع القائمة الداخلية **داخل** `<li>` قبل إغلاقه. وكثيرًا ما تُبنى قوائم المواقع بهذه الطريقة.' } },
    { type: 'code', language: 'markup', code: '<ul>\n  <li>Drinks\n    <ul>\n      <li>Tea</li>\n      <li>Juice</li>\n    </ul>\n  </li>\n  <li>Bread</li>\n</ul>' },
    { type: 'heading', text: { en: 'Tables are for data', ar: 'الجداول للبيانات' } },
    { type: 'text', text: { en: 'Use a table when each value belongs to a row **and** a column. You write it row by row:', ar: 'استخدم الجدول حين تنتمي كل قيمة إلى صف **و**عمود. وتكتبه صفًا بعد صف:' } },
    {
      type: 'list',
      items: {
        en: ['`<table>` holds everything, and `<caption>` gives it a title.', '`<tr>` is one row (table row).', '`<th>` is a heading of a column or a row (table heading).', '`<td>` is a normal cell (table data).'],
        ar: ['`<table>` يضم كل شيء، و`<caption>` يعطيه عنوانًا.', '`<tr>` صف واحد (table row).', '`<th>` عنوان عمود أو صف (table heading).', '`<td>` خلية عادية (table data).'],
      },
    },
    {
      type: 'page',
      code: {
        en: '<table>\n  <caption>Opening hours</caption>\n  <tr>\n    <th scope="col">Day</th>\n    <th scope="col">Opens</th>\n    <th scope="col">Closes</th>\n  </tr>\n  <tr>\n    <th scope="row">Saturday</th>\n    <td>8:00</td>\n    <td>22:00</td>\n  </tr>\n  <tr>\n    <th scope="row">Friday</th>\n    <td>14:00</td>\n    <td>23:00</td>\n  </tr>\n</table>',
        ar: '<table>\n  <caption>أوقات العمل</caption>\n  <tr>\n    <th scope="col">اليوم</th>\n    <th scope="col">يفتح</th>\n    <th scope="col">يغلق</th>\n  </tr>\n  <tr>\n    <th scope="row">السبت</th>\n    <td>8:00</td>\n    <td>22:00</td>\n  </tr>\n  <tr>\n    <th scope="row">الجمعة</th>\n    <td>14:00</td>\n    <td>23:00</td>\n  </tr>\n</table>',
      },
      caption: { en: 'The thin lines come from this app. Without CSS, a table has none.', ar: 'الخطوط الرفيعة من هذا التطبيق. فالجدول بلا CSS ليس له خطوط.' },
    },
    { type: 'text', text: { en: '`scope` says whether a heading belongs to its column or its row. With it, a screen reader can say "Friday, opens, 14:00" instead of only "14:00".', ar: 'تحدد `scope` هل ينتمي العنوان إلى عموده أم إلى صفه. وبها يستطيع قارئ الشاشة أن يقول «الجمعة، يفتح، 14:00» بدل «14:00» فقط.' } },
    { type: 'note', text: { en: 'In old code you will see tables used to place menus and pictures. People did that before CSS could. Today it only makes pages hard to read on a phone.', ar: 'سترى في الشيفرات القديمة جداول تُستخدم لترتيب القوائم والصور. فعل الناس ذلك قبل أن تستطيع CSS القيام به، أما اليوم فهو يجعل الصفحة صعبة القراءة على الهاتف.' } },
  ],
  exercise: {
    type: 'html',
    task: { en: 'Write a page for your favorite recipe: the steps in order, and a table of what it needs and how much.', ar: 'اكتب صفحة لوصفتك المفضلة: الخطوات بالترتيب، وجدولًا بما تحتاجه والكمية.' },
    starter: {
      en: '<h1>...</h1>\n\n<h2>Steps</h2>\n\n<h2>You need</h2>\n<table>\n  <tr>\n    <th scope="col">What</th>\n    <th scope="col">How much</th>\n  </tr>\n</table>\n',
      ar: '<h1>...</h1>\n\n<h2>الخطوات</h2>\n\n<h2>تحتاج إلى</h2>\n<table>\n  <tr>\n    <th scope="col">المكوّن</th>\n    <th scope="col">الكمية</th>\n  </tr>\n</table>\n',
    },
    solution: {
      en: '<h1>Mint tea</h1>\n\n<h2>Steps</h2>\n<ol>\n  <li>Boil the water</li>\n  <li>Add the tea</li>\n  <li>Add the mint</li>\n</ol>\n\n<h2>You need</h2>\n<table>\n  <caption>For two people</caption>\n  <tr>\n    <th scope="col">What</th>\n    <th scope="col">How much</th>\n  </tr>\n  <tr>\n    <td>Water</td>\n    <td>2 cups</td>\n  </tr>\n  <tr>\n    <td>Mint</td>\n    <td>5 leaves</td>\n  </tr>\n</table>',
      ar: '<h1>شاي بالنعناع</h1>\n\n<h2>الخطوات</h2>\n<ol>\n  <li>اغلِ الماء</li>\n  <li>أضف الشاي</li>\n  <li>أضف النعناع</li>\n</ol>\n\n<h2>تحتاج إلى</h2>\n<table>\n  <caption>لشخصين</caption>\n  <tr>\n    <th scope="col">المكوّن</th>\n    <th scope="col">الكمية</th>\n  </tr>\n  <tr>\n    <td>ماء</td>\n    <td>كوبان</td>\n  </tr>\n  <tr>\n    <td>نعناع</td>\n    <td>5 أوراق</td>\n  </tr>\n</table>',
    },
    checks: [
      { label: { en: 'An `<h1>` with the name of the dish', ar: '`<h1>` فيه اسم الطبق' }, test: (doc) => isFilled(doc.querySelector('h1')) },
      { label: { en: 'At least three steps in an ordered list', ar: 'ثلاث خطوات على الأقل في قائمة مرتبة' }, test: (doc) => all(doc, 'ol').some((list) => all(list, ':scope > li').filter((item) => isFilled(item)).length >= 3) },
      { label: { en: 'A table with a `<caption>`', ar: 'جدول له `<caption>`' }, test: (doc) => isFilled(doc.querySelector('table > caption')) },
      { label: { en: 'Two more rows below the headings, with all cells filled', ar: 'صفان إضافيان تحت العناوين وكل خلاياهما مملوءة' }, test: (doc) => rowsOf(doc).filter((row) => row.querySelector('td') && [...row.cells].every((cell) => isFilled(cell))).length >= 2 },
      { label: { en: 'Every row has the same number of cells', ar: 'عدد الخلايا متساوٍ في كل الصفوف' }, test: (doc) => rowsOf(doc).length >= 3 && new Set(rowsOf(doc).map((row) => row.cells.length)).size === 1 },
    ],
  },
  quiz: [
    {
      text: { en: 'Which one should be an `<ol>`?', ar: 'أي مما يلي يجب أن يكون `<ol>`؟' },
      options: [
        { text: { en: 'The colors a shirt comes in', ar: 'ألوان القميص المتوفرة' }, why: { en: 'Mix them and nothing changes, so `<ul>`.', ar: 'اخلطها ولن يتغير شيء، إذن `<ul>`.' } },
        { text: { en: 'Directions to your house', ar: 'خطوات الوصول إلى بيتك' }, correct: true, why: { en: 'Right. In another order you end up somewhere else.', ar: 'صحيح. بترتيب آخر تصل إلى مكان آخر.' } },
        { text: { en: 'Your hobbies', ar: 'هواياتك' }, why: { en: 'Their order means nothing, unless you made a ranking.', ar: 'ترتيبها لا يعني شيئًا إلا إذا كنت ترتّبها حسب الأفضلية.' } },
      ],
    },
    {
      text: { en: 'What does `<tr>` hold?', ar: 'ماذا يضم `<tr>`؟' },
      options: [
        { text: { en: 'The cells of one row', ar: 'خلايا صف واحد' }, correct: true, why: { en: 'Right. HTML tables are written row by row.', ar: 'صحيح. تُكتب جداول HTML صفًا بعد صف.' } },
        { text: { en: 'The cells of one column', ar: 'خلايا عمود واحد' }, why: { en: 'There is no element around a column’s cells. A column appears when rows stand under each other.', ar: 'لا يوجد عنصر يحيط بخلايا العمود. يظهر العمود حين تصطف الصفوف تحت بعضها.' } },
        { text: { en: 'The title of the table', ar: 'عنوان الجدول' }, why: { en: 'That is `<caption>`.', ar: 'ذلك هو `<caption>`.' } },
      ],
    },
    {
      text: { en: 'You want a photo on one side and text on the other. Should you use a table?', ar: 'تريد صورة في جانب ونصًا في الجانب الآخر. هل تستخدم جدولًا؟' },
      options: [
        { text: { en: 'Yes, with two columns', ar: 'نعم، بعمودين' }, why: { en: 'It would look right on a computer, but a screen reader announces a table that isn’t one, and a phone has no room for it.', ar: 'سيبدو جيدًا على الحاسوب، لكن قارئ الشاشة سيعلن عن جدول غير حقيقي، ولا مكان له على الهاتف.' } },
        { text: { en: 'Yes, but without `<th>`', ar: 'نعم، لكن بدون `<th>`' }, why: { en: 'Then it is still a table without data.', ar: 'يبقى جدولًا بلا بيانات.' } },
        { text: { en: 'No, that is a job for CSS', ar: 'لا، هذه مهمة CSS' }, correct: true, why: { en: 'Right. You will learn it in the next stage.', ar: 'صحيح. ستتعلمها في المرحلة التالية.' } },
      ],
    },
  ],
  reading: [
    { title: 'القوائم', source: 'web.dev', url: 'https://web.dev/learn/html/lists?hl=ar', note: { en: 'All kinds of lists. In Arabic.', ar: 'كل أنواع القوائم، بالعربية.' } },
    { title: 'الجداول', source: 'web.dev', url: 'https://web.dev/learn/html/tables?hl=ar', note: { en: 'Larger tables and cells that span several columns. In Arabic.', ar: 'جداول أكبر وخلايا تمتد على عدة أعمدة، بالعربية.' } },
    { title: 'HTML table basics', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics', note: { en: 'Practice with tables. In English.', ar: 'تدريب على الجداول. بالإنجليزية.' } },
  ],
} satisfies Lesson;
