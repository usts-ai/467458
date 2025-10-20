import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SimulatorCard: React.FC = () => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<number | null>(null);

  const handleSimulation = () => {
    setIsSimulating(true);
    setResult(null);
    
    setTimeout(() => {
      setResult(Math.floor(Math.random() * 15) + 5);
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="glass-effect rounded-xl shadow-lg p-6 border border-gray-100 h-fit hover:shadow-xl transition-all duration-300"
    >
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-white text-2xl">🎯</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Simulateur IA</h3>
        <p className="text-gray-600 text-sm">
          Découvrez vos chances d'obtenir des subventions
        </p>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Secteur d'activité
          </label>
          <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>Technologie</option>
            <option>Agriculture</option>
            <option>Éducation</option>
            <option>Santé</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Taille de l'entreprise
          </label>
          <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option>TPE (1-9 employés)</option>
            <option>PME (10-249 employés)</option>
            <option>Grande entreprise (250+)</option>
          </select>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSimulation}
        disabled={isSimulating}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50"
      >
        {isSimulating ? (
          <div className="flex items-center justify-center space-x-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
            <span>Analyse en cours...</span>
          </div>
        ) : (
          'Lancer la simulation'
        )}
      </motion.button>

      {result !== null && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
        >
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{result} subventions</div>
            <div className="text-sm text-gray-600">correspondent à votre profil</div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default SimulatorCard;
