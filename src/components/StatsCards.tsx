import React from 'react';
import { motion } from 'framer-motion';

const StatsCards: React.FC = () => {
  const stats = [
    {
      title: 'Subventions analysées',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: '📊',
      description: 'Ce mois-ci'
    },
    {
      title: 'Demandes en cours',
      value: '23',
      change: '+5%',
      changeType: 'positive',
      icon: '⏳',
      description: 'En traitement'
    },
    {
      title: 'Subventions obtenues',
      value: '8',
      change: '-2%',
      changeType: 'negative',
      icon: '✅',
      description: 'Approuvées'
    },
    {
      title: 'Montant total',
      value: '€245,890',
      change: '+18%',
      changeType: 'positive',
      icon: '💰',
      description: 'Subventions reçues'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 gap-4"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          variants={item}
          whileHover={{ scale: 1.02, y: -2 }}
          className="glass-effect rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 pulse-glow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="text-3xl">{stat.icon}</div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              stat.changeType === 'positive' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {stat.change}
            </div>
          </div>
          
          <div className="mb-2">
            <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </div>
          
          <p className="text-gray-500 text-sm">{stat.description}</p>
          
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ delay: index * 0.1 + 0.5, duration: 1.2 }}
            className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${70 + index * 10}%` }}
              transition={{ delay: index * 0.1 + 0.7, duration: 1 }}
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
            />
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default StatsCards;
