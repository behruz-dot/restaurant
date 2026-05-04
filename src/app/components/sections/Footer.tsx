import { motion } from 'motion/react';
import { Facebook, Instagram, Send } from 'lucide-react';
import logo from '../../../imports/icons8-restaurant-64.png';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
              <h3 className="text-2xl font-bold text-white">
                <span className="text-[#FF7A00]">Mazali</span>Taom
              </h3>
            </div>
            <p className="text-gray-400">
              Eng mazali va sifatli taomlar Toshkentda
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Tezkor havolalar</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#FF7A00] transition-colors"
                >
                  Menyu
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#FF7A00] transition-colors"
                >
                  Biz haqimizda
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-[#FF7A00] transition-colors"
                >
                  Aloqa
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Aloqa</h4>
            <ul className="space-y-2 text-gray-400">
              <li>+998 (90) 123-45-67</li>
              <li>info@mazalitaom.uz</li>
              <li>Toshkent sh., Yunusobod t.</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Ijtimoiy tarmoqlar</h4>
            <div className="flex gap-3">
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://t.me/behruz_dot"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[#FF7A00] w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
              >
                <Send size={20} className="text-white" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://instagram.com/dyrroth.n1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[#FF7A00] w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram size={20} className="text-white" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -2 }}
                href="https://facebook.com/your_page"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[#FF7A00] w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook size={20} className="text-white" />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>&copy; 2026 MazaliTaom. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
}
