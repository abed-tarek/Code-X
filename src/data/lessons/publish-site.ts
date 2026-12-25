import { publishedSite } from '../../git/scene';
import type { Hub } from '../../git/repo';
import type { Shell } from '../../terminal/shell';
import type { Lesson } from '../types';

const url = 'https://github.com/you/cakes';
const hub = (): Hub => ({ [url]: { commits: {}, branches: {} } });
const css = 'body {\n  font-family: sans-serif;\n  background: #fff3e0;\n}\n\nimg {\n  width: 200px;\n  border-radius: 16px;\n}';
const page = (style: string, image: string) => `<link rel="stylesheet" href="${style}">\n<h1>Nour’s Cakes</h1>\n<p>Order by phone: 0100 000 0000</p>\n<img src="${image}" alt="A round cake">`;

const files = ({ hub: all }: Shell) => {
  const { commits, branches } = all![url];
  return commits[branches.main]?.files ?? {};
};
const online = ({ hub: all }: Shell) => all![url].site === true;

export default {
  minutes: 28,
  intro: {
    en: 'A website that only runs on your computer is a secret. Today you give one a real address that you can send to your family, your friends, and to the people who may hire you. It costs nothing, and you already know nearly everything you need.',
    ar: 'موقع لا يعمل إلا على حاسوبك سرّ لا يعرفه أحد. اليوم تعطي موقعًا عنوانًا حقيقيًا ترسله إلى عائلتك وأصدقائك وإلى من قد يوظفك. لا يكلفك ذلك شيئًا، وأنت تعرف بالفعل كل ما تحتاج إليه تقريبًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'What does "online" mean?', ar: 'ماذا يعني «على الإنترنت»؟' } },
    { type: 'text', text: { en: 'Your files have to be on a computer that is always on and that answers when a browser asks: a **server**. Renting a place there is called **hosting**. For HTML, CSS and JavaScript there is free hosting, and one of them is part of GitHub: **GitHub Pages**. The app you are reading this in is published with it too.', ar: 'يجب أن تكون ملفاتك على حاسوب يعمل دائمًا ويجيب حين يسأله المتصفح: **خادم (server)**. واستئجار مكان عليه يسمى **استضافة (hosting)**. ولملفات HTML وCSS وJavaScript استضافات مجانية، منها واحدة داخل GitHub نفسه: **GitHub Pages**. والتطبيق الذي تقرأ فيه الآن منشور بها أيضًا.' } },
    { type: 'heading', text: { en: 'Four steps', ar: 'أربع خطوات' } },
    {
      type: 'list',
      items: {
        en: ['Name the first page `index.html`, and put it at the top of the repository, not in a folder. It is what a server looks for when an address names no file.', 'Push everything to `main`. With a free account, the repository has to be **public**.', 'On GitHub open **Settings**, then **Pages**. Under "Source" choose **Deploy from a branch**, choose `main` and the folder `/ (root)`, and save.', 'Wait. The first time can take up to ten minutes. Then your site is at `https://your-name.github.io/repository/`.'],
        ar: ['سمِّ الصفحة الأولى `index.html` وضعها في أعلى المستودع لا داخل مجلد. هذا ما يبحث عنه الخادم حين لا يذكر العنوان ملفًا.', 'ارفع كل شيء إلى `main`. مع الحساب المجاني يجب أن يكون المستودع **عامًا (public)**.', 'على GitHub افتح **Settings** ثم **Pages**. تحت "Source" اختر **Deploy from a branch** ثم اختر `main` والمجلد `/ (root)` واحفظ.', 'انتظر. قد تستغرق المرة الأولى حتى عشر دقائق. بعدها تجد موقعك على `https://your-name.github.io/repository/`.'],
      },
    },
    { type: 'text', text: { en: 'From then on, every push to `main` updates the site. Try it: press the button to publish, then change the page, commit and push, and look at the site again.', ar: 'ومن الآن فصاعدًا يُحدّث كل رفع إلى `main` الموقع. جرّب: اضغط زر النشر، ثم غيّر الصفحة واحفظها في commit وارفعها، وانظر إلى الموقع من جديد.' } },
    {
      type: 'git',
      files: { cakes: { 'index.html': page('style.css', 'cake.jpg'), 'style.css': css, 'cake.jpg': '(a photo of a cake)' } },
      hub: hub(),
      github: url,
      pages: true,
      start: ['cd cakes', 'git init', 'git add .', 'git commit -m "Add the first page"', `git remote add origin ${url}`, 'git push -u origin main'],
      caption: { en: 'This practice site is ready at once. The real one needs a minute or more after each push.', ar: 'هذا الموقع التجريبي جاهز فورًا. أما الحقيقي فيحتاج إلى دقيقة أو أكثر بعد كل رفع.' },
    },
    { type: 'heading', text: { en: '"But it works on my computer!"', ar: '«لكنه يعمل على حاسوبي!»' } },
    { type: 'text', text: { en: 'The most famous sentence in our profession. When a published page looks broken, the reason is almost always one of these:', ar: 'أشهر جملة في مهنتنا. حين تبدو الصفحة المنشورة معطلة يكون السبب في الغالب واحدًا من هذه:' } },
    {
      type: 'list',
      items: {
        en: ['**Capital letters.** For Windows and Mac, `Cake.jpg` and `cake.jpg` are usually the same. For the server they are two different files.', '**A slash at the start.** `/style.css` means "at the top of the whole address". But your site is one folder deeper, in `/cakes/`. Write `style.css`.', '**A file that was never pushed.** `git status` shows it.', '**An address on your computer**, like `C:\\Users\\nour\\cake.jpg`. No visitor has your disk.'],
        ar: ['**الحروف الكبيرة.** في Windows وMac يكون `Cake.jpg` و`cake.jpg` عادةً الشيء نفسه. وعلى الخادم هما ملفان مختلفان.', '**شرطة مائلة في البداية.** `/style.css` تعني «في أعلى العنوان كله»، لكن موقعك داخل مجلد هو `/cakes/`. اكتب `style.css`.', '**ملف لم يُرفع قط.** يظهره لك `git status`.', '**عنوان على حاسوبك** مثل `C:\\Users\\nour\\cake.jpg`. لا يملك أي زائر قرصك.'],
      },
    },
    { type: 'text', text: { en: 'To find the culprit, open the site, press `F12`, and choose the tab **Network** or **Console**. The missing files are red, with the status 404.', ar: 'لتعرف السبب افتح الموقع واضغط `F12` واختر التبويب **Network** أو **Console**. تظهر الملفات المفقودة بالأحمر ومعها الحالة 404.' } },
    { type: 'note', text: { en: 'If only the capital letters are wrong, change the address in the HTML, not the name of the file. On Windows and Mac, Git often doesn’t notice when only a capital letter in a name changes.', ar: 'إذا كان الخطأ في الحروف الكبيرة فقط فغيّر العنوان في HTML لا اسم الملف. ففي Windows وMac لا يلاحظ Git غالبًا تغيير حرف كبير في الاسم.' } },
    { type: 'heading', text: { en: 'Before you send the link', ar: 'قبل أن ترسل الرابط' } },
    {
      type: 'list',
      items: {
        en: ['Open it on a real phone.', 'Click every link once.', 'Check that nothing private is in the repository. Everybody can read a public one, with its whole history.', 'Put the address in the `README.md`, and in **About** on the repository’s page.'],
        ar: ['افتحه على هاتف حقيقي.', 'اضغط كل رابط مرة.', 'تأكد أن المستودع خالٍ من أي شيء خاص. المستودع العام يقرؤه الجميع بتاريخه كله.', 'ضع العنوان في `README.md` وفي خانة **About** في صفحة المستودع.'],
      },
    },
    { type: 'text', text: { en: 'Later you may want an address of your own, like nour-cakes.com. You rent it by the year and connect it in the same **Pages** settings. And pages that need their own server, with logins and saved orders, need other hosting. That belongs to the backend.', ar: 'لاحقًا قد تريد عنوانًا خاصًا بك مثل nour-cakes.com. تستأجره بالسنة وتربطه من إعدادات **Pages** نفسها. أما المواقع التي تحتاج إلى خادم خاص لتسجيل الدخول وحفظ الطلبات فتحتاج إلى استضافة أخرى، وهذا من عمل الـ backend.' } },
  ],
  exercise: {
    type: 'git',
    task: { en: 'Nour’s site works on Nour’s computer. Publish it, and then find out why visitors see something else. The files are already committed and connected to GitHub.', ar: 'يعمل موقع Nour على حاسوب Nour. انشره ثم اكتشف لماذا يرى الزوار شيئًا آخر. الملفات محفوظة في commit ومربوطة بـ GitHub بالفعل.' },
    steps: {
      en: ['Publish the site and look at it.', 'Give the page the name that the server looks for. `git mv` doesn’t exist here, but `mv` and `git add .` do the same.', 'Repair the addresses in the page. Compare them letter by letter with the list of files.', 'Create a `README.md` with the address of the site in it.', 'Commit and push. Look at the site after every push.'],
      ar: ['انشر الموقع وانظر إليه.', 'أعطِ الصفحة الاسم الذي يبحث عنه الخادم. لا يوجد هنا `git mv`، لكن `mv` ثم `git add .` يفعلان الشيء نفسه.', 'أصلح العناوين داخل الصفحة. قارنها حرفًا بحرف مع قائمة الملفات.', 'أنشئ `README.md` وفيه عنوان الموقع.', 'احفظ في commit وارفع. وانظر إلى الموقع بعد كل رفع.'],
    },
    files: { cakes: { 'home.html': page('/style.css', 'images/cake.jpg'), 'style.css': css, images: { 'Cake.jpg': '(a photo of a cake)' } } },
    hub: hub(),
    github: url,
    pages: true,
    start: ['cd cakes', 'git init', 'git add .', 'git commit -m "Add the site"', `git remote add origin ${url}`, 'git push -u origin main'],
    goals: [
      { label: { en: 'The site is published', ar: 'الموقع منشور' }, test: online },
      { label: { en: 'Visitors see a page instead of a 404', ar: 'يرى الزوار صفحة بدل 404' }, test: (shell) => online(shell) && 'index.html' in files(shell) },
      {
        label: { en: 'The CSS and the photo arrive too', ar: 'يصل CSS والصورة أيضًا' },
        test: (shell) => {
          const now = files(shell);
          const { page: shown, broken } = publishedSite(now, 'cakes');
          return online(shell) && shown !== undefined && broken.length === 0 && /<link[^>]+style\.css/.test(now['index.html']) && /<img[^>]+Cake\.jpg/i.test(now['index.html']);
        },
      },
      { label: { en: 'The README on GitHub has the address of the site', ar: 'في README على GitHub عنوان الموقع' }, test: (shell) => (files(shell)['README.md'] ?? '').includes('you.github.io/cakes') },
    ],
    solution: [
      { press: 'publish' }, 'mv home.html index.html', { file: 'index.html', text: page('style.css', 'images/Cake.jpg') }, 'touch README.md',
      { file: 'README.md', text: '# Nour’s Cakes\nhttps://you.github.io/cakes/' }, 'git add .', 'git commit -m "Make the site work online"', 'git push',
    ],
  },
  quiz: [
    {
      text: { en: 'The photo shows on your laptop, but not on the published site. What do you check first?', ar: 'تظهر الصورة على حاسوبك ولا تظهر على الموقع المنشور. ماذا تفحص أولًا؟' },
      options: [
        { text: { en: 'Whether the name matches exactly, with its capital letters, and the file was pushed', ar: 'أن الاسم مطابق تمامًا بحروفه الكبيرة، وأن الملف قد رُفع' }, correct: true, why: { en: 'Right. These two explain most missing pictures.', ar: 'صحيح. هذان السببان وراء معظم الصور المفقودة.' } },
        { text: { en: 'Whether the photo is beautiful enough', ar: 'أن الصورة جميلة بما يكفي' }, why: { en: 'The server has no taste.', ar: 'ليس للخادم ذوق.' } },
        { text: { en: 'Whether the visitor has the photo too', ar: 'أن الصورة موجودة عند الزائر أيضًا' }, why: { en: 'The visitor gets everything from the server.', ar: 'يحصل الزائر على كل شيء من الخادم.' } },
      ],
    },
    {
      text: { en: 'You find a spelling mistake on your published page. How do you repair it?', ar: 'وجدت خطأ إملائيًا في صفحتك المنشورة. كيف تصلحه؟' },
      options: [
        { text: { en: 'Delete the site and publish it again', ar: 'أحذف الموقع وأنشره من جديد' }, why: { en: 'Not needed. Pages watches your branch.', ar: 'لا داعي لذلك. تراقب Pages فرعك.' } },
        { text: { en: 'Change it in the browser with F12', ar: 'أغيّره في المتصفح بـ F12' }, why: { en: 'That changes only what you see, until you reload.', ar: 'هذا يغيّر ما تراه أنت فقط حتى تعيد التحميل.' } },
        { text: { en: 'Change the file, commit and push', ar: 'أغيّر الملف وأحفظه في commit وأرفعه' }, correct: true, why: { en: 'Right. A few minutes later everybody sees it.', ar: 'صحيح. وبعد دقائق يراه الجميع.' } },
      ],
    },
    {
      text: { en: 'What can GitHub Pages **not** do?', ar: 'ما الذي **لا** تستطيع GitHub Pages فعله؟' },
      options: [
        { text: { en: 'Show pages that use JavaScript', ar: 'عرض صفحات تستخدم JavaScript' }, why: { en: 'It can. The visitor’s browser runs it.', ar: 'تستطيع. فمتصفح الزائر هو الذي يشغّلها.' } },
        { text: { en: 'Run a program of yours on the server', ar: 'تشغيل برنامج لك على الخادم' }, correct: true, why: { en: 'Right. It only hands out files.', ar: 'صحيح. هي تسلّم الملفات فقط.' } },
        { text: { en: 'Use an address of your own', ar: 'استخدام عنوان خاص بك' }, why: { en: 'That works, in the Pages settings.', ar: 'هذا ممكن من إعدادات Pages.' } },
      ],
    },
  ],
  reading: [
    { title: 'Quickstart for GitHub Pages', source: 'GitHub Docs', url: 'https://docs.github.com/en/pages/quickstart', note: { en: 'The buttons on the real website, with pictures. In English.', ar: 'الأزرار على الموقع الحقيقي مع صور. بالإنجليزية.' } },
    { title: 'Publishing your website', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Publishing_your_website', note: { en: 'Other ways to get online, and when to use them. In English.', ar: 'طرق أخرى للنشر ومتى تستخدمها. بالإنجليزية.' } },
  ],
} satisfies Lesson;
