import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DocumentGenerator: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const templates = [
    {
      id: 'business-plan',
      name: 'Plan d\'affaires',
      description: 'Modèle complet pour présenter votre projet',
      icon: '📊',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'budget',
      name: 'Budget prévisionnel',
      description: 'Tableau financier détaillé',
      icon: '💰',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'justification',
      name: 'Lettre de motivation',
      description: 'Justification de votre demande',
      icon: '📝',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'timeline',
      name: 'Calendrier projet',
      description: 'Planning détaillé des étapes',
      icon: '📅',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const handleGenerate = () => {
    if (!selectedTemplate) return;
    
    setIsGenerating(true);
    
    setTimeout(() => {
      setIsGenerating(false);
      alert('Document généré avec succès !');
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7, duration: 0.6 }}
      className="glass-effect rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Générateur de documents</h3>
        <p className="text-gray-600 text-sm">
          Créez automatiquement vos documents de demande
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.8 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedTemplate(template.id)}
            className={`p-4 rounded-lg cursor-pointer border-2 transition-all duration-200 ${
              selectedTemplate === template.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${template.color} flex items-center justify-center`}>
                <span className="text-white text-lg">{template.icon}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800 text-sm">{template.name}</h4>
                <p className="text-gray-600 text-xs">{template.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Informations du projet
          </label>
          <textarea
            placeholder="Décrivez brièvement votre projet et vos besoins..."
            className="w-full p-3 border border-gray-200 rounded-lg resize-none h-24 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleGenerate}
        disabled={!selectedTemplate || isGenerating}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
          <div className="flex items-center justify-center space-x-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
            <span>Génération en cours...</span>
          </div>
        ) : (
          'Générer le document'
        )}
      </motion.button>

      {selectedTemplate && !isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200"
        >
          <p className="text-sm text-blue-700">
            <span className="font-medium">Modèle sélectionné :</span>{' '}
            {templates.find(t => t.id === selectedTemplate)?.name}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DocumentGenerator;
