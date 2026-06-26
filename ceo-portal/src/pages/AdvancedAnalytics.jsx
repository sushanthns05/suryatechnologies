import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from 'chart.js';
import { PolarArea } from 'react-chartjs-2';
import InsightsIcon from '@mui/icons-material/Insights';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function AdvancedAnalytics() {
  const data = {
    labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'],
    datasets: [
      {
        label: 'Market Penetration',
        data: [85, 65, 90, 40, 25],
        backgroundColor: [
          'rgba(168, 85, 247, 0.5)',
          'rgba(59, 130, 246, 0.5)',
          'rgba(34, 197, 94, 0.5)',
          'rgba(249, 115, 22, 0.5)',
          'rgba(236, 72, 153, 0.5)'
        ],
        borderWidth: 1,
        borderColor: '#1e293b'
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Advanced Analytics</h1>
          <p className="text-slate-400">Deep AI-driven insights into cross-departmental and global performance.</p>
        </div>
        <button className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center shadow-lg shadow-purple-500/20">
          <InsightsIcon className="mr-2" fontSize="small" /> AI Analysis
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 flex flex-col h-[450px]">
          <h2 className="text-xl font-bold text-white mb-6">Global Market Penetration</h2>
          <div className="flex-1 relative flex justify-center items-center">
             <PolarArea data={data} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#94a3b8' } } }, scales: { r: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false } } } }} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-purple-500/30 bg-purple-500/5">
            <h3 className="font-bold text-white mb-2 text-lg">Predictive Modeling: Q4 Revenue</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Based on current hardware sales trends in Asia Pacific and the successful beta of Surya OS v2.0, the AI model predicts a <strong className="text-purple-400">14.5% surge</strong> in Q4 revenue.
            </p>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 bg-blue-500/5">
            <h3 className="font-bold text-white mb-2 text-lg">Talent Acquisition Risk</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Engineering retention is stable at 94%, however, the time-to-fill for Senior Cloud Engineers has increased by 12 days. Recommending a <strong className="text-blue-400">10% increase in signing bonuses</strong> for Q3.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
