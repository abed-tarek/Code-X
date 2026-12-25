import type { Lesson } from '../types';

export default {
  minutes: 22,
  intro: {
    en: 'Is 5 the same as "5"? For you, nearly. For a computer, not at all. This small difference is behind many strange results, and after this lesson it won’t surprise you again.',
    ar: 'هل 5 هي نفسها "5"؟ بالنسبة لك تقريبًا، أما للحاسوب فلا أبدًا. هذا الفرق الصغير وراء كثير من النتائج الغريبة، وبعد هذا الدرس لن يفاجئك.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Three kinds of values', ar: 'ثلاثة أنواع من القيم' } },
    { type: 'text', text: { en: 'Every value has a **type**. The type decides what you can do with it. These three are enough for a long time:', ar: 'لكل قيمة **نوع**، والنوع يحدد ما يمكنك فعله بها. وهذه الثلاثة تكفيك لوقت طويل:' } },
    {
      type: 'list',
      items: {
        en: ['**String**: text, always in quotes, such as `"Cairo"`.', '**Number**: `42` or `3.5`. No quotes. The decimal sign is a dot.', '**Boolean**: only `true` or `false`, the answer to a yes-or-no question.'],
        ar: ['**النص (String)**: يوضع دائمًا بين علامتي تنصيص مثل `"Cairo"`.', '**العدد (Number)**: مثل `42` أو `3.5`، بلا علامتي تنصيص. والفاصلة العشرية نقطة.', '**المنطقي (Boolean)**: إما `true` أو `false` فقط، وهو إجابة سؤال نعم أو لا.'],
      },
    },
    { type: 'heading', text: { en: 'The plus sign has two jobs', ar: 'لعلامة الجمع وظيفتان' } },
    { type: 'text', text: { en: 'Between two numbers, `+` adds. If one side is text, it joins the two. Watch what happens to the same digits.', ar: 'بين عددين تقوم `+` بالجمع. وإذا كان أحد الطرفين نصًا فإنها تلصقهما معًا. راقب ما يحدث للأرقام نفسها.' } },
    {
      type: 'trace',
      code: 'const typed = "5";\nconst extra = 5;\nconsole.log(typed + extra);\nconst real = Number(typed);\nconsole.log(real + extra);',
      steps: [
        { line: 1, set: { typed: '"5"' }, note: { en: 'The quotes make this text. Whatever people type into a web page arrives as text, even digits.', ar: 'علامتا التنصيص تجعلانه نصًا. وكل ما يكتبه الناس في صفحة ويب يصل كنص، حتى الأرقام.' } },
        { line: 2, set: { extra: '5' }, note: { en: 'This is a number.', ar: 'هذا عدد.' } },
        { line: 3, out: ['55'], note: { en: 'Text and a number: `+` joins them, and you get "55". No error appears, which makes this mistake hard to notice.', ar: 'نص وعدد: تلصقهما `+` فتحصل على "55". ولا يظهر أي خطأ، لذلك يصعب ملاحظة هذه المشكلة.' } },
        { line: 4, set: { real: '5' }, note: { en: '`Number()` turns the text into a number.', ar: 'تحوّل `Number()` النص إلى عدد.' } },
        { line: 5, out: ['10'], note: { en: 'Now both are numbers, and `+` adds them.', ar: 'الآن كلاهما عدد، فتجمعهما `+`.' } },
      ],
    },
    { type: 'heading', text: { en: 'Put values inside text', ar: 'ضع القيم داخل النص' } },
    {
      type: 'text',
      text: {
        en: 'Joining long texts with `+` gets messy. Use **backticks** instead of quotes, and write each value inside `${ }`. On an English keyboard, the backtick is usually the key left of the 1.',
        ar: 'لصق النصوص الطويلة بـ `+` يصبح مربكًا. استخدم **الفاصلة العليا المائلة (backtick)** بدل علامتي التنصيص، واكتب كل قيمة داخل `${ }`. وتجدها عادة على لوحة المفاتيح الإنجليزية يسار الرقم 1.',
      },
    },
    { type: 'play', code: 'const city = "Cairo";\nconst degrees = 31;\n\nconsole.log(`It is ${degrees} degrees in ${city}.`);\nconsole.log(`Tomorrow: ${degrees + 2}`);', caption: { en: 'Inside `${ }` you can even do math.', ar: 'يمكنك حتى إجراء الحساب داخل `${ }`.' } },
    { type: 'heading', text: { en: 'Questions with yes or no', ar: 'أسئلة بنعم أو لا' } },
    { type: 'text', text: { en: 'Compare two values, and the answer is a boolean:', ar: 'قارن بين قيمتين فتكون الإجابة قيمة منطقية:' } },
    {
      type: 'list',
      items: {
        en: ['`===` is equal to, with **three** signs, because one sign already means "put into".', '`!==` is not equal to.', '`>` more than, `<` less than, `>=` at least, `<=` at most.'],
        ar: ['`===` يساوي، **بثلاث** علامات، لأن العلامة الواحدة تعني «ضع في».', '`!==` لا يساوي.', '`>` أكبر من، و`<` أصغر من، و`>=` أكبر من أو يساوي، و`<=` أصغر من أو يساوي.'],
      },
    },
    { type: 'play', code: 'const age = 17;\n\nconsole.log(age >= 18);\nconsole.log(age === 17);\nconsole.log("5" === 5);\nconsole.log(typeof age);', caption: { en: '`typeof` tells you the type of a value. Use it whenever a result looks strange.', ar: 'تخبرك `typeof` بنوع القيمة. استخدمها كلما بدت النتيجة غريبة.' } },
    {
      type: 'note',
      text: {
        en: 'You may also meet `NaN`, "not a number". It is what you get from math that makes no sense, such as `Number("hello")`. And `undefined` means that nothing was put in yet.',
        ar: 'قد تقابل أيضًا `NaN`، أي «ليس عددًا». وهي نتيجة حساب بلا معنى مثل `Number("hello")`. أما `undefined` فتعني أنه لم توضع قيمة بعد.',
      },
    },
  ],
  exercise: {
    type: 'code',
    task: { en: 'A form gave you a name and an age, both as text. Turn them into a welcome card.', ar: 'أعطاك نموذج اسمًا وعمرًا، وكلاهما نص. حوّلهما إلى بطاقة ترحيب.' },
    steps: {
      en: ['Create `age`: the value of `typedAge` as a real number.', 'Create `isAdult`: `true` if the age is at least 18.', 'Create `message` with backticks. It should say: `Lina will be 20 next year`'],
      ar: ['أنشئ `age`: قيمة `typedAge` كعدد حقيقي.', 'أنشئ `isAdult`: قيمته `true` إذا كان العمر 18 أو أكثر.', 'أنشئ `message` باستخدام backticks ليكون النص: `Lina will be 20 next year`'],
    },
    starter: 'const name = "Lina";\nconst typedAge = "19";\n\n// 1\n\n// 2\n\n// 3\n\nconsole.log(message);\n',
    solution: 'const name = "Lina";\nconst typedAge = "19";\n\nconst age = Number(typedAge);\nconst isAdult = age >= 18;\nconst message = `${name} will be ${age + 1} next year`;\n\nconsole.log(message);',
    checks: [
      { label: { en: '`age` is the number 19, not text', ar: '`age` هو العدد 19 وليس نصًا' }, probe: 'age', test: ({ value }) => value === 19 },
      { label: { en: '`isAdult` comes from a comparison and is `true`', ar: '`isAdult` ناتج عن مقارنة وقيمته `true`' }, probe: 'isAdult', test: ({ value, code }) => value === true && /isAdult\s*=[^;\n]*[<>]/.test(code) },
      { label: { en: 'It prints `Lina will be 20 next year`', ar: 'يطبع `Lina will be 20 next year`' }, test: ({ lines }) => lines.some((line) => line.trim().replace(/\.$/, '') === 'Lina will be 20 next year') },
      { label: { en: 'The message uses `${ }`, so it works for every name', ar: 'تستخدم الرسالة `${ }` فتعمل مع كل الأسماء' }, test: ({ code }) => /\$\{\s*name\s*\}/.test(code) },
    ],
  },
  quiz: [
    {
      text: { en: 'What is `"10" + 5`?', ar: 'ما نتيجة `"10" + 5`؟' },
      options: [
        { text: { en: '`15`', ar: '`15`' }, why: { en: 'It would be, if both were numbers. Look at the quotes.', ar: 'لو كان كلاهما عددًا لكان ذلك صحيحًا. انظر إلى علامتي التنصيص.' } },
        { text: { en: 'An error', ar: 'خطأ' }, why: { en: 'JavaScript doesn’t complain here, and that is what makes it tricky.', ar: 'لا تعترض JavaScript هنا، وهذا ما يجعل الأمر خادعًا.' } },
        { text: { en: '`"105"`', ar: '`"105"`' }, correct: true, why: { en: 'Right. With text on one side, `+` joins.', ar: 'صحيح. حين يكون أحد الطرفين نصًا تلصق `+` الاثنين.' } },
      ],
    },
    {
      text: { en: 'Which line checks whether `city` is Cairo?', ar: 'أي سطر يتحقق من أن `city` هي القاهرة؟' },
      options: [
        { text: { en: '`city === "Cairo"`', ar: '`city === "Cairo"`' }, correct: true, why: { en: 'Right. Three signs ask a question.', ar: 'صحيح. العلامات الثلاث تطرح سؤالًا.' } },
        { text: { en: '`city = "Cairo"`', ar: '`city = "Cairo"`' }, why: { en: 'This puts Cairo into `city` instead of asking.', ar: 'هذا يضع Cairo في `city` بدل أن يسأل.' } },
        { text: { en: '`city === Cairo`', ar: '`city === Cairo`' }, why: { en: 'Without quotes, the computer looks for a variable called Cairo.', ar: 'بدون علامتي تنصيص يبحث الحاسوب عن متغير اسمه Cairo.' } },
      ],
    },
    {
      text: { en: 'What type is the answer to `8 > 3`?', ar: 'ما نوع إجابة `8 > 3`؟' },
      options: [
        { text: { en: 'A number', ar: 'عدد' }, why: { en: 'The two sides are numbers, but the answer is yes or no.', ar: 'الطرفان عددان، لكن الإجابة نعم أو لا.' } },
        { text: { en: 'A boolean', ar: 'قيمة منطقية' }, correct: true, why: { en: 'Right. It is `true`.', ar: 'صحيح. وهي `true`.' } },
        { text: { en: 'A string', ar: 'نص' }, why: { en: '`true` has no quotes, so it isn’t text.', ar: 'لا توجد علامتا تنصيص حول `true` فهي ليست نصًا.' } },
      ],
    },
  ],
  reading: [
    { title: 'أنماط البيانات', source: 'javascript.info', url: 'https://ar.javascript.info/types', note: { en: 'Every type JavaScript has, mostly in Arabic.', ar: 'كل أنواع القيم في JavaScript، ومعظمه بالعربية.' } },
    { title: 'Strings', source: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Strings', note: { en: 'More about text, quotes and joining. In English.', ar: 'المزيد عن النصوص وعلامات التنصيص والدمج. بالإنجليزية.' } },
  ],
} satisfies Lesson;
