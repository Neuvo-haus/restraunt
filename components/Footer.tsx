import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-mirchi-charcoal text-mirchi-cream pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-3xl font-serif font-bold text-mirchi-red">Neuvo Taste</h3>
          <p className="text-gray-400 max-w-xs leading-relaxed">
            Redefining Indian cuisine through modern techniques and global influences. Experience the new standard of taste.
          </p>
          <div className="flex space-x-4 pt-2">
            <motion.a 
              whileHover={{ scale: 1.1, backgroundColor: "#FF005C", color: "white" }}
              whileTap={{ scale: 0.9 }}
              href="#" 
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors"
            >
              <Facebook size={20} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, backgroundColor: "#FF005C", color: "white" }}
              whileTap={{ scale: 0.9 }}
              href="#" 
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors"
            >
              <Instagram size={20} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, backgroundColor: "#FF005C", color: "white" }}
              whileTap={{ scale: 0.9 }}
              href="#" 
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-colors"
            >
              <Twitter size={20} />
            </motion.a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-mirchi-turmeric">Contact Us</h4>
          <div className="flex items-start gap-3 text-gray-300">
            <MapPin size={20} className="mt-1 flex-shrink-0 text-mirchi-red" />
            <span>88 Culinary Boulevard, Melbourne VIC 3000, Australia</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Phone size={20} className="text-mirchi-red" />
            <span>(03) 9888 7777</span>
          </div>
        </div>

        {/* Hours */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-mirchi-turmeric">Opening Hours</h4>
          <div className="flex items-start gap-3 text-gray-300">
            <Clock size={20} className="mt-1 flex-shrink-0 text-mirchi-red" />
            <div className="space-y-2 text-sm">
              <p className="flex justify-between w-48"><span>Mon - Thu:</span> <span>5:00 PM - 10:00 PM</span></p>
              <p className="flex justify-between w-48"><span>Fri - Sat:</span> <span>5:00 PM - 11:30 PM</span></p>
              <p className="flex justify-between w-48"><span>Sun:</span> <span>12:00 PM - 10:00 PM</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Neuvo Taste Restaurant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;