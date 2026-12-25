import { find, resolvePath, showPath, type Shell } from '../../terminal/shell';
import type { Lesson } from '../types';

const recipes = ['home', 'student', 'projects', 'recipes'];

function readsIdeas({ cwd }: Shell, line: string): boolean {
  const path = /^cat\s+["']?([^"']+)/.exec(line)?.[1];
  return path !== undefined && showPath(resolvePath(path, cwd)) === '/home/student/projects/ideas.txt';
}

export default {
  minutes: 22,
  intro: {
    en: 'In films, hackers type white text on a black screen. That screen is the terminal, and it is far less scary than it looks. It is just another way to talk to your computer: you type a sentence, it answers.',
    ar: 'في الأفلام يكتب المخترقون نصًا أبيض على شاشة سوداء. تلك الشاشة هي الطرفية، وهي أقل رهبة بكثير مما تبدو. إنها مجرد طريقة أخرى للحديث مع حاسوبك: تكتب جملة فيجيبك.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Why type when you can click?', ar: 'لماذا نكتب ونحن نستطيع الضغط؟' } },
    {
      type: 'text',
      text: {
        en: 'Many of the tools developers use have no buttons at all. You start them with a command. Commands can also be saved, repeated and sent to a colleague, which is hard to do with mouse clicks. And most servers have no screen, so the terminal is the only way in.',
        ar: 'كثير من أدوات المطورين ليس فيها أزرار أصلًا، بل تبدأ بأمر مكتوب. ويمكن حفظ الأوامر وتكرارها وإرسالها إلى زميل، وهذا صعب مع ضغطات الفأرة. كما أن معظم الخوادم بلا شاشة، فالطرفية هي الطريق الوحيد إليها.',
      },
    },
    { type: 'heading', text: { en: 'You are always inside a folder', ar: 'أنت دائمًا داخل مجلد' } },
    {
      type: 'text',
      text: {
        en: 'The terminal is always "standing" in one folder, and commands work on that folder. This is the whole secret. Before the `$` you see where you are. The sign `~` is short for your own home folder.',
        ar: 'الطرفية «تقف» دائمًا في مجلد واحد، والأوامر تعمل على هذا المجلد. هذا هو السر كله. وقبل علامة `$` ترى مكانك. والعلامة `~` اختصار لمجلدك الشخصي.',
      },
    },
    {
      type: 'list',
      items: {
        en: [
          '`pwd` answers "where am I?" It stands for "print working directory".',
          '`ls` answers "what is here?" It lists the files and folders.',
          '`cd projects` goes into the folder called projects. It stands for "change directory".',
          '`cd ..` goes up one folder. You know the two dots from the lesson about paths.',
        ],
        ar: [
          '`pwd` يجيب عن سؤال «أين أنا؟»، وهو اختصار print working directory.',
          '`ls` يجيب عن سؤال «ماذا يوجد هنا؟»، فيعرض الملفات والمجلدات.',
          '`cd projects` يدخل إلى مجلد projects، وهو اختصار change directory.',
          '`cd ..` يصعد مجلدًا واحدًا. تعرف النقطتين من درس المسارات.',
        ],
      },
    },
    {
      type: 'text',
      text: {
        en: 'Try it. This terminal is a pretend computer, so you can’t break anything. Type `ls` and press Enter. Then go into `projects`, look around, and find the recipe website.',
        ar: 'جرّب الآن. هذه الطرفية حاسوب تجريبي، فلا يمكنك إتلاف أي شيء. اكتب `ls` واضغط Enter. ثم ادخل إلى `projects` وانظر حولك واعثر على موقع الوصفات.',
      },
    },
    { type: 'figure', figure: 'terminal' },
    { type: 'heading', text: { en: 'Make and change things', ar: 'أنشئ الأشياء وغيّرها' } },
    {
      type: 'list',
      items: {
        en: [
          '`mkdir photos` makes a new folder.',
          '`touch notes.txt` makes a new, empty file. In Windows PowerShell, write `ni notes.txt` instead.',
          '`cat notes.txt` shows what is written in a file.',
          '`mv old.txt new.txt` gives a file a new name, or moves it if the second name is a folder.',
          '`rm notes.txt` deletes a file.',
        ],
        ar: [
          '`mkdir photos` ينشئ مجلدًا جديدًا.',
          '`touch notes.txt` ينشئ ملفًا جديدًا فارغًا. وفي Windows PowerShell اكتب `ni notes.txt` بدلًا منه.',
          '`cat notes.txt` يعرض ما هو مكتوب في الملف.',
          '`mv old.txt new.txt` يعطي الملف اسمًا جديدًا، أو ينقله إذا كان الاسم الثاني مجلدًا.',
          '`rm notes.txt` يحذف ملفًا.',
        ],
      },
    },
    {
      type: 'note',
      text: {
        en: '`rm` doesn’t use the recycle bin. What it deletes is gone. Read the line once more before you press Enter, and never run a command from the internet that you don’t understand.',
        ar: 'الأمر `rm` لا يستخدم سلة المحذوفات، فما يحذفه يختفي نهائيًا. اقرأ السطر مرة أخرى قبل أن تضغط Enter، ولا تنفذ أبدًا أمرًا من الإنترنت لا تفهمه.',
      },
    },
    { type: 'heading', text: { en: 'Type less', ar: 'اكتب أقل' } },
    {
      type: 'list',
      items: {
        en: [
          'Write the first letters of a name and press **Tab**. The terminal finishes it for you, without spelling mistakes.',
          'Press the **up arrow** to bring back the last command.',
          'When a command is running and you want to stop it, press `Ctrl+C`.',
        ],
        ar: [
          'اكتب الحروف الأولى من الاسم واضغط **Tab**، فتكمله الطرفية عنك دون أخطاء إملائية.',
          'اضغط **السهم العلوي** لاستعادة الأمر الأخير.',
          'إذا كان أمر ما يعمل وأردت إيقافه فاضغط `Ctrl+C`.',
        ],
      },
    },
    { type: 'heading', text: { en: 'Open a real one', ar: 'افتح طرفية حقيقية' } },
    {
      type: 'text',
      text: {
        en: 'In VS Code, choose **Terminal > New Terminal**. It opens inside your project’s folder. On a Mac you can also open the app called Terminal, and on Windows the one called PowerShell. The commands in this lesson work in all of them, except `touch` on Windows. The answers may look a little different.',
        ar: 'في VS Code اختر **Terminal > New Terminal**، فتُفتح داخل مجلد مشروعك. وعلى Mac يمكنك أيضًا فتح تطبيق Terminal، وعلى Windows تطبيق PowerShell. تعمل أوامر هذا الدرس فيها جميعًا ما عدا `touch` على Windows. وقد يختلف شكل الإجابات قليلًا.',
      },
    },
  ],
  exercise: {
    type: 'terminal',
    task: { en: 'Start a new website using only the keyboard. If you get lost, `pwd` and `ls` will help you.', ar: 'ابدأ موقعًا جديدًا باستخدام لوحة المفاتيح فقط. وإذا تهت فسيساعدك `pwd` و`ls`.' },
    files: { photos: { 'cake.jpg': '(a photo of a cake)' }, projects: { 'ideas.txt': 'A website for my recipes' } },
    goals: [
      { label: { en: 'Read the file `ideas.txt` in `projects`', ar: 'اقرأ الملف `ideas.txt` الموجود في `projects`' }, test: readsIdeas },
      { label: { en: 'Make a folder called `recipes` in `projects`', ar: 'أنشئ مجلدًا باسم `recipes` داخل `projects`' }, test: ({ root }) => typeof find(root, recipes) === 'object' },
      { label: { en: 'Go into `recipes`', ar: 'ادخل إلى `recipes`' }, test: ({ cwd }) => showPath(cwd) === showPath(recipes) },
      { label: { en: 'Create the file `index.html` in it', ar: 'أنشئ فيه الملف `index.html`' }, test: ({ root }) => typeof find(root, [...recipes, 'index.html']) === 'string' },
      { label: { en: 'Move `cake.jpg` from `photos` into `recipes`', ar: 'انقل `cake.jpg` من `photos` إلى `recipes`' }, test: ({ root }) => find(root, [...recipes, 'cake.jpg']) !== undefined },
    ],
  },
  quiz: [
    {
      text: { en: 'You type `cd photos` and get "no such file or directory". What do you do first?', ar: 'كتبت `cd photos` فظهر «no such file or directory». ماذا تفعل أولًا؟' },
      options: [
        { text: { en: 'Restart the computer', ar: 'أعيد تشغيل الحاسوب' }, why: { en: 'The computer is fine. It is telling you that this folder isn’t here.', ar: 'الحاسوب سليم. هو يخبرك بأن هذا المجلد غير موجود هنا.' } },
        { text: { en: 'Use `ls` to see what is here', ar: 'أستخدم `ls` لأرى ما هو موجود هنا' }, correct: true, why: { en: 'Right. You are probably in another folder, or the name is spelled differently.', ar: 'صحيح. الأرجح أنك في مجلد آخر، أو أن الاسم مكتوب بشكل مختلف.' } },
        { text: { en: 'Type the same command again', ar: 'أكتب الأمر نفسه مرة أخرى' }, why: { en: 'The same command in the same place gives the same answer.', ar: 'الأمر نفسه في المكان نفسه يعطي الإجابة نفسها.' } },
      ],
    },
    {
      text: { en: 'You are in `~/projects/recipes`. Where are you after `cd ..`?', ar: 'أنت في `~/projects/recipes`. أين تصبح بعد `cd ..`؟' },
      options: [
        { text: { en: '`~/projects`', ar: '`~/projects`' }, correct: true, why: { en: 'Right. Two dots go up one folder.', ar: 'صحيح. النقطتان تصعدان مجلدًا واحدًا.' } },
        { text: { en: '`~`', ar: '`~`' }, why: { en: 'That would take `cd ../..`, or just `cd`.', ar: 'هذا يحتاج إلى `cd ../..` أو `cd` وحدها.' } },
        { text: { en: 'The folder you were in before', ar: 'المجلد الذي كنت فيه من قبل' }, why: { en: 'The two dots mean the folder above, wherever you came from.', ar: 'النقطتان تعنيان المجلد الأعلى، أيًّا كان المكان الذي جئت منه.' } },
      ],
    },
    {
      text: { en: 'What is special about `rm`?', ar: 'ما الذي يميز الأمر `rm`؟' },
      options: [
        { text: { en: 'It only works on empty files', ar: 'يعمل على الملفات الفارغة فقط' }, why: { en: 'It deletes files whatever is in them.', ar: 'يحذف الملفات مهما كان محتواها.' } },
        { text: { en: 'It asks you twice before it deletes', ar: 'يسألك مرتين قبل الحذف' }, why: { en: 'Normally it doesn’t ask at all.', ar: 'في العادة لا يسألك أبدًا.' } },
        { text: { en: 'What it deletes doesn’t go to the recycle bin', ar: 'ما يحذفه لا يذهب إلى سلة المحذوفات' }, correct: true, why: { en: 'Right. So read the line again before you press Enter.', ar: 'صحيح. لذلك اقرأ السطر من جديد قبل أن تضغط Enter.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Command line crash course',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line',
      note: { en: 'More commands, and how to install tools with them. In English.', ar: 'أوامر أكثر، وكيف تثبّت الأدوات بها. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
