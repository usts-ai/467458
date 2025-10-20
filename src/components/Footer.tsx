import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'YouTube', icon: '📺', href: '#' }
  ];

  const quickLinks = [
    'À propos',
    'Fonctionnalités',
    'Tarifs',
    'Support',
    'Documentation',
    'FAQ'
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.5 }}
      className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 text-white mt-16"
    >
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Logo et description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6, duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-3xl font-bold gradient-text">SubWise</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Simplifiez l'accès aux subventions avec notre plateforme IA. 
              SubWise vous accompagne dans toutes vos démarches de financement 
              pour faire grandir votre projet.
            </p>
            <div className="flex space-x-3 md:space-x-4 justify-center md:justify-start">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.href}
                  className="w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                >
                  <span className="text-lg md:text-xl">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
          >
            <h3 className="text-xl font-bold mb-6 text-blue-300">Liens rapides</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.8 + index * 0.1, duration: 0.4 }}
                >
                  <button className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300">
                    {link}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact et newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            <h3 className="text-xl font-bold mb-6 text-purple-300">Restez connecté</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="text-lg">📧</span>
                <span className="text-sm">contact@subwise.fr</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <span className="text-lg">📱</span>
                <span className="text-sm">+33 1 23 45 67 89</span>
              </div>
              
              <div className="pt-4">
                <p className="text-sm text-gray-400 mb-3">
                  Inscrivez-vous à notre newsletter
                </p>
                <div className="flex space-x-2">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="flex-1 px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                  >
                    ✓
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Barre de copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 SubWise. Tous droits réservés. | Conçu avec ❤️ pour simplifier vos démarches.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <button className="hover:text-white transition-colors">
              Mentions légales
            </button>
            <button className="hover:text-white transition-colors">
              Politique de confidentialité
            </button>
            <button className="hover:text-white transition-colors">
              CGU
            </button>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
