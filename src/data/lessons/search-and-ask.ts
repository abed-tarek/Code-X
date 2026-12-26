import type { Lesson } from '../types';

export default {
  minutes: 14,
  intro: {
    en: 'Nobody remembers everything. Developers look things up many times a day, and the good ones are good at finding answers. This is a skill, and you can learn it like any other.',
    ar: 'لا أحد يتذكر كل شيء. يبحث المطورون مرات كثيرة كل يوم، والماهرون منهم ماهرون في إيجاد الإجابات. هذه مهارة يمكنك تعلمها مثل أي مهارة أخرى.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Search with the words of the answer', ar: 'ابحث بكلمات الإجابة' } },
    {
      type: 'text',
      text: { en: 'Imagine the page that would help you. Which words are on it? Search for those. Compare these two searches:', ar: 'تخيّل الصفحة التي ستساعدك. ما الكلمات المكتوبة فيها؟ ابحث عنها. قارن بين هذين البحثين:' },
    },
    {
      type: 'code',
      language: 'text',
      code: `why is my photo not working
html img not showing relative path`,
      caption: { en: 'The first describes a feeling. The second names the language, the tag, what you see and what you suspect.', ar: 'الأول يصف شعورًا. والثاني يذكر اللغة والوسم وما تراه وما تشك فيه.' },
    },
    {
      type: 'list',
      items: {
        en: [
          '**Name the technology**: `html`, `css`, `javascript`. The same word means different things in different languages.',
          '**Copy the error message**, but leave out your own file names and values. Nobody else has a file called `sara-page2.js`.',
          '**Search in English.** Far more has been written about programming in English. Simple words are enough.',
          '**Add `mdn`** when it is about HTML, CSS or JavaScript. MDN is the free reference that professionals use.',
        ],
        ar: [
          '**اذكر التقنية**: `html` أو `css` أو `javascript`. فالكلمة نفسها تعني أشياء مختلفة في لغات مختلفة.',
          '**انسخ رسالة الخطأ**، لكن احذف منها أسماء ملفاتك وقيمك. فلا أحد غيرك لديه ملف باسم `sara-page2.js`.',
          '**ابحث بالإنجليزية.** فما كُتب عن البرمجة بها أكثر بكثير. والكلمات البسيطة تكفي.',
          '**أضف `mdn`** إذا كان السؤال عن HTML أو CSS أو JavaScript. فهو المرجع المجاني الذي يستخدمه المحترفون.',
        ],
      },
    },
    { type: 'heading', text: { en: 'Can you trust the answer?', ar: 'هل يمكنك الوثوق بالإجابة؟' } },
    {
      type: 'list',
      items: {
        en: [
          '**Look at the date.** Web development changes. An answer from ten years ago may be right, but there is often an easier way now.',
          '**Prefer the source.** The official documentation is more reliable than a video or a blog about it.',
          '**Understand it before you paste it.** Type the code yourself and change something. If you can’t explain a line, look that line up.',
        ],
        ar: [
          '**انظر إلى التاريخ.** تطوير الويب يتغير. قد تكون إجابة عمرها عشر سنوات صحيحة، لكن توجد غالبًا طريقة أسهل الآن.',
          '**فضّل المصدر.** التوثيق الرسمي أوثق من مقطع فيديو أو مدونة تتحدث عنه.',
          '**افهم قبل أن تلصق.** اكتب الشيفرة بنفسك وغيّر فيها شيئًا. وإن لم تستطع شرح سطر فابحث عنه.',
        ],
      },
    },
    { type: 'heading', text: { en: 'Learning with an AI assistant', ar: 'التعلم بمساعدة الذكاء الاصطناعي' } },
    {
      type: 'text',
      text: {
        en: 'AI assistants are very good at explaining an error or showing an example. They can also be wrong, and they sound just as sure when they are. Ask for an explanation instead of the finished solution, then test what it says. If the assistant solves every exercise for you, the assistant gets the practice.',
        ar: 'أدوات الذكاء الاصطناعي ممتازة في شرح خطأ أو عرض مثال. لكنها قد تخطئ أيضًا وتبدو واثقة بالقدر نفسه. اطلب منها الشرح بدل الحل الجاهز، ثم اختبر ما تقوله. وإذا حلّت لك كل تمرين، فهي التي تتدرب لا أنت.',
      },
    },
    {
      type: 'note',
      text: {
        en: 'Never put passwords, secret keys or other people’s data into a question, whether you ask a person, a forum or an AI.',
        ar: 'لا تضع أبدًا كلمات مرور أو مفاتيح سرية أو بيانات أشخاص آخرين في سؤالك، سواء سألت شخصًا أو منتدى أو ذكاءً اصطناعيًا.',
      },
    },
    { type: 'heading', text: { en: 'Ask so that people can answer', ar: 'اسأل بحيث يستطيع الناس الإجابة' } },
    { type: 'text', text: { en: 'Sometimes you need a person. Here is the same question asked twice.', ar: 'أحيانًا تحتاج إلى إنسان. إليك السؤال نفسه بصياغتين.' } },
    { type: 'figure', figure: 'ask' },
    { type: 'text', text: { en: 'A good question has four parts:', ar: 'للسؤال الجيد أربعة أجزاء:' } },
    {
      type: 'list',
      items: {
        en: [
          '**The goal**: what you are trying to do.',
          '**What you expected and what happened instead**, with the exact error message as text.',
          '**The smallest piece of code** that still shows the problem.',
          '**What you have already tried**.',
        ],
        ar: [
          '**الهدف**: ما الذي تحاول فعله.',
          '**ما توقعته وما حدث بدلًا منه**، مع رسالة الخطأ نصًا كما هي.',
          '**أصغر جزء من الشيفرة** يُظهر المشكلة.',
          '**ما جرّبته حتى الآن**.',
        ],
      },
    },
    {
      type: 'text',
      text: {
        en: 'Something funny happens when you write a question like this: you often find the answer before you send it. Explaining the problem clearly is half the work. And when you do solve it, write the solution under your question. The next person will be grateful.',
        ar: 'يحدث شيء طريف حين تكتب سؤالًا بهذه الطريقة: كثيرًا ما تجد الإجابة قبل إرساله. فشرح المشكلة بوضوح نصف العمل. وحين تحلها اكتب الحل تحت سؤالك، فسيشكرك من يأتي بعدك.',
      },
    },
  ],
  exercise: {
    type: 'sort',
    right: { en: 'That question will get an answer.', ar: 'سؤال كهذا سيحصل على إجابة.' },
    task: { en: 'You are about to ask for help online with a page that shows an error. What belongs in your question?', ar: 'أنت على وشك طلب المساعدة على الإنترنت بشأن صفحة يظهر فيها خطأ. ما الذي يجب أن يكون في سؤالك؟' },
    groups: [
      { en: 'Put it in', ar: 'أضعه' },
      { en: 'Leave it out', ar: 'أتركه' },
    ],
    items: [
      { group: 0, text: { en: 'The error message, copied as text', ar: 'رسالة الخطأ منسوخة كنص' }, why: { en: 'People can read it, search for it and copy it. It is the best clue you have.', ar: 'يستطيع الناس قراءتها والبحث عنها ونسخها. وهي أفضل دليل لديك.' } },
      { group: 1, text: { en: '"URGENT!!! Please help fast"', ar: '«عاجل!!! ساعدوني بسرعة»' }, why: { en: 'It gives no information, and people help in their free time.', ar: 'لا يضيف أي معلومة، والناس يساعدون في وقت فراغهم.' } },
      { group: 0, text: { en: 'The five lines of code where it happens', ar: 'أسطر الشيفرة الخمسة التي يحدث فيها الخطأ' }, why: { en: 'Short code gets read, and it often shows the problem at once.', ar: 'الشيفرة القصيرة تُقرأ، وكثيرًا ما تكشف المشكلة فورًا.' } },
      { group: 1, text: { en: 'All 40 files of your project', ar: 'ملفات مشروعك الأربعون كلها' }, why: { en: 'Nobody will read them all. Finding the part that matters is your job.', ar: 'لن يقرأها أحد كلها. إيجاد الجزء المهم هو عملك أنت.' } },
      { group: 1, text: { en: 'The password for your account, so they can look', ar: 'كلمة مرور حسابك ليدخلوا ويروا بأنفسهم' }, why: { en: 'Never share a password, not even with someone friendly.', ar: 'لا تشارك كلمة المرور أبدًا، ولا حتى مع شخص لطيف.' } },
      { group: 0, text: { en: 'What you have already tried', ar: 'ما جرّبته حتى الآن' }, why: { en: 'It saves everyone time and shows that you did your part.', ar: 'يوفّر وقت الجميع ويُظهر أنك قمت بدورك.' } },
    ],
  },
  quiz: [
    {
      text: { en: 'Which search is most likely to help?', ar: 'أي بحث أقرب إلى مساعدتك؟' },
      options: [
        { text: { en: '`my button is weird help`', ar: '`my button is weird help`' }, why: { en: 'No page with an answer contains these words.', ar: 'لا توجد صفحة فيها الإجابة تحتوي على هذه الكلمات.' } },
        { text: { en: '`css center button in div`', ar: '`css center button in div`' }, correct: true, why: { en: 'Right. It names the language, the goal and the things involved.', ar: 'صحيح. يذكر اللغة والهدف والعناصر المعنية.' } },
        { text: { en: '`omar-shop.css line 14`', ar: '`omar-shop.css line 14`' }, why: { en: 'Only you have that file.', ar: 'لا أحد غيرك لديه هذا الملف.' } },
      ],
    },
    {
      text: { en: 'An AI assistant gives you code that works, but you don’t understand it. What is the best next step?', ar: 'أعطاك مساعد ذكي شيفرة تعمل لكنك لا تفهمها. ما أفضل خطوة تالية؟' },
      options: [
        { text: { en: 'Use it and move on', ar: 'أستخدمها وأتابع' }, why: { en: 'It works until something changes, and then you can’t fix it.', ar: 'ستعمل إلى أن يتغير شيء، وعندها لن تستطيع إصلاحها.' } },
        { text: { en: 'Never use AI again', ar: 'لا أستخدم الذكاء الاصطناعي أبدًا' }, why: { en: 'It is a useful tool. The question is how you use it.', ar: 'هو أداة مفيدة. المهم كيف تستخدمها.' } },
        { text: { en: 'Ask it to explain line by line, and try changes', ar: 'أطلب شرحها سطرًا سطرًا وأجرّب تغييرها' }, correct: true, why: { en: 'Right. Now the code belongs to you.', ar: 'صحيح. الآن أصبحت الشيفرة ملكك.' } },
      ],
    },
    {
      text: { en: 'Why should an error message be text and not a photo of your screen?', ar: 'لماذا يجب أن تكون رسالة الخطأ نصًا لا صورة لشاشتك؟' },
      options: [
        { text: { en: 'Text can be searched and copied', ar: 'لأن النص يمكن البحث عنه ونسخه' }, correct: true, why: { en: 'Right. It is also readable on a phone and by a screen reader.', ar: 'صحيح. كما يسهل على الهاتف وقارئ الشاشة قراءته.' } },
        { text: { en: 'Photos are not allowed on the internet', ar: 'لأن الصور ممنوعة على الإنترنت' }, why: { en: 'They are allowed. They are just harder to work with.', ar: 'هي مسموحة، لكن التعامل معها أصعب.' } },
        { text: { en: 'It looks more professional', ar: 'لأنه يبدو أكثر احترافًا' }, why: { en: 'Looks are not the reason. Think about what the helper wants to do with it.', ar: 'المظهر ليس السبب. فكّر فيما سيفعله بها من يساعدك.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Writing the perfect question',
      source: 'Jon Skeet',
      url: 'https://codeblog.jonskeet.uk/2010/08/29/writing-the-perfect-question/',
      note: { en: 'Advice from someone who has answered tens of thousands of questions. In English.', ar: 'نصائح من شخص أجاب عن عشرات الآلاف من الأسئلة. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
