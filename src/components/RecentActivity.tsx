import React from 'react';
import { motion } from 'framer-motion';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      action: 'Nouvelle demande soumise',
      project: 'Innovation numérique 2024',
      time: 'Il y a 2 heures',
      status: 'En cours',
      statusColor: 'bg-yellow-100 text-yellow-800',
      icon: '📋'
    },
    {
      id: 2,
      action: 'Document généré',
      project: 'Plan de développement',
      time: 'Il y a 4 heures',
      status: 'Terminé',
      statusColor: 'bg-green-100 text-green-800',
      icon: '📄'
    },
    {
      id: 3,
      action: 'Simulation complétée',
      project: 'Subvention éco-responsable',
      time: 'Il y a 1 jour',
      status: 'Analysé',
      statusColor: 'bg-blue-100 text-blue-800',
      icon: '🎯'
    },
    {
      id: 4,
      action: 'Réponse reçue',
      project: 'Aide à la digitalisation',
      time: 'Il y a 2 jours',
      status: 'Approuvé',
      statusColor: 'bg-green-100 text-green-800',
      icon: '✅'
    },
    {
      id: 5,
      action: 'Dossier créé',
      project: 'Formation professionnelle',
      time: 'Il y a 3 jours',
      status: 'Brouillon',
      statusColor: 'bg-gray-100 text-gray-800',
      icon: '📝'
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
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="glass-effect rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Activité récente</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          Voir tout
        </motion.button>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {activities.map((activity) => (
          <motion.div
            key={activity.id}
            variants={item}
            whileHover={{ scale: 1.01, x: 5 }}
            className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer"
          >
            <div className="text-2xl">{activity.icon}</div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-800">{activity.action}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${activity.statusColor}`}>
                  {activity.status}
                </span>
              </div>
              <p className="text-sm text-gray-600">{activity.project}</p>
              <p className="text-xs text-gray-400">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-6 pt-4 border-t border-gray-100"
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Progression ce mois</span>
          <span className="text-blue-600 font-medium">78%</span>
        </div>
        <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '78%' }}
            transition={{ delay: 1.2, duration: 1 }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RecentActivity;
