'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDashboardStats } from '@/lib/data';
import { formatPrice, formatNumber, propertyTypeLabels, formatDate } from '@/lib/utils';
import { DashboardStats } from '@/types';
import {
  Building2, TrendingUp, Users, MessageSquare, Eye, Home,
  Key, ArrowLeft, Clock, Mail,
} from 'lucide-react';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const data = getDashboardStats();
    setStats(data);
  }, []);

  const user = getCurrentUser();

  if (!stats) return null;

  const statCards = [
    {
      icon: Building2,
      label: 'إجمالي العقارات',
      value: stats.totalProperties,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Home,
      label: 'عقارات للبيع',
      value: stats.propertiesForSale,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
    },
    {
      icon: Key,
      label: 'عقارات للإيجار',
      value: stats.propertiesForRent,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Eye,
      label: 'إجمالي المشاهدات',
      value: formatNumber(stats.totalViews),
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: MessageSquare,
      label: 'الرسائل',
      value: stats.totalMessages,
      color: 'bg-pink-500',
      bgColor: 'bg-pink-50',
      badge: stats.unreadMessages > 0 ? `${stats.unreadMessages} جديد` : undefined,
    },
    {
      icon: Users,
      label: 'المستخدمين',
      value: stats.totalUsers,
      color: 'bg-teal-500',
      bgColor: 'bg-teal-50',
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900">لوحة التحكم</h1>
        <p className="text-gray-500 text-sm mt-1">نظرة عامة على النظام والإحصائيات</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map((card) => (
          <div key={card.label} className="stat-card">
            <div className={`w-12 h-12 rounded-xl ${card.bgColor} flex items-center justify-center shrink-0`}>
              <card.icon className={`w-6 h-6 ${card.color.replace('bg-', 'text-')}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-500">{card.label}</p>
              <div className="flex items-center gap-2">
                <p className="text-2xl font-black text-gray-900">{card.value}</p>
                {card.badge && (
                  <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">
                    {card.badge}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">أحدث العقارات</h3>
            <Link
              href="/dashboard/properties"
              className="text-primary-500 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {stats.recentProperties.map((property) => (
              <div key={property.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-16 h-16 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                  <Building2 className="w-7 h-7 text-primary-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm truncate">{property.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {propertyTypeLabels[property.type]} • {property.location}
                  </p>
                </div>
                <div className="text-left shrink-0">
                  <p className="text-sm font-bold text-primary-500">{formatPrice(property.price)}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                    <Eye className="w-3 h-3" />
                    {property.views}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">أحدث الرسائل</h3>
            <Link
              href="/dashboard/messages"
              className="text-primary-500 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              عرض الكل
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {stats.recentMessages.map((message) => (
              <div key={message.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  message.isRead ? 'bg-gray-100' : 'bg-primary-100'
                }`}>
                  <Mail className={`w-5 h-5 ${message.isRead ? 'text-gray-400' : 'text-primary-500'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-gray-900 text-sm">{message.name}</h4>
                    {!message.isRead && (
                      <span className="w-2 h-2 bg-primary-500 rounded-full" />
                    )}
                  </div>
                  <p className="text-xs text-gray-700 mt-0.5 font-medium">{message.subject}</p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{message.message}</p>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-400 shrink-0">
                  <Clock className="w-3 h-3" />
                  {formatDate(message.createdAt)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {user?.role === 'admin' && (
        <div className="mt-6 card p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">إجراءات سريعة</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/dashboard/properties/new"
              className="flex items-center gap-3 p-4 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors"
            >
              <Building2 className="w-6 h-6 text-primary-500" />
              <span className="font-medium text-primary-700">إضافة عقار جديد</span>
            </Link>
            <Link
              href="/dashboard/users"
              className="flex items-center gap-3 p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
            >
              <Users className="w-6 h-6 text-green-500" />
              <span className="font-medium text-green-700">إدارة المستخدمين</span>
            </Link>
            <Link
              href="/dashboard/messages"
              className="flex items-center gap-3 p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors"
            >
              <MessageSquare className="w-6 h-6 text-purple-500" />
              <span className="font-medium text-purple-700">عرض الرسائل</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
