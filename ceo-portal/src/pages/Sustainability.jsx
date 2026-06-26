import React from 'react';
import { motion } from 'framer-motion';
import NatureIcon from '@mui/icons-material/Nature';

export default function Sustainability() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Sustainability Dashboard</h1>
        <p className="text-slate-400">Tracking our commitment to Net-Zero Carbon Emissions by 2028.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-green-500/30 bg-green-500/5 relative overflow-hidden">
          <NatureIcon className="absolute -right-4 -bottom-4 text-green-500/20" style={{ fontSize: '100px' }} />
          <p className="text-slate-400 text-sm mb-1 relative z-10">Carbon Footprint (YTD)</p>
          <p className="text-3xl font-bold text-white relative z-10">1.2k Tons</p>
          <p className="text-sm text-green-400 mt-2 relative z-10">-15% YoY</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">Renewable Energy Usage</p>
          <p className="text-3xl font-bold text-white">82%</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">E-Waste Recycled</p>
          <p className="text-3xl font-bold text-white">450 Tons</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">Water Saved</p>
          <p className="text-3xl font-bold text-white">2.1M Gal</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
        <h2 className="text-xl font-bold text-white mb-6">Green Initiatives Tracker</h2>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-white">Transition European Datacenters to Solar</span>
              <span className="text-sm text-green-400">90% Complete</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3">
              <div className="h-3 rounded-full bg-green-500" style={{ width: '90%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-white">Eliminate Single-Use Plastics in HQs</span>
              <span className="text-sm text-green-400">100% Complete</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3">
              <div className="h-3 rounded-full bg-green-500" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
