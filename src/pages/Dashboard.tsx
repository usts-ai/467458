import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import StatsCards from '../components/StatsCards';
import SimulatorCard from '../components/SimulatorCard';
import RecentActivity from '../components/RecentActivity';
import DocumentGenerator from '../components/DocumentGenerator';
import Footer from '../components/Footer';
import ParticleBackground from '../components/ParticleBackground';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10">
        <Header />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-4 float-animation">
            Tableau de bord SubWise
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-2 px-4">
            Gérez vos demandes de subventions en toute simplicité
          </p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '200px' }}
            transition={{ delay: 0.8, duration: 1 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-8"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          <div className="lg:col-span-2 order-2 lg:order-1">
            <StatsCards />
          </div>
          <div className="lg:col-span-1 order-1 lg:order-2">
            <SimulatorCard />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <RecentActivity />
          <DocumentGenerator />
        </div>
      </main>
      
      <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
