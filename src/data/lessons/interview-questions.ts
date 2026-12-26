import type { Lesson } from '../types';

export default {
  minutes: 45,
  intro: {
    en: 'An interview is a conversation about work. You can’t learn all questions by heart, but you can practise explaining what you already know. Do it out loud. In your head, every answer sounds perfect.',
    ar: 'المقابلة حديث عن العمل. لا يمكنك حفظ كل الأسئلة، لكنك تستطيع التدرب على شرح ما تعرفه أصلًا. افعل ذلك بصوت مسموع، ففي رأسك تبدو كل إجابة مثالية.',
  },
  blocks: [
    { type: 'heading', text: { en: 'What usually happens', ar: 'ما يحدث عادة' } },
    {
      type: 'list',
      items: {
        en: ['**A short call.** Who are you, what are you looking for, when can you start?', '**A technical talk.** Questions about the web, about JavaScript and about your projects.', '**A task**, at home or together. That is the next lesson.', '**Meeting the team.** Would you like to work with each other?'],
        ar: ['**مكالمة قصيرة.** من أنت وعمّ تبحث ومتى تستطيع البدء؟', '**حديث تقني.** أسئلة عن الويب وJavaScript ومشاريعك.', '**مهمة** في البيت أو معًا. وهي موضوع الدرس التالي.', '**لقاء الفريق.** هل تودون العمل معًا؟'],
      },
    },
    { type: 'text', text: { en: 'Not every company does all of it. Ask early what is planned. That is a normal question.', ar: 'لا تفعل كل شركة كل ذلك. اسأل مبكرًا عما هو مخطط، فهذا سؤال عادي.' } },
    { type: 'heading', text: { en: 'A good answer has three parts', ar: 'للإجابة الجيدة ثلاثة أجزاء' } },
    {
      type: 'list',
      items: {
        en: ['**The short answer** in one sentence.', '**An example**, best from one of your projects.', '**When it matters**, or what the catch is.'],
        ar: ['**الجواب القصير** في جملة واحدة.', '**مثال**، والأفضل من أحد مشاريعك.', '**متى يهم ذلك** أو ما عيبه.'],
      },
    },
    { type: 'code', language: 'text', code: '"What does async do?"\n\nAnswer:   It lets me wait for something without blocking the page.\nExample:  In my weather app I wait for the server with await,\n          and people can still scroll.\nCatch:    It can fail, so I put it in try and catch.', caption: { en: 'That takes 20 seconds. Then stop, and let them ask more.', ar: 'يستغرق ذلك 20 ثانية. ثم توقف ودعهم يسألون المزيد.' } },
    { type: 'heading', text: { en: 'Stories about you', ar: 'قصص عنك' } },
    { type: 'text', text: { en: 'For "Tell me about a time when…" you need a story. Tell it in four steps: the **situation**, your **task**, what **you did**, and how it **ended**. Prepare three: a hard bug, a disagreement, and something that went wrong. School and hobby projects count.', ar: 'لسؤال «حدثني عن مرة…» تحتاج إلى قصة. احكها في أربع خطوات: **الموقف** ثم **مهمتك** ثم **ما فعلته أنت** ثم **كيف انتهى الأمر**. حضّر ثلاثًا: خطأ برمجي صعب، وخلاف، وشيء فشل. ومشاريع الدراسة والهواية تُحسب.' } },
    { type: 'heading', text: { en: 'If you don’t know', ar: 'إذا كنت لا تعرف' } },
    { type: 'text', text: { en: 'It will happen, and it is not the end. Say what you do know, how you would find out, and then guess openly: "I haven’t used that. From the name I would expect… Is that right?" Making something up is much worse.', ar: 'سيحدث ذلك وليس نهاية الأمر. قل ما تعرفه وكيف ستكتشف الباقي ثم خمّن بصراحة: «لم أستخدم هذا. من الاسم أتوقع أن… هل هذا صحيح؟» أما اختلاق جواب فأسوأ بكثير.' } },
    { type: 'heading', text: { en: 'They are applying to you, too', ar: 'هم أيضًا يتقدمون إليك' } },
    { type: 'text', text: { en: 'At the end you will hear: "Do you have questions?" Have some ready. The answers tell you whether you will learn something there.', ar: 'في النهاية ستسمع: «هل لديك أسئلة؟» جهّز بعضها، فالأجوبة تخبرك إن كنت ستتعلم شيئًا هناك.' } },
    { type: 'note', text: { en: 'A "no" often has reasons that have nothing to do with you. Ask politely for one thing you could do better, write down the questions you couldn’t answer, and go to the next one.', ar: 'كثيرًا ما تكون للرفض أسباب لا علاقة لها بك. اسأل بأدب عن شيء واحد يمكنك تحسينه، واكتب الأسئلة التي لم تعرف جوابها، ثم انتقل إلى المقابلة التالية.' } },
  ],
  exercise: {
    type: 'interview',
    task: { en: 'Answer each question out loud, as if somebody were sitting across from you. Then compare honestly.', ar: 'أجب عن كل سؤال بصوت مسموع كأن شخصًا يجلس أمامك. ثم قارن بصدق.' },
    questions: [
      {
        ask: { en: 'Tell me something about yourself.', ar: 'حدثني عن نفسك.' },
        points: { en: ['Who I am now, in one sentence', 'Something I have built', 'Why I am interested in this job'], ar: ['من أنا الآن في جملة واحدة', 'شيء بنيته', 'لماذا تهمني هذه الوظيفة'] },
        answer: { en: '"I study computer science, and for a year I have been building web pages. Last month I finished an app that finds recipes for what is left in the fridge. I like that people see my work right away, and your team builds exactly this kind of app."', ar: '«أدرس علوم الحاسوب وأبني صفحات ويب منذ سنة. أنهيت الشهر الماضي تطبيقًا يجد وصفات لما تبقى في الثلاجة. أحب أن يرى الناس عملي فورًا، وفريقكم يبني هذا النوع من التطبيقات تحديدًا.»' },
      },
      {
        ask: { en: 'What happens after I type an address and press Enter?', ar: 'ماذا يحدث بعد أن أكتب عنوانًا وأضغط Enter؟' },
        points: { en: ['DNS turns the name into a number', 'The browser sends a request, and the server answers', 'The HTML asks for more: CSS, JavaScript, pictures', 'The browser builds the page from it'], ar: ['يحوّل DNS الاسم إلى رقم', 'يرسل المتصفح طلبًا ويرد الخادم', 'يطلب HTML المزيد: CSS وJavaScript وصورًا', 'يبني المتصفح الصفحة منها'] },
        answer: { en: '"The browser asks DNS for the number behind the name and sends a request to that server. It gets HTML back, finds links to CSS, scripts and pictures in it, loads those too, and draws the page. If it is slow, I would look at the Network tab to see which part takes so long."', ar: '«يسأل المتصفح DNS عن الرقم خلف الاسم ويرسل طلبًا إلى ذلك الخادم. يحصل على HTML ويجد فيها روابط إلى CSS والسكربتات والصور فيحمّلها أيضًا ثم يرسم الصفحة. وإن كان بطيئًا نظرت في تبويب Network لأرى أي جزء يستغرق الوقت.»' },
      },
      {
        ask: { en: 'When do you use flexbox, and when grid?', ar: 'متى تستخدم flexbox ومتى grid؟' },
        points: { en: ['Flexbox for one direction, a row or a column', 'Grid for rows and columns together', 'An example of each', 'They can be used together'], ar: ['Flexbox لاتجاه واحد، صف أو عمود', 'Grid للصفوف والأعمدة معًا', 'مثال على كل منهما', 'يمكن استخدامهما معًا'] },
        answer: { en: '"Flexbox when things stand in one line, like the links in a menu. Grid when I need rows and columns that fit each other, like product cards. In my shop the page is a grid, and the inside of each card is a flexbox."', ar: '«أستخدم flexbox حين تقف الأشياء في خط واحد مثل روابط القائمة. وgrid حين أحتاج إلى صفوف وأعمدة متناسقة مثل بطاقات المنتجات. في متجري الصفحة grid وداخل كل بطاقة flexbox.»' },
      },
      {
        ask: { en: 'Why should a button be a `<button>` and not a `<div>`?', ar: 'لماذا يجب أن يكون الزر `<button>` لا `<div>`؟' },
        points: { en: ['The keyboard reaches it with Tab', 'Enter and Space work', 'A screen reader says that it is a button'], ar: ['تصل إليه لوحة المفاتيح بـ Tab', 'يعمل Enter ومفتاح المسافة', 'يقول قارئ الشاشة إنه زر'] },
        answer: { en: '"Because a div is only a box. People who use the keyboard can’t get to it, and a screen reader doesn’t say that it can be pressed. A real button brings all of that along, so it is even less work."', ar: '«لأن div مجرد صندوق. من يستخدم لوحة المفاتيح لا يصل إليه، ولا يقول قارئ الشاشة إنه قابل للضغط. الزر الحقيقي يأتي بكل ذلك، فهو عمل أقل أيضًا.»' },
      },
      {
        ask: { en: 'What is a promise in JavaScript?', ar: 'ما هو promise في JavaScript؟' },
        points: { en: ['A value that comes later', 'It can also fail', '`await` waits for it, and the page keeps working', 'An example, such as `fetch`'], ar: ['قيمة ستأتي لاحقًا', 'قد تفشل أيضًا', '`await` تنتظرها وتظل الصفحة تعمل', 'مثال مثل `fetch`'] },
        answer: { en: '"An object for a result that isn’t there yet. fetch gives me one: it either ends with a response or fails. I use await to wait for it, and try and catch in case the connection breaks. The page doesn’t freeze in the meantime."', ar: '«كائن لنتيجة لم تصل بعد. تعطيني fetch واحدًا: إما أن ينتهي باستجابة أو يفشل. أنتظره بـ await وأستخدم try وcatch تحسبًا لانقطاع الاتصال. ولا تتجمد الصفحة في هذه الأثناء.»' },
      },
      {
        ask: { en: 'What is the difference between props and state in React?', ar: 'ما الفرق بين props وstate في React؟' },
        points: { en: ['Props come from the parent', 'State belongs to the component itself', 'When state changes, React draws again', 'A component doesn’t change its props'], ar: ['تأتي props من الأب', 'تخص state المكوّن نفسه', 'عندما تتغير state يرسم React من جديد', 'لا يغيّر المكوّن props الخاصة به'] },
        answer: { en: '"Props are what a component is given, like the product for a card. State is what it remembers, like whether the menu is open. If a card has to change something in its parent, it calls a function that it got as a prop."', ar: '«props هي ما يُعطى للمكوّن مثل المنتج لبطاقة. وstate هي ما يتذكره مثل هل القائمة مفتوحة. وإذا أرادت البطاقة تغيير شيء في أبيها استدعت دالة وصلتها كـ prop.»' },
      },
      {
        ask: { en: 'Tell me about a bug that was hard to find.', ar: 'حدثني عن خطأ برمجي كان العثور عليه صعبًا.' },
        points: { en: ['What went wrong, and for whom', 'How I searched, step by step', 'What the cause was', 'What I do differently since then'], ar: ['ما الذي تعطل ولمن', 'كيف بحثت خطوة بخطوة', 'ما السبب', 'ما الذي أفعله بشكل مختلف منذ ذلك الحين'] },
        answer: { en: '"My weather app showed the wrong day, but only for my cousin in Canada. I set my computer to his time zone and saw it too. I had treated the date as if everybody lived in Cairo. I repaired it and wrote a test with three time zones, so it can’t come back."', ar: '«كان تطبيق الطقس يعرض يومًا خاطئًا، لكن عند ابن عمي في كندا فقط. ضبطت حاسوبي على منطقته الزمنية فرأيت الخطأ. كنت أتعامل مع التاريخ كأن الجميع يعيشون في القاهرة. أصلحته وكتبت اختبارًا بثلاث مناطق زمنية حتى لا يعود.»' },
      },
      {
        ask: { en: 'Do you have any questions for us?', ar: 'هل لديك أسئلة لنا؟' },
        points: { en: ['Who would help me in the first weeks?', 'How does a change get from an idea to the users?', 'What would I work on first?'], ar: ['من سيساعدني في الأسابيع الأولى؟', 'كيف يصل تغيير من فكرة إلى المستخدمين؟', 'على ماذا سأعمل أولًا؟'] },
        answer: { en: '"Yes. Who could I ask when I get stuck? And how do you review code here?" Also ask when you will hear from them. "No questions" sounds as if you didn’t care.', ar: '«نعم. من أستطيع أن أسأل حين أتعثر؟ وكيف تراجعون الشيفرة هنا؟» واسأل أيضًا متى سيردون عليك. أما «لا أسئلة» فتبدو كأن الأمر لا يهمك.' },
      },
    ],
  },
  quiz: [
    {
      text: { en: 'You are asked about a tool you have never used. What do you say?', ar: 'سُئلت عن أداة لم تستخدمها قط. ماذا تقول؟' },
      options: [
        { text: { en: '"I know it well"', ar: '«أعرفها جيدًا»' }, why: { en: 'The next question will show that it isn’t true.', ar: 'سيُظهر السؤال التالي أن هذا غير صحيح.' } },
        { text: { en: '"I haven’t used it. I know something similar, and I would read the documentation first"', ar: '«لم أستخدمها. أعرف شيئًا مشابهًا وسأقرأ التوثيق أولًا»' }, correct: true, why: { en: 'Right. Honest, and it shows how you learn.', ar: 'صحيح. صادق ويُظهر كيف تتعلم.' } },
        { text: { en: 'Nothing, and wait for the next question', ar: 'لا شيء وأنتظر السؤال التالي' }, why: { en: 'Then they learn nothing about you.', ar: 'عندها لا يعرفون عنك شيئًا.' } },
      ],
    },
    {
      text: { en: 'How long should an answer to a technical question be at first?', ar: 'كم يجب أن تطول الإجابة عن سؤال تقني في البداية؟' },
      options: [
        { text: { en: 'One word', ar: 'كلمة واحدة' }, why: { en: 'It may be right, but it doesn’t show that you understand it.', ar: 'قد تكون صحيحة لكنها لا تُظهر أنك تفهم.' } },
        { text: { en: 'Ten minutes, with everything you know', ar: 'عشر دقائق بكل ما أعرف' }, why: { en: 'They have more questions, and will get lost.', ar: 'لديهم أسئلة أخرى وسيضيعون.' } },
        { text: { en: 'A few sentences: the answer, an example, a catch', ar: 'بضع جمل: الجواب ومثال وعيب' }, correct: true, why: { en: 'Right. If they want more, they will ask.', ar: 'صحيح. وإن أرادوا المزيد سألوا.' } },
      ],
    },
    {
      text: { en: 'Which question is good to ask them?', ar: 'أي سؤال من الجيد أن تطرحه عليهم؟' },
      options: [
        { text: { en: '"How do you help new people get started?"', ar: '«كيف تساعدون الجدد على البدء؟»' }, correct: true, why: { en: 'Right. The answer matters a lot in your first job.', ar: 'صحيح. الجواب مهم جدًا في وظيفتك الأولى.' } },
        { text: { en: '"What does your company do?"', ar: '«ماذا تعمل شركتكم؟»' }, why: { en: 'You can find that out before. Look at their page and use their product.', ar: 'يمكنك معرفة ذلك مسبقًا. انظر إلى صفحتهم واستخدم منتجهم.' } },
        { text: { en: 'None, that would be rude', ar: 'لا سؤال، فذلك غير مهذب' }, why: { en: 'It is expected, and it helps you decide.', ar: 'هذا متوقع ويساعدك على أن تقرر.' } },
      ],
    },
  ],
  reading: [
    { title: 'Tech Interview Handbook', source: 'Yangshun Tay', url: 'https://www.techinterviewhandbook.org/', note: { en: 'Free and complete, from the CV to the offer. In English.', ar: 'دليل مجاني وشامل من السيرة إلى العرض. بالإنجليزية.' } },
    { title: 'Front End Interview Handbook', source: 'GreatFrontEnd', url: 'https://www.frontendinterviewhandbook.com/', note: { en: 'Many questions about HTML, CSS and JavaScript with answers. In English.', ar: 'أسئلة كثيرة عن HTML وCSS وJavaScript مع أجوبة. بالإنجليزية.' } },
  ],
} satisfies Lesson;
