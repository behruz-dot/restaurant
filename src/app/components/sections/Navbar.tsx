import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/button';
import logo from '../../../imports/icons8-restaurant-64.png';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0B0B0B]/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-2xl font-bold text-white cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
            <span className="hidden sm:inline">
              <span className="text-[#FF7A00]">Mazali</span>Taom
            </span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('menu')}
              className="text-gray-300 hover:text-[#FF7A00] transition-colors"
            >
              Menyu
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-[#FF7A00] transition-colors"
            >
              Biz haqimizda
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-gray-300 hover:text-[#FF7A00] transition-colors"
            >
              Aloqa
            </button>
            <Button
              onClick={() => window.open('https://t.me/behruz_dot?text=Salom%20men%20buyurtma%20bermoqchiman' , '_blank')}
              className="bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white px-6 py-2 rounded-xl"
            >
              Buyurtma
            </Button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-white/10"
        >
          <div className="px-4 pt-2 pb-4 space-y-3">
            <button
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left text-gray-300 hover:text-[#FF7A00] py-2 transition-colors"
            >
              Menyu
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-gray-300 hover:text-[#FF7A00] py-2 transition-colors"
            >
              Biz haqimizda
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="block w-full text-left text-gray-300 hover:text-[#FF7A00] py-2 transition-colors"
            >
              Aloqa
            </button>
            <Button
              onClick={() => window.open('https://t.me/your_username', '_blank')}
              className="w-full bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white rounded-xl"
            >
              Buyurtma
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
