import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export function StickyOrderButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.open('https://t.me/your_username', '_blank')}
          className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white px-8 py-4 rounded-full shadow-2xl shadow-[#FF7A00]/40 flex items-center gap-3 font-semibold"
        >
          <ShoppingBag size={20} />
          Buyurtma berish
        </motion.button>
      )}
    </AnimatePresence>
  );
}
