import { motion } from 'motion/react';
import { Gift, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export function Promo() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden p-8 md:p-16 bg-gradient-to-br from-[#FF7A00] via-[#FF6B00] to-[#FF4500] shadow-2xl shadow-[#FF7A00]/40"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-white/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-radial from-black/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6"
            >
              <Gift className="text-white" size={40} />
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Bugungi Maxsus Taklif!
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              2 ta burger olsangiz — <span className="font-bold">Sovg'a sifatida Cola!</span>
            </p>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto italic">
              "Mazali taomlar nafaqat qorinni to'ydiradi, balki ko'ngilga iliqlik va yuzga tabassum ulashadi. Biz bilan har bir lahzangiz yanada totli bo'lsin!"
            </p>

            <Button
              onClick={() => window.open('https://t.me/behruz_dot?text=Salom%2C%20men%20maxsus%20taklifdan%20foydalanib%20buyurtma%20bermoqchiman!', '_blank')}
              size="lg"
              className="bg-white text-[#FF7A00] hover:bg-white/90 px-8 py-6 text-lg rounded-xl shadow-xl group"
            >
              Buyurtma berish
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
