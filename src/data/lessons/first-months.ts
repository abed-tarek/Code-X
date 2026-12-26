import type { Lesson } from '../types';

export default {
  minutes: 35,
  intro: {
    en: 'You got the job! Nobody expects you to know everything on Monday. They expect you to learn, to ask, and to say how things are going.',
    ar: 'حصلت على الوظيفة! لا أحد يتوقع أن تعرف كل شيء يوم الاثنين. يتوقعون أن تتعلم وتسأل وتخبرهم كيف تسير الأمور.',
  },
  blocks: [
    { type: 'heading', text: { en: 'The first week: look around', ar: 'الأسبوع الأول: انظر حولك' } },
    {
      type: 'list',
      items: {
        en: ['Get the project running on your computer. If the README is wrong somewhere, repair it. That is a fine first pull request.', 'Use the product like a customer.', 'Find out who knows what, and write it down.', 'Read a few merged pull requests. They show how the team really works.'],
        ar: ['شغّل المشروع على حاسوبك. إن كان في README خطأ فأصلحه، فهذا أول طلب دمج رائع.', 'استخدم المنتج كأنك زبون.', 'اعرف من يعرف ماذا واكتبه.', 'اقرأ بعض طلبات الدمج المكتملة، فهي تُظهر كيف يعمل الفريق فعلًا.'],
      },
    },
    { type: 'heading', text: { en: 'A large project is like a city', ar: 'المشروع الكبير مثل مدينة' } },
    { type: 'text', text: { en: 'Nobody knows every street. Start with one thing that you can see, such as a button. Search the code for its text, find the component, and follow what happens after the click. After a few such walks you know the main roads.', ar: 'لا أحد يعرف كل شارع. ابدأ بشيء تراه مثل زر. ابحث عن نصه في الشيفرة وجد المكوّن وتتبع ما يحدث بعد النقرة. بعد بضع جولات كهذه ستعرف الطرق الرئيسية.' } },
    { type: 'code', language: 'text', code: 'git grep "Save recipe"          where is this text?\ngit log --oneline SaveButton.tsx   how did this file grow?\ngit blame SaveButton.tsx           who can I ask about this line?' },
    { type: 'heading', text: { en: 'Ask so that people like to answer', ar: 'اسأل بحيث يحب الناس أن يجيبوا' } },
    { type: 'text', text: { en: 'Try it yourself first, but not all day. Many teams use about **30 minutes** as a rule. Then ask, with what you want, what you tried and what happened. Write down the answer, so that you ask only once.', ar: 'جرّب بنفسك أولًا لكن ليس طوال اليوم. تعتمد فرق كثيرة نحو **30 دقيقة** كقاعدة. ثم اسأل واذكر ما تريده وما جربته وما حدث. واكتب الجواب حتى تسأل مرة واحدة فقط.' } },
    { type: 'code', language: 'text', code: 'I want to run the tests for the shop. They stop with\n"Cannot find module \'config\'". I ran npm install again\nand compared my Node version with the README.\nDo I need another file?' },
    { type: 'heading', text: { en: 'Small steps, and tell people early', ar: 'خطوات صغيرة، وأخبر الناس مبكرًا' } },
    { type: 'text', text: { en: 'Before you begin, say in your own words what the task is. Send small pull requests, because they are read sooner. And if you see that it will take longer, say so **on that day**, not on the last one. Then others can still plan.', ar: 'قبل أن تبدأ قل بكلماتك ما المهمة. أرسل طلبات دمج صغيرة لأنها تُقرأ أسرع. وإذا رأيت أن الأمر سيطول فقل ذلك **في اليوم نفسه** لا في اليوم الأخير، ليستطيع الآخرون التخطيط.' } },
    { type: 'heading', text: { en: 'Comments on your code are not about you', ar: 'التعليقات على شيفرتك ليست عنك' } },
    { type: 'text', text: { en: 'Your first pull requests will get many comments. That is how you learn the habits of the team. Fix what is clear, and ask where you don’t understand the reason. After a while, the same comments stop coming.', ar: 'ستحصل طلبات الدمج الأولى على تعليقات كثيرة. هكذا تتعلم عادات الفريق. أصلح الواضح منها واسأل حيث لا تفهم السبب. وبعد فترة ستتوقف التعليقات نفسها.' } },
    { type: 'heading', text: { en: 'When you break something', ar: 'حين تعطل شيئًا' } },
    { type: 'text', text: { en: 'Everybody does at some point. Say it at once: what happened, what it affects, and what you are doing now. Usually the last change can be taken back in a minute. Later, the team asks how to make this mistake impossible, not whose fault it was.', ar: 'يحدث هذا للجميع يومًا ما. قل ذلك فورًا: ماذا حدث وما الذي يتأثر وماذا تفعل الآن. وغالبًا يمكن التراجع عن آخر تغيير في دقيقة. ثم يسأل الفريق كيف نجعل هذا الخطأ مستحيلًا، لا من المخطئ.' } },
    { type: 'note', text: { en: 'Keep a file with what you finished, what you learned, and kind words you got. It helps on bad days, and when you talk about your salary.', ar: 'احتفظ بملف فيه ما أنجزته وما تعلمته والكلمات الطيبة التي سمعتها. يفيدك في الأيام السيئة وحين تتحدث عن راتبك.' } },
  ],
  exercise: {
    type: 'sort',
    task: { en: 'It is your second week. For each situation, decide: ask right now, or try it yourself first?', ar: 'أنت في أسبوعك الثاني. قرر في كل موقف: تسأل الآن أم تجرب بنفسك أولًا؟' },
    right: { en: 'That is how a colleague works whom everybody trusts.', ar: 'هكذا يعمل زميل يثق به الجميع.' },
    groups: [
      { en: 'Ask now', ar: 'أسأل الآن' },
      { en: 'Try it first', ar: 'أجرب أولًا' },
    ],
    items: [
      { text: { en: 'You forgot how `filter` works.', ar: 'نسيت كيف تعمل filter.' }, group: 1, why: { en: 'The documentation tells you in a minute.', ar: 'يخبرك التوثيق في دقيقة.' } },
      { text: { en: 'You are about to run a command that deletes data on the real server, and you aren’t sure.', ar: 'أنت على وشك تشغيل أمر يحذف بيانات على الخادم الحقيقي ولست متأكدًا.' }, group: 0, why: { en: 'What can’t be taken back is never the place to experiment.', ar: 'ما لا يمكن التراجع عنه ليس مكانًا للتجربة أبدًا.' } },
      { text: { en: 'A test fails, and you haven’t read the message yet.', ar: 'فشل اختبار ولم تقرأ الرسالة بعد.' }, group: 1, why: { en: 'Read it first. It often names the file and the line.', ar: 'اقرأها أولًا. كثيرًا ما تذكر الملف والسطر.' } },
      { text: { en: 'The task can be understood in two ways, and they lead to different pages.', ar: 'يمكن فهم المهمة بطريقتين تؤديان إلى صفحتين مختلفتين.' }, group: 0, why: { en: 'One short question saves days of work on the wrong page.', ar: 'سؤال قصير واحد يوفر أيامًا من العمل على الصفحة الخطأ.' } },
      { text: { en: 'You have been stuck for an hour, and three ideas didn’t work.', ar: 'أنت عالق منذ ساعة ولم تنجح ثلاث أفكار.' }, group: 0, why: { en: 'You did your part. Tell them the three ideas as well.', ar: 'فعلت ما عليك. اذكر لهم الأفكار الثلاث أيضًا.' } },
      { text: { en: 'The project doesn’t start, and the README has a part called "Problems".', ar: 'لا يعمل المشروع وفي README جزء اسمه «مشكلات».' }, group: 1, why: { en: 'Somebody wrote it for exactly this moment.', ar: 'كتبه شخص ما لهذه اللحظة تحديدًا.' } },
      { text: { en: 'You notice on Tuesday that you won’t finish by Thursday.', ar: 'تلاحظ يوم الثلاثاء أنك لن تنتهي يوم الخميس.' }, group: 0, why: { en: 'On Tuesday there is still time to make the task smaller, or to get help.', ar: 'ما زال هناك وقت يوم الثلاثاء لتصغير المهمة أو طلب المساعدة.' } },
      { text: { en: 'You wonder which component draws the menu.', ar: 'تتساءل أي مكوّن يرسم القائمة.' }, group: 1, why: { en: 'Search the code for a word from the menu. You get to know the project on the way.', ar: 'ابحث في الشيفرة عن كلمة من القائمة، وستتعرف على المشروع في الطريق.' } },
    ],
  },
  quiz: [
    {
      text: { en: 'Your change broke the login for everybody. What do you do first?', ar: 'عطّل تغييرك تسجيل الدخول للجميع. ماذا تفعل أولًا؟' },
      options: [
        { text: { en: 'Quietly look for the mistake', ar: 'أبحث عن الخطأ بهدوء' }, why: { en: 'Meanwhile nobody can sign in, and others search too.', ar: 'في هذه الأثناء لا يستطيع أحد الدخول ويبحث الآخرون أيضًا.' } },
        { text: { en: 'Tell the team and take the change back', ar: 'أخبر الفريق وأتراجع عن التغيير' }, correct: true, why: { en: 'Right. First make it work again, then find the cause.', ar: 'صحيح. أعده إلى العمل أولًا ثم ابحث عن السبب.' } },
        { text: { en: 'Wait and see whether somebody notices', ar: 'أنتظر لأرى إن كان أحد سيلاحظ' }, why: { en: 'They will. And then they will ask since when you knew.', ar: 'سيلاحظون. ثم يسألون منذ متى تعرف.' } },
      ],
    },
    {
      text: { en: 'Your pull request got 14 comments. What does that mean?', ar: 'حصل طلب الدمج على 14 تعليقًا. ماذا يعني ذلك؟' },
      options: [
        { text: { en: 'Somebody took time to help you learn the habits of the team', ar: 'خصص شخص وقتًا ليساعدك على تعلم عادات الفريق' }, correct: true, why: { en: 'Right. Go through them one by one.', ar: 'صحيح. تناولها واحدًا بعد الآخر.' } },
        { text: { en: 'You are in the wrong job', ar: 'أنا في الوظيفة الخطأ' }, why: { en: 'Experienced people get comments too.', ar: 'يحصل أصحاب الخبرة على تعليقات أيضًا.' } },
        { text: { en: 'You have to defend every line', ar: 'عليّ الدفاع عن كل سطر' }, why: { en: 'Explain where you had a reason. For the rest, take the advice.', ar: 'اشرح حيث كان لديك سبب، وخذ بالنصيحة في الباقي.' } },
      ],
    },
    {
      text: { en: 'What do you do with the answer to a question?', ar: 'ماذا تفعل بجواب سؤالك؟' },
      options: [
        { text: { en: 'Remember it, hopefully', ar: 'أتذكره كما آمل' }, why: { en: 'There is a lot to remember in the first weeks.', ar: 'هناك الكثير لتتذكره في الأسابيع الأولى.' } },
        { text: { en: 'Write it down, and put it in the README if it helps others', ar: 'أكتبه وأضيفه إلى README إذا كان يفيد غيري' }, correct: true, why: { en: 'Right. The next new person will thank you.', ar: 'صحيح. سيشكرك الموظف الجديد التالي.' } },
        { text: { en: 'Ask somebody else as well, to compare', ar: 'أسأل شخصًا آخر أيضًا للمقارنة' }, why: { en: 'That costs two people time. Do it only if something seems wrong.', ar: 'هذا يكلف شخصين وقتًا. افعله فقط إن بدا شيء خاطئًا.' } },
      ],
    },
  ],
  reading: [
    { title: 'How to ask good questions', source: 'Julia Evans', url: 'https://jvns.ca/blog/good-questions/', note: { en: 'Short, friendly and full of examples. In English.', ar: 'قصير وودود ومليء بالأمثلة. بالإنجليزية.' } },
    { title: 'Code Review Developer Guide', source: 'Google', url: 'https://google.github.io/eng-practices/review/', note: { en: 'How a large company reviews code, for both sides. In English.', ar: 'كيف تراجع شركة كبيرة الشيفرة، من وجهة نظر الطرفين. بالإنجليزية.' } },
  ],
} satisfies Lesson;
