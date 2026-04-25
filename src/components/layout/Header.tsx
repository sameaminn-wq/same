'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Building2, Phone, ChevronDown } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'الرئيسية', href: '/' },
    { label: 'العقارات', href: '/properties' },
    { label: 'من نحن', href: '/about' },
    { label: 'تواصل معنا', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      <div className="bg-primary-800 text-white/80 text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr">+966 50 123 4567</span>
            </div>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">info@aqarat.com</span>
          </div>
          <Link href="/login" className="hover:text-accent-400 transition-colors">
            تسجيل الدخول
          </Link>
        </div>
      </div>

      <nav className="bg-white/95 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 gradient-hero rounded-xl flex items-center justify-center
                            group-hover:scale-110 transition-transform duration-300">
                <Building2 className="w-7 h-7 text-accent-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary-500">عقاراتي</h1>
                <p className="text-[10px] text-gray-400 -mt-1">AQARATI REAL ESTATE</p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-gray-700 font-medium hover:text-primary-500
                           hover:bg-primary-50 transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="relative group">
                <button className="px-4 py-2 rounded-lg text-gray-700 font-medium hover:text-primary-500
                               hover:bg-primary-50 transition-all duration-200 flex items-center gap-1">
                  أنواع العقارات
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full right-0 w-48 bg-white rounded-xl shadow-xl border border-gray-100
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible
                              transition-all duration-200 mt-1 py-2">
                  {['شقق', 'فلل', 'مكاتب', 'أراضي', 'مباني'].map((type) => (
                    <Link
                      key={type}
                      href="/properties"
                      className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-500
                               transition-colors"
                    >
                      {type}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/properties" className="btn-accent text-sm !py-2.5 !px-5">
                تصفح العقارات
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 px-4 rounded-lg text-gray-700 font-medium hover:bg-primary-50
                         hover:text-primary-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-2">
              <Link href="/login" className="btn-outline text-sm text-center">
                تسجيل الدخول
              </Link>
              <Link href="/properties" className="btn-accent text-sm text-center">
                تصفح العقارات
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
