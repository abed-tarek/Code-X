import { all, isDescribed, isVague, words } from '../../html/checks';
import { pictures } from '../../html/pictures';
import type { Lesson } from '../types';

export default {
  minutes: 24,
  intro: {
    en: 'The web is called a web because pages are connected. Today you connect yours, and you put pictures on it that work for everybody.',
    ar: 'سُميت الويب «شبكة» لأن صفحاتها متصلة. اليوم تصل صفحتك بغيرها وتضع فيها صورًا يستفيد منها الجميع.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A link has a place and some words', ar: 'للرابط مكان وكلمات' } },
    {
      type: 'text',
      text: {
        en: 'A link is an `<a>` element. The words between the tags are what people see. The place goes in `href`, which is an **attribute**: extra information inside the opening tag, written as a name, an equals sign and a value in quotes.',
        ar: 'الرابط هو العنصر `<a>`. ما بين الوسمين هو ما يراه الناس. أما المكان فيُكتب في `href`، وهي **خاصية (attribute)**: معلومة إضافية داخل وسم الفتح تُكتب بالاسم ثم علامة يساوي ثم القيمة بين علامتي تنصيص.',
      },
    },
    { type: 'code', language: 'markup', code: '<a href="https://wikipedia.org">Read about it on Wikipedia</a>' },
    {
      type: 'list',
      items: {
        en: [
          '`href="https://wikipedia.org"` goes to another site. It needs the full address, with `https://`.',
          '`href="contact.html"` goes to a page of your own site. It is a path, as you wrote them in the lesson about files.',
          '`href="#prices"` jumps to the element with `id="prices"` on the same page.',
          '`href="mailto:hi@example.com"` starts an email.',
        ],
        ar: [
          '`href="https://wikipedia.org"` ينتقل إلى موقع آخر، ويحتاج إلى العنوان الكامل مع `https://`.',
          '`href="contact.html"` ينتقل إلى صفحة في موقعك. إنه مسار كالذي كتبته في درس الملفات.',
          '`href="#prices"` يقفز إلى العنصر الذي له `id="prices"` في الصفحة نفسها.',
          '`href="mailto:hi@example.com"` يبدأ رسالة بريد.',
        ],
      },
    },
    {
      type: 'note',
      text: {
        en: 'Write links that make sense alone. "See our prices" is clear. "Click here" isn’t: people who scan the page, or listen to its links one by one, don’t know where it goes.',
        ar: 'اكتب روابط مفهومة وحدها. «شاهد أسعارنا» واضح، أما «اضغط هنا» فلا: من يمرّ على الصفحة سريعًا أو يستمع إلى روابطها واحدًا بعد آخر لا يعرف إلى أين يذهب.',
      },
    },
    { type: 'heading', text: { en: 'A picture has a file and a description', ar: 'للصورة ملف ووصف' } },
    {
      type: 'text',
      text: {
        en: 'An `<img>` has no content between tags, so it has no closing tag. `src` is the path to the file. `alt` is a description in words. Break the path below, for example by deleting a letter, and see what appears.',
        ar: 'العنصر `<img>` لا محتوى بداخله، لذلك ليس له وسم إغلاق. `src` هو مسار الملف، و`alt` وصف بالكلمات. أفسد المسار في الأسفل، بحذف حرف مثلًا، وانظر ماذا يظهر.',
      },
    },
    {
      type: 'page',
      code: {
        en: '<h1>Lunch</h1>\n<img src="images/koshari.jpg" alt="A bowl of koshari with red sauce and chickpeas" width="260">\n<p>Our favorite on cold days.</p>',
        ar: '<h1>الغداء</h1>\n<img src="images/koshari.jpg" alt="طبق كشري بالصلصة الحمراء والحمص" width="260">\n<p>المفضل عندنا في الأيام الباردة.</p>',
      },
    },
    { type: 'heading', text: { en: 'Who reads the description?', ar: 'من يقرأ الوصف؟' } },
    {
      type: 'list',
      items: {
        en: [
          '**Blind people**, whose screen reader says it aloud.',
          '**Everybody**, when the picture can’t load.',
          '**Search engines**, which use it to understand the picture.',
        ],
        ar: ['**المكفوفون**، إذ ينطقه قارئ الشاشة.', '**الجميع**، حين يتعذر تحميل الصورة.', '**محركات البحث**، التي تفهم الصورة من خلاله.'],
      },
    },
    {
      type: 'text',
      text: {
        en: 'Say what matters about the picture, as if you described it on the phone. Leave out "picture of". If it is only decoration, write an empty `alt=""` and screen readers skip it. Leaving `alt` out completely is a mistake, because some then read out the file name.',
        ar: 'قل المهم في الصورة كأنك تصفها لشخص في الهاتف، دون كلمة «صورة». وإذا كانت للزينة فقط فاكتب `alt=""` فارغًا فيتخطاها قارئ الشاشة. أما حذف `alt` تمامًا فخطأ، لأن بعض القارئات تنطق عندها اسم الملف.',
      },
    },
    { type: 'heading', text: { en: 'Pictures from other people', ar: 'صور الآخرين' } },
    {
      type: 'text',
      text: {
        en: 'A picture you found with a search belongs to somebody. Use your own, or take one from a site whose license allows it, such as Wikimedia Commons, and follow the rules of that license. Keep the files small too: a photo straight from a phone can be 20 times larger than a page needs.',
        ar: 'الصورة التي وجدتها بالبحث ملك لشخص ما. استخدم صورك، أو خذ صورة من موقع تسمح رخصته بذلك مثل Wikimedia Commons والتزم بشروط الرخصة. واجعل الملفات صغيرة أيضًا: فصورة الهاتف قد تكون أكبر 20 مرة مما تحتاجه الصفحة.',
      },
    },
  ],
  exercise: {
    type: 'html',
    task: {
      en: 'Make a page about a place or an animal. Your folder has three pictures: `images/nile.jpg`, `images/cat.jpg` and `images/koshari.jpg`.',
      ar: 'اصنع صفحة عن مكان أو حيوان. في مجلدك ثلاث صور: `images/nile.jpg` و`images/cat.jpg` و`images/koshari.jpg`.',
    },
    starter: { en: '<h1>The Nile</h1>\n<p>It flows through eleven countries.</p>\n\n', ar: '<h1>النيل</h1>\n<p>يمر عبر إحدى عشرة دولة.</p>\n\n' },
    solution: {
      en: '<h1>The Nile</h1>\n<p>It flows through eleven countries.</p>\n<img src="images/nile.jpg" alt="A sailing boat on the Nile in front of the pyramids">\n<p><a href="https://en.wikipedia.org/wiki/Nile">The history of the Nile</a></p>\n<p><a href="mailto:lina@example.com">Write to Lina</a></p>',
      ar: '<h1>النيل</h1>\n<p>يمر عبر إحدى عشرة دولة.</p>\n<img src="images/nile.jpg" alt="مركب شراعي في النيل أمام الأهرامات">\n<p><a href="https://ar.wikipedia.org/wiki/النيل">تاريخ نهر النيل</a></p>\n<p><a href="mailto:lina@example.com">اكتب إلى لينا</a></p>',
    },
    checks: [
      { label: { en: 'A picture from the folder', ar: 'صورة من المجلد' }, test: (doc) => all(doc, 'img').some((image) => (image.getAttribute('src') ?? '').replace(/^\.\//, '') in pictures) },
      { label: { en: 'Every picture has an `alt` that describes it', ar: 'لكل صورة `alt` يصفها' }, test: (doc) => all(doc, 'img').length > 0 && all(doc, 'img').every(isDescribed) },
      { label: { en: 'A link to another site, with `https://`', ar: 'رابط إلى موقع آخر مع `https://`' }, test: (doc) => all(doc, 'a').some((link) => /^https:\/\/[^\s/]+\.[^\s]+/.test(link.getAttribute('href') ?? '') && words(link) !== '') },
      { label: { en: 'A link that starts an email', ar: 'رابط يبدأ رسالة بريد' }, test: (doc) => all(doc, 'a').some((link) => /^mailto:\S+@\S+\.\S+/.test(link.getAttribute('href') ?? '') && words(link) !== '') },
      { label: { en: 'No link just says "here" or "click here"', ar: 'لا رابط يقول فقط «هنا» أو «اضغط هنا»' }, test: (doc) => all(doc, 'a').length > 0 && all(doc, 'a').every((link) => words(link) !== '' && !isVague(words(link))) },
    ],
  },
  quiz: [
    {
      text: { en: 'What goes wrong with `<a href="www.example.com">`?', ar: 'ما المشكلة في `<a href="www.example.com">`؟' },
      options: [
        { text: { en: 'The browser looks for a file with that name on your own site', ar: 'يبحث المتصفح عن ملف بهذا الاسم في موقعك أنت' }, correct: true, why: { en: 'Right. Without `https://` it is a path, just like `contact.html`.', ar: 'صحيح. بدون `https://` يكون مسارًا، تمامًا مثل `contact.html`.' } },
        { text: { en: 'Nothing. Browsers add the rest', ar: 'لا شيء، فالمتصفح يضيف الباقي' }, why: { en: 'They do that in the address bar, but not in links.', ar: 'يفعل ذلك في شريط العنوان، لا في الروابط.' } },
        { text: { en: 'Links can’t go to other sites', ar: 'لا يمكن للروابط الانتقال إلى مواقع أخرى' }, why: { en: 'They can, and that is what makes the web a web.', ar: 'يمكنها ذلك، وهذا ما يجعل الويب شبكة.' } },
      ],
    },
    {
      text: { en: 'Which `alt` is best for a photo of your team on the About page?', ar: 'ما أفضل `alt` لصورة فريقك في صفحة «من نحن»؟' },
      options: [
        { text: { en: '`alt="IMG_2041.jpg"`', ar: '`alt="IMG_2041.jpg"`' }, why: { en: 'A file name tells a listener nothing.', ar: 'اسم الملف لا يفيد المستمع بشيء.' } },
        { text: { en: '`alt="photo"`', ar: '`alt="صورة"`' }, why: { en: 'The screen reader already says that it is a picture. Of what?', ar: 'قارئ الشاشة يقول بالفعل إنها صورة. لكن صورة ماذا؟' } },
        { text: { en: '`alt="Five bakers in front of the oven"`', ar: '`alt="خمسة خبازين أمام الفرن"`' }, correct: true, why: { en: 'Right. That is what you would say on the phone.', ar: 'صحيح. هذا ما كنت ستقوله في الهاتف.' } },
      ],
    },
    {
      text: { en: 'Why has `<img>` no closing tag?', ar: 'لماذا ليس للعنصر `<img>` وسم إغلاق؟' },
      options: [
        { text: { en: 'Because pictures are optional', ar: 'لأن الصور اختيارية' }, why: { en: 'So are paragraphs, and those do need closing.', ar: 'وكذلك الفقرات، ومع ذلك تحتاج إلى إغلاق.' } },
        { text: { en: 'Because nothing goes inside it', ar: 'لأنه لا شيء يوضع بداخله' }, correct: true, why: { en: 'Right. Everything it needs is in its attributes.', ar: 'صحيح. كل ما يحتاج إليه موجود في خصائصه.' } },
        { text: { en: 'Because the file closes itself', ar: 'لأن الملف يغلق نفسه' }, why: { en: 'It is not about the file. Ask what would stand between the two tags.', ar: 'لا علاقة للملف بذلك. اسأل ماذا كان سيوضع بين الوسمين.' } },
      ],
    },
  ],
  reading: [
    { title: 'الصور', source: 'web.dev', url: 'https://web.dev/learn/html/images?hl=ar', note: { en: 'Pictures in detail, including different sizes for different screens. In Arabic.', ar: 'الصور بالتفصيل، ومنها أحجام مختلفة لشاشات مختلفة. بالعربية.' } },
    { title: 'Creating links', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links', note: { en: 'More about links and paths. In English.', ar: 'المزيد عن الروابط والمسارات. بالإنجليزية.' } },
    { title: 'An alt Decision Tree', source: 'W3C', url: 'https://www.w3.org/WAI/tutorials/images/decision-tree/', note: { en: 'Not sure what to write in alt? Answer these questions. In English.', ar: 'لا تعرف ماذا تكتب في alt؟ أجب عن هذه الأسئلة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
