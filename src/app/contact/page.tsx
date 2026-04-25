'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <Header />
      <main className="pt-32 pb-20 min-h-screen">
        <section className="gradient-hero py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-accent-400 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">تواصل معنا</h1>
            <p className="text-white/70 text-lg">
              نحن هنا لمساعدتك. تواصل معنا وسنرد عليك في أقرب وقت
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h2>

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                    <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-green-700 mb-2">تم إرسال رسالتك بنجاح!</h3>
                    <p className="text-green-600">سنتواصل معك في أقرب وقت ممكن.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                        <input
                          type="text"
                          required
                          className="input-field"
                          placeholder="أدخل اسمك الكامل"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                        <input
                          type="email"
                          required
                          className="input-field"
                          placeholder="example@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال</label>
                        <input
                          type="tel"
                          required
                          className="input-field"
                          placeholder="+966 5x xxx xxxx"
                          dir="ltr"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">الموضوع</label>
                        <select className="input-field" required>
                          <option value="">اختر الموضوع</option>
                          <option value="buy">استفسار عن شراء عقار</option>
                          <option value="rent">استفسار عن تأجير عقار</option>
                          <option value="sell">عرض عقار للبيع</option>
                          <option value="evaluate">تقييم عقار</option>
                          <option value="other">أخرى</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">الرسالة</label>
                      <textarea
                        required
                        rows={5}
                        className="input-field resize-none"
                        placeholder="اكتب رسالتك هنا..."
                      />
                    </div>
                    <button type="submit" className="btn-primary flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      إرسال الرسالة
                    </button>
                  </form>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">معلومات التواصل</h2>
                <div className="space-y-6">
                  {[
                    {
                      icon: MapPin,
                      title: 'العنوان',
                      details: ['الرياض، المملكة العربية السعودية', 'حي العليا، شارع العروبة'],
                    },
                    {
                      icon: Phone,
                      title: 'الهاتف',
                      details: ['+966 50 123 4567', '+966 11 234 5678'],
                      dir: 'ltr' as const,
                    },
                    {
                      icon: Mail,
                      title: 'البريد الإلكتروني',
                      details: ['info@aqarat.com', 'sales@aqarat.com'],
                    },
                    {
                      icon: Clock,
                      title: 'ساعات العمل',
                      details: ['الأحد - الخميس: 9:00 ص - 6:00 م', 'السبت: 10:00 ص - 2:00 م'],
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                        <item.icon className="w-6 h-6 text-primary-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                        {item.details.map((detail) => (
                          <p key={detail} className="text-sm text-gray-500" dir={item.dir}>
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-gray-100 rounded-2xl h-64 flex items-center justify-center">
                  <p className="text-gray-400 text-sm">خريطة الموقع</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
