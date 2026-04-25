import PropertyCard from '@/components/properties/PropertyCard';
import { properties } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.status === 'available').slice(0, 6);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-accent-500 font-bold text-sm tracking-wider">عقارات مميزة</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">
              أحدث العروض العقارية
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg">
              اكتشف أفضل العقارات المتاحة للبيع والإيجار في المملكة العربية السعودية
            </p>
          </div>
          <Link
            href="/properties"
            className="hidden md:flex items-center gap-2 text-primary-500 font-semibold hover:gap-3 transition-all"
          >
            عرض الكل
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link href="/properties" className="btn-primary inline-flex items-center gap-2">
            عرض جميع العقارات
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
