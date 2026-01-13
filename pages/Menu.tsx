import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS } from '../constants';
import { Filter, Leaf, Flame, Plus, Check, Search, X } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import { useCart } from '../context/CartContext';
import { MenuItem } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showVegOnly, setShowVegOnly] = useState(false);
  const [showSpicyOnly, setShowSpicyOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState<{[key: string]: boolean}>({});

  const categories = ['All', 'Lunch', 'Dinner', 'Desserts', 'Drinks'];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch = activeCategory === 'All' || item.category === activeCategory;
      const dietMatch = showVegOnly ? item.dietary === 'Veg' : true;
      const spicyMatch = showSpicyOnly ? item.isSpicy : true;
      const searchMatch = searchQuery === '' || 
                          item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return categoryMatch && dietMatch && spicyMatch && searchMatch;
    });
  }, [activeCategory, showVegOnly, showSpicyOnly, searchQuery]);

  const handleAddToCart = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent tilt card click if implemented later
    addToCart(item);
    
    // Show visual feedback
    setAddedItems(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
        setAddedItems(prev => ({ ...prev, [item.id]: false }));
    }, 1000);
  };

  const clearFilters = () => {
    setActiveCategory('All');
    setShowVegOnly(false);
    setShowSpicyOnly(false);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 bg-mirchi-cream dark:bg-mirchi-charcoal transition-colors">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-serif font-bold text-mirchi-red mb-4"
          >
            Our Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg"
          >
            Explore our curated selection of Indian delicacies, prepared with authentic spices and fresh local ingredients.
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="relative max-w-lg mx-auto mb-8"
        >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-gray-400" size={20} />
            </div>
            <input 
                type="text" 
                placeholder="Search dishes, ingredients..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-10 py-4 rounded-full bg-white dark:bg-mirchi-night border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white shadow-lg transition-all text-lg"
            />
            {searchQuery && (
                <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-mirchi-red transition-colors"
                >
                    <X size={18} />
                </button>
            )}
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col xl:flex-row justify-between items-center mb-12 gap-6 sticky top-24 z-30 bg-mirchi-cream/80 dark:bg-mirchi-charcoal/80 backdrop-blur-md p-4 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${
                  activeCategory === cat
                    ? 'bg-mirchi-saffron text-white shadow-lg transform scale-105'
                    : 'bg-white dark:bg-mirchi-night text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-mirchi-saffron hover:text-mirchi-saffron'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap justify-center gap-3">
            {/* Veg Toggle */}
            <button
                onClick={() => setShowVegOnly(!showVegOnly)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full border-2 transition-all duration-300 ${
                showVegOnly
                    ? 'bg-mirchi-green text-white border-mirchi-green shadow-lg'
                    : 'bg-transparent text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-mirchi-green hover:text-mirchi-green'
                }`}
            >
                <Leaf size={18} fill={showVegOnly ? "currentColor" : "none"} />
                <span className="font-semibold">Veg Only</span>
            </button>

            {/* Spicy Toggle */}
            <button
                onClick={() => setShowSpicyOnly(!showSpicyOnly)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full border-2 transition-all duration-300 ${
                showSpicyOnly
                    ? 'bg-red-600 text-white border-red-600 shadow-lg'
                    : 'bg-transparent text-gray-600 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-red-600 hover:text-red-600'
                }`}
            >
                <Flame size={18} fill={showSpicyOnly ? "currentColor" : "none"} />
                <span className="font-semibold">Spicy</span>
            </button>
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <TiltCard className="h-full">
                    <div className="group bg-white dark:bg-mirchi-night rounded-3xl p-4 shadow-md hover:shadow-2xl border border-gray-100 dark:border-gray-800 flex gap-6 transition-all cursor-default overflow-hidden relative h-full">
                        {/* Hover Highlight */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-mirchi-red transform scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300"></div>

                        <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden shadow-inner relative" style={{ transform: "translateZ(20px)" }}>
                        <motion.img 
                            whileHover={{ scale: 1.15 }}
                            transition={{ duration: 0.4 }}
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover" 
                        />
                        {item.isSpicy && (
                            <div className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full shadow-md z-10" title="Spicy">
                                <Flame size={12} fill="currentColor" />
                            </div>
                        )}
                        </div>
                        
                        <div className="flex-1 flex flex-col justify-between py-1" style={{ transform: "translateZ(10px)" }}>
                            <div>
                                <div className="flex justify-between items-start mb-1">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-mirchi-red transition-colors font-serif">{item.name}</h3>
                                <span className="text-mirchi-saffron font-bold text-lg">${item.price.toFixed(2)}</span>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 leading-relaxed line-clamp-2">{item.description}</p>
                            </div>
                            
                            <div className="flex justify-between items-end mt-4">
                                <div className="flex gap-2">
                                    {item.dietary === 'Veg' ? (
                                    <span className="text-[10px] font-bold text-green-700 bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full border border-green-200 dark:border-green-800">VEG</span>
                                    ) : (
                                        <span className="text-[10px] font-bold text-red-700 bg-red-100 dark:bg-red-900/30 px-3 py-1 rounded-full border border-red-200 dark:border-red-800">NON-VEG</span>
                                    )}
                                </div>

                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={(e) => handleAddToCart(item, e)}
                                    className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all shadow-md ${
                                        addedItems[item.id] 
                                        ? 'bg-green-600 text-white' 
                                        : 'bg-mirchi-red text-white hover:bg-red-700'
                                    }`}
                                >
                                    {addedItems[item.id] ? (
                                        <>Added <Check size={16} /></>
                                    ) : (
                                        <>Add <Plus size={16} /></>
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-gray-400 mb-4">
                <Filter size={48} className="mx-auto" />
            </div>
            <p className="text-xl text-gray-500 font-serif">No dishes found matching your selection.</p>
            <button 
                onClick={clearFilters}
                className="mt-4 text-mirchi-red font-bold hover:underline"
            >
                Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Menu;