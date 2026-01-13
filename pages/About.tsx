import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);

  return (
    <div className="w-full overflow-hidden bg-mirchi-cream dark:bg-mirchi-charcoal">
      {/* Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <motion.div 
            style={{ y: y1 }}
            className="absolute inset-0 z-0"
        >
            <img 
                src="https://picsum.photos/seed/spicemarket/1920/1080" 
                alt="Spice Market" 
                className="w-full h-full object-cover opacity-80" 
            />
            <div className="absolute inset-0 bg-black/60"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4">
            <motion.h1 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-serif font-bold text-white mb-4"
            >
                Our Heritage
            </motion.h1>
            <motion.p 
                 initial={{ y: 30, opacity: 0 }}
                 animate={{ y: 0, opacity: 1 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl text-mirchi-saffron font-light tracking-wide uppercase"
            >
                A Journey of Flavors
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
                  <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-6">Roots in India, Heart in Australia</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                      It began in the bustling streets of Mumbai, where aroma is a language and spice is an emotion. "Mirchi" simply means chili—the spark that ignites the palate.
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                      Bringing this vibrancy to Melbourne, we wanted to create a space that felt like home but tasted like an adventure. We combine traditional clay oven (Tandoor) cooking with modern culinary techniques to create dishes that are familiar yet surprising.
                  </p>
              </motion.div>
              <div className="relative h-[500px]">
                  <motion.div 
                     style={{ y: y2 }}
                     className="absolute inset-0"
                  >
                      <img src="https://picsum.photos/seed/oldindia/600/800" alt="Vintage India" className="w-full h-full object-cover rounded-2xl shadow-2xl" />
                  </motion.div>
              </div>
          </div>
      </section>

      {/* Parallax Strip */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden my-12">
           <div className="absolute inset-0 bg-fixed bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/spicespoon/1920/800')" }}>
               <div className="absolute inset-0 bg-mirchi-red/80 mix-blend-multiply"></div>
           </div>
           <div className="relative z-10 text-center text-white max-w-3xl px-6">
               <h3 className="text-3xl md:text-5xl font-serif font-bold italic">"Food is not just eating energy. It's an experience."</h3>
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
                    src="https://picsum.photos/seed/headchef/600/600" 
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
                  <h4 className="text-mirchi-red font-bold uppercase tracking-widest text-sm mb-2">The Mastermind</h4>
                  <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-6">Chef Arjun Malik</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                      With over 20 years of experience in 5-star kitchens across Delhi, London, and Melbourne, Chef Arjun brings a sophisticated touch to rustic recipes.
                  </p>
                  <blockquote className="border-l-4 border-mirchi-saffron pl-6 italic text-gray-500 dark:text-gray-400 text-xl">
                      "I don't just cook curry. I cook memories. Every dish on the menu has a story from my childhood."
                  </blockquote>
              </motion.div>
          </div>
      </section>
    </div>
  );
};

export default About;
