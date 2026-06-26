import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PublicIcon from '@mui/icons-material/Public';
import LanguageIcon from '@mui/icons-material/Language';
import GroupWorkIcon from '@mui/icons-material/GroupWork';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function ExecutiveCommandCenter() {
  const globalRevenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Global Revenue ($M)',
        data: [120, 135, 128, 150, 165, 182],
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168, 85, 247, 0.2)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-orange-400 tracking-wide mb-2">Surya Global Command</h1>
          <p className="text-slate-400">Total enterprise overview and high-level macroeconomic indicators.</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-slate-800 border border-slate-600 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition-colors">Generate Global Report</button>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-purple-500 transition-colors font-bold shadow-lg shadow-purple-500/20">Call Board Sync</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiWidget title="Global Revenue (YTD)" value="$880M" trend="+14% YoY" icon={<AccountBalanceIcon />} color="purple" />
        <KpiWidget title="Total Headcount" value="12,450" trend="+240 this quarter" icon={<GroupWorkIcon />} color="blue" />
        <KpiWidget title="Active Markets" value="24 Countries" trend="+2 pending entry" icon={<PublicIcon />} color="green" />
        <KpiWidget title="Surya Network Traffic" value="4.2 PB/s" trend="Peak Capacity: 65%" icon={<LanguageIcon />} color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50 flex flex-col h-[400px]">
          <h3 className="text-xl font-bold text-white mb-6">Global Revenue Trajectory</h3>
          <div className="flex-1">
            <Line data={globalRevenueData} options={chartOptions} />
          </div>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-900/20 to-purple-900/20 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse mr-3"></span>
            CEO Priority Alerts
          </h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <AlertItem type="critical" text="Project Quantum R&D budget exceeded by 15%. Board notification required." />
            <AlertItem type="warning" text="European Union compliance deadline for Surya Cloud Sync in 45 days." />
            <AlertItem type="info" text="CFO requests final sign-off on Q3 hiring freeze exemption for AI division." />
            <AlertItem type="success" text="Surya OS v2.0 Beta 3 released successfully to 1M testers." />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiWidget({ title, value, trend, icon, color }) {
  const colors = {
    purple: 'text-purple-400 bg-purple-500/20 border-purple-500/30 glow-purple',
    blue: 'text-blue-400 bg-blue-500/20 border-blue-500/30 glow-blue',
    green: 'text-green-400 bg-green-500/20 border-green-500/30 glow-green',
    orange: 'text-orange-400 bg-orange-500/20 border-orange-500/30 glow-orange'
  };

  return (
    <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 rounded-2xl border border-slate-700/50 relative overflow-hidden">
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl pointer-events-none ${colors[color].split(' ')[1]}`}></div>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colors[color].split(' ').slice(0,2).join(' ')}`}>
          {icon}
        </div>
        <span className="text-xs font-bold text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-600/50">{trend}</span>
      </div>
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <p className="text-4xl font-bold text-white tracking-tight">{value}</p>
    </motion.div>
  );
}

function AlertItem({ type, text }) {
  const styles = {
    critical: 'border-red-500/30 bg-red-500/10 text-red-200',
    warning: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-200',
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-200',
    success: 'border-green-500/30 bg-green-500/10 text-green-200',
  };

  return (
    <div className={`p-4 rounded-xl border ${styles[type]} text-sm leading-relaxed shadow-sm`}>
      {text}
    </div>
  );
}
