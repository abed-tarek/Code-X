import type { Lang } from '../i18n';

/** A free video on YouTube. The title and channel are written as they are there. */
export interface Video {
  /** The part of the YouTube address after `v=`. */
  id: string;
  title: string;
  channel: string;
  minutes: number;
}

const video = (id: string, minutes: number, channel: string, title: string): Video => ({ id, minutes, channel, title });
const elzero = (id: string, minutes: number, title: string) => video(id, minutes, 'Elzero Web School', title);

/**
 * The videos made for Code-X, with their minutes in each language. The files are
 * public/videos/<lesson>-<language>.mp4 and .jpg, made by the tools in videos/.
 * New ones start in English only.
 */
export const originals: Record<string, { en: number; ar?: number }> = {
  'what-is-a-program': { en: 2, ar: 3 },
  'how-the-web-works': { en: 2, ar: 3 },
  'inside-a-computer': { en: 2, ar: 3 },
  'bits-and-files': { en: 2, ar: 2 },
  'jobs-in-software': { en: 2, ar: 3 },
  'code-editor': { en: 2 },
  'files-and-folders': { en: 2 },
  'terminal-basics': { en: 2 },
  'read-errors': { en: 1 },
  'search-and-ask': { en: 1 },
  variables: { en: 1 },
  types: { en: 1 },
  conditions: { en: 1 },
  loops: { en: 1 },
  functions: { en: 1 },
  'lists-and-objects': { en: 1 },
  debugging: { en: 1 },
  'project-guessing-game': { en: 1 },
};

/**
 * The Arabic voice comes from ElevenLabs. Its free plan asks for this name in the
 * title of each video, and does not allow use in anything that earns money.
 */
export const arabicVoice = 'elevenlabs.io';

