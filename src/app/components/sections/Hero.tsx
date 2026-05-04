import { motion } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../shared/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1632898657999-ae6920976661?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Delicious food"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#0B0B0B]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Eng mazali taomlar
          <br />
          <span className="text-[#FF7A00]">Toshkentda</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-8 text-gray-300"
        >
          <div className="flex items-center gap-2">
            <Clock className="text-[#FF7A00]" size={20} />
            <span>Tez yetkazib berish</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-gray-500"></div>
          <div className="flex items-center gap-2">
            <span>Halol mahsulot</span>
          </div>
          <div className="hidden md:block w-1 h-1 rounded-full bg-gray-500"></div>
          <div className="flex items-center gap-2">
            <span>Har kuni ochiq</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={() => window.open('https://t.me/behruz_dot?text=Salom%20men%20buyurtma%20bermoqchiman', '_blank')}
            className="bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-[#FF7A00]/30 hover:shadow-[#FF7A00]/50 transition-all"
          >
            Buyurtma berish
          </Button>
          <Button
            onClick={() => {
              const element = document.getElementById('location');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white/10 hover:bg-white/20 text-white px-8 py-6 text-lg rounded-xl backdrop-blur-sm border border-white/20"
          >
            <MapPin className="mr-2" size={20} />
            Lokatsiya
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5"
        >
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-2 bg-white/50 rounded-full"
          ></motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
