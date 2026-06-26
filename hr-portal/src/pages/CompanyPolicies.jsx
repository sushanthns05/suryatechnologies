import React from 'react';
import { motion } from 'framer-motion';
import PolicyIcon from '@mui/icons-material/Policy';

export default function CompanyPolicies() {
  const policies = [
    { title: 'Global Code of Conduct', updated: 'Jan 15, 2026', acks: '98%' },
    { title: 'Remote Work & Telecommuting', updated: 'Mar 01, 2026', acks: '100%' },
    { title: 'Information Security Policy', updated: 'Jun 10, 2026', acks: '75%' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Company Policies</h1>
          <p className="text-slate-400">Publish guidelines and track employee acknowledgments.</p>
        </div>
        <button className="bg-slate-800 border border-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors">
          <PolicyIcon className="mr-2" fontSize="small" /> Publish New Policy
        </button>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Policy Document</th>
              <th className="px-6 py-4">Last Updated</th>
              <th className="px-6 py-4">Employee Acknowledgment</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {policies.map((policy, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{policy.title}</td>
                <td className="px-6 py-4">{policy.updated}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-slate-800 rounded-full h-2">
                      <div className={`h-2 rounded-full ${parseInt(policy.acks) < 90 ? 'bg-orange-500' : 'bg-green-500'}`} style={{ width: policy.acks }}></div>
                    </div>
                    <span className="font-mono">{policy.acks}</span>
                  </div>
                </td>
                <td className="px-6 py-4 flex justify-end">
                  <button className="text-blue-400 hover:text-blue-300 font-bold transition-colors">Remind Pending</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
