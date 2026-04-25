import { CheckCircle2, Trophy, Clock, TrendingUp } from 'lucide-react';

const features = [
  {
    icon: Trophy,
    title: 'خبرة واسعة',
    description: 'أكثر من 15 عاماً من الخبرة في السوق العقاري السعودي',
  },
  {
    icon: CheckCircle2,
    title: 'موثوقية عالية',
    description: 'جميع عقاراتنا موثقة ومعتمدة من الجهات الرسمية',
  },
  {
    icon: Clock,
    title: 'سرعة في الإنجاز',
    description: 'نلتزم بتنفيذ المعاملات في أسرع وقت ممكن',
  },
  {
    icon: TrendingUp,
    title: 'أسعار تنافسية',
    description: 'نوفر أفضل الأسعار في السوق مع ضمان الجودة',
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-400 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-accent-400 font-bold text-sm tracking-wider">لماذا نحن</span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
            لماذا تختار عقاراتي؟
          </h2>
          <p className="text-white/60 mt-3 max-w-2xl mx-auto">
            نتميز بتقديم خدمات عقارية استثنائية تجعلنا الخيار الأول في المملكة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass rounded-2xl p-8 text-center group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-400/20 flex items-center justify-center mb-6
                            group-hover:bg-accent-400 transition-colors duration-300">
                <feature.icon className="w-8 h-8 text-accent-400 group-hover:text-primary-900 transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
