import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function FinancialDashboard() {
  const financialData = {
    labels: ['Q1', 'Q2', 'Q3 (Proj)', 'Q4 (Proj)'],
    datasets: [
      {
        label: 'Revenue ($M)',
        data: [210, 245, 280, 310],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
      },
      {
        label: 'Operating Expenses ($M)',
        data: [150, 160, 175, 180],
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
      },
      {
        label: 'Net Profit ($M)',
        data: [60, 85, 105, 130],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
      }
    ]
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Financial Dashboard</h1>
        <p className="text-slate-400">Quarterly earnings, expenses, and profitability margins.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">YTD Revenue</p>
          <p className="text-3xl font-bold text-blue-400">$455M</p>
          <p className="text-sm text-green-400 mt-2">+12% vs previous YTD</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">YTD Operating Expenses</p>
          <p className="text-3xl font-bold text-red-400">$310M</p>
          <p className="text-sm text-yellow-400 mt-2">Optimal burn rate</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
          <p className="text-slate-400 text-sm mb-1">YTD Net Profit</p>
          <p className="text-3xl font-bold text-green-400">$145M</p>
          <p className="text-sm text-green-400 mt-2">Profit margin: 31.8%</p>
        </div>
      </div>

      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 h-[400px]">
        <h2 className="text-xl font-bold text-white mb-6">Annual Financial Trajectory</h2>
        <Bar data={financialData} options={{ maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } }} />
      </div>
    </motion.div>
  );
}
