import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler 
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import CampaignIcon from '@mui/icons-material/Campaign';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import WhatshotIcon from '@mui/icons-material/Whatshot';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function EmployeeDashboard() {
  const { currentUser } = useAuth();

  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Performance Score',
        data: [75, 82, 80, 89, 94, 91],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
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

  return (
    <div className="space-y-6 pb-20">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-wide">Welcome back, {currentUser?.displayName}</h1>
          <p className="text-slate-400 mt-1">Here is your daily enterprise overview.</p>
        </div>
        <div className="bg-blue-600/20 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg flex items-center space-x-2">
          <WhatshotIcon fontSize="small" />
          <span className="font-semibold text-sm">Attendance Streak: 14 Days</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Attendance" value="98%" subtitle="This Month" color="text-green-400" />
        <StatCard title="Leave Balance" value="12 Days" subtitle="Remaining" color="text-blue-400" />
        <StatCard title="Active Projects" value="3" subtitle="2 on track, 1 at risk" color="text-orange-400" />
        <StatCard title="Performance" value="91/100" subtitle="Top 10% in department" color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Productivity Trend</h3>
            <button className="text-sm text-blue-400 hover:text-blue-300">Detailed Report</button>
          </div>
          <div className="flex-1 min-h-[250px]">
            <Line data={performanceData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 flex flex-col space-y-6">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <CampaignIcon className="text-orange-400" />
              <h3 className="text-lg font-semibold text-white">Company News</h3>
            </div>
            <div className="space-y-3">
              <NewsItem title="Surya OS Beta Launch" date="2 hours ago" isNew />
              <NewsItem title="Q2 Townhall Summary" date="Yesterday" />
              <NewsItem title="New Health Benefits" date="3 days ago" />
            </div>
          </div>

          <div className="border-t border-slate-700/50 pt-6">
            <div className="flex items-center space-x-2 mb-4">
              <SchoolIcon className="text-purple-400" />
              <h3 className="text-lg font-semibold text-white">Upcoming Training</h3>
            </div>
            <div className="space-y-3">
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                <p className="text-sm font-medium text-white">Advanced Cybersecurity</p>
                <div className="w-full bg-slate-700 rounded-full h-1.5 mt-2">
                  <div className="bg-purple-500 h-1.5 rounded-full w-[45%]"></div>
                </div>
                <p className="text-xs text-slate-400 mt-2">Due in 3 days • 45% Complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50">
          <div className="flex items-center space-x-2 mb-4">
            <AssignmentTurnedInIcon className="text-green-400" />
            <h3 className="text-lg font-semibold text-white">My Priorities</h3>
          </div>
          <div className="space-y-2">
            <TaskItem text="Review PR for Auth Module" priority="High" />
            <TaskItem text="Update Security Documentation" priority="Medium" />
            <TaskItem text="Weekly Sync with Design Team" priority="Low" />
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-slate-700/50 bg-gradient-to-br from-blue-900/40 to-purple-900/40 border-purple-500/30">
          <h3 className="text-lg font-semibold text-white mb-2">Unlock Your Potential</h3>
          <p className="text-sm text-slate-300 mb-4">You are just 2 courses away from earning the "Senior Developer" badge!</p>
          <button className="bg-white text-blue-900 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-slate-200 transition-colors">
            Go to Gamification Hub
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, color }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-6 rounded-xl border border-slate-700/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 relative overflow-hidden"
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
      <p className="text-slate-500 text-xs mt-2">{subtitle}</p>
    </motion.div>
  );
}

function NewsItem({ title, date, isNew }) {
  return (
    <div className="flex justify-between items-start cursor-pointer hover:bg-slate-800/50 p-2 rounded transition-colors -mx-2">
      <div>
        <p className="text-sm font-medium text-slate-200">{title}</p>
        <p className="text-xs text-slate-500">{date}</p>
      </div>
      {isNew && <span className="bg-red-500/20 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">New</span>}
    </div>
  );
}

function TaskItem({ text, priority }) {
  const colors = {
    High: 'text-red-400 border-red-500/30 bg-red-500/10',
    Medium: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10',
    Low: 'text-green-400 border-green-500/30 bg-green-500/10',
  };
  return (
    <div className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
      <div className="flex items-center space-x-3">
        <input type="checkbox" className="rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-800" />
        <span className="text-sm text-slate-200">{text}</span>
      </div>
      <span className={`text-xs px-2 py-1 rounded border ${colors[priority]}`}>{priority}</span>
    </div>
  );
}
