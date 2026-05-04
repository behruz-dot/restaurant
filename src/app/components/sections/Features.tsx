import { motion } from 'motion/react';
import { Zap, Truck, DollarSign, Shield } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Yangi mahsulot',
    description: 'Faqat toza va yangi ingredientlardan tayyorlaymiz',
  },
  {
    icon: Truck,
    title: 'Tez yetkazib berish',
    description: '30 daqiqada eshigingizgacha yetkazib beramiz',
  },
  {
    icon: DollarSign,
    title: 'Arzon narxlar',
    description: 'Sifatli taomlar hamyonbop narxlarda',
  },
  {
    icon: Zap,
    title: 'Ishonchli xizmat',
    description: '10,000+ dan ortiq qoniqarli mijozlar',
  },
];

export function Features() {
  return (
    <section id="about" className="py-20 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Nima uchun <span className="text-[#FF7A00]">bizni</span> tanlash kerak?
          </h2>
          <p className="text-gray-400 text-lg">Mijozlarimiz uchun eng yaxshi xizmat</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-[#FF7A00]/30 transition-all cursor-pointer group"
            >
              <div className="bg-[#FF7A00]/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#FF7A00]/20 transition-colors">
                <feature.icon className="text-[#FF7A00]" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
