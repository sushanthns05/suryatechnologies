import React from 'react';
import { motion } from 'framer-motion';
import HistoryIcon from '@mui/icons-material/History';
import FingerprintIcon from '@mui/icons-material/Fingerprint';

export default function AuditLogs() {
  const logs = [
    { id: 'AL-901', action: 'Approved Leave Request', target: 'Aarav Sharma', time: '10:45 AM today', status: 'Success' },
    { id: 'AL-902', action: 'Modified Department Budget', target: 'Q3 Software Licenses', time: 'Yesterday', status: 'Success' },
    { id: 'AL-903', action: 'Failed 2FA Attempt', target: 'Manager Portal Login', time: 'Yesterday', status: 'Failed' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Audit Logs</h1>
        <p className="text-slate-400">Immutable record of managerial actions and security events.</p>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/30 flex justify-between items-center text-slate-300 text-sm">
          <div className="flex items-center"><HistoryIcon className="mr-2" fontSize="small" /> Last 30 Days</div>
          <button className="text-blue-400 hover:text-blue-300 font-bold">Export CSV</button>
        </div>
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Event ID</th>
              <th className="px-6 py-4">Action</th>
              <th className="px-6 py-4">Target Entity</th>
              <th className="px-6 py-4">Timestamp</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{log.id}</td>
                <td className="px-6 py-4 font-bold text-white flex items-center">
                  <FingerprintIcon className="mr-2 text-slate-500" fontSize="small" />
                  {log.action}
                </td>
                <td className="px-6 py-4">{log.target}</td>
                <td className="px-6 py-4">{log.time}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${log.status === 'Success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {log.status}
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
