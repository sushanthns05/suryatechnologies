import React from 'react';
import { motion } from 'framer-motion';

export default function ControlTower() {
  const systems = [
    { name: 'Global Server Load', value: '45%', status: 'Optimal', color: 'bg-green-500' },
    { name: 'Cloud Sync Cluster DB-4', value: '89%', status: 'Warning', color: 'bg-yellow-500' },
    { name: 'Internal API Latency', value: '42ms', status: 'Optimal', color: 'bg-green-500' },
    { name: 'Europe Datacenter HVAC', value: 'Failed', status: 'Critical', color: 'bg-red-500' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Company Control Tower</h1>
          <p className="text-slate-400">Live operational telemetry across global infrastructure.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {systems.map((sys, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-700/50">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase">{sys.name}</span>
              <span className={`w-3 h-3 rounded-full ${sys.color} animate-pulse`}></span>
            </div>
            <p className="text-3xl font-bold text-white">{sys.value}</p>
            <p className={`text-sm mt-2 font-bold ${sys.color.replace('bg-', 'text-')}`}>{sys.status}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 h-[400px] flex items-center justify-center bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-no-repeat bg-center bg-contain opacity-80 relative">
        <div className="absolute inset-0 bg-slate-900/60 rounded-2xl"></div>
        <div className="z-10 text-center">
          <p className="text-slate-300 font-mono text-sm mb-2">TELEMETRY LINK ACTIVE</p>
          <div className="w-64 h-64 border border-blue-500/30 rounded-full flex items-center justify-center relative">
            <div className="absolute inset-0 border border-blue-400/20 rounded-full animate-[ping_3s_linear_infinite]"></div>
            <div className="absolute w-32 h-32 border border-blue-400/40 rounded-full animate-[ping_2s_linear_infinite]"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_20px_#3b82f6]"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
