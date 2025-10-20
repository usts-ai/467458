import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white shadow-lg border-b border-gray-100"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SubWise
            </span>
          </motion.div>

          <nav className="hidden md:flex items-center space-x-8">
            <motion.button
              whileHover={{ scale: 1.05, color: '#3B82F6' }}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Tableau de bord
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, color: '#3B82F6' }}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Simulateur
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, color: '#3B82F6' }}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Documents
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, color: '#3B82F6' }}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Abonnement
            </motion.button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H4l5-5v5z" />
              </svg>
            </motion.button>
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">JD</span>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 py-4"
          >
            <div className="flex flex-col space-y-4">
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-left">
                Tableau de bord
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-left">
                Simulateur
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-left">
                Documents
              </button>
              <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-left">
                Abonnement
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
