'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { users } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { userRoleLabels, formatDate } from '@/lib/utils';
import {
  Plus, Search, Edit, Trash2, Shield, UserCheck, UserX,
  Mail, Phone, Building2,
} from 'lucide-react';

export default function UsersPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
      router.push('/dashboard');
    }
    setCurrentUser(user);
  }, [router]);

  const filtered = users.filter((u) =>
    search === '' || u.name.includes(search) || u.email.includes(search)
  );

  const roleColors: Record<string, string> = {
    admin: 'bg-purple-100 text-purple-700',
    employee: 'bg-blue-100 text-blue-700',
    secretary: 'bg-green-100 text-green-700',
  };

  const roleIcons: Record<string, typeof Shield> = {
    admin: Shield,
    employee: UserCheck,
    secretary: Building2,
  };

  if (!currentUser || currentUser.role !== 'admin') return null;

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">إدارة المستخدمين</h1>
          <p className="text-gray-500 text-sm mt-1">{users.length} مستخدم مسجل</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          إضافة مستخدم
        </button>
      </div>

      <div className="card p-4 mb-6">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث بالاسم أو البريد الإلكتروني..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pr-11"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((user) => {
          const RoleIcon = roleIcons[user.role];
          return (
            <div key={user.id} className="card p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    user.isActive ? 'bg-primary-100' : 'bg-gray-100'
                  }`}>
                    <span className={`font-bold text-lg ${user.isActive ? 'text-primary-500' : 'text-gray-400'}`}>
                      {user.name[0]}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{user.name}</h3>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${roleColors[user.role]}`}>
                      <RoleIcon className="w-3 h-3" />
                      {userRoleLabels[user.role]}
                    </span>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full ${user.isActive ? 'bg-green-500' : 'bg-gray-300'}`}
                  title={user.isActive ? 'نشط' : 'غير نشط'}
                />
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Phone className="w-4 h-4" />
                    <span dir="ltr">{user.phone}</span>
                  </div>
                )}
                {user.department && (
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Building2 className="w-4 h-4" />
                    <span>{user.department}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400">انضم: {formatDate(user.createdAt)}</span>
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-500 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-orange-500 transition-colors">
                    {user.isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl p-6 max-w-md mx-4 w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-4">إضافة مستخدم جديد</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                <input type="text" required className="input-field" placeholder="أدخل الاسم" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                <input type="email" required className="input-field" placeholder="example@aqarat.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال</label>
                <input type="tel" className="input-field" placeholder="+966 5x xxx xxxx" dir="ltr" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الصلاحية</label>
                <select required className="input-field">
                  <option value="">اختر الصلاحية</option>
                  <option value="admin">مدير - تحكم كامل</option>
                  <option value="employee">موظف - وصول محدود</option>
                  <option value="secretary">سكرتارية</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">القسم</label>
                <input type="text" className="input-field" placeholder="مثال: المبيعات" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور</label>
                <input type="password" required className="input-field" placeholder="كلمة مرور قوية" />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors">
                  إلغاء
                </button>
                <button type="submit" className="flex-1 btn-primary !py-2.5">
                  إضافة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
