import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ImageWithFallback } from '../shared/ImageWithFallback';

const menuItems = {
  fastfood: [
    {
      name: 'Premium Burger',
      price: '35,000',
      image: 'https://images.unsplash.com/photo-1632898657999-ae6920976661?w=400',
      description: 'Juicy beef patty with fresh vegetables',
    },
    {
      name: 'Chicken Burger',
      price: '28,000',
      image: 'https://images.unsplash.com/photo-1632898658030-ead731d252d4?w=400',
      description: 'Crispy chicken with special sauce',
    },
    {
      name: 'Double Cheese Burger',
      price: '42,000',
      image: 'https://images.unsplash.com/photo-1632898658005-af95f6fa589c?w=400',
      description: 'Double patty with melted cheese',
    },
    {
      name: 'BBQ Burger',
      price: '38,000',
      image: 'https://images.unsplash.com/photo-1627378378955-a3f4e406c5de?w=400',
      description: 'Smoky BBQ sauce with crispy bacon',
    },
  ],
  milliy: [
    {
      name: "O'sh Plovi",
      price: '32,000',
      image: 'https://images.unsplash.com/photo-1673646961623-40914a7e1932?w=400',
      description: 'Traditional Uzbek pilaf',
    },
    {
      name: 'Shashlik',
      price: '45,000',
      image: 'https://images.unsplash.com/photo-1671048110565-2e865490320d?w=400',
      description: 'Grilled meat skewers',
    },
    {
      name: "Lag'mon",
      price: '28,000',
      image: 'https://images.unsplash.com/photo-1671048116663-eda1518a169b?w=400',
      description: 'Hand-pulled noodles with vegetables',
    },
    {
      name: 'Norin',
      price: '30,000',
      image: 'https://images.unsplash.com/photo-1671048116858-e8ef69175b2d?w=400',
      description: 'Traditional horse meat dish',
    },
  ],
  ichimliklar: [
    {
      name: 'Coca-Cola',
      price: '8,000',
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400',
      description: '0.5L bottle',
    },
    {
      name: 'Fresh Juice',
      price: '12,000',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
      description: 'Freshly squeezed orange juice',
    },
    {
      name: 'Green Tea',
      price: '5,000',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400',
      description: 'Traditional green tea',
    },
    {
      name: 'Ayran',
      price: '7,000',
      image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400',
      description: 'Traditional yogurt drink',
    },
  ],
};

export function Menu() {
  const [activeTab, setActiveTab] = useState('fastfood');

  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-[#0B0B0B] to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bizning <span className="text-[#FF7A00]">Menyu</span>
          </h2>
          <p className="text-gray-400 text-lg">Eng mazali taomlar tanlab oling</p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12 bg-transparent gap-3 p-0">
            <TabsTrigger
              value="fastfood"
              className="rounded-xl py-3 px-6 bg-white/5 border-2 border-white/10 text-gray-400 data-[state=active]:bg-[#FF7A00] data-[state=active]:border-[#FF7A00] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#FF7A00]/30 transition-all font-medium"
            >
              Fast Food
            </TabsTrigger>
            <TabsTrigger
              value="milliy"
              className="rounded-xl py-3 px-6 bg-white/5 border-2 border-white/10 text-gray-400 data-[state=active]:bg-[#FF7A00] data-[state=active]:border-[#FF7A00] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#FF7A00]/30 transition-all font-medium"
            >
              Milliy Taomlar
            </TabsTrigger>
            <TabsTrigger
              value="ichimliklar"
              className="rounded-xl py-3 px-6 bg-white/5 border-2 border-white/10 text-gray-400 data-[state=active]:bg-[#FF7A00] data-[state=active]:border-[#FF7A00] data-[state=active]:text-white data-[state=active]:shadow-lg data-[state=active]:shadow-[#FF7A00]/30 transition-all font-medium"
            >
              Ichimliklar
            </TabsTrigger>
          </TabsList>

          {Object.entries(menuItems).map(([key, items]) => (
            <TabsContent key={key} value={key}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#FF7A00]/30 transition-all group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-semibold text-white mb-1">{item.name}</h3>
                      <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-[#FF7A00]">{item.price} so'm</span>
                        <Button
                          onClick={() => window.open(`https://t.me/behruz_dot?text=Salom%20men%20${encodeURIComponent(item.name)}%20buyurtma%20bermoqchiman`, '_blank')}
                          size="sm"
                          className="bg-[#FF7A00] hover:bg-[#FF7A00]/90 rounded-xl"
                        >
                          <ShoppingCart size={16} />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
