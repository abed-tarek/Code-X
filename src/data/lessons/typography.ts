import { contrast } from '../../css/color';
import { behind, px } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 22,
  intro: {
    en: 'Most of the web is text. If reading is easy, people stay. You need only a handful of properties, and good values for them.',
    ar: 'معظم الويب نص. إذا كانت القراءة سهلة بقي الناس. لا تحتاج إلا إلى خصائص قليلة وقيم جيدة لها.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Choose a font', ar: 'اختر خطًا' } },
    { type: 'text', text: { en: '`font-family` is a wish list. The browser takes the first font that is installed, and the last word is a safe group such as `sans-serif` or `serif`. `system-ui` is the font of the visitor’s own device, which costs nothing to load.', ar: '`font-family` قائمة أمنيات. يأخذ المتصفح أول خط متوفر، والكلمة الأخيرة مجموعة آمنة مثل `sans-serif` أو `serif`. أما `system-ui` فهو خط جهاز الزائر نفسه، ولا يحتاج إلى تحميل.' } },
    { type: 'code', language: 'css', code: 'body {\n  font-family: "Readex Pro", system-ui, sans-serif;\n}' },
    { type: 'text', text: { en: 'A font that isn’t on the device has to be loaded, for example from Google Fonts, which gives you the lines to copy. Two families are enough for a page. **Check that the font has your letters:** many beautiful fonts have no Arabic, and the browser quietly uses another one for it.', ar: 'الخط غير الموجود على الجهاز يجب تحميله، مثلًا من Google Fonts الذي يعطيك الأسطر لتنسخها. ويكفي خطان للصفحة. **تأكد أن الخط يحتوي على حروفك:** فكثير من الخطوط الجميلة بلا عربية، فيستخدم المتصفح لها خطًا آخر دون أن يخبرك.' } },
    { type: 'heading', text: { en: 'Four numbers that make text readable', ar: 'أربعة أرقام تجعل النص مقروءًا' } },
    {
      type: 'list',
      items: {
        en: [
          '**Size:** at least `16px` for normal text. Better is `1rem`, which grows when a visitor has chosen larger text in the browser.',
          '**Line height:** `1.5` to `1.7`. Arabic letters need the larger values, because of their marks above and below.',
          '**Line length:** 45 to 75 letters. `max-width: 65ch` does it, as `ch` is the width of one character.',
          '**Contrast:** at least 4.5 between the text and its background.',
        ],
        ar: [
          '**الحجم:** لا يقل عن `16px` للنص العادي. والأفضل `1rem` لأنه يكبر حين يختار الزائر نصًا أكبر في متصفحه.',
          '**ارتفاع السطر:** من `1.5` إلى `1.7`. وتحتاج العربية إلى القيم الأكبر بسبب النقاط والحركات فوق الحروف وتحتها.',
          '**طول السطر:** من 45 إلى 75 حرفًا. تحققه `max-width: 65ch` لأن `ch` هو عرض حرف واحد.',
          '**التباين:** لا يقل عن 4.5 بين النص وخلفيته.',
        ],
      },
    },
    { type: 'text', text: { en: 'Light gray text looks elegant on a designer’s large screen. Find the lightest gray that still passes:', ar: 'يبدو النص الرمادي الفاتح أنيقًا على شاشة المصمم الكبيرة. ابحث عن أفتح رمادي ما زال ينجح:' } },
    { type: 'figure', figure: 'contrast' },
    { type: 'heading', text: { en: 'Show what is important', ar: 'أظهر المهم' } },
    { type: 'text', text: { en: 'Readers scan first and read later. Give them clear steps: a heading that is really larger, normal text, and small text for the rest. Change size **or** weight **or** color. Using all three at once shouts.', ar: 'يمرّ القارئ بعينيه أولًا ثم يقرأ. أعطه درجات واضحة: عنوان أكبر فعلًا، ونص عادي، ونص صغير للباقي. غيّر الحجم **أو** السُّمك **أو** اللون. واستخدام الثلاثة معًا يشبه الصراخ.' } },
    {
      type: 'style',
      html: { en: '<p class="date">12 May</p>\n<h2>The oven is back</h2>\n<p>After two weeks of repairs, we bake again from tomorrow. Come early.</p>', ar: '<p class="date">12 مايو</p>\n<h2>عاد الفرن</h2>\n<p>بعد أسبوعين من الإصلاح نعود إلى الخبز ابتداءً من الغد. تعالوا مبكرًا.</p>' },
      css: 'body {\n  font-size: 1rem;\n  line-height: 1.6;\n  color: #22333b;\n}\n\n.date {\n  margin: 0;\n  font-size: 0.875rem;\n  color: #5c6b73;\n}\n\nh2 {\n  margin: 0;\n  font-size: 1.75rem;\n  line-height: 1.3;\n}',
      caption: { en: 'Change the numbers of `h2`. At which size does it stop looking like a heading?', ar: 'غيّر أرقام `h2`. عند أي حجم يتوقف عن الظهور كعنوان؟' },
    },
    { type: 'note', text: { en: '`letter-spacing` and `text-transform: uppercase` are for Latin letters only. Space between Arabic letters breaks the joins that hold a word together.', ar: 'الخاصيتان `letter-spacing` و`text-transform: uppercase` للحروف اللاتينية فقط. فالمسافات بين الحروف العربية تكسر اتصال الكلمة.' } },
  ],
  exercise: {
    type: 'style',
    task: { en: 'The words of this article are good, but nobody will finish it. Make it comfortable to read.', ar: 'كلمات هذا المقال جيدة، لكن لن يكمله أحد. اجعل قراءته مريحة.' },
    html: {
      en: '<article>\n  <h1>Why bread rises</h1>\n  <p>Yeast is alive. It eats the sugar in the flour and gives off tiny bubbles of gas. The dough is stretchy and holds them, so it grows like a balloon.</p>\n  <p>Give it time. Slow dough has more flavor, and a cold night in the fridge does more for bread than any secret ingredient.</p>\n</article>',
      ar: '<article>\n  <h1>لماذا ينتفخ الخبز؟</h1>\n  <p>الخميرة كائن حي. تأكل السكر الموجود في الدقيق وتُخرج فقاعات غاز صغيرة. والعجين مرن فيحتفظ بها وينمو مثل البالون.</p>\n  <p>امنحه الوقت. العجين البطيء أغنى بالنكهة، وليلة باردة في الثلاجة تفيد الخبز أكثر من أي مكوّن سري.</p>\n</article>',
    },
    starter: 'article {\n  font-size: 12px;\n  line-height: 1.1;\n  color: #b5b5b5;\n}\n\nh1 {\n  font-size: 14px;\n}\n',
    solution: 'article {\n  max-width: 60ch;\n  margin: 0 auto;\n  font-size: 1.125rem;\n  line-height: 1.7;\n  color: #22333b;\n}\n\nh1 {\n  font-size: 2.25rem;\n  line-height: 1.3;\n}',
    checks: [
      { label: { en: 'Paragraphs of at least 16 pixels', ar: 'فقرات لا يقل حجمها عن 16 بكسل' }, test: ({ all }) => all('p').every((text) => px(text.style.fontSize) >= 16) },
      { label: { en: 'Lines with air between them: 1.5 or more', ar: 'أسطر بينها متنفس: 1.5 أو أكثر' }, test: ({ all }) => all('p').every((text) => px(text.style.lineHeight) >= 1.49 * px(text.style.fontSize)) },
      { label: { en: 'Lines that don’t run across the whole screen', ar: 'أسطر لا تمتد على عرض الشاشة كله' }, test: ({ all }) => all('p', 1000).every((text) => text.width >= 280 && text.width <= 42 * px(text.style.fontSize)) },
      { label: { en: 'Text with a contrast of at least 4.5', ar: 'نص تباينه 4.5 على الأقل' }, test: ({ all, one }) => all('p, h1').every((text) => contrast(text.ink, behind(text, one('article'), one('body'))) >= 4.5) },
      { label: { en: 'A heading at least 1.6 times as large as the text', ar: 'عنوان أكبر من النص 1.6 مرة على الأقل' }, test: ({ one }) => px(one('h1').style.fontSize) >= 1.6 * px(one('p').style.fontSize) },
    ],
    widths: [1000],
  },
  quiz: [
    {
      text: { en: 'Why `font-size: 1rem` instead of `16px`?', ar: 'لماذا `font-size: 1rem` بدل `16px`؟' },
      options: [
        { text: { en: 'It loads faster', ar: 'لأنه أسرع في التحميل' }, why: { en: 'The size of text doesn’t change how fast it loads.', ar: 'حجم النص لا يغيّر سرعة تحميله.' } },
        { text: { en: 'It follows the text size people chose in their browser', ar: 'لأنه يتبع حجم النص الذي اختاره الناس في متصفحهم' }, correct: true, why: { en: 'Right. For someone with weak eyes, that is a big difference.', ar: 'صحيح. وهذا فرق كبير لمن بصره ضعيف.' } },
        { text: { en: 'Pixels are no longer allowed', ar: 'لأن البكسل لم يعد مسموحًا' }, why: { en: 'They are, and they are fine for borders and small distances.', ar: 'ما زال مسموحًا، ومناسبًا للإطارات والمسافات الصغيرة.' } },
      ],
    },
    {
      text: { en: 'A line of text runs across a very wide screen. What is the problem?', ar: 'سطر نص يمتد على شاشة عريضة جدًا. ما المشكلة؟' },
      options: [
        { text: { en: 'At its end, the eye can’t find the start of the next line', ar: 'عند نهايته لا تجد العين بداية السطر التالي' }, correct: true, why: { en: 'Right. `max-width` solves it.', ar: 'صحيح. و`max-width` تحل ذلك.' } },
        { text: { en: 'The text gets smaller', ar: 'يصغر النص' }, why: { en: 'The size stays the same. Think about the way back to the left, or to the right in Arabic.', ar: 'الحجم لا يتغير. فكّر في طريق عودة العين إلى بداية السطر.' } },
        { text: { en: 'There is none', ar: 'لا مشكلة' }, why: { en: 'Try reading three such lines aloud without losing your place.', ar: 'جرّب قراءة ثلاثة أسطر كهذه بصوت مسموع دون أن تضيع.' } },
      ],
    },
    {
      text: { en: 'What happens with `font-family: "Pretty Font", sans-serif` if the font isn’t there?', ar: 'ماذا يحدث مع `font-family: "Pretty Font", sans-serif` إذا لم يكن الخط موجودًا؟' },
      options: [
        { text: { en: 'The text disappears', ar: 'يختفي النص' }, why: { en: 'The browser would rather show the words in another font.', ar: 'يفضّل المتصفح عرض الكلمات بخط آخر.' } },
        { text: { en: 'An error stops the page', ar: 'يوقف خطأ الصفحة' }, why: { en: 'CSS never stops a page. It skips what it can’t do.', ar: 'لا توقف CSS الصفحة أبدًا، بل تتجاوز ما لا تستطيع فعله.' } },
        { text: { en: 'A simple font from the device is used', ar: 'يُستخدم خط بسيط من الجهاز' }, correct: true, why: { en: 'Right. That is what the last word is for.', ar: 'صحيح. لهذا وُضعت الكلمة الأخيرة.' } },
      ],
    },
  ],
  reading: [
    { title: 'النص وأسلوب الخط', source: 'web.dev', url: 'https://web.dev/learn/css/typography?hl=ar', note: { en: 'Fonts and text in detail. In Arabic.', ar: 'الخطوط والنصوص بالتفصيل، بالعربية.' } },
    { title: 'Web fonts', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling/Web_fonts', note: { en: 'How to load a font of your own. In English.', ar: 'كيف تحمّل خطًا من اختيارك. بالإنجليزية.' } },
  ],
} satisfies Lesson;
