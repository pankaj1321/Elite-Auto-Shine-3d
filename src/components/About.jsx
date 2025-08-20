import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id='about' className="bg-gray-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-gray-100 mb-6">About Us</h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Elite Auto Shine was born from a desire to provide unparalleled car detailing services. We treat every car as if it were our own, delivering results that are nothing short of spectacular. Our passion for perfection drives us to use only the best products and techniques in the industry.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gray-800 p-8 rounded-lg shadow-2xl border border-gray-700">
            <h2 className="text-4xl font-bold text-gray-100 mb-6">Contact Us</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="mt-2 w-full p-3 bg-gray-700 rounded-md border border-gray-600 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                <input 
                  type="email" 
                  id="email"
                  className="mt-2 w-full p-3 bg-gray-700 rounded-md border border-gray-600 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Your Message</label>
                <textarea 
                  id="message"
                  rows="5" 
                  className="mt-2 w-full p-3 bg-gray-700 rounded-md border border-gray-600 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full py-3 px-4 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Send Inquiry
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;