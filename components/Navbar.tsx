import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ShoppingBag } from 'lucide-react';
import { Theme } from '../types';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const { toggleCart, cartCount } = useCart();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    setLastScrollY(latest);
  });

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const logoName = "Neuvo Taste";

  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: -100, opacity: 0 },
      }}
      animate={isHidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-6 left-0 right-0 z-50 mx-auto w-[95%] max-w-6xl"
    >
      <div className="glass-nav rounded-full px-6 py-3 shadow-2xl flex items-center justify-between relative overflow-hidden transition-colors">
        
        {/* Animated Logo */}
        <NavLink to="/" className="text-2xl font-serif font-bold text-mirchi-red tracking-wide z-10 relative flex overflow-hidden">
          {logoName.split('').map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-1">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                className="relative px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-colors duration-300 z-10 text-gray-700 dark:text-gray-200 hover:text-mirchi-red"
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-mirchi-red/10 dark:bg-mirchi-red/20 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className={isActive ? "text-mirchi-red" : ""}>{link.name}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
            {/* Cart Button */}
            <motion.button
                onClick={toggleCart}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors z-10 relative text-gray-700 dark:text-gray-200"
                aria-label="Open Cart"
            >
                <ShoppingBag size={20} />
                <AnimatePresence>
                    {cartCount > 0 && (
                        <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="absolute -top-1 -right-1 bg-mirchi-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-mirchi-charcoal"
                        >
                            {cartCount}
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Theme Toggle */}
            <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9, rotate: -15 }}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors z-10"
                aria-label="Toggle Theme"
            >
                {theme === 'light' ? (
                <Moon size={20} className="text-mirchi-charcoal" />
                ) : (
                <Sun size={20} className="text-mirchi-turmeric" />
                )}
            </motion.button>

            {/* Mobile Menu Button */}
            <div className="md:hidden z-10 flex">
                <motion.button 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
            </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-0 right-0 glass-nav rounded-2xl p-6 shadow-2xl md:hidden flex flex-col gap-4 items-center border border-white/20"
          >
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) => 
                  `text-lg font-medium ${isActive ? 'text-mirchi-red font-bold' : 'text-gray-800 dark:text-gray-100'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;