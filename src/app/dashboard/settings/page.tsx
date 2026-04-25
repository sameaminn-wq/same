'use client';

import { useState, useEffect } from 'react';
import { getCurrentUser } from '@/lib/auth';
import { userRoleLabels } from '@/lib/utils';
import { User, Save, Bell, Lock, Globe, Palette } from 'lucide-react';

export default function SettingsPage() {
  const [user, setUser] = useState(getCurrentUser());
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile', label: 'الملف الشخصي', icon: User },
    { id: 'notifications', label: 'الإشعارات', icon: Bell },
    { id: 'security', label: 'الأمان', icon: Lock },
    { id: 'general', label: 'عام', icon: Globe },
  ];

  if (!user) return null;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-gray-900">الإعدادات</h1>
        <p className="text-gray-500 text-sm mt-1">إدارة حسابك وتفضيلاتك</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="card p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-50 text-primary-500'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">الملف الشخصي</h3>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-500 font-bold text-2xl">{user.name[0]}</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{user.name}</h4>
                  <p className="text-sm text-gray-500">{userRoleLabels[user.role]} • {user.department}</p>
                  <button className="text-sm text-primary-500 font-medium mt-1 hover:underline">
                    تغيير الصورة
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                    <input type="text" className="input-field" defaultValue={user.name} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                    <input type="email" className="input-field" defaultValue={user.email} readOnly />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال</label>
                    <input type="tel" className="input-field" defaultValue={user.phone || ''} dir="ltr" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">القسم</label>
                    <input type="text" className="input-field" defaultValue={user.department || ''} readOnly />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm">
                  <Save className="w-4 h-4" />
                  {saved ? 'تم الحفظ!' : 'حفظ التعديلات'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">إعدادات الإشعارات</h3>
              <div className="space-y-6">
                {[
                  { label: 'إشعارات الرسائل الجديدة', desc: 'تلقي إشعار عند وصول رسالة جديدة' },
                  { label: 'إشعارات العقارات', desc: 'تلقي إشعار عند إضافة أو تعديل عقار' },
                  { label: 'تقارير أسبوعية', desc: 'تلقي تقرير أسبوعي بالإحصائيات' },
                  { label: 'إشعارات البريد الإلكتروني', desc: 'إرسال الإشعارات للبريد الإلكتروني' },
                ].map((item, idx) => (
                  <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{item.label}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={idx < 2} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer
                                    peer-checked:after:translate-x-full peer-checked:after:-translate-x-full
                                    rtl:peer-checked:after:translate-x-full
                                    after:content-[''] after:absolute after:top-[2px] after:start-[2px]
                                    after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all
                                    peer-checked:bg-primary-500" />
                    </label>
                  </div>
                ))}
              </div>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm mt-6">
                <Save className="w-4 h-4" />
                {saved ? 'تم الحفظ!' : 'حفظ الإعدادات'}
              </button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">الأمان وكلمة المرور</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الحالية</label>
                  <input type="password" className="input-field" placeholder="أدخل كلمة المرور الحالية" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الجديدة</label>
                  <input type="password" className="input-field" placeholder="أدخل كلمة المرور الجديدة" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">تأكيد كلمة المرور</label>
                  <input type="password" className="input-field" placeholder="أعد إدخال كلمة المرور الجديدة" />
                </div>
              </div>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm mt-6">
                <Lock className="w-4 h-4" />
                {saved ? 'تم التحديث!' : 'تحديث كلمة المرور'}
              </button>
            </div>
          )}

          {activeTab === 'general' && (
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">الإعدادات العامة</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">اللغة</label>
                  <select className="input-field max-w-xs">
                    <option>العربية</option>
                    <option>English</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">المنطقة الزمنية</label>
                  <select className="input-field max-w-xs">
                    <option>توقيت الرياض (GMT+3)</option>
                    <option>توقيت مكة المكرمة (GMT+3)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">العملة الافتراضية</label>
                  <select className="input-field max-w-xs">
                    <option>ريال سعودي (SAR)</option>
                    <option>دولار أمريكي (USD)</option>
                  </select>
                </div>
              </div>
              <button onClick={handleSave} className="btn-primary flex items-center gap-2 text-sm mt-6">
                <Save className="w-4 h-4" />
                {saved ? 'تم الحفظ!' : 'حفظ الإعدادات'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
