import { page } from '../react';
import type { Lesson } from '../types';

export default {
  minutes: 36,
  intro: {
    en: 'A component describes the page. But some things live outside the page: a clock, the title of the tab, a connection to a server. An effect keeps such things in step with your component. It is also the tool that beginners use most often where they don’t need it.',
    ar: 'يصف المكوّن الصفحة. لكن بعض الأشياء تعيش خارجها: ساعة، أو عنوان التبويب، أو اتصال بخادم. يُبقي التأثير هذه الأشياء متوافقة مع مكوّنك. وهو أيضًا أكثر أداة يستخدمها المبتدئون حيث لا يحتاجون إليها.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Drawing must stay harmless', ar: 'يجب أن يبقى الرسم بلا آثار' } },
    { type: 'text', text: { en: 'React may run your component at any time and as often as it likes. So while drawing, a component only calculates. It doesn’t start clocks or change other things. What has to happen **because the component is on the page** goes into `useEffect`, and React runs it after drawing.', ar: 'قد تشغّل React مكوّنك في أي وقت وبأي عدد من المرات. لذلك يحسب المكوّن فقط أثناء الرسم، ولا يشغّل ساعات ولا يغيّر أشياء أخرى. وما يجب أن يحدث **لأن المكوّن موجود في الصفحة** يوضع في `useEffect`، فتشغّله React بعد الرسم.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { useEffect, useState } from "react";\n\nexport default function App() {\n  const [unread, setUnread] = useState(0);\n\n  useEffect(() => {\n    document.title = `(${unread}) Messages`;\n    console.log("The tab is now called", document.title);\n  }, [unread]);\n\n  return <button onClick={() => setUnread(unread + 1)}>New message</button>;\n}' }],
      caption: { en: 'The title of the tab is outside of React, so an effect takes care of it.', ar: 'عنوان التبويب خارج React، لذلك يتولاه تأثير.' },
    },
    { type: 'heading', text: { en: 'The list at the end says when', ar: 'القائمة في النهاية تحدد متى' } },
    {
      type: 'list',
      items: {
        en: ['`[unread]`: after the first drawing, and again whenever `unread` has changed.', '`[]`: only after the first drawing.', 'No list: after every drawing. You rarely want that.'],
        ar: ['`[unread]`: بعد أول رسم، ومرة أخرى كلما تغيّر `unread`.', '`[]`: بعد أول رسم فقط.', 'بلا قائمة: بعد كل رسم. نادرًا ما تريد ذلك.'],
      },
    },
    { type: 'text', text: { en: 'You don’t choose this list by feeling. It contains every prop and every state that the effect uses. If you leave one out, the effect keeps working with an old value.', ar: 'لا تختار هذه القائمة بالإحساس، بل تضم كل خاصية وكل حالة يستخدمها التأثير. إذا نسيت واحدة ظل التأثير يعمل بقيمة قديمة.' } },
    { type: 'heading', text: { en: 'Tidy up after yourself', ar: 'رتّب بعد نفسك' } },
    { type: 'text', text: { en: 'Whoever starts a clock has to stop it. An effect can return a function for that. React calls it **before the effect runs again** and **when the component leaves the page**.', ar: 'من يشغّل ساعة عليه أن يوقفها. يمكن للتأثير أن يعيد دالة لهذا الغرض، وتستدعيها React **قبل أن يعمل التأثير مرة أخرى** و**حين يغادر المكوّن الصفحة**.' } },
    {
      type: 'live',
      react: true,
      html: page,
      files: [{ name: 'App.tsx', code: 'import { useEffect, useState } from "react";\n\nfunction Clock() {\n  const [time, setTime] = useState(new Date());\n\n  useEffect(() => {\n    const timer = setInterval(() => {\n      console.log("tick");\n      setTime(new Date());\n    }, 1000);\n    return () => clearInterval(timer);\n  }, []);\n\n  return <p>{time.toLocaleTimeString()}</p>;\n}\n\nexport default function App() {\n  const [open, setOpen] = useState(true);\n  return (\n    <>\n      <button onClick={() => setOpen(!open)}>{open ? "Hide" : "Show"}</button>\n      {open && <Clock />}\n    </>\n  );\n}' }],
      caption: { en: 'Remove the `return` line, then hide and show the clock a few times. Watch the output: the old clocks go on ticking.', ar: 'احذف سطر `return` ثم أخفِ الساعة وأظهرها عدة مرات. راقب الناتج: تستمر الساعات القديمة في الدق.' },
    },
    { type: 'note', text: { en: 'While you develop, React often starts each effect twice (`StrictMode`). It does that on purpose. If something breaks, the tidying up is missing.', ar: 'أثناء التطوير تشغّل React كل تأثير مرتين غالبًا (`StrictMode`)، وتفعل ذلك عمدًا. إذا تعطل شيء فالترتيب بعد التأثير ناقص.' } },
    { type: 'heading', text: { en: 'Changing state from the previous one', ar: 'تغيير الحالة انطلاقًا من سابقتها' } },
    { type: 'text', text: { en: 'Inside a clock, `seconds` is the value from when the clock was started. Give the function a function instead, and React passes in the newest value: `setSeconds((old) => old + 1)`.', ar: 'داخل الساعة تكون `seconds` هي القيمة وقت تشغيلها. أعطِ الدالة دالة بدلًا من ذلك فتمرر React إليها أحدث قيمة: `setSeconds((old) => old + 1)`.' } },
    { type: 'heading', text: { en: 'When you don’t need an effect', ar: 'متى لا تحتاج إلى تأثير' } },
    { type: 'code', language: 'tsx', code: '// Not like this: an extra state and an extra drawing\nconst [total, setTotal] = useState(0);\nuseEffect(() => {\n  setTotal(price * count);\n}, [price, count]);\n\n// Calculate it\nconst total = price * count;' },
    {
      type: 'list',
      items: {
        en: ['Something **follows from** props or state? Calculate it while drawing.', 'Something happens **because of a click**? Do it in the function of the click.', 'Something **outside of React** has to match the component? Now it is an effect.'],
        ar: ['هل **ينتج** الشيء عن الخصائص أو الحالة؟ احسبه أثناء الرسم.', 'هل يحدث الشيء **بسبب نقرة**؟ افعله في دالة النقر.', 'هل يجب أن يوافق شيء **خارج React** المكوّن؟ هذا هو التأثير.'],
      },
    },
  ],
  exercise: {
    type: 'live',
    react: true,
    task: { en: 'Build the countdown before a race: 3, 2, 1, Go!', ar: 'ابنِ العد التنازلي قبل السباق: 3، 2، 1، Go!' },
    steps: {
      en: ['`Start` lets the countdown run: every second, `.number` shows one less.', '`Pause` stops it, and `Start` goes on from there. One button with two texts is enough.', 'At 0 the page shows `Go!` instead of the number, and no clock is running any more.', 'The title of the tab always shows the same as `.number`.', 'If the countdown is hidden while it runs, its clock has to stop.'],
      ar: ['يشغّل `Start` العد: كل ثانية يعرض `.number` رقمًا أقل بواحد.', 'يوقفه `Pause`، ويكمل `Start` من حيث توقف. يكفي زر واحد بنصين.', 'عند 0 تعرض الصفحة `Go!` بدل الرقم، ولا تبقى أي ساعة تعمل.', 'يعرض عنوان التبويب دائمًا ما يعرضه `.number`.', 'إذا أُخفي العد وهو يعمل فيجب أن تتوقف ساعته.'],
    },
    html: page,
    css: '.number{margin:12px 0;font-size:4rem;font-weight:800;line-height:1}',
    files: [
      { name: 'App.tsx', code: 'import { useState } from "react";\nimport Countdown from "./Countdown.tsx";\n\nexport default function App() {\n  const [visible, setVisible] = useState(true);\n  return (\n    <main>\n      {visible && <Countdown />}\n      <button className="hide" onClick={() => setVisible(!visible)}>\n        {visible ? "Hide" : "Show"}\n      </button>\n    </main>\n  );\n}\n' },
      { name: 'Countdown.tsx', code: 'import { useEffect, useState } from "react";\n\nexport default function Countdown() {\n  const [seconds, setSeconds] = useState(3);\n  const [running, setRunning] = useState(false);\n\n  // The clock\n\n  // The title of the tab\n\n  return (\n    <section>\n      <p className="number">{seconds}</p>\n      <button className="start">Start</button>\n    </section>\n  );\n}\n' },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { useState } from "react";\nimport Countdown from "./Countdown.tsx";\n\nexport default function App() {\n  const [visible, setVisible] = useState(true);\n  return (\n    <main>\n      {visible && <Countdown />}\n      <button className="hide" onClick={() => setVisible(!visible)}>\n        {visible ? "Hide" : "Show"}\n      </button>\n    </main>\n  );\n}\n' },
      { name: 'Countdown.tsx', code: 'import { useEffect, useState } from "react";\n\nexport default function Countdown() {\n  const [seconds, setSeconds] = useState(3);\n  const [running, setRunning] = useState(false);\n  const ticking = running && seconds > 0;\n  const text = seconds > 0 ? String(seconds) : "Go!";\n\n  // The clock\n  useEffect(() => {\n    if (!ticking) return;\n    const timer = setInterval(() => setSeconds((old) => old - 1), 1000);\n    return () => clearInterval(timer);\n  }, [ticking]);\n\n  // The title of the tab\n  useEffect(() => {\n    document.title = text;\n  }, [text]);\n\n  return (\n    <section>\n      <p className="number">{text}</p>\n      <button className="start" onClick={() => setRunning(!running)}>\n        {running ? "Pause" : "Start"}\n      </button>\n    </section>\n  );\n}\n' },
    ],
    checks: [
      { label: { en: 'Nothing runs before `Start`, and the title already shows 3', ar: 'لا شيء يعمل قبل `Start`، والعنوان يعرض 3' }, test: async ({ text, until, wait }) => {
        const ready = await until(() => text('.number') === '3' && document.title === '3');
        await wait(1200);
        return ready && text('.number') === '3';
      } },
      { label: { en: 'It counts 3, 2, 1, Go! and stops there, and the title counts too', ar: 'يعد 3، 2، 1، Go! ثم يتوقف، والعنوان يعد معه' }, test: async ({ click, text, until, wait }) => {
        await until(() => text('.number') === '3');
        const start = performance.now();
        click('.start');
        for (const next of ['2', '1', 'Go!']) if (!(await until(() => text('.number') === next && document.title === next, 1600))) return false;
        const spent = performance.now() - start;
        await wait(1200);
        return spent > 2500 && text('.number') === 'Go!';
      } },
      { label: { en: '`Pause` stops it, and `Start` goes on', ar: 'يوقفه `Pause` ويكمله `Start`' }, test: async ({ click, text, until, wait }) => {
        await until(() => text('.number') === '3');
        click('.start');
        if (!(await until(() => text('.number') === '2' && text('.start') === 'Pause', 1600))) return false;
        click('.start');
        await wait(1300);
        const stopped = text('.number') === '2' && text('.start') === 'Start';
        click('.start');
        return stopped && until(() => text('.number') === '1', 1600);
      } },
      { label: { en: 'Hiding it stops the clock', ar: 'يوقف الإخفاء الساعة' }, test: async ({ click, one, text, until }) => {
        // Counts the clocks that are running.
        const clocks = new Set<unknown>();
        const scope = window as any;
        for (const kind of ['Interval', 'Timeout']) {
          const set = scope[`set${kind}`];
          const clear = scope[`clear${kind}`];
          scope[`set${kind}`] = (run: () => void, time: number) => {
            const id = set(() => {
              if (kind === 'Timeout') clocks.delete(id);
              run();
            }, time);
            clocks.add(id);
            return id;
          };
          scope[`clear${kind}`] = (id: number) => {
            clocks.delete(id);
            clear(id);
          };
        }
        await until(() => text('.number') === '3');
        click('.start');
        if (!(await until(() => text('.number') === '2', 1600))) return false;
        const ticking = clocks.size === 1;
        click('.hide');
        return ticking && until(() => !one('.number') && clocks.size === 0);
      } },
    ],
  },
  quiz: [
    {
      text: { en: '`fullName` is made of `first` and `last`, which are both state. What do you do?', ar: 'يتكون `fullName` من `first` و`last` وكلاهما حالة. ماذا تفعل؟' },
      options: [
        { text: { en: 'An effect that sets a third state', ar: 'تأثير يضبط حالة ثالثة' }, why: { en: 'It works, but the page is drawn twice, and there is more to go wrong.', ar: 'يعمل، لكن الصفحة تُرسم مرتين وتزيد فرص الخطأ.' } },
        { text: { en: '`const fullName = first + " " + last;`', ar: '`const fullName = first + " " + last;`' }, correct: true, why: { en: 'Right. It follows from what you already have.', ar: 'صحيح. فهو ينتج عما لديك.' } },
        { text: { en: 'An effect with an empty list', ar: 'تأثير بقائمة فارغة' }, why: { en: 'Then it would never change after the first time.', ar: 'عندها لن يتغير بعد المرة الأولى.' } },
      ],
    },
    {
      text: { en: 'When does React call the function that an effect returns?', ar: 'متى تستدعي React الدالة التي يعيدها التأثير؟' },
      options: [
        { text: { en: 'Before the effect runs again, and when the component goes away', ar: 'قبل تشغيل التأثير مجددًا وعند زوال المكوّن' }, correct: true, why: { en: 'Right. That way there is never more than one clock.', ar: 'صحيح. وهكذا لا توجد أكثر من ساعة أبدًا.' } },
        { text: { en: 'Right after the effect', ar: 'بعد التأثير مباشرة' }, why: { en: 'Then the clock would stop before its first tick.', ar: 'عندها تتوقف الساعة قبل أول دقة.' } },
        { text: { en: 'Only when the tab is closed', ar: 'عند إغلاق التبويب فقط' }, why: { en: 'Components also come and go while the page stays open.', ar: 'تأتي المكوّنات وتذهب أيضًا والصفحة مفتوحة.' } },
      ],
    },
    {
      text: { en: 'A click on "Buy" should send an order. Where does that code go?', ar: 'يجب أن ترسل نقرة على «شراء» طلبًا. أين توضع هذه الشيفرة؟' },
      options: [
        { text: { en: 'In an effect that watches `bought`', ar: 'في تأثير يراقب `bought`' }, why: { en: 'It could run at other times too, and order twice.', ar: 'قد يعمل في أوقات أخرى أيضًا فيطلب مرتين.' } },
        { text: { en: 'Directly in the component', ar: 'في المكوّن مباشرة' }, why: { en: 'Then each drawing would order something.', ar: 'عندها يطلب كل رسم شيئًا.' } },
        { text: { en: 'In the function that `onClick` calls', ar: 'في الدالة التي يستدعيها `onClick`' }, correct: true, why: { en: 'Right. It happens because of the click, not because the component is there.', ar: 'صحيح. يحدث بسبب النقرة لا بسبب وجود المكوّن.' } },
      ],
    },
  ],
  reading: [
    { title: 'Synchronizing with Effects', source: 'React', url: 'https://react.dev/learn/synchronizing-with-effects', note: { en: 'The official chapter. In English.', ar: 'الفصل الرسمي. بالإنجليزية.' } },
    { title: 'You Might Not Need an Effect', source: 'React', url: 'https://react.dev/learn/you-might-not-need-an-effect', note: { en: 'Many examples with a better way for each. In English.', ar: 'أمثلة كثيرة مع طريقة أفضل لكل منها. بالإنجليزية.' } },
  ],
} satisfies Lesson;
