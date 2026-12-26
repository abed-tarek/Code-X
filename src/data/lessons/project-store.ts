import type { Reply } from '../../live/page';
import { page } from '../react';
import type { Lesson } from '../types';

const server: Reply[] = [
  {
    url: 'api/products',
    body: [
      { id: 1, name: 'Desk lamp', kind: 'home', price: 450 },
      { id: 2, name: 'Teapot', kind: 'kitchen', price: 280 },
      { id: 3, name: 'Wool blanket', kind: 'home', price: 900 },
      { id: 4, name: 'Coffee cups', kind: 'kitchen', price: 160 },
      { id: 5, name: 'Notebook', kind: 'office', price: 75 },
    ],
  },
  { url: 'api/orders', body: { number: 1042 }, status: 201 },
];

const product = 'export interface Product {\n  id: number;\n  name: string;\n  kind: string;\n  price: number;\n}\n\n/** How many of each product, by its id. */\nexport type Cart = Record<string, number>;\n';

export default {
  minutes: 120,
  intro: {
    en: 'This is the project people ask about in interviews: a small shop with products from a server, a filter, a cart that survives a reload, and a checkout. You already know every part. Now you put them together.',
    ar: 'هذا هو المشروع الذي يسألون عنه في المقابلات: متجر صغير بمنتجات من خادم، ومرشّح، وسلة تبقى بعد إعادة التحميل، وإتمام للطلب. أنت تعرف كل جزء، والآن تجمعها معًا.',
  },
  blocks: [
    { type: 'heading', text: { en: 'Plan before you type', ar: 'خطط قبل أن تكتب' } },
    { type: 'text', text: { en: 'Draw the two pages, put a frame around each part, and ask for every value: who needs it?', ar: 'ارسم الصفحتين وضع إطارًا حول كل جزء، واسأل عن كل قيمة: من يحتاج إليها؟' } },
    {
      type: 'list',
      items: {
        en: ['The **products** are needed by the shop and by the cart, which shows names and prices. They live in `App`.', 'The **cart** is needed by the header, the shop and the cart page. It lives in `App` too.', 'The **filter** only matters in the shop. It lives there.', 'The **total** and the **number in the header** follow from the cart. They live nowhere, you calculate them.'],
        ar: ['يحتاج إلى **المنتجات** المتجر والسلة التي تعرض الأسماء والأسعار، فتعيش في `App`.', 'يحتاج إلى **السلة** رأس الصفحة والمتجر وصفحة السلة، فتعيش في `App` أيضًا.', 'لا يهم **المرشّح** إلا المتجر، فيعيش هناك.', '**المجموع** و**العدد في رأس الصفحة** ينتجان عن السلة، فلا يعيشان في أي مكان بل تحسبهما.'],
      },
    },
    { type: 'heading', text: { en: 'Keep the cart small', ar: 'اجعل السلة صغيرة' } },
    { type: 'text', text: { en: 'The cart doesn’t store names or prices, only how many of which `id`: `{ "2": 3 }` means three teapots. If a price changes on the server, the cart is right by itself.', ar: 'لا تخزّن السلة أسماء ولا أسعارًا، بل عدد كل `id` فقط: تعني `{ "2": 3 }` ثلاثة أباريق شاي. إذا تغيّر سعر على الخادم صحّت السلة وحدها.' } },
    { type: 'heading', text: { en: 'Rules without React', ar: 'قواعد بلا React' } },
    { type: 'text', text: { en: 'Adding and calculating have nothing to do with the page. Put them in plain functions in `cart.ts`. They are easy to understand there and easy to test.', ar: 'لا علاقة للإضافة والحساب بالصفحة. ضعها في دوال عادية في `cart.ts`، فهي هناك سهلة الفهم وسهلة الاختبار.' } },
    {
      type: 'play',
      code: '// A copy of the object with one value changed.\n// Square brackets use what is in the variable as the name.\nconst cart = { 2: 1, 5: 4 };\nconst id = 2;\n\nconst more = { ...cart, [id]: cart[id] + 1 };\nconsole.log(more);\n\n// A copy without one name\nconst { [id]: gone, ...rest } = cart;\nconsole.log(rest);\n\n// Something that isn\'t there yet counts as 0\nconsole.log(cart[9] ?? 0);',
      caption: { en: 'These three tricks are all you need for `change`.', ar: 'هذه الحيل الثلاث هي كل ما تحتاجه في `change`.' },
    },
    { type: 'heading', text: { en: 'Start with the memory', ar: 'ابدأ بالذاكرة' } },
    { type: 'text', text: { en: 'If you give `useState` a function, React calls it once, for the first value. That is the right moment to read `localStorage`. An effect then saves every change.', ar: 'إذا أعطيت `useState` دالة استدعتها React مرة واحدة للحصول على القيمة الأولى. هذه هي اللحظة المناسبة لقراءة `localStorage`. ثم يحفظ تأثير كل تغيير.' } },
    { type: 'code', language: 'tsx', code: 'const [cart, setCart] = useState<Cart>(() => {\n  const saved = localStorage.getItem("cart");\n  return saved ? JSON.parse(saved) : {};\n});\n\nuseEffect(() => {\n  localStorage.setItem("cart", JSON.stringify(cart));\n}, [cart]);' },
    { type: 'heading', text: { en: 'Build it in this order', ar: 'ابنِه بهذا الترتيب' } },
    {
      type: 'list',
      items: {
        en: ['First show the products, without a cart. Then the filter.', 'Then `cart.ts`, and the number in the header.', 'Then the cart page, and after it the checkout.', 'Run it after each step. If something breaks, you know where to look.'],
        ar: ['اعرض المنتجات أولًا دون سلة، ثم المرشّح.', 'ثم `cart.ts` والعدد في رأس الصفحة.', 'ثم صفحة السلة وبعدها إتمام الطلب.', 'شغّل بعد كل خطوة، فإذا تعطل شيء عرفت أين تبحث.'],
      },
    },
    { type: 'note', text: { en: 'A real shop never trusts prices from the browser, because anybody can change them there. The app sends what was ordered, and the server calculates the total again.', ar: 'لا يثق متجر حقيقي بأسعار قادمة من المتصفح لأن أي شخص يستطيع تغييرها هناك. يرسل التطبيق ما طُلب ويحسب الخادم المجموع من جديد.' } },
  ],
  exercise: {
    type: 'live',
    react: true,
    server,
    storage: true,
    task: { en: 'Build the shop. The files are ready, and so are the types.', ar: 'ابنِ المتجر. الملفات جاهزة وكذلك الأنواع.' },
    steps: {
      en: [
        'Load the products from `/api/products`. Show `.waiting` until they are here, and `.problem` if it fails.',
        '`/` shows each product as `.product` with name, price and a button `.add`. The `select` shows only one `kind`, or all.',
        'In `cart.ts`, `change` returns a new cart with more or fewer of a product. At 0 it disappears. `count` and `total` add up.',
        '`.cart-count` in the header shows how many things are in the cart. It is still right after a reload.',
        '`/cart` shows each product as `.line` with `.quantity` and the buttons `.more` and `.less`, and below them `.total`. An empty cart shows `.empty`.',
        'The form asks for a name and an address, both `required`. Sending it posts the order to `/api/orders`, empties the cart and shows the order number in `.thanks`.',
      ],
      ar: [
        'حمّل المنتجات من `/api/products`. اعرض `.waiting` حتى تصل، و`.problem` إذا فشل ذلك.',
        'يعرض `/` كل منتج في `.product` مع الاسم والسعر وزر `.add`. يعرض `select` نوعًا واحدًا `kind` أو الكل.',
        'في `cart.ts` تعيد `change` سلة جديدة فيها أكثر أو أقل من منتج، وعند 0 يختفي. وتجمع `count` و`total`.',
        'يعرض `.cart-count` في رأس الصفحة عدد الأشياء في السلة، ويبقى صحيحًا بعد إعادة التحميل.',
        'يعرض `/cart` كل منتج في `.line` مع `.quantity` والزرين `.more` و`.less`، وتحتها `.total`. السلة الفارغة تعرض `.empty`.',
        'يطلب النموذج الاسم والعنوان وكلاهما `required`. يرسل النموذج الطلب إلى `/api/orders` بطريقة POST، ويفرغ السلة، ويعرض رقم الطلب في `.thanks`.',
      ],
    },
    html: page,
    css: 'header{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-bottom:12px;border-bottom:2px solid #dfeef0}header a{color:inherit;font-weight:700}.products{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:16px}.product{padding:16px;border-radius:16px;background:#eaf6f3}.product h2{margin:0;font-size:1.1rem}.line{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-block:10px}.line>span:first-child{flex:1}form.checkout{display:grid;gap:12px;max-width:320px;margin-top:20px}form.checkout label{display:grid}.problem{color:#a3261b}',
    files: [
      { name: 'App.tsx', code: 'import { BrowserRouter, Link, Route, Routes } from "react-router";\nimport CartPage from "./CartPage.tsx";\nimport Shop from "./Shop.tsx";\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <header>\n        <Link to="/">Nile Shop</Link>\n        <Link to="/cart">\n          Cart (<span className="cart-count">0</span>)\n        </Link>\n      </header>\n      <Routes>\n        <Route path="/" element={<Shop />} />\n        <Route path="/cart" element={<CartPage />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n' },
      { name: 'Shop.tsx', code: 'export default function Shop() {\n  return (\n    <main>\n      <h1>Products</h1>\n    </main>\n  );\n}\n' },
      { name: 'CartPage.tsx', code: 'export default function CartPage() {\n  return (\n    <main>\n      <h1>Your cart</h1>\n    </main>\n  );\n}\n' },
      { name: 'cart.ts', code: 'import type { Cart, Product } from "./types.ts";\n\n/** A new cart with `by` more of a product. Fewer, if `by` is negative. */\nexport function change(cart: Cart, id: number, by: number): Cart {\n  return cart;\n}\n\n/** How many things are in the cart. */\nexport function count(cart: Cart): number {\n  return 0;\n}\n\n/** What everything costs together. */\nexport function total(cart: Cart, products: Product[]): number {\n  return 0;\n}\n' },
      { name: 'types.ts', code: product },
    ],
    solution: [
      { name: 'App.tsx', code: 'import { useEffect, useState } from "react";\nimport { BrowserRouter, Link, Route, Routes } from "react-router";\nimport CartPage from "./CartPage.tsx";\nimport Shop from "./Shop.tsx";\nimport { change, count } from "./cart.ts";\nimport type { Cart, Product } from "./types.ts";\n\ntype State =\n  | { status: "waiting" }\n  | { status: "failed" }\n  | { status: "ready"; products: Product[] };\n\nexport default function App() {\n  const [state, setState] = useState<State>({ status: "waiting" });\n  const [cart, setCart] = useState<Cart>(() => {\n    const saved = localStorage.getItem("cart");\n    return saved ? JSON.parse(saved) : {};\n  });\n\n  useEffect(() => {\n    async function load() {\n      try {\n        const response = await fetch("/api/products");\n        if (!response.ok) throw new Error(`Status ${response.status}`);\n        setState({ status: "ready", products: await response.json() });\n      } catch {\n        setState({ status: "failed" });\n      }\n    }\n    load();\n  }, []);\n\n  useEffect(() => {\n    localStorage.setItem("cart", JSON.stringify(cart));\n  }, [cart]);\n\n  const add = (id: number, by: number) => setCart((old) => change(old, id, by));\n\n  return (\n    <BrowserRouter>\n      <header>\n        <Link to="/">Nile Shop</Link>\n        <Link to="/cart">\n          Cart (<span className="cart-count">{count(cart)}</span>)\n        </Link>\n      </header>\n      {state.status === "waiting" && <p className="waiting">Opening the shop…</p>}\n      {state.status === "failed" && <p className="problem">The shop is closed right now. Try again later.</p>}\n      {state.status === "ready" && (\n        <Routes>\n          <Route path="/" element={<Shop products={state.products} onAdd={(id) => add(id, 1)} />} />\n          <Route\n            path="/cart"\n            element={<CartPage products={state.products} cart={cart} onChange={add} onOrdered={() => setCart({})} />}\n          />\n          <Route path="*" element={<p>This page doesn’t exist.</p>} />\n        </Routes>\n      )}\n    </BrowserRouter>\n  );\n}\n' },
      { name: 'Shop.tsx', code: 'import { useState } from "react";\nimport type { Product } from "./types.ts";\n\ninterface ShopProps {\n  products: Product[];\n  onAdd: (id: number) => void;\n}\n\nexport default function Shop({ products, onAdd }: ShopProps) {\n  const [kind, setKind] = useState("all");\n  const kinds = [...new Set(products.map((product) => product.kind))];\n  const shown = products.filter((product) => kind === "all" || product.kind === kind);\n\n  return (\n    <main>\n      <h1>Products</h1>\n      <label>\n        Show{" "}\n        <select value={kind} onChange={(event) => setKind(event.target.value)}>\n          <option value="all">everything</option>\n          {kinds.map((name) => (\n            <option key={name} value={name}>{name}</option>\n          ))}\n        </select>\n      </label>\n      <div className="products">\n        {shown.map((product) => (\n          <article key={product.id} className="product">\n            <h2>{product.name}</h2>\n            <p>{product.price} pounds</p>\n            <button className="add" onClick={() => onAdd(product.id)}>Add to cart</button>\n          </article>\n        ))}\n      </div>\n    </main>\n  );\n}\n' },
      { name: 'CartPage.tsx', code: 'import { useState } from "react";\nimport { total } from "./cart.ts";\nimport type { Cart, Product } from "./types.ts";\n\ninterface CartPageProps {\n  products: Product[];\n  cart: Cart;\n  onChange: (id: number, by: number) => void;\n  onOrdered: () => void;\n}\n\nexport default function CartPage({ products, cart, onChange, onOrdered }: CartPageProps) {\n  const [order, setOrder] = useState<number | null>(null);\n  const [sending, setSending] = useState(false);\n  const [failed, setFailed] = useState(false);\n  const lines = products.filter((product) => cart[product.id]);\n\n  async function send(event: React.FormEvent<HTMLFormElement>) {\n    event.preventDefault();\n    const { name, address } = Object.fromEntries(new FormData(event.currentTarget));\n    setSending(true);\n    setFailed(false);\n    try {\n      const response = await fetch("/api/orders", {\n        method: "POST",\n        headers: { "content-type": "application/json" },\n        body: JSON.stringify({ name, address, cart }),\n      });\n      if (!response.ok) throw new Error(`Status ${response.status}`);\n      const answer: { number: number } = await response.json();\n      setOrder(answer.number);\n      onOrdered();\n    } catch {\n      setFailed(true);\n    }\n    setSending(false);\n  }\n\n  if (order !== null) return <p className="thanks">Thank you! Your order has the number {order}.</p>;\n  if (lines.length === 0) return <p className="empty">Your cart is empty.</p>;\n\n  return (\n    <main>\n      <h1>Your cart</h1>\n      {lines.map((product) => (\n        <div key={product.id} className="line">\n          <span>{product.name}</span>\n          <button className="less" aria-label={`One ${product.name} less`} onClick={() => onChange(product.id, -1)}>−</button>\n          <span className="quantity">{cart[product.id]}</span>\n          <button className="more" aria-label={`One more ${product.name}`} onClick={() => onChange(product.id, 1)}>+</button>\n        </div>\n      ))}\n      <p>\n        Total: <strong className="total">{total(cart, products)}</strong> pounds\n      </p>\n      <form className="checkout" onSubmit={send}>\n        <label>Name <input name="name" autoComplete="name" required /></label>\n        <label>Address <input name="address" autoComplete="street-address" required /></label>\n        <button disabled={sending}>{sending ? "Sending…" : "Order now"}</button>\n        {failed && <p className="problem">The order didn’t arrive. Try again.</p>}\n      </form>\n    </main>\n  );\n}\n' },
      { name: 'cart.ts', code: 'import type { Cart, Product } from "./types.ts";\n\n/** A new cart with `by` more of a product. Fewer, if `by` is negative. */\nexport function change(cart: Cart, id: number, by: number): Cart {\n  const next = (cart[id] ?? 0) + by;\n  if (next > 0) return { ...cart, [id]: next };\n  const { [id]: gone, ...rest } = cart;\n  return rest;\n}\n\n/** How many things are in the cart. */\nexport function count(cart: Cart): number {\n  return Object.values(cart).reduce((sum, number) => sum + number, 0);\n}\n\n/** What everything costs together. */\nexport function total(cart: Cart, products: Product[]): number {\n  return products.reduce((sum, product) => sum + product.price * (cart[product.id] ?? 0), 0);\n}\n' },
      { name: 'types.ts', code: product },
    ],
    checks: [
      { label: { en: '`cart.ts` calculates correctly and never changes the old cart', ar: 'تحسب `cart.ts` بشكل صحيح ولا تغيّر السلة القديمة' }, test: async ({ load }) => {
        const { change, count, total } = await load('cart.ts');
        const old = { 1: 2, 5: 1 };
        const shop = [{ id: 1, name: 'a', kind: 'x', price: 10 }, { id: 5, name: 'b', kind: 'x', price: 3 }, { id: 7, name: 'c', kind: 'x', price: 99 }];
        const more = change(old, 5, 1);
        const fewer = change(old, 5, -1);
        return JSON.stringify(old) === '{"1":2,"5":1}' && more[5] === 2 && more[1] === 2 && !('5' in fewer) && fewer[1] === 2 && change({}, 3, 1)[3] === 1 && count(old) === 3 && count({}) === 0 && total(old, shop) === 23;
      } },
      { label: { en: 'After `.waiting` come five products with their prices', ar: 'بعد `.waiting` تظهر خمسة منتجات بأسعارها' }, test: async ({ all, one, until }) => {
        const waited = await until(() => one('.waiting') && all('.product').length === 0, 350);
        return waited && until(() => all('.product').length === 5 && !one('.waiting') && all('.product')[1].textContent!.includes('Teapot') && all('.product')[1].textContent!.includes('280'), 2000);
      } },
      { label: { en: 'The filter shows only the kitchen, and then everything again', ar: 'يعرض المرشّح المطبخ فقط ثم الكل مجددًا' }, test: async ({ all, one, until }) => {
        await until(() => all('.product').length === 5, 2000);
        const field = one<HTMLSelectElement>('select')!;
        const pick = (index: number) => {
          field.selectedIndex = index;
          field.dispatchEvent(new Event('change', { bubbles: true }));
        };
        const every = field.selectedIndex;
        pick([...field.options].findIndex((option) => option.value === 'kitchen' || option.text.trim().toLowerCase() === 'kitchen'));
        const kitchen = await until(() => all('.product').length === 2 && all('.product')[0].textContent!.includes('Teapot') && all('.product')[1].textContent!.includes('Coffee cups'));
        pick(every);
        return kitchen && until(() => all('.product').length === 5);
      } },
      { label: { en: 'If the server fails, `.problem` appears', ar: 'إذا فشل الخادم يظهر `.problem`' }, trouble: 'error', test: async ({ all, one, until }) => until(() => one('.problem') && !one('.waiting') && all('.product').length === 0, 2500) },
      { label: { en: 'Two lamps and a teapot: 3 in the header, 1180 in the cart', ar: 'مصباحان وإبريق شاي: 3 في رأس الصفحة و1180 في السلة' }, test: async ({ all, text, click, until }) => {
        await until(() => all('.add').length === 5, 2000);
        const none = text('.cart-count') === '0';
        all('.add')[0].click();
        await until(() => text('.cart-count') === '1');
        all('.add')[0].click();
        all('.add')[1].click();
        const three = await until(() => text('.cart-count') === '3');
        click('header a[href="/cart"]');
        return none && three && until(() => all('.line').length === 2 && all('.quantity').map((item) => item.textContent!.trim()).join() === '2,1' && text('.total').replace(/\D/g, '') === '1180');
      } },
      { label: { en: '`.more` and `.less` work, until the cart is `.empty`', ar: 'يعمل `.more` و`.less` حتى تصبح السلة `.empty`' }, test: async ({ all, one, text, click, until }) => {
        await until(() => all('.add').length === 5, 2000);
        all('.add')[4].click();
        await until(() => text('.cart-count') === '1');
        click('header a[href="/cart"]');
        const early = !(await until(() => all('.line').length === 1)) || one('.empty') !== null;
        click('.more');
        const more = await until(() => text('.quantity') === '2' && text('.total').replace(/\D/g, '') === '150');
        click('.less');
        await until(() => text('.quantity') === '1');
        click('.less');
        return !early && more && until(() => one('.empty') && all('.line').length === 0 && text('.cart-count') === '0');
      } },
      { label: { en: 'The cart survives a reload', ar: 'تبقى السلة بعد إعادة التحميل' }, test: async ({ all, text, until, wait }) => {
        await until(() => all('.add').length === 5, 2000);
        all('.add')[2].click();
        const one = await until(() => text('.cart-count') === '1');
        await wait(50);
        return one;
      }, again: async ({ all, text, click, until }) => {
        const kept = await until(() => text('.cart-count') === '1');
        click('header a[href="/cart"]');
        return kept && until(() => all('.line').length === 1 && all('.line')[0].textContent!.includes('Wool blanket'), 2000);
      } },
      { label: { en: 'An order gets a number, and the cart is empty afterwards', ar: 'يحصل الطلب على رقم وتفرغ السلة بعده' }, test: async ({ all, one, text, click, type, send, asked, until, wait, reloaded }) => {
        await until(() => all('.add').length === 5, 2000);
        all('.add')[3].click();
        await until(() => text('.cart-count') === '1');
        click('header a[href="/cart"]');
        await until(() => all('main form input').length === 2);
        const fields = all<HTMLInputElement>('main form input');
        // Without a name, the browser itself must stop the order.
        send('main form');
        await wait(50);
        const stopped = fields.every((field) => field.required) && !asked.some((address) => address.includes('orders'));
        fields.forEach((field, i) => (field.id = `check-${i}`));
        type('#check-0', 'Lina');
        await wait(30);
        type('#check-1', 'Nile Street 5');
        await wait(30);
        send('main form');
        return stopped && !reloaded() && until(() => text('.thanks').includes('1042') && text('.cart-count') === '0' && !one('.line') && asked.filter((address) => address.includes('orders')).length === 1, 2500);
      } },
    ],
  },
  quiz: [
    {
      text: { en: 'Why does the cart live in `App` and not in `CartPage`?', ar: 'لماذا تعيش السلة في `App` لا في `CartPage`؟' },
      options: [
        { text: { en: 'Because the header and the shop need it too', ar: 'لأن رأس الصفحة والمتجر يحتاجان إليها أيضًا' }, correct: true, why: { en: 'Right. And `CartPage` disappears when you leave it, with everything it remembers.', ar: 'صحيح. كما أن `CartPage` يختفي حين تغادره ومعه كل ما يتذكره.' } },
        { text: { en: 'Because state is only allowed in `App`', ar: 'لأن الحالة مسموحة في `App` فقط' }, why: { en: 'Every component may have state. The filter lives in `Shop`.', ar: 'يمكن لأي مكوّن أن تكون له حالة. المرشّح يعيش في `Shop`.' } },
        { text: { en: 'Because it is faster', ar: 'لأنه أسرع' }, why: { en: 'It is about who needs it, not about speed.', ar: 'المسألة من يحتاج إليها لا السرعة.' } },
      ],
    },
    {
      text: { en: 'Why doesn’t the cart store the prices?', ar: 'لماذا لا تخزّن السلة الأسعار؟' },
      options: [
        { text: { en: 'Numbers can’t be stored in `localStorage`', ar: 'لا يمكن تخزين الأعداد في `localStorage`' }, why: { en: 'With `JSON.stringify` they can.', ar: 'يمكن ذلك مع `JSON.stringify`.' } },
        { text: { en: 'They would be out of date if the shop changes them', ar: 'ستصبح قديمة إذا غيّرها المتجر' }, correct: true, why: { en: 'Right. Every fact has one home, here the product.', ar: 'صحيح. لكل معلومة بيت واحد، وهو هنا المنتج.' } },
        { text: { en: 'The price is a secret', ar: 'السعر سر' }, why: { en: 'Everybody sees it in the shop.', ar: 'يراه الجميع في المتجر.' } },
      ],
    },
    {
      text: { en: 'What is the advantage of keeping `change` and `total` outside of the components?', ar: 'ما فائدة إبقاء `change` و`total` خارج المكوّنات؟' },
      options: [
        { text: { en: 'React demands it', ar: 'لأن React تفرض ذلك' }, why: { en: 'React doesn’t mind where your functions are.', ar: 'لا يهم React أين تقع دوالك.' } },
        { text: { en: 'The page needs less memory', ar: 'تحتاج الصفحة إلى ذاكرة أقل' }, why: { en: 'You wouldn’t notice a difference.', ar: 'لن تلاحظ فرقًا.' } },
        { text: { en: 'You can understand and test them without a page', ar: 'يمكنك فهمها واختبارها دون صفحة' }, correct: true, why: { en: 'Right. That will help you in the next stage, about testing.', ar: 'صحيح. وسيفيدك ذلك في المرحلة التالية عن الاختبار.' } },
      ],
    },
  ],
  reading: [
    { title: 'Choosing the State Structure', source: 'React', url: 'https://react.dev/learn/choosing-the-state-structure', note: { en: 'Five rules for good state. In English.', ar: 'خمس قواعد لحالة جيدة. بالإنجليزية.' } },
    { title: 'Build a React app from Scratch', source: 'React', url: 'https://react.dev/learn/build-a-react-app-from-scratch', note: { en: 'How to start the shop on your own computer. In English.', ar: 'كيف تبدأ المتجر على حاسوبك. بالإنجليزية.' } },
  ],
} satisfies Lesson;
