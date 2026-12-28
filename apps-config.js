/**
 * ============================================================================
 * ملف الإعدادات المركزي لمنظومات مدرسة الساحل للتعليم الخاص
 * AL SAHA SCHOOL PORTAL - Central Applications Configuration
 * ============================================================================
 *
 * لإضافة منظومة جديدة مستقبلاً (يدعم 20 منظومة أو أكثر تلقائياً):
 * 1. أضف كائناً جديداً داخل مصفوفة PORTAL_APPS أدناه.
 * 2. حدد المعرّف (id) والاسم (name) والرابط (url) والشعار (logo) والتصنيف (category).
 * 3. حدد openMode:
 *    - 'iframe'   لتشغيل المنظومة داخل مساحة العمل في البوابة (لمنظومات المدرسة).
 *    - 'external' لفتح المنظومة في نافذة مستقلة (للمنظومات الخارجية التي لا تدعم التضمين).
 * 4. اجعل enabled: true لتظهر تلقائياً في القائمة الجانبية واللوحة الرئيسية.
 * ============================================================================
 */

const LOGO_BASE = 'https://raw.githubusercontent.com/alariby-pixel/Ali/main/assets/images/';

window.PORTAL_CONFIG = {
  portalNameAr: 'منظومة مدرسة الساحل',
  portalNameEn: 'AL SAHA SCHOOL PORTAL',
  schoolFullName: 'مدرسة الساحل للتعليم الخاص',
  subtitle: 'البوابة المركزية الموحدة لتشغيل وإدارة المنظومات الإدارية والأكاديمية',
  footerText: 'جميع الحقوق محفوظة لمدرسة الساحل للتعليم الخاص',

  logos: {
    school: LOGO_BASE + '1.png',
    ministry: LOGO_BASE + '3.png',
    ministryLabel: 'وزارة التربية والتعليم'
  },

  /**
   * المهلة الزمنية (بالملي ثانية) قبل إظهار تنبيه بطء التحميل أو تعذّر التضمين
   * مع إتاحة خيار إعادة المحاولة أو الفتح في نافذة مستقلة.
   */
  iframeLoadTimeoutMs: 18000,

  /**
   * الاحتفاظ بجلسات المنظومات المفتوحة في الذاكرة عند التنقل بينها
   * لمنع إعادة التحميل والحفاظ على جلسة المستخدم.
   */
  keepAliveSessions: true
};

window.PORTAL_APPS = [
  /* ==================== منظومات المدرسة الداخلية (تضمين داخل البوابة) ==================== */
  {
    id: 'student-affairs',
    name: 'منظومة شؤون الطلبة والتقارير',
    shortName: 'شؤون الطلبة والتقارير',
    url: 'https://script.google.com/macros/s/AKfycbwVABWIEPajHccBTC_EBm41YfZUWSrgn963G-kI515AOS7UniNPUch52hvX3EzCTkmCvA/exec',
    logo: LOGO_BASE + '1.png',
    icon: 'students',
    description: 'إدارة سجلات الطلبة، القوائم والكشوفات، رصد الدرجات، أرقام الجلوس، المراسلات الرسمية، ومكتبة الملفات والتقارير.',
    category: 'منظومات المدرسة الداخلية',
    enabled: true,
    order: 1,
    openMode: 'iframe',
    accent: 'blue'
  },
  {
    id: 'school-finance',
    name: 'منظومة الساحل المالية',
    shortName: 'المنظومة المالية',
    url: 'https://script.google.com/macros/s/AKfycbzxSl9BCidkf6_JLtKkSpdMHoE7P8GcSXBxAtY-kMVq-DFZZWhafVM9xsmyPbiHIzzj3Q/exec',
    logo: LOGO_BASE + '1.png',
    icon: 'finance',
    description: 'إدارة الرسوم الدراسية والأقساط، الإيصالات، شؤون الموظفين والرواتب، المصروفات، والتقارير المالية التنفيذية.',
    category: 'منظومات المدرسة الداخلية',
    enabled: true,
    order: 2,
    openMode: 'iframe',
    accent: 'navy'
  },
  {
    id: 'alsaha-edu-platform',
    name: 'منصة مدرسة الساحل التعليمية',
    shortName: 'منصة الساحل التعليمية',
    url: 'https://alsahaal.school-ly.workers.dev/',
    logo: LOGO_BASE + '1.png',
    icon: 'library',
    description: 'المنصة التعليمية الرسمية لمدرسة الساحل للتعليم الخاص، تعمل مضمّنة مباشرة داخل البوابة.',
    category: 'منظومات المدرسة الداخلية',
    enabled: true,
    order: 3,
    openMode: 'iframe',
    accent: 'blue'
  },

  /* ==================== المنظومات والمنصات الخارجية (فتح في نافذة مستقلة) ==================== */
  {
    id: 'students-exams',
    name: 'منظومة شؤون الطلبة والامتحانات',
    shortName: 'الطلبة والامتحانات',
    url: 'https://edu-libya.com/student/admin/login',
    logo: LOGO_BASE + '4.png',
    icon: 'exams',
    description: 'إدارة بيانات الطلبة والنتائج والامتحانات عبر المنظومة الإلكترونية.',
    category: 'المنظومات والمنصات الخارجية',
    enabled: true,
    order: 4,
    openMode: 'external',
    accent: 'blue'
  },
  {
    id: 'ministry-portal',
    name: 'منظومة وزارة التربية والتعليم',
    shortName: 'منظومة الوزارة',
    url: 'https://nec.gov.ly/SRS/UserLogin.aspx?value=login',
    logo: LOGO_BASE + '3.png',
    icon: 'portal',
    description: 'الوصول إلى الخدمات الإلكترونية الرسمية الخاصة بوزارة التربية والتعليم.',
    category: 'المنظومات والمنصات الخارجية',
    enabled: true,
    order: 5,
    openMode: 'external',
    accent: 'navy'
  },
  {
    id: 'private-edu-benghazi',
    name: 'منصة التعليم الخاص بنغازي',
    shortName: 'التعليم الخاص بنغازي',
    url: 'https://peo-benghazi.ly/school',
    logo: LOGO_BASE + '13.jpg',
    icon: 'archive',
    description: 'منظومة ومنصة مكتب التعليم الخاص بنغازي.',
    category: 'المنظومات والمنصات الخارجية',
    enabled: true,
    order: 6,
    openMode: 'external',
    accent: 'navy'
  },
  {
    id: 'edu-data-system',
    name: 'منظومة بيانات التعليم',
    shortName: 'بيانات التعليم',
    url: 'https://sis.moe.gov.ly/Account/Login',
    logo: LOGO_BASE + '10.png',
    icon: 'reports',
    description: 'منظومة بيانات التعليم المقدمة من مركز المعلومات والتوثيق بوزارة التربية والتعليم.',
    category: 'المنظومات والمنصات الخارجية',
    enabled: true,
    order: 7,
    openMode: 'external',
    accent: 'blue'
  }
];
