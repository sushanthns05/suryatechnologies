import React from 'react';
import { motion } from 'framer-motion';

export default function OrgChart() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Company Organization Chart</h1>
          <p className="text-slate-400">Visual hierarchy of executive leadership and department heads.</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 flex flex-col items-center justify-center min-h-[500px]">
        
        {/* CEO */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-400 to-purple-500 p-1 mb-2">
            <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center font-bold text-white">SNS</div>
          </div>
          <div className="text-center">
            <h3 className="font-bold text-white">Sushanth N S</h3>
            <p className="text-xs text-orange-400 font-bold uppercase tracking-wider">Chief Executive Officer</p>
          </div>
        </div>

        <div className="w-px h-8 bg-slate-600"></div>
        <div className="w-[600px] h-px bg-slate-600"></div>

        {/* CXOs */}
        <div className="flex justify-between w-[600px] mt-8">
          <OrgNode initials="CFO" name="Priya Desai" title="Chief Financial Officer" color="blue" />
          <OrgNode initials="CTO" name="Arjun Patel" title="Chief Technology Officer" color="purple" />
          <OrgNode initials="COO" name="Neha Sharma" title="Chief Operating Officer" color="green" />
        </div>

      </div>
    </motion.div>
  );
}

function OrgNode({ initials, name, title, color }) {
  const colors = {
    blue: 'from-blue-400 to-blue-600 text-blue-400',
    purple: 'from-purple-400 to-purple-600 text-purple-400',
    green: 'from-green-400 to-green-600 text-green-400',
  };

  return (
    <div className="flex flex-col items-center relative">
      <div className="absolute -top-8 w-px h-8 bg-slate-600"></div>
      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${colors[color].split(' ').slice(0,2).join(' ')} p-0.5 mb-2`}>
        <div className="w-full h-full bg-slate-800 rounded-full flex items-center justify-center font-bold text-white text-xs">{initials}</div>
      </div>
      <div className="text-center">
        <h3 className="font-bold text-slate-200 text-sm">{name}</h3>
        <p className={`text-xs ${colors[color].split(' ')[2]}`}>{title}</p>
      </div>
    </div>
  );
}
