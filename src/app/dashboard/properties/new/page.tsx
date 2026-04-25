'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { propertyTypeLabels } from '@/lib/utils';
import { Save, ArrowRight, ImagePlus } from 'lucide-react';

export default function NewPropertyPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSaving(false);
    router.push('/dashboard/properties');
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-gray-900">إضافة عقار جديد</h1>
          <p className="text-gray-500 text-sm mt-1">أدخل بيانات العقار الجديد</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">المعلومات الأساسية</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">عنوان العقار</label>
                  <input type="text" required className="input-field" placeholder="مثال: فيلا فاخرة في حي النرجس" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الوصف</label>
                  <textarea required rows={4} className="input-field resize-none" placeholder="وصف تفصيلي للعقار..." />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">نوع العقار</label>
                    <select required className="input-field">
                      <option value="">اختر النوع</option>
                      {Object.entries(propertyTypeLabels).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">نوع العرض</label>
                    <select required className="input-field">
                      <option value="">اختر نوع العرض</option>
                      <option value="sale">للبيع</option>
                      <option value="rent">للإيجار</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">السعر (ريال سعودي)</label>
                  <input type="number" required className="input-field" placeholder="0" />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">التفاصيل</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">المساحة (م²)</label>
                  <input type="number" required className="input-field" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">غرف النوم</label>
                  <input type="number" className="input-field" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الحمامات</label>
                  <input type="number" className="input-field" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">سنة البناء</label>
                  <input type="number" className="input-field" placeholder="2024" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الطابق</label>
                  <input type="number" className="input-field" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">إجمالي الطوابق</label>
                  <input type="number" className="input-field" placeholder="0" />
                </div>
              </div>
              <div className="flex items-center gap-6 mt-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">مواقف سيارات</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500" />
                  <span className="text-sm text-gray-700">مفروش</span>
                </label>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">الصور</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                <ImagePlus className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">اسحب الصور هنا أو انقر للتحميل</p>
                <p className="text-gray-400 text-xs mt-1">PNG, JPG حتى 5MB</p>
              </div>
            </div>
          </div>

          <div>
            <div className="card p-6 sticky top-20">
              <h3 className="text-lg font-bold text-gray-900 mb-4">الموقع</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">المدينة</label>
                  <select required className="input-field">
                    <option value="">اختر المدينة</option>
                    <option value="الرياض">الرياض</option>
                    <option value="جدة">جدة</option>
                    <option value="الدمام">الدمام</option>
                    <option value="مكة المكرمة">مكة المكرمة</option>
                    <option value="المدينة المنورة">المدينة المنورة</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الحي</label>
                  <input type="text" required className="input-field" placeholder="اسم الحي" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">العنوان التفصيلي</label>
                  <textarea rows={2} className="input-field resize-none" placeholder="العنوان الكامل..." />
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-5 h-5" />
                  {saving ? 'جاري الحفظ...' : 'حفظ العقار'}
                </button>
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="btn-outline w-full"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
