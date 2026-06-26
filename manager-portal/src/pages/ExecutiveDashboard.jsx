import React from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GroupsIcon from '@mui/icons-material/Groups';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import AssignmentLateIcon from '@mui/icons-material/AssignmentLate';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

export default function ExecutiveDashboard() {
  const velocityData = {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
    datasets: [
      {
        label: 'Sprint Velocity',
        data: [42, 48, 55, 52, 60, 68],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
        fill: true,
      }
    ]
  };

  const attendanceData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Present',
        data: [98, 97, 95, 96, 90],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
      },
      {
        label: 'Absent/Leave',
        data: [2, 3, 5, 4, 10],
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
      }
    ]
  };

  const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } } };
  const barOptions = { ...chartOptions, scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, grid: { color: 'rgba(255,255,255,0.05)' } } } };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide">Executive Overview</h1>
          <p className="text-slate-400 mt-1">High-level insights across your engineering department.</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-slate-800 border border-slate-600 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition-colors">Export Report</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-500 transition-colors">Schedule Townhall</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiWidget title="Total Headcount" value="142" trend="+4 this quarter" icon={<GroupsIcon />} color="blue" />
        <KpiWidget title="Department Budget" value="$1.2M" trend="8% under budget" icon={<MonetizationOnIcon />} color="green" />
        <KpiWidget title="Average Velocity" value="68 pts" trend="+12% vs last sprint" icon={<TrendingUpIcon />} color="purple" />
        <KpiWidget title="Critical Risks" value="3" trend="-2 since last week" icon={<AssignmentLateIcon />} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col h-[350px]">
          <h3 className="text-lg font-semibold text-white mb-6">Team Velocity Trend</h3>
          <div className="flex-1">
            <Line data={velocityData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col h-[350px]">
          <h3 className="text-lg font-semibold text-white mb-6">Weekly Attendance Spread</h3>
          <div className="flex-1">
            <Bar data={attendanceData} options={barOptions} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Pending Managerial Actions</h3>
          <div className="space-y-3">
            <ActionItem title="Leave Request: Aarav Sharma" desc="Requests 3 days for medical leave." time="2 hours ago" type="leave" />
            <ActionItem title="Expense Approval: Team Offsite" desc="$450 for team building lunch." time="5 hours ago" type="finance" />
            <ActionItem title="Promotion Review: Sneha Patel" desc="HR requires your final sign-off." time="Yesterday" type="hr" />
          </div>
        </div>
        
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 bg-gradient-to-br from-indigo-900/40 to-blue-900/40">
          <h3 className="text-lg font-semibold text-white mb-4">Surya AI Insights</h3>
          <ul className="space-y-4 text-sm text-slate-300">
            <li className="flex items-start">
              <span className="text-blue-400 mr-2 mt-0.5">✦</span>
              Team "Alpha" is operating 15% above expected velocity. Consider recognizing their effort.
            </li>
            <li className="flex items-start">
              <span className="text-red-400 mr-2 mt-0.5">✦</span>
              "Surya OS Beta" project has a high risk of delay due to 3 pending QA approvals.
            </li>
            <li className="flex items-start">
              <span className="text-yellow-400 mr-2 mt-0.5">✦</span>
              Department budget burn rate is optimal, leaving $40k surplus for Q3.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function KpiWidget({ title, value, trend, icon, color }) {
  const colors = {
    blue: 'text-blue-400 bg-blue-500/20 border-blue-500/30 glow-blue',
    green: 'text-green-400 bg-green-500/20 border-green-500/30 glow-green',
    purple: 'text-purple-400 bg-purple-500/20 border-purple-500/30 glow-purple',
    red: 'text-red-400 bg-red-500/20 border-red-500/30 glow-red'
  };

  return (
    <motion.div whileHover={{ y: -5 }} className="glass-panel p-6 rounded-xl border border-slate-700/50 relative overflow-hidden">
      <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl pointer-events-none ${colors[color].split(' ')[1]}`}></div>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${colors[color].split(' ').slice(0,2).join(' ')}`}>
          {icon}
        </div>
        <span className="text-xs font-medium text-slate-400 bg-slate-800 px-2 py-1 rounded-full">{trend}</span>
      </div>
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </motion.div>
  );
}

function ActionItem({ title, desc, time, type }) {
  return (
    <div className="flex justify-between items-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition-colors cursor-pointer">
      <div>
        <h4 className="font-bold text-slate-200 text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{desc}</p>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-xs text-slate-500">{time}</span>
        <div className="flex space-x-2">
          <button className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded text-xs font-bold hover:bg-green-500/30 transition-colors">Approve</button>
          <button className="px-3 py-1 bg-slate-700 text-slate-300 border border-slate-600 rounded text-xs font-bold hover:bg-slate-600 transition-colors">View</button>
        </div>
      </div>
    </div>
  );
}
