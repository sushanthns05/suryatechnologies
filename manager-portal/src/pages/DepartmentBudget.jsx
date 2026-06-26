import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DepartmentBudget() {
  const budgetData = {
    labels: ['Q1', 'Q2', 'Q3 (Proj)', 'Q4 (Proj)'],
    datasets: [
      {
        label: 'Allocated Budget',
        data: [300000, 300000, 320000, 350000],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
      {
        label: 'Actual Spend',
        data: [290000, 310000, 150000, 0],
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1,
      }
    ]
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Department Budget</h1>
        <p className="text-slate-400">Track operating expenses, software licenses, and team building funds.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Total Annual Budget</p>
          <p className="text-3xl font-bold text-white">$1.27M</p>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">YTD Spend</p>
          <p className="text-3xl font-bold text-red-400">$750K</p>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 text-center">
          <p className="text-slate-400 text-sm mb-1">Remaining</p>
          <p className="text-3xl font-bold text-green-400">$520K</p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 h-[400px] flex flex-col">
        <h2 className="text-xl font-bold text-white mb-4">Quarterly Spend Analysis</h2>
        <div className="flex-1">
          <Bar data={budgetData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } }} />
        </div>
      </div>
    </motion.div>
  );
}
