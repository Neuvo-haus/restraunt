import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  // Page animation variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  return (
    <motion.div 
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.5 }}
      className="w-full overflow-hidden bg-mirchi-cream dark:bg-mirchi-charcoal"
    >
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div 
            style={{ y: y1 }}
            className="absolute inset-0 z-0"
        >
            <img 
                src="https://images.unsplash.com/photo-1596560548464-f010549b84d7?q=80&w=2070&auto=format&fit=crop" 
                alt="Spice Market" 
                className="w-full h-full object-cover opacity-80" 
            />
            <div className="absolute inset-0 bg-black/50"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4">
            <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-serif font-bold text-white mb-4"
            >
                Our Philosophy
            </motion.h1>
            <motion.p 
                 initial={{ y: 30, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-mirchi-saffron font-light tracking-widest uppercase"
            >
                Tradition Reimagined
            </motion.p>
        </div>
      </div>

      {/* Content Section 1 */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                  <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-6">Roots in India, Vision for the Future</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg font-light">
                      "Neuvo" implies the new, the fresh, the beginning. "Neuvo Taste" was born from a desire to break the mold of traditional curry houses. We asked ourselves: what happens when ancient recipes meet molecular gastronomy and modern Australian produce?
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg font-light">
                      Our kitchen is a laboratory of flavor. We respect the integrity of spices sourced directly from Kerala and Rajasthan, but we present them in ways that surprise the eye and delight the palate. This is not just dinner; it is an evolution.
                  </p>
              </motion.div>
              <div className="relative h-[500px]">
                  <motion.div 
                     style={{ y: y2 }}
                     className="absolute inset-0"
                  >
                      <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Modern Plating" className="w-full h-full object-cover rounded-2xl shadow-2xl" />
                  </motion.div>
              </div>
          </div>
      </section>

      {/* Parallax Strip */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden my-12">
           <div className="absolute inset-0 bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')" }}>
               <div className="absolute inset-0 bg-mirchi-red/80 mix-blend-multiply"></div>
           </div>
           <div className="relative z-10 text-center text-white max-w-3xl px-6">
               <h3 className="text-3xl md:text-5xl font-serif font-bold italic">"Taste is the only sense that engages your soul directly."</h3>
           </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
               <div className="relative order-2 md:order-1">
                  <div className="absolute -inset-4 bg-mirchi-saffron/20 rounded-full blur-3xl -z-10"></div>
                  <motion.img 
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=2080&auto=format&fit=crop" 
                    alt="Head Chef" 
                    className="rounded-2xl shadow-2xl w-full" 
                  />
              </div>
              <motion.div
                className="order-1 md:order-2"
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                  <h4 className="text-mirchi-red font-bold uppercase tracking-widest text-sm mb-2">The Visionary</h4>
                  <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-6">Chef Rohan Vance</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                      Trained in the Michelin-starred kitchens of Paris and New Delhi, Chef Rohan brings a rebellious spirit to Indian cuisine. 
                  </p>
                  <blockquote className="border-l-4 border-mirchi-saffron pl-6 italic text-gray-500 dark:text-gray-400 text-xl">
                      "We don't do 'mild, medium, or hot'. We do complex, layered, and explosive. Every plate is a painting, and every bite is a memory."
                  </blockquote>
              </motion.div>
          </div>
      </section>
    </motion.div>
  );
};

export default About;