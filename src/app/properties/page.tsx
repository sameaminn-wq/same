'use client';

import { useState, useMemo } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/properties/PropertyCard';
import { properties } from '@/lib/data';
import { propertyTypeLabels, listingTypeLabels } from '@/lib/utils';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export default function PropertiesPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [listingFilter, setListingFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const cities = useMemo(() => {
    const unique = [...new Set(properties.map((p) => p.city))];
    return unique;
  }, []);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchSearch =
        search === '' ||
        p.title.includes(search) ||
        p.location.includes(search) ||
        p.city.includes(search);
      const matchType = typeFilter === 'all' || p.type === typeFilter;
      const matchListing = listingFilter === 'all' || p.listingType === listingFilter;
      const matchCity = cityFilter === 'all' || p.city === cityFilter;
      return matchSearch && matchType && matchListing && matchCity;
    });
  }, [search, typeFilter, listingFilter, cityFilter]);

  const activeFiltersCount = [typeFilter, listingFilter, cityFilter].filter((f) => f !== 'all').length;

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-black text-gray-900">العقارات المتاحة</h1>
            <p className="text-gray-500 mt-2">
              تصفح جميع العقارات المتاحة للبيع والإيجار ({filtered.length} عقار)
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-4 mb-8">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث بالاسم، المدينة، أو الحي..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input-field pr-11"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition-colors ${
                  showFilters || activeFiltersCount > 0
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <SlidersHorizontal className="w-5 h-5" />
                فلترة
                {activeFiltersCount > 0 && (
                  <span className="bg-accent-400 text-primary-900 w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">نوع العقار</label>
                    <select
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="input-field"
                    >
                      <option value="all">جميع الأنواع</option>
                      {Object.entries(propertyTypeLabels).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">نوع العرض</label>
                    <select
                      value={listingFilter}
                      onChange={(e) => setListingFilter(e.target.value)}
                      className="input-field"
                    >
                      <option value="all">الكل</option>
                      {Object.entries(listingTypeLabels).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">المدينة</label>
                    <select
                      value={cityFilter}
                      onChange={(e) => setCityFilter(e.target.value)}
                      className="input-field"
                    >
                      <option value="all">جميع المدن</option>
                      {cities.map((city) => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                </div>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={() => {
                      setTypeFilter('all');
                      setListingFilter('all');
                      setCityFilter('all');
                    }}
                    className="mt-3 flex items-center gap-1 text-red-500 text-sm font-medium hover:text-red-600"
                  >
                    <X className="w-4 h-4" />
                    مسح الفلاتر
                  </button>
                )}
              </div>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gray-100 flex items-center justify-center">
                <Search className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">لا توجد نتائج</h3>
              <p className="text-gray-500">جرب تغيير معايير البحث للعثور على عقارات</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
