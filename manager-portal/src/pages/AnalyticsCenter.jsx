import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut, PolarArea } from 'react-chartjs-2';
import InsightsIcon from '@mui/icons-material/Insights';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AnalyticsCenter() {
  const resourceAllocation = {
    labels: ['Surya OS Dev', 'Cloud Sync', 'Chat AI QA', 'Bug Fixes', 'R&D'],
    datasets: [
      {
        data: [40, 25, 15, 10, 10],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderColor: 'rgba(15, 23, 42, 1)',
        borderWidth: 2,
      },
    ],
  };

  const skillDistribution = {
    labels: ['React/Frontend', 'Node/Backend', 'DevOps/Cloud', 'UI/UX Design', 'QA/Testing'],
    datasets: [
      {
        label: 'Skill Proficiency Density',
        data: [85, 70, 45, 60, 50],
        backgroundColor: [
          'rgba(59, 130, 246, 0.5)',
          'rgba(168, 85, 247, 0.5)',
          'rgba(249, 115, 22, 0.5)',
          'rgba(239, 68, 68, 0.5)',
          'rgba(34, 197, 94, 0.5)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics Center</h1>
        <p className="text-slate-400">Deep-dive metrics into department resource allocation and capabilities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 flex flex-col items-center">
          <h2 className="text-xl font-bold text-white mb-6 w-full text-left flex items-center">
            <InsightsIcon className="mr-2 text-blue-400" /> Resource Allocation
          </h2>
          <div className="w-full max-w-[400px]">
            <Doughnut data={resourceAllocation} options={{ plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1' } } } }} />
          </div>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-slate-700/50 flex flex-col items-center">
          <h2 className="text-xl font-bold text-white mb-6 w-full text-left">Skill Distribution (Polar Area)</h2>
          <div className="w-full max-w-[400px]">
            <PolarArea data={skillDistribution} options={{ scales: { r: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { display: false } } }, plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1' } } } }} />
          </div>
        </div>
      </div>
      
      <div className="glass-panel p-8 rounded-2xl border border-slate-700/50">
        <h2 className="text-xl font-bold text-white mb-6">Automated Analytics Report</h2>
        <div className="prose prose-invert max-w-none">
          <p className="text-slate-300">Based on the current trajectory, the engineering department is heavily weighted towards Frontend/React development (85%). There is a noticeable gap in DevOps/Cloud capabilities (45%), which may become a bottleneck as the "Surya Cloud Sync" project ramps up in Q3.</p>
          <p className="text-slate-300 mt-4"><strong>Recommendation:</strong> Allocate training budget to upskill 3 backend engineers in AWS/GCP architecture, or open 2 new requisition requests for Senior Cloud Engineers.</p>
        </div>
      </div>
    </motion.div>
  );
}
