'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { properties } from '@/lib/data';
import { formatPrice, propertyTypeLabels, propertyStatusLabels, listingTypeLabels } from '@/lib/utils';
import { Plus, Search, Edit, Trash2, Eye, MapPin } from 'lucide-react';
import { getCurrentUser } from '@/lib/auth';

export default function DashboardPropertiesPage() {
  const user = getCurrentUser();
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filtered = properties.filter((p) =>
    search === '' || p.title.includes(search) || p.location.includes(search)
  );

  const statusColors: Record<string, string> = {
    available: 'bg-green-100 text-green-700',
    sold: 'bg-red-100 text-red-700',
    rented: 'bg-blue-100 text-blue-700',
    reserved: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">إدارة العقارات</h1>
          <p className="text-gray-500 text-sm mt-1">{filtered.length} عقار</p>
        </div>
        {(user?.role === 'admin' || user?.role === 'employee') && (
          <Link href="/dashboard/properties/new" className="btn-primary flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            إضافة عقار
          </Link>
        )}
      </div>

      <div className="card p-4 mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن عقار..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pr-11"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">العقار</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">النوع</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">العرض</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">السعر</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">الحالة</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">المشاهدات</th>
                <th className="text-right py-3 px-4 text-xs font-bold text-gray-500 uppercase">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={property.images[0]}
                          alt={property.title}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 text-sm truncate max-w-[200px]">{property.title}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="w-3 h-3" />
                          {property.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{propertyTypeLabels[property.type]}</td>
                  <td className="py-3 px-4">
                    <span className="text-xs font-bold bg-primary-50 text-primary-600 px-2 py-1 rounded-full">
                      {listingTypeLabels[property.listingType]}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm font-bold text-gray-900">{formatPrice(property.price)}</td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColors[property.status]}`}>
                      {propertyStatusLabels[property.status]}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Eye className="w-4 h-4" />
                      {property.views}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/properties/${property.id}`}
                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-primary-500 transition-colors"
                        title="عرض"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      {(user?.role === 'admin' || user?.role === 'employee') && (
                        <>
                          <Link
                            href={`/dashboard/properties/${property.id}/edit`}
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-500 transition-colors"
                            title="تعديل"
                          >
                            <Edit className="w-4 h-4" />
                          </Link>
                          {user?.role === 'admin' && (
                            <button
                              onClick={() => setDeleteConfirm(property.id)}
                              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-red-500 transition-colors"
                              title="حذف"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 max-w-sm mx-4 w-full">
            <h3 className="text-lg font-bold text-gray-900 mb-2">تأكيد الحذف</h3>
            <p className="text-gray-500 text-sm mb-6">هل أنت متأكد من حذف هذا العقار؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 px-4 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 py-2.5 px-4 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition-colors"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
