import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 45,
  intro: {
    en: 'You have built a landing page, a weather app and a shop on this map. Now you put your work in one place, so that a stranger understands in one minute what you can do.',
    ar: 'بنيت على هذه الخريطة صفحة هبوط وتطبيق طقس ومتجرًا. الآن تجمع أعمالك في مكان واحد، بحيث يفهم شخص غريب في دقيقة واحدة ما تستطيع فعله.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Three good projects are enough', ar: 'ثلاثة مشاريع جيدة تكفي' } },
    { type: 'text', text: { en: 'Whoever looks at your page probably has many others open. They look at one or two projects, and they judge you by the weakest thing they find. So show little, and finish it properly.', ar: 'من ينظر إلى صفحتك لديه على الأرجح صفحات كثيرة مفتوحة. ينظر إلى مشروع أو اثنين، ويحكم عليك بأضعف ما يجده. فاعرض القليل وأتقنه.' } },
    {
      type: 'list',
      items: {
        en: ['**One you invented yourself.** It solves a small problem that you or somebody you know really has.', '**One that talks to a server**, with loading and errors handled.', '**One where you worked with others**, or improved somebody else’s project.', 'The projects from this course count too, once you have added something of your own that nobody asked for.'],
        ar: ['**مشروع ابتكرته أنت.** يحل مشكلة صغيرة لديك أو لدى شخص تعرفه.', '**مشروع يتحدث مع خادم** ويتعامل مع التحميل والأخطاء.', '**مشروع عملت فيه مع آخرين** أو حسّنت فيه مشروع شخص آخر.', 'مشاريع هذه الدورة تُحسب أيضًا بعد أن تضيف إليها شيئًا من عندك لم يطلبه أحد.'],
      },
    },
    { type: 'heading', text: { en: 'Tell the story, not the tools', ar: 'احكِ القصة لا الأدوات' } },
    { type: 'text', text: { en: 'A list such as "React, TypeScript, CSS" looks the same on every page. What is different about you is **how you decide**. Two sentences do it: which problem was there, and what did you decide and why?', ar: 'قائمة مثل «React وTypeScript وCSS» تبدو واحدة في كل الصفحات. ما يميزك هو **كيف تقرر**. وتكفي جملتان: ما المشكلة؟ وماذا قررت ولماذا؟' } },
    { type: 'code', language: 'text', code: 'Weak:    A recipe app made with React and TypeScript.\n\nBetter:  My mother kept losing recipes in old chats. Recipe Box\n         finds them by what is left in the fridge. I saved them\n         in the browser, because she cooks where there is no signal.' },
    { type: 'heading', text: { en: 'A README that welcomes people', ar: 'ملف README يرحب بالناس' } },
    { type: 'text', text: { en: 'Developers will open your code on GitHub, and the README is the first thing they see. This is all it needs:', ar: 'سيفتح المطورون شيفرتك على GitHub، وأول ما يرونه هو README. هذا كل ما يحتاج إليه:' } },
    { type: 'code', language: 'text', code: '# Recipe Box\nFinds a recipe for what is left in the fridge.\nTry it: https://example.com   (and a picture of it)\n\n## Why\n## What was difficult\n## Run it\nnpm install\nnpm run dev\n## What I would do next', caption: { en: 'The last part is worth a lot. It shows that you know the limits of your work.', ar: 'الجزء الأخير يساوي الكثير، لأنه يظهر أنك تعرف حدود عملك.' } },
    { type: 'heading', text: { en: 'Before you send the link', ar: 'قبل أن ترسل الرابط' } },
    {
      type: 'list',
      items: {
        en: ['Open every link in a private window. Does it work without your account?', 'Open the page on a phone.', 'Run Lighthouse and the accessibility checker from the last stage.', 'Ask somebody who doesn’t program: "What does this person do?" If they can’t say, change the first sentence.'],
        ar: ['افتح كل رابط في نافذة خاصة. هل يعمل دون حسابك؟', 'افتح الصفحة على هاتف.', 'شغّل Lighthouse وفاحص سهولة الوصول من المرحلة السابقة.', 'اسأل شخصًا لا يبرمج: «ماذا يعمل هذا الشخص؟» إن لم يعرف فغيّر الجملة الأولى.'],
      },
    },
    { type: 'note', text: { en: 'Never show work that belongs to a customer or an employer without asking first. And if somebody helped you or you followed a tutorial, say so. People find out, and honesty looks good.', ar: 'لا تعرض أبدًا عملًا يملكه عميل أو صاحب عمل دون إذن. وإذا ساعدك أحد أو اتبعت شرحًا فاذكر ذلك. الناس يكتشفون الأمر، والصدق يترك أثرًا جيدًا.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    html: page,
    audit: true,
    task: { en: 'Build the page for your own portfolio. Write about your projects, or invent some for now. You can take the code home afterwards.', ar: 'ابنِ صفحة معرض أعمالك. اكتب عن مشاريعك أو اخترع بعضها الآن. ويمكنك أخذ الشيفرة معك بعد ذلك.' },
    steps: {
      en: ['In `projects.ts`, write down three projects. Every address starts with `https://`.', 'In `App.tsx`, say in one sentence who you are and what you are looking for.', 'Show each project in an `article`: its name, the problem, your decision, and a link to the page and to the code.', 'The words of each link say where it leads. "Code" three times helps nobody.', 'Add a link with `mailto:`, so that people can write to you.'],
      ar: ['اكتب ثلاثة مشاريع في `projects.ts`. يبدأ كل عنوان بـ `https://`.', 'في `App.tsx` قل في جملة واحدة من أنت وعمّ تبحث.', 'اعرض كل مشروع في `article`: اسمه والمشكلة وقرارك ورابطًا إلى الصفحة ورابطًا إلى الشيفرة.', 'تقول كلمات كل رابط إلى أين يقود. كلمة «Code» ثلاث مرات لا تفيد أحدًا.', 'أضف رابطًا بـ `mailto:` ليستطيع الناس مراسلتك.'],
    },
    files: [
      { name: 'App.tsx', code: 'import { projects } from "./projects.ts";\n\nexport default function App() {\n  return (\n    <main>\n      <h1>Your name</h1>\n      <p>...</p>\n      <h2>Projects</h2>\n      {projects.map((project) => (\n        <article key={project.name}>\n          <h3>{project.name}</h3>\n          <a href={project.code}>Code</a>\n        </article>\n      ))}\n    </main>\n  );\n}\n' },
      { name: 'projects.ts', code: 'export interface Project {\n  name: string;\n  /** Which problem does it solve, and for whom? */\n  problem: string;\n  /** What did you decide, and why? */\n  decision: string;\n  page: string;\n  code: string;\n}\n\nexport const projects: Project[] = [\n  {\n    name: "Recipe Box",\n    problem: "...",\n    decision: "...",\n    page: "https://example.com/recipes",\n    code: "https://github.com/example/recipes",\n  },\n];\n' },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { projects } from "./projects.ts";\n\nexport default function App() {\n  return (\n    <main>\n      <h1>Salma Nabil</h1>\n      <p>I build small web apps that work on slow connections, and I am looking for my first job in a team.</p>\n      <h2>Projects</h2>\n      {projects.map((project) => (\n        <article key={project.name}>\n          <h3>{project.name}</h3>\n          <p>{project.problem}</p>\n          <p>{project.decision}</p>\n          <p>\n            <a href={project.page}>Try {project.name}</a>{" · "}\n            <a href={project.code}>Code of {project.name}</a>\n          </p>\n        </article>\n      ))}\n      <h2>Contact</h2>\n      <p>\n        <a href="mailto:salma@example.com">Write to me</a>\n      </p>\n    </main>\n  );\n}\n' },
      { name: 'projects.ts', code: 'export interface Project {\n  name: string;\n  /** Which problem does it solve, and for whom? */\n  problem: string;\n  /** What did you decide, and why? */\n  decision: string;\n  page: string;\n  code: string;\n}\n\nexport const projects: Project[] = [\n  {\n    name: "Recipe Box",\n    problem: "My mother kept losing recipes in old chats. This finds them by what is left in the fridge.",\n    decision: "I saved everything in the browser, because she cooks where there is no signal.",\n    page: "https://example.com/recipes",\n    code: "https://github.com/example/recipes",\n  },\n  {\n    name: "Bus Board",\n    problem: "Students at my university never knew whether the last bus had left.",\n    decision: "I show old times with a warning if the server is silent, instead of an empty page.",\n    page: "https://example.com/bus",\n    code: "https://github.com/example/bus",\n  },\n  {\n    name: "Study Timer",\n    problem: "Our study group wanted to take breaks at the same time.",\n    decision: "Four of us built it. I wrote the tests, because the timer had been wrong twice.",\n    page: "https://example.com/timer",\n    code: "https://github.com/example/timer",\n  },\n];\n' },
    ],
    checks: [
      { label: { en: 'Three projects, each with a problem, a decision and two addresses', ar: 'ثلاثة مشاريع، لكل منها مشكلة وقرار وعنوانان' }, test: async ({ load }) => {
        const { projects } = await load('projects.ts');
        const told = (text: string) => text.trim().length >= 20 && !text.includes('...');
        return projects.length >= 3 && projects.every((item: any) => item.name.trim() && told(item.problem) && told(item.decision) && [item.page, item.code].every((address: string) => /^https:\/\/\S+\.\S+/.test(address))) && new Set(projects.map((item: any) => item.name)).size === projects.length;
      } },
      { label: { en: 'Your name, and a sentence about you above the projects', ar: 'اسمك وجملة عنك فوق المشاريع' }, test: async ({ until, one, all, text }) => {
        await until(() => one('article'));
        const first = one('article')!;
        return text('h1').length > 1 && text('h1') !== 'Your name' && all('p').some((item) => !item.closest('article') && item.textContent!.trim().length >= 25 && Boolean(item.compareDocumentPosition(first) & 4));
      } },
      { label: { en: 'Each `article` shows the problem, the decision and both links', ar: 'يعرض كل `article` المشكلة والقرار والرابطين' }, test: async ({ until, all, load }) => {
        const { projects } = await load('projects.ts');
        await until(() => all('article').length === projects.length);
        return projects.length > 0 && projects.every((item: any, i: number) => {
          const article = all('article')[i];
          const links = [...article.querySelectorAll('a')].map((link) => link.getAttribute('href'));
          return [item.name, item.problem, item.decision].every((part) => article.textContent!.includes(part)) && links.includes(item.page) && links.includes(item.code);
        });
      } },
      { label: { en: 'No two links have the same name', ar: 'لا يحمل رابطان الاسم نفسه' }, test: async ({ until, all }) => {
        await until(() => all('article').length >= 3);
        const names = all('article a').map((link) => (link.getAttribute('aria-label') ?? link.textContent!).trim().toLowerCase());
        return names.length >= 6 && names.every(Boolean) && new Set(names).size === names.length;
      } },
      { label: { en: 'People can write to you, and the accessibility checker finds nothing', ar: 'يستطيع الناس مراسلتك ولا يجد فاحص سهولة الوصول شيئًا' }, test: async ({ until, all, audit }) => {
        await until(() => all('article').length > 0);
        return all('a[href^="mailto:"]').some((link) => /^mailto:\S+@\S+\.\S+/.test(link.getAttribute('href')!)) && (await audit()).length === 0;
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'You have eight projects, and three of them are really good. What do you show?', ar: 'لديك ثمانية مشاريع، ثلاثة منها جيدة فعلًا. ماذا تعرض؟' },
      options: [
        { text: { en: 'All eight, to show how much you did', ar: 'الثمانية كلها لأظهر كم أنجزت' }, why: { en: 'Then somebody may open the weakest one and close the page.', ar: 'قد يفتح أحدهم أضعفها ثم يغلق الصفحة.' } },
        { text: { en: 'The three good ones', ar: 'الثلاثة الجيدة' }, correct: true, why: { en: 'Right. The others can stay on GitHub.', ar: 'صحيح. ويمكن أن تبقى الأخرى على GitHub.' } },
        { text: { en: 'None, until you have ten', ar: 'لا شيء حتى يصير لدي عشرة' }, why: { en: 'You can start with one, and add to it.', ar: 'يمكنك البدء بواحد ثم الإضافة إليه.' } },
      ],
    },
    {
      text: { en: 'Which sentence about a project says the most about you?', ar: 'أي جملة عن مشروع تقول عنك أكثر؟' },
      options: [
        { text: { en: '"Made with React 19, TypeScript, Vite and CSS Grid"', ar: '«صُنع بـ React 19 وTypeScript وVite وCSS Grid»' }, why: { en: 'Useful, but it could be anybody’s project.', ar: 'مفيدة لكنها قد تصف مشروع أي شخص.' } },
        { text: { en: '"A modern and beautiful app"', ar: '«تطبيق عصري وجميل»' }, why: { en: 'Everybody says that. Let the page show it.', ar: 'الجميع يقول ذلك. دع الصفحة تظهره.' } },
        { text: { en: '"I kept the data in the browser, because the users are often offline"', ar: '«حفظت البيانات في المتصفح لأن المستخدمين كثيرًا ما يكونون بلا اتصال»' }, correct: true, why: { en: 'Right. It shows a decision and its reason.', ar: 'صحيح. فيها قرار وسببه.' } },
      ],
    },
    {
      text: { en: 'You followed a video to build a project. May you show it?', ar: 'اتبعت فيديو لبناء مشروع. هل يمكنك عرضه؟' },
      options: [
        { text: { en: 'Yes, if you say so and have added something of your own', ar: 'نعم، إذا ذكرت ذلك وأضفت شيئًا من عندك' }, correct: true, why: { en: 'Right. Your own part is what you will talk about.', ar: 'صحيح. وما أضفته هو ما ستتحدث عنه.' } },
        { text: { en: 'Yes, and nobody has to know', ar: 'نعم ولا داعي لأن يعرف أحد' }, why: { en: 'Interviewers have seen the same video.', ar: 'من يجرون المقابلات شاهدوا الفيديو نفسه.' } },
        { text: { en: 'No, never', ar: 'لا، أبدًا' }, why: { en: 'Learning from others is normal. Hiding it is the problem.', ar: 'التعلم من الآخرين طبيعي. المشكلة في إخفائه.' } },
      ],
    },
  ],
  reading: [
    { title: 'About READMEs', source: 'GitHub Docs', url: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes', note: { en: 'What belongs in a README. In English.', ar: 'ما الذي يوضع في README. بالإنجليزية.' } },
    { title: 'GitHub Pages', source: 'GitHub Docs', url: 'https://docs.github.com/en/pages', note: { en: 'Put your portfolio online for free. In English.', ar: 'انشر معرض أعمالك مجانًا. بالإنجليزية.' } },
  ],
} satisfies Lesson;
