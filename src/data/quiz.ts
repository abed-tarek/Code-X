import type { Localized } from '../i18n';
import { careerIds, type CareerId } from './careers';

export type Weights = Partial<Record<CareerId, number>>;

export interface QuizOption {
  id: string;
  label: Localized;
  weights?: Weights;
}

export interface QuizQuestion {
  id: string;
  text: Localized;
  hint?: Localized;
  options: QuizOption[];
}

// The first six questions choose the career. "start" and "time" don't score:
// they set the starting stage and the pace.
export const quizQuestions: QuizQuestion[] = [
  {
    id: 'make',
    text: { en: 'You have a free weekend. What would you most like to make?', ar: 'لديك عطلة نهاية أسبوع كاملة. ما الذي تود أن تصنعه؟' },
    options: [
      { id: 'site', label: { en: 'A beautiful website for a shop I like', ar: 'موقعًا جميلًا لمتجر أحبه' }, weights: { frontend: 3, mobile: 1 } },
      { id: 'game', label: { en: 'A small game my friends can play', ar: 'لعبة صغيرة يلعبها أصدقائي' }, weights: { games: 3, frontend: 1 } },
      { id: 'robot', label: { en: 'A robot or a smart device for my room', ar: 'روبوتًا أو جهازًا ذكيًا لغرفتي' }, weights: { embedded: 3, devops: 1 } },
      { id: 'predict', label: { en: 'A program that predicts football results', ar: 'برنامجًا يتوقع نتائج المباريات' }, weights: { data: 3, backend: 1 } },
      { id: 'app', label: { en: 'A phone app that solves a daily problem', ar: 'تطبيق هاتف يحل مشكلة يومية' }, weights: { mobile: 3, backend: 1 } },
    ],
  },
  {
    id: 'broken',
    text: { en: 'A website stops working. What do you want to know first?', ar: 'توقف موقع عن العمل. ما أول شيء تريد معرفته؟' },
    options: [
      { id: 'attack', label: { en: 'Was it attacked, and how did they get in?', ar: 'هل تعرض لهجوم، وكيف دخل المهاجم؟' }, weights: { security: 3 } },
      { id: 'server', label: { en: 'Which server failed, and how do we bring it back?', ar: 'أي خادم تعطل، وكيف نعيده للعمل؟' }, weights: { devops: 3, backend: 1 } },
      { id: 'logic', label: { en: 'Which step in the logic went wrong?', ar: 'أي خطوة في المنطق حدث فيها الخطأ؟' }, weights: { backend: 3, embedded: 1 } },
      { id: 'users', label: { en: 'What do visitors see right now?', ar: 'ماذا يرى الزوار الآن؟' }, weights: { frontend: 3, mobile: 2 } },
      { id: 'numbers', label: { en: 'How many people were affected, and when did it start?', ar: 'كم شخصًا تأثر، ومتى بدأت المشكلة؟' }, weights: { data: 3 } },
    ],
  },
  {
    id: 'proud',
    text: { en: 'Which result would make you proudest?', ar: 'أي نتيجة ستجعلك أكثر فخرًا؟' },
    options: [
      { id: 'beautiful', label: { en: 'People say it is beautiful and easy to use', ar: 'أن يقول الناس إنه جميل وسهل الاستخدام' }, weights: { frontend: 3, mobile: 2, games: 1 } },
      { id: 'reliable', label: { en: 'It serves a million people and never goes down', ar: 'أن يخدم مليون شخص دون أن يتوقف' }, weights: { backend: 3, devops: 3 } },
      { id: 'safe', label: { en: 'It kept people’s private data safe', ar: 'أن يحفظ بيانات الناس الخاصة بأمان' }, weights: { security: 3 } },
      { id: 'insight', label: { en: 'It found something nobody had noticed', ar: 'أن يكتشف شيئًا لم يلاحظه أحد' }, weights: { data: 3, security: 1 } },
      { id: 'moves', label: { en: 'It moves, reacts and feels alive', ar: 'أن يتحرك ويتفاعل ويبدو حيًا' }, weights: { games: 3, embedded: 3 } },
    ],
  },
  {
    id: 'subject',
    text: { en: 'Which of these would you enjoy an hour with?', ar: 'أي من هذه الأشياء تستمتع بقضاء ساعة معه؟' },
    options: [
      { id: 'drawing', label: { en: 'Choosing colors, shapes and layouts', ar: 'اختيار الألوان والأشكال والتخطيط' }, weights: { frontend: 3, games: 2 } },
      { id: 'puzzle', label: { en: 'Solving a logic puzzle', ar: 'حل لغز منطقي' }, weights: { backend: 3, security: 2 } },
      { id: 'maths', label: { en: 'Working with numbers and charts', ar: 'العمل مع الأرقام والرسوم البيانية' }, weights: { data: 3 } },
      { id: 'electronics', label: { en: 'Taking a device apart to see how it works', ar: 'تفكيك جهاز لمعرفة كيف يعمل' }, weights: { embedded: 3, security: 2 } },
      { id: 'organise', label: { en: 'Organizing a messy process so it runs by itself', ar: 'ترتيب عمل فوضوي حتى يسير وحده' }, weights: { devops: 3, backend: 1 } },
    ],
  },
  {
    id: 'team',
    text: { en: 'Which role do you usually take in a group project?', ar: 'ما الدور الذي تأخذه عادة في مشروع جماعي؟' },
    options: [
      { id: 'presenter', label: { en: 'I make it look good and present it', ar: 'أجعله جميلًا وأقدمه للناس' }, weights: { frontend: 2, mobile: 2, games: 1 } },
      { id: 'builder', label: { en: 'I build the difficult part quietly', ar: 'أبني الجزء الصعب بهدوء' }, weights: { backend: 3, embedded: 2 } },
      { id: 'checker', label: { en: 'I look for mistakes before the teacher does', ar: 'أبحث عن الأخطاء قبل أن يجدها المعلم' }, weights: { security: 3, data: 1 } },
      { id: 'planner', label: { en: 'I keep everyone and everything on schedule', ar: 'أحافظ على سير الجميع حسب الموعد' }, weights: { devops: 3 } },
      { id: 'researcher', label: { en: 'I collect the facts and compare them', ar: 'أجمع المعلومات وأقارن بينها' }, weights: { data: 3 } },
    ],
  },
  {
    id: 'feedback',
    text: { en: 'How soon do you need to see a result to stay motivated?', ar: 'متى تحتاج أن ترى نتيجة حتى تبقى متحمسًا؟' },
    options: [
      { id: 'now', label: { en: 'Immediately, on the screen', ar: 'فورًا على الشاشة' }, weights: { frontend: 3, games: 1, mobile: 1 } },
      { id: 'hand', label: { en: 'When I can hold it or carry it with me', ar: 'حين أمسكه بيدي أو أحمله معي' }, weights: { mobile: 3, embedded: 3 } },
      { id: 'correct', label: { en: 'When all the checks pass', ar: 'حين تنجح كل الاختبارات' }, weights: { backend: 2, devops: 2 } },
      { id: 'long', label: { en: 'I can work for days on one hard question', ar: 'أستطيع العمل أيامًا على سؤال صعب واحد' }, weights: { security: 3, data: 3 } },
    ],
  },
  {
    id: 'start',
    text: { en: 'How much programming have you done?', ar: 'ما مقدار خبرتك في البرمجة؟' },
    hint: { en: 'This chooses where on the map you begin.', ar: 'هذا يحدد أين تبدأ على الخريطة.' },
    options: [
      { id: 'zero', label: { en: 'None. I am starting from zero', ar: 'لا شيء، أبدأ من الصفر' } },
      { id: 'some', label: { en: 'I tried a few lessons but could not build something alone', ar: 'جربت بعض الدروس لكن لا أستطيع بناء شيء وحدي' } },
      { id: 'basics', label: { en: 'I know variables, conditions, loops and functions', ar: 'أعرف المتغيرات والشروط والحلقات والدوال' } },
    ],
  },
  {
    id: 'time',
    text: { en: 'How much time can you give each week?', ar: 'كم من الوقت تستطيع تخصيصه كل أسبوع؟' },
    hint: { en: 'Be honest. A small, steady amount works better than a big plan you drop.', ar: 'كن صريحًا، فالقليل المستمر أفضل من خطة كبيرة تتركها.' },
    options: [
      { id: '3', label: { en: 'About 3 hours', ar: 'حوالي 3 ساعات' } },
      { id: '6', label: { en: 'About 6 hours', ar: 'حوالي 6 ساعات' } },
      { id: '12', label: { en: 'About 12 hours', ar: 'حوالي 12 ساعة' } },
      { id: '20', label: { en: '20 hours or more', ar: '20 ساعة أو أكثر' } },
    ],
  },
];

export type QuizAnswers = Record<string, string>;

export interface QuizMatch {
  career: CareerId;
  /** 0 to 100: points earned out of the most this career could earn. */
  percent: number;
}

export function scoreQuiz(answers: QuizAnswers): QuizMatch[] {
  const matches = careerIds.map((career) => {
    let earned = 0;
    let possible = 0;
    for (const question of quizQuestions) {
      const points = question.options.map((option) => option.weights?.[career] ?? 0);
      possible += Math.max(...points);
      earned += question.options.find((option) => option.id === answers[question.id])?.weights?.[career] ?? 0;
    }
    return { career, percent: Math.round((earned / possible) * 100) };
  });
  // sort() is stable, so ties keep the order of careerIds.
  return matches.sort((a, b) => b.percent - a.percent);
}
