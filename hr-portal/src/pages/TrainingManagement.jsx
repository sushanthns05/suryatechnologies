import React from 'react';
import { motion } from 'framer-motion';
import CastForEducationIcon from '@mui/icons-material/CastForEducation';

export default function TrainingManagement() {
  const courses = [
    { title: 'Advanced React Patterns', category: 'Engineering', enrolled: 120, completion: '85%' },
    { title: 'Enterprise Sales Strategy', category: 'Sales', enrolled: 85, completion: '92%' },
    { title: 'Diversity & Inclusion 2026', category: 'Compliance', enrolled: 12450, completion: '99%' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Training & L&D</h1>
          <p className="text-slate-400">Manage employee skill development, certifications, and compliance courses.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-lg shadow-blue-500/20 transition-colors">
          <CastForEducationIcon className="mr-2" fontSize="small" /> Create Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-colors">
            <span className="px-2 py-1 bg-slate-800 rounded text-xs font-bold text-slate-300 mb-4 inline-block">{course.category}</span>
            <h3 className="text-xl font-bold text-white mb-4">{course.title}</h3>
            
            <div className="flex justify-between text-sm text-slate-400 mb-2">
              <span>Enrolled: {course.enrolled}</span>
              <span className="text-blue-400 font-bold">{course.completion} Completed</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="h-2 rounded-full bg-blue-500" style={{ width: course.completion }}></div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
