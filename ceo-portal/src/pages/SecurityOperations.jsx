import React from 'react';
import { motion } from 'framer-motion';
import SecurityIcon from '@mui/icons-material/Security';
import GppBadIcon from '@mui/icons-material/GppBad';

export default function SecurityOperations() {
  const threats = [
    { source: '103.45.XX.XX', type: 'DDoS Attempt', target: 'Auth Server', status: 'Blocked' },
    { source: 'Unknown IP', type: 'Phishing Campaign', target: 'Employee Emails', status: 'Mitigated' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Security Operations Center (SOC)</h1>
          <p className="text-slate-400">Global cybersecurity threat monitoring and incident response.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-green-500/30 text-center">
          <SecurityIcon className="text-green-400 mb-2" fontSize="large" />
          <p className="text-slate-400 text-sm mb-1">Current Threat Level</p>
          <p className="text-3xl font-bold text-green-400">DEFCON 5</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Threats Blocked (24h)</p>
          <p className="text-3xl font-bold text-white">12,450</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Active Vulnerabilities</p>
          <p className="text-3xl font-bold text-white">0</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden mt-8">
        <div className="p-4 border-b border-slate-700/50 bg-red-500/10 flex items-center text-red-400 font-bold">
          <GppBadIcon className="mr-2" /> Recent Critical Incidents
        </div>
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Source</th>
              <th className="px-6 py-4">Threat Type</th>
              <th className="px-6 py-4">Target System</th>
              <th className="px-6 py-4">Resolution Status</th>
            </tr>
          </thead>
          <tbody>
            {threats.map((threat, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{threat.source}</td>
                <td className="px-6 py-4 font-bold text-white">{threat.type}</td>
                <td className="px-6 py-4">{threat.target}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded text-xs font-bold bg-green-500/20 text-green-400">
                    {threat.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
