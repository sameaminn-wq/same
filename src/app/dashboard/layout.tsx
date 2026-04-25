'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getCurrentUser, logout, canAccess } from '@/lib/auth';
import { userRoleLabels } from '@/lib/utils';
import { User } from '@/types';
import {
  LayoutDashboard, Building2, Users, MessageSquare, Settings, LogOut,
  Menu, X, ChevronLeft, Bell,
} from 'lucide-react';

const navItems = [
  { label: 'لوحة التحكم', href: '/dashboard', icon: LayoutDashboard, permission: 'view_dashboard' },
  { label: 'العقارات', href: '/dashboard/properties', icon: Building2, permission: 'manage_properties' },
  { label: 'المستخدمين', href: '/dashboard/users', icon: Users, permission: 'manage_users' },
  { label: 'الرسائل', href: '/dashboard/messages', icon: MessageSquare, permission: 'view_messages' },
  { label: 'الإعدادات', href: '/dashboard/settings', icon: Settings, permission: 'view_settings' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      router.push('/login');
      return;
    }
    setUser(currentUser);
  }, [router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  const filteredNav = navItems.filter((item) => canAccess(user.role, item.permission));

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside
        className={`hidden lg:flex flex-col bg-primary-800 text-white transition-all duration-300 fixed top-0 bottom-0 z-40 ${
          sidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="p-4 flex items-center gap-3 border-b border-white/10">
          <div className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center shrink-0">
            <Building2 className="w-6 h-6 text-primary-800" />
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="text-lg font-bold">عقاراتي</h1>
              <p className="text-[10px] text-white/50">لوحة التحكم</p>
            </div>
          )}
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {filteredNav.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                  isActive
                    ? 'bg-accent-400 text-primary-900 font-bold'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                } ${!sidebarOpen ? 'justify-center' : ''}`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {sidebarOpen && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-white/70 hover:bg-red-500/20
                      hover:text-red-300 transition-all w-full ${!sidebarOpen ? 'justify-center' : ''}`}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="text-sm">تسجيل الخروج</span>}
          </button>
        </div>
      </aside>

      {mobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="absolute right-0 top-0 bottom-0 w-64 bg-primary-800 text-white">
            <div className="p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary-800" />
                </div>
                <h1 className="text-lg font-bold">عقاراتي</h1>
              </div>
              <button onClick={() => setMobileSidebarOpen(false)} className="text-white/70 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="py-4 px-2 space-y-1">
              {filteredNav.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-accent-400 text-primary-900 font-bold'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="absolute bottom-0 right-0 left-0 p-4 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-3 py-3 rounded-xl text-white/70 hover:bg-red-500/20
                         hover:text-red-300 transition-all w-full"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm">تسجيل الخروج</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:mr-64' : 'lg:mr-20'}`}>
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between px-4 lg:px-6 h-16">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden lg:flex p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronLeft className={`w-5 h-5 transition-transform ${!sidebarOpen ? 'rotate-180' : ''}`} />
              </button>
              <div>
                <h2 className="font-bold text-gray-900 text-sm">
                  مرحباً، {user.name}
                </h2>
                <p className="text-xs text-gray-500">
                  {userRoleLabels[user.role]} • {user.department}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-500 font-bold text-sm">{user.name[0]}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
