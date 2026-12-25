import { reactsTo, seconds } from '../../css/checks';
import type { Lesson } from '../types';

export default {
  minutes: 22,
  intro: {
    en: 'A good page answers. You point at a button and it lights up, you press it and it moves a little. These small answers take three lines of CSS and make a page feel alive.',
    ar: 'الصفحة الجيدة تستجيب. تشير إلى زر فيضيء، وتضغطه فيتحرك قليلًا. هذه الاستجابات الصغيرة تحتاج إلى ثلاثة أسطر من CSS وتجعل الصفحة حية.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Rules for a moment', ar: 'قواعد للحظة' } },
    { type: 'text', text: { en: 'A colon after a selector adds a **state**. The rule counts only while the element is in it.', ar: 'النقطتان بعد المحدد تضيفان **حالة**. ولا تُطبق القاعدة إلا أثناء وجود العنصر فيها.' } },
    {
      type: 'list',
      items: {
        en: ['`:hover`: the mouse is over it. Phones have no mouse, so never hide anything important there.', '`:active`: it is being pressed.', '`:focus-visible`: somebody reached it with the keyboard. It must be easy to see.', '`:disabled`: a button or field that is switched off.'],
        ar: ['`:hover`: الفأرة فوقه. لا فأرة في الهواتف، فلا تُخفِ فيها شيئًا مهمًا.', '`:active`: يُضغط الآن.', '`:focus-visible`: وصل إليه شخص بلوحة المفاتيح. ويجب أن يكون واضحًا.', '`:disabled`: زر أو حقل معطّل.'],
      },
    },
    { type: 'heading', text: { en: 'From a jump to a movement', ar: 'من القفزة إلى الحركة' } },
    { type: 'text', text: { en: 'Without help, the new style appears at once. `transition` tells the browser which property should change slowly, and how long it takes. Point at the button, or tap it.', ar: 'بدون مساعدة يظهر الشكل الجديد فجأة. تخبر `transition` المتصفح أي خاصية تتغير تدريجيًا وكم تستغرق. أشر إلى الزر أو المسه.' } },
    {
      type: 'style',
      html: { en: '<button class="order">Order now</button>', ar: '<button class="order">اطلب الآن</button>' },
      css: '.order {\n  margin: 32px;\n  padding: 14px 28px;\n  border: 0;\n  border-radius: 12px;\n  background: teal;\n  color: white;\n  font-size: 1.1rem;\n  transition: background 0.2s, transform 0.2s;\n}\n\n.order:hover {\n  background: #07313d;\n  transform: translateY(-4px);\n}\n\n.order:active {\n  transform: scale(0.96);\n}',
      caption: { en: 'Set both times to `2s` and use the button a few times. How does it feel?', ar: 'اجعل كلا الزمنين `2s` واستخدم الزر عدة مرات. كيف تشعر؟' },
    },
    {
      type: 'list',
      items: {
        en: ['Put `transition` on the normal rule, not on `:hover`. Then it also works on the way back.', 'Between `0.1s` and `0.3s` feels quick and soft. Longer feels slow.', '`transform` moves, turns and resizes without pushing the neighbors: `translateY(-4px)`, `rotate(5deg)`, `scale(1.05)`.', '`transform` and `opacity` run smoothly even on slow phones. `width`, `height` and `margin` don’t, because the whole page has to be arranged again.'],
        ar: ['ضع `transition` في القاعدة العادية لا في `:hover`، فتعمل في طريق العودة أيضًا.', 'ما بين `0.1s` و`0.3s` يبدو سريعًا وناعمًا، والأطول يبدو بطيئًا.', '`transform` تحرّك وتدير وتغيّر الحجم دون دفع الجيران: `translateY(-4px)` و`rotate(5deg)` و`scale(1.05)`.', 'تعمل `transform` و`opacity` بسلاسة حتى على الهواتف البطيئة، بعكس `width` و`height` و`margin` لأن الصفحة كلها يجب أن تُرتب من جديد.'],
      },
    },
    { type: 'heading', text: { en: 'Movement has a job', ar: 'للحركة وظيفة' } },
    { type: 'text', text: { en: 'Ask what a movement tells the visitor: "this can be pressed", "your message was sent", "the menu came from here". If the answer is "nothing", leave it out. If everything moves, nobody knows where to look.', ar: 'اسأل ماذا تخبر الحركة الزائر: «هذا يمكن ضغطه»، «أُرسلت رسالتك»، «جاءت القائمة من هنا». وإذا كان الجواب «لا شيء» فاحذفها. حين يتحرك كل شيء لا يعرف أحد أين ينظر.' } },
    { type: 'heading', text: { en: 'Some people get dizzy', ar: 'بعض الناس يصابون بالدوار' } },
    { type: 'text', text: { en: 'Large movements make some people feel sick. Phones and computers have a setting for "less motion", and your page can ask for it:', ar: 'الحركات الكبيرة تسبب الغثيان لبعض الناس. في الهواتف والحواسيب إعداد «تقليل الحركة»، وتستطيع صفحتك أن تسأل عنه:' } },
    { type: 'code', language: 'css', code: '@media (prefers-reduced-motion: reduce) {\n  * {\n    transition: none;\n    animation: none;\n  }\n}' },
    { type: 'note', text: { en: 'For movements with several steps, or ones that repeat, there is `animation` with `@keyframes`. You will find it in the reading list below.', ar: 'للحركات ذات الخطوات المتعددة أو المتكررة توجد `animation` مع `@keyframes`. ستجد عنها في قائمة القراءة بالأسفل.' } },
  ],
  exercise: {
    type: 'style',
    task: { en: 'Bring this ticket shop to life. Point at the button and the card to try your work.', ar: 'أحيِ متجر التذاكر هذا. أشر إلى الزر والبطاقة لتجرّب عملك.' },
    steps: {
      en: ['The button changes when the mouse is over it, and not in one jump.', 'The card moves or grows a little on `:hover`, with `transform`.', 'Somebody who uses the keyboard sees where they are on the button.', 'Visitors who want less motion get none.'],
      ar: ['يتغير الزر حين تمر الفأرة فوقه، لكن ليس بقفزة.', 'تتحرك البطاقة أو تكبر قليلًا عند `:hover` باستخدام `transform`.', 'من يستخدم لوحة المفاتيح يرى موضعه على الزر.', 'لا حركة لمن يريد تقليل الحركة.'],
    },
    html: {
      en: '<div class="card">\n  <h2>Boat trip</h2>\n  <p>Two hours on the Nile at sunset.</p>\n  <button class="buy">Buy a ticket</button>\n</div>',
      ar: '<div class="card">\n  <h2>رحلة بالمركب</h2>\n  <p>ساعتان في النيل وقت الغروب.</p>\n  <button class="buy">اشترِ تذكرة</button>\n</div>',
    },
    starter: '.card {\n  max-width: 280px;\n  margin: 16px;\n  padding: 20px;\n  border-radius: 16px;\n  background: #ffe08a;\n}\n\n.buy {\n  padding: 12px 20px;\n  border: 0;\n  border-radius: 10px;\n  background: #07313d;\n  color: white;\n}\n',
    solution: '.card {\n  max-width: 280px;\n  margin: 16px;\n  padding: 20px;\n  border-radius: 16px;\n  background: #ffe08a;\n  transition: transform 0.2s;\n}\n\n.card:hover {\n  transform: translateY(-4px);\n}\n\n.buy {\n  padding: 12px 20px;\n  border: 0;\n  border-radius: 10px;\n  background: #07313d;\n  color: white;\n  transition: background 0.2s;\n}\n\n.buy:hover {\n  background: #17505e;\n}\n\n.buy:focus-visible {\n  outline: 3px solid tomato;\n  outline-offset: 3px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  * {\n    transition: none;\n  }\n}',
    checks: [
      { label: { en: 'The button changes on `:hover`', ar: 'يتغير الزر عند `:hover`' }, test: (seen) => reactsTo(seen, ':hover', 'buy') || reactsTo(seen, ':hover', 'button') },
      { label: { en: 'It takes between 0.1 and 0.5 seconds', ar: 'يستغرق ذلك بين 0.1 و0.5 ثانية' }, test: ({ rules }) => rules.some(({ selector, media, style }) => !media && /(buy|button)\s*$/.test(selector) && seconds(style['transition-duration'] ?? '') >= 0.1 && seconds(style['transition-duration'] ?? '') <= 0.5) },
      { label: { en: 'The card uses `transform` on `:hover`', ar: 'تستخدم البطاقة `transform` عند `:hover`' }, test: ({ rules }) => rules.some(({ selector, style }) => /\.card:hover\s*$/.test(selector) && ['transform', 'translate', 'scale', 'rotate'].some((name) => style[name] && style[name] !== 'none')) },
      { label: { en: 'The button has a `:focus-visible` rule', ar: 'للزر قاعدة `:focus-visible`' }, test: (seen) => reactsTo(seen, ':focus-visible') },
      { label: { en: 'Less motion for people who ask for it', ar: 'حركة أقل لمن يطلب ذلك' }, test: ({ rules }) => rules.some(({ media, style }) => /prefers-reduced-motion/.test(media) && Object.entries(style).some(([name, value]) => (/^transition-(property|duration)$/.test(name) && /^(none|0s)$/.test(value)) || (name === 'transform' && value === 'none'))) },
    ],
  },
  quiz: [
    {
      text: { en: 'The button grows softly, but jumps back when the mouse leaves. Why?', ar: 'يكبر الزر بنعومة لكنه يعود بقفزة حين تبتعد الفأرة. لماذا؟' },
      options: [
        { text: { en: 'The time is too short', ar: 'الزمن قصير جدًا' }, why: { en: 'Then both ways would be quick. Only one of them is.', ar: 'عندها يكون الاتجاهان سريعين، لكن أحدهما فقط كذلك.' } },
        { text: { en: 'Browsers can’t go backwards', ar: 'المتصفح لا يستطيع الرجوع' }, why: { en: 'They can, when the rule still counts.', ar: 'يستطيع، ما دامت القاعدة سارية.' } },
        { text: { en: '`transition` stands only in the `:hover` rule', ar: '`transition` مكتوبة في قاعدة `:hover` فقط' }, correct: true, why: { en: 'Right. When the mouse leaves, that rule is gone, and the transition with it.', ar: 'صحيح. حين تبتعد الفأرة تختفي تلك القاعدة ومعها transition.' } },
      ],
    },
    {
      text: { en: 'Somebody removes the outline of all focused elements because "it is ugly". What happens?', ar: 'أزال أحدهم الإطار حول كل العناصر المحددة لأنه «قبيح». ماذا يحدث؟' },
      options: [
        { text: { en: 'People who use the keyboard no longer know where they are', ar: 'من يستخدم لوحة المفاتيح لا يعرف أين هو' }, correct: true, why: { en: 'Right. It is their mouse pointer. Make it pretty, but keep it.', ar: 'صحيح. إنه مؤشر الفأرة بالنسبة لهم. اجعله جميلًا لكن لا تحذفه.' } },
        { text: { en: 'Nothing, it was only decoration', ar: 'لا شيء، كان زينة فقط' }, why: { en: 'Try to use a page with Tab and without it.', ar: 'جرّب استخدام صفحة بمفتاح Tab بدونه.' } },
        { text: { en: 'The links stop working', ar: 'تتوقف الروابط عن العمل' }, why: { en: 'They work, but you can’t see which one you are about to open.', ar: 'تعمل، لكنك لا ترى أيها ستفتح.' } },
      ],
    },
    {
      text: { en: 'Which one moves a card smoothly without pushing its neighbors?', ar: 'أي مما يلي يحرك البطاقة بسلاسة دون دفع جيرانها؟' },
      options: [
        { text: { en: '`margin-top: -4px`', ar: '`margin-top: -4px`' }, why: { en: 'The things below follow it.', ar: 'ما تحتها سيتحرك معها.' } },
        { text: { en: '`transform: translateY(-4px)`', ar: '`transform: translateY(-4px)`' }, correct: true, why: { en: 'Right. The page keeps its place free and moves only the picture of the card.', ar: 'صحيح. تحتفظ الصفحة بمكانها وتحرك صورتها فقط.' } },
        { text: { en: '`height: 104%`', ar: '`height: 104%`' }, why: { en: 'That changes the size, and everything has to be arranged again.', ar: 'هذا يغيّر الحجم ويجب ترتيب كل شيء من جديد.' } },
      ],
    },
  ],
  reading: [
    { title: 'انتقالات', source: 'web.dev', url: 'https://web.dev/learn/css/transitions?hl=ar', note: { en: 'Transitions with all their options. In Arabic.', ar: 'الانتقالات بكل خياراتها، بالعربية.' } },
    { title: 'Animations', source: 'web.dev', url: 'https://web.dev/learn/css/animations', note: { en: 'Movements with several steps, using keyframes. In English.', ar: 'حركات من عدة خطوات باستخدام keyframes. بالإنجليزية.' } },
  ],
} satisfies Lesson;
