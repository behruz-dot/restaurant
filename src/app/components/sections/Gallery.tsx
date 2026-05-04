import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Masonry from 'react-responsive-masonry';
import { X, ZoomIn } from 'lucide-react';
import { ImageWithFallback } from '../shared/ImageWithFallback';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1632898657999-ae6920976661?w=1200',
    alt: 'Delicious burger',
  },
  {
    url: 'https://images.unsplash.com/photo-1687945512099-400cbe94460c?w=1200',
    alt: 'Restaurant interior',
  },
  {
    url: 'https://images.unsplash.com/photo-1673646961623-40914a7e1932?w=1200',
    alt: 'Traditional plov',
  },
  {
    url: 'https://images.unsplash.com/photo-1774989423979-6a7bf5add3f0?w=1200',
    alt: 'Elegant dining',
  },
  {
    url: 'https://images.unsplash.com/photo-1671048110565-2e865490320d?w=1200',
    alt: 'Colorful dishes',
  },
  {
    url: 'https://images.unsplash.com/photo-1776993298456-98c71c0e177e?w=1200',
    alt: 'Modern interior',
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#0B0B0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bizning <span className="text-[#FF7A00]">Galereya</span>
          </h2>
          <p className="text-gray-400 text-lg">Taomlarimiz va interyer</p>
        </motion.div>

        <Masonry columnsCount={3} gutter="1rem">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(index)}
              className="relative overflow-hidden rounded-2xl cursor-pointer group"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white text-center">
                  <ZoomIn size={40} className="mx-auto mb-2" />
                  <p className="text-lg font-semibold">{image.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </Masonry>
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-[110] bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-sm transition-colors"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full"
            >
              <ImageWithFallback
                src={galleryImages[selectedImage].url}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-auto max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl">
                <p className="text-white text-xl font-semibold text-center">
                  {galleryImages[selectedImage].alt}
                </p>
              </div>
            </motion.div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === selectedImage
                      ? 'bg-[#FF7A00] w-8'
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
