import Link from 'next/link';
import { Building2, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 gradient-accent rounded-xl flex items-center justify-center">
                <Building2 className="w-7 h-7 text-primary-800" />
              </div>
              <div>
                <h3 className="text-xl font-bold">عقاراتي</h3>
                <p className="text-xs text-white/50">AQARATI REAL ESTATE</p>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed text-sm">
              نظام إدارة عقارات احترافي متكامل يوفر لك أفضل الحلول العقارية في المملكة العربية السعودية.
              نسعى لتقديم خدمات عقارية متميزة تلبي تطلعاتكم.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-accent-400">روابط سريعة</h4>
            <ul className="space-y-3">
              {[
                { label: 'الرئيسية', href: '/' },
                { label: 'العقارات', href: '/properties' },
                { label: 'من نحن', href: '/about' },
                { label: 'تواصل معنا', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-accent-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-accent-400">خدماتنا</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>بيع العقارات</li>
              <li>تأجير العقارات</li>
              <li>إدارة الأملاك</li>
              <li>التقييم العقاري</li>
              <li>الاستشارات العقارية</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-accent-400">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <span className="text-sm text-white/70">
                  الرياض، المملكة العربية السعودية
                  <br />
                  حي العليا، شارع العروبة
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-400 shrink-0" />
                <span className="text-sm text-white/70" dir="ltr">+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-400 shrink-0" />
                <span className="text-sm text-white/70">info@aqarat.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} عقاراتي. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/50">
              <Link href="#" className="hover:text-accent-400 transition-colors">سياسة الخصوصية</Link>
              <Link href="#" className="hover:text-accent-400 transition-colors">الشروط والأحكام</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
