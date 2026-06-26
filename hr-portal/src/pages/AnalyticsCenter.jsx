import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, RadarController, RadialLinearScale } from 'chart.js';
import { Line, Radar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, RadarController, RadialLinearScale);

export default function AnalyticsCenter() {
  const growthData = {
    labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
    datasets: [
      {
        label: 'Total Headcount',
        data: [2100, 4500, 7200, 9100, 11200, 12450],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const performanceDistribution = {
    labels: ['Engineering', 'Sales', 'Marketing', 'Ops', 'HR', 'Support'],
    datasets: [
      {
        label: 'Avg Performance Score (out of 5)',
        data: [4.2, 4.0, 3.8, 4.1, 4.3, 3.9],
        backgroundColor: 'rgba(168, 85, 247, 0.4)',
        borderColor: '#a855f7',
        borderWidth: 2,
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Center</h1>
          <p className="text-slate-400">Deep dive into workforce metrics, hiring velocity, and performance distributions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 h-[450px] flex flex-col">
          <h2 className="text-xl font-bold text-white mb-6">Historical Headcount Growth</h2>
          <div className="flex-1 relative">
            <Line data={growthData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } }} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 h-[450px] flex flex-col">
          <h2 className="text-xl font-bold text-white mb-6">Performance by Department</h2>
          <div className="flex-1 relative flex justify-center items-center">
            <Radar data={performanceDistribution} options={{ maintainAspectRatio: false, scales: { r: { grid: { color: 'rgba(255,255,255,0.1)' }, angleLines: { color: 'rgba(255,255,255,0.1)' }, ticks: { backdropColor: 'transparent', color: '#94a3b8' } } } }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
