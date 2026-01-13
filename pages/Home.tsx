import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Star, ArrowRight, Zap, Wine, Utensils, Award, Mail, Quote, ArrowLeft } from 'lucide-react';
import TiltCard from '../components/TiltCard';

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothScroll = useSpring(scrollYProgress, { mass: 0.1, stiffness: 100, damping: 20 });
  const heroY = useTransform(smoothScroll, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.4], [1, 0]);

  // Page Transition Variants
  const pageVariants: Variants = {
    initial: { opacity: 0 },
    in: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
    out: { opacity: 0, transition: { duration: 0.4, ease: "easeIn" } }
  };

  // Hero Animation Orchestration
  const heroContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1.0] // Cubic bezier for smooth motion
      }
    }
  };

  const titleRevealVariants: Variants = {
    hidden: { y: "110%" },
    visible: {
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.25, 1, 0.5, 1] // Dramatic but smooth reveal
      }
    }
  };

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Food Critic",
      quote: "The best Indian fusion I've ever had. The smoked lamb was a revelation—perfectly balanced and visually stunning.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 2,
      name: "David Chen",
      role: "Regular Diner",
      quote: "Stunning atmosphere and impeccable service. Neuvo Taste isn't just a restaurant; it's a complete sensory experience.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 3,
      name: "Priya Patel",
      role: "Head Chef",
      quote: "Finally, a place that understands spice without compromising on modern techniques. The molecular gastronomy is applied with such respect for tradition.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <motion.div 
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      className="w-full overflow-hidden" 
      ref={containerRef}
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-mirchi-charcoal">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern Fusion Dining" 
            className="w-full h-full object-cover opacity-60"
          />
          {/* Vibrant Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-mirchi-charcoal via-mirchi-charcoal/50 to-mirchi-red/10 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-mirchi-charcoal" />
        </motion.div>

        {/* Content */}
        <motion.div 
            className="relative z-10 text-center px-4 max-w-5xl mx-auto"
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-3 border border-mirchi-saffron/30 bg-black/30 backdrop-blur-md px-6 py-2 rounded-full"
          >
             <Zap size={16} className="text-mirchi-turmeric animate-pulse" />
             <span className="text-mirchi-saffron text-lg font-bold tracking-[0.2em] uppercase">Est. 2024</span>
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h1 
              variants={titleRevealVariants}
              className="text-6xl md:text-9xl font-serif font-bold text-white mb-2 leading-tight tracking-tighter drop-shadow-2xl"
            >
              Neuvo
            </motion.h1>
          </div>
          
          <div className="overflow-hidden mb-8">
             <motion.h1 
              variants={titleRevealVariants}
              className="text-6xl md:text-9xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-mirchi-red via-mirchi-saffron to-mirchi-turmeric leading-tight tracking-tighter filter drop-shadow-[0_0_15px_rgba(255,0,92,0.3)]"
            >
              Taste.
            </motion.h1>
          </div>

          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-200 mb-12 font-light max-w-2xl mx-auto tracking-wide"
          >
            The evolution of flavor. Where tradition meets the <span className="text-mirchi-green font-bold">avant-garde</span>.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/menu" className="group relative bg-mirchi-red text-white px-8 py-4 rounded-full font-bold overflow-hidden shadow-[0_0_30px_rgba(255,0,92,0.4)] transition-all transform hover:-translate-y-1 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-mirchi-red to-mirchi-saffron opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center justify-center gap-2">
                Explore Menu <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            <Link to="/reservations" className="group bg-white/5 backdrop-blur-xl border border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-mirchi-charcoal hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center transform hover:-translate-y-1">
              Book a Table
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <div className="bg-mirchi-red text-white py-4 overflow-hidden whitespace-nowrap border-y border-white/10 relative z-20">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          className="flex gap-12 text-3xl md:text-5xl font-serif font-bold uppercase tracking-widest opacity-90"
        >
            <span className="text-mirchi-turmeric">Modern Fusion</span> • <span>Cocktails</span> • <span className="text-mirchi-charcoal">Live Fire</span> • <span>Molecular Gastronomy</span> • 
            <span className="text-mirchi-turmeric">Modern Fusion</span> • <span>Cocktails</span> • <span className="text-mirchi-charcoal">Live Fire</span> • <span>Molecular Gastronomy</span> •
        </motion.div>
      </div>

      {/* Featured Dishes (Enhanced) */}
      <section className="py-24 px-6 bg-mirchi-cream dark:bg-mirchi-charcoal relative overflow-hidden">
        {/* Animated Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-mirchi-green/10 rounded-full blur-[100px] animate-blob"></div>
            <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-mirchi-red/10 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
            <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-mirchi-saffron/10 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
        </div>

        <div className="container mx-auto text-center mb-16 relative z-10">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl md:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-4"
          >
              Signature Creations
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-mirchi-red via-mirchi-saffron to-mirchi-turmeric mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
              Selected by our Executive Chef, these dishes represent the pinnacle of our culinary innovation.
          </p>
        </div>

        <div className="container mx-auto grid md:grid-cols-3 gap-8 relative z-10">
          {[
            { img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1971&auto=format&fit=crop", title: "Smoked Lamb Shank", desc: "Hickory smoked, saffron risotto, mint reduction." },
            { img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1974&auto=format&fit=crop", title: "Deconstructed Samosa", desc: "Spiced potato mousse, tamarind gel, crisp veil." },
            { img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070&auto=format&fit=crop", title: "Tandoori Salmon", desc: "Wild caught, marinated in yogurt & dill, charred lime." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <TiltCard className="h-full">
                <div className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer bg-black h-full border border-gray-200 dark:border-white/10">
                  <motion.img 
                    src={item.img} 
                    alt="Dish" 
                    className="w-full h-[500px] object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-500"
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mirchi-charcoal via-mirchi-charcoal/40 to-transparent opacity-90"></div>
                  
                  {/* Floating Action Button */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    <ArrowRight className="text-white" size={20} />
                  </div>

                  <div className="absolute bottom-0 left-0 p-8 text-left w-full translate-z-10" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex gap-1 mb-3 text-mirchi-turmeric">
                      {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2 font-serif group-hover:text-mirchi-saffron transition-colors">{item.title}</h3>
                    <p className="text-gray-300 text-sm mb-6">{item.desc}</p>
                    <Link to="/menu" className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white text-xs font-bold uppercase tracking-wider group-hover:bg-mirchi-red group-hover:border-mirchi-red transition-all">
                        Order Now
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Private Dining & Events */}
      <section className="py-24 relative overflow-hidden bg-mirchi-night">
        <div className="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" alt="Event Hall" className="w-full h-full object-cover filter grayscale contrast-125 opacity-20" />
        </div>
        
        {/* Colorful Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-mirchi-charcoal to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[50%] bg-gradient-to-t from-mirchi-charcoal to-transparent"></div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center text-white">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
            >
                <h4 className="text-mirchi-green font-bold uppercase tracking-widest text-sm mb-4 flex items-center gap-2">
                    <span className="w-8 h-[2px] bg-mirchi-green"></span> Private Dining
                </h4>
                <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                    Celebrate Life <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-mirchi-red to-mirchi-saffron">At Neuvo</span>
                </h2>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed font-light">
                    From intimate anniversary dinners to grand corporate galas, Neuvo Taste offers a sophisticated venue with bespoke catering menus. Our private lounge, "The Red Room", accommodates up to 80 guests.
                </p>
                <div className="flex gap-4">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link to="/contact" className="inline-block bg-mirchi-saffron text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-mirchi-saffron transition-colors shadow-lg shadow-mirchi-saffron/30">
                          Inquire Now
                      </Link>
                    </motion.div>
                </div>
            </motion.div>
            
            <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="bg-mirchi-charcoal/60 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl relative"
            >
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-mirchi-turmeric rounded-full blur-xl opacity-50"></div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-mirchi-red rounded-full blur-xl opacity-50"></div>

                <ul className="space-y-10">
                    <li className="flex items-center gap-6 group">
                        <div className="p-4 bg-mirchi-red/20 rounded-2xl group-hover:bg-mirchi-red group-hover:text-white text-mirchi-red transition-all duration-300 shadow-lg">
                             <Wine size={28} />
                        </div>
                        <div>
                            <h5 className="font-bold text-xl mb-1 text-white">Curated Wine List</h5>
                            <p className="text-sm text-gray-400">Sommelier-selected pairings for every course.</p>
                        </div>
                    </li>
                    <li className="flex items-center gap-6 group">
                         <div className="p-4 bg-mirchi-saffron/20 rounded-2xl group-hover:bg-mirchi-saffron group-hover:text-white text-mirchi-saffron transition-all duration-300 shadow-lg">
                            <Utensils size={28} />
                         </div>
                        <div>
                            <h5 className="font-bold text-xl mb-1 text-white">Bespoke Menus</h5>
                            <p className="text-sm text-gray-400">Tailored degustation or shared banquet options.</p>
                        </div>
                    </li>
                    <li className="flex items-center gap-6 group">
                         <div className="p-4 bg-mirchi-turmeric/20 rounded-2xl group-hover:bg-mirchi-turmeric group-hover:text-mirchi-charcoal text-mirchi-turmeric transition-all duration-300 shadow-lg">
                            <Award size={28} />
                         </div>
                        <div>
                            <h5 className="font-bold text-xl mb-1 text-white">Premium Service</h5>
                            <p className="text-sm text-gray-400">Dedicated staff to ensure a seamless experience.</p>
                        </div>
                    </li>
                </ul>
            </motion.div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 px-6 bg-white dark:bg-mirchi-charcoal relative">
        <div className="container mx-auto max-w-4xl">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
          >
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-4">
                  Voices of Taste
              </h2>
              <div className="w-24 h-1 bg-mirchi-saffron mx-auto rounded-full"></div>
          </motion.div>

          <div className="relative px-4">
              <AnimatePresence mode="wait">
                  <motion.div
                      key={currentTestimonial}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="bg-gray-50 dark:bg-mirchi-night p-10 md:p-14 rounded-[3rem] border border-gray-100 dark:border-white/10 shadow-xl relative text-center mx-auto"
                  >
                       <div className="absolute top-10 right-10 opacity-10">
                          <Quote size={64} className="text-mirchi-red" />
                      </div>

                      <div className="flex justify-center gap-1 mb-8 text-mirchi-turmeric">
                            {[...Array(testimonials[currentTestimonial].rating)].map((_, j) => <Star key={j} size={24} fill="currentColor" />)}
                      </div>
                      
                      <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 italic leading-relaxed font-serif relative z-10">
                          "{testimonials[currentTestimonial].quote}"
                      </p>
                      
                      <div className="flex flex-col items-center gap-4">
                          <img 
                            src={testimonials[currentTestimonial].avatar} 
                            alt={testimonials[currentTestimonial].name} 
                            className="w-20 h-20 rounded-full object-cover border-4 border-mirchi-saffron shadow-lg" 
                          />
                          <div>
                              <h4 className="font-bold text-xl text-gray-900 dark:text-white">{testimonials[currentTestimonial].name}</h4>
                              <p className="text-sm text-mirchi-red uppercase tracking-wider font-bold mt-1">{testimonials[currentTestimonial].role}</p>
                          </div>
                      </div>
                  </motion.div>
              </AnimatePresence>

              {/* Slider Controls */}
              <div className="flex justify-center gap-6 mt-10">
                  <button 
                    onClick={prevTestimonial}
                    className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-mirchi-red hover:border-mirchi-red hover:text-white transition-all duration-300 shadow-md"
                  >
                      <ArrowLeft size={20} />
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="w-12 h-12 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:bg-mirchi-red hover:border-mirchi-red hover:text-white transition-all duration-300 shadow-md"
                  >
                      <ArrowRight size={20} />
                  </button>
              </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-mirchi-cream dark:bg-mirchi-charcoal border-t border-gray-200 dark:border-white/5 relative">
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
            >
                <div className="w-20 h-20 bg-gradient-to-br from-mirchi-red to-mirchi-saffron rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-mirchi-red/40 text-white">
                     <Mail size={36} />
                </div>
                <h2 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">Join the Inner Circle</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto text-lg">
                    Subscribe to our newsletter for exclusive offers, secret menu reveals, and invitations to our monthly tasting events.
                </p>
                <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                    <input 
                        type="email" 
                        placeholder="Your Email Address" 
                        className="flex-1 px-6 py-4 rounded-full bg-white dark:bg-mirchi-night border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white shadow-md transition-shadow"
                    />
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-mirchi-charcoal dark:bg-mirchi-red text-white px-8 py-4 rounded-full font-bold transition-transform flex items-center justify-center gap-2 shadow-xl hover:shadow-mirchi-red/50"
                    >
                        Subscribe <ArrowRight size={18} />
                    </motion.button>
                </form>
            </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;