import React from 'react';
import { motion } from 'framer-motion';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import EmailIcon from '@mui/icons-material/Email';

export default function InterviewManagement() {
  const interviews = [
    { candidate: 'Emily Chen', role: 'AI Researcher', time: 'Today, 2:00 PM', panel: 'Dr. R. Venkat', status: 'Scheduled' },
    { candidate: 'Michael Chang', role: 'Backend Dev', time: 'Tomorrow, 10:00 AM', panel: 'Arjun Patel', status: 'Rescheduled' },
    { candidate: 'Sarah Connor', role: 'DevOps', time: 'Yesterday, 4:00 PM', panel: 'System Team', status: 'Completed' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Interview Scheduler</h1>
          <p className="text-slate-400">Coordinate technical and HR rounds, assign panels, and record feedback.</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Candidate</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Assigned Panel</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map((int, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{int.candidate}</td>
                <td className="px-6 py-4">{int.role}</td>
                <td className="px-6 py-4 text-blue-400">{int.time}</td>
                <td className="px-6 py-4">{int.panel}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${int.status === 'Scheduled' ? 'bg-green-500/20 text-green-400' : int.status === 'Completed' ? 'bg-slate-500/20 text-slate-400' : 'bg-orange-500/20 text-orange-400'}`}>
                    {int.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-end space-x-2">
                  <button className="bg-blue-600/20 hover:bg-blue-500 border border-blue-500/30 text-blue-400 hover:text-white p-2 rounded transition-colors" title="Send Link">
                    <VideoCallIcon fontSize="small" />
                  </button>
                  <button className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded transition-colors" title="Email Candidate">
                    <EmailIcon fontSize="small" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
