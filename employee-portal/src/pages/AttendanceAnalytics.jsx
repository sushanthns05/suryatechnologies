import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import DateRangeIcon from '@mui/icons-material/DateRange';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function AttendanceAnalytics() {
  const weeklyHoursData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Hours Logged',
        data: [8.5, 9.2, 8.0, 8.8, 7.5],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderRadius: 4,
      }
    ]
  };

  const leaveBalanceData = {
    labels: ['Used Leave', 'Available Leave'],
    datasets: [
      {
        data: [8, 12],
        backgroundColor: ['rgba(249, 115, 22, 0.8)', 'rgba(59, 130, 246, 0.8)'],
        borderColor: 'rgba(30, 41, 59, 1)',
        borderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true },
      x: { grid: { display: false } }
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Attendance & Analytics</h1>
        <p className="text-slate-400">Track your working hours, leaves, and productivity trends.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex items-center space-x-4">
          <div className="p-4 bg-blue-500/20 text-blue-400 rounded-full">
            <AccessTimeIcon fontSize="large" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Average Workday</p>
            <p className="text-2xl font-bold text-white">8h 24m</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex items-center space-x-4">
          <div className="p-4 bg-green-500/20 text-green-400 rounded-full">
            <DateRangeIcon fontSize="large" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Days Present</p>
            <p className="text-2xl font-bold text-white">214 / 220</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex items-center space-x-4">
          <div className="p-4 bg-orange-500/20 text-orange-400 rounded-full">
            <DirectionsRunIcon fontSize="large" />
          </div>
          <div>
            <p className="text-slate-400 text-sm">Late Arrivals</p>
            <p className="text-2xl font-bold text-white">2</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">Weekly Hours Logged</h3>
          <div className="flex-1 min-h-[300px]">
            <Bar data={weeklyHoursData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-white mb-6 w-full text-left">Leave Balance</h3>
          <div className="w-full max-w-[250px] relative">
            <Doughnut data={leaveBalanceData} options={{ cutout: '70%', plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1' } } } }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-30px]">
              <span className="text-3xl font-bold text-white">12</span>
              <span className="text-xs text-slate-400">Available</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
