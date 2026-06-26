import React from 'react';
import { motion } from 'framer-motion';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export default function LeaveManagement() {
  const leaveRequests = [
    { id: 'LR-892', name: 'Arjun Patel', type: 'Sick Leave', dates: 'Jul 16 - Jul 18', days: 3, reason: 'Viral Fever', status: 'Pending' },
    { id: 'LR-893', name: 'Priya Desai', type: 'Vacation', dates: 'Aug 01 - Aug 10', days: 10, reason: 'Family Trip', status: 'Pending' },
    { id: 'LR-894', name: 'Rahul Sharma', type: 'Casual Leave', dates: 'Jul 20 - Jul 20', days: 1, reason: 'Personal work', status: 'Approved' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Leave Management</h1>
        <p className="text-slate-400">Review and approve employee time-off requests.</p>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Req ID</th>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Leave Type</th>
              <th className="px-6 py-4">Dates & Duration</th>
              <th className="px-6 py-4">Reason</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaveRequests.map((req) => (
              <tr key={req.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500">{req.id}</td>
                <td className="px-6 py-4 font-bold text-white">{req.name}</td>
                <td className="px-6 py-4">{req.type}</td>
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-300">{req.dates}</div>
                  <div className="text-xs mt-1 text-slate-500">{req.days} Day(s)</div>
                </td>
                <td className="px-6 py-4 max-w-[200px] truncate" title={req.reason}>{req.reason}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${req.status === 'Pending' ? 'bg-orange-500/20 text-orange-400' : 'bg-green-500/20 text-green-400'}`}>
                    {req.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-end space-x-2">
                  {req.status === 'Pending' && (
                    <>
                      <button className="bg-green-600/20 hover:bg-green-500 border border-green-500/30 text-green-400 hover:text-white p-2 rounded transition-colors" title="Approve">
                        <CheckIcon fontSize="small" />
                      </button>
                      <button className="bg-red-600/20 hover:bg-red-500 border border-red-500/30 text-red-400 hover:text-white p-2 rounded transition-colors" title="Reject">
                        <CloseIcon fontSize="small" />
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
