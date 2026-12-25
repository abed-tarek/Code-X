import type { Lesson } from '../types';

export default {
  minutes: 15,
  intro: {
    en: 'You can write code in any program that saves plain text. A code editor just makes it much easier: it colors your code, finishes long words for you and points at mistakes. Today you will set up yours and make your first file with it.',
    ar: 'يمكنك كتابة الشيفرة في أي برنامج يحفظ نصًا عاديًا. لكن محرر الشيفرة يجعل ذلك أسهل بكثير: يلوّن الشيفرة، ويكمل الكلمات الطويلة عنك، ويشير إلى الأخطاء. اليوم ستجهّز محررك وتنشئ به ملفك الأول.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Why not Word?', ar: 'لماذا لا نستخدم Word؟' } },
    {
      type: 'text',
      text: {
        en: 'A Word document looks like text, but the file is full of hidden information about fonts, sizes and margins. A browser that receives it would not know what to do. Code must be **plain text**: only the characters you typed and nothing else.',
        ar: 'يبدو مستند Word كأنه نص، لكن الملف مليء بمعلومات مخفية عن الخطوط والأحجام والهوامش، ولن يعرف المتصفح ماذا يفعل به. يجب أن تكون الشيفرة **نصًا عاديًا**: الرموز التي كتبتها فقط ولا شيء غيرها.',
      },
    },
    { type: 'heading', text: { en: 'Install Visual Studio Code', ar: 'ثبّت Visual Studio Code' } },
    {
      type: 'text',
      text: {
        en: 'We recommend **Visual Studio Code**, usually called **VS Code**. It is free, works on Windows, macOS and Linux, and a great many developers use it every day. If you already like another editor, keep it. Everything in this course works there too.',
        ar: 'ننصحك ببرنامج **Visual Studio Code** ويُعرف باسم **VS Code**. هو مجاني ويعمل على Windows وmacOS وLinux، ويستخدمه عدد كبير جدًا من المطورين كل يوم. وإذا كنت تفضّل محررًا آخر فاحتفظ به، فكل ما في هذا المسار يعمل عليه أيضًا.',
      },
    },
    {
      type: 'list',
      items: {
        en: [
          'Go to `code.visualstudio.com` and download the version for your computer. Type the address yourself, so you don’t end up on a copy of the site.',
          'Open the downloaded file and follow the steps. The settings it suggests are fine.',
          'Start VS Code. The welcome page can be closed.',
        ],
        ar: [
          'اذهب إلى `code.visualstudio.com` ونزّل النسخة المناسبة لحاسوبك. اكتب العنوان بنفسك حتى لا تصل إلى موقع مقلّد.',
          'افتح الملف الذي نزّلته واتبع الخطوات. الإعدادات المقترحة مناسبة.',
          'شغّل VS Code. ويمكنك إغلاق صفحة الترحيب.',
        ],
      },
    },
    {
      type: 'note',
      text: {
        en: 'No computer today? Read on and do the exercises here on your phone. Everything in this app works without installing anything. You will want a computer by the time you build your first project.',
        ar: 'ليس لديك حاسوب اليوم؟ تابع القراءة وحل التمارين هنا على هاتفك، فكل ما في هذا التطبيق يعمل دون تثبيت أي شيء. ستحتاج إلى حاسوب حين تبني مشروعك الأول.',
      },
    },
    { type: 'heading', text: { en: 'Find your way around', ar: 'تعرّف على المحرر' } },
    { type: 'text', text: { en: 'It looks like a lot of buttons at first, but you need only five areas. Press each one to see what it is for.', ar: 'يبدو مليئًا بالأزرار في البداية، لكنك تحتاج إلى خمس مناطق فقط. اضغط على كل واحدة لتعرف وظيفتها.' } },
    { type: 'figure', figure: 'editor' },
    { type: 'heading', text: { en: 'Open a folder, not a file', ar: 'افتح مجلدًا لا ملفًا' } },
    {
      type: 'text',
      text: {
        en: 'A project is never one file. A small website already has pages, styles and images. So make one folder for each project, and open the whole folder with **File > Open Folder**. The editor then sees all the files and can help you move between them.',
        ar: 'المشروع ليس ملفًا واحدًا أبدًا. حتى الموقع الصغير فيه صفحات وتنسيقات وصور. لذلك أنشئ مجلدًا لكل مشروع وافتح المجلد كله من **File > Open Folder**. عندها يرى المحرر كل الملفات ويساعدك على التنقل بينها.',
      },
    },
    { type: 'heading', text: { en: 'Four habits that save hours', ar: 'أربع عادات توفّر ساعات' } },
    {
      type: 'list',
      items: {
        en: [
          '**Save all the time.** Press `Ctrl+S`, or `Cmd+S` on a Mac. Or turn on **File > Auto Save** and forget about it.',
          '**Find files by name.** Press `Ctrl+P` or `Cmd+P`, type a few letters and press Enter.',
          '**Undo without fear.** `Ctrl+Z` or `Cmd+Z` goes back many steps, so you can experiment.',
          '**Ask the editor.** `Ctrl+Shift+P` or `Cmd+Shift+P` opens a search box for every command it has.',
        ],
        ar: [
          '**احفظ دائمًا.** اضغط `Ctrl+S` أو `Cmd+S` على أجهزة Mac. أو فعّل **File > Auto Save** وانسَ الأمر.',
          '**ابحث عن الملفات بأسمائها.** اضغط `Ctrl+P` أو `Cmd+P` واكتب بضعة أحرف ثم Enter.',
          '**تراجع بلا خوف.** يعيدك `Ctrl+Z` أو `Cmd+Z` خطوات كثيرة، فجرّب كما تشاء.',
          '**اسأل المحرر.** يفتح `Ctrl+Shift+P` أو `Cmd+Shift+P` مربع بحث عن كل أوامره.',
        ],
      },
    },
    {
      type: 'note',
      text: {
        en: 'You will see long lists of "must-have" extensions online. Start with none. Add one when you notice something you need, and you will know what each of them does.',
        ar: 'ستجد على الإنترنت قوائم طويلة من الإضافات «الضرورية». ابدأ بدونها كلها، وأضف واحدة حين تلاحظ حاجتك إليها، فتعرف بذلك ما تفعله كل إضافة.',
      },
    },
  ],
  exercise: {
    type: 'order',
    task: {
      en: 'This is how developers work all day. Put the steps in order, then do them for real on your computer.',
      ar: 'هكذا يعمل المطورون طوال اليوم. رتّب الخطوات ثم نفّذها فعلًا على حاسوبك.',
    },
    steps: [
      { en: 'Make a new, empty folder called my-first-site', ar: 'أنشئ مجلدًا جديدًا فارغًا باسم my-first-site' },
      { en: 'Open that folder in the editor', ar: 'افتح ذلك المجلد في المحرر' },
      { en: 'Create a file in it called index.html', ar: 'أنشئ فيه ملفًا باسم index.html' },
      { en: 'Type "Hello" in the new file', ar: 'اكتب «Hello» في الملف الجديد' },
      { en: 'Save, so the dot on the tab disappears', ar: 'احفظ حتى تختفي النقطة من علامة التبويب' },
      { en: 'Double-click the file to see "Hello" in the browser', ar: 'اضغط على الملف مرتين لترى «Hello» في المتصفح' },
      { en: 'Change the word, save again and refresh the browser', ar: 'غيّر الكلمة واحفظ من جديد ثم حدّث المتصفح' },
    ],
  },
  quiz: [
    {
      text: { en: 'You changed the text, but the browser still shows the old one. There is a dot on the tab. What is wrong?', ar: 'غيّرت النص لكن المتصفح ما زال يعرض القديم، وتوجد نقطة على علامة التبويب. ما المشكلة؟' },
      options: [
        { text: { en: 'The browser is broken', ar: 'المتصفح معطل' }, why: { en: 'The browser shows the file exactly as it was last saved.', ar: 'المتصفح يعرض الملف كما حُفظ آخر مرة تمامًا.' } },
        { text: { en: 'The file is not saved', ar: 'الملف لم يُحفظ' }, correct: true, why: { en: 'Right. The dot means your change is only in memory. Save, then refresh.', ar: 'صحيح. النقطة تعني أن التغيير ما زال في الذاكرة فقط. احفظ ثم حدّث الصفحة.' } },
        { text: { en: 'You need an extension', ar: 'تحتاج إلى إضافة' }, why: { en: 'No extension is needed for this. Look at the dot again.', ar: 'لا تحتاج إلى إضافة لهذا. انظر إلى النقطة من جديد.' } },
      ],
    },
    {
      text: { en: 'Why is a Word document a bad place for code?', ar: 'لماذا لا يصلح مستند Word لكتابة الشيفرة؟' },
      options: [
        { text: { en: 'It saves hidden formatting together with the text', ar: 'لأنه يحفظ تنسيقات مخفية مع النص' }, correct: true, why: { en: 'Right. Browsers and other tools expect plain text and nothing else.', ar: 'صحيح. المتصفحات والأدوات الأخرى تتوقع نصًا عاديًا فقط.' } },
        { text: { en: 'It cannot write English letters', ar: 'لأنه لا يكتب الحروف الإنجليزية' }, why: { en: 'It can. The problem is what it adds around them.', ar: 'يستطيع ذلك. المشكلة فيما يضيفه حولها.' } },
        { text: { en: 'It costs money', ar: 'لأنه غير مجاني' }, why: { en: 'Even a free one would have the same problem.', ar: 'حتى لو كان مجانيًا لبقيت المشكلة نفسها.' } },
      ],
    },
    {
      text: { en: 'What should you open in the editor when you start working?', ar: 'ماذا تفتح في المحرر حين تبدأ العمل؟' },
      options: [
        { text: { en: 'Only the file you want to change', ar: 'الملف الذي تريد تغييره فقط' }, why: { en: 'That works, but the editor can’t see the files that belong with it.', ar: 'هذا ممكن، لكن المحرر لن يرى الملفات المرتبطة به.' } },
        { text: { en: 'Your whole Documents folder', ar: 'مجلد المستندات كله' }, why: { en: 'Then your project is mixed with everything else you own.', ar: 'عندها يختلط مشروعك بكل ملفاتك الأخرى.' } },
        { text: { en: 'The project’s folder', ar: 'مجلد المشروع' }, correct: true, why: { en: 'Right. You see all of the project and nothing else.', ar: 'صحيح. ترى المشروع كله ولا شيء غيره.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Tutorial: Get started with Visual Studio Code',
      source: 'Visual Studio Code',
      url: 'https://code.visualstudio.com/docs/editing/getting-started/editor-tutorial',
      note: { en: 'A guided tour from the makers of the editor. In English.', ar: 'جولة موجّهة من صانعي المحرر. بالإنجليزية.' },
    },
    {
      title: 'Code editors',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Code_editors',
      note: { en: 'What an editor can do for you, with more on extensions. In English.', ar: 'ما يستطيع المحرر فعله لك، مع المزيد عن الإضافات. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
