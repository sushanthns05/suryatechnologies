import React from 'react';
import { motion } from 'framer-motion';

export default function DigitalTwin() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Company Digital Twin</h1>
        <p className="text-slate-400">3D Simulation of Surya Global Infrastructure and Branch Network.</p>
      </div>

      <div className="flex-1 glass-panel rounded-2xl border border-blue-500/30 overflow-hidden relative min-h-[500px]">
        {/* A beautiful glowing global map simulation using pure CSS and framer motion */}
        <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-contain opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-transparent to-transparent"></div>
        
        <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_20px_#3b82f6] animate-pulse"></div>
        <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-purple-500 rounded-full shadow-[0_0_20px_#a855f7] animate-pulse"></div>
        <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-green-500 rounded-full shadow-[0_0_20px_#22c55e] animate-pulse"></div>
        <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_15px_#f97316] animate-pulse"></div>

        {/* Floating Data Nodes */}
        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute top-[20%] left-[45%] glass-panel px-3 py-2 rounded-lg border border-purple-500/30 text-xs text-purple-300 font-mono"
        >
          HQ-SERVER-01 [ACTIVE]
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute top-[40%] left-[60%] glass-panel px-3 py-2 rounded-lg border border-green-500/30 text-xs text-green-300 font-mono"
        >
          ASIA-NODE-04 [SYNCING]
        </motion.div>

        <div className="absolute bottom-6 left-6 glass-panel p-4 rounded-xl border border-slate-700/50 w-72">
          <h3 className="text-white font-bold mb-2">Simulation Status</h3>
          <div className="space-y-2 text-sm text-slate-400">
            <div className="flex justify-between"><span>Global Nodes:</span> <span className="text-blue-400 font-mono">1,402</span></div>
            <div className="flex justify-between"><span>Data Latency:</span> <span className="text-green-400 font-mono">14ms</span></div>
            <div className="flex justify-between"><span>Network Load:</span> <span className="text-yellow-400 font-mono">68%</span></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
