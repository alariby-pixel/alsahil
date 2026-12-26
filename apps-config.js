/**
 * ============================================================================
 * ملف الإعدادات المركزي لمنظومات مدرسة الساحل للتعليم الخاص
 * AL SAHA SCHOOL PORTAL - Central Applications Configuration
 * ============================================================================
 *
 * لإضافة منظومة جديدة مستقبلاً (يدعم 20 منظومة أو أكثر تلقائياً):
 * 1. أضف كائناً جديداً داخل مصفوفة PORTAL_APPS أدناه.
 * 2. حدد المعرّف (id) والاسم (name) والرابط (url) والأيقونة (icon) والتصنيف (category).
 * 3. اجعل enabled: true لتظهر تلقائياً في القائمة الجانبية واللوحة الرئيسية.
 *
 * الأيقونات المتاحة مدمجة (SVG موحدة بدون مكتبات خارجية):
 *   'students'  | 'finance'   | 'exams'     | 'teachers'  | 'timetable'
 *   'library'   | 'reports'   | 'hr'        | 'archive'   | 'transport'
 *   'clinic'    | 'messages'  | 'calendar'  | 'settings'  | 'portal'
 * ============================================================================
 */

window.PORTAL_CONFIG = {
  portalNameAr: 'منظومة مدرسة الساحل',
  portalNameEn: 'AL SAHA SCHOOL PORTAL',
  schoolFullName: 'مدرسة الساحل للتعليم الخاص',
  subtitle: 'البوابة المركزية الموحدة لتشغيل وإدارة المنظومات الإدارية والأكاديمية',
  footerText: 'جميع الحقوق محفوظة لمدرسة الساحل للتعليم الخاص',

  logos: {
    school: 'https://raw.githubusercontent.com/alariby-pixel/Ali/main/assets/images/1.png',
    ministry: 'https://raw.githubusercontent.com/alariby-pixel/Ali/main/assets/images/3.png',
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
  {
    id: 'student-affairs',
    name: 'منظومة شؤون الطلبة والتقارير',
    shortName: 'شؤون الطلبة',
    url: 'https://script.google.com/macros/s/AKfycbwVABWIEPajHccBTC_EBm41YfZUWSrgn963G-kI515AOS7UniNPUch52hvX3EzCTkmCvA/exec',
    icon: 'students',
    description: 'إدارة سجلات الطلبة، القوائم والكشوفات، رصد الدرجات، أرقام الجلوس، المراسلات الرسمية، ومكتبة الملفات والتقارير.',
    category: 'الشؤون الأكاديمية والطلبة',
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
    icon: 'finance',
    description: 'إدارة الرسوم الدراسية والأقساط، الإيصالات، شؤون الموظفين والرواتب، المصروفات، والتقارير المالية التنفيذية.',
    category: 'الشؤون المالية والإدارية',
    enabled: true,
    order: 2,
    openMode: 'iframe',
    accent: 'navy'
  }

  /*
   * ==========================================================================
   * قالب جاهز لإضافة منظومة مستقبلية (انسخ الكتلة وأزل علامات التعليق):
   * ==========================================================================
   * ,{
   *   id: 'timetable-system',
   *   name: 'منظومة الجداول المدرسية',
   *   shortName: 'الجداول المدرسية',
   *   url: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec',
   *   icon: 'timetable',
   *   description: 'تنظيم الحصص الأسبوعية وتوزيع المعلمين والفصول الدراسية.',
   *   category: 'الشؤون الأكاديمية والطلبة',
   *   enabled: true,
   *   order: 3,
   *   openMode: 'iframe', // استخدم 'external' فقط إذا كانت المنظومة تمنع التضمين
   *   accent: 'sky'
   * }
   */
];
