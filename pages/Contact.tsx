import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    { q: "Is there parking available?", a: "Yes, we have ample street parking available on Spice Avenue. There is also a secure public car park just 2 minutes walk away." },
    { q: "Is the meat Halal?", a: "Yes, all our meat is sourced from certified Halal suppliers. We also have a wide range of vegetarian and vegan options." },
    { q: "Do you cater for allergies?", a: "Absolutely. Please inform your server of any allergies upon arrival. Our menu clearly marks gluten-free, dairy-free, and nut-free options." },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-mirchi-cream dark:bg-mirchi-charcoal">
      
      {/* Header */}
      <section className="bg-mirchi-red text-white py-20 px-6 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto text-center relative z-10">
            <motion.h1 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-5xl font-serif font-bold mb-4"
            >
                Get in Touch
            </motion.h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
                We'd love to hear from you. Whether it's a booking enquiry, feedback, or just to say hello.
            </p>
        </div>
      </section>

      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <motion.div
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-mirchi-night p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800"
            >
                <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-6">Send a Message</h2>
                
                {submitted ? (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Send size={32} />
                        </div>
                        <h3 className="text-2xl font-bold dark:text-white mb-2">Message Sent!</h3>
                        <p className="text-gray-500">We'll get back to you as soon as possible.</p>
                        <button onClick={() => setSubmitted(false)} className="mt-6 text-mirchi-red font-bold hover:underline">Send another</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-500 uppercase">Name</label>
                                <input 
                                    required 
                                    type="text" 
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white"
                                    onChange={e => setFormState({...formState, name: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-500 uppercase">Email</label>
                                <input 
                                    required 
                                    type="email" 
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white"
                                    onChange={e => setFormState({...formState, email: e.target.value})}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-500 uppercase">Subject</label>
                            <select className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white">
                                <option>General Enquiry</option>
                                <option>Events & Catering</option>
                                <option>Feedback</option>
                                <option>Careers</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-500 uppercase">Message</label>
                            <textarea 
                                required 
                                rows={5}
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-mirchi-red dark:text-white resize-none"
                                onChange={e => setFormState({...formState, message: e.target.value})}
                            ></textarea>
                        </div>
                        <button className="w-full bg-mirchi-charcoal dark:bg-mirchi-red text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all transform hover:-translate-y-1">
                            Send Message
                        </button>
                    </form>
                )}
            </motion.div>

            {/* Info Side */}
            <motion.div
                 initial={{ x: 30, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ delay: 0.4 }}
                 className="space-y-8"
            >
                {/* Info Cards */}
                <div className="grid gap-4">
                    <div className="flex items-start gap-4 p-6 bg-white dark:bg-mirchi-night rounded-2xl shadow-md">
                        <div className="p-3 bg-mirchi-red/10 text-mirchi-red rounded-full">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg dark:text-white">Visit Us</h3>
                            <p className="text-gray-500 dark:text-gray-400">123 Spice Avenue,<br/>Melbourne VIC 3000, Australia</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-6 bg-white dark:bg-mirchi-night rounded-2xl shadow-md">
                        <div className="p-3 bg-mirchi-red/10 text-mirchi-red rounded-full">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg dark:text-white">Call Us</h3>
                            <p className="text-gray-500 dark:text-gray-400">(03) 9123 4567</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4 p-6 bg-white dark:bg-mirchi-night rounded-2xl shadow-md">
                        <div className="p-3 bg-mirchi-red/10 text-mirchi-red rounded-full">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg dark:text-white">Email Us</h3>
                            <p className="text-gray-500 dark:text-gray-400">hello@itsmirchi.com.au</p>
                        </div>
                    </div>
                </div>

                {/* FAQ */}
                <div className="bg-white dark:bg-mirchi-night rounded-2xl shadow-lg p-6">
                    <h3 className="text-xl font-bold mb-4 dark:text-white">Frequently Asked Questions</h3>
                    <div className="space-y-2">
                        {faqs.map((faq, i) => (
                            <div key={i} className="border-b border-gray-100 dark:border-gray-800 last:border-0">
                                <button 
                                    onClick={() => setActiveAccordion(activeAccordion === i ? null : i)}
                                    className="w-full flex justify-between items-center py-4 text-left font-medium text-gray-800 dark:text-gray-200 hover:text-mirchi-red transition-colors"
                                >
                                    {faq.q}
                                    <ChevronDown className={`transition-transform duration-300 ${activeAccordion === i ? 'rotate-180 text-mirchi-red' : ''}`} size={18} />
                                </button>
                                <motion.div 
                                    initial={false}
                                    animate={{ height: activeAccordion === i ? 'auto' : 0, opacity: activeAccordion === i ? 1 : 0 }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                                        {faq.a}
                                    </p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
      </div>

      {/* Map Placeholder */}
      <section className="mt-12 h-96 w-full bg-gray-200 dark:bg-gray-800 relative grayscale hover:grayscale-0 transition-all duration-700">
           <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <span className="bg-white dark:bg-mirchi-night px-6 py-3 rounded-full shadow-lg font-bold flex items-center gap-2">
                   <MapPin className="text-mirchi-red" /> Location Map Placeholder
               </span>
           </div>
           <img 
            src="https://picsum.photos/seed/map/1920/600" 
            className="w-full h-full object-cover opacity-50"
            alt="Map"
           />
      </section>
    </div>
  );
};

export default Contact;
