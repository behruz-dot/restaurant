import { motion } from 'motion/react';
import { UtensilsCrossed, MousePointer, MessageCircle } from 'lucide-react';

const steps = [
  {
    icon: UtensilsCrossed,
    title: 'Taom tanlang',
    description: "Menyudan o'zingizga yoqqan taomni tanlang",
    step: '01',
  },
  {
    icon: MousePointer,
    title: 'Tugmani bosing',
    description: '"Buyurtma berish" tugmasini bosing',
    step: '02',
  },
  {
    icon: MessageCircle,
    title: 'Tasdiqlang',
    description: 'Telegram orqali buyurtmangizni tasdiqlang',
    step: '03',
  },
];

export function HowToOrder() {
  return (
    <section className="py-20 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Qanday <span className="text-[#FF7A00]">buyurtma</span> berish mumkin?
          </h2>
          <p className="text-gray-400 text-lg">3 ta oddiy qadam</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-[#FF7A00]/30 transition-all text-center group hover:scale-105 duration-300">
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#FF7A00] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-[#FF7A00]/30">
                  {step.step}
                </div>

                <div className="bg-[#FF7A00]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#FF7A00]/20 transition-colors">
                  <step.icon className="text-[#FF7A00]" size={40} />
                </div>

                <h3 className="text-2xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#FF7A00] to-transparent"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
