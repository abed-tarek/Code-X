import type { Act } from '../../git/scene';
import { contains, historyOf, tipOf } from '../../git/repo';
import type { Shell } from '../../terminal/shell';
import type { Lesson } from '../types';

const html = (hours: string) => `<h1>Koshari Corner</h1>\n<p>Fresh every day.</p>\n<p>${hours}</p>`;
const light = 'body {\n  background: white;\n}';

const start: Act[] = [
  'cd shop', 'git init', 'git add .', 'git commit -m "Add the page"',
  'git switch -c hours', { file: 'index.html', text: html('Open until 12') }, 'git commit -am "Stay open until 12"',
  'git switch main', { file: 'index.html', text: html('Open on Fridays until 10') }, 'git commit -am "Say that Friday is open"',
];

const main = ({ repo }: Shell) => repo?.commits[repo.branches.main ?? ''];
const pageOf = (shell: Shell) => main(shell)?.files['index.html'] ?? '';
/** The branch the task gives was joined, and not just typed again. */
const hoursIn = (shell: Shell) => historyOf(shell.repo!.commits, main(shell)?.id).some(({ message }) => message === 'Stay open until 12');

export default {
  minutes: 32,
  intro: {
    en: 'You have an idea that could break everything. With Git you try it on a **branch**: a side road next to the main one. If it works, you join the roads. If it doesn’t, you walk away and nothing happened.',
    ar: 'لديك فكرة قد تكسر كل شيء. مع Git تجربها على **فرع (branch)**: طريق جانبي بجوار الطريق الرئيسي. إن نجحت وصلت الطريقين، وإن فشلت تركتها كأن شيئًا لم يكن.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A branch is a name on a commit', ar: 'الفرع اسم على commit' } },
    { type: 'text', text: { en: 'You already have a branch. It is called `main`. A branch is only a name that points at a commit, and it moves forward with every new commit you make on it. **HEAD** marks the branch you are standing on.', ar: 'لديك فرع بالفعل اسمه `main`. الفرع مجرد اسم يشير إلى commit، ويتقدم مع كل commit جديد تصنعه عليه. و**HEAD** تدل على الفرع الذي تقف عليه.' } },
    {
      type: 'list',
      items: {
        en: ['`git switch -c dark` makes a branch called dark and steps onto it. The `-c` stands for create.', '`git switch main` goes back. The files in your folder change with you!', '`git branch` lists your branches, with a star at the current one.'],
        ar: ['`git switch -c dark` ينشئ فرعًا اسمه dark وينتقل إليه. والحرف `-c` اختصار create أي أنشئ.', '`git switch main` يعود بك. وتتغير الملفات في مجلدك معك!', '`git branch` يعرض فروعك، وبجوار الحالي نجمة.'],
      },
    },
    { type: 'text', text: { en: 'Try it. Make a branch, change the CSS in the editor, and commit with `git commit -am "Try a dark page"`. The `-a` chooses every changed file that Git already knows. Then switch to `main` and back, and watch the CSS in the editor.', ar: 'جرّب. أنشئ فرعًا وغيّر CSS في المحرر واحفظ بـ `git commit -am "Try a dark page"`. الحرف `-a` يختار كل ملف معدّل يعرفه Git من قبل. ثم انتقل إلى `main` وعُد، وراقب CSS في المحرر.' } },
    {
      type: 'git',
      files: { cafe: { 'index.html': '<h1>Cafe Nile</h1>\n<p>Tea: 10 pounds</p>', 'style.css': 'body {\n  background: white;\n}' } },
      start: ['cd cafe', 'git init', 'git add .', 'git commit -m "Add the first page"', { file: 'index.html', text: '<h1>Cafe Nile</h1>\n<p>Tea: 12 pounds</p>' }, 'git commit -am "Raise the price"'],
      caption: { en: 'When your idea works: `git switch main`, then `git merge` and the name of your branch.', ar: 'حين تنجح فكرتك: `git switch main` ثم `git merge` واسم فرعك.' },
    },
    { type: 'heading', text: { en: 'Joining the roads: merge', ar: 'وصل الطريقين: merge' } },
    { type: 'text', text: { en: 'First stand where the changes should go **to**, usually `main`. Then bring the other branch in with `git merge dark`. Two things can happen:', ar: 'قف أولًا في المكان الذي ستدخل **إليه** التغييرات، وهو عادة `main`. ثم أدخل الفرع الآخر بـ `git merge dark`. وقد يحدث أحد أمرين:' } },
    {
      type: 'list',
      items: {
        en: ['Nothing new happened on `main` in the meantime. Then the name `main` just moves forward. Git calls it a **fast-forward**.', 'Both branches have new commits. Then Git makes a **merge commit**, which has two parents and contains both.'],
        ar: ['لم يحدث جديد على `main` في هذه الأثناء. عندها يتقدم الاسم `main` فقط، ويسمي Git ذلك **fast-forward**.', 'في الفرعين commits جديدة. عندها يصنع Git ما يسمى **merge commit**، له أبوان ويضم الاثنين.'],
      },
    },
    { type: 'note', text: { en: 'On your own computer, Git may open an editor for the message of a merge commit. The message is already written: save and close. If it is Vim, a black screen without buttons, type `:wq` and press Enter.', ar: 'على حاسوبك قد يفتح Git محررًا لرسالة الـ merge commit. الرسالة مكتوبة بالفعل: احفظ وأغلق. وإذا كان المحرر Vim، وهو شاشة سوداء بلا أزرار، فاكتب `:wq` واضغط Enter.' } },
    { type: 'text', text: { en: 'Afterwards you don’t need the branch any more: `git branch -d dark` deletes the name. The commits stay.', ar: 'بعد ذلك لا تحتاج إلى الفرع: `git branch -d dark` يحذف الاسم، وتبقى الـ commits.' } },
    { type: 'heading', text: { en: 'When Git asks you: conflicts', ar: 'حين يسألك Git: التعارضات' } },
    { type: 'text', text: { en: 'Git joins changes in different places by itself. But if both branches changed the **same line**, it can’t know which one is right. That is a **conflict**. It isn’t an error, it is a question. Git writes both versions into the file:', ar: 'يجمع Git التغييرات في أماكن مختلفة بنفسه. لكن إذا غيّر الفرعان **السطر نفسه** فلا يستطيع أن يعرف أيهما الصحيح. هذا هو **التعارض (conflict)**. ليس خطأ، بل سؤال. ويكتب Git النسختين في الملف:' } },
    { type: 'code', language: 'text', code: '<<<<<<< HEAD\n<p>Tea: 12 pounds</p>\n=======\n<p>Tea: 15 pounds</p>\n>>>>>>> prices', caption: { en: 'On top is the branch you are on, below is the one you are bringing in.', ar: 'في الأعلى الفرع الذي تقف عليه، وفي الأسفل الفرع الذي تُدخله.' } },
    {
      type: 'list',
      items: {
        en: ['Open the file and write the lines as they should be. Keep one version, or make one from both.', 'Delete the three lines with the marks.', '`git add` the file. That means "I have solved it".', '`git commit -m "…"` finishes the merge.'],
        ar: ['افتح الملف واكتب الأسطر كما يجب أن تكون. احتفظ بنسخة منهما أو اصنع واحدة من الاثنتين.', 'احذف الأسطر الثلاثة التي فيها العلامات.', 'نفّذ `git add` للملف، ومعناه «لقد حللته».', '`git commit -m "…"` ينهي الدمج.'],
      },
    },
    { type: 'note', text: { en: 'Too much at once? `git merge --abort` puts everything back as it was before the merge.', ar: 'الأمر مربك؟ `git merge --abort` يعيد كل شيء كما كان قبل الدمج.' } },
    { type: 'text', text: { en: 'In older guides you will find `git checkout dark` and `git checkout -b dark`. They do the same as `git switch dark` and `git switch -c dark`.', ar: 'في الشروح القديمة ستجد `git checkout dark` و`git checkout -b dark`. وهما يفعلان ما يفعله `git switch dark` و`git switch -c dark`.' } },
  ],
  exercise: {
    type: 'git',
    task: { en: 'A small restaurant. A colleague changed the opening hours on the branch `hours`, while you changed the same line on `main`. And you still want to try a dark page.', ar: 'مطعم صغير. غيّر زميل مواعيد العمل على الفرع `hours`، بينما غيّرت أنت السطر نفسه على `main`. وما زلت تريد تجربة صفحة داكنة.' },
    steps: {
      en: ['Make a branch called `dark`. Change the background in `style.css` there, and commit.', 'Go back to `main` and merge `dark`.', 'Merge `hours`. There will be a conflict.', 'The restaurant is open on Fridays, and until 12. Write one line that says both, remove the marks, and finish the merge.', 'Delete both branches.'],
      ar: ['أنشئ فرعًا اسمه `dark`. غيّر الخلفية في `style.css` عليه واحفظ في commit.', 'عُد إلى `main` وادمج `dark`.', 'ادمج `hours`. سيظهر تعارض.', 'المطعم مفتوح يوم الجمعة (Fridays) وحتى الساعة 12. اكتب سطرًا واحدًا يقول الأمرين، وأزل العلامات، وأنهِ الدمج.', 'احذف الفرعين.'],
    },
    files: { shop: { 'index.html': html('Open until 10'), 'style.css': light } },
    start,
    goals: [
      { label: { en: 'The branch `dark` has a commit with another `style.css`', ar: 'على الفرع `dark` commit فيه `style.css` مختلف' }, test: ({ repo }) => { const tip = repo?.commits[repo.branches.dark ?? '']; return tip !== undefined && tip.files['style.css'] !== light; } },
      { label: { en: '`main` has the dark page too', ar: 'الصفحة الداكنة موجودة على `main` أيضًا' }, test: (shell) => { const css = main(shell)?.files['style.css']; return css !== undefined && css !== light; } },
      {
        label: { en: '`hours` is merged, and the page says Fridays and 12, without any marks', ar: 'تم دمج `hours`، والصفحة تذكر Fridays و12 دون أي علامات' },
        test: (shell) => hoursIn(shell) && /friday/i.test(pageOf(shell)) && /\b12\b/.test(pageOf(shell)) && !/<{7}|={7}|>{7}/.test(pageOf(shell)),
      },
      { label: { en: 'Only `main` is left, with everything in it', ar: 'لم يبقَ إلا `main` وفيه كل شيء' }, test: (shell) => Object.keys(shell.repo!.branches).join() === 'main' && hoursIn(shell) && main(shell)!.files['style.css'] !== light && contains(shell.repo!.commits, main(shell)!.id, tipOf(shell.repo!)!.id) },
    ],
    solution: [
      'git switch -c dark', { file: 'style.css', text: 'body {\n  background: #072029;\n  color: white;\n}' }, 'git commit -am "Make the page dark"',
      'git switch main', 'git merge dark', 'git merge hours',
      { file: 'index.html', text: html('Open on Fridays too, until 12') }, 'git add index.html', 'git commit -m "Merge the new opening hours"',
      'git branch -d dark', 'git branch -d hours',
    ],
  },
  quiz: [
    {
      text: { en: 'You are on `main` and type `git merge menu`. What changes?', ar: 'أنت على `main` وكتبت `git merge menu`. ما الذي يتغير؟' },
      options: [
        { text: { en: '`main` gets the commits of `menu`', ar: 'يحصل `main` على commits الفرع `menu`' }, correct: true, why: { en: 'Right. A merge changes the branch you are standing on.', ar: 'صحيح. الدمج يغيّر الفرع الذي تقف عليه.' } },
        { text: { en: '`menu` gets the commits of `main`', ar: 'يحصل `menu` على commits الفرع `main`' }, why: { en: 'The other way round. For this you would stand on `menu`.', ar: 'العكس. لتفعل ذلك تقف على `menu`.' } },
        { text: { en: 'Both branches become one, and `menu` disappears', ar: 'يصبح الفرعان واحدًا ويختفي `menu`' }, why: { en: '`menu` stays until you delete it.', ar: 'يبقى `menu` حتى تحذفه.' } },
      ],
    },
    {
      text: { en: 'When does a conflict happen?', ar: 'متى يحدث التعارض؟' },
      options: [
        { text: { en: 'Whenever two people work at the same time', ar: 'كلما عمل شخصان في الوقت نفسه' }, why: { en: 'Usually Git joins their work without a question.', ar: 'في العادة يجمع Git عملهما دون سؤال.' } },
        { text: { en: 'When the code has a mistake', ar: 'حين يكون في الشيفرة خطأ' }, why: { en: 'Git doesn’t understand code. It only compares lines.', ar: 'لا يفهم Git الشيفرة. هو يقارن الأسطر فقط.' } },
        { text: { en: 'When both branches changed the same lines', ar: 'حين يغيّر الفرعان الأسطر نفسها' }, correct: true, why: { en: 'Right. Then a human has to decide.', ar: 'صحيح. عندها يجب أن يقرر إنسان.' } },
      ],
    },
    {
      text: { en: 'You find `=======` in a file after a merge. What do you do?', ar: 'وجدت `=======` في ملف بعد الدمج. ماذا تفعل؟' },
      options: [
        { text: { en: 'Commit it quickly', ar: 'أحفظه بسرعة في commit' }, why: { en: 'Then visitors would see the marks on your page.', ar: 'عندها يرى الزوار العلامات في صفحتك.' } },
        { text: { en: 'Write the lines as they should be, and remove the marks', ar: 'أكتب الأسطر كما يجب أن تكون وأزيل العلامات' }, correct: true, why: { en: 'Right. Then `git add` and `git commit`.', ar: 'صحيح. ثم `git add` و`git commit`.' } },
        { text: { en: 'Delete the repository and start again', ar: 'أحذف المستودع وأبدأ من جديد' }, why: { en: 'A popular joke, and not needed. `git merge --abort` is enough.', ar: 'نكتة شائعة ولا داعي لها. يكفي `git merge --abort`.' } },
      ],
    },
  ],
  reading: [
    { title: 'Learn Git Branching', source: 'learngitbranching.js.org', url: 'https://learngitbranching.js.org/', note: { en: 'A game with small branch puzzles. Available in several languages.', ar: 'لعبة فيها ألغاز صغيرة عن الفروع. متاحة بعدة لغات.' } },
    { title: 'Basic Branching and Merging', source: 'Pro Git', url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging', note: { en: 'A complete example with a conflict. In English.', ar: 'مثال كامل فيه تعارض. بالإنجليزية.' } },
  ],
} satisfies Lesson;
