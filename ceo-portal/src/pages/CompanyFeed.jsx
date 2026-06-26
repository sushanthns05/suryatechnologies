import React from 'react';
import { motion } from 'framer-motion';

export default function CompanyFeed() {
  const events = [
    { time: '10:45 AM', event: 'Surya OS v2.0 build passed all automated integration tests.', type: 'Engineering' },
    { time: '09:30 AM', event: 'New Enterprise Client "GlobalTech" signed for $2M/yr.', type: 'Sales' },
    { time: 'Yesterday', event: 'Employee satisfaction score increased to 92%.', type: 'HR' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Real-time Company Feed</h1>
        <p className="text-slate-400">A live, unfiltered stream of major activities happening across Surya Technologies.</p>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 relative overflow-hidden">
        {/* Animated matrix-like background effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
        
        <div className="relative z-10 space-y-6">
          {events.map((ev, i) => (
            <div key={i} className="flex items-start space-x-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 backdrop-blur-sm">
              <div className="w-2 h-2 mt-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_#a855f7]"></div>
              <div>
                <div className="flex space-x-3 items-center mb-1">
                  <span className="text-xs font-mono text-purple-400">{ev.time}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{ev.type}</span>
                </div>
                <p className="text-slate-200">{ev.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
