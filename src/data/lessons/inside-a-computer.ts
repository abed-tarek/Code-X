import type { Lesson } from '../types';

export default {
  minutes: 14,
  intro: {
    en: 'A phone, a laptop and a server look different, but inside they share the same three main parts. Knowing them explains why programs are fast or slow, and why unsaved work disappears.',
    ar: 'الهاتف والحاسوب المحمول والخادم تبدو مختلفة، لكنها تشترك من الداخل في ثلاثة أجزاء رئيسية. معرفتها تفسّر لماذا تكون البرامج سريعة أو بطيئة، ولماذا يضيع العمل غير المحفوظ.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A computer is like a kitchen', ar: 'الحاسوب يشبه المطبخ' } },
    {
      type: 'text',
      text: {
        en: 'Imagine a cook at work. There is a cupboard full of food, a table to work on, and the cook. A computer has the same three things.',
        ar: 'تخيّل طباخًا يعمل. هناك خزانة مليئة بالطعام، وطاولة للعمل، والطباخ نفسه. ولدى الحاسوب الأشياء الثلاثة نفسها.',
      },
    },
    {
      type: 'list',
      items: {
        en: [
          '**Storage** is the cupboard. It is big, and things stay in it for years. Your photos, apps and files live here.',
          '**Memory** is the table. It is much smaller, but everything on it is within reach. Whatever you are using right now is here.',
          '**The processor** is the cook. It follows the instructions, one small step after another, very quickly.',
        ],
        ar: [
          '**التخزين** هو الخزانة. مساحته كبيرة وتبقى الأشياء فيه سنوات. فيه صورك وتطبيقاتك وملفاتك.',
          '**الذاكرة** هي الطاولة. أصغر بكثير، لكن كل ما عليها في متناول اليد. فيها كل ما تستخدمه الآن.',
          '**المعالج** هو الطباخ. ينفذ التعليمات خطوة صغيرة بعد أخرى وبسرعة كبيرة.',
        ],
      },
    },
    { type: 'heading', text: { en: 'What happens when you open a photo', ar: 'ماذا يحدث حين تفتح صورة' } },
    { type: 'text', text: { en: 'Follow one photo through the computer and watch where the copies are.', ar: 'تتبّع صورة واحدة داخل الحاسوب ولاحظ أين توجد النسخ.' } },
    { type: 'figure', figure: 'photo' },
    { type: 'heading', text: { en: 'Why there are two places to keep things', ar: 'لماذا يوجد مكانان لحفظ الأشياء' } },
    {
      type: 'text',
      text: {
        en: 'Storage remembers everything, but reaching it is slow. Memory is far faster, but it forgets everything when the power goes off. Neither is enough alone, so the computer uses both.',
        ar: 'التخزين يتذكر كل شيء لكن الوصول إليه بطيء. والذاكرة أسرع بكثير لكنها تنسى كل شيء عند انقطاع الكهرباء. لا يكفي أحدهما وحده، لذلك يستخدم الحاسوب الاثنين.',
      },
    },
    {
      type: 'text',
      text: {
        en: 'This is what "save" means. While you type, your words are in memory. When you save, the program copies them into storage. If the power fails before that, the words on the table are gone.',
        ar: 'هذا هو معنى «حفظ». أثناء الكتابة تكون كلماتك في الذاكرة. وعند الحفظ ينسخها البرنامج إلى التخزين. وإذا انقطعت الكهرباء قبل ذلك ضاع ما كان على الطاولة.',
      },
    },
    {
      type: 'note',
      text: {
        en: 'Many apps now save by themselves every few seconds. The copy from memory to storage still happens, but you don’t have to ask for it.',
        ar: 'كثير من التطبيقات اليوم تحفظ وحدها كل بضع ثوانٍ. النسخ من الذاكرة إلى التخزين ما زال يحدث، لكنك لا تحتاج إلى طلبه.',
      },
    },
    { type: 'heading', text: { en: 'Reading the numbers in a shop', ar: 'قراءة الأرقام في المتجر' } },
    {
      type: 'text',
      text: { en: 'A laptop might be sold as "8 cores, 16 GB RAM, 512 GB SSD". Now you can read it:', ar: 'قد يُباع حاسوب بوصف «8 cores, 16 GB RAM, 512 GB SSD». الآن تستطيع قراءته:' },
    },
    {
      type: 'list',
      items: {
        en: [
          '`8 cores` means the processor has eight cooks who can work at the same time.',
          '`16 GB RAM` is the size of the memory. RAM is its technical name. More of it lets you keep more things open at once.',
          '`512 GB SSD` is the size of the storage. An SSD is a fast kind of storage with no moving parts.',
        ],
        ar: [
          '`8 cores` تعني أن في المعالج ثمانية طباخين يستطيعون العمل في الوقت نفسه.',
          '`16 GB RAM` حجم الذاكرة، وRAM اسمها التقني. كلما زادت استطعت إبقاء أشياء أكثر مفتوحة معًا.',
          '`512 GB SSD` حجم التخزين. وSSD نوع سريع من التخزين ليس فيه أجزاء متحركة.',
        ],
      },
    },
    { type: 'heading', text: { en: 'Why programmers care', ar: 'لماذا يهتم المبرمجون بهذا' } },
    {
      type: 'text',
      text: {
        en: 'Every value your program names is kept in memory. Every file it opens comes from storage. When a program feels slow, one of the first questions is which part it is waiting for. You will meet these three parts in every career on the map.',
        ar: 'كل قيمة يسميها برنامجك تُحفظ في الذاكرة، وكل ملف يفتحه يأتي من التخزين. وحين يبدو البرنامج بطيئًا، فمن أول الأسئلة: أي جزء ينتظره؟ ستقابل هذه الأجزاء الثلاثة في كل مسار على الخريطة.',
      },
    },
  ],
  exercise: {
    type: 'order',
    task: {
      en: 'You write a note, save it, and restart the computer. Put what happens in order.',
      ar: 'كتبت ملاحظة وحفظتها ثم أعدت تشغيل الحاسوب. رتّب ما يحدث.',
    },
    steps: [
      { en: 'You type the note, and it is kept in memory only', ar: 'تكتب الملاحظة فتكون في الذاكرة فقط' },
      { en: 'You press save, and the note is copied into storage', ar: 'تضغط حفظ فتُنسخ الملاحظة إلى التخزين' },
      { en: 'The computer turns off, and memory is emptied', ar: 'ينطفئ الحاسوب فتفرغ الذاكرة' },
      { en: 'The computer starts again, with the note only in storage', ar: 'يعمل الحاسوب من جديد والملاحظة في التخزين فقط' },
      { en: 'You open the note, and it is copied back into memory', ar: 'تفتح الملاحظة فتُنسخ إلى الذاكرة من جديد' },
    ],
  },
  quiz: [
    {
      text: { en: 'The power goes out while you are writing. You had not saved. Where was your text?', ar: 'انقطعت الكهرباء وأنت تكتب ولم تحفظ. أين كان نصك؟' },
      options: [
        { text: { en: 'In storage', ar: 'في التخزين' }, why: { en: 'If it were in storage, it would still be there.', ar: 'لو كان في التخزين لبقي موجودًا.' } },
        { text: { en: 'In memory', ar: 'في الذاكرة' }, correct: true, why: { en: 'Right. Memory forgets everything when the power goes off.', ar: 'صحيح. تنسى الذاكرة كل شيء عند انقطاع الكهرباء.' } },
        { text: { en: 'In the processor', ar: 'في المعالج' }, why: { en: 'The processor works on tiny pieces. It is not where your text is kept.', ar: 'المعالج يعمل على قطع صغيرة جدًا، وليس مكان حفظ نصك.' } },
      ],
    },
    {
      text: { en: 'Your phone says "storage almost full". What would help?', ar: 'يقول هاتفك إن مساحة التخزين أوشكت على الامتلاء. ما الذي يفيد؟' },
      options: [
        { text: { en: 'Closing the apps you have open', ar: 'إغلاق التطبيقات المفتوحة' }, why: { en: 'That frees memory, not storage.', ar: 'هذا يحرر الذاكرة لا التخزين.' } },
        { text: { en: 'Restarting the phone', ar: 'إعادة تشغيل الهاتف' }, why: { en: 'A restart empties memory. Your files stay where they are.', ar: 'إعادة التشغيل تفرغ الذاكرة، أما ملفاتك فتبقى مكانها.' } },
        { text: { en: 'Deleting videos you no longer need', ar: 'حذف مقاطع فيديو لم تعد تحتاجها' }, correct: true, why: { en: 'Right. Files live in storage, and videos are usually the biggest ones.', ar: 'صحيح. الملفات في التخزين، والفيديو عادة أكبرها.' } },
      ],
    },
    {
      text: { en: 'Which part follows a program’s instructions?', ar: 'أي جزء ينفذ تعليمات البرنامج؟' },
      options: [
        { text: { en: 'The processor', ar: 'المعالج' }, correct: true, why: { en: 'Right. It is the cook who follows the recipe.', ar: 'صحيح. هو الطباخ الذي يتبع الوصفة.' } },
        { text: { en: 'The screen', ar: 'الشاشة' }, why: { en: 'The screen only shows the result.', ar: 'الشاشة تعرض النتيجة فقط.' } },
        { text: { en: 'Storage', ar: 'التخزين' }, why: { en: 'Storage keeps the program, but it doesn’t run it.', ar: 'التخزين يحفظ البرنامج لكنه لا يشغّله.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Computer Hardware',
      source: 'CS101, Stanford University',
      url: 'https://web.stanford.edu/class/cs101/hardware-1.html',
      note: { en: 'The same three parts, with photos of real ones. In English.', ar: 'الأجزاء الثلاثة نفسها مع صور حقيقية لها. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
