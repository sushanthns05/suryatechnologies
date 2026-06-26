import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function AttendanceManagement() {
  const attendanceData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Overall Attendance Rate (%)',
        data: [96, 95, 98, 94, 91],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  const records = [
    { name: 'Arjun Patel', date: '2026-07-15', punchIn: '08:45 AM', punchOut: '05:30 PM', status: 'Present' },
    { name: 'Sneha Rao', date: '2026-07-15', punchIn: '09:15 AM', punchOut: '06:00 PM', status: 'Late Arrival' },
    { name: 'Rahul Sharma', date: '2026-07-15', punchIn: '--:--', punchOut: '--:--', status: 'Absent' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Attendance & Time Tracking</h1>
        <p className="text-slate-400">Monitor employee punch records, absenteeism, and weekly attendance trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50 h-[350px]">
          <h2 className="text-xl font-bold text-white mb-4">Weekly Attendance Trend</h2>
          <div className="h-64">
             <Line data={attendanceData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-center text-center space-y-4">
           <h2 className="text-xl font-bold text-white">Today's Highlights</h2>
           <div>
             <p className="text-4xl font-bold text-blue-400">92%</p>
             <p className="text-sm text-slate-400 mt-1">Present (11,454)</p>
           </div>
           <div>
             <p className="text-4xl font-bold text-yellow-400">5%</p>
             <p className="text-sm text-slate-400 mt-1">On Leave (622)</p>
           </div>
           <div>
             <p className="text-4xl font-bold text-red-400">3%</p>
             <p className="text-sm text-slate-400 mt-1">Absent (374)</p>
           </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
          <h2 className="font-bold text-white">Daily Punch Records (Jul 15, 2026)</h2>
        </div>
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Punch In</th>
              <th className="px-6 py-4">Punch Out</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((rec, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{rec.name}</td>
                <td className="px-6 py-4 font-mono">{rec.punchIn}</td>
                <td className="px-6 py-4 font-mono">{rec.punchOut}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${rec.status === 'Present' ? 'bg-green-500/20 text-green-400' : rec.status === 'Absent' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {rec.status}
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
