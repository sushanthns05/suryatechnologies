import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

export default function HrDashboard() {
  const hiringData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'New Hires',
        data: [45, 52, 38, 65, 78, 92],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
      },
      {
        label: 'Attrition',
        data: [12, 15, 10, 18, 14, 22],
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
      }
    ]
  };

  const deptData = {
    labels: ['Engineering', 'Sales', 'Marketing', 'HR', 'Operations'],
    datasets: [{
      data: [450, 210, 120, 45, 150],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(249, 115, 22, 0.8)',
        'rgba(236, 72, 153, 0.8)'
      ],
      borderWidth: 0
    }]
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">HR Command Center</h1>
        <p className="text-slate-400">Total workforce overview, recruitment pipelines, and employee satisfaction.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Total Employees" value="12,450" icon={<PeopleIcon />} color="blue" trend="+3.2%" />
        <KpiCard title="Open Positions" value="142" icon={<WorkIcon />} color="purple" trend="+15 this week" />
        <KpiCard title="Pending Leave Requests" value="48" icon={<EventBusyIcon />} color="orange" trend="Needs action" />
        <KpiCard title="Employee Satisfaction" value="4.8/5" icon={<SentimentVerySatisfiedIcon />} color="green" trend="Stable" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50 h-[400px]">
          <h2 className="text-xl font-bold text-white mb-4">Hiring vs Attrition</h2>
          <div className="h-full pb-10">
            <Bar data={hiringData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 h-[400px] flex flex-col">
          <h2 className="text-xl font-bold text-white mb-4">Department Distribution</h2>
          <div className="flex-1 relative flex justify-center items-center pb-6">
            <Doughnut data={deptData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function KpiCard({ title, value, icon, color, trend }) {
  const colors = {
    blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    green: 'bg-green-500/20 text-green-400 border-green-500/30'
  };

  return (
    <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 rounded-2xl border border-slate-700/50">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl border ${colors[color]}`}>
          {icon}
        </div>
      </div>
      <p className="text-slate-400 text-sm mb-1">{title}</p>
      <p className="text-3xl font-bold text-white mb-2">{value}</p>
      <p className="text-xs text-slate-500">{trend}</p>
    </motion.div>
  );
}
