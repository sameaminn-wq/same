'use client';

import { useState } from 'react';
import { messages } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { Mail, MailOpen, Trash2, Eye, X, Clock, Phone as PhoneIcon, User } from 'lucide-react';
import { Message } from '@/types';

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  const filtered = messages.filter((m) => {
    if (filter === 'unread') return !m.isRead;
    if (filter === 'read') return m.isRead;
    return true;
  });

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">الرسائل</h1>
          <p className="text-gray-500 text-sm mt-1">
            {messages.length} رسالة • {unreadCount} غير مقروءة
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['all', 'unread', 'read'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {f === 'all' ? 'الكل' : f === 'unread' ? 'غير مقروءة' : 'مقروءة'}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="divide-y divide-gray-100">
          {filtered.map((message) => (
            <div
              key={message.id}
              onClick={() => setSelectedMessage(message)}
              className={`flex items-start gap-4 p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                !message.isRead ? 'bg-primary-50/50' : ''
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                message.isRead ? 'bg-gray-100' : 'bg-primary-100'
              }`}>
                {message.isRead ? (
                  <MailOpen className="w-5 h-5 text-gray-400" />
                ) : (
                  <Mail className="w-5 h-5 text-primary-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className={`text-sm ${!message.isRead ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                    {message.name}
                  </h3>
                  {!message.isRead && <span className="w-2 h-2 bg-primary-500 rounded-full shrink-0" />}
                </div>
                <p className={`text-sm mt-0.5 ${!message.isRead ? 'font-bold text-gray-800' : 'text-gray-600'}`}>
                  {message.subject}
                </p>
                <p className="text-xs text-gray-400 mt-1 truncate">{message.message}</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400 shrink-0 mt-1">
                <Clock className="w-3 h-3" />
                {formatDate(message.createdAt)}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <Mail className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-500">لا توجد رسائل</p>
            </div>
          )}
        </div>
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-2xl max-w-lg mx-4 w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">{selectedMessage.subject}</h3>
              <button onClick={() => setSelectedMessage(null)} className="p-2 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{selectedMessage.name}</h4>
                  <p className="text-sm text-gray-500">{selectedMessage.email}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <PhoneIcon className="w-4 h-4" />
                  <span dir="ltr">{selectedMessage.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>{formatDate(selectedMessage.createdAt)}</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-700 leading-relaxed">{selectedMessage.message}</p>
              </div>

              <div className="flex items-center gap-3 mt-6">
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
                >
                  <Mail className="w-4 h-4" />
                  رد بالبريد
                </a>
                <button className="p-3 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
