import React from 'react';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ManagerDashboard() {
  const productivityData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Team Productivity',
        data: [85, 92, 88, 95],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Team Performance" value="92%" subtitle="Top Quartile" color="text-green-400" />
        <StatCard title="Attendance" value="95%" subtitle="This Month" color="text-blue-400" />
        <StatCard title="Open Tasks" value="18" subtitle="Needs attention" color="text-orange-400" />
        <StatCard title="Leave Requests" value="3" subtitle="Pending Approval" color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Productivity Analytics</h3>
          <div className="h-64">
            <Bar data={productivityData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Leave Requests</h3>
          <div className="space-y-4">
            <RequestItem name="Aarav Sharma" type="Sick Leave" date="Oct 12 - Oct 13" />
            <RequestItem name="Priya Nair" type="Vacation" date="Oct 20 - Oct 25" />
            <RequestItem name="Rohan Mehta" type="Casual Leave" date="Oct 15" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, color }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="glass-panel p-6 rounded-xl border border-slate-700/50 bg-gradient-to-b from-slate-800/50 to-slate-900/50"
    >
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
      <p className="text-slate-500 text-xs mt-2">{subtitle}</p>
    </motion.div>
  );
}

function RequestItem({ name, type, date }) {
  return (
    <div className="flex justify-between items-center p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
      <div>
        <p className="text-white text-sm font-medium">{name}</p>
        <p className="text-slate-400 text-xs">{type} | {date}</p>
      </div>
      <button className="text-xs bg-blue-600/20 text-blue-400 px-3 py-1 rounded hover:bg-blue-600/40 transition-colors">
        Review
      </button>
    </div>
  );
}
