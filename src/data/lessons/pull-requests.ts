import type { Act } from '../../git/scene';
import { contains, makeCommit, type Files, type Hub } from '../../git/repo';
import type { Shell } from '../../terminal/shell';
import type { Lesson } from '../types';

const cafe = 'https://github.com/mona/cafe';
const menu = (tea: number) => `<h1>Cafe Nile</h1>\n<p>Tea: ${tea} pounds</p>\n<p>Coffee: 25 pounds</p>`;
const first = makeCommit('Add the first page', 'Mona', [], { 'index.html': menu(10) });
const cafeHub: Hub = { [cafe]: { commits: { [first.id]: first }, branches: { main: first.id } } };

const bakery = 'https://github.com/sara/bakery';
const page = '<h1>Sara’s Bakery</h1>\n<p>Fresh bread every morning.</p>';
const opening = makeCommit('Add the first page', 'Sara', [], { 'index.html': page });
const bakeryHub: Hub = { [bakery]: { commits: { [opening.id]: opening }, branches: { main: opening.id } } };

const start: Act[] = [`git clone ${bakery}`, 'cd bakery', { file: 'bread.jpg', text: '(a photo of bread)' }];
const photo = '<img src="bread.jpg">';

const hasPhoto = (files: Files) => 'bread.jpg' in files && /<img[^>]+bread\.jpg/.test(files['index.html'] ?? '');
const described = (files: Files) => /<img[^>]+alt=(["'])\s*[^"'\s][^"']*\1/.test(files['index.html'] ?? '');
const there = ({ hub }: Shell) => hub![bakery];
const pullFiles = (shell: Shell): Files => {
  const { pull, commits, branches } = there(shell);
  return (pull && commits[branches[pull.branch]]?.files) ?? {};
};

export default {
  minutes: 30,
  intro: {
    en: 'In a team, nobody pushes straight to `main`. You make a branch, show it to the others, and ask: may this go in? That question is a **pull request**, and answering it is called **code review**. This is how nearly all software is made.',
    ar: 'في الفريق لا يرفع أحد عمله مباشرة إلى `main`. تصنع فرعًا وتعرضه على الآخرين وتسأل: هل يمكن إدخاله؟ هذا السؤال هو **طلب الدمج (pull request)**، والإجابة عنه تسمى **مراجعة الشيفرة (code review)**. هكذا تُصنع معظم البرامج.',
  },
  blocks: [
    { type: 'heading', text: { en: 'The way of every change', ar: 'طريق كل تغيير' } },
    {
      type: 'list',
      items: {
        en: ['Get the newest `main`: `git switch main`, then `git pull`.', 'Make a branch for one task: `git switch -c tea-price`.', 'Work, and commit.', 'Send the branch: `git push -u origin tea-price`.', 'On GitHub, open the pull request and describe it.', 'Others read it. You answer, change, and push again. The pull request updates itself.', 'When it is approved, it is merged. Then pull `main` and delete your branch.'],
        ar: ['اجلب أحدث `main`: ‏`git switch main` ثم `git pull`.', 'أنشئ فرعًا لمهمة واحدة: `git switch -c tea-price`.', 'اعمل واحفظ في commits.', 'أرسل الفرع: `git push -u origin tea-price`.', 'على GitHub افتح طلب الدمج واكتب وصفًا له.', 'يقرؤه الآخرون، فتجيب وتعدّل وترفع من جديد. ويتحدث الطلب من تلقاء نفسه.', 'حين تتم الموافقة يُدمج. بعدها اجلب `main` واحذف فرعك.'],
      },
    },
    { type: 'text', text: { en: 'Here the work is finished and the branch is pushed. Open the pull request, read the changed lines, and merge it. Then look at your own `main` above: it is still old. `git switch main` and `git pull` bring it up to date.', ar: 'هنا انتهى العمل ورُفع الفرع. افتح طلب الدمج واقرأ الأسطر المتغيرة وادمجه. ثم انظر إلى `main` عندك في الأعلى: ما زال قديمًا. يحدّثه `git switch main` ثم `git pull`.' } },
    {
      type: 'git',
      files: {},
      hub: cafeHub,
      github: cafe,
      start: [`git clone ${cafe}`, 'cd cafe', 'git switch -c tea-price', { file: 'index.html', text: menu(12) }, 'git commit -am "Raise the price of tea"', 'git push -u origin tea-price'],
      caption: { en: 'A minus is the old line, a plus is the new one. A pull request shows only what changes, not the whole project.', ar: 'علامة الناقص للسطر القديم والزائد للجديد. يعرض طلب الدمج ما يتغير فقط، لا المشروع كله.' },
    },
    { type: 'heading', text: { en: 'A pull request people like to read', ar: 'طلب دمج يحب الناس قراءته' } },
    {
      type: 'list',
      items: {
        en: ['**Small.** One task. Fifty lines are read carefully. A thousand get a tired "looks good".', '**Explained.** What changes, and why? How can someone try it? For a visible change, add a picture.', '**Read by you first.** Go through your own changes before you ask others. You will find a forgotten `console.log`.'],
        ar: ['**صغير.** مهمة واحدة. خمسون سطرًا تُقرأ بعناية، وألف سطر تحصل على «يبدو جيدًا» متعبة.', '**مشروح.** ماذا يتغير ولماذا؟ وكيف يجربه غيرك؟ وإذا كان التغيير مرئيًا فأضف صورة.', '**قرأته أنت أولًا.** مر على تغييراتك قبل أن تطلب من غيرك. ستجد `console.log` منسيًا.'],
      },
    },
    { type: 'heading', text: { en: 'Reviewing with kindness', ar: 'المراجعة بلطف' } },
    { type: 'text', text: { en: 'You are talking about code, not about a person. Ask instead of ordering, and say why. Praise what you like. And when you get a review yourself: it isn’t an exam. Someone is spending their time to make your work better.', ar: 'أنت تتحدث عن الشيفرة لا عن الشخص. اسأل بدل أن تأمر، واذكر السبب. وامدح ما يعجبك. وحين تصلك مراجعة فهي ليست امتحانًا، بل شخص يقضي وقته ليجعل عملك أفضل.' } },
    {
      type: 'list',
      items: {
        en: ['Not so good: "This is wrong."', 'Better: "What happens here if the list is empty? I think the page would break."'],
        ar: ['ليس جيدًا: «هذا خطأ.»', 'أفضل: «ماذا يحدث هنا لو كانت القائمة فارغة؟ أظن أن الصفحة ستتعطل.»'],
      },
    },
    { type: 'text', text: { en: 'On GitHub a review ends in one of three ways: a **comment**, an **approval**, or **changes requested**.', ar: 'على GitHub تنتهي المراجعة بإحدى ثلاث طرق: **تعليق (comment)** أو **موافقة (approve)** أو **طلب تغييرات (request changes)**.' } },
    { type: 'heading', text: { en: 'Projects of strangers', ar: 'مشاريع الغرباء' } },
    { type: 'text', text: { en: 'You can’t push to someone else’s repository. But you can **fork** it: GitHub makes a copy in your account. You push a branch there and open a pull request to the original. This is how open source works. Start small, with a spelling mistake in a README, for example.', ar: 'لا يمكنك الرفع إلى مستودع شخص آخر. لكن يمكنك عمل **fork** له: يصنع GitHub نسخة في حسابك، فترفع إليها فرعًا وتفتح طلب دمج إلى الأصل. هكذا تعمل المشاريع مفتوحة المصدر. ابدأ بشيء صغير، كخطأ إملائي في README مثلًا.' } },
  ],
  exercise: {
    type: 'git',
    task: { en: 'Sara wants a photo on the page of her bakery. You have already cloned the repository and put `bread.jpg` in the folder. Sara reads your pull request herself.', ar: 'تريد Sara صورة في صفحة مخبزها. لقد نسخت المستودع بالفعل ووضعت `bread.jpg` في المجلد. وستقرأ Sara طلب الدمج بنفسها.' },
    steps: {
      en: ['Make a branch called `photo`.', 'Add the photo to `index.html` with an `<img>`. Commit the page **and** the photo, and push the branch.', 'Open the pull request and read what Sara says.', 'If she asks for something, change it, commit, and push again.', 'Merge. Then bring your own `main` up to date and delete `photo` on your computer.'],
      ar: ['أنشئ فرعًا اسمه `photo`.', 'أضف الصورة إلى `index.html` بوسم `<img>`. احفظ الصفحة **و**الصورة في commit وارفع الفرع.', 'افتح طلب الدمج واقرأ ما تقوله Sara.', 'إذا طلبت شيئًا فغيّره واحفظه في commit وارفع من جديد.', 'ادمج الطلب. ثم حدّث `main` عندك واحذف `photo` من حاسوبك.'],
    },
    files: {},
    hub: bakeryHub,
    github: bakery,
    start,
    review: {
      author: 'Sara',
      ask: { en: 'Thank you! Two things I look at: is `bread.jpg` part of the commit, and does the image have an `alt` text? Some of my customers use a screen reader and can’t see the photo.', ar: 'شكرًا لك! أنظر إلى أمرين: هل `bread.jpg` جزء من الـ commit؟ وهل للصورة نص `alt`؟ بعض زبائني يستخدمون قارئ الشاشة ولا يرون الصورة.' },
      thanks: { en: 'Lovely, and everybody can enjoy it. Approved!', ar: 'رائع، ويستطيع الجميع الاستمتاع به. موافقة!' },
      passes: (files) => hasPhoto(files) && described(files),
    },
    goals: [
      { label: { en: 'The branch `photo` is on GitHub, with the page and `bread.jpg`', ar: 'الفرع `photo` على GitHub وفيه الصفحة و`bread.jpg`' }, test: (shell) => hasPhoto(there(shell).commits[there(shell).branches.photo]?.files ?? {}) },
      { label: { en: 'The pull request is open', ar: 'طلب الدمج مفتوح' }, test: (shell) => there(shell).pull?.branch === 'photo' },
      { label: { en: 'Sara approves', ar: 'وافقت Sara' }, test: (shell) => hasPhoto(pullFiles(shell)) && described(pullFiles(shell)) },
      { label: { en: 'The pull request is merged', ar: 'تم دمج الطلب' }, test: (shell) => there(shell).pull?.merged === true && described(pullFiles(shell)) },
      { label: { en: 'Your `main` is up to date, and `photo` is deleted here', ar: 'فرع `main` عندك محدّث، و`photo` محذوف هنا' }, test: (shell) => there(shell).pull?.merged === true && shell.repo !== undefined && !('photo' in shell.repo.branches) && contains(shell.repo.commits, shell.repo.branches.main!, there(shell).branches.main) },
    ],
    solution: [
      'git switch -c photo', { file: 'index.html', text: `${page}\n${photo}` }, 'git add .', 'git commit -m "Add a photo of the bread"', 'git push -u origin photo',
      { press: 'open' },
      { file: 'index.html', text: `${page}\n<img src="bread.jpg" alt="Round loaves of bread on a wooden table">` }, 'git commit -am "Describe the photo"', 'git push',
      { press: 'merge' },
      'git switch main', 'git pull', 'git branch -d photo',
    ],
  },
  quiz: [
    {
      text: { en: 'Your pull request is open and a colleague asks for a change. What do you do?', ar: 'طلب الدمج مفتوح وطلب زميل تغييرًا. ماذا تفعل؟' },
      options: [
        { text: { en: 'Close it and open a new one', ar: 'أغلقه وأفتح طلبًا جديدًا' }, why: { en: 'Then the conversation is lost.', ar: 'عندها يضيع الحوار.' } },
        { text: { en: 'Commit on the same branch and push', ar: 'أحفظ commit على الفرع نفسه وأرفعه' }, correct: true, why: { en: 'Right. The pull request shows the new commit by itself.', ar: 'صحيح. يعرض الطلب الـ commit الجديد من تلقاء نفسه.' } },
        { text: { en: 'Change it directly on `main`', ar: 'أغيّره مباشرة على `main`' }, why: { en: 'Then nobody would have read it before it goes in.', ar: 'عندها يدخل دون أن يقرأه أحد.' } },
      ],
    },
    {
      text: { en: 'Why are small pull requests better?', ar: 'لماذا طلبات الدمج الصغيرة أفضل؟' },
      options: [
        { text: { en: 'People really read them, and mistakes are found', ar: 'يقرؤها الناس فعلًا فتُكتشف الأخطاء' }, correct: true, why: { en: 'Right. And they are merged sooner.', ar: 'صحيح. وتُدمج أسرع.' } },
        { text: { en: 'GitHub doesn’t allow large ones', ar: 'لا يسمح GitHub بالكبيرة' }, why: { en: 'It does. Your colleagues just won’t enjoy them.', ar: 'يسمح بها، لكن زملاءك لن يستمتعوا بها.' } },
        { text: { en: 'They need no description', ar: 'لا تحتاج إلى وصف' }, why: { en: 'A short one always helps: what, and why?', ar: 'الوصف القصير مفيد دائمًا: ماذا ولماذا؟' } },
      ],
    },
    {
      text: { en: 'Which comment helps most in a review?', ar: 'أي تعليق يفيد أكثر في المراجعة؟' },
      options: [
        { text: { en: '"I would never write it like that."', ar: '«لا يمكن أن أكتبها هكذا أبدًا.»' }, why: { en: 'That hurts and doesn’t say what to do.', ar: 'هذا يجرح ولا يقول ماذا نفعل.' } },
        { text: { en: '"Bad."', ar: '«سيئ.»' }, why: { en: 'What is bad, and why?', ar: 'ما السيئ ولماذا؟' } },
        { text: { en: '"On a phone this button is hard to hit. Could it be larger?"', ar: '«يصعب ضغط هذا الزر على الهاتف. هل يمكن تكبيره؟»' }, correct: true, why: { en: 'Right. It names the problem, the reason and an idea.', ar: 'صحيح. يذكر المشكلة والسبب وفكرة للحل.' } },
      ],
    },
  ],
  reading: [
    { title: 'GitHub flow', source: 'GitHub Docs', url: 'https://docs.github.com/en/get-started/using-github/github-flow', note: { en: 'The same steps as here, with links to every detail. In English.', ar: 'الخطوات نفسها مع روابط لكل التفاصيل. بالإنجليزية.' } },
    { title: 'Pull request reviews', source: 'GitHub Docs', url: 'https://docs.github.com/en/pull-requests/reference/pull-request-reviews', note: { en: 'Comments, approvals and requested changes on GitHub. In English.', ar: 'التعليقات والموافقات وطلب التغييرات على GitHub. بالإنجليزية.' } },
  ],
} satisfies Lesson;
