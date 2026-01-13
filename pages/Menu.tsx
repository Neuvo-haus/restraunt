import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, Variants } from 'framer-motion';
import { MENU_ITEMS } from '../constants';
import { Leaf, Flame, Plus, Check, Search, X, Award, Info, Sparkles, Utensils } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax transforms for background elements
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const rotate1 = useTransform(scrollY, [0, 1000], [0, 45]);
  const headerOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const headerScale = useTransform(scrollY, [0, 300], [1, 0.9]);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showSpicyOnly, setShowSpicyOnly] = useState(false);
  const [showChefSpecialOnly, setShowChefSpecialOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState<{[key: string]: boolean}>({});
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Defined order of categories
  const allCategories = ['Lunch', 'Dinner', 'Desserts', 'Drinks'];

  // Filter items logic
  const filteredGlobalItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const dietMatch = showVegOnly ? item.dietary === 'Veg' : true;
      const spicyMatch = showSpicyOnly ? item.isSpicy : true;
      const specialMatch = showChefSpecialOnly ? item.isChefSpecial : true;
      const searchMatch = searchQuery === '' || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return dietMatch && spicyMatch && specialMatch && searchMatch;
    });
  }, [showVegOnly, showSpicyOnly, showChefSpecialOnly, searchQuery]);

  const itemsByCategory = useMemo(() => {
    const grouped: Record<string, MenuItem[]> = {};
    allCategories.forEach(cat => {
      grouped[cat] = filteredGlobalItems.filter(item => item.category === cat);
    });
    return grouped;
  }, [filteredGlobalItems, allCategories]);

  const availableCategories = allCategories.filter(cat => itemsByCategory[cat]?.length > 0);
  const displaySections = activeCategory === 'All' ? availableCategories : [activeCategory];

  const handleAddToCart = (item: MenuItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addToCart(item);
    setAddedItems(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
        setAddedItems(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const clearFilters = () => {
    setShowVegOnly(false);
    setShowSpicyOnly(false);
    setShowChefSpecialOnly(false);
    setSearchQuery('');
    setActiveCategory('All');
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
        opacity: 1, 
        y: 0, 
        transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen relative bg-mirchi-cream dark:bg-mirchi-charcoal transition-colors">
      
      {/* --- Parallax Background Elements --- */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
         {/* Top Right Blob */}
         <motion.div 
            style={{ y: y2, rotate: rotate1 }}
            className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-mirchi-saffron/5 rounded-full blur-[100px]"
         />
         {/* Bottom Left Blob */}
         <motion.div 
            style={{ y: y1 }}
            className="absolute top-[40%] -left-40 w-[500px] h-[500px] bg-mirchi-red/5 rounded-full blur-[80px]"
         />
         {/* Floating Icons (Simulated) */}
         <motion.div style={{ y: y1, x: 50 }} className="absolute top-40 right-[10%] opacity-10 text-mirchi-red">
            <Sparkles size={64} />
         </motion.div>
         <motion.div style={{ y: y2, x: -50 }} className="absolute top-[60%] left-[5%] opacity-10 text-mirchi-turmeric">
            <Utensils size={80} />
         </motion.div>
      </div>

      <div className="relative z-10 pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        
        {/* --- Hero Section --- */}
        <motion.div 
            style={{ opacity: headerOpacity, scale: headerScale }}
            className="text-center mb-12"
        >
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-block"
          >
              <h1 className="text-6xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-mirchi-red via-mirchi-saffron to-mirchi-turmeric mb-2 pb-2">
                The Menu
              </h1>
              <div className="h-1.5 w-full bg-gradient-to-r from-mirchi-red to-transparent rounded-full mb-6"></div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-light tracking-wide"
          >
            A symphony of flavors curated to ignite your senses. 
          </motion.p>
        </motion.div>

        {/* --- Floating Filter Island (Sticky) --- */}
        <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-28 z-40 mb-12"
        >
            <div className="bg-white/95 dark:bg-mirchi-night/95 backdrop-blur-xl border border-gray-200 dark:border-white/10 shadow-2xl rounded-[2rem] p-3 md:p-4 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-6">
                
                {/* Search */}
                <div className="relative w-full md:w-64 group">
                    <Search className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-mirchi-red transition-colors" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search menu..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-10 py-3 rounded-xl bg-gray-100 dark:bg-black/40 border-none focus:ring-2 focus:ring-mirchi-red dark:text-white transition-all"
                    />
                     {searchQuery && (
                        <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-mirchi-red"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                {/* Categories */}
                <div className="flex-1 overflow-x-auto w-full md:w-auto scrollbar-hide">
                    <div className="flex items-center gap-2 px-2">
                        {['All', ...allCategories].map((cat) => {
                             if (cat !== 'All' && !availableCategories.includes(cat)) return null;
                             const isActive = activeCategory === cat;
                             return (
                                <button
                                    key={cat}
                                    onClick={() => {
                                        setActiveCategory(cat);
                                        // Optional: Scroll to list start? 
                                        // window.scrollTo({ top: 300, behavior: 'smooth' });
                                    }}
                                    className={`relative px-5 py-2.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                                        isActive ? 'text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                                    }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 bg-mirchi-charcoal dark:bg-mirchi-red rounded-xl -z-10 shadow-lg"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    {cat}
                                </button>
                             );
                        })}
                    </div>
                </div>

                {/* Toggles */}
                <div className="flex items-center gap-2 border-l border-gray-200 dark:border-gray-700 pl-4">
                    <button
                        onClick={() => setShowVegOnly(!showVegOnly)}
                        title="Vegetarian Only"
                        className={`p-3 rounded-xl transition-all ${
                            showVegOnly ? 'bg-mirchi-green text-white shadow-lg scale-110' : 'bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-mirchi-green'
                        }`}
                    >
                        <Leaf size={20} fill={showVegOnly ? "currentColor" : "none"} />
                    </button>
                    <button
                        onClick={() => setShowSpicyOnly(!showSpicyOnly)}
                        title="Spicy Only"
                        className={`p-3 rounded-xl transition-all ${
                            showSpicyOnly ? 'bg-red-600 text-white shadow-lg scale-110' : 'bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-red-600'
                        }`}
                    >
                        <Flame size={20} fill={showSpicyOnly ? "currentColor" : "none"} />
                    </button>
                     <button
                        onClick={() => setShowChefSpecialOnly(!showChefSpecialOnly)}
                        title="Chef's Specials"
                        className={`p-3 rounded-xl transition-all ${
                            showChefSpecialOnly ? 'bg-mirchi-saffron text-white shadow-lg scale-110' : 'bg-gray-100 dark:bg-white/5 text-gray-400 hover:text-mirchi-saffron'
                        }`}
                    >
                        <Award size={20} fill={showChefSpecialOnly ? "currentColor" : "none"} />
                    </button>
                </div>
            </div>
        </motion.div>

        {/* --- Menu Grid --- */}
        <div className="min-h-[60vh]">
            <AnimatePresence mode="popLayout">
                {displaySections.length > 0 ? (
                    displaySections.map((cat) => (
                        <motion.div 
                            key={cat} 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="mb-24 scroll-mt-32"
                            id={`section-${cat}`}
                        >
                            <div className="flex items-end gap-4 mb-10 ml-4 relative">
                                <h2 className="text-5xl md:text-7xl font-serif font-black text-gray-200 dark:text-white/5 absolute -z-10 select-none transform -translate-y-4 translate-x-4">
                                    {cat}
                                </h2>
                                <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white relative z-10 pl-2 border-l-4 border-mirchi-red">
                                    {cat}
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                                {itemsByCategory[cat] && itemsByCategory[cat].length > 0 ? (
                                    itemsByCategory[cat].map((item) => (
                                        <motion.div
                                            key={item.id}
                                            variants={cardVariants}
                                            initial="hidden"
                                            whileInView="visible"
                                            viewport={{ once: true, margin: "-50px" }}
                                            onClick={() => setSelectedItem(item)}
                                            className="cursor-pointer group perspective-1000"
                                        >
                                            <TiltCard className="h-full" enableGlare={false}>
                                                <div className="relative bg-white dark:bg-mirchi-night/40 backdrop-blur-md rounded-[2rem] p-4 border border-white/20 dark:border-white/5 shadow-xl hover:shadow-mirchi-red/20 transition-all duration-500 h-full flex flex-col sm:flex-row gap-6">
                                                    
                                                    {/* Image Container with Pop-out Effect */}
                                                    <div className="w-full sm:w-48 h-48 flex-shrink-0 relative z-20">
                                                        <motion.div
                                                            layoutId={`image-container-${item.id}`}
                                                            className="w-full h-full rounded-2xl overflow-hidden shadow-lg"
                                                            style={{ transform: "translateZ(30px)" }}
                                                        >
                                                            <motion.img 
                                                                src={item.image} 
                                                                alt={item.name} 
                                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                                            />
                                                        </motion.div>
                                                        
                                                        {/* Floating Badges */}
                                                        <div className="absolute -top-3 -right-3 flex flex-col gap-2 z-30" style={{ transform: "translateZ(50px)" }}>
                                                            {item.isSpicy && (
                                                                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg">
                                                                    <Flame size={14} fill="currentColor" />
                                                                </div>
                                                            )}
                                                            {item.isChefSpecial && (
                                                                <div className="w-8 h-8 bg-mirchi-saffron rounded-full flex items-center justify-center text-white shadow-lg">
                                                                    <Award size={14} fill="currentColor" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-1 flex flex-col relative z-10 pt-2" style={{ transform: "translateZ(20px)" }}>
                                                        <div className="flex justify-between items-start">
                                                            <div>
                                                                <h3 className="text-xl font-bold font-serif text-gray-900 dark:text-white group-hover:text-mirchi-red transition-colors mb-1">
                                                                    {item.name}
                                                                </h3>
                                                                <div className="flex items-center gap-2 mb-3">
                                                                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                                                                        item.dietary === 'Veg' 
                                                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                                                                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                                    }`}>
                                                                        {item.dietary}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            <span className="text-xl font-bold text-mirchi-saffron font-serif">
                                                                ${item.price.toFixed(2)}
                                                            </span>
                                                        </div>

                                                        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                                                            {item.description}
                                                        </p>

                                                        <div className="mt-auto flex items-center justify-between">
                                                            <span className="text-xs text-mirchi-red font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                                                                View Details
                                                            </span>
                                                            <motion.button
                                                                whileTap={{ scale: 0.9 }}
                                                                onClick={(e) => handleAddToCart(item, e)}
                                                                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                                                                    addedItems[item.id] 
                                                                    ? 'bg-green-500 text-white' 
                                                                    : 'bg-mirchi-charcoal dark:bg-white text-white dark:text-mirchi-charcoal hover:bg-mirchi-red dark:hover:bg-mirchi-red dark:hover:text-white'
                                                                }`}
                                                            >
                                                                <AnimatePresence mode="wait">
                                                                    {addedItems[item.id] ? (
                                                                        <motion.div
                                                                            key="check"
                                                                            initial={{ scale: 0 }}
                                                                            animate={{ scale: 1 }}
                                                                            exit={{ scale: 0 }}
                                                                        >
                                                                            <Check size={18} />
                                                                        </motion.div>
                                                                    ) : (
                                                                        <motion.div
                                                                            key="plus"
                                                                            initial={{ scale: 0 }}
                                                                            animate={{ scale: 1 }}
                                                                            exit={{ scale: 0 }}
                                                                        >
                                                                            <Plus size={18} />
                                                                        </motion.div>
                                                                    )}
                                                                </AnimatePresence>
                                                            </motion.button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </TiltCard>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="col-span-2 text-center text-gray-400 py-10">No items found in this category.</div>
                                )}
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center min-h-[40vh] text-center"
                    >
                        <div className="w-24 h-24 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-6 text-gray-400">
                            <Search size={40} />
                        </div>
                        <h3 className="text-2xl font-bold dark:text-white mb-2">No flavors found</h3>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">Try adjusting your filters or search terms.</p>
                        <button 
                            onClick={clearFilters}
                            className="text-mirchi-red font-bold hover:underline"
                        >
                            Clear all filters
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </div>

      {/* --- Detail Modal --- */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
             <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedItem(null)}
                className="absolute inset-0 bg-mirchi-charcoal/80 backdrop-blur-md"
             />

             <motion.div 
                layoutId={`card-container-${selectedItem.id}`} // Should match (or be unique if desired, removed to avoid layout conflicts with grid)
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative bg-white dark:bg-mirchi-night w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row z-70 border border-white/10"
             >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-6 right-6 z-30 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                >
                  <X size={24} />
                </button>

                {/* Left: Immersive Image */}
                <div className="w-full md:w-[45%] relative h-64 md:h-auto overflow-hidden">
                    <motion.img 
                        src={selectedItem.image} 
                        alt={selectedItem.name} 
                        className="w-full h-full object-cover"
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent md:bg-gradient-to-r" />
                    
                    <div className="absolute bottom-8 left-8">
                        <motion.div 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-wrap gap-2"
                        >
                            {selectedItem.isSpicy && (
                                <span className="bg-red-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider shadow-lg">
                                    <Flame size={12} fill="currentColor" /> Spicy
                                </span>
                            )}
                            {selectedItem.isChefSpecial && (
                                <span className="bg-mirchi-saffron/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider shadow-lg">
                                    <Award size={12} fill="currentColor" /> Chef's Special
                                </span>
                            )}
                        </motion.div>
                    </div>
                </div>

                {/* Right: Content */}
                <div className="flex-1 p-8 md:p-12 flex flex-col overflow-y-auto custom-scrollbar">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full border ${
                                selectedItem.dietary === 'Veg' 
                                ? 'text-green-600 border-green-600 bg-green-50 dark:bg-transparent' 
                                : 'text-red-600 border-red-600 bg-red-50 dark:bg-transparent'
                            }`}>
                                {selectedItem.dietary}
                            </span>
                            <span className="text-gray-400 text-xs uppercase font-bold tracking-widest">{selectedItem.category}</span>
                        </div>
                        
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                            {selectedItem.name}
                        </h2>
                        
                        <p className="text-xl text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                            {selectedItem.description}
                        </p>
                    </div>

                    {selectedItem.ingredients && selectedItem.ingredients.length > 0 && (
                        <div className="mb-10 p-6 bg-gray-50 dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/5">
                            <h3 className="text-sm font-bold text-mirchi-red uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Info size={16} /> Key Ingredients
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {selectedItem.ingredients.map((ing, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-white dark:bg-black/30 rounded-lg text-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-white/10 shadow-sm">
                                        {ing}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-auto flex items-center gap-6 border-t border-gray-100 dark:border-white/10 pt-8">
                        <div>
                             <span className="block text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Price</span>
                             <span className="text-4xl font-serif font-bold text-mirchi-charcoal dark:text-white">${selectedItem.price.toFixed(2)}</span>
                        </div>
                        <button 
                            onClick={(e) => {
                                handleAddToCart(selectedItem);
                                setSelectedItem(null);
                            }}
                            className="flex-1 bg-mirchi-red text-white h-16 rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl hover:shadow-mirchi-red/40 flex items-center justify-center gap-3 group"
                        >
                            <span>Add to Order</span>
                            <span className="bg-white/20 p-1.5 rounded-full group-hover:rotate-90 transition-transform">
                                <Plus size={20} />
                            </span>
                        </button>
                    </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Menu;