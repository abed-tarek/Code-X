import type { Lesson } from '../types';

export default {
  minutes: 18,
  intro: {
    en: 'Missing images and dead links are among the most common beginner problems, and nearly always the cause is a wrong path. A path is just directions to a file. After this lesson you will read and write them with ease.',
    ar: 'الصور التي لا تظهر والروابط التي لا تعمل من أشهر مشكلات المبتدئين، والسبب غالبًا مسار خاطئ. المسار ليس إلا وصفًا للطريق إلى ملف. وبعد هذا الدرس ستقرأ المسارات وتكتبها بسهولة.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A tree of folders', ar: 'شجرة من المجلدات' } },
    {
      type: 'text',
      text: {
        en: 'A **folder** holds files and other folders. Those folders can hold more, so everything on a computer forms one big tree. Programmers also call a folder a **directory**. The two words mean the same.',
        ar: '**المجلد** يحتوي على ملفات ومجلدات أخرى، وهذه قد تحتوي على المزيد، فيشكل كل ما على الحاسوب شجرة كبيرة واحدة. ويسمي المبرمجون المجلد أيضًا **directory**، والكلمتان بالمعنى نفسه.',
      },
    },
    { type: 'heading', text: { en: 'The end of the name matters', ar: 'نهاية الاسم مهمة' } },
    {
      type: 'text',
      text: {
        en: 'The part after the last dot is the **extension**. It tells programs what kind of file this is: `index.html` is a web page, `style.css` holds its design, `app.js` is a program and `cake.jpg` is a photo.',
        ar: 'الجزء الذي يلي آخر نقطة هو **الامتداد**. وهو يخبر البرامج بنوع الملف: `index.html` صفحة ويب، و`style.css` فيه تصميمها، و`app.js` برنامج، و`cake.jpg` صورة.',
      },
    },
    {
      type: 'note',
      text: {
        en: 'Windows hides the extensions it knows, so a file that looks like `index.html` may really be `index.html.txt`. Turn this off once: search the Start menu for "File Explorer Options" and, under View, clear "Hide extensions for known file types".',
        ar: 'يخفي Windows الامتدادات المعروفة لديه، فقد يكون الملف الذي يبدو `index.html` هو في الحقيقة `index.html.txt`. أوقف ذلك مرة واحدة: ابحث في قائمة ابدأ عن «File Explorer Options»، ثم من View أزل علامة «Hide extensions for known file types».',
      },
    },
    { type: 'heading', text: { en: 'Two ways to say where a file is', ar: 'طريقتان لوصف مكان الملف' } },
    {
      type: 'list',
      items: {
        en: [
          'A **full path** starts at the top of the computer and names every folder on the way. It is like a postal address: correct from anywhere, but only on this computer.',
          'A **relative path** starts from where you are now. It is like telling a neighbor "next door, second floor". Move the whole project to another computer, and it still works.',
        ],
        ar: [
          '**المسار الكامل** يبدأ من أعلى الحاسوب ويذكر كل مجلد في الطريق. يشبه العنوان البريدي: صحيح من أي مكان، لكن على هذا الحاسوب فقط.',
          '**المسار النسبي** يبدأ من مكانك الآن. يشبه أن تقول لجارك «الباب المجاور، الطابق الثاني». ولو نقلت المشروع كله إلى حاسوب آخر لبقي صحيحًا.',
        ],
      },
    },
    { type: 'text', text: { en: 'Websites use relative paths for their own files. Only three things can appear in one:', ar: 'تستخدم المواقع المسارات النسبية لملفاتها. ولا يظهر فيها إلا ثلاثة أشياء:' } },
    {
      type: 'list',
      items: {
        en: ['`name/` goes **into** a folder.', '`../` goes **up**, out of the folder you are in.', '`name.jpg` at the end is the file you want.'],
        ar: ['`name/` **يدخل** إلى مجلد.', '`../` **يصعد** إلى خارج المجلد الذي أنت فيه.', '`name.jpg` في النهاية هو الملف الذي تريده.'],
      },
    },
    { type: 'text', text: { en: 'This is a small recipe website. Choose where you are, then press a file and read the way to it.', ar: 'هذا موقع وصفات صغير. اختر مكانك ثم اضغط على ملف واقرأ الطريق إليه.' } },
    { type: 'figure', figure: 'tree' },
    { type: 'text', text: { en: 'Notice what changed when you moved into `pages`. The photo stayed in the same place, but the directions to it are different, because you start from somewhere else.', ar: 'لاحظ ما تغيّر حين انتقلت إلى `pages`. بقيت الصورة في مكانها، لكن الطريق إليها اختلف لأنك تبدأ من مكان آخر.' } },
    { type: 'heading', text: { en: 'Names that never cause trouble', ar: 'أسماء لا تسبب المشكلات' } },
    {
      type: 'list',
      items: {
        en: [
          '**Use small letters only.** On most web servers `Cake.jpg` and `cake.jpg` are two different files. On Windows they are the same, so the mistake only shows after you publish.',
          '**No spaces.** Write `chocolate-cake.jpg` and not `chocolate cake.jpg`. In a web address, a space turns into `%20`.',
          '**English letters and digits.** Other letters often work, but they get turned into long codes in addresses.',
          '**Say what is inside.** `about.html` is better than `page2.html`.',
        ],
        ar: [
          '**استخدم الحروف الصغيرة فقط.** في معظم خوادم الويب `Cake.jpg` و`cake.jpg` ملفان مختلفان، أما في Windows فهما ملف واحد، فلا يظهر الخطأ إلا بعد النشر.',
          '**بلا مسافات.** اكتب `chocolate-cake.jpg` لا `chocolate cake.jpg`. فالمسافة تتحول في عناوين الويب إلى `%20`.',
          '**حروف إنجليزية وأرقام.** الحروف الأخرى تعمل غالبًا، لكنها تتحول في العناوين إلى رموز طويلة.',
          '**صف المحتوى.** `about.html` أفضل من `page2.html`.',
        ],
      },
    },
    {
      type: 'note',
      text: {
        en: 'Windows writes its own paths with the other slash, as in `C:\\Users\\Sara`. In web pages the slash is always `/`, on every computer.',
        ar: 'يكتب Windows مساراته بالشرطة الأخرى مثل `C:\\Users\\Sara`. أما في صفحات الويب فالشرطة دائمًا `/` على كل الأجهزة.',
      },
    },
  ],
  exercise: {
    type: 'paths',
    task: { en: 'Write the relative path from the yellow file to the outlined one.', ar: 'اكتب المسار النسبي من الملف الأصفر إلى الملف المحدد بإطار.' },
    goals: [
      { from: 'index.html', to: 'images/cake.jpg' },
      { from: 'pages/about.html', to: 'pages/contact.html' },
      { from: 'pages/about.html', to: 'style.css' },
      { from: 'pages/contact.html', to: 'images/logo.png' },
    ],
  },
  quiz: [
    {
      text: { en: 'What does `../` mean in a path?', ar: 'ماذا تعني `../` في المسار؟' },
      options: [
        { text: { en: 'Go up one folder', ar: 'اصعد مجلدًا واحدًا' }, correct: true, why: { en: 'Right. Write it twice to go up two.', ar: 'صحيح. واكتبها مرتين لتصعد مجلدين.' } },
        { text: { en: 'Go back to the last file you opened', ar: 'ارجع إلى آخر ملف فتحته' }, why: { en: 'Paths know nothing about what you did before. They only describe places.', ar: 'المسارات لا تعرف ما فعلته من قبل، بل تصف الأماكن فقط.' } },
        { text: { en: 'Go to the top of the computer', ar: 'اذهب إلى أعلى الحاسوب' }, why: { en: 'That is a path that starts with `/`. Two dots go up a single folder.', ar: 'ذلك هو المسار الذي يبدأ بـ `/`. أما النقطتان فتصعدان مجلدًا واحدًا.' } },
      ],
    },
    {
      text: { en: 'A page shows its photo on your computer, but not after you publish it. The page says `images/Cake.jpg` and the file is `images/cake.jpg`. Why?', ar: 'تظهر الصورة على حاسوبك ولا تظهر بعد نشر الصفحة. المكتوب في الصفحة `images/Cake.jpg` والملف هو `images/cake.jpg`. لماذا؟' },
      options: [
        { text: { en: 'Photos need a full path after publishing', ar: 'تحتاج الصور إلى مسار كامل بعد النشر' }, why: { en: 'A full path would only work on your own computer.', ar: 'المسار الكامل لا يعمل إلا على حاسوبك.' } },
        { text: { en: 'The photo is too big', ar: 'الصورة كبيرة جدًا' }, why: { en: 'A big photo is slow, but it still appears. Compare the two names letter by letter.', ar: 'الصورة الكبيرة بطيئة لكنها تظهر. قارن الاسمين حرفًا حرفًا.' } },
        { text: { en: 'The server treats capital and small letters as different', ar: 'الخادم يفرّق بين الحروف الكبيرة والصغيرة' }, correct: true, why: { en: 'Right. Using small letters everywhere avoids this completely.', ar: 'صحيح. واستخدام الحروف الصغيرة دائمًا يجنبك هذا تمامًا.' } },
      ],
    },
    {
      text: { en: 'You send your project folder to a friend. Which path still works there?', ar: 'أرسلت مجلد مشروعك إلى صديق. أي مسار يبقى صحيحًا لديه؟' },
      options: [
        { text: { en: '`/home/sara/site/logo.png`', ar: '`/home/sara/site/logo.png`' }, why: { en: 'Your friend’s computer has no folder called sara.', ar: 'لا يوجد في حاسوب صديقك مجلد باسم sara.' } },
        { text: { en: '`images/logo.png`', ar: '`images/logo.png`' }, correct: true, why: { en: 'Right. It only depends on what is inside the project.', ar: 'صحيح. فهو يعتمد على ما بداخل المشروع فقط.' } },
        { text: { en: '`C:\\site\\logo.png`', ar: '`C:\\site\\logo.png`' }, why: { en: 'That is a full path on one Windows computer.', ar: 'هذا مسار كامل على حاسوب Windows واحد.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Dealing with files',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files',
      note: { en: 'How to organize the files of a real website. In English.', ar: 'كيف ترتب ملفات موقع حقيقي. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
