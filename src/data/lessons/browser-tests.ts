import { page } from '../react';
import type { Lesson } from '../types';

const app = 'import SignUp from "./SignUp.tsx";\n\nexport default function App() {\n  return <SignUp onJoin={(email) => console.log("New reader:", email)} />;\n}\n';

const form = 'import { useState } from "react";\n\ninterface SignUpProps {\n  onJoin: (email: string) => void;\n}\n\nexport default function SignUp({ onJoin }: SignUpProps) {\n  const [email, setEmail] = useState("");\n  const [state, setState] = useState<"open" | "wrong" | "joined">("open");\n\n  function send(event: React.FormEvent) {\n    event.preventDefault();\n    if (!email.includes("@")) {\n      setState("wrong");\n      return;\n    }\n    onJoin(email);\n    setState("joined");\n  }\n\n  if (state === "joined") return <p role="status">Welcome! Your first letter is on its way.</p>;\n\n  return (\n    <form onSubmit={send} noValidate>\n      <h1>Our newsletter</h1>\n      <label>\n        Email <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />\n      </label>\n      <button>Join</button>\n      {state === "wrong" && <p role="alert">Please check your email address.</p>}\n    </form>\n  );\n}\n';

export default {
  minutes: 40,
  intro: {
    en: 'Visitors don’t know your functions or your state. They see a button called "Join" and click it. Tests that do the same tell you what really counts: does it work for them?',
    ar: 'لا يعرف الزوار دوالك ولا حالتك. يرون زرًا اسمه «انضم» فينقرونه. الاختبارات التي تفعل الشيء نفسه تخبرك بما يهم حقًا: هل يعمل من أجلهم؟',
  },
  blocks: [
    { type: 'heading', text: { en: 'Put a component on a page and use it', ar: 'ضع المكوّن في صفحة واستخدمه' } },
    { type: 'text', text: { en: '**Testing Library** gives you three things: `render` draws a component on an empty page, `screen` finds things on it, and `userEvent` clicks and types like a person.', ar: 'تعطيك **Testing Library** ثلاثة أشياء: ترسم `render` مكوّنًا في صفحة فارغة، وتجد `screen` الأشياء فيها، وينقر `userEvent` ويكتب كإنسان.' } },
    {
      type: 'live',
      react: true,
      html: page,
      tests: true,
      files: [
        { name: 'Counter.tsx', code: 'import { useState } from "react";\n\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <>\n      <p>Cups of tea: {count}</p>\n      <button onClick={() => setCount(count + 1)}>One more</button>\n    </>\n  );\n}' },
        { name: 'Counter.test.tsx', code: 'import { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { expect, it } from "vitest";\nimport Counter from "./Counter.tsx";\n\nit("counts a cup with each click", async () => {\n  const user = userEvent.setup();\n  render(<Counter />);\n\n  await user.click(screen.getByRole("button", { name: "One more" }));\n  await user.click(screen.getByRole("button", { name: "One more" }));\n\n  expect(screen.getByText("Cups of tea: 2")).toBeVisible();\n});' },
      ],
      caption: { en: 'Everything a user does takes a moment, so write `await` in front of it. Change the text on the button in `Counter.tsx` and see what the test says.', ar: 'كل ما يفعله المستخدم يستغرق لحظة، فاكتب `await` قبله. غيّر النص على الزر في `Counter.tsx` وانظر ماذا يقول الاختبار.' },
    },
    { type: 'heading', text: { en: 'Find things the way people do', ar: 'ابحث عن الأشياء كما يفعل الناس' } },
    {
      type: 'list',
      items: {
        en: ['`getByRole("button", { name: "Join" })`: what it is and what it is called. This is nearly always the best way, because a screen reader finds it like that too.', '`getByLabelText("Email")`: a field by its label.', '`getByText("Welcome!")`: something that is only text.', 'Not by `.btn-primary` or the position. Nobody visits your page for its class names, and they change often.'],
        ar: ['`getByRole("button", { name: "Join" })`: ما هو وما اسمه. هذه أفضل طريقة في أغلب الأحيان، لأن قارئ الشاشة يجده هكذا أيضًا.', '`getByLabelText("Email")`: حقل عبر تسميته.', '`getByText("Welcome!")`: ما ليس إلا نصًا.', 'لا عبر `.btn-primary` أو الموضع. لا أحد يزور صفحتك من أجل أسماء الفئات، وهي تتغير كثيرًا.'],
      },
    },
    { type: 'heading', text: { en: 'Is it there? Not there? Not yet?', ar: 'موجود؟ غير موجود؟ ليس بعد؟' } },
    { type: 'code', language: 'tsx', code: '// It must be there. If not, the test fails here.\nscreen.getByRole("heading", { name: "Library" });\n\n// It may be missing. Gives null then.\nexpect(screen.queryByRole("alert")).not.toBeInTheDocument();\n\n// It will come, for example from a server. Waits up to a second.\nawait screen.findByText("Cosmos");' },
    { type: 'heading', text: { en: 'A function that remembers its calls', ar: 'دالة تتذكر استدعاءاتها' } },
    { type: 'text', text: { en: 'A component often tells its parent something through a function. In a test, you are the parent. Pass `vi.fn()`, a function that does nothing except remember how it was called.', ar: 'كثيرًا ما يخبر المكوّن أباه بشيء عبر دالة. في الاختبار أنت الأب. مرر `vi.fn()`، وهي دالة لا تفعل شيئًا سوى تذكر كيف استُدعيت.' } },
    { type: 'code', language: 'tsx', code: 'const onDelete = vi.fn();\nrender(<Message text="Hello" onDelete={onDelete} />);\n\nawait user.click(screen.getByRole("button", { name: "Delete" }));\n\nexpect(onDelete).toHaveBeenCalledTimes(1);' },
    { type: 'note', text: { en: 'For the few most important journeys, such as buying something, teams also use **Playwright**. It opens the whole app in a real browser. That is slower, so write many small tests, some with components, and a few with the whole app.', ar: 'لأهم الرحلات القليلة، كشراء شيء، تستخدم الفرق أيضًا **Playwright** الذي يفتح التطبيق كله في متصفح حقيقي. هذا أبطأ، فاكتب اختبارات صغيرة كثيرة، وبعضها بالمكوّنات، وقليلًا منها بالتطبيق كله.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    html: page,
    tests: true,
    least: 3,
    task: { en: 'This sign-up form works. Write tests that keep it that way, whoever changes it later.', ar: 'نموذج الاشتراك هذا يعمل. اكتب اختبارات تبقيه كذلك أيًا كان من يغيّره لاحقًا.' },
    steps: {
      en: ['Test 1: somebody types an email and clicks `Join`. `onJoin` is called with this email.', 'Test 2: after that, the page welcomes them.', 'Test 3: with `lina.example.com`, an alert appears, and `onJoin` is not called.', 'Find everything by role, label or text. We will also run your tests with a form that looks different but works the same.'],
      ar: ['الاختبار 1: يكتب شخص بريدًا وينقر `Join`، فتُستدعى `onJoin` بهذا البريد.', 'الاختبار 2: بعد ذلك ترحب به الصفحة.', 'الاختبار 3: مع `lina.example.com` يظهر تنبيه ولا تُستدعى `onJoin`.', 'ابحث عن كل شيء عبر الدور أو التسمية أو النص. سنشغّل اختباراتك أيضًا مع نموذج يبدو مختلفًا ويعمل بالطريقة نفسها.'],
    },
    files: [
      { name: 'App.tsx', code: app },
      { name: 'SignUp.tsx', code: form },
      { name: 'SignUp.test.tsx', code: 'import { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { expect, it, vi } from "vitest";\nimport SignUp from "./SignUp.tsx";\n\nit("tells the app about a new reader", async () => {\n  const user = userEvent.setup();\n  const onJoin = vi.fn();\n  render(<SignUp onJoin={onJoin} />);\n\n  // Type an email, click the button, and look at onJoin.\n});\n' },
    ],
    solution: [
      { name: 'App.tsx', code: app },
      { name: 'SignUp.tsx', code: form },
      { name: 'SignUp.test.tsx', code: 'import { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { expect, it, vi } from "vitest";\nimport SignUp from "./SignUp.tsx";\n\nasync function join(email: string) {\n  const user = userEvent.setup();\n  const onJoin = vi.fn();\n  render(<SignUp onJoin={onJoin} />);\n  await user.type(screen.getByLabelText("Email"), email);\n  await user.click(screen.getByRole("button", { name: "Join" }));\n  return onJoin;\n}\n\nit("tells the app about a new reader", async () => {\n  const onJoin = await join("lina@example.com");\n  expect(onJoin).toHaveBeenCalledTimes(1);\n  expect(onJoin).toHaveBeenCalledWith("lina@example.com");\n});\n\nit("welcomes them", async () => {\n  await join("lina@example.com");\n  expect(screen.getByRole("status")).toHaveTextContent("Welcome");\n  expect(screen.queryByRole("alert")).not.toBeInTheDocument();\n});\n\nit("asks to check a wrong address", async () => {\n  const onJoin = await join("lina.example.com");\n  expect(screen.getByRole("alert")).toBeVisible();\n  expect(onJoin).not.toHaveBeenCalled();\n});\n' },
    ],
    versions: [
      { label: { en: 'Your tests notice if nobody hears about the new reader', ar: 'تلاحظ اختباراتك إذا لم يعلم أحد بالقارئ الجديد' }, passes: false, files: [{ name: 'SignUp.tsx', code: form.replace('    onJoin(email);\n', '') }] },
      { label: { en: 'They notice if the wrong email is passed on', ar: 'وتلاحظ إذا مُرر بريد خاطئ' }, passes: false, files: [{ name: 'SignUp.tsx', code: form.replace('onJoin(email)', 'onJoin("")') }] },
      { label: { en: 'They notice if the welcome is missing', ar: 'وتلاحظ إذا غاب الترحيب' }, passes: false, files: [{ name: 'SignUp.tsx', code: form.replace(/ {2}if \(state === "joined"\).*\n/, '') }] },
      { label: { en: 'They notice if a wrong address is accepted', ar: 'وتلاحظ إذا قُبل عنوان خاطئ' }, passes: false, files: [{ name: 'SignUp.tsx', code: form.replace('!email.includes("@")', 'email === ""') }] },
      { label: { en: 'They notice if the alert is missing', ar: 'وتلاحظ إذا غاب التنبيه' }, passes: false, files: [{ name: 'SignUp.tsx', code: form.replace(/ {6}\{state === "wrong".*\n/, '') }] },
      {
        label: { en: 'They still pass when the form looks different and works the same', ar: 'وتظل ناجحة حين يبدو النموذج مختلفًا ويعمل بالطريقة نفسها' },
        passes: true,
        files: [{ name: 'SignUp.tsx', code: form
          .replace('<form onSubmit={send} noValidate>', '<form onSubmit={send} noValidate className="card">\n      <p className="hint">Once a week, and never more.</p>')
          .replace('      <label>\n        Email <input type="email"', '      <div className="row">\n        <label htmlFor="mail">Email</label>\n        <input id="mail" type="email"')
          .replace('      </label>\n      <button>Join</button>', '        <button className="round"><strong>Join</strong></button>\n      </div>')
          .replace('<h1>Our newsletter</h1>', '<h2>Letters from the Nile</h2>') }],
      },
    ],
    checks: [],
  },
  quiz: [
    {
      text: { en: 'Which is the best way to find the button that sends an order?', ar: 'ما أفضل طريقة لإيجاد زر إرسال الطلب؟' },
      options: [
        { text: { en: '`document.querySelector(".btn-green")`', ar: '`document.querySelector(".btn-green")`' }, why: { en: 'As soon as the button turns blue, the test fails, although everything works.', ar: 'ما إن يصبح الزر أزرق يفشل الاختبار مع أن كل شيء يعمل.' } },
        { text: { en: '`screen.getByRole("button", { name: "Order now" })`', ar: '`screen.getByRole("button", { name: "Order now" })`' }, correct: true, why: { en: 'Right. That is how a person describes it.', ar: 'صحيح. هكذا يصفه الإنسان.' } },
        { text: { en: '`screen.getAllByRole("button")[2]`', ar: '`screen.getAllByRole("button")[2]`' }, why: { en: 'A new button above it, and the test clicks the wrong one.', ar: 'زر جديد فوقه فينقر الاختبار الزر الخطأ.' } },
      ],
    },
    {
      text: { en: 'How do you check that there is no error on the page?', ar: 'كيف تتحقق من عدم وجود خطأ في الصفحة؟' },
      options: [
        { text: { en: 'With `queryByRole("alert")`, which gives null', ar: 'بـ `queryByRole("alert")` التي تعطي null' }, correct: true, why: { en: 'Right. `query` is the one that may find nothing.', ar: 'صحيح. `query` هي التي يجوز ألا تجد شيئًا.' } },
        { text: { en: 'With `getByRole("alert")`', ar: 'بـ `getByRole("alert")`' }, why: { en: 'It fails if there is none, which is exactly what you hope for.', ar: 'تفشل إن لم يوجد، وهذا بالضبط ما ترجوه.' } },
        { text: { en: 'With `findByRole("alert")`', ar: 'بـ `findByRole("alert")`' }, why: { en: 'It waits for one to appear, and then fails.', ar: 'تنتظر ظهوره ثم تفشل.' } },
      ],
    },
    {
      text: { en: 'What should a component test **not** look at?', ar: 'ما الذي يجب **ألا** ينظر إليه اختبار المكوّن؟' },
      options: [
        { text: { en: 'The text that appears after a click', ar: 'النص الذي يظهر بعد نقرة' }, why: { en: 'Visitors see it, so look at it.', ar: 'يراه الزوار، فانظر إليه.' } },
        { text: { en: 'Which function was passed the order', ar: 'أي دالة تسلمت الطلب' }, why: { en: 'That is what the component promises to its parent.', ar: 'هذا ما يعد به المكوّن أباه.' } },
        { text: { en: 'The name of a state inside', ar: 'اسم حالة في داخله' }, correct: true, why: { en: 'Right. You may rebuild the inside at any time, as long as it works.', ar: 'صحيح. لك أن تعيد بناء الداخل متى شئت ما دام يعمل.' } },
      ],
    },
  ],
  reading: [
    { title: 'Guiding Principles', source: 'Testing Library', url: 'https://testing-library.com/docs/guiding-principles', note: { en: 'The one idea behind it all. In English.', ar: 'الفكرة الواحدة وراء كل شيء. بالإنجليزية.' } },
    { title: 'About Queries', source: 'Testing Library', url: 'https://testing-library.com/docs/queries/about', note: { en: 'Which way to search comes first, and why. In English.', ar: 'أي طريقة بحث تأتي أولًا ولماذا. بالإنجليزية.' } },
  ],
} satisfies Lesson;
