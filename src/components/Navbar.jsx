import React from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navItems = [
    { name: 'Home', to: 'hero' },
    { name: 'Services', to: 'services' },
    { name: 'Our Work', to: 'gallery' },
    { name: 'About', to: 'about' },
  ];

  return (
    <motion.nav 
      // This makes the navbar sticky with a blurred background
      className="sticky top-0 z-50 bg-gray-900 bg-opacity-80 backdrop-blur-sm shadow-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Site Title/Logo on the left */}
          <div className="flex-shrink-0">
            <span className="text-white text-xl font-bold">Elite Auto Shine</span>
          </div>
          
          {/* Navigation Links on the right */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to} // The ID of the section to scroll to
                  spy={true} // Highlights the link when its section is in view
                  smooth={true} // Enables smooth scrolling animation
                  offset={-70} // Adjusts scroll position (e.g., for fixed headers)
                  duration={500} // Animation duration in ms
                  className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors"
                  activeClass="bg-gray-700 text-white" // Class applied when section is active
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;