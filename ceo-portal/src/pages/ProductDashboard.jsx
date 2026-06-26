import React from 'react';
import { motion } from 'framer-motion';
import PhonelinkIcon from '@mui/icons-material/Phonelink';
import CloudIcon from '@mui/icons-material/Cloud';
import ChatIcon from '@mui/icons-material/Chat';
import ScienceIcon from '@mui/icons-material/Science';

export default function ProductDashboard() {
  const products = [
    {
      name: "Surya OS v2.0",
      description: "Next-gen operating system for Surya Smartphones.",
      icon: <PhonelinkIcon fontSize="large" />,
      progress: 85,
      status: "Beta Testing",
      theme: { bg: 'bg-blue-500', text: 'text-blue-400', border: 'border-blue-500/30', light: 'bg-blue-500/20', glow: 'bg-blue-500/10' }
    },
    {
      name: "Surya Cloud Sync",
      description: "Enterprise-grade distributed storage solution.",
      icon: <CloudIcon fontSize="large" />,
      progress: 60,
      status: "Development",
      theme: { bg: 'bg-purple-500', text: 'text-purple-400', border: 'border-purple-500/30', light: 'bg-purple-500/20', glow: 'bg-purple-500/10' }
    },
    {
      name: "Surya Chat AI",
      description: "Generative AI integrated internal messaging.",
      icon: <ChatIcon fontSize="large" />,
      progress: 40,
      status: "Alpha",
      theme: { bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500/30', light: 'bg-orange-500/20', glow: 'bg-orange-500/10' }
    },
    {
      name: "Project Quantum",
      description: "Secret hardware R&D project.",
      icon: <ScienceIcon fontSize="large" />,
      progress: 15,
      status: "Research",
      theme: { bg: 'bg-green-500', text: 'text-green-400', border: 'border-green-500/30', light: 'bg-green-500/20', glow: 'bg-green-500/10' }
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Product Ecosystem</h1>
        <p className="text-slate-400">Live development tracking of Surya Technologies' flagship products.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {products.map((product, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className={`glass-panel p-6 rounded-xl border border-slate-700/50 relative overflow-hidden`}
          >
            <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-2xl pointer-events-none ${product.theme.glow}`}></div>
            
            <div className="flex items-start space-x-4">
              <div className={`p-4 rounded-xl ${product.theme.light} ${product.theme.text}`}>
                {product.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xl font-bold text-white">{product.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded border ${product.theme.light} ${product.theme.text} ${product.theme.border}`}>
                    {product.status}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-6">{product.description}</p>
                
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>Progress</span>
                    <span>{product.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${product.progress}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className={`h-2 rounded-full ${product.theme.bg}`}
                    ></motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
