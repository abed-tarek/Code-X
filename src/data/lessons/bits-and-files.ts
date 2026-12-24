import type { Lesson } from '../types';

export default {
  minutes: 18,
  intro: {
    en: 'A computer can store a poem, a song or a photo of your cat, yet all it really has is a huge row of tiny switches. In this lesson you will flip those switches yourself.',
    ar: 'يستطيع الحاسوب أن يخزن قصيدة أو أغنية أو صورة قطتك، لكن كل ما لديه في الحقيقة صف هائل من المفاتيح الصغيرة. في هذا الدرس ستحرك هذه المفاتيح بنفسك.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Everything is on or off', ar: 'كل شيء إما يعمل أو مطفأ' } },
    {
      type: 'text',
      text: {
        en: 'One switch is called a **bit**. It is either off, written `0`, or on, written `1`. One bit can answer only one yes-or-no question. Eight bits together are called a **byte**, and they can be set in 256 different ways.',
        ar: 'المفتاح الواحد يسمى **بت** (bit). وهو إما مطفأ ويُكتب `0`، أو يعمل ويُكتب `1`. البت الواحد يجيب عن سؤال واحد فقط بنعم أو لا. وكل ثمانية بتات معًا تسمى **بايت** (byte)، ويمكن ضبطها بـ 256 طريقة مختلفة.',
      },
    },
    { type: 'heading', text: { en: 'Counting with switches', ar: 'العد بالمفاتيح' } },
    {
      type: 'text',
      text: {
        en: 'Give each switch a value: 1, 2, 4, 8 and so on, doubling every time. Add up the values of the switches that are on, and you have a number. This way of writing numbers is called **binary**.',
        ar: 'أعطِ كل مفتاح قيمة: 1 ثم 2 ثم 4 ثم 8 وهكذا، تتضاعف كل مرة. اجمع قيم المفاتيح التي تعمل فتحصل على عدد. تسمى هذه الطريقة في كتابة الأعداد **النظام الثنائي**.',
      },
    },
    { type: 'text', text: { en: 'Press the switches and watch the same byte become a number, a letter and a shade of gray.', ar: 'اضغط على المفاتيح وشاهد البايت نفسه يتحول إلى رقم وحرف ودرجة من الرمادي.' } },
    { type: 'figure', figure: 'byte' },
    {
      type: 'note',
      text: {
        en: 'The switches don’t know what they mean. The program that reads them decides whether 65 is a price, the letter A or a dark gray dot.',
        ar: 'المفاتيح لا تعرف معناها. البرنامج الذي يقرؤها هو من يقرر هل 65 سعر أم حرف A أم نقطة رمادية داكنة.',
      },
    },
    { type: 'heading', text: { en: 'Text: a number for every letter', ar: 'النص: رقم لكل حرف' } },
    {
      type: 'text',
      text: {
        en: 'People agreed on a list that gives every letter a number. In that list, `A` is 65, `B` is 66 and `C` is 67. The word "CAB" is stored as three numbers:',
        ar: 'اتفق الناس على قائمة تعطي كل حرف رقمًا. في هذه القائمة `A` هو 65 و`B` هو 66 و`C` هو 67. وكلمة «CAB» تُخزن كثلاثة أرقام:',
      },
    },
    {
      type: 'code',
      language: 'markup',
      code: `C        A        B
67       65       66
01000011 01000001 01000010`,
      caption: { en: 'The letters, their numbers, and the switches that hold them.', ar: 'الحروف وأرقامها والمفاتيح التي تحملها.' },
    },
    {
      type: 'text',
      text: {
        en: 'The modern list is called **Unicode**. It covers Arabic, Chinese, emoji and nearly every other writing system. There are far more than 256 of these characters, so many of them need more than one byte. In the usual format, called **UTF-8**, an Arabic letter such as `ب` takes two bytes.',
        ar: 'القائمة الحديثة تسمى **Unicode**، وتشمل العربية والصينية والرموز التعبيرية ومعظم أنظمة الكتابة. وعدد هذه الرموز أكبر بكثير من 256، لذلك يحتاج كثير منها إلى أكثر من بايت. وفي التنسيق المعتاد، ويسمى **UTF-8**، يأخذ حرف عربي مثل `ب` بايتين.',
      },
    },
    { type: 'heading', text: { en: 'Images: a grid of colored dots', ar: 'الصور: شبكة من النقاط الملونة' } },
    {
      type: 'text',
      text: {
        en: 'Zoom far enough into a photo and you see small squares called **pixels**. Each pixel is usually three bytes: how much red, how much green and how much blue. You will use the same three numbers to choose colors in CSS.',
        ar: 'كبّر أي صورة بما يكفي فترى مربعات صغيرة تسمى **بكسل** (pixel). كل بكسل عادة ثلاثة بايتات: مقدار الأحمر ومقدار الأخضر ومقدار الأزرق. وستستخدم الأرقام الثلاثة نفسها لاختيار الألوان في CSS.',
      },
    },
    {
      type: 'text',
      text: {
        en: 'So a photo that is 1,000 pixels wide and 1,000 pixels high needs 1,000 × 1,000 × 3 bytes, which is three million. Formats such as JPEG make it much smaller by leaving out details your eye hardly notices.',
        ar: 'إذن صورة عرضها 1000 بكسل وارتفاعها 1000 بكسل تحتاج إلى 1000 × 1000 × 3 بايت، أي ثلاثة ملايين. وتنسيقات مثل JPEG تصغّرها كثيرًا بحذف تفاصيل لا تكاد عينك تلاحظها.',
      },
    },
    { type: 'heading', text: { en: 'Files: bytes with a name', ar: 'الملفات: بايتات لها اسم' } },
    {
      type: 'text',
      text: {
        en: 'A **file** is a row of bytes with a name. The ending of the name, such as `.txt`, `.jpg` or `.html`, is the **extension**. It tells the computer which kind of program should read those bytes. Changing the ending doesn’t change the bytes inside.',
        ar: '**الملف** صف من البايتات له اسم. ونهاية الاسم مثل `.txt` أو `.jpg` أو `.html` هي **الامتداد**. وهو يخبر الحاسوب بنوع البرنامج الذي يجب أن يقرأ هذه البايتات. وتغيير النهاية لا يغيّر البايتات في الداخل.',
      },
    },
    {
      type: 'list',
      items: {
        en: ['A **kilobyte** (KB) is about a thousand bytes: a short page of plain text.', 'A **megabyte** (MB) is about a million bytes: a photo from a phone is often a few of these.', 'A **gigabyte** (GB) is about a billion bytes: a film in good quality can be a few of these.'],
        ar: ['**الكيلوبايت** (KB) حوالي ألف بايت: صفحة قصيرة من النص العادي.', '**الميجابايت** (MB) حوالي مليون بايت: صورة الهاتف غالبًا بضعة ميجابايت.', '**الجيجابايت** (GB) حوالي مليار بايت: قد يبلغ الفيلم بجودة جيدة بضعة جيجابايت.'],
      },
    },
  ],
  exercise: {
    type: 'bits',
    task: {
      en: 'Set the switches to make each of these. Add the values under the switches that are on.',
      ar: 'اضبط المفاتيح لتصنع كلًا مما يلي. اجمع القيم المكتوبة تحت المفاتيح التي تعمل.',
    },
    goals: [
      { label: { en: 'The number 5', ar: 'العدد 5' }, value: 5 },
      { label: { en: 'The number 20', ar: 'العدد 20' }, value: 20 },
      { label: { en: 'The letter C, which is number 67', ar: 'الحرف C، ورقمه 67' }, value: 67 },
    ],
  },
  quiz: [
    {
      text: { en: 'The switches worth 8 and 2 are on, and the rest are off. Which number is it?', ar: 'المفتاحان اللذان قيمتهما 8 و2 يعملان والباقي مطفأ. ما العدد؟' },
      options: [
        { text: { en: '82', ar: '82' }, why: { en: 'Add the values instead of writing them side by side.', ar: 'اجمع القيم بدل كتابتها متجاورة.' } },
        { text: { en: '10', ar: '10' }, correct: true, why: { en: 'Right. 8 + 2 = 10.', ar: 'صحيح. 8 + 2 = 10.' } },
        { text: { en: '16', ar: '16' }, why: { en: 'That would be multiplying. Values are added.', ar: 'هذا ضرب، والقيم تُجمع.' } },
      ],
    },
    {
      text: { en: 'You rename `cat.jpg` to `cat.txt`. What is inside the file now?', ar: 'غيّرت اسم `cat.jpg` إلى `cat.txt`. ماذا يوجد داخل الملف الآن؟' },
      options: [
        { text: { en: 'A text description of the cat', ar: 'وصف نصي للقطة' }, why: { en: 'Renaming doesn’t convert anything.', ar: 'تغيير الاسم لا يحوّل أي شيء.' } },
        { text: { en: 'Nothing. The photo is destroyed', ar: 'لا شيء، تلفت الصورة' }, why: { en: 'The bytes are safe. Rename it back and the photo opens again.', ar: 'البايتات سليمة. أعد الاسم القديم فتُفتح الصورة من جديد.' } },
        { text: { en: 'The same bytes as before', ar: 'البايتات نفسها كما كانت' }, correct: true, why: { en: 'Right. Only the label changed, so the wrong program may try to read it.', ar: 'صحيح. تغيّر الاسم فقط، لذلك قد يحاول البرنامج الخطأ قراءته.' } },
      ],
    },
    {
      text: { en: 'What does one pixel of a color photo usually store?', ar: 'ماذا يخزن البكسل الواحد عادة في صورة ملونة؟' },
      options: [
        { text: { en: 'Amounts of red, green and blue', ar: 'مقادير الأحمر والأخضر والأزرق' }, correct: true, why: { en: 'Right. Mixing the three gives every color on your screen.', ar: 'صحيح. مزج الثلاثة يعطي كل ألوان شاشتك.' } },
        { text: { en: 'The name of a color', ar: 'اسم لون' }, why: { en: 'Computers store numbers. Three of them describe the color.', ar: 'الحاسوب يخزن أرقامًا، وثلاثة منها تصف اللون.' } },
        { text: { en: 'A tiny copy of the whole photo', ar: 'نسخة صغيرة من الصورة كاملة' }, why: { en: 'A pixel is a single dot of one color.', ar: 'البكسل نقطة واحدة بلون واحد.' } },
      ],
    },
  ],
  reading: [
    {
      title: 'Week 0: Scratch',
      source: 'CS50, Harvard University',
      url: 'https://cs50.harvard.edu/x/2024/notes/0/',
      note: { en: 'Its first part explains binary, letters and colors. In English.', ar: 'يشرح جزؤه الأول النظام الثنائي والحروف والألوان. بالإنجليزية.' },
    },
  ],
} satisfies Lesson;
