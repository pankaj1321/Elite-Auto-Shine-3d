import React from 'react';
import { motion } from 'framer-motion';

const servicesData = [
  { title: "Exterior Wash", description: "A thorough hand wash to make your car gleam.", icon: "🧼" },
  { title: "Interior Cleaning", description: "Deep cleaning of seats, carpets, and dashboard.", icon: "✨" },
  { title: "Ceramic Coating", description: "Ultimate protection with a glossy, hydrophobic layer.", icon: "🛡️" },
  { title: "Paint Correction", description: "Removal of swirls and scratches for a flawless finish.", icon: "🎨" },
];

const Services = () => {
  return (
    <section id='services' className="bg-gray-900 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-100 mb-12">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-800 p-8 rounded-lg shadow-lg text-center cursor-pointer border border-gray-700"
              whileHover={{ y: -10, scale: 1.05, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.25)" }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-100">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;