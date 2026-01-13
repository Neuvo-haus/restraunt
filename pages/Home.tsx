import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, Utensils, Award, Flame, Wine, Mail, ArrowRight } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="w-full overflow-hidden" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://picsum.photos/seed/indianfoodhero/1920/1080" 
            alt="Indian Feast" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 inline-block"
          >
             <span className="text-mirchi-saffron text-lg md:text-xl font-bold tracking-[0.3em] uppercase">Est. 2015</span>
          </motion.div>
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight"
          >
            Spice. Soul. <br /><span className="text-mirchi-turmeric drop-shadow-lg">Mirchi.</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200 mb-12 font-light max-w-2xl mx-auto"
          >
            A symphony of authentic flavors crafted for the modern Australian palate.
          </motion.p>
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/menu" className="group bg-mirchi-red text-white px-8 py-4 rounded-full font-bold shadow-[0_10px_20px_rgba(211,47,47,0.4)] hover:shadow-[0_15px_25px_rgba(211,47,47,0.6)] transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1">
              View Menu <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/reservations" className="group bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-mirchi-charcoal transition-all flex items-center justify-center transform hover:-translate-y-1">
              Book a Table
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes (Enhanced) */}
      <section className="py-24 px-6 bg-mirchi-cream dark:bg-mirchi-charcoal">
        <div className="container mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-4">Signature Creations</h2>
          <div className="w-24 h-1 bg-mirchi-red mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Selected by our Head Chef, these dishes represent the pinnacle of our culinary journey.</p>
        </div>

        <div className="container mx-auto grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <TiltCard className="h-full">
                <div className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer bg-black h-full">
                  <motion.img 
                    src={`https://picsum.photos/seed/dish${item}/500/600`} 
                    alt="Dish" 
                    className="w-full h-[500px] object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90"></div>
                  <div className="absolute bottom-0 left-0 p-8 text-left w-full translate-z-10" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex gap-1 mb-3 text-mirchi-turmeric">
                      {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 font-serif">Royal Feast Platter #{item}</h3>
                    <p className="text-gray-300 text-sm mb-4">A delightful fusion of spices, slow-cooked to perfection.</p>
                    <Link to="/menu" className="inline-block px-4 py-2 border border-white/30 rounded-full text-white text-xs font-bold uppercase tracking-wider group-hover:bg-mirchi-red group-hover:border-mirchi-red transition-colors">
                        Order Now
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Private Dining & Events (NEW SECTION) */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
             <img src="https://picsum.photos/seed/banquethall/1920/1000" alt="Event Hall" className="w-full h-full object-cover filter brightness-50" />
        </div>
        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center text-white">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
            >
                <h4 className="text-mirchi-saffron font-bold uppercase tracking-widest text-sm mb-4">Private Dining & Events</h4>
                <h2 className="text-5xl font-serif font-bold mb-6">Celebrate Life with Us</h2>
                <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                    From intimate birthday dinners to grand corporate functions, "It's Mirchi" offers a sophisticated venue with bespoke catering menus. Our private hall accommodates up to 120 guests with state-of-the-art audio systems.
                </p>
                <div className="flex gap-4">
                    <Link to="/contact" className="bg-white text-mirchi-charcoal px-8 py-3 rounded-full font-bold hover:bg-mirchi-saffron hover:text-white transition-colors">
                        Inquire Now
                    </Link>
                </div>
            </motion.div>
            
            <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="bg-black/40 backdrop-blur-md p-8 rounded-2xl border border-white/10"
            >
                <ul className="space-y-6">
                    <li className="flex items-center gap-4">
                        <Wine className="text-mirchi-red" size={32} />
                        <div>
                            <h5 className="font-bold text-xl">Curated Wine List</h5>
                            <p className="text-sm text-gray-300">Expertly paired wines to complement spicy notes.</p>
                        </div>
                    </li>
                    <li className="flex items-center gap-4">
                        <Utensils className="text-mirchi-red" size={32} />
                        <div>
                            <h5 className="font-bold text-xl">Custom Menus</h5>
                            <p className="text-sm text-gray-300">Buffet or Set Menu options tailored to your budget.</p>
                        </div>
                    </li>
                    <li className="flex items-center gap-4">
                        <Award className="text-mirchi-red" size={32} />
                        <div>
                            <h5 className="font-bold text-xl">Premium Service</h5>
                            <p className="text-sm text-gray-300">Dedicated staff to ensure your event runs smoothly.</p>
                        </div>
                    </li>
                </ul>
            </motion.div>
        </div>
      </section>

      {/* Newsletter Signup (NEW SECTION) */}
      <section className="py-20 bg-mirchi-cream dark:bg-mirchi-night border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-6 max-w-4xl text-center">
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
            >
                <Mail size={48} className="mx-auto text-mirchi-red mb-6" />
                <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">Join the Inner Circle</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Subscribe to our newsletter for exclusive offers, secret menu items, and invitations to special tasting events.
                </p>
                <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                    <input 
                        type="email" 
                        placeholder="Your Email Address" 
                        className="flex-1 px-6 py-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white"
                    />
                    <button className="bg-mirchi-charcoal dark:bg-mirchi-red text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                        Subscribe <ArrowRight size={18} />
                    </button>
                </form>
            </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
