import { useState } from 'react';
import { useI18n, type Localized } from '../i18n';
import { Icon } from './Icon';
import { RichText } from './RichText';

type Part = 'files' | 'tab' | 'code' | 'panel' | 'status';

const parts: Record<Part, { name: Localized; meaning: Localized }> = {
  files: {
    name: { en: 'Explorer', ar: 'مستكشف الملفات (Explorer)' },
    meaning: { en: 'Every file in the folder you opened. Click one to open it. You also make, rename and delete files here.', ar: 'كل ملفات المجلد الذي فتحته. اضغط على ملف لفتحه. ومن هنا أيضًا تنشئ الملفات وتعيد تسميتها وتحذفها.' },
  },
  tab: {
    name: { en: 'Tabs', ar: 'علامات التبويب (Tabs)' },
    meaning: { en: 'The files you have open. **A dot on the tab means the file is not saved yet.** Forgetting to save is the most common reason a change "doesn’t work".', ar: 'الملفات المفتوحة. **النقطة على علامة التبويب تعني أن الملف لم يُحفظ بعد.** ونسيان الحفظ أشهر سبب يجعل التغيير «لا يعمل».' },
  },
  code: {
    name: { en: 'Editor', ar: 'منطقة الكتابة (Editor)' },
    meaning: { en: 'Where you write. The colors mark the different kinds of words, so a missing quote or bracket often stands out. The numbers on the side are the line numbers that error messages talk about.', ar: 'هنا تكتب. تميّز الألوان أنواع الكلمات، فيظهر لك غالبًا القوس أو علامة التنصيص الناقصة. والأرقام الجانبية هي أرقام الأسطر التي تذكرها رسائل الخطأ.' },
  },
  panel: {
    name: { en: 'Terminal', ar: 'الطرفية (Terminal)' },
    meaning: { en: 'A place to type commands, already inside your project’s folder. You will use it in a later lesson of this stage.', ar: 'مكان لكتابة الأوامر، ويكون داخل مجلد مشروعك مباشرة. ستستخدمه في درس لاحق من هذه المرحلة.' },
  },
  status: {
    name: { en: 'Status bar', ar: 'شريط الحالة (Status Bar)' },
    meaning: { en: 'Small facts about the file: the line you are on, its language, and how many problems the editor has noticed.', ar: 'معلومات صغيرة عن الملف: السطر الذي أنت فيه، ولغته، وعدد المشكلات التي لاحظها المحرر.' },
  },
};

/** A drawing of a code editor whose parts explain themselves. */
export function EditorFigure() {
  const { t, l } = useI18n();
  const [picked, setPicked] = useState<Part>('files');
  const area = (part: Part) => ({
    type: 'button' as const,
    className: `mock-${part}`,
    'aria-pressed': part === picked,
    'aria-label': l(parts[part].name),
    onClick: () => setPicked(part),
  });
  return (
    <figure className="figure">
      <div className="mock" dir="ltr" role="group" aria-label={t('editorParts')}>
        <button {...area('files')}>
          <strong>MY-FIRST-SITE</strong>
          <span><Icon name="folder" size={16} /> images</span>
          <span><Icon name="file" size={16} /> index.html</span>
          <span><Icon name="file" size={16} /> style.css</span>
        </button>
        <button {...area('tab')}><span>index.html <i /></span></button>
        <button {...area('code')}>
          <span><small>1</small> <b>&lt;h1&gt;</b>Hello<b>&lt;/h1&gt;</b></span>
          <span><small>2</small> <b>&lt;p&gt;</b>My first page<b>&lt;/p&gt;</b></span>
          <span><small>3</small> <u /></span>
        </button>
        <button {...area('panel')}>~/my-first-site $</button>
        <button {...area('status')}><span>0 problems</span> <span>Line 3</span> <span>HTML</span></button>
      </div>
      <div className="explained" aria-live="polite">
        <h3>{l(parts[picked].name)}</h3>
        <p><RichText text={l(parts[picked].meaning)} /></p>
      </div>
    </figure>
  );
}
