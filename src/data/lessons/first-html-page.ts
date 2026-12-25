import type { Lesson } from '../types';

export default {
  minutes: 20,
  intro: {
    en: 'HTML is the content of every website. In this lesson you will write a real page and watch it appear as you type.',
    ar: 'HTML هي محتوى كل موقع. في هذا الدرس ستكتب صفحة حقيقية وتراها تظهر وأنت تكتب.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Tags give text a meaning', ar: 'الوسوم تعطي النص معنى' } },
    {
      type: 'text',
      text: {
        en: 'A browser can’t tell which words are the title and which are a paragraph. You tell it with **tags**. A tag is a short name between angle brackets, such as `<h1>`.',
        ar: 'لا يعرف المتصفح أي الكلمات عنوان وأيها فقرة. أنت تخبره بذلك عن طريق **الوسوم**. والوسم اسم قصير بين قوسين مثل `<h1>`.',
      },
    },
    { type: 'figure', figure: 'tag' },
    {
      type: 'text',
      text: {
        en: 'Most tags come in pairs. The first opens, and the second closes with a slash. Both together, with the content between them, are called an **element**.',
        ar: 'تأتي معظم الوسوم أزواجًا: الأول يفتح والثاني يغلق بشرطة مائلة. ويسمى الاثنان مع المحتوى بينهما **عنصرًا**.',
      },
    },
    { type: 'heading', text: { en: 'The elements you will use most', ar: 'العناصر التي ستستخدمها أكثر' } },
    {
      type: 'list',
      items: {
        en: [
          '`<h1>` to `<h6>` are headings. `<h1>` is the main title, and a page normally has one.',
          '`<p>` is a paragraph.',
          '`<ul>` is a list, and every item inside it is an `<li>`.',
          '`<strong>` marks important words.',
        ],
        ar: [
          'من `<h1>` إلى `<h6>` عناوين. و`<h1>` هو العنوان الرئيسي، وللصفحة عادة عنوان رئيسي واحد.',
          '`<p>` فقرة.',
          '`<ul>` قائمة، وكل عنصر داخلها هو `<li>`.',
          '`<strong>` يميز الكلمات المهمة.',
        ],
      },
    },
    {
      type: 'page',
      code: {
        en: `<h1>Sara's Bakery</h1>
<p>Fresh bread, <strong>every morning</strong>.</p>
<ul>
  <li>Sourdough</li>
  <li>Olive bread</li>
</ul>`,
        ar: `<h1>مخبز سارة</h1>
<p>خبز طازج <strong>كل صباح</strong>.</p>
<ul>
  <li>خبز العجين المخمر</li>
  <li>خبز الزيتون</li>
</ul>`,
      },
      caption: { en: 'Change it and watch the page. What happens when you delete a closing tag?', ar: 'غيّر الشيفرة وراقب الصفحة. ماذا يحدث حين تحذف وسم إغلاق؟' },
    },
    { type: 'heading', text: { en: 'Elements live inside each other', ar: 'العناصر تعيش داخل بعضها' } },
    {
      type: 'text',
      text: {
        en: 'In the example, each `<li>` sits inside the `<ul>`. This is called **nesting**. Close elements in the reverse order: the last one you opened is the first one you close. The spaces at the start of a line don’t change the page. They help people see what is inside what.',
        ar: 'في المثال يقع كل `<li>` داخل `<ul>`. ويسمى هذا **التداخل**. أغلق العناصر بترتيب معاكس: آخر عنصر فتحته هو أول عنصر تغلقه. المسافات في بداية السطر لا تغيّر الصفحة، لكنها تساعد الناس على رؤية ما بداخل ماذا.',
      },
    },
    {
      type: 'note',
      text: {
        en: 'Choose a tag for its meaning, not for its size. If a heading looks too big, you will change its size later with CSS.',
        ar: 'اختر الوسم حسب معناه لا حسب حجمه. إذا بدا العنوان كبيرًا فستغيّر حجمه لاحقًا باستخدام CSS.',
      },
    },
  ],
  exercise: {
    type: 'html',
    task: {
      en: 'Write a small page about yourself. Give it one main heading, a paragraph, and a list of at least three things you like.',
      ar: 'اكتب صفحة صغيرة عن نفسك. ضع فيها عنوانًا رئيسيًا واحدًا وفقرة وقائمة من ثلاثة أشياء تحبها على الأقل.',
    },
    starter: {
      en: `<h1>Hello, I am ...</h1>

`,
      ar: `<h1>مرحبًا، أنا ...</h1>

`,
    },
    solution: {
      en: `<h1>Hello, I am Lina</h1>
<p>I study computer science in Alexandria.</p>
<ul>
  <li>Football</li>
  <li>Old maps</li>
  <li>Mango juice</li>
</ul>`,
      ar: `<h1>مرحبًا، أنا لينا</h1>
<p>أدرس علوم الحاسوب في الإسكندرية.</p>
<ul>
  <li>كرة القدم</li>
  <li>الخرائط القديمة</li>
  <li>عصير المانجو</li>
</ul>`,
    },
    checks: [
      {
        label: { en: 'One `<h1>` with your own text', ar: 'عنصر `<h1>` واحد فيه نص من كتابتك' },
        test: (doc) => {
          const headings = doc.querySelectorAll('h1');
          const text = headings[0]?.textContent?.trim() ?? '';
          return headings.length === 1 && text !== '' && !text.includes('...');
        },
      },
      {
        label: { en: 'A `<p>` with a sentence in it', ar: 'عنصر `<p>` فيه جملة' },
        test: (doc) => [...doc.querySelectorAll('p')].some((p) => (p.textContent?.trim().length ?? 0) >= 10),
      },
      {
        label: { en: 'A `<ul>` with at least three `<li>` items', ar: 'عنصر `<ul>` فيه ثلاثة عناصر `<li>` على الأقل' },
        test: (doc) =>
          [...doc.querySelectorAll('ul')].some(
            (ul) => [...ul.children].filter((child) => child.tagName === 'LI' && child.textContent?.trim()).length >= 3,
          ),
      },
    ],
  },
  quiz: [
    {
      text: { en: 'Which one is a correct paragraph?', ar: 'أي مما يلي فقرة صحيحة؟' },
      options: [
        { text: { en: '`<p>Hello<p>`', ar: '`<p>Hello<p>`' }, why: { en: 'The second tag needs a slash to close: `</p>`.', ar: 'الوسم الثاني يحتاج إلى شرطة مائلة للإغلاق: `</p>`.' } },
        { text: { en: '`<p>Hello</p>`', ar: '`<p>Hello</p>`' }, correct: true, why: { en: 'Right. It opens, holds the text, and closes.', ar: 'صحيح. يفتح ثم يحمل النص ثم يغلق.' } },
        { text: { en: '`(p)Hello(/p)`', ar: '`(p)Hello(/p)`' }, why: { en: 'Tags use angle brackets, `<` and `>`.', ar: 'تستخدم الوسوم القوسين `<` و`>`.' } },
      ],
    },
    {
      text: { en: 'Where does an `<li>` belong?', ar: 'أين يوضع العنصر `<li>`؟' },
      options: [
        { text: { en: 'Inside a list such as `<ul>`', ar: 'داخل قائمة مثل `<ul>`' }, correct: true, why: { en: 'Right. `li` is short for list item.', ar: 'صحيح. `li` اختصار لـ list item أي عنصر قائمة.' } },
        { text: { en: 'Inside an `<h1>`', ar: 'داخل `<h1>`' }, why: { en: 'A heading holds a title, not list items.', ar: 'العنوان يحمل اسمًا لا عناصر قائمة.' } },
        { text: { en: 'Anywhere, alone', ar: 'في أي مكان وحده' }, why: { en: 'It needs a list around it.', ar: 'يحتاج إلى قائمة تحيط به.' } },
      ],
    },
    {
      text: { en: 'You want smaller text for a subtitle. What should you do?', ar: 'تريد نصًا أصغر لعنوان فرعي. ماذا تفعل؟' },
      options: [
        { text: { en: 'Use `<h6>` because it looks small', ar: 'أستخدم `<h6>` لأنه يبدو صغيرًا' }, why: { en: 'Then the page says it is a sixth-level heading, which is not what you mean.', ar: 'عندها تقول الصفحة إنه عنوان من المستوى السادس، وهذا ليس قصدك.' } },
        { text: { en: 'Use the tag with the right meaning, and change the size with CSS', ar: 'أستخدم الوسم ذا المعنى الصحيح وأغيّر الحجم باستخدام CSS' }, correct: true, why: { en: 'Right. HTML is for meaning, and CSS is for looks.', ar: 'صحيح. HTML للمعنى وCSS للشكل.' } },
        { text: { en: 'Leave the tags out', ar: 'أكتبه دون وسوم' }, why: { en: 'Then the browser doesn’t know what the text is.', ar: 'عندها لا يعرف المتصفح ما هذا النص.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Headings and paragraphs',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs',
      note: { en: 'More practice with headings and structure. In English.', ar: 'تدريب إضافي على العناوين والبنية. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
