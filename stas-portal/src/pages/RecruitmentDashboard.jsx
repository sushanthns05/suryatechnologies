import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import PeopleIcon from '@mui/icons-material/People';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import EmailIcon from '@mui/icons-material/Email';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

export default function RecruitmentDashboard() {
  const hiringData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Applicants',
        data: [1200, 1500, 1100, 1800, 2100, 2400],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Hired',
        data: [45, 52, 38, 65, 78, 92],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  const stageData = {
    labels: ['Applications', 'Passed R1 (Code)', 'Passed R2 (Tech)', 'Passed R3 (HR)'],
    datasets: [{
      data: [10000, 4500, 1200, 350],
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(249, 115, 22, 0.8)',
        'rgba(34, 197, 94, 0.8)'
      ],
      borderWidth: 0
    }]
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Recruitment Dashboard</h1>
        <p className="text-slate-400">High-level STAS metrics: Pipeline conversion, department hiring, and offer stats.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard title="Total Applicants YTD" value="24,592" icon={<PeopleIcon />} color="blue" trend="+12% YoY" />
        <KpiCard title="Selected Candidates" value="370" icon={<EmojiEventsIcon />} color="green" trend="1.5% Selection Rate" />
        <KpiCard title="Rejected / Dropped" value="24,102" icon={<TrendingDownIcon />} color="red" trend="Mostly in R1" />
        <KpiCard title="Offers Issued" value="415" icon={<EmailIcon />} color="purple" trend="45 pending acceptance" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50 h-[400px]">
          <h2 className="text-xl font-bold text-white mb-4">Applicant Volume vs Hires</h2>
          <div className="h-full pb-10">
            <Line data={hiringData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 h-[400px] flex flex-col">
          <h2 className="text-xl font-bold text-white mb-4">Pipeline Funnel</h2>
          <div className="flex-1 relative flex justify-center items-center pb-6">
            <Doughnut data={stageData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } } }} />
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
    red: 'bg-red-500/20 text-red-400 border-red-500/30',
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
