import React from 'react';
import { motion } from 'framer-motion';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

export default function RiskManagement() {
  const risks = [
    { id: 'RSK-9901', title: 'Supply Chain Component Shortage', probability: 'High', impact: 'High', owner: 'VP Operations' },
    { id: 'RSK-9902', title: 'EU Data Compliance Deadlines', probability: 'Medium', impact: 'High', owner: 'Chief Legal Officer' },
    { id: 'RSK-9903', title: 'Competitor Launch (AlphaTech)', probability: 'High', impact: 'Medium', owner: 'VP Marketing' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Risk Management Center</h1>
        <p className="text-slate-400">Enterprise-wide assessment of potential threats to the company.</p>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Risk ID</th>
              <th className="px-6 py-4">Threat Description</th>
              <th className="px-6 py-4">Probability</th>
              <th className="px-6 py-4">Impact</th>
              <th className="px-6 py-4">Mitigation Owner</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((risk) => (
              <tr key={risk.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{risk.id}</td>
                <td className="px-6 py-4 font-bold text-white">{risk.title}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${risk.probability === 'High' ? 'bg-orange-500/20 text-orange-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {risk.probability}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${risk.impact === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {risk.impact}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-300">{risk.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
