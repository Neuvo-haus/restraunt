import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-mirchi-charcoal text-mirchi-cream pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-3xl font-serif font-bold text-mirchi-red">It's Mirchi</h3>
          <p className="text-gray-400 max-w-xs">
            Authentic flavors, modern vibes. Experience the true taste of India in the heart of Australia.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#" className="hover:text-mirchi-saffron transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-mirchi-saffron transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-mirchi-saffron transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-mirchi-turmeric">Contact Us</h4>
          <div className="flex items-start gap-3 text-gray-300">
            <MapPin size={20} className="mt-1 flex-shrink-0 text-mirchi-red" />
            <span>123 Spice Avenue, Melbourne VIC 3000, Australia</span>
          </div>
          <div className="flex items-center gap-3 text-gray-300">
            <Phone size={20} className="text-mirchi-red" />
            <span>(03) 9123 4567</span>
          </div>
        </div>

        {/* Hours */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-mirchi-turmeric">Opening Hours</h4>
          <div className="flex items-start gap-3 text-gray-300">
            <Clock size={20} className="mt-1 flex-shrink-0 text-mirchi-red" />
            <div className="space-y-1">
              <p>Mon - Thu: 5:00 PM - 10:00 PM</p>
              <p>Fri - Sat: 5:00 PM - 11:00 PM</p>
              <p>Sun: 12:00 PM - 9:30 PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} It's Mirchi Restaurant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
