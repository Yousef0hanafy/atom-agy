export interface Partner {
  nameAr: string;
  nameEn: string;
  country?: string;
  type: 'international' | 'local';
  description: string;
  projects?: string[];
}

export const partners: Partner[] = [
  {
    nameAr: 'الوكالة الدولية للطاقة الذرية',
    nameEn: 'IAEA',
    type: 'international',
    description: 'الشريك الاستراتيجي الأطول عمرًا. برامج التعاون التقني والمشاريع المشتركة والإشراف الفني المستمر على المنشآت والمعامل.',
    projects: ['برامج التعاون التقني (TC)', 'مشروع Zodiac', 'مبادرة Rays of Hope', 'مشاريع BOSS للنفايات'],
  },
  {
    nameAr: 'شركة INVAP',
    nameEn: 'INVAP',
    country: 'الأرجنتين',
    type: 'international',
    description: 'الشريك الهندسي الرئيسي. نفّذت إنشاء مفاعل ETRR-2 ومصنع النظائر المشعة (RPF)، ونقلت تكنولوجيا حيوية في مجال المفاعلات البحثية وإنتاج النظائر.',
    projects: ['مفاعل ETRR-2', 'مصنع النظائر المشعة (RPF)'],
  },
  {
    nameAr: 'معهد NIIEFA',
    nameEn: 'NIIEFA',
    country: 'روسيا',
    type: 'international',
    description: 'الشريك في إنشاء مجمع السيكلوترون (ICF) وتوريد المعدات العلمية المتقدمة. شريك تاريخي في المجال النووي منذ مفاعل ETRR-1.',
    projects: ['مجمع السيكلوترون (ICF)'],
  },
  {
    nameAr: 'روساتوم / TVEL',
    nameEn: 'Rosatom / TVEL',
    country: 'روسيا',
    type: 'international',
    description: 'شريك تاريخي وفني. روساتوم تبني 4 مفاعلات VVER-1200 في مشروع الضبعة. TVEL تُورّد مكونات اليورانيوم لمصنع الوقود التجريبي.',
    projects: ['مفاعلات الضبعة (NPPA)', 'توريد مكونات اليورانيوم لـ FMPP'],
  },
  {
    nameAr: 'شركة بتروسيف',
    nameEn: 'Petroserv',
    type: 'local',
    description: 'بروتوكول تعاون في التعامل مع المواد ذات النشاط الإشعاعي الطبيعي (NORM) في حقول البترول.',
  },
  {
    nameAr: 'الهيئة العربية للطاقة الذرية',
    nameEn: 'AAEA',
    type: 'local',
    description: 'إطار التعاون الإقليمي لتدريب الخبراء العرب في مجالات إنتاج النظائر والتقييم البيئي والتحاليل الإشعاعية.',
  },
  {
    nameAr: 'وزارة السياحة والآثار',
    nameEn: 'Ministry of Tourism and Antiquities',
    type: 'local',
    description: 'تعاون في تحليل الآثار بالتنشيط النيوتروني وتأريخها بالكربون-14 ومعالجة المخطوطات من التلف الميكروبي.',
  },
  {
    nameAr: 'وزارة الري',
    nameEn: 'Ministry of Water Resources and Irrigation',
    type: 'local',
    description: 'استشارات في تقييم استدامة الخزانات الجوفية باستخدام تقنيات هيدرولوجيا النظائر.',
  },
  {
    nameAr: 'وزارة الزراعة واستصلاح الأراضي',
    nameEn: 'Ministry of Agriculture and Land Reclamation',
    type: 'local',
    description: 'تعاون في تحليل المياه الجوفية وتقييم مشروعات الاستصلاح.',
  },
  {
    nameAr: 'جامعة الإسكندرية',
    nameEn: 'University of Alexandria',
    type: 'local',
    description: 'بروتوكول تعاون لتأهيل الخريجين لسوق العمل النووي. وُقّع عام 2023.',
  },
  {
    nameAr: 'جامعة عين شمس',
    nameEn: 'Ain Shams University',
    type: 'local',
    description: 'بروتوكول تعاون لتأهيل الخريجين لسوق العمل النووي. وُقّع عام 2023.',
  },
  {
    nameAr: 'الجامعة الحديثة للتكنولوجيا والمعلومات',
    nameEn: 'Modern University for Technology and Information',
    type: 'local',
    description: 'بروتوكول تعاون لتأهيل الخريجين لسوق العمل النووي. وُقّع عام 2023.',
  },
  {
    nameAr: 'المعهد القومي للأورام',
    nameEn: 'National Cancer Institute',
    type: 'local',
    description: 'مستفيد رئيسي من نظائر مصنع RPF. تُغطّي الهيئة 90-98% من احتياجاته من اليود-131.',
  },
  {
    nameAr: 'مصلحة الجمارك المصرية',
    nameEn: 'Egyptian Customs Authority',
    type: 'local',
    description: 'شراكة تشغيلية في خدمة الفحص الإشعاعي الجمركي عبر منصة نافذة. يُفحص ~500 رسالة جمركية شهريًا.',
  },
];
