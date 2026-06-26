import React from 'react';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function CeoDashboard() {
  const revenueData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'Revenue (M USD)',
        data: [12.5, 15.2, 18.8, 24.1],
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168, 85, 247, 0.2)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  const products = [
    { name: 'Surya OS', team: 'Software Dev', status: 'In Development', progress: '65%' },
    { name: 'Surya Chat', team: 'Product & Design', status: 'Beta Testing', progress: '90%' },
    { name: 'Surya Cloud', team: 'Infrastructure', status: 'Live', progress: '100%' }
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Employees" value="1,248" subtitle="+12% YOY" color="text-blue-400" />
        <StatCard title="Active Projects" value="24" subtitle="Across 4 Depts" color="text-orange-400" />
        <StatCard title="Annual Revenue" value="$24.1M" subtitle="Exceeding target" color="text-green-400" />
        <StatCard title="System Health" value="99.99%" subtitle="Zero downtime" color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-panel p-8 rounded-xl border border-slate-700/50 shadow-xl shadow-purple-900/10">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Financial Growth Overview</h3>
            <span className="text-xs text-slate-400">Current Fiscal Year</span>
          </div>
          <div className="h-72">
            <Line data={revenueData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-8 rounded-xl border border-slate-700/50">
          <h3 className="text-xl font-bold text-white mb-6">Surya Ecosystem</h3>
          <div className="space-y-5">
            {products.map(p => (
              <div key={p.name} className="p-4 rounded-lg bg-slate-800/40 border border-slate-700/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-white">{p.name}</span>
                  <span className={`text-xs px-2 py-1 rounded ${p.progress === '100%' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                    {p.status}
                  </span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-1.5 mt-3">
                  <div className="bg-gradient-to-r from-purple-500 to-orange-400 h-1.5 rounded-full" style={{ width: p.progress }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, color }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-6 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 shadow-lg"
    >
      <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">{title}</p>
      <p className={`text-4xl font-extrabold mt-3 ${color}`}>{value}</p>
      <p className="text-slate-500 text-sm mt-3">{subtitle}</p>
    </motion.div>
  );
}
