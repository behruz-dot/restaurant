import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export function Location() {
  return (
    <section id="location" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bizning <span className="text-[#FF7A00]">Manzil</span>
          </h2>
          <p className="text-gray-400 text-lg">Kelib ko'ring yoki buyurtma bering</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="bg-[#FF7A00]/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-[#FF7A00]" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Manzil</h3>
                  <p className="text-gray-400">Toshkent sh., Yunusobod t., Abdulla Qodiriy ko'chasi 12</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="bg-[#FF7A00]/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="text-[#FF7A00]" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Telefon</h3>
                  <a href="tel:+998901234567" className="text-gray-400 hover:text-[#FF7A00] transition-colors">
                    +998 (90) 123-45-67
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="bg-[#FF7A00]/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="text-[#FF7A00]" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Ish vaqti</h3>
                  <p className="text-gray-400">Har kuni: 10:00 - 23:00</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="flex items-start gap-4">
                <div className="bg-[#FF7A00]/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="text-[#FF7A00]" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Email</h3>
                  <a href="mailto:info@mazalitaom.uz" className="text-gray-400 hover:text-[#FF7A00] transition-colors">
                    info@mazalitaom.uz
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.567890!2d69.240562!3d41.311158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE4JzQwLjIiTiA2OcKwMTQnMjYuMCJF!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
