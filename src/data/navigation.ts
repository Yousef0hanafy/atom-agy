export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const mainNavigation: NavItem[] = [
  { label: 'الرئيسية', href: '/' },
  {
    label: 'عن الهيئة',
    href: '/about',
    children: [
      { label: 'نبذة عن الهيئة', href: '/about' },
      { label: 'المسيرة التاريخية', href: '/about/history' },
      { label: 'الهيكل التنظيمي', href: '/about/structure' },
    ],
  },
  { label: 'المراكز البحثية', href: '/centers' },
  { label: 'الخدمات', href: '/services' },
  { label: 'المنشآت', href: '/facilities' },
  { label: 'البحث والنشر', href: '/research' },
  { label: 'التعاون الدولي', href: '/partnerships' },
  { label: 'التواصل', href: '/contact' },
];

export const footerLinks = {
  about: [
    { label: 'نبذة عن الهيئة', href: '/about' },
    { label: 'المسيرة التاريخية', href: '/about/history' },
    { label: 'الهيكل التنظيمي', href: '/about/structure' },
  ],
  units: [
    { label: 'المراكز البحثية', href: '/centers' },
    { label: 'الخدمات', href: '/services' },
    { label: 'المنشآت', href: '/facilities' },
    { label: 'البحث والنشر', href: '/research' },
  ],
};
