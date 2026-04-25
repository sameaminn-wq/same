import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Users, Target, Award, Building2, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-20 min-h-screen">
        <section className="gradient-hero py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-64 h-64 bg-accent-400 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">من نحن</h1>
            <p className="text-white/70 text-lg">
              تعرف على شركة عقاراتي ورؤيتنا في تقديم أفضل الخدمات العقارية
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-accent-500 font-bold text-sm">قصتنا</span>
                <h2 className="text-3xl font-black text-gray-900 mt-2 mb-6">
                  رواد في مجال العقارات منذ أكثر من 15 عاماً
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  تأسست شركة عقاراتي في عام 2009 برؤية واضحة لتقديم خدمات عقارية
                  متميزة وشاملة في المملكة العربية السعودية. بدأنا كمكتب عقاري صغير
                  في مدينة الرياض، واليوم نفتخر بأننا أصبحنا من أبرز الشركات العقارية
                  في المملكة.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  نؤمن بأن العقار ليس مجرد مبنى، بل هو استثمار في المستقبل. لذلك نسعى
                  دائماً لتقديم أفضل الخيارات العقارية التي تلبي تطلعات عملائنا وتحقق
                  أهدافهم الاستثمارية.
                </p>
                <div className="space-y-3">
                  {['فريق متخصص من الخبراء العقاريين', 'تغطية شاملة في جميع مدن المملكة', 'خدمات ما بعد البيع والمتابعة المستمرة', 'شراكات استراتيجية مع كبار المطورين'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 rounded-2xl p-8 text-center">
                  <p className="text-4xl font-black text-primary-500">+500</p>
                  <p className="text-gray-600 mt-2 font-medium">عقار</p>
                </div>
                <div className="bg-accent-50 rounded-2xl p-8 text-center">
                  <p className="text-4xl font-black text-accent-600">+1200</p>
                  <p className="text-gray-600 mt-2 font-medium">عميل</p>
                </div>
                <div className="bg-accent-50 rounded-2xl p-8 text-center">
                  <p className="text-4xl font-black text-accent-600">+15</p>
                  <p className="text-gray-600 mt-2 font-medium">مدينة</p>
                </div>
                <div className="bg-primary-50 rounded-2xl p-8 text-center">
                  <p className="text-4xl font-black text-primary-500">15</p>
                  <p className="text-gray-600 mt-2 font-medium">سنة خبرة</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: 'رؤيتنا',
                  description: 'أن نكون الشركة العقارية الرائدة والأكثر ثقة في المملكة العربية السعودية، ونقدم حلولاً عقارية مبتكرة تتجاوز توقعات عملائنا.',
                },
                {
                  icon: Award,
                  title: 'رسالتنا',
                  description: 'تقديم خدمات عقارية متكاملة بأعلى معايير الجودة والشفافية، مع التركيز على بناء علاقات طويلة الأمد مع عملائنا.',
                },
                {
                  icon: Users,
                  title: 'قيمنا',
                  description: 'النزاهة والشفافية في جميع تعاملاتنا، الاحترافية في تقديم الخدمات، والابتكار المستمر لتلبية متطلبات السوق.',
                },
              ].map((item) => (
                <div key={item.title} className="card p-8 text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-50 flex items-center justify-center mb-6">
                    <item.icon className="w-8 h-8 text-primary-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-black text-gray-900 mb-12">فريق العمل</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'أحمد محمد', role: 'المدير العام', initials: 'أم' },
                { name: 'سارة العلي', role: 'مديرة المبيعات', initials: 'سع' },
                { name: 'خالد العمري', role: 'مدير التسويق', initials: 'خع' },
                { name: 'فاطمة حسن', role: 'مديرة الاستقبال', initials: 'فح' },
              ].map((member) => (
                <div key={member.name} className="group">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-primary-700
                                flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-white text-2xl font-bold">{member.initials}</span>
                  </div>
                  <h4 className="font-bold text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-500">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
