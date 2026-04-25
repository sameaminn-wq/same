import Link from 'next/link';
import { Phone, MessageSquare } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="gradient-hero rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent-400 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-300 rounded-full blur-3xl" />
          </div>

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              هل تبحث عن العقار المثالي؟
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              فريقنا المتخصص جاهز لمساعدتك في العثور على العقار الذي يناسب احتياجاتك وميزانيتك
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="btn-accent flex items-center gap-2 !px-8"
              >
                <MessageSquare className="w-5 h-5" />
                تواصل معنا
              </Link>
              <a
                href="tel:+966501234567"
                className="flex items-center gap-2 text-white border-2 border-white/30 px-8 py-3 rounded-lg
                         font-semibold hover:bg-white/10 transition-all"
              >
                <Phone className="w-5 h-5" />
                اتصل الآن
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
