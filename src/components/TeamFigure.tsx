import { useState } from 'react';
import { IslandPicture } from '../art/Island';
import type { LandmarkName } from '../art/landmarks';
import { useI18n, type Localized } from '../i18n';

// Everyone here works on the same small feature: a button that saves a recipe.
const roles: { id: string; landmark: LandmarkName; name: Localized; asks: Localized; makes: Localized }[] = [
  {
    id: 'product',
    landmark: 'lighthouse',
    name: { en: 'Product manager', ar: 'مدير المنتج' },
    asks: { en: 'Do people really need to save recipes? How will we know it helped?', ar: 'هل يحتاج الناس فعلًا إلى حفظ الوصفات؟ وكيف سنعرف أن ذلك أفادهم؟' },
    makes: { en: 'A clear goal, and the order in which things get built.', ar: 'هدفًا واضحًا، وترتيب ما سيُبنى أولًا.' },
  },
  {
    id: 'design',
    landmark: 'workshop',
    name: { en: 'Designer', ar: 'المصمم' },
    asks: { en: 'Where will people look for the button? What tells them the recipe was saved?', ar: 'أين سيبحث الناس عن الزر؟ وما الذي يخبرهم بأن الوصفة حُفظت؟' },
    makes: { en: 'Drawings of every screen, tested with real people.', ar: 'رسومًا لكل شاشة، مُجربة مع أشخاص حقيقيين.' },
  },
  {
    id: 'frontend',
    landmark: 'houses',
    name: { en: 'Frontend developer', ar: 'مطور الواجهات الأمامية' },
    asks: { en: 'Does the button work on a small phone, with a keyboard, and on a slow connection?', ar: 'هل يعمل الزر على هاتف صغير، وباستخدام لوحة المفاتيح، ومع اتصال بطيء؟' },
    makes: { en: 'The button people see and press.', ar: 'الزر الذي يراه الناس ويضغطون عليه.' },
  },
  {
    id: 'backend',
    landmark: 'servers',
    name: { en: 'Backend developer', ar: 'مطور خلفية المواقع' },
    asks: { en: 'Where do we store the saved recipes, and who is allowed to see them?', ar: 'أين نخزن الوصفات المحفوظة، ومن يحق له رؤيتها؟' },
    makes: { en: 'The part of the server that remembers each person’s recipes.', ar: 'الجزء من الخادم الذي يتذكر وصفات كل شخص.' },
  },
  {
    id: 'tester',
    landmark: 'beacon',
    name: { en: 'Tester', ar: 'مختبر البرمجيات' },
    asks: { en: 'What happens if I press it ten times, or lose the connection halfway?', ar: 'ماذا يحدث لو ضغطته عشر مرات، أو انقطع الاتصال في المنتصف؟' },
    makes: { en: 'A list of problems, found before the users find them.', ar: 'قائمة بالمشكلات قبل أن يكتشفها المستخدمون.' },
  },
  {
    id: 'devops',
    landmark: 'containers',
    name: { en: 'DevOps engineer', ar: 'مهندس DevOps' },
    asks: { en: 'How do we release it without stopping the app, and undo it if it fails?', ar: 'كيف نطلقه دون إيقاف التطبيق، ونتراجع عنه إذا فشل؟' },
    makes: { en: 'An automatic, safe way from the developer’s computer to every user.', ar: 'طريقًا آليًا وآمنًا من حاسوب المطور إلى كل مستخدم.' },
  },
];

export function TeamFigure() {
  const { t, l } = useI18n();
  const [picked, setPicked] = useState(roles[0].id);
  const index = roles.findIndex((role) => role.id === picked);
  const role = roles[index];
  return (
    <figure className="figure">
      <div className="roles" role="group" aria-label={t('teamMembers')}>
        {roles.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={id === picked} onClick={() => setPicked(id)}>
            {l(name)}
          </button>
        ))}
      </div>
      <div className="role" aria-live="polite">
        <IslandPicture landmark={role.landmark} seed={index + 2} />
        <div>
          <h3>{t('teamAsks')}</h3>
          <p>{l(role.asks)}</p>
          <h3>{t('teamMakes')}</h3>
          <p>{l(role.makes)}</p>
        </div>
      </div>
    </figure>
  );
}
