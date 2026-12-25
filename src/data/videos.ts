import type { Lang } from '../i18n';

/** A free video on YouTube. The title and channel are written as they are there. */
export interface Video {
  /** The part of the YouTube address after `v=`. */
  id: string;
  title: string;
  channel: string;
}

const video = (id: string, channel: string, title: string): Video => ({ id, channel, title });
const elzero = (id: string, title: string) => video(id, 'Elzero Web School', title);

/** One video for each written lesson, in each language. */
export const videos: Record<string, Record<Lang, Video>> = {
  // First steps
  'what-is-a-program': {
    en: video('xnyFYiK2rSY', 'CodeAI', 'How Computers Work: Hardware and Software'),
    ar: video('1DD4DvB7QXo', 'Ahmed El-Gendy', 'ما هي البرمجة؟ كيف يفهمنا الكمبيوتر؟ | لغات البرمجة للمبتدئين ببساطة'),
  },
  'how-the-web-works': {
    en: video('kBXQZMmiA4s', 'CodeAI', 'The Internet: HTTP & HTML'),
    ar: video('nLSUVyIGJHs', 'Dr Haitham Al-Sinani', 'ما هو الويب؟ وكيف يعمل؟'),
  },
  'inside-a-computer': {
    en: video('DKGZlaPlVLY', 'CodeAI', 'How Computers Work: CPU, Memory, Input & Output'),
    ar: video('U5ZgWnUdUqY', 'Bassel Allam', '6 كيف يعمل المعالج و الذاكرة المؤقتة ؟ CPU & RAM'),
  },
  'bits-and-files': {
    en: video('USCBCmwMCDA', 'CodeAI', 'How Computers Work: Binary & Data'),
    ar: video('-xJp1xLRj3s', 'هدية تقنية Hadia Teqnia', 'كيف يفهم الكمبيوتر البيانات؟ إفهم النظام الثنائي(0.1) Binary System ببساطة.'),
  },
  'jobs-in-software': {
    en: video('csGXz2kY6Rg', 'Namanh Kapur', 'Every Software Engineer Role Explained!'),
    ar: video('Uxo_ic7Ap9U', 'GeekHood', 'تخصصات البرمجة و المسميات والوظيفية - شرح كامل'),
  },

  // Your tools
  'code-editor': {
    en: video('f8_uF_IDV50', 'Visual Studio Code', 'Learn Visual Studio Code in 15 minutes: 2026 Official Beginner Tutorial'),
    ar: video('t_Ror5xYjto', 'TAREK PLUS', 'شرح Visual Studio Code للمبتدئين من الصفر'),
  },
  'files-and-folders': {
    en: video('J3Zkb9ona8E', 'Acosta E.T.F', 'What Is A Relative Path? | What Is An Absolute Path?'),
    ar: elzero('FmIUk3bWGmU', 'Learn HTML In Arabic 2021 - #13 - Image And Deal With Paths'),
  },
  'terminal-basics': {
    en: video('S0XegNhpTs8', 'Susan B.', 'Command Line Basics for Web Developers (Terminal / Git Bash)'),
    ar: elzero('ZxQ8rEvF7Ks', '[Arabic] Learn Command Line #03 - Directories And Files Part 1'),
  },
  'read-errors': {
    en: video('TSVVvahMEvs', 'Code & Speak', '11. How to Read Console Errors in JavaScript ?'),
    ar: elzero('ig_1bvufUPo', 'Learn JavaScript In Arabic 2021 - #004 - Work With Chrome Developer Tools'),
  },
  'search-and-ask': {
    en: video('hFsZUW3oys8', 'Kilo Loco', 'Googling For Developers'),
    ar: video('9M2Pn4IZQ6Y', 'Borminto', 'طريقة كتابة سؤال علي موقع StackOverFlow مع نصائح متقدمة'),
  },

  // Programming basics
  variables: {
    en: video('7qpE9rjfDXo', 'Learndev', 'JavaScript Variables and Datatypes in 6 Minutes'),
    ar: elzero('NgLgguhL2to', 'Learn JavaScript In Arabic 2021 - #011 - Variables Introduction'),
  },
  types: {
    en: video('C9FXSd6Uua4', 'The Way Tech Works', 'JavaScript data types in 9 minutes'),
    ar: elzero('2pz2JlJUDMg', 'Learn JavaScript In Arabic #08 - Data Type'),
  },
  conditions: {
    en: video('9Ykz2_PhdfE', 'Dave Gray', 'If Statements in Javascript | Tutorial for Beginners'),
    ar: elzero('rUa4NQQn7Zc', 'Learn JavaScript In Arabic 2021 - #033 - If Conditions'),
  },
  loops: {
    en: video('ZOQYIWLngSU', 'Bro Code', 'Learn JavaScript FOR LOOPS in 5 minutes! 🔂'),
    ar: elzero('NnR4sYnnBoI', 'Learn JavaScript In Arabic 2021 - #048 - Loop - For And Concept Of Loop'),
  },
  functions: {
    en: video('xUI5Tsl2JpY', 'Net Ninja', 'Modern JavaScript Tutorial #4 - Functions'),
    ar: elzero('wJ7hjluDQHI', 'Learn JavaScript In Arabic 2021 - #057 - Function Intro And Basic Usage'),
  },
  'lists-and-objects': {
    en: video('yQ1fz8LY354', 'Bro Code', 'Learn JavaScript ARRAYS in 8 minutes! 🗃'),
    ar: elzero('MLVJhya1CV0', 'Learn JavaScript In Arabic 2021 - #040 - Array Big Introduction'),
  },
  debugging: {
    en: video('H0XScE08hy8', 'Chrome for Developers', 'Debugging JavaScript - Chrome DevTools 101'),
    ar: video('p_znwdLuSvQ', 'Code Portal', '45- تصحيح أخطاء جافا سكريبت [العربية]'),
  },
  'project-guessing-game': {
    en: video('W9_Qhe2Kgz0', 'Scrimba', 'Code a JavaScript number guessing game'),
    ar: elzero('qQ8AOc69GEI', 'Learn JavaScript In Arabic 2021 - #037 - If Condition Challenge'),
  },

  // HTML
  'first-html-page': {
    en: video('V8UAEoOvqFg', 'Kevin Powell', 'HTML and CSS for Beginners Part 2: Building your first web page!'),
    ar: elzero('QG5aEmS9Fu0', 'Learn HTML In Arabic 2021 - #03 - First Project And First Page'),
  },
  'links-and-images': {
    en: video('5_GfLidQBIA', 'Kevin Powell', 'HTML & CSS for Absolute Beginners: Creating links to other pages'),
    ar: elzero('7TQhxAOjd1w', 'Learn HTML In Arabic 2021 - #12 - Links - Anchor Tag'),
  },
  'lists-and-tables': {
    en: video('gJWNA3Fduek', 'Dave Gray', 'HTML Lists Tutorial | HTML5 List Types: Ordered, Unordered & Description'),
    ar: elzero('8Z7zR-UGjcQ', 'Learn HTML In Arabic 2021 - #14 - Lists - UL, OL, DL'),
  },
  'page-structure': {
    en: video('kGW8Al_cga4', 'Net Ninja', 'HTML & CSS Crash Course Tutorial #6 - HTML 5 Semantics'),
    ar: video('-7qKOEGI22A', 'Soul AI Code', 'شرح HTML5 header & nav & section & aside & main & footer tags - html & HTML5'),
  },
  forms: {
    en: video('fNcJuPIZ2WE', 'Web Dev Simplified', 'Learn HTML Forms In 25 Minutes'),
    ar: elzero('inC9gWjNMJI', 'Learn HTML In Arabic 2021 - #24 - Form Part 1 - Input Types And Label'),
  },
  'html-accessibility': {
    en: video('OUDV1gqs9GA', 'Smashing Magazine', 'How A Screen Reader User Surfs The Web'),
    ar: elzero('lSqXHePabFo', 'Learn HTML In Arabic 2021 - #35 - Accessibility Intro'),
  },
  'project-profile': {
    en: video('T5PD8ofhiug', 'Dave Gray', 'HTML5 Website Project for Beginners | First HTML Project Tutorial'),
    ar: video('dqNXEHCbJio', 'Ahmed Mahrous', 'كيفية عمل موقع خاص بيك || how to build portfolio website by HTML & CSS'),
  },

  // CSS
  'css-selectors': {
    en: video('l1mER1bV0N0', 'Web Dev Simplified', 'Learn Every CSS Selector In 20 Minutes'),
    ar: elzero('PbKHU1Fb1oQ', 'Learn CSS In Arabic 2021 - #78 - CSS Selectors Reference Part 1'),
  },
  'box-model': {
    en: video('rIO5326FgPE', 'Web Dev Simplified', 'Learn CSS Box Model In 8 Minutes'),
    ar: elzero('9PDCOviQOwo', 'Learn CSS In Arabic 2021 - #41 - The Box Model And Box Sizing'),
  },
  typography: {
    en: video('Y5TYDo9Qcv4', 'Kevin Powell', 'Beginner’s guide to styling text with CSS'),
    ar: elzero('ftjKy7AAjVU', 'Learn CSS In Arabic 2021 - #23 - Typography - Font Family'),
  },
  flexbox: {
    en: video('fYq5PXgSsbE', 'Web Dev Simplified', 'Learn Flexbox in 15 Minutes'),
    ar: elzero('JkCLL1CzNZk', 'Learn CSS In Arabic 2021 - #46 - Flex Box Parent - Direction, Wrap, Flow'),
  },
  grid: {
    en: video('rg7Fvvl3taU', 'Kevin Powell', 'Learn CSS Grid the easy way'),
    ar: elzero('gZ3XNPelC5Y', 'Learn CSS In Arabic 2021 - #58 - Grid - Parent - Template Rows And Gap'),
  },
  responsive: {
    en: video('yU7jJ3NbPdA', 'Web Dev Simplified', 'Learn CSS Media Query In 7 Minutes'),
    ar: elzero('F9FAcVwSV4c', 'Learn CSS In Arabic 2021 - #83 - Media Queries And Responsive Designs Intro'),
  },
  transitions: {
    en: video('YszONjKpgg4', 'Web Dev Simplified', 'Learn CSS Animation In 15 Minutes'),
    ar: elzero('B9wYvMHLCVE', 'Learn CSS In Arabic 2021 - #42 - Transition'),
  },
  'project-landing': {
    en: video('CLnmg8twXlw', 'Media in Motion', 'How to Build a Simple Responsive Landing Page with HTML & CSS'),
    ar: elzero('zA6UrRd3iRw', '[Arabic] HTML & CSS Template One 2021 - #05 - Create Landing Section'),
  },

  // JavaScript
  dom: {
    en: video('y17RuWkWdn8', 'Web Dev Simplified', 'Learn DOM Manipulation In 18 Minutes'),
    ar: elzero('AOabnOI4vOQ', 'Learn JavaScript In Arabic 2021 - #086 - What Is DOM And Select Elements'),
  },
  events: {
    en: video('XF1_MlZ5l6M', 'Web Dev Simplified', 'Learn JavaScript Event Listeners In 18 Minutes'),
    ar: elzero('OsrT0kxQCvA', 'Learn JavaScript In Arabic 2021 - #100 - AddEventListener'),
  },
  'arrays-in-practice': {
    en: video('R8rmfD9Y5-c', 'Web Dev Simplified', '8 Must Know JavaScript Array Methods'),
    ar: elzero('hTUsHXxEvHc', 'Learn JavaScript In Arabic 2021 - #071 - Higher Order Functions - Map'),
  },
  modules: {
    en: video('fl-_6d18DN0', 'Bro Code', 'Learn JavaScript ES6 Modules in 6 minutes! 🚢'),
    ar: elzero('3NZEb3uPLtM', 'Learn JavaScript In Arabic 2021 - #167 - Modules Import And Export'),
  },
  async: {
    en: video('V_Kr9OSfDeU', 'Web Dev Simplified', 'JavaScript Async Await'),
    ar: elzero('PI2zuNkELTs', 'Learn JavaScript In Arabic 2021 - #185 - Async And Training'),
  },
  fetch: {
    en: video('cuEtnrL9-H0', 'Web Dev Simplified', 'Learn Fetch API In 6 Minutes'),
    ar: elzero('oO0a7tQcGps', 'Learn JavaScript In Arabic 2021 - #183 - Fetch API'),
  },
  'browser-storage': {
    en: video('GihQAC1I39Q', 'Web Dev Simplified', 'JavaScript Cookies vs Local Storage vs Session Storage'),
    ar: elzero('n64yffJXsHY', 'Learn JavaScript In Arabic 2021 - #111 - Local Storage'),
  },
  'project-weather': {
    en: video('HS7GfTuJgA8', 'Coding With ArsenTech', 'Build a Weather App using JavaScript & REST API!'),
    ar: elzero('-RmWQYMGeIs', 'Learn JavaScript In Arabic 2021 - #177 - Request And Response From Real API'),
  },

  // Git and teamwork
  'git-basics': {
    en: video('USjZcfj8yxE', 'Colt Steele', 'Learn Git In 15 Minutes'),
    ar: elzero('_ahnJcHuBW4', '[Arabic] Learn Git & GitHub #04 - Add And Reset And Commit & Explain Progress'),
  },
  branches: {
    en: video('XX-Kct0PfFc', 'Net Ninja', 'Git & GitHub Tutorial for Beginners #9 - Merging Branches (& conflicts)'),
    ar: elzero('IamCt_2SB3A', '[Arabic] Learn Git & GitHub #12 - Learn About Branching And Merging'),
  },
  github: {
    en: video('yxvqLBHZfXk', 'Tony Teaches Tech', 'How to clone, push, and pull with git (beginners GitHub tutorial)'),
    ar: elzero('G_NcIuspY4E', '[Arabic] Learn Git & GitHub #05 - Push Local Changes To Remote Repository'),
  },
  'pull-requests': {
    en: video('gBIPCZ0abQY', 'ExamPro', 'GitHub Pull Requests Explained for Beginners - GitHub Foundations'),
    ar: elzero('n43bagVuJPU', '[Arabic] Learn Git & GitHub #10 - Learn Pull Request With Real Examples'),
  },
  'publish-site': {
    en: video('R346BRBU0aI', 'Tech Express', 'How to Create a Website for FREE with GitHub Pages (2026)'),
    ar: elzero('F98bkWitnik', '[Arabic] HTML & CSS Template One 2021 - #14 - Upload To Github And Create Live Demo'),
  },
};
