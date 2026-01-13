import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';
import { ReservationForm } from '../types';

const Reservations: React.FC = () => {
  const [formData, setFormData] = useState<ReservationForm>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-mirchi-cream dark:bg-mirchi-charcoal px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-mirchi-night p-10 rounded-3xl shadow-2xl text-center max-w-md w-full border border-gray-100 dark:border-gray-800"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle size={40} className="text-green-600" />
          </motion.div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Thank you, {formData.name}. We have reserved a table for {formData.guests} people on {formData.date} at {formData.time}.
          </p>
          <button 
            onClick={() => setIsSuccess(false)}
            className="bg-mirchi-red text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition-colors w-full shadow-lg"
          >
            Make Another Booking
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-mirchi-cream dark:bg-mirchi-charcoal relative overflow-hidden px-4">
        {/* Background Decorative */}
        <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            className="absolute top-20 right-0 w-96 h-96 bg-mirchi-saffron/10 rounded-full blur-[80px] -z-0"
        ></motion.div>
        <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
            transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-20 left-0 w-80 h-80 bg-mirchi-red/5 rounded-full blur-[80px] -z-0"
        ></motion.div>

      <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-start relative z-10">
        
        {/* Info Side */}
        <div className="pt-10">
            <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-6xl font-serif font-bold text-mirchi-red mb-6"
            >
                Book a Table
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-gray-600 dark:text-gray-300 text-xl mb-12 leading-relaxed"
            >
                Join us for an unforgettable dining experience. Whether it's a romantic dinner, a family gathering, or a business lunch, we have the perfect spot for you.
            </motion.p>
            
            <div className="space-y-8">
                <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-6 text-gray-700 dark:text-gray-200"
                >
                    <div className="w-14 h-14 bg-white dark:bg-mirchi-night rounded-2xl shadow-lg flex items-center justify-center text-mirchi-saffron">
                        <Clock size={28} />
                    </div>
                    <div>
                        <p className="font-bold text-lg">Dining Hours</p>
                        <p className="text-base opacity-80">Mon-Sun: 5pm - Late</p>
                    </div>
                </motion.div>
                 <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center gap-6 text-gray-700 dark:text-gray-200"
                >
                    <div className="w-14 h-14 bg-white dark:bg-mirchi-night rounded-2xl shadow-lg flex items-center justify-center text-mirchi-saffron">
                        <Users size={28} />
                    </div>
                    <div>
                        <p className="font-bold text-lg">Large Groups</p>
                        <p className="text-base opacity-80">Call us for groups larger than 10</p>
                    </div>
                </motion.div>
            </div>
        </div>

        {/* Form Side */}
        <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-white dark:bg-mirchi-night p-8 md:p-10 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-gray-800"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Date</label>
                    <div className="relative group">
                        <Calendar className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-mirchi-red transition-colors" size={18} />
                        <input 
                            type="date" 
                            name="date"
                            required
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-mirchi-red/20 rounded-xl focus:ring-0 focus:bg-white dark:focus:bg-black outline-none transition-all dark:text-white font-medium cursor-pointer"
                            onChange={handleChange}
                        />
                    </div>
                </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Time</label>
                    <div className="relative group">
                        <Clock className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-mirchi-red transition-colors" size={18} />
                        <select 
                            name="time"
                            required
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-mirchi-red/20 rounded-xl focus:ring-0 focus:bg-white dark:focus:bg-black outline-none transition-all dark:text-white appearance-none font-medium cursor-pointer"
                            onChange={handleChange}
                        >
                            <option value="">Select Time</option>
                            <option value="17:00">5:00 PM</option>
                            <option value="17:30">5:30 PM</option>
                            <option value="18:00">6:00 PM</option>
                            <option value="18:30">6:30 PM</option>
                            <option value="19:00">7:00 PM</option>
                            <option value="19:30">7:30 PM</option>
                            <option value="20:00">8:00 PM</option>
                            <option value="20:30">8:30 PM</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Guests</label>
                <input 
                    type="number" 
                    name="guests"
                    min="1"
                    max="20"
                    placeholder="Number of guests"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-mirchi-red/20 rounded-xl focus:ring-0 focus:bg-white dark:focus:bg-black outline-none transition-all dark:text-white font-medium"
                    onChange={handleChange}
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Name</label>
                <input 
                    type="text" 
                    name="name"
                    placeholder="Your Full Name"
                    required
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-mirchi-red/20 rounded-xl focus:ring-0 focus:bg-white dark:focus:bg-black outline-none transition-all dark:text-white font-medium"
                    onChange={handleChange}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Phone</label>
                    <input 
                        type="tel" 
                        name="phone"
                        placeholder="Mobile Number"
                        required
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-mirchi-red/20 rounded-xl focus:ring-0 focus:bg-white dark:focus:bg-black outline-none transition-all dark:text-white font-medium"
                        onChange={handleChange}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email</label>
                    <input 
                        type="email" 
                        name="email"
                        placeholder="email@address.com"
                        required
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border-2 border-transparent focus:border-mirchi-red/20 rounded-xl focus:ring-0 focus:bg-white dark:focus:bg-black outline-none transition-all dark:text-white font-medium"
                        onChange={handleChange}
                    />
                </div>
            </div>

            <motion.button 
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-mirchi-red text-white font-bold py-4 rounded-xl shadow-xl hover:shadow-2xl hover:bg-red-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4 text-lg"
            >
                {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Reservations;
