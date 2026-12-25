import { contains, historyOf, makeCommit, YOU, type Hub } from '../../git/repo';
import type { Shell } from '../../terminal/shell';
import type { Lesson } from '../types';

const cafe = 'https://github.com/mona/cafe';
const first = makeCommit('Add the first page', 'Mona', [], { 'index.html': '<h1>Cafe Nile</h1>\n<p>Tea: 10 pounds</p>' });
const second = makeCommit('Add a README', 'Mona', [first.id], { ...first.files, 'README.md': '# Cafe Nile\nThe website of our cafe.' });
const cafeHub: Hub = { [cafe]: { commits: { [first.id]: first, [second.id]: second }, branches: { main: second.id } } };

const recipes = 'https://github.com/you/recipes';
const readme = { 'README.md': '# Recipes\nOur favorite dishes.' };
const recipesHub: Hub = { [recipes]: { commits: {}, branches: {}, later: { message: 'Add a README', author: 'Omar', files: readme } } };

const omars = ({ message, author }: { message: string; author: string }) => author === 'Omar' && message === 'Add a README';
const there = ({ hub }: Shell) => hub![recipes];

export default {
  minutes: 28,
  intro: {
    en: 'So far your history lives on one computer. If it breaks, everything is gone. On **GitHub** your repository gets a home on the internet: a backup, a place to work together, and a page that shows employers what you can do.',
    ar: 'حتى الآن يعيش تاريخ مشروعك على حاسوب واحد، وإذا تعطل ضاع كل شيء. على **GitHub** يحصل مستودعك على بيت على الإنترنت: نسخة احتياطية، ومكان للعمل المشترك، وصفحة تُري أصحاب العمل ما تستطيع فعله.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Git and GitHub are two things', ar: 'Git وGitHub شيئان مختلفان' } },
    { type: 'text', text: { en: '**Git** is the program on your computer. **GitHub** is a website that stores Git repositories. GitLab and Bitbucket do the same job. There is a copy of the whole history in each place, and they only meet when you say so.', ar: '**Git** هو البرنامج الذي على حاسوبك. و**GitHub** موقع يحفظ مستودعات Git، ومثله GitLab وBitbucket. في كل مكان نسخة كاملة من التاريخ، ولا تلتقي النسختان إلا حين تطلب ذلك.' } },
    {
      type: 'list',
      items: {
        en: ['`git clone <address>` downloads a repository with its whole history, once at the beginning.', '`git push` sends your new commits to GitHub.', '`git pull` brings the new commits of others to you.'],
        ar: ['`git clone <address>` ينزّل مستودعًا بتاريخه كاملًا، مرة واحدة في البداية.', '`git push` يرسل الـ commits الجديدة إلى GitHub.', '`git pull` يجلب إليك commits الآخرين الجديدة.'],
      },
    },
    { type: 'text', text: { en: 'Try it with Mona’s cafe. Type the three lines, then change the price and commit. Look at GitHub below: it doesn’t know your commit yet. Now `git push`.', ar: 'جرّب مع مقهى Mona. اكتب الأسطر الثلاثة ثم غيّر السعر واحفظ في commit. انظر إلى GitHub في الأسفل: لا يعرف الـ commit بعد. والآن `git push`.' } },
    { type: 'code', language: 'text', code: `git clone ${cafe}\ncd cafe\ngit log --oneline` },
    {
      type: 'git',
      files: {},
      hub: cafeHub,
      github: cafe,
      caption: { en: '`origin` is Git’s name for the address you cloned from. `origin/main` is where `main` was on GitHub when your computer last asked.', ar: '`origin` هو الاسم الذي يطلقه Git على العنوان الذي نسخت منه. و`origin/main` هو مكان `main` على GitHub حين سأل حاسوبك آخر مرة.' },
    },
    { type: 'heading', text: { en: 'Bring your own project', ar: 'ارفع مشروعك أنت' } },
    { type: 'text', text: { en: 'If the project already exists on your computer, make an **empty** repository on GitHub: **New repository**, choose a name, and don’t add any files. Then connect the two:', ar: 'إذا كان المشروع موجودًا على حاسوبك فأنشئ مستودعًا **فارغًا** على GitHub: اختر **New repository** ثم اسمًا، ولا تضف أي ملفات. ثم اربط الاثنين:' } },
    { type: 'code', language: 'text', code: 'git remote add origin https://github.com/you/recipes.git\ngit push -u origin main', caption: { en: 'The `-u` makes Git remember the place. From then on, `git push` and `git pull` are enough.', ar: 'الحرف `-u` يجعل Git يتذكر المكان. وبعدها يكفي `git push` و`git pull`.' } },
    { type: 'text', text: { en: 'The first time, a browser window opens so that you can sign in. GitHub doesn’t accept your account’s password in the terminal.', ar: 'في المرة الأولى تُفتح نافذة متصفح لتسجيل الدخول، فـ GitHub لا يقبل كلمة مرور حسابك في الطرفية.' } },
    { type: 'heading', text: { en: '"Rejected": somebody was faster', ar: '«Rejected»: سبقك أحدهم' } },
    { type: 'text', text: { en: 'If a colleague pushed before you, GitHub refuses your push. It protects their work, because your copy doesn’t contain it yet. Bring it in, then push again:', ar: 'إذا رفع زميل عمله قبلك فسيرفض GitHub رفعك. هو يحمي عمله لأنه ليس في نسختك بعد. اجلبه أولًا ثم ارفع من جديد:' } },
    { type: 'code', language: 'text', code: 'git pull --no-rebase\ngit push', caption: { en: '`--no-rebase` says: join both with a merge, as in the last lesson. Git asks for it when both sides have new commits.', ar: '`--no-rebase` تعني: اجمع الاثنين بـ merge كما في الدرس السابق. ويطلبها Git حين يكون في الجهتين commits جديدة.' } },
    { type: 'note', text: { en: 'You will find the advice to use `git push --force`. It throws away what others have pushed. Don’t use it on a branch that you share.', ar: 'ستجد من ينصحك بـ `git push --force`. هذا يرمي ما رفعه الآخرون. لا تستخدمه على فرع تشاركه مع غيرك.' } },
    { type: 'heading', text: { en: 'Public, private, and a good README', ar: 'عام وخاص، وملف README جيد' } },
    { type: 'text', text: { en: 'Everybody on the internet can read a **public** repository. A **private** one is only for people you invite. The file `README.md` is shown on the front page. Say what the project does, how to start it, and add a picture. For many visitors it is the only thing they read.', ar: 'المستودع **العام (public)** يستطيع قراءته كل من على الإنترنت، و**الخاص (private)** لمن تدعوهم فقط. ويظهر الملف `README.md` في الصفحة الأولى. اكتب فيه ما يفعله المشروع وكيف يُشغَّل، وأضف صورة. كثير من الزوار لا يقرؤون غيره.' } },
  ],
  exercise: {
    type: 'git',
    task: { en: 'Your recipe site has two commits and no home. The empty repository on GitHub is ready. Omar works on it with you, and he is quick.', ar: 'في موقع وصفاتك اثنان من الـ commits وليس له بيت. المستودع الفارغ على GitHub جاهز. ويعمل Omar معك عليه، وهو سريع.' },
    steps: {
      en: [`Connect your repository with \`${recipes}\`.`, 'Push `main`. Look at GitHub: Omar adds something right away.', 'Add a dish to `index.html` and commit it.', 'Try to push. Read what Git says, and do what is needed.'],
      ar: [`اربط مستودعك بالعنوان \`${recipes}\`.`, 'ارفع `main`. انظر إلى GitHub: يضيف Omar شيئًا في الحال.', 'أضف طبقًا إلى `index.html` واحفظه في commit.', 'حاول الرفع. اقرأ ما يقوله Git وافعل اللازم.'],
    },
    files: { recipes: { 'index.html': '<h1>Recipes</h1>\n<ul>\n  <li>Koshari</li>\n</ul>' } },
    hub: recipesHub,
    github: recipes,
    start: ['cd recipes', 'git init', 'git add .', 'git commit -m "Add the first recipe"', { file: 'index.html', text: '<h1>Recipes</h1>\n<ul>\n  <li>Koshari</li>\n  <li>Molokhia</li>\n</ul>' }, 'git commit -am "Add molokhia"'],
    goals: [
      { label: { en: 'Your repository knows the address on GitHub', ar: 'يعرف مستودعك العنوان على GitHub' }, test: ({ repo }) => repo?.origin === recipes },
      { label: { en: 'Your commits are on GitHub', ar: 'الـ commits الخاصة بك على GitHub' }, test: (shell) => there(shell).branches.main !== undefined },
      { label: { en: 'Omar’s README is on your computer', ar: 'ملف README من Omar على حاسوبك' }, test: ({ repo }) => repo !== undefined && historyOf(repo.commits, repo.branches.main).some(omars) },
      {
        label: { en: 'GitHub has Omar’s work and your new dish', ar: 'على GitHub عمل Omar وطبقك الجديد' },
        test: (shell) => {
          const { commits, branches } = there(shell);
          const omar = Object.values(commits).find(omars);
          if (!omar || !contains(commits, branches.main, omar.id)) return false;
          const { files } = commits[branches.main];
          return 'README.md' in files && files['index.html'] !== omar.files['index.html'] && historyOf(commits, branches.main).some(({ author, files: own, id }) => author === YOU && own['index.html'] === files['index.html'] && !contains(commits, omar.id, id));
        },
      },
    ],
    solution: [
      `git remote add origin ${recipes}.git`, 'git push -u origin main',
      { file: 'index.html', text: '<h1>Recipes</h1>\n<ul>\n  <li>Koshari</li>\n  <li>Molokhia</li>\n  <li>Falafel</li>\n</ul>' }, 'git commit -am "Add falafel"',
      'git push', 'git pull --no-rebase', 'git push',
    ],
  },
  quiz: [
    {
      text: { en: 'You made a commit. Can your colleague see it on GitHub?', ar: 'صنعت commit. هل يستطيع زميلك رؤيته على GitHub؟' },
      options: [
        { text: { en: 'Yes, at once', ar: 'نعم، فورًا' }, why: { en: 'A commit happens on your computer only.', ar: 'يحدث الـ commit على حاسوبك فقط.' } },
        { text: { en: 'Yes, after a few minutes', ar: 'نعم، بعد بضع دقائق' }, why: { en: 'Git never sends anything by itself.', ar: 'لا يرسل Git أي شيء من تلقاء نفسه.' } },
        { text: { en: 'Only after `git push`', ar: 'فقط بعد `git push`' }, correct: true, why: { en: 'Right. So push at the end of the day at the latest.', ar: 'صحيح. لذلك ارفع عملك في نهاية اليوم على الأكثر.' } },
      ],
    },
    {
      text: { en: 'Your push is rejected with "fetch first". What does it mean?', ar: 'رُفض الرفع مع رسالة "fetch first". ما معنى ذلك؟' },
      options: [
        { text: { en: 'GitHub has commits that you don’t have yet', ar: 'على GitHub commits ليست عندك بعد' }, correct: true, why: { en: 'Right. Pull first, then push.', ar: 'صحيح. اجلب أولًا ثم ارفع.' } },
        { text: { en: 'Your password is wrong', ar: 'كلمة مرورك خاطئة' }, why: { en: 'Then the message would speak of authentication.', ar: 'عندها كانت الرسالة ستتحدث عن authentication.' } },
        { text: { en: 'Your code has a mistake', ar: 'في شيفرتك خطأ' }, why: { en: 'GitHub doesn’t run your code when you push.', ar: 'لا يفحص GitHub صحة شيفرتك قبل قبول الرفع.' } },
      ],
    },
    {
      text: { en: 'You want to work on a project that is already on GitHub. How do you begin?', ar: 'تريد العمل على مشروع موجود على GitHub. كيف تبدأ؟' },
      options: [
        { text: { en: '`git init`', ar: '`git init`' }, why: { en: 'That starts a new, empty history.', ar: 'هذا يبدأ تاريخًا جديدًا فارغًا.' } },
        { text: { en: '`git clone` and the address', ar: '`git clone` والعنوان' }, correct: true, why: { en: 'Right. You get the files and the whole history, already connected.', ar: 'صحيح. تحصل على الملفات والتاريخ كله، والربط جاهز.' } },
        { text: { en: '`git push`', ar: '`git push`' }, why: { en: 'That sends. You have nothing to send yet.', ar: 'هذا يرسل، وليس لديك ما ترسله بعد.' } },
      ],
    },
  ],
  reading: [
    { title: 'About remote repositories', source: 'GitHub Docs', url: 'https://docs.github.com/en/get-started/git-basics/about-remote-repositories', note: { en: 'How Git and GitHub are connected, and the two kinds of addresses. In English.', ar: 'كيف يرتبط Git بـ GitHub، ونوعا العناوين. بالإنجليزية.' } },
    { title: 'Quickstart for repositories', source: 'GitHub Docs', url: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories', note: { en: 'Create your first repository on the website. In English.', ar: 'أنشئ أول مستودع لك على الموقع. بالإنجليزية.' } },
  ],
} satisfies Lesson;
