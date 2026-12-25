import { useState } from 'react';
import { useI18n, type Localized } from '../i18n';
import { RichText } from './RichText';

type Region = 'header' | 'nav' | 'main' | 'section' | 'aside' | 'footer';

const regions: Record<Region, { looks: Localized; meaning: Localized }> = {
  header: {
    looks: { en: 'Nile Bakery', ar: 'مخبز النيل' },
    meaning: { en: 'The top of the page: the name or logo of the site, and often the menu too.', ar: 'أعلى الصفحة: اسم الموقع أو شعاره، وغالبًا القائمة أيضًا.' },
  },
  nav: {
    looks: { en: 'Home, Menu, Contact', ar: 'الرئيسية، القائمة، تواصل' },
    meaning: { en: 'Short for navigation: the important links to other pages or parts. Not every link needs a `<nav>`, only the main groups.', ar: 'اختصار navigation أي التنقل: الروابط المهمة إلى صفحات أو أجزاء أخرى. لا يحتاج كل رابط إلى `<nav>` بل المجموعات الرئيسية فقط.' },
  },
  main: {
    looks: { en: 'Our bread', ar: 'خبزنا' },
    meaning: { en: 'What this page is about, and what no other page has. **There is only one per page.** Screen readers can jump straight to it.', ar: 'موضوع هذه الصفحة وما لا يوجد في غيرها. **واحد فقط في كل صفحة.** ويستطيع قارئ الشاشة القفز إليه مباشرة.' },
  },
  section: {
    looks: { en: 'Fresh today', ar: 'طازج اليوم' },
    meaning: { en: 'One topic inside the page, with its own heading. If the part would also make sense alone somewhere else, such as a news story, use `<article>`.', ar: 'موضوع واحد داخل الصفحة له عنوانه. وإذا كان الجزء مفهومًا وحده في مكان آخر، مثل خبر، فاستخدم `<article>`.' },
  },
  aside: {
    looks: { en: 'Opening hours', ar: 'أوقات العمل' },
    meaning: { en: 'Something extra next to the main topic. The page would still make sense without it.', ar: 'شيء إضافي بجانب الموضوع الرئيسي. وتبقى الصفحة مفهومة بدونه.' },
  },
  footer: {
    looks: { en: '© Nile Bakery', ar: '© مخبز النيل' },
    meaning: { en: 'The end of the page: contact details, copyright and small links.', ar: 'نهاية الصفحة: بيانات التواصل وحقوق النشر والروابط الصغيرة.' },
  },
};

/** A drawing of a web page whose regions explain themselves. */
export function RegionsFigure() {
  const { t, l } = useI18n();
  const [picked, setPicked] = useState<Region>('header');
  const region = (name: Region) => (
    <button type="button" className={`site-${name}`} aria-pressed={name === picked} onClick={() => setPicked(name)}>
      <b dir="ltr">{`<${name}>`}</b> <span>{l(regions[name].looks)}</span>
    </button>
  );
  return (
    <figure className="figure">
      <div className="mock site-map" role="group" aria-label={t('pageParts')}>
        {region('header')}
        {region('nav')}
        <div className="site-main">
          {region('main')}
          {region('section')}
        </div>
        {region('aside')}
        {region('footer')}
      </div>
      <div className="explained" aria-live="polite">
        <h3><code dir="ltr">{`<${picked}>`}</code></h3>
        <p><RichText text={l(regions[picked].meaning)} /></p>
      </div>
    </figure>
  );
}
