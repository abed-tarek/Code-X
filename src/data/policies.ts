import type { Localized } from '../i18n';

interface Section {
  title: Localized;
  points: Localized[];
}

export interface Policy {
  title: Localized;
  intro: Localized;
  sections: Section[];
}

/** The day the texts below last changed. Update it with every change. */
export const policiesUpdated = new Date(2026, 11, 25);

export const contactUrl = 'https://github.com/abed-tarek/Code-X/issues';

// These texts describe what the app really does. When the app starts to
// collect, share or store something else, change them in the same pull request.
export const privacy: Policy = {
  title: { en: 'Privacy', ar: 'الخصوصية' },
  intro: {
    en: 'Code-X keeps only what it needs to run your account and remember your progress. There are no ads and no tracking tools, and your data is never sold.',
    ar: 'لا يحفظ Code-X إلا ما يحتاجه لتشغيل حسابك وتذكّر تقدمك. لا توجد إعلانات ولا أدوات تتبع، ولا تُباع بياناتك أبدًا.',
  },
  sections: [
    {
      title: { en: 'Without an account', ar: 'بدون حساب' },
      points: [
        {
          en: 'You can read every open lesson without signing in. Your language, theme, quiz answers and lesson progress stay in your own browser.',
          ar: 'يمكنك قراءة كل الدروس المتاحة دون تسجيل الدخول. تبقى لغتك والمظهر وإجابات الاختبار وتقدمك في الدروس داخل متصفحك.',
        },
        { en: 'Clearing this site’s data in your browser removes them.', ar: 'مسح بيانات هذا الموقع من متصفحك يزيلها.' },
      ],
    },
    {
      title: { en: 'With an account', ar: 'عند إنشاء حساب' },
      points: [
        { en: '**Your name and email**, to create your account and send you links to confirm it or reset your password.', ar: '**اسمك وبريدك الإلكتروني**، لإنشاء حسابك وإرسال روابط تأكيده أو إعادة تعيين كلمة المرور.' },
        { en: '**Your password**, if you sign up with email. It is stored in a scrambled form that cannot be read back.', ar: '**كلمة المرور**، إذا سجّلت بالبريد. تُحفظ بصيغة مشفّرة لا يمكن قراءتها.' },
        { en: '**Your progress**: the career you chose, your quiz answers, the lessons you finished, when, and your scores.', ar: '**تقدمك**: المسار الذي اخترته وإجابات الاختبار والدروس التي أنهيتها ووقتها ونتائجك.' },
        { en: 'Progress already in your browser is added to your account when you sign in. Your browser also keeps a sign-in key so you stay signed in.', ar: 'عند تسجيل الدخول يُضاف التقدم الموجود في متصفحك إلى حسابك. ويحتفظ متصفحك أيضًا بمفتاح دخول لتبقى مسجّلًا.' },
      ],
    },
    {
      title: { en: 'If you sign in with Google', ar: 'إذا سجّلت الدخول بحساب Google' },
      points: [
        { en: 'Google shares your name, email address, profile picture and Google account ID with Code-X. They are stored with your account.', ar: 'تشارك Google مع Code-X اسمك وبريدك الإلكتروني وصورة ملفك ومعرّف حسابك في Google. وتُحفظ مع حسابك.' },
        { en: 'They are used only to sign you in and show your name and email on your account page. They are not used for ads and not shared with anyone except the services below that run the app.', ar: 'تُستخدم فقط لتسجيل دخولك وعرض اسمك وبريدك في صفحة حسابك. ولا تُستخدم للإعلانات ولا تُشارك مع أحد سوى الخدمات المذكورة أدناه التي تشغّل التطبيق.' },
        { en: 'Code-X cannot see your Google password, Gmail, files or contacts.', ar: 'لا يستطيع Code-X رؤية كلمة مرور Google أو بريد Gmail أو ملفاتك أو جهات اتصالك.' },
        { en: 'You can stop this sharing at any time in your Google account settings.', ar: 'يمكنك إيقاف هذه المشاركة في أي وقت من إعدادات حسابك في Google.' },
      ],
    },
    {
      title: { en: 'Who runs the services behind it', ar: 'الخدمات التي يعمل بها التطبيق' },
      points: [
        { en: '**Supabase** stores accounts and progress. Each student can reach only their own records.', ar: '**Supabase** تحفظ الحسابات والتقدم. ولا يصل كل طالب إلا إلى سجلاته.' },
        { en: '**GitHub Pages** delivers the site. Like any web host, GitHub and Supabase may log technical details such as your IP address.', ar: '**GitHub Pages** تستضيف الموقع. ومثل أي استضافة، قد تسجّل GitHub وSupabase بيانات تقنية مثل عنوان IP الخاص بك.' },
        { en: '**YouTube** hosts the videos from other channels. Opening a lesson loads the video’s picture from YouTube, which then sees your IP address. The player itself, in YouTube’s privacy-enhanced mode, loads only when you press play, and from then on Google’s privacy rules apply to it.', ar: '**YouTube** تستضيف فيديوهات القنوات الأخرى. عند فتح الدرس تُحمَّل صورة الفيديو من YouTube، فيظهر لها عنوان IP الخاص بك. أما المشغّل نفسه، بوضع الخصوصية المعزّزة من YouTube، فلا يُحمَّل إلا عندما تضغط تشغيل، ومن بعدها تسري عليه قواعد الخصوصية لدى Google.' },
        { en: 'Some lessons link to other websites, which have their own privacy rules.', ar: 'بعض الدروس تشير إلى مواقع أخرى لها قواعد خصوصية خاصة بها.' },
      ],
    },
    {
      title: { en: 'Seeing or deleting your data', ar: 'الاطلاع على بياناتك أو حذفها' },
      points: [
        { en: 'Your account data is kept until you ask for it to be deleted.', ar: 'تُحفظ بيانات حسابك إلى أن تطلب حذفها.' },
        { en: 'To see, correct or delete it, contact us with the link below. That page is public, so don’t write your email or other private details there. We will agree on a private way to confirm it is you.', ar: 'للاطلاع عليها أو تصحيحها أو حذفها، تواصل معنا عبر الرابط أدناه. تلك الصفحة عامة، فلا تكتب فيها بريدك أو أي بيانات خاصة. وسنتفق على طريقة خاصة للتأكد من هويتك.' },
        { en: 'If this page changes in a way that affects how your data is used, the site will say so before the change applies to you.', ar: 'إذا تغيّرت هذه الصفحة بما يؤثر في استخدام بياناتك، فسيعلن الموقع ذلك قبل أن يسري التغيير عليك.' },
      ],
    },
  ],
};

