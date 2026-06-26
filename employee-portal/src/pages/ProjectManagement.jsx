import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

export default function ProjectManagement() {
  const [columns, setColumns] = useState([
    {
      id: 'todo',
      title: 'To Do',
      tasks: [
        { id: 1, text: 'Design new landing page', priority: 'High' },
        { id: 2, text: 'Fix navigation bug on mobile', priority: 'Medium' }
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      tasks: [
        { id: 3, text: 'Integrate Firebase Auth for 2FA', priority: 'High' }
      ]
    },
    {
      id: 'review',
      title: 'Review',
      tasks: [
        { id: 4, text: 'Update privacy policy document', priority: 'Low' }
      ]
    },
    {
      id: 'done',
      title: 'Done',
      tasks: [
        { id: 5, text: 'Setup Vite project', priority: 'High' }
      ]
    }
  ]);

  const priorityColors = {
    High: 'bg-red-500/20 text-red-400 border-red-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Low: 'bg-green-500/20 text-green-400 border-green-500/30'
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col pb-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Project Management</h1>
        <p className="text-slate-400">Enterprise Kanban board for sprint tracking.</p>
      </div>

      <div className="flex-1 flex space-x-6 overflow-x-auto custom-scrollbar pb-4">
        {columns.map(col => (
          <div key={col.id} className="min-w-[300px] w-[300px] flex flex-col glass-panel rounded-xl border border-slate-700/50 max-h-full">
            <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/30 rounded-t-xl">
              <h3 className="font-bold text-white">{col.title}</h3>
              <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-xs font-bold">{col.tasks.length}</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {col.tasks.map(task => (
                <div key={task.id} className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 hover:border-slate-500 cursor-grab transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${priorityColors[task.priority]}`}>
                      {task.priority}
                    </span>
                    <DragIndicatorIcon fontSize="small" className="text-slate-500" />
                  </div>
                  <p className="text-sm text-slate-200">{task.text}</p>
                  <div className="mt-3 flex justify-between items-center border-t border-slate-700/50 pt-2">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-[10px] flex items-center justify-center text-white font-bold">
                      SN
                    </div>
                    <span className="text-xs text-slate-500">ST-{task.id}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-700/50">
              <button className="w-full py-2 flex items-center justify-center space-x-1 text-slate-400 hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium">
                <AddIcon fontSize="small" /> <span>Add Task</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