/** One YouTube video for each written lesson, in each language. */
export const videos: Record<string, Record<Lang, Video>> = {
  // First steps
  'what-is-a-program': {
    en: video('xnyFYiK2rSY', 5, 'CodeAI', 'How Computers Work: Hardware and Software'),
    ar: video('1DD4DvB7QXo', 7, 'Ahmed El-Gendy', 'ما هي البرمجة؟ كيف يفهمنا الكمبيوتر؟ | لغات البرمجة للمبتدئين ببساطة'),
  },
  'how-the-web-works': {
    en: video('kBXQZMmiA4s', 7, 'CodeAI', 'The Internet: HTTP & HTML'),
    ar: video('nLSUVyIGJHs', 19, 'Dr Haitham Al-Sinani', 'ما هو الويب؟ وكيف يعمل؟'),
  },
  'inside-a-computer': {
    en: video('DKGZlaPlVLY', 4, 'CodeAI', 'How Computers Work: CPU, Memory, Input & Output'),
    ar: video('U5ZgWnUdUqY', 27, 'Bassel Allam', '6 كيف يعمل المعالج و الذاكرة المؤقتة ؟ CPU & RAM'),
  },
  'bits-and-files': {
    en: video('USCBCmwMCDA', 6, 'CodeAI', 'How Computers Work: Binary & Data'),
    ar: video('-xJp1xLRj3s', 16, 'هدية تقنية Hadia Teqnia', 'كيف يفهم الكمبيوتر البيانات؟ إفهم النظام الثنائي(0.1) Binary System ببساطة.'),
  },
  'jobs-in-software': {
    en: video('csGXz2kY6Rg', 13, 'Namanh Kapur', 'Every Software Engineer Role Explained!'),
    ar: video('Uxo_ic7Ap9U', 9, 'GeekHood', 'تخصصات البرمجة و المسميات والوظيفية - شرح كامل'),
  },

  // Your tools
  'code-editor': {
    en: video('f8_uF_IDV50', 15, 'Visual Studio Code', 'Learn Visual Studio Code in 15 minutes: 2026 Official Beginner Tutorial'),
    ar: video('t_Ror5xYjto', 14, 'TAREK PLUS', 'شرح Visual Studio Code للمبتدئين من الصفر'),
  },
  'files-and-folders': {
    en: video('J3Zkb9ona8E', 16, 'Acosta E.T.F', 'What Is A Relative Path? | What Is An Absolute Path?'),
    ar: elzero('FmIUk3bWGmU', 7, 'Learn HTML In Arabic 2021 - #13 - Image And Deal With Paths'),
  },
  'terminal-basics': {
    en: video('S0XegNhpTs8', 22, 'Susan B.', 'Command Line Basics for Web Developers (Terminal / Git Bash)'),
    ar: elzero('ZxQ8rEvF7Ks', 7, '[Arabic] Learn Command Line #03 - Directories And Files Part 1'),
  },
  'read-errors': {
    en: video('TSVVvahMEvs', 13, 'Code & Speak', '11. How to Read Console Errors in JavaScript ?'),
    ar: elzero('ig_1bvufUPo', 6, 'Learn JavaScript In Arabic 2021 - #004 - Work With Chrome Developer Tools'),
  },
  'search-and-ask': {
    en: video('hFsZUW3oys8', 14, 'Kilo Loco', 'Googling For Developers'),
    ar: video('9M2Pn4IZQ6Y', 5, 'Borminto', 'طريقة كتابة سؤال علي موقع StackOverFlow مع نصائح متقدمة'),
  },

  // Programming basics
  variables: {
    en: video('7qpE9rjfDXo', 6, 'Learndev', 'JavaScript Variables and Datatypes in 6 Minutes'),
    ar: elzero('NgLgguhL2to', 7, 'Learn JavaScript In Arabic 2021 - #011 - Variables Introduction'),
  },
  types: {
    en: video('C9FXSd6Uua4', 9, 'The Way Tech Works', 'JavaScript data types in 9 minutes'),
    ar: elzero('2pz2JlJUDMg', 24, 'Learn JavaScript In Arabic #08 - Data Type'),
  },
  conditions: {
    en: video('9Ykz2_PhdfE', 7, 'Dave Gray', 'If Statements in Javascript | Tutorial for Beginners'),
    ar: elzero('rUa4NQQn7Zc', 9, 'Learn JavaScript In Arabic 2021 - #033 - If Conditions'),
  },
  loops: {
    en: video('ZOQYIWLngSU', 6, 'Bro Code', 'Learn JavaScript FOR LOOPS in 5 minutes! 🔂'),
    ar: elzero('NnR4sYnnBoI', 8, 'Learn JavaScript In Arabic 2021 - #048 - Loop - For And Concept Of Loop'),
  },
  functions: {
    en: video('HFaxylC7bUc', 12, 'Bro Code', 'JavaScript FUNCTIONS are easy! 📞'),
    ar: elzero('wJ7hjluDQHI', 8, 'Learn JavaScript In Arabic 2021 - #057 - Function Intro And Basic Usage'),
  },
  'lists-and-objects': {
    en: video('yQ1fz8LY354', 8, 'Bro Code', 'Learn JavaScript ARRAYS in 8 minutes! 🗃'),
    ar: elzero('MLVJhya1CV0', 8, 'Learn JavaScript In Arabic 2021 - #040 - Array Big Introduction'),
  },
  debugging: {
    en: video('H0XScE08hy8', 7, 'Chrome for Developers', 'Debugging JavaScript - Chrome DevTools 101'),
    ar: video('p_znwdLuSvQ', 13, 'Code Portal', '45- تصحيح أخطاء جافا سكريبت [العربية]'),
  },
  'project-guessing-game': {
    en: video('o6hvejKRtUw', 18, 'World Class Tech Ed', 'Code a Number Guessing Game in Javascript'),
    ar: elzero('qQ8AOc69GEI', 3, 'Learn JavaScript In Arabic 2021 - #037 - If Condition Challenge'),
  },

  // HTML
  'first-html-page': {
    en: video('V8UAEoOvqFg', 14, 'Kevin Powell', 'HTML and CSS for Beginners Part 2: Building your first web page!'),
    ar: elzero('QG5aEmS9Fu0', 9, 'Learn HTML In Arabic 2021 - #03 - First Project And First Page'),
  },
  'links-and-images': {
    en: video('5_GfLidQBIA', 10, 'Kevin Powell', 'HTML & CSS for Absolute Beginners: Creating links to other pages'),
    ar: elzero('7TQhxAOjd1w', 7, 'Learn HTML In Arabic 2021 - #12 - Links - Anchor Tag'),
  },
  'lists-and-tables': {
    en: video('gJWNA3Fduek', 11, 'Dave Gray', 'HTML Lists Tutorial | HTML5 List Types: Ordered, Unordered & Description'),
    ar: elzero('8Z7zR-UGjcQ', 9, 'Learn HTML In Arabic 2021 - #14 - Lists - UL, OL, DL'),
  },
  'page-structure': {
    en: video('kGW8Al_cga4', 14, 'Net Ninja', 'HTML & CSS Crash Course Tutorial #6 - HTML 5 Semantics'),
    ar: elzero('uj5lC-GQPEw', 5, 'Learn HTML In Arabic 2021 - #21 - Layout With Semantic Elements'),
  },
  forms: {
    en: video('fNcJuPIZ2WE', 25, 'Web Dev Simplified', 'Learn HTML Forms In 25 Minutes'),
    ar: elzero('inC9gWjNMJI', 7, 'Learn HTML In Arabic 2021 - #24 - Form Part 1 - Input Types And Label'),
  },
  'html-accessibility': {
    en: video('vAAzdi1xuUY', 7, 'Chrome for Developers', 'Why headings and landmarks are so important -- A11ycasts #18'),
    ar: elzero('lSqXHePabFo', 8, 'Learn HTML In Arabic 2021 - #35 - Accessibility Intro'),
  },
  'project-profile': {
    en: video('T5PD8ofhiug', 43, 'Dave Gray', 'HTML5 Website Project for Beginners | First HTML Project Tutorial'),
    ar: video('dqNXEHCbJio', 55, 'Ahmed Mahrous', 'كيفية عمل موقع خاص بيك || how to build portfolio website by HTML & CSS'),
  },

  // CSS
  'css-selectors': {
    en: video('l1mER1bV0N0', 20, 'Web Dev Simplified', 'Learn Every CSS Selector In 20 Minutes'),
    ar: elzero('PbKHU1Fb1oQ', 9, 'Learn CSS In Arabic 2021 - #78 - CSS Selectors Reference Part 1'),
  },
  'box-model': {
    en: video('rIO5326FgPE', 8, 'Web Dev Simplified', 'Learn CSS Box Model In 8 Minutes'),
    ar: elzero('9PDCOviQOwo', 7, 'Learn CSS In Arabic 2021 - #41 - The Box Model And Box Sizing'),
  },
  typography: {
    en: video('Y5TYDo9Qcv4', 27, 'Kevin Powell', 'Beginner’s guide to styling text with CSS'),
    ar: elzero('ftjKy7AAjVU', 11, 'Learn CSS In Arabic 2021 - #23 - Typography - Font Family'),
  },
  flexbox: {
    en: video('fYq5PXgSsbE', 15, 'Web Dev Simplified', 'Learn Flexbox in 15 Minutes'),
    ar: elzero('JkCLL1CzNZk', 9, 'Learn CSS In Arabic 2021 - #46 - Flex Box Parent - Direction, Wrap, Flow'),
  },
  grid: {
    en: video('rg7Fvvl3taU', 37, 'Kevin Powell', 'Learn CSS Grid the easy way'),
    ar: elzero('wYSAjaB3mL8', 12, 'Learn CSS In Arabic 2021 - #57 - Grid - Parent - Template Columns'),
  },
  responsive: {
    en: video('yU7jJ3NbPdA', 7, 'Web Dev Simplified', 'Learn CSS Media Query In 7 Minutes'),
    ar: elzero('F9FAcVwSV4c', 9, 'Learn CSS In Arabic 2021 - #83 - Media Queries And Responsive Designs Intro'),
  },
  transitions: {
    en: video('YszONjKpgg4', 16, 'Web Dev Simplified', 'Learn CSS Animation In 15 Minutes'),
    ar: elzero('B9wYvMHLCVE', 13, 'Learn CSS In Arabic 2021 - #42 - Transition'),
  },
  'project-landing': {
    en: video('7VaNKOQs_1I', 24, 'Code With Bubb', 'Front-end Project: Responsive Landing Page'),
    ar: elzero('zA6UrRd3iRw', 7, '[Arabic] HTML & CSS Template One 2021 - #05 - Create Landing Section'),
  },

  // JavaScript
  dom: {
    en: video('y17RuWkWdn8', 19, 'Web Dev Simplified', 'Learn DOM Manipulation In 18 Minutes'),
    ar: elzero('AOabnOI4vOQ', 12, 'Learn JavaScript In Arabic 2021 - #086 - What Is DOM And Select Elements'),
  },
  events: {
    en: video('XF1_MlZ5l6M', 18, 'Web Dev Simplified', 'Learn JavaScript Event Listeners In 18 Minutes'),
    ar: elzero('OsrT0kxQCvA', 10, 'Learn JavaScript In Arabic 2021 - #100 - AddEventListener'),
  },
  'arrays-in-practice': {
    en: video('R8rmfD9Y5-c', 10, 'Web Dev Simplified', '8 Must Know JavaScript Array Methods'),
    ar: elzero('hTUsHXxEvHc', 9, 'Learn JavaScript In Arabic 2021 - #071 - Higher Order Functions - Map'),
  },
  modules: {
    en: video('fl-_6d18DN0', 6, 'Bro Code', 'Learn JavaScript ES6 Modules in 6 minutes! 🚢'),
    ar: elzero('3NZEb3uPLtM', 4, 'Learn JavaScript In Arabic 2021 - #167 - Modules Import And Export'),
  },
  async: {
    en: video('V_Kr9OSfDeU', 8, 'Web Dev Simplified', 'JavaScript Async Await'),
    ar: elzero('PI2zuNkELTs', 7, 'Learn JavaScript In Arabic 2021 - #185 - Async And Training'),
  },
  fetch: {
    en: video('cuEtnrL9-H0', 7, 'Web Dev Simplified', 'Learn Fetch API In 6 Minutes'),
    ar: elzero('oO0a7tQcGps', 6, 'Learn JavaScript In Arabic 2021 - #183 - Fetch API'),
  },
  'browser-storage': {
    en: video('GihQAC1I39Q', 14, 'Web Dev Simplified', 'JavaScript Cookies vs Local Storage vs Session Storage'),
    ar: elzero('n64yffJXsHY', 10, 'Learn JavaScript In Arabic 2021 - #111 - Local Storage'),
  },
  'project-weather': {
    en: video('HS7GfTuJgA8', 14, 'Coding With ArsenTech', 'Build a Weather App using JavaScript & REST API!'),
    ar: elzero('-RmWQYMGeIs', 6, 'Learn JavaScript In Arabic 2021 - #177 - Request And Response From Real API'),
  },

  // Git and teamwork
  'git-basics': {
    en: video('USjZcfj8yxE', 16, 'Colt Steele', 'Learn Git In 15 Minutes'),
    ar: elzero('_ahnJcHuBW4', 8, '[Arabic] Learn Git & GitHub #04 - Add And Reset And Commit & Explain Progress'),
  },
  branches: {
    en: video('XX-Kct0PfFc', 8, 'Net Ninja', 'Git & GitHub Tutorial for Beginners #9 - Merging Branches (& conflicts)'),
    ar: elzero('IamCt_2SB3A', 10, '[Arabic] Learn Git & GitHub #12 - Learn About Branching And Merging'),
  },
  github: {
    en: video('yxvqLBHZfXk', 12, 'Tony Teaches Tech', 'How to clone, push, and pull with git (beginners GitHub tutorial)'),
    ar: elzero('G_NcIuspY4E', 9, '[Arabic] Learn Git & GitHub #05 - Push Local Changes To Remote Repository'),
  },
  'pull-requests': {
    en: video('gBIPCZ0abQY', 30, 'ExamPro', 'GitHub Pull Requests Explained for Beginners - GitHub Foundations'),
    ar: elzero('n43bagVuJPU', 13, '[Arabic] Learn Git & GitHub #10 - Learn Pull Request With Real Examples'),
  },
  'publish-site': {
    en: video('R346BRBU0aI', 8, 'Tech Express', 'How to Create a Website for FREE with GitHub Pages (2026)'),
    ar: elzero('F98bkWitnik', 4, '[Arabic] HTML & CSS Template One 2021 - #14 - Upload To Github And Create Live Demo'),
  },

  // TypeScript
  'why-types': {
    en: video('zQnBQ4tB3ZA', 2, 'Fireship', 'TypeScript in 100 Seconds'),
    ar: elzero('yUndnE-2osg', 4, 'Learn Typescript In Arabic 2022 - #01 - Introduction And What Is TypeScript'),
  },
  'describe-data': {
    en: video('N14tJfDLJig', 6, 'code.coffee.repeat', 'TypeScript Objects, Type Aliases and Interfaces | Mastering TypeScript #5'),
    ar: elzero('qopmfZ30_TQ', 7, 'Learn Typescript In Arabic 2022 - #22 - Interface Declaration'),
  },
  unions: {
    en: video('5V-y911AO5c', 11, 'Coder Foundry', 'Level Up Your TypeScript: Discriminated Unions Explained'),
    ar: elzero('BmmTQZsKXyw', 4, 'Learn Typescript In Arabic 2022 - #14 - Data Types - Literal Types'),
  },
  generics: {
    en: video('EcCTIExsqmI', 13, 'Web Dev Simplified', 'Learn TypeScript Generics In 13 Minutes'),
    ar: elzero('BA40TsV6LxQ', 6, 'Learn Typescript In Arabic 2022 - #35 - Generics Multiple Types'),
  },
  'project-convert': {
    en: video('WQBMQazSMqA', 33, 'Jess Chadwick', 'Converting JavaScript to TypeScript: Migrating Existing JavaScript Applications'),
    ar: video('_TzQlSv1nhA', 22, 'كورسات في البرمجة - Korsat X Parmaga', 'Typescript tutorial - Learn Typescript In Arabic | تعلم تايب سكريبت من خلال عمل مشروع عملي'),
  },

  // React
  components: {
    en: video('QqiByoW1eik', 10, 'Deeecode', '#2 Components, JSX and Props - React Concepts Simplified'),
    ar: video('9ny_sqEwdlM', 6, 'Algorithm Academy', 'Modern React.js Course In Arabic - Components'),
  },
  'props-and-state': {
    en: video('O6P86uwfdR0', 16, 'Web Dev Simplified', 'Learn useState In 15 Minutes - React Hooks Explained'),
    ar: video('mjRt5_J9Vvg', 14, 'Bashir Shallah بشير شلّاح', 'React Hooks + شرح useState بالعربي'),
  },
  'react-lists-forms': {
    en: video('Rh3tobg7hEo', 43, 'Web Dev Simplified', 'Learn React With This One Project'),
    ar: video('bjLpW4oTDg0', 10, 'Coder Shiyar (كودر شيار)', 'شرح React Forms + كيفية العمل مع النماذج 🌟 كورس تعلم React JS - الدرس 13'),
  },
  effects: {
    en: video('vpPkUr86IG8', 10, 'Lukas | Web Development & Design', 'useEffect React Hook Tutorial (2024) - What YOU need to know'),
    ar: video('fzxdwl1Ju-U', 4, 'Coder Shiyar (كودر شيار)', 'شرح ما هو React useEffect و كيفية استخدامه مع امثلة 🌟 كورس تعلم React JS - الدرس 7'),
  },
  'react-data': {
    en: video('00lxm_doFYw', 29, 'Cosden Solutions', 'Fetching Data in React - Complete Tutorial'),
    ar: video('NIvXKbInZM4', 7, 'new system technology', 'كورس MERN Stack  شرح اتصل react مع Express server و ما هي usestate , useeffect'),
  },
  routing: {
    en: video('oTIJunBa6MA', 24, 'Cosden Solutions', 'React Router - Complete Tutorial'),
    ar: video('vbJ5vwIVh4U', 7, 'Coder Shiyar (كودر شيار)', 'شرح React router + كيفية إنشاء موقع متعدد صفحات 🌟 كورس تعلم React JS - الدرس 14'),
  },
  'project-store': {
    en: video('lATafp15HWA', 62, 'Web Dev Simplified', 'How To Create An Advanced Shopping Cart With React and TypeScript'),
    ar: video('e2cwbIn4R78', 36, 'Khalid Elshafie', '3- React + Strapi e-commerce - Shopping Cart [بالعربي]'),
  },
  'unit-tests': {
    en: video('XdDZKeM5_pQ', 11, 'Net Ninja', 'Unit Testing (Vitest) Tutorial #1 - What is Unit Testing?'),
    ar: video('9sfo95rIfhM', 12, 'Tresmerge', 'Software Testing Course in Arabic | #05 - Jest and JavaScript | بالعربي software testing شرح'),
  },
  'browser-tests': {
    en: video('KBhHFC-ZqEI', 18, 'Andrew', 'React Testing Library - Crash Course'),
    ar: video('wCFdnYtZIm0', 5, 'Start Coding', 'React Unit Testing, What is React Testing Library? , What is Jest Test Runner? شرح عربي'),
  },
  performance: {
    en: video('KY6Cr6t-cuA', 23, 'Syntax', 'Web Vitals Explained'),
    ar: video('do9nra9qej8', 9, 'Bashir Shallah بشير شلّاح', 'React Hooks - useMemo شرح بالعربي'),
  },
  'accessibility-audit': {
    en: video('3MK1_XXY6BA', 8, 'Udeme Emmanuel', 'Web Accessibility Audit: Testing with Lighthouse & axe DevTools'),
    ar: elzero('UnTxFfbpqco', 9, 'Learn HTML In Arabic 2021 - #36 - ARIA And Screen Readers'),
  },
  'web-security': {
    en: video('fnQdZdxYxrU', 26, 'Coding Garden', 'XSS Explained with React and Vanilla JS Examples | Cross Site Scripting | dangerouslySetInnerHTML'),
    ar: video('lBTVDSOsa7I', 10, 'خالد السعداني - Khalid ESSAADANI', '2. آليات الحماية في الويب - كل ما تحتاج معرفته عن ثغرة XSS'),
  },
  portfolio: {
    en: video('9eMp8l4WEpE', 23, 'Scrimba', 'How to Build a Junior Developer Portfolio That Will Get You Hired'),
    ar: video('bMu1wCpnkNg', 17, 'CODE Leader', 'Part 7 | Build Your Portfolio – إزاي تبني Portfolio احترافي؟'),
  },
  'cv-and-profile': {
    en: video('rEyHPpzpY2o', 21, 'Dev Leader: Path To Tech', 'NO Professional Experience: First Developer Job Resume Review'),
    ar: video('QnvXMMbX6lE', 19, 'يوميات مطور مواقع', 'إحتراف إنشاء CV قوى للمبرمجين - اقوى نقاط تساعدك للقبول'),
  },
  'interview-questions': {
    en: video('ls2rEfXzQTI', 45, 'Vishal Rajput', 'Mock Frontend Interview (Part 1): HTML, CSS, JavaScript, and ReactJS Questions'),
    ar: video('X4qPstLLNOY', 49, 'Amr Mohamed', 'Frontend interview بالعربي - Like button and rendering questions'),
  },
  'code-challenge': {
    en: video('0jBN-0WtMVQ', 14, 'Tom Baranowicz', 'Amazon Coding Interview - Two Sum in JavaScript'),
    ar: video('oYF03dyqUl0', 15, 'Ahmed Fayez', 'Two Sum (Arabic) - LeetCode'),
  },
  'first-months': {
    en: video('wYCORREQQDo', 6, 'Error ID-10T', 'Your first day as a Junior Software Developer'),
    ar: video('mJF9pL4xoEU', 8, 'عبدالرحمن حاتم | Abdelrahman Hatem', 'أول يوم شغل، هتعمل ايه ؟ | نصائح للموظف الجديد في اول يوم في العمل'),
  },
};