export const terms: Policy = {
  title: { en: 'Terms of use', ar: 'شروط الاستخدام' },
  intro: {
    en: 'Code-X is a free site for learning to program. By using it, you agree to these few rules.',
    ar: 'Code-X موقع مجاني لتعلّم البرمجة. باستخدامك له فإنك توافق على هذه القواعد القليلة.',
  },
  sections: [
    {
      title: { en: 'Your account', ar: 'حسابك' },
      points: [
        { en: 'Use an email address that is yours, and keep your password to yourself.', ar: 'استخدم بريدًا إلكترونيًا يخصك، واحتفظ بكلمة المرور لنفسك.' },
        { en: 'Don’t try to reach other people’s accounts, break the site or overload it.', ar: 'لا تحاول الوصول إلى حسابات الآخرين أو تعطيل الموقع أو إثقاله.' },
        { en: 'An account that does so can be closed.', ar: 'قد يُغلق الحساب الذي يفعل ذلك.' },
      ],
    },
    {
      title: { en: 'The lessons', ar: 'الدروس' },
      points: [
        { en: 'The lessons are for learning. We work to keep them correct, but they can contain mistakes, and they don’t promise a job or a certificate.', ar: 'الدروس للتعلّم. نعمل على أن تكون صحيحة، لكنها قد تحتوي على أخطاء، ولا تَعِد بوظيفة أو شهادة.' },
        { en: 'Code you write in the exercises is yours.', ar: 'الشيفرة التي تكتبها في التمارين ملك لك.' },
        { en: 'We don’t control the other websites that lessons link to. The YouTube videos belong to the channels named under them. The Code-X videos are made for this site, with a voice generated by AI.', ar: 'لا نتحكم في المواقع الأخرى التي تشير إليها الدروس. وفيديوهات YouTube ملك للقنوات المذكورة تحتها. أما فيديوهات Code-X فصُنعت لهذا الموقع، بصوت مولَّد بالذكاء الاصطناعي.' },
      ],
    },
    {
      title: { en: 'Changes', ar: 'التغييرات' },
      points: [
        { en: 'The site is still being built. Parts of it may change, stop for a while or be removed.', ar: 'ما زال الموقع قيد البناء. وقد تتغيّر أجزاء منه أو تتوقف لفترة أو تُزال.' },
        { en: 'If these rules change, the date at the top of this page changes too.', ar: 'إذا تغيّرت هذه القواعد يتغيّر أيضًا التاريخ في أعلى هذه الصفحة.' },
      ],
    },
  ],
};
