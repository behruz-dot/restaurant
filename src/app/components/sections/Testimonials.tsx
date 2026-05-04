import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Javohir Karimov',
    rating: 5,
    comment: 'Juda mazali taomlar! Yetkazib berish ham tez. Hammaga tavsiya qilaman!',
    role: 'Doimiy mijoz',
  },
  {
    name: 'Dilnoza Rahimova',
    rating: 5,
    comment: "O'sh plovi ajoyib! Xuddi ona tayyorlagandek. Narxi ham qulay.",
    role: 'Doimiy mijoz',
  },
  {
    name: 'Sardor Aliyev',
    rating: 5,
    comment: 'Burgerlar juda mazali. Premium sifat va tez xizmat. Rahmat!',
    role: 'Doimiy mijoz',
  },
  {
    name: 'Malika Yusupova',
    rating: 5,
    comment: 'Eng yaxshi restoran Toshkentda. Taomlar har doim yangi va issiq!',
    role: 'Doimiy mijoz',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Mijozlar <span className="text-[#FF7A00]">fikrlari</span>
          </h2>
          <p className="text-gray-400 text-lg">Bizni tanlaganlar nima deydi</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-[#FF7A00]/30 transition-all relative"
            >
              <Quote className="absolute top-4 right-4 text-[#FF7A00]/20" size={32} />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-[#FF7A00] fill-[#FF7A00]" size={16} />
                ))}
              </div>

              <p className="text-gray-300 mb-4 italic">"{testimonial.comment}"</p>

              <div className="border-t border-white/10 pt-4">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
