import { all, isFilled, words } from '../../html/checks';
import type { Lesson } from '../types';

/** Words that everybody writes about themselves. */
const EMPTY_WORDS = /hard.?work|team player|motivated|microsoft word|fast learner|مجتهد|روح الفريق|متحمس|سريع التعلم|وورد/i;

const projects = (doc: Document) => all(doc, '#projects article');

export default {
  minutes: 40,
  intro: {
    en: 'A CV has one job: to get you invited. The first reader often has less than a minute. Make sure that they find what counts.',
    ar: 'للسيرة الذاتية مهمة واحدة: أن تُدعى إلى مقابلة. وغالبًا لا يملك القارئ الأول دقيقة كاملة. فاحرص على أن يجد ما يهم.',
  },
  blocks: [
    { type: 'heading', text: { en: 'What goes to the top', ar: 'ما الذي يوضع في الأعلى' } },
    { type: 'text', text: { en: 'Without a first job, your strongest part is your **projects**. So they come first, before school and hobbies. One page is enough.', ar: 'قبل وظيفتك الأولى يكون أقوى ما لديك هو **مشاريعك**. فضعها أولًا قبل الدراسة والهوايات. وتكفي صفحة واحدة.' } },
    {
      type: 'list',
      items: {
        en: ['Your name, the job you want, and links to your email, GitHub and portfolio', 'Two or three projects', 'Skills you can talk about for five minutes', 'Education and courses', 'Languages, and other work. Selling shoes shows that you can deal with customers.'],
        ar: ['اسمك والوظيفة التي تريدها وروابط بريدك وGitHub ومعرض أعمالك', 'مشروعان أو ثلاثة', 'مهارات تستطيع الحديث عنها خمس دقائق', 'الدراسة والدورات', 'اللغات والأعمال الأخرى. بيع الأحذية يظهر أنك تجيد التعامل مع الزبائن.'],
      },
    },
    { type: 'heading', text: { en: 'From claim to proof', ar: 'من الادعاء إلى الدليل' } },
    { type: 'text', text: { en: 'Start with what you did, then say what came of it. A number helps, even a small one, as long as it is true.', ar: 'ابدأ بما فعلته ثم اذكر نتيجته. ويساعد الرقم حتى لو كان صغيرًا ما دام صحيحًا.' } },
    { type: 'code', language: 'text', code: 'Responsible for the website of the student club\n  -> Rebuilt the club\'s website. It now loads in 1 second instead of 6.\n\nGood at teamwork\n  -> Built a study timer with 3 others and reviewed 20 pull requests.\n\nKnows JavaScript\n  -> Wrote 45 tests for a weather app and found a bug with time zones.' },
    { type: 'heading', text: { en: 'Machines read it too', ar: 'تقرؤها الآلات أيضًا' } },
    { type: 'text', text: { en: 'Many companies use a program that takes the text out of your CV and searches it. So use one column, plain headings and real text instead of pictures. Take words from the advert where they are true for you: if it says "TypeScript", write "TypeScript" and not only "JS".', ar: 'تستخدم شركات كثيرة برنامجًا يستخرج النص من سيرتك ويبحث فيه. فاستخدم عمودًا واحدًا وعناوين واضحة ونصًا حقيقيًا بدل الصور. وخذ كلمات من الإعلان حيث تنطبق عليك: إن ذكر «TypeScript» فاكتب «TypeScript» لا «JS» فقط.' } },
    { type: 'heading', text: { en: 'What doesn’t belong there', ar: 'ما لا مكان له فيها' } },
    { type: 'text', text: { en: 'Your home address, your date of birth or your family are not needed to judge your work. In some countries a photo or a birth date is still usual, so look at what the advert asks for. On a public page, leave them out in any case.', ar: 'لا حاجة إلى عنوان بيتك أو تاريخ ميلادك أو حالتك العائلية للحكم على عملك. في بعض البلدان ما زالت الصورة أو تاريخ الميلاد أمرًا معتادًا، فانظر ماذا يطلب الإعلان. أما في صفحة عامة فاتركها في كل الأحوال.' } },
    { type: 'heading', text: { en: 'Your profile on GitHub', ar: 'ملفك على GitHub' } },
    {
      type: 'list',
      items: {
        en: ['Make a public repository with exactly the same name as your account. Its README appears at the top of your profile.', 'Pin your best projects, so that they come first.', 'Give each repository one sentence and the address of the live page.', 'On LinkedIn, write what you want in the headline: "Frontend developer, React and TypeScript, looking for my first role".'],
        ar: ['أنشئ مستودعًا عامًا يحمل اسم حسابك تمامًا، فيظهر README الخاص به أعلى ملفك.', 'ثبّت (Pin) أفضل مشاريعك لتظهر أولًا.', 'أعطِ كل مستودع جملة واحدة وعنوان الصفحة المنشورة.', 'على LinkedIn اكتب ما تريده في العنوان: «مطور واجهات، React وTypeScript، أبحث عن وظيفتي الأولى».'],
      },
    },
    { type: 'note', text: { en: 'Never write something that isn’t true. The first question in the interview is often about exactly that line.', ar: 'لا تكتب أبدًا ما ليس صحيحًا. فكثيرًا ما يكون أول سؤال في المقابلة عن ذلك السطر تحديدًا.' } },
  ],
  exercise: {
    type: 'html',
    save: true,
    task: { en: 'Omar has sent you his CV and wants an honest opinion. Repair it, or write your own instead. At the end you can save it, open it in the browser and print it as a PDF.', ar: 'أرسل إليك عمر سيرته ويريد رأيًا صريحًا. أصلحها أو اكتب سيرتك مكانها. وفي النهاية تستطيع حفظها وفتحها في المتصفح وطباعتها كملف PDF.' },
    starter: {
      en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>CV</title>\n    <style>\n      body { max-width: 640px; margin: 32px auto; padding: 0 16px; font: 16px/1.5 system-ui, sans-serif; }\n      h2 { border-bottom: 2px solid; }\n    </style>\n  </head>\n  <body>\n    <header>\n      <h1>Curriculum vitae</h1>\n      <p>...</p>\n      <p>Date of birth: 4 May 2003, 12 Nile Street, Cairo</p>\n      <p>omar@example.com</p>\n    </header>\n    <section id="education">\n      <h2>Education</h2>\n      <p>Computer science, second year</p>\n    </section>\n    <section id="skills">\n      <h2>Skills</h2>\n      <ul>\n        <li>Microsoft Word</li>\n        <li>Hard-working</li>\n        <li>JavaScript</li>\n      </ul>\n    </section>\n    <section id="projects">\n      <h2>Projects</h2>\n      <article>\n        <h3>Weather app</h3>\n        <p>Responsible for a weather app.</p>\n      </article>\n    </section>\n  </body>\n</html>\n',
      ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <title>CV</title>\n    <style>\n      body { max-width: 640px; margin: 32px auto; padding: 0 16px; font: 16px/1.7 system-ui, sans-serif; }\n      h2 { border-bottom: 2px solid; }\n    </style>\n  </head>\n  <body>\n    <header>\n      <h1>السيرة الذاتية</h1>\n      <p>...</p>\n      <p>تاريخ الميلاد: 4 مايو 2003، 12 شارع النيل، القاهرة</p>\n      <p>omar@example.com</p>\n    </header>\n    <section id="education">\n      <h2>الدراسة</h2>\n      <p>علوم الحاسوب، السنة الثانية</p>\n    </section>\n    <section id="skills">\n      <h2>المهارات</h2>\n      <ul>\n        <li>برنامج وورد</li>\n        <li>مجتهد</li>\n        <li>JavaScript</li>\n      </ul>\n    </section>\n    <section id="projects">\n      <h2>المشاريع</h2>\n      <article>\n        <h3>تطبيق طقس</h3>\n        <p>مسؤول عن تطبيق طقس.</p>\n      </article>\n    </section>\n  </body>\n</html>\n',
    },
    solution: {
      en: '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>Omar Adel, frontend developer</title>\n    <style>\n      body { max-width: 640px; margin: 32px auto; padding: 0 16px; font: 16px/1.5 system-ui, sans-serif; }\n      h2 { border-bottom: 2px solid; }\n    </style>\n  </head>\n  <body>\n    <header>\n      <h1>Omar Adel</h1>\n      <p>Frontend developer, looking for a first role in Cairo or remote</p>\n      <p>\n        <a href="mailto:omar@example.com">omar@example.com</a>\n        <a href="https://github.com/omar-example">github.com/omar-example</a>\n      </p>\n    </header>\n    <section id="projects">\n      <h2>Projects</h2>\n      <article>\n        <h3>Weather app</h3>\n        <p>Wrote 45 tests and found a bug with time zones that showed the wrong day.</p>\n        <p><a href="https://example.com/weather">Open the weather app</a></p>\n      </article>\n      <article>\n        <h3>Study timer</h3>\n        <p>Built with 3 others in React and TypeScript. 30 students use it every week.</p>\n        <p><a href="https://example.com/timer">Open the study timer</a></p>\n      </article>\n    </section>\n    <section id="skills">\n      <h2>Skills</h2>\n      <ul>\n        <li>HTML and CSS, with accessibility</li>\n        <li>JavaScript and TypeScript</li>\n        <li>React</li>\n        <li>Git and GitHub</li>\n      </ul>\n    </section>\n    <section id="education">\n      <h2>Education</h2>\n      <p>Computer science, second year</p>\n    </section>\n  </body>\n</html>\n',
      ar: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="utf-8">\n    <title>عمر عادل، مطور واجهات</title>\n    <style>\n      body { max-width: 640px; margin: 32px auto; padding: 0 16px; font: 16px/1.7 system-ui, sans-serif; }\n      h2 { border-bottom: 2px solid; }\n    </style>\n  </head>\n  <body>\n    <header>\n      <h1>عمر عادل</h1>\n      <p>مطور واجهات أبحث عن وظيفتي الأولى في القاهرة أو عن بُعد</p>\n      <p>\n        <a href="mailto:omar@example.com">omar@example.com</a>\n        <a href="https://github.com/omar-example">github.com/omar-example</a>\n      </p>\n    </header>\n    <section id="projects">\n      <h2>المشاريع</h2>\n      <article>\n        <h3>تطبيق طقس</h3>\n        <p>كتبت 45 اختبارًا ووجدت خطأ في المناطق الزمنية كان يعرض اليوم الخطأ.</p>\n        <p><a href="https://example.com/weather">افتح تطبيق الطقس</a></p>\n      </article>\n      <article>\n        <h3>مؤقت الدراسة</h3>\n        <p>بنيته مع 3 زملاء بـ React وTypeScript. يستخدمه 30 طالبًا كل أسبوع.</p>\n        <p><a href="https://example.com/timer">افتح مؤقت الدراسة</a></p>\n      </article>\n    </section>\n    <section id="skills">\n      <h2>المهارات</h2>\n      <ul>\n        <li>HTML وCSS مع سهولة الوصول</li>\n        <li>JavaScript وTypeScript</li>\n        <li>React</li>\n        <li>Git وGitHub</li>\n      </ul>\n    </section>\n    <section id="education">\n      <h2>الدراسة</h2>\n      <p>علوم الحاسوب، السنة الثانية</p>\n    </section>\n  </body>\n</html>\n',
    },
    checks: [
      { label: { en: 'The `<h1>` is a name, and a line below says which job is wanted', ar: '`<h1>` هو الاسم، والسطر تحته يقول أي وظيفة مطلوبة' }, test: (doc) => isFilled(doc.querySelector('h1'), 3) && !/curriculum|\bcv\b|resume|السيرة/i.test(words(doc.querySelector('h1'))) && isFilled(doc.querySelector('h1 + p'), 15) },
      { label: { en: 'Links in the `<header>` to an email address and to GitHub', ar: 'روابط في `<header>` إلى البريد وإلى GitHub' }, test: (doc) => ['mailto:', 'https://github.com/'].every((start) => all(doc, 'header a[href]').some((link) => link.getAttribute('href')!.length > start.length && link.getAttribute('href')!.startsWith(start) && isFilled(link))) },
      { label: { en: 'No date of birth and no street', ar: 'لا تاريخ ميلاد ولا شارع' }, test: (doc) => isFilled(doc.querySelector('header')) && !/birth|street|2003|ميلاد|شارع/i.test(words(doc.body)) },
      { label: { en: 'The section `projects` comes before `education`', ar: 'يأتي القسم `projects` قبل `education`' }, test: (doc) => {
        const [first, second] = ['#projects', '#education'].map((id) => doc.querySelector(id));
        return Boolean(first && second && first.compareDocumentPosition(second) & 4);
      } },
      { label: { en: 'Two projects, each with an `<h3>`, a link and a fact with a number', ar: 'مشروعان، لكل منهما `<h3>` ورابط وحقيقة فيها رقم' }, test: (doc) => projects(doc).length >= 2 && projects(doc).every((project) => isFilled(project.querySelector('h3')) && all(project, 'a[href^="https://"]').some((link) => isFilled(link)) && all(project, 'p, li').some((line) => isFilled(line, 20) && /[0-9٠-٩]/.test(words(line)))) },
      { label: { en: 'Four to ten skills that somebody could test, without empty words', ar: 'من أربع إلى عشر مهارات يمكن اختبارها، بلا كلمات فارغة' }, test: (doc) => {
        const skills = all(doc, '#skills li').map(words);
        return skills.length >= 4 && skills.length <= 10 && skills.every((skill) => skill.length > 1 && !EMPTY_WORDS.test(skill));
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'You are applying for your first job. What comes right after your name and links?', ar: 'تتقدم إلى وظيفتك الأولى. ماذا يأتي بعد اسمك وروابطك مباشرة؟' },
      options: [
        { text: { en: 'Your school marks', ar: 'درجاتك المدرسية' }, why: { en: 'They can come later. They don’t show what you can build.', ar: 'يمكن أن تأتي لاحقًا، فهي لا تظهر ما تستطيع بناءه.' } },
        { text: { en: 'Your projects', ar: 'مشاريعك' }, correct: true, why: { en: 'Right. They are the best proof you have.', ar: 'صحيح. هي أفضل دليل لديك.' } },
        { text: { en: 'Your hobbies', ar: 'هواياتك' }, why: { en: 'They are nice at the end, if there is room.', ar: 'هي لطيفة في النهاية إن بقي مكان.' } },
      ],
    },
    {
      text: { en: 'Which line is the strongest?', ar: 'أي سطر أقوى؟' },
      options: [
        { text: { en: '"Rebuilt the club’s website, which now loads in 1 second instead of 6"', ar: '«أعدت بناء موقع النادي فصار يُحمَّل في ثانية واحدة بدل 6»' }, correct: true, why: { en: 'Right. It says what you did and what came of it.', ar: 'صحيح. يقول ما فعلته وما نتج عنه.' } },
        { text: { en: '"Passionate about clean code"', ar: '«شغوف بالشيفرة النظيفة»' }, why: { en: 'Nobody can check that. Link to some code instead.', ar: 'لا أحد يستطيع التحقق من ذلك. ضع رابطًا إلى شيفرة بدلًا منه.' } },
        { text: { en: '"Was responsible for several websites"', ar: '«كنت مسؤولًا عن عدة مواقع»' }, why: { en: 'What did you do there? The reader can’t tell.', ar: 'ماذا فعلت فيها؟ لا يستطيع القارئ أن يعرف.' } },
      ],
    },
    {
      text: { en: 'The advert asks for Vue. You only know React. What do you write?', ar: 'يطلب الإعلان Vue وأنت لا تعرف إلا React. ماذا تكتب؟' },
      options: [
        { text: { en: '"Vue" in the list of skills. You can learn it by then', ar: '«Vue» في قائمة المهارات، فسأتعلمه حتى ذلك الحين' }, why: { en: 'They may test it the next day.', ar: 'قد يختبرونك فيه في اليوم التالي.' } },
        { text: { en: 'Nothing, and don’t apply', ar: 'لا شيء ولا أتقدم' }, why: { en: 'Adverts describe a wish. Few people fulfil all of it.', ar: 'تصف الإعلانات أمنية، وقليلون يحققونها كلها.' } },
        { text: { en: '"React", and in the message that you would like to learn Vue', ar: '«React»، وفي الرسالة أني أود تعلم Vue' }, correct: true, why: { en: 'Right. Honest, and it answers their question.', ar: 'صحيح. صادق ويجيب عن سؤالهم.' } },
      ],
    },
  ],
  reading: [
    { title: 'Managing your profile README', source: 'GitHub Docs', url: 'https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme', note: { en: 'How to make the repository for your profile. In English.', ar: 'كيف تنشئ المستودع الخاص بملفك. بالإنجليزية.' } },
    { title: 'JSON Resume', source: 'JSON Resume', url: 'https://jsonresume.org/', note: { en: 'An open format for a CV that you keep like code. In English.', ar: 'صيغة مفتوحة لسيرة ذاتية تحفظها كالشيفرة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
