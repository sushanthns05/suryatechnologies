import React from 'react';
import { motion } from 'framer-motion';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlined';

export default function RiskMonitoring() {
  const risks = [
    { id: 1, title: 'Server Memory Leak', project: 'Surya Cloud Sync', impact: 'High', prob: 'High', status: 'Mitigating' },
    { id: 2, title: 'Third-party API Deprecation', project: 'Surya Chat AI', impact: 'Medium', prob: 'Certain', status: 'Planning' },
    { id: 3, title: 'Key Developer Attrition Risk', project: 'Surya OS Alpha', impact: 'High', prob: 'Low', status: 'Monitoring' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Risk Monitoring System</h1>
        <p className="text-slate-400">Proactively identify and mitigate project bottlenecks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="glass-panel p-6 rounded-xl border border-red-500/50 bg-red-500/10 flex items-center space-x-4">
           <WarningAmberIcon className="text-red-400" fontSize="large" />
           <div>
             <h3 className="text-xl font-bold text-white">2 Critical Risks</h3>
             <p className="text-sm text-red-300">Requires immediate attention</p>
           </div>
         </div>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Risk Title</th>
              <th className="px-6 py-4">Project</th>
              <th className="px-6 py-4">Impact</th>
              <th className="px-6 py-4">Probability</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((risk) => (
              <tr key={risk.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-medium text-white flex items-center">
                  <ErrorOutlineIcon className="text-red-400 mr-2" fontSize="small" /> {risk.title}
                </td>
                <td className="px-6 py-4">{risk.project}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${risk.impact === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {risk.impact}
                  </span>
                </td>
                <td className="px-6 py-4">{risk.prob}</td>
                <td className="px-6 py-4">{risk.status}</td>
                <td className="px-6 py-4">
                  <button className="text-blue-400 hover:text-blue-300 font-medium">Update Mitigation</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
