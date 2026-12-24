import type { Lesson } from '../types';

export default {
  minutes: 12,
  intro: {
    en: 'Almost nobody builds software alone. In this lesson you will follow one small feature through a team, and see where your own career fits in.',
    ar: 'لا أحد تقريبًا يبني البرامج وحده. في هذا الدرس ستتبع ميزة صغيرة واحدة داخل الفريق، وترى أين يقع مسارك أنت.',
  },
  blocks: [
    { type: 'heading', text: { en: 'One button, many people', ar: 'زر واحد وأشخاص كثيرون' } },
    {
      type: 'text',
      text: {
        en: 'Picture an app full of recipes. People keep asking for one thing: a button that saves a recipe for later. It sounds like ten minutes of work. Choose each member of the team and see what they think about.',
        ar: 'تخيّل تطبيقًا مليئًا بالوصفات. يطلب الناس شيئًا واحدًا باستمرار: زرًا يحفظ الوصفة لوقت لاحق. يبدو كعمل عشر دقائق. اختر كل عضو في الفريق وانظر فيمَ يفكر.',
      },
    },
    { type: 'figure', figure: 'team' },
    {
      type: 'text',
      text: {
        en: 'Nobody in the list is more important than the others. If one question is never asked, users feel it: a button they can’t find, or saved recipes that vanish.',
        ar: 'لا أحد في القائمة أهم من غيره. وإذا لم يُطرح أحد هذه الأسئلة فسيشعر المستخدمون بذلك: زر لا يجدونه، أو وصفات محفوظة تختفي.',
      },
    },
    { type: 'heading', text: { en: 'Titles change from place to place', ar: 'المسميات تختلف من مكان إلى آخر' } },
    {
      type: 'list',
      items: {
        en: [
          'In a small company, one person often does several of these jobs. Someone who does both frontend and backend is called a **full-stack developer**.',
          'In a large company, a job can be split further, and there are specialists for security, data, mobile apps and more.',
          'A **freelancer** works for different clients, and also handles prices, contracts and deadlines.',
        ],
        ar: [
          'في الشركة الصغيرة يقوم الشخص الواحد غالبًا بعدة أدوار. ومن يعمل على الواجهة والخلفية معًا يسمى **full-stack developer**.',
          'في الشركة الكبيرة قد يُقسَم الدور أكثر، ويوجد متخصصون في الأمن والبيانات وتطبيقات الهاتف وغيرها.',
          '**المستقل** (freelancer) يعمل مع عملاء مختلفين، ويتولى أيضًا الأسعار والعقود والمواعيد.',
        ],
      },
    },
    { type: 'heading', text: { en: 'What a developer’s day is like', ar: 'كيف يبدو يوم المطور' } },
    {
      type: 'text',
      text: {
        en: 'Films show developers typing at great speed. Real days have a lot of reading, thinking and talking. You read code that others wrote, ask what a request really means, write a small change, and check that nothing else broke.',
        ar: 'تُظهر الأفلام المطورين يكتبون بسرعة خارقة. أما الأيام الحقيقية ففيها كثير من القراءة والتفكير والحديث. تقرأ شيفرة كتبها غيرك، وتسأل عن المقصود الحقيقي من الطلب، وتكتب تغييرًا صغيرًا، وتتأكد من أن شيئًا آخر لم يتعطل.',
      },
    },
    {
      type: 'text',
      text: {
        en: 'Before a change is released, a teammate usually reads it. This is called **code review**. It isn’t an exam. It is how teams catch mistakes early and learn from each other, and even very experienced developers have their work reviewed.',
        ar: 'قبل إطلاق أي تغيير يقرؤه زميل في العادة. يسمى هذا **مراجعة الشيفرة** (code review). هي ليست امتحانًا، بل طريقة تكتشف بها الفرق الأخطاء مبكرًا ويتعلم أفرادها من بعضهم. وحتى أصحاب الخبرة الطويلة يراجع غيرهم عملهم.',
      },
    },
    {
      type: 'note',
      text: {
        en: 'Clear writing and good questions are part of the job in every one of these roles. You will practice both on this map, starting with the next stage.',
        ar: 'الكتابة الواضحة والأسئلة الجيدة جزء من العمل في كل هذه الأدوار. ستتدرب على الاثنين في هذه الخريطة، بدءًا من المرحلة التالية.',
      },
    },
    { type: 'heading', text: { en: 'Where you fit in', ar: 'أين مكانك' } },
    {
      type: 'text',
      text: {
        en: 'You don’t have to decide today. The beginner stages are the same for every career, and people change direction all the time. For now, just remember which question in the team interested you most. It is a good hint.',
        ar: 'لست مضطرًا إلى القرار اليوم. مراحل المبتدئين واحدة لكل المسارات، والناس يغيّرون اتجاههم دائمًا. تذكّر الآن فقط أي سؤال من أسئلة الفريق أثار اهتمامك أكثر، فهو تلميح جيد.',
      },
    },
  ],
  exercise: {
    type: 'order',
    task: { en: 'Put the life of the save button in order, from an idea to a feature people use.', ar: 'رتّب رحلة زر الحفظ من فكرة إلى ميزة يستخدمها الناس.' },
    steps: [
      { en: 'Users say they keep losing recipes they liked', ar: 'يقول المستخدمون إنهم يفقدون وصفات أعجبتهم' },
      { en: 'The team agrees on the goal: saving a recipe for later', ar: 'يتفق الفريق على الهدف: حفظ الوصفة لوقت لاحق' },
      { en: 'The designer draws the button and tests the drawing', ar: 'يرسم المصمم الزر ويختبر الرسم' },
      { en: 'The developers build it from the drawing', ar: 'يبنيه المطورون حسب الرسم' },
      { en: 'A teammate reviews the code, and the finished button is tested', ar: 'يراجع زميل الشيفرة ويُختبر الزر بعد اكتماله' },
      { en: 'It is released to everyone', ar: 'يُطلق للجميع' },
      { en: 'The team checks whether people really use it', ar: 'يتحقق الفريق من أن الناس يستخدمونه فعلًا' },
    ],
  },
  quiz: [
    {
      text: { en: 'Saved recipes must still be there when you open the app on another phone. Whose work makes that possible?', ar: 'يجب أن تبقى الوصفات المحفوظة موجودة حين تفتح التطبيق على هاتف آخر. عمل من يجعل ذلك ممكنًا؟' },
      options: [
        { text: { en: 'The designer', ar: 'المصمم' }, why: { en: 'The designer decides how it looks and feels, not where the data is kept.', ar: 'المصمم يقرر الشكل وطريقة الاستخدام، لا مكان حفظ البيانات.' } },
        { text: { en: 'The backend developer', ar: 'مطور خلفية المواقع' }, correct: true, why: { en: 'Right. The recipes are stored on a server that every phone can reach.', ar: 'صحيح. الوصفات مخزنة على خادم يستطيع كل هاتف الوصول إليه.' } },
        { text: { en: 'The tester', ar: 'مختبر البرمجيات' }, why: { en: 'The tester checks that it works, but doesn’t build it.', ar: 'المختبر يتأكد من أنه يعمل لكنه لا يبنيه.' } },
      ],
    },
    {
      text: { en: 'What is code review for?', ar: 'ما فائدة مراجعة الشيفرة؟' },
      options: [
        { text: { en: 'Catching mistakes early and learning from each other', ar: 'اكتشاف الأخطاء مبكرًا والتعلم من بعضنا' }, correct: true, why: { en: 'Right. That is why everyone’s work is reviewed.', ar: 'صحيح. لذلك يُراجَع عمل الجميع.' } },
        { text: { en: 'Giving developers a grade', ar: 'إعطاء المطورين درجات' }, why: { en: 'The review is about the code, not the person.', ar: 'المراجعة تخص الشيفرة لا الشخص.' } },
        { text: { en: 'Making the app faster', ar: 'جعل التطبيق أسرع' }, why: { en: 'A reviewer may suggest that, but it isn’t the main purpose.', ar: 'قد يقترح المراجع ذلك، لكنه ليس الهدف الأساسي.' } },
      ],
    },
    {
      text: { en: 'What does a full-stack developer do?', ar: 'ماذا يفعل الـ full-stack developer؟' },
      options: [
        { text: { en: 'Manages the whole company', ar: 'يدير الشركة كلها' }, why: { en: 'It is a developer role, not a manager role.', ar: 'هو دور مطور وليس دور مدير.' } },
        { text: { en: 'Only fixes bugs', ar: 'يصلح الأخطاء فقط' }, why: { en: 'Every developer fixes bugs, and builds things too.', ar: 'كل مطور يصلح الأخطاء ويبني أشياء أيضًا.' } },
        { text: { en: 'Works on both frontend and backend', ar: 'يعمل على الواجهة والخلفية معًا' }, correct: true, why: { en: 'Right. The "stack" is all the layers of an app.', ar: 'صحيح. كلمة stack تعني كل طبقات التطبيق.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Workflows and processes',
      source: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Soft_skills/Workflows_and_processes',
      note: { en: 'More about how teams plan and build together. In English.', ar: 'المزيد عن كيف تخطط الفرق وتبني معًا. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
