import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 34,
  intro: {
    en: 'So far you tested by clicking around. That works once. But will you click through everything again after each change, also in half a year? A test is a small program that does it for you, in a second.',
    ar: 'حتى الآن كنت تختبر بالنقر هنا وهناك. ينجح هذا مرة. لكن هل ستنقر على كل شيء من جديد بعد كل تغيير، وبعد نصف سنة أيضًا؟ الاختبار برنامج صغير يفعل ذلك عنك في ثانية.',
  },
  blocks: [
    { type: 'heading', text: { en: 'A test says what should be true', ar: 'الاختبار يقول ما يجب أن يكون صحيحًا' } },
    { type: 'text', text: { en: 'It has two parts: a **name** that anybody can read, and code that runs something and says what it expects. If the expectation is met, the test passes. The tool here is **Vitest**, which fits projects made with Vite.', ar: 'له جزآن: **اسم** يستطيع أي شخص قراءته، وشيفرة تشغّل شيئًا وتقول ما تتوقعه. إذا تحقق التوقع نجح الاختبار. الأداة هنا هي **Vitest** وتناسب المشاريع المصنوعة بـ Vite.' } },
    {
      type: 'live',
      html: page,
      tests: true,
      files: [
        { name: 'price.ts', code: '// Prices are in piastres, so there are no fractions.\nexport function withTax(price: number): number {\n  return Math.round(price * 1.14);\n}' },
        { name: 'price.test.ts', code: 'import { expect, it } from "vitest";\nimport { withTax } from "./price.ts";\n\nit("adds 14 percent", () => {\n  expect(withTax(100)).toBe(114);\n});\n\nit("rounds to whole piastres", () => {\n  expect(withTax(99)).toBe(113);\n});' },
      ],
      caption: { en: 'Go to `price.ts`, change 1.14 to 1.4 and run it. Then read the message: it names what was expected and what came.', ar: 'انتقل إلى `price.ts` وغيّر 1.14 إلى 1.4 وشغّله. ثم اقرأ الرسالة: تذكر ما كان متوقعًا وما وصل.' },
    },
    { type: 'heading', text: { en: 'Prepare, do, compare', ar: 'حضّر، نفّذ، قارن' } },
    { type: 'text', text: { en: 'Almost every test has these three steps. If one test needs many of them, it is really several tests.', ar: 'لكل اختبار تقريبًا هذه الخطوات الثلاث. وإذا احتاج اختبار واحد إلى كثير منها فهو في الحقيقة عدة اختبارات.' } },
    { type: 'code', language: 'typescript', code: 'it("takes a product out of the cart", () => {\n  // Prepare\n  const cart = { tea: 2, bread: 1 };\n  // Do\n  const next = remove(cart, "bread");\n  // Compare\n  expect(next).toEqual({ tea: 2 });\n});', caption: { en: '`toBe` is for numbers, text and yes or no. For objects and lists use `toEqual`, which compares what is inside.', ar: '`toBe` للأعداد والنصوص ونعم أو لا. وللكائنات والقوائم استخدم `toEqual` التي تقارن المحتوى.' } },
    { type: 'heading', text: { en: 'Look for mistakes at the edges', ar: 'ابحث عن الأخطاء عند الحدود' } },
    { type: 'text', text: { en: 'If a discount starts at 10 pieces, then 3 and 50 will probably work. Mistakes live at **9 and 10**. So test the last value before the border and the first one after it. And then the strange cases: nothing, zero, an empty list.', ar: 'إذا كان الخصم يبدأ من 10 قطع فالأرجح أن 3 و50 يعملان. تسكن الأخطاء عند **9 و10**. فاختبر آخر قيمة قبل الحد وأول قيمة بعده. ثم الحالات الغريبة: لا شيء، صفر، قائمة فارغة.' } },
    {
      type: 'live',
      html: page,
      tests: true,
      files: [
        { name: 'average.ts', code: 'export function average(numbers: number[]): number {\n  let sum = 0;\n  for (const number of numbers) sum += number;\n  return sum / numbers.length;\n}' },
        { name: 'average.test.ts', code: 'import { describe, expect, it } from "vitest";\nimport { average } from "./average.ts";\n\ndescribe("average", () => {\n  it("works with several numbers", () => {\n    expect(average([2, 4, 9])).toBe(5);\n  });\n\n  it("is 0 if there are no numbers", () => {\n    expect(average([])).toBe(0);\n  });\n});' },
      ],
      caption: { en: 'One test fails, and it is right: 0 divided by 0 is `NaN`. Repair `average.ts`. With `describe` you put tests under a heading.', ar: 'أحد الاختبارين يفشل، وهو على حق: 0 على 0 يساوي `NaN`. أصلح `average.ts`. بـ `describe` تضع الاختبارات تحت عنوان.' },
    },
    { type: 'heading', text: { en: 'On your own computer', ar: 'على حاسوبك' } },
    { type: 'code', language: 'text', code: 'npm install -D vitest\nnpx vitest', caption: { en: 'It finds all files that end with `.test.ts`, and runs them again each time you save.', ar: 'يجد كل الملفات التي تنتهي بـ `.test.ts` ويشغّلها من جديد كلما حفظت.' } },
    { type: 'text', text: { en: 'Teams also run the tests on GitHub for each pull request. If one fails, nobody merges.', ar: 'تشغّل الفرق الاختبارات على GitHub أيضًا مع كل طلب دمج. إذا فشل اختبار فلا أحد يدمج.' } },
    { type: 'note', text: { en: 'Found a bug? First write a test that fails because of it, then repair it. That way it can never come back unnoticed.', ar: 'وجدت خطأ؟ اكتب أولًا اختبارًا يفشل بسببه ثم أصلحه. هكذا لا يستطيع العودة دون أن يلاحظه أحد.' } },
  ],
  exercise: {
    type: 'live',
    html: page,
    tests: true,
    least: 4,
    task: { en: 'A shop calculates shipping with `shipping.ts`. A customer complains, and nobody knows why. Write the tests, find the mistake and repair it.', ar: 'يحسب متجر تكلفة الشحن بـ `shipping.ts`. زبون يشتكي ولا أحد يعرف السبب. اكتب الاختبارات وابحث عن الخطأ وأصلحه.' },
    steps: {
      en: ['The rules: inside Egypt (`"EG"`) shipping costs 50, to all other countries 200.', 'Orders of 500 or more are free, to every country.', 'Write at least four tests in `shipping.test.ts`. Think of the edges.', 'One of them will fail. Repair `shipping.ts`, not the test.'],
      ar: ['القواعد: الشحن داخل مصر (`"EG"`) يكلف 50، وإلى كل البلدان الأخرى 200.', 'الطلبات بقيمة 500 أو أكثر شحنها مجاني إلى كل بلد.', 'اكتب أربعة اختبارات على الأقل في `shipping.test.ts`. فكر في الحدود.', 'سيفشل أحدها. أصلح `shipping.ts` لا الاختبار.'],
    },
    files: [
      { name: 'shipping.ts', code: 'export function shipping(total: number, country: string): number {\n  if (total > 500) return 0;\n  return country === "EG" ? 50 : 200;\n}\n' },
      { name: 'shipping.test.ts', code: 'import { expect, it } from "vitest";\nimport { shipping } from "./shipping.ts";\n\nit("costs 50 inside Egypt", () => {\n  expect(shipping(100, "EG")).toBe(50);\n});\n' },
    ],
    solution: [
      { name: 'shipping.ts', code: 'export function shipping(total: number, country: string): number {\n  if (total >= 500) return 0;\n  return country === "EG" ? 50 : 200;\n}\n' },
      { name: 'shipping.test.ts', code: 'import { expect, it } from "vitest";\nimport { shipping } from "./shipping.ts";\n\nit("costs 50 inside Egypt", () => {\n  expect(shipping(100, "EG")).toBe(50);\n});\n\nit("costs 200 to other countries", () => {\n  expect(shipping(100, "FR")).toBe(200);\n});\n\nit("still costs something just below 500", () => {\n  expect(shipping(499, "EG")).toBe(50);\n});\n\nit("is free from 500 on", () => {\n  expect(shipping(500, "EG")).toBe(0);\n});\n\nit("is free to other countries too", () => {\n  expect(shipping(500, "FR")).toBe(0);\n});\n' },
    ],
    versions: [
      { label: { en: 'Your tests notice if exactly 500 is not free', ar: 'تلاحظ اختباراتك إذا لم يكن الشحن مجانيًا عند 500 بالضبط' }, passes: false, files: [{ name: 'shipping.ts', code: 'export function shipping(total: number, country: string): number {\n  if (total > 500) return 0;\n  return country === "EG" ? 50 : 200;\n}\n' }] },
      { label: { en: 'They notice if shipping is free too early', ar: 'وتلاحظ إذا أصبح مجانيًا قبل الأوان' }, passes: false, files: [{ name: 'shipping.ts', code: 'export function shipping(total: number, country: string): number {\n  if (total >= 450) return 0;\n  return country === "EG" ? 50 : 200;\n}\n' }] },
      { label: { en: 'They notice if other countries pay the wrong price', ar: 'وتلاحظ إذا دفعت البلدان الأخرى سعرًا خاطئًا' }, passes: false, files: [{ name: 'shipping.ts', code: 'export function shipping(total: number, country: string): number {\n  if (total >= 500) return 0;\n  return 50;\n}\n' }] },
      { label: { en: 'They notice if only Egypt gets free shipping', ar: 'وتلاحظ إذا كان الشحن المجاني لمصر وحدها' }, passes: false, files: [{ name: 'shipping.ts', code: 'export function shipping(total: number, country: string): number {\n  if (country !== "EG") return 200;\n  return total >= 500 ? 0 : 50;\n}\n' }] },
      { label: { en: 'They accept the same rules written differently', ar: 'وتقبل القواعد نفسها مكتوبة بطريقة أخرى' }, passes: true, files: [{ name: 'shipping.ts', code: 'const prices: Record<string, number> = { EG: 50 };\n\nexport const shipping = (total: number, country: string): number =>\n  total < 500 ? (prices[country] ?? 200) : 0;\n' }] },
    ],
    checks: [
      { label: { en: '`shipping.ts` follows the rules', ar: 'يتبع `shipping.ts` القواعد' }, test: async ({ load }) => {
        const { shipping } = await load('shipping.ts');
        return shipping(0, 'EG') === 50 && shipping(499, 'EG') === 50 && shipping(500, 'EG') === 0 && shipping(501, 'SA') === 0 && shipping(500, 'SA') === 0 && shipping(499, 'SA') === 200;
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'A ticket is cheaper for children under 12. Which ages do you test first?', ar: 'التذكرة أرخص للأطفال دون 12 سنة. أي الأعمار تختبر أولًا؟' },
      options: [
        { text: { en: '5 and 40', ar: '5 و40' }, why: { en: 'These are far from the border. A mistake with 12 stays hidden.', ar: 'هذه بعيدة عن الحد، فيبقى الخطأ عند 12 مخفيًا.' } },
        { text: { en: '11 and 12', ar: '11 و12' }, correct: true, why: { en: 'Right. That is where `<` and `<=` differ.', ar: 'صحيح. هناك يختلف `<` عن `<=`.' } },
        { text: { en: 'All ages from 0 to 120', ar: 'كل الأعمار من 0 إلى 120' }, why: { en: 'Most of them tell you nothing new.', ar: 'معظمها لا يخبرك بشيء جديد.' } },
      ],
    },
    {
      text: { en: '`expect([1, 2]).toBe([1, 2])` fails. Why?', ar: 'يفشل `expect([1, 2]).toBe([1, 2])`. لماذا؟' },
      options: [
        { text: { en: 'They are two different lists with the same content', ar: 'هما قائمتان مختلفتان بالمحتوى نفسه' }, correct: true, why: { en: 'Right. `toEqual` compares the content.', ar: 'صحيح. `toEqual` تقارن المحتوى.' } },
        { text: { en: 'Lists can’t be tested', ar: 'لا يمكن اختبار القوائم' }, why: { en: 'They can, with `toEqual` or `toContain`.', ar: 'يمكن ذلك بـ `toEqual` أو `toContain`.' } },
        { text: { en: 'The numbers are in the wrong order', ar: 'الأعداد بترتيب خاطئ' }, why: { en: 'The order is the same.', ar: 'الترتيب نفسه.' } },
      ],
    },
    {
      text: { en: 'A test fails after your change, and you are in a hurry. What do you do?', ar: 'يفشل اختبار بعد تغييرك وأنت على عجلة. ماذا تفعل؟' },
      options: [
        { text: { en: 'Delete the test', ar: 'أحذف الاختبار' }, why: { en: 'Then the mistake goes online, and nobody will notice.', ar: 'عندها ينتقل الخطأ إلى الموقع ولن يلاحظه أحد.' } },
        { text: { en: 'Change what it expects until it passes', ar: 'أغيّر توقعه حتى ينجح' }, why: { en: 'Only if the rule itself has really changed.', ar: 'فقط إذا تغيّرت القاعدة نفسها فعلًا.' } },
        { text: { en: 'Read what it expected, and find out who is right', ar: 'أقرأ ما كان يتوقعه وأكتشف من على حق' }, correct: true, why: { en: 'Right. Usually it has just saved you.', ar: 'صحيح. في الغالب أنقذك للتو.' } },
      ],
    },
  ],
  reading: [
    { title: 'Getting Started', source: 'Vitest', url: 'https://vitest.dev/guide/', note: { en: 'How to add Vitest to your project. In English.', ar: 'كيف تضيف Vitest إلى مشروعك. بالإنجليزية.' } },
    { title: 'Expect', source: 'Vitest', url: 'https://vitest.dev/api/expect.html', note: { en: 'All expectations, for looking up. In English.', ar: 'كل التوقعات للرجوع إليها. بالإنجليزية.' } },
  ],
} satisfies Lesson;
