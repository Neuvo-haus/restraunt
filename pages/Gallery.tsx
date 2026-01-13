import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../constants';
import { GalleryItem } from '../types';
import TiltCard from '../components/TiltCard';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemAnim: Variants = {
    hidden: { y: 20, opacity: 0 },
    show: { 
        y: 0, 
        opacity: 1,
        transition: { type: "spring", stiffness: 50, damping: 20 }
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-mirchi-cream dark:bg-mirchi-charcoal px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
             initial={{ y: -20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="text-5xl font-serif font-bold text-mirchi-red mb-4"
          >
              Our Ambience
          </motion.h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">A visual journey through our food, culture, and moments.</p>
        </div>

        <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              variants={itemAnim}
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="cursor-pointer"
              layoutId={`gallery-item-${item.id}`}
            >
              <TiltCard className="h-full">
                <div className="group relative overflow-hidden rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 h-full">
                  <div className="aspect-[4/3] overflow-hidden">
                    <motion.img 
                        src={item.src} 
                        alt={item.alt} 
                        layoutId={`gallery-img-${item.id}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center p-4" style={{ transform: "translateZ(30px)" }}>
                        <ZoomIn className="text-white mx-auto mb-2" size={32} />
                        <p className="text-white font-bold text-lg font-serif">{item.alt}</p>
                        <p className="text-mirchi-saffron text-xs uppercase tracking-widest">{item.category}</p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors bg-white/10 p-2 rounded-full z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <div
                className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
            >
                <motion.div 
                    layoutId={`gallery-item-${selectedImage.id}`}
                    className="relative w-full h-full rounded-lg overflow-hidden shadow-2xl"
                >
                    <motion.img
                        layoutId={`gallery-img-${selectedImage.id}`}
                        src={selectedImage.src}
                        alt={selectedImage.alt}
                        className="w-full h-full object-contain max-h-[80vh]"
                    />
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-center"
                >
                    <h3 className="text-3xl text-white font-serif mb-2">{selectedImage.alt}</h3>
                    <div className="inline-block px-4 py-1 border border-white/20 rounded-full text-sm text-gray-300 uppercase tracking-widest">
                        {selectedImage.category}
                    </div>
                </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;