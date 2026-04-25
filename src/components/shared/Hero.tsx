'use client';

import { Search, Building2, Home, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const router = useRouter();
  const [searchType, setSearchType] = useState<'sale' | 'rent'>('sale');

  const handleSearch = () => {
    router.push(`/properties?type=${searchType}`);
  };

  const stats = [
    { icon: Building2, label: 'عقار متاح', value: '+500' },
    { icon: Home, label: 'عميل سعيد', value: '+1200' },
    { icon: MapPin, label: 'مدينة', value: '+15' },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-300 rounded-full blur-[120px] opacity-20" />
      </div>

      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-4 py-32 w-full">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20
                        rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">أفضل منصة عقارية في المملكة</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            اعثر على
            <span className="text-accent-400"> منزلك المثالي </span>
            <br />
            بكل سهولة
          </h1>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
            نوفر لك أفضل العقارات السكنية والتجارية في جميع أنحاء المملكة العربية السعودية
            مع خدمة احترافية ومتابعة مستمرة
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setSearchType('sale')}
                className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                  searchType === 'sale'
                    ? 'bg-accent-400 text-primary-900'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                للبيع
              </button>
              <button
                onClick={() => setSearchType('rent')}
                className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${
                  searchType === 'rent'
                    ? 'bg-accent-400 text-primary-900'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                للإيجار
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث بالمدينة أو الحي..."
                  className="w-full pl-4 pr-11 py-3.5 rounded-xl bg-white text-gray-900 text-sm
                           outline-none focus:ring-2 focus:ring-accent-400"
                />
              </div>
              <button
                onClick={handleSearch}
                className="btn-accent flex items-center justify-center gap-2 !rounded-xl !py-3.5"
              >
                <Search className="w-5 h-5" />
                <span>بحث</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mt-12">
          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-accent-400" />
                </div>
                <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
                <p className="text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
