import type { Localized } from '../i18n';
import type { LandmarkName } from '../art/landmarks';

export const careerIds = ['frontend', 'backend', 'mobile', 'security', 'data', 'devops', 'games', 'embedded'] as const;
export type CareerId = (typeof careerIds)[number];

export interface Career {
  id: CareerId;
  name: Localized;
  /** What the person does all day, in one sentence. */
  work: Localized;
  /** Why someone would enjoy it. Shown with a quiz result. */
  fit: Localized;
  learns: Localized<string[]>;
  landmark: LandmarkName;
  open: boolean;
}

export const careers: Record<CareerId, Career> = {
  frontend: {
    id: 'frontend',
    name: { en: 'Frontend developer', ar: 'مطور واجهات أمامية' },
    work: {
      en: 'Builds the part of a website that people see, click and type into.',
      ar: 'يبني الجزء الذي يراه الناس في الموقع وينقرون عليه ويكتبون فيه.',
    },
    fit: {
      en: 'You like seeing your work on screen right away, and you notice when something looks or feels wrong.',
      ar: 'تحب أن ترى نتيجة عملك على الشاشة فورًا، وتلاحظ حين يكون الشكل أو الاستخدام غير مريح.',
    },
    learns: { en: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'], ar: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
    landmark: 'houses',
    open: true,
  },
  backend: {
    id: 'backend',
    name: { en: 'Backend developer', ar: 'مطور خلفية المواقع' },
    work: {
      en: 'Builds the servers and databases that store data and run the rules behind an app.',
      ar: 'يبني الخوادم وقواعد البيانات التي تحفظ البيانات وتشغّل القواعد خلف التطبيق.',
    },
    fit: {
      en: 'You enjoy logic and order, and you like making things that work reliably behind the scenes.',
      ar: 'تستمتع بالمنطق والترتيب، وتحب بناء أشياء تعمل بثبات خلف الكواليس.',
    },
    learns: { en: ['Node.js', 'SQL', 'APIs', 'Security', 'Testing'], ar: ['Node.js', 'SQL', 'APIs', 'الأمان', 'الاختبار'] },
    landmark: 'servers',
    open: false,
  },
  mobile: {
    id: 'mobile',
    name: { en: 'Mobile developer', ar: 'مطور تطبيقات الهاتف' },
    work: {
      en: 'Builds the apps people carry in their pocket, on Android and iPhone.',
      ar: 'يبني التطبيقات التي يحملها الناس في جيوبهم على أندرويد وآيفون.',
    },
    fit: {
      en: 'You live on your phone, and you want to make something your friends can install.',
      ar: 'هاتفك لا يفارقك، وتريد أن تصنع شيئًا يستطيع أصدقاؤك تثبيته.',
    },
    learns: { en: ['Kotlin', 'Swift', 'React Native', 'App stores'], ar: ['Kotlin', 'Swift', 'React Native', 'متاجر التطبيقات'] },
    landmark: 'phone',
    open: false,
  },
  security: {
    id: 'security',
    name: { en: 'Cyber security specialist', ar: 'متخصص أمن سيبراني' },
    work: {
      en: 'Finds weak points in systems before attackers do, and helps close them.',
      ar: 'يكتشف نقاط الضعف في الأنظمة قبل المهاجمين ويساعد على إغلاقها.',
    },
    fit: {
      en: 'You are curious about how things break, patient with details, and careful with trust.',
      ar: 'لديك فضول لمعرفة كيف تتعطل الأشياء، وصبر على التفاصيل، وحرص على الأمانة.',
    },
    learns: { en: ['Networks', 'Linux', 'Web security', 'Cryptography'], ar: ['الشبكات', 'Linux', 'أمن الويب', 'التشفير'] },
    landmark: 'fortress',
    open: false,
  },
  data: {
    id: 'data',
    name: { en: 'Data and AI engineer', ar: 'مهندس بيانات وذكاء اصطناعي' },
    work: {
      en: 'Turns large amounts of data into answers, predictions and smart features.',
      ar: 'يحوّل كميات كبيرة من البيانات إلى إجابات وتوقعات ومزايا ذكية.',
    },
    fit: {
      en: 'You like numbers and patterns, and you keep asking why until the data answers.',
      ar: 'تحب الأرقام والأنماط، وتواصل السؤال حتى تجيبك البيانات.',
    },
    learns: { en: ['Python', 'Statistics', 'SQL', 'Machine learning'], ar: ['Python', 'الإحصاء', 'SQL', 'تعلم الآلة'] },
    landmark: 'bars',
    open: false,
  },
  devops: {
    id: 'devops',
    name: { en: 'DevOps and cloud engineer', ar: 'مهندس DevOps وسحابة' },
    work: {
      en: 'Gets software from the team to its users quickly and safely, and keeps it running.',
      ar: 'ينقل البرامج من الفريق إلى المستخدمين بسرعة وأمان ويحافظ على عملها.',
    },
    fit: {
      en: 'You like automating boring work, and you stay calm when something stops working.',
      ar: 'تحب أتمتة الأعمال المملة، وتبقى هادئًا حين يتوقف شيء عن العمل.',
    },
    learns: { en: ['Linux', 'Docker', 'Cloud', 'Automation'], ar: ['Linux', 'Docker', 'السحابة', 'الأتمتة'] },
    landmark: 'containers',
    open: false,
  },
  games: {
    id: 'games',
    name: { en: 'Game developer', ar: 'مطور ألعاب' },
    work: {
      en: 'Builds worlds, characters and rules that people play with for hours.',
      ar: 'يبني عوالم وشخصيات وقواعد يلعب بها الناس لساعات.',
    },
    fit: {
      en: 'You play games and wonder how they were made, and you enjoy mixing art with maths.',
      ar: 'تلعب وتتساءل كيف صُنعت اللعبة، وتستمتع بمزج الفن بالرياضيات.',
    },
    learns: { en: ['C#', 'Unity', 'Physics', 'Game design'], ar: ['C#', 'Unity', 'الفيزياء', 'تصميم الألعاب'] },
    landmark: 'arcade',
    open: false,
  },
  embedded: {
    id: 'embedded',
    name: { en: 'Embedded systems engineer', ar: 'مهندس أنظمة مدمجة' },
    work: {
      en: 'Writes the software inside cars, robots, watches and other machines.',
      ar: 'يكتب البرامج داخل السيارات والروبوتات والساعات وغيرها من الأجهزة.',
    },
    fit: {
      en: 'You want code that moves real objects, and you like knowing how the machine works.',
      ar: 'تريد شيفرة تحرّك أشياء حقيقية، وتحب معرفة كيف تعمل الآلة.',
    },
    learns: { en: ['C', 'C++', 'Electronics', 'Microcontrollers'], ar: ['C', 'C++', 'الإلكترونيات', 'المتحكمات الدقيقة'] },
    landmark: 'chip',
    open: false,
  },
};

export const careerList = careerIds.map((id) => careers[id]);

export function isCareerId(value: unknown): value is CareerId {
  return careerIds.includes(value as CareerId);
}
