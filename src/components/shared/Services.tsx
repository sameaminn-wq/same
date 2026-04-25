import { Building, Key, BarChart3, Shield, Users, Headphones } from 'lucide-react';

const services = [
  {
    icon: Building,
    title: 'بيع العقارات',
    description: 'نساعدك في بيع عقارك بأفضل سعر ممكن من خلال شبكة واسعة من المشترين المحتملين.',
  },
  {
    icon: Key,
    title: 'تأجير العقارات',
    description: 'نوفر لك أفضل خيارات التأجير مع ضمان حقوق المالك والمستأجر.',
  },
  {
    icon: BarChart3,
    title: 'التقييم العقاري',
    description: 'تقييم احترافي ودقيق للعقارات من قبل خبراء معتمدين في السوق.',
  },
  {
    icon: Shield,
    title: 'إدارة الأملاك',
    description: 'إدارة شاملة لعقاراتك تشمل الصيانة والتحصيل والمتابعة المستمرة.',
  },
  {
    icon: Users,
    title: 'الاستشارات العقارية',
    description: 'نقدم استشارات متخصصة لمساعدتك في اتخاذ أفضل القرارات الاستثمارية.',
  },
  {
    icon: Headphones,
    title: 'خدمة العملاء',
    description: 'فريق متخصص متاح على مدار الساعة لخدمتك والإجابة على استفساراتك.',
  },
];

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent-500 font-bold text-sm tracking-wider">خدماتنا</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">
            خدمات عقارية متكاملة
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            نقدم مجموعة شاملة من الخدمات العقارية التي تلبي جميع احتياجاتكم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="card p-8 group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-6
                            group-hover:bg-primary-500 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary-500 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
