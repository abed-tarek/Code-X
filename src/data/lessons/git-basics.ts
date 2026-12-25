import { historyOf, stateOf, tipOf } from '../../git/repo';
import type { Shell } from '../../terminal/shell';
import type { Lesson } from '../types';

const page = '<h1>Mona</h1>\n<p>I build websites.</p>\n<link rel="stylesheet" href="style.css">';
const css = 'h1 {\n  color: teal;\n}';

const commits = ({ repo }: Shell) => (repo ? historyOf(repo.commits, tipOf(repo)?.id) : []);
/** A password that was saved once stays in the history. */
const clean = (shell: Shell) => commits(shell).every(({ files }) => !('passwords.txt' in files));

export default {
  minutes: 30,
  intro: {
    en: 'site-final.zip, site-final2.zip, site-really-final.zip. Everyone has done it. **Git** is the better way: it keeps every version of your project, says who changed what and why, and brings any of them back. Almost every company uses it.',
    ar: 'site-final.zip ثم site-final2.zip ثم site-really-final.zip. كلنا فعلنا ذلك. **Git** هو الطريقة الأفضل: يحفظ كل نسخة من مشروعك، ويخبرك من غيّر ماذا ولماذا، ويعيد إليك أي نسخة منها. وتستخدمه كل الشركات تقريبًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A photo album of your project', ar: 'ألبوم صور لمشروعك' } },
    { type: 'text', text: { en: 'A **commit** is a photo of all your files at one moment, with a short message about what changed. The commits stand in a row, each one after the one before it. That row is the **history**. A project folder with a history is called a **repository**, or repo for short.', ar: 'الـ **commit** صورة لكل ملفاتك في لحظة معينة، معها رسالة قصيرة عما تغيّر. تقف الـ commits في صف، كل واحد بعد الذي قبله، وهذا الصف هو **التاريخ (history)**. ومجلد المشروع الذي له تاريخ يسمى **مستودعًا (repository)** أو repo اختصارًا.' } },
    { type: 'heading', text: { en: 'Three steps to a commit', ar: 'ثلاث خطوات إلى commit' } },
    {
      type: 'list',
      items: {
        en: ['**Change** your files, as always.', '**Choose** what belongs in the photo: `git add index.html`. The chosen files are called **staged**. `git add .` chooses everything.', '**Take the photo**: `git commit -m "Add the opening hours"`. The `-m` stands for message.'],
        ar: ['**غيّر** ملفاتك كالمعتاد.', '**اختر** ما يدخل في الصورة: `git add index.html`. تسمى الملفات المختارة **staged**. و`git add .` يختار كل شيء.', '**التقط الصورة**: `git commit -m "Add the opening hours"`. والحرف `-m` اختصار message أي الرسالة.'],
      },
    },
    { type: 'text', text: { en: 'Why choose first? Because you often change two things at once. Put them in two commits, and later you can understand or undo one without the other.', ar: 'لماذا نختار أولًا؟ لأنك كثيرًا ما تغيّر شيئين معًا. ضعهما في اثنين من الـ commits، فتستطيع لاحقًا أن تفهم أحدهما أو تتراجع عنه دون الآخر.' } },
    { type: 'text', text: { en: 'Try it. This repo has one commit. Change the price in the file, then type `git status`, `git add index.html`, `git status` again, and `git commit -m "Raise the price"`. Watch where the file goes after each command.', ar: 'جرّب. في هذا المستودع commit واحد. غيّر السعر في الملف، ثم اكتب `git status` ثم `git add index.html` ثم `git status` مرة أخرى ثم `git commit -m "Raise the price"`. راقب أين يذهب الملف بعد كل أمر.' } },
    {
      type: 'git',
      files: { cafe: { 'index.html': '<h1>Cafe Nile</h1>\n<p>Tea: 10 pounds</p>', 'style.css': 'h1 { color: brown; }' } },
      start: ['cd cafe', 'git init', 'git add .', 'git commit -m "Add the first page"'],
      caption: { en: '`git status` is the command you will type most. It says where you are, and often what to do next.', ar: '`git status` هو الأمر الذي ستكتبه أكثر من غيره. يخبرك أين أنت، وغالبًا ماذا تفعل بعد ذلك.' },
    },
    { type: 'heading', text: { en: 'Look back, and go back', ar: 'انظر إلى الوراء وارجع' } },
    {
      type: 'list',
      items: {
        en: ['`git log --oneline` lists the commits, the newest first. The strange number in front, like `3f9a1c2`, is the **id** of the commit.', '`git diff` shows what you changed since the last `add`. Lines with `-` are gone, lines with `+` are new.', '`git restore index.html` throws away your changes in a file and brings back the version from the last `add` or commit.', '`git restore --staged index.html` only takes a file out of the choice. Your changes stay.'],
        ar: ['`git log --oneline` يعرض الـ commits، الأحدث أولًا. والرقم الغريب في البداية مثل `3f9a1c2` هو **معرّف (id)** الـ commit.', '`git diff` يعرض ما غيّرته منذ آخر `add`. الأسطر التي تبدأ بـ `-` حُذفت، والتي تبدأ بـ `+` جديدة.', '`git restore index.html` يرمي تغييراتك في ملف ويعيد نسخته من آخر `add` أو commit.', '`git restore --staged index.html` يُخرج الملف من الاختيار فقط، وتبقى تغييراتك.'],
      },
    },
    { type: 'note', text: { en: '`git restore` can’t be undone. What was never in a commit, Git can’t bring back. So commit often: a small commit every time something works.', ar: 'لا يمكن التراجع عن `git restore`. ما لم يدخل في commit قط لا يستطيع Git إعادته. لذلك احفظ كثيرًا: commit صغير كلما اشتغل شيء.' } },
    { type: 'heading', text: { en: 'A message for your future self', ar: 'رسالة إلى نفسك في المستقبل' } },
    { type: 'text', text: { en: 'In six months, "fix" and "changes" tell you nothing. Say what the commit does, as if you were giving an order: "Add the opening hours", "Fix the menu on phones". Developers usually write them in English.', ar: 'بعد ستة أشهر لن تخبرك «fix» و«changes» بأي شيء. اكتب ماذا يفعل الـ commit بصيغة الأمر: "Add the opening hours" أو "Fix the menu on phones". ويكتبها المطورون بالإنجليزية عادة.' } },
    { type: 'heading', text: { en: 'What Git should not see', ar: 'ما لا ينبغي أن يراه Git' } },
    { type: 'text', text: { en: 'Some files never belong in a repo: passwords and secret keys, and big folders that a tool can make again, such as `node_modules`. Write their names in a file called `.gitignore`, one on each line, and Git acts as if they weren’t there. The `.gitignore` itself does belong in a commit.', ar: 'بعض الملفات لا مكان لها في المستودع أبدًا: كلمات المرور والمفاتيح السرية، والمجلدات الكبيرة التي تستطيع أداة إنشاءها من جديد مثل `node_modules`. اكتب أسماءها في ملف اسمه `.gitignore`، كل اسم في سطر، فيتصرف Git كأنها غير موجودة. أما `.gitignore` نفسه فمكانه في commit.' } },
    { type: 'code', language: 'text', code: 'passwords.txt\nnode_modules/\n*.log', caption: { en: 'A file, a whole folder, and every file that ends in `.log`.', ar: 'ملف، ومجلد كامل، وكل ملف ينتهي بـ `.log`.' } },
    { type: 'heading', text: { en: 'On your own computer', ar: 'على حاسوبك' } },
    { type: 'text', text: { en: 'Install Git from git-scm.com, and tell it once who you are. Your name and email go into every commit, and everybody who can see the repo can read them.', ar: 'ثبّت Git من git-scm.com، وعرّفه بنفسك مرة واحدة. يدخل اسمك وبريدك في كل commit، ويستطيع قراءتهما كل من يرى المستودع.' } },
    { type: 'code', language: 'text', code: 'git config --global user.name "Your name"\ngit config --global user.email "you@example.com"\ngit config --global init.defaultBranch main' },
    { type: 'text', text: { en: 'VS Code can do all of this with buttons, in **Source Control** on the left. Learn the commands first, then you will know what the buttons do. And if `git log` fills the whole screen, press `q` to leave it.', ar: 'يستطيع VS Code فعل كل ذلك بالأزرار من **Source Control** على اليسار. تعلّم الأوامر أولًا فتفهم ما تفعله الأزرار. وإذا ملأ `git log` الشاشة كلها فاضغط `q` للخروج منه.' } },
  ],
  exercise: {
    type: 'git',
    task: { en: 'Mona’s portfolio has no history yet, and there is a file in the folder that nobody should see. You are already in the folder.', ar: 'ليس لموقع Mona الشخصي تاريخ بعد، وفي المجلد ملف لا ينبغي أن يراه أحد. أنت داخل المجلد بالفعل.' },
    steps: {
      en: ['Make the folder a repository with `git init`.', 'Create `.gitignore` with `touch .gitignore`, open it in the editor, and write `passwords.txt` in it.', 'Choose everything, and look with `git status` before you commit it.', 'Change the text in the `<h1>` of `index.html`. Commit this change alone, with a good message.'],
      ar: ['اجعل المجلد مستودعًا بالأمر `git init`.', 'أنشئ `.gitignore` بالأمر `touch .gitignore` وافتحه في المحرر واكتب فيه `passwords.txt`.', 'اختر كل شيء، وانظر بـ `git status` قبل أن تحفظه في commit.', 'غيّر النص داخل `<h1>` في `index.html`، واحفظ هذا التغيير وحده في commit برسالة جيدة.'],
    },
    files: { portfolio: { 'index.html': page, 'style.css': css, 'passwords.txt': 'mail: koshari123' } },
    start: ['cd portfolio'],
    goals: [
      { label: { en: 'The folder is a repository', ar: 'المجلد مستودع' }, test: ({ repo }) => repo?.place.at(-1) === 'portfolio' },
      { label: { en: 'Git ignores `passwords.txt`', ar: 'يتجاهل Git الملف `passwords.txt`' }, test: (shell) => shell.repo !== undefined && clean(shell) && !('passwords.txt' in shell.repo.staged) && !stateOf(shell, shell.repo).untracked.includes('passwords.txt') },
      { label: { en: 'The first commit has the page, the CSS and `.gitignore`, and no passwords', ar: 'في أول commit الصفحة وCSS و`.gitignore` دون كلمات مرور' }, test: (shell) => clean(shell) && commits(shell).some(({ files }) => ['index.html', 'style.css', '.gitignore'].every((name) => name in files)) },
      {
        label: { en: 'A later commit changes only the heading', ar: 'commit لاحق يغيّر العنوان فقط' },
        test: (shell) => clean(shell) && commits(shell).some(({ files, parents: [parent] }) => {
          const before = shell.repo!.commits[parent]?.files;
          const heading = (html = '') => /<h1>(.*?)<\/h1>/s.exec(html)?.[1].trim();
          return before !== undefined && Object.keys({ ...files, ...before }).filter((name) => files[name] !== before[name]).join() === 'index.html' && !!heading(files['index.html']) && heading(files['index.html']) !== heading(before['index.html']);
        }),
      },
    ],
    solution: ['git init', 'touch .gitignore', { file: '.gitignore', text: 'passwords.txt' }, 'git add .', 'git status', 'git commit -m "Add the first page"', { file: 'index.html', text: page.replace('Mona', 'Mona Adel') }, 'git add index.html', 'git commit -m "Show the full name"'],
  },
  quiz: [
    {
      text: { en: 'You changed `index.html` and typed `git commit -m "New title"`. Git says "no changes added to commit". Why?', ar: 'غيّرت `index.html` وكتبت `git commit -m "New title"`، فقال Git: ‎"no changes added to commit"‎. لماذا؟' },
      options: [
        { text: { en: 'The message is too short', ar: 'الرسالة قصيرة جدًا' }, why: { en: 'Git accepts any message that isn’t empty.', ar: 'يقبل Git أي رسالة ليست فارغة.' } },
        { text: { en: 'You didn’t choose the file with `git add`', ar: 'لم تختر الملف بـ `git add`' }, correct: true, why: { en: 'Right. A commit contains only what was chosen.', ar: 'صحيح. لا يدخل في الـ commit إلا ما اخترته.' } },
        { text: { en: 'The file wasn’t saved in a new folder', ar: 'لم يُحفظ الملف في مجلد جديد' }, why: { en: 'Files stay where they are. Git keeps the versions for you.', ar: 'تبقى الملفات في مكانها، ويحتفظ Git بالنسخ نيابة عنك.' } },
      ],
    },
    {
      text: { en: 'You committed a password, then deleted it in the next commit. Is it safe now?', ar: 'حفظت كلمة مرور في commit ثم حذفتها في الـ commit التالي. هل أصبحت في أمان؟' },
      options: [
        { text: { en: 'No, it is still in the history. Change the password', ar: 'لا، ما زالت في التاريخ. غيّر كلمة المرور' }, correct: true, why: { en: 'Right. Every old version can be read. That is what Git is for.', ar: 'صحيح. يمكن قراءة كل نسخة قديمة، فهذا هو عمل Git.' } },
        { text: { en: 'Yes, the file is gone', ar: 'نعم، اختفى الملف' }, why: { en: 'It is gone from the newest version only.', ar: 'اختفى من أحدث نسخة فقط.' } },
        { text: { en: 'Yes, if you add it to `.gitignore`', ar: 'نعم، إذا أضفته إلى `.gitignore`' }, why: { en: '`.gitignore` only helps before the first commit of a file.', ar: '`.gitignore` يفيد فقط قبل أول commit للملف.' } },
      ],
    },
    {
      text: { en: 'Which commit message will help you most next year?', ar: 'أي رسالة ستفيدك أكثر بعد عام؟' },
      options: [
        { text: { en: '"Changes"', ar: '"Changes"' }, why: { en: 'Every commit is a change. Which one was it?', ar: 'كل commit تغيير. فأي تغيير كان؟' } },
        { text: { en: '"Final version!!"', ar: '"Final version!!"' }, why: { en: 'It never is.', ar: 'لا تكون الأخيرة أبدًا.' } },
        { text: { en: '"Fix the menu on small screens"', ar: '"Fix the menu on small screens"' }, correct: true, why: { en: 'Right. It says what was done and where.', ar: 'صحيح. تقول ماذا تم وأين.' } },
      ],
    },
  ],
  reading: [
    { title: 'Recording Changes to the Repository', source: 'Pro Git', url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository', note: { en: 'The chapter on status, add, commit and .gitignore in the free Git book. In English.', ar: 'فصل status وadd وcommit و.gitignore من كتاب Git المجاني. بالإنجليزية.' } },
    { title: 'Version control', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Version_control', note: { en: 'Why teams need Git, with more places to learn it. In English.', ar: 'لماذا تحتاج الفرق إلى Git، ومصادر أخرى لتعلمه. بالإنجليزية.' } },
  ],
} satisfies Lesson;
