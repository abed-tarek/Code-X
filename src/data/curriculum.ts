import type { Localized } from '../i18n';
import type { LandmarkName } from '../art/landmarks';
import { writtenLessonIds } from './lessons';

export interface LessonOutline {
  id: string;
  title: Localized;
}

export interface Stage {
  id: string;
  name: Localized;
  /** What the student can do after this stage. */
  outcome: Localized;
  /** Rough study time including practice. An estimate, always shown as "about". */
  hours: number;
  landmark: LandmarkName;
  /** Shared by every career, so it counts whichever one the student picks. */
  foundation: boolean;
  lessons: LessonOutline[];
}

const lesson = (id: string, en: string, ar: string): LessonOutline => ({ id, title: { en, ar } });

export const frontendStages: Stage[] = [
  {
    id: 'computers',
    name: { en: 'How computers and the web work', ar: 'كيف يعمل الحاسوب والويب' },
    outcome: {
      en: 'Explain what a program is, and what happens between typing an address and seeing a page.',
      ar: 'تشرح ما هو البرنامج، وماذا يحدث بين كتابة العنوان وظهور الصفحة.',
    },
    hours: 6,
    landmark: 'monitor',
    foundation: true,
    lessons: [
      lesson('what-is-a-program', 'What is a program?', 'ما هو البرنامج؟'),
      lesson('how-the-web-works', 'How the web works', 'كيف يعمل الويب'),
      lesson('inside-a-computer', 'Inside a computer: processor, memory and storage', 'داخل الحاسوب: المعالج والذاكرة والتخزين'),
      lesson('bits-and-files', 'How computers store text, images and files', 'كيف يخزن الحاسوب النصوص والصور والملفات'),
      lesson('jobs-in-software', 'Who does what in a software team', 'من يفعل ماذا في فريق البرمجيات'),
    ],
  },
  {
    id: 'tools',
    name: { en: 'Your tools', ar: 'أدواتك' },
    outcome: {
      en: 'Set up a code editor, move around the terminal, and search for answers like a developer.',
      ar: 'تجهّز محرر الشيفرة، وتتنقل في الطرفية، وتبحث عن الإجابات كما يفعل المطورون.',
    },
    hours: 8,
    landmark: 'workshop',
    foundation: true,
    lessons: [
      lesson('code-editor', 'Set up your code editor', 'جهّز محرر الشيفرة'),
      lesson('files-and-folders', 'Files, folders and paths', 'الملفات والمجلدات والمسارات'),
      lesson('terminal-basics', 'Your first terminal commands', 'أوامرك الأولى في الطرفية'),
      lesson('read-errors', 'How to read an error message', 'كيف تقرأ رسالة الخطأ'),
      lesson('search-and-ask', 'Search well and ask good questions', 'ابحث جيدًا واسأل أسئلة واضحة'),
    ],
  },
  {
    id: 'programming',
    name: { en: 'Programming basics', ar: 'أساسيات البرمجة' },
    outcome: {
      en: 'Break a problem into steps and solve it with variables, conditions, loops and functions.',
      ar: 'تقسّم المشكلة إلى خطوات وتحلها بالمتغيرات والشروط والحلقات والدوال.',
    },
    hours: 30,
    landmark: 'blocks',
    foundation: true,
    lessons: [
      lesson('variables', 'Variables: giving names to values', 'المتغيرات: أسماء للقيم'),
      lesson('types', 'Text, numbers and true or false', 'النصوص والأرقام والصواب والخطأ'),
      lesson('conditions', 'Making decisions with conditions', 'اتخاذ القرارات بالشروط'),
      lesson('loops', 'Repeating work with loops', 'تكرار العمل بالحلقات'),
      lesson('functions', 'Functions: steps you can reuse', 'الدوال: خطوات تعيد استخدامها'),
      lesson('lists-and-objects', 'Lists and objects', 'القوائم والكائنات'),
      lesson('debugging', 'Finding and fixing bugs', 'اكتشاف الأخطاء وإصلاحها'),
      lesson('project-guessing-game', 'Project: a number guessing game', 'مشروع: لعبة تخمين الرقم'),
    ],
  },
  {
    id: 'html',
    name: { en: 'HTML: structure', ar: 'HTML: البنية' },
    outcome: {
      en: 'Build a complete, well-organized page that browsers, search engines and screen readers understand.',
      ar: 'تبني صفحة كاملة ومنظمة يفهمها المتصفح ومحركات البحث وقارئات الشاشة.',
    },
    hours: 18,
    landmark: 'frame',
    foundation: false,
    lessons: [
      lesson('first-html-page', 'Your first HTML page', 'صفحة HTML الأولى'),
      lesson('links-and-images', 'Links and images', 'الروابط والصور'),
      lesson('lists-and-tables', 'Lists and tables', 'القوائم والجداول'),
      lesson('page-structure', 'Header, main and footer', 'رأس الصفحة ومحتواها وتذييلها'),
      lesson('forms', 'Forms that people can fill in', 'نماذج يستطيع الناس تعبئتها'),
      lesson('html-accessibility', 'Pages everyone can use', 'صفحات يستطيع الجميع استخدامها'),
      lesson('project-profile', 'Project: your personal page', 'مشروع: صفحتك الشخصية'),
    ],
  },
  {
    id: 'css',
    name: { en: 'CSS: design', ar: 'CSS: التصميم' },
    outcome: {
      en: 'Turn a design into a page that looks right on a phone, a tablet and a large screen.',
      ar: 'تحوّل التصميم إلى صفحة تبدو صحيحة على الهاتف والجهاز اللوحي والشاشة الكبيرة.',
    },
    hours: 40,
    landmark: 'houses',
    foundation: false,
    lessons: [
      lesson('css-selectors', 'Selectors and colors', 'المحددات والألوان'),
      lesson('box-model', 'The box model', 'نموذج الصندوق'),
      lesson('typography', 'Fonts and readable text', 'الخطوط والنصوص المقروءة'),
      lesson('flexbox', 'Layout with flexbox', 'التخطيط باستخدام flexbox'),
      lesson('grid', 'Layout with grid', 'التخطيط باستخدام grid'),
      lesson('responsive', 'Pages that fit every screen', 'صفحات تناسب كل الشاشات'),
      lesson('transitions', 'Movement and transitions', 'الحركة والانتقالات'),
      lesson('project-landing', 'Project: a shop landing page', 'مشروع: صفحة رئيسية لمتجر'),
    ],
  },
  {
    id: 'javascript',
    name: { en: 'JavaScript: behavior', ar: 'JavaScript: السلوك' },
    outcome: {
      en: 'Make pages react to people, remember things, and load live data from a server.',
      ar: 'تجعل الصفحات تتفاعل مع الناس وتتذكر الأشياء وتحمّل بيانات حية من خادم.',
    },
    hours: 50,
    landmark: 'windmill',
    foundation: false,
    lessons: [
      lesson('dom', 'Changing a page with JavaScript', 'تغيير الصفحة باستخدام JavaScript'),
      lesson('events', 'Reacting to clicks and typing', 'الاستجابة للنقر والكتابة'),
      lesson('arrays-in-practice', 'Working with lists of data', 'العمل مع قوائم البيانات'),
      lesson('modules', 'Splitting code into modules', 'تقسيم الشيفرة إلى وحدات'),
      lesson('async', 'Waiting for things: promises and async', 'انتظار النتائج: promises و async'),
      lesson('fetch', 'Loading data with fetch', 'تحميل البيانات باستخدام fetch'),
      lesson('browser-storage', 'Remembering data in the browser', 'حفظ البيانات في المتصفح'),
      lesson('project-weather', 'Project: a weather app', 'مشروع: تطبيق للطقس'),
    ],
  },
  {
    id: 'git',
    name: { en: 'Git and teamwork', ar: 'Git والعمل الجماعي' },
    outcome: {
      en: 'Save every version of your work and build a project together with other developers.',
      ar: 'تحفظ كل نسخة من عملك وتبني مشروعًا مع مطورين آخرين.',
    },
    hours: 10,
    landmark: 'branches',
    foundation: false,
    lessons: [
      lesson('git-basics', 'Saving versions with commits', 'حفظ النسخ باستخدام commits'),
      lesson('branches', 'Trying ideas on branches', 'تجربة الأفكار على الفروع'),
      lesson('github', 'Sharing code on GitHub', 'مشاركة الشيفرة على GitHub'),
      lesson('pull-requests', 'Pull requests and code review', 'طلبات الدمج ومراجعة الشيفرة'),
      lesson('publish-site', 'Put your site on the internet', 'انشر موقعك على الإنترنت'),
    ],
  },
  {
    id: 'typescript',
    name: { en: 'TypeScript', ar: 'TypeScript' },
    outcome: {
      en: 'Catch mistakes before you run the code, and understand large projects faster.',
      ar: 'تكتشف الأخطاء قبل تشغيل الشيفرة وتفهم المشاريع الكبيرة أسرع.',
    },
    hours: 18,
    landmark: 'citadel',
    foundation: false,
    lessons: [
      lesson('why-types', 'Why types help', 'لماذا تفيدنا الأنواع'),
      lesson('describe-data', 'Describing your data', 'وصف بياناتك'),
      lesson('unions', 'Values that can be one of several things', 'قيم تحتمل أكثر من نوع'),
      lesson('generics', 'Generics without fear', 'الأنواع العامة دون خوف'),
      lesson('project-convert', 'Project: move the weather app to TypeScript', 'مشروع: انقل تطبيق الطقس إلى TypeScript'),
    ],
  },
  {
    id: 'react',
    name: { en: 'React', ar: 'React' },
    outcome: {
      en: 'Build large, interactive apps from small pieces, the way most frontend teams do.',
      ar: 'تبني تطبيقات كبيرة وتفاعلية من أجزاء صغيرة كما تفعل معظم فرق الواجهات.',
    },
    hours: 50,
    landmark: 'observatory',
    foundation: false,
    lessons: [
      lesson('components', 'Thinking in components', 'التفكير بالمكونات'),
      lesson('props-and-state', 'Props and state', 'الخصائص والحالة'),
      lesson('react-lists-forms', 'Lists and forms', 'القوائم والنماذج'),
      lesson('effects', 'Effects, and when not to use them', 'التأثيرات ومتى لا تستخدمها'),
      lesson('react-data', 'Loading data and showing errors', 'تحميل البيانات وعرض الأخطاء'),
      lesson('routing', 'Apps with many pages', 'تطبيقات متعددة الصفحات'),
      lesson('project-store', 'Project: an online store', 'مشروع: متجر إلكتروني'),
    ],
  },
  {
    id: 'quality',
    name: { en: 'Testing and speed', ar: 'الاختبار والسرعة' },
    outcome: {
      en: 'Prove that your app works, keep it fast, and make it usable for everyone.',
      ar: 'تثبت أن تطبيقك يعمل، وتحافظ على سرعته، وتجعله مناسبًا للجميع.',
    },
    hours: 18,
    landmark: 'beacon',
    foundation: false,
    lessons: [
      lesson('unit-tests', 'Your first automatic test', 'أول اختبار آلي لك'),
      lesson('browser-tests', 'Testing like a real visitor', 'الاختبار كما يفعل الزائر الحقيقي'),
      lesson('performance', 'Finding out why a page is slow', 'اكتشاف سبب بطء الصفحة'),
      lesson('accessibility-audit', 'Checking accessibility', 'فحص سهولة الوصول'),
      lesson('web-security', 'Security basics for frontend', 'أساسيات الأمان للواجهات'),
    ],
  },
  {
    id: 'career',
    name: { en: 'Portfolio and first job', ar: 'معرض الأعمال والوظيفة الأولى' },
    outcome: {
      en: 'Show three finished projects, explain your decisions, and walk into an interview prepared.',
      ar: 'تعرض ثلاثة مشاريع مكتملة، وتشرح قراراتك، وتدخل المقابلة مستعدًا.',
    },
    hours: 20,
    landmark: 'lighthouse',
    foundation: false,
    lessons: [
      lesson('portfolio', 'Build your portfolio', 'ابنِ معرض أعمالك'),
      lesson('cv-and-profile', 'A CV and profile that get read', 'سيرة ذاتية وملف يقرؤهما الناس'),
      lesson('interview-questions', 'Common interview questions', 'أسئلة المقابلات الشائعة'),
      lesson('code-challenge', 'Solving a code challenge out loud', 'حل تحدٍّ برمجي بصوت مسموع'),
      lesson('first-months', 'Your first months at work', 'أشهرك الأولى في العمل'),
    ],
  },
];

export const foundationStages = frontendStages.filter((stage) => stage.foundation);

export interface LessonPlace {
  stage: Stage;
  outline: LessonOutline;
}

const places = new Map<string, LessonPlace>(
  frontendStages.flatMap((stage) => stage.lessons.map((outline) => [outline.id, { stage, outline }] as const)),
);

export const findLesson = (id: string | undefined): LessonPlace | undefined => (id ? places.get(id) : undefined);

export const isWritten = (id: string): boolean => writtenLessonIds.has(id);

/** Lessons that can be opened today, in the order they should be studied. */
export const openLessonIds: string[] = frontendStages
  .flatMap((stage) => stage.lessons.map((item) => item.id))
  .filter(isWritten);

export const totalHours = (stages: Stage[]): number => stages.reduce((sum, stage) => sum + stage.hours, 0);
export const totalLessons = (stages: Stage[]): number => stages.reduce((sum, stage) => sum + stage.lessons.length, 0);
