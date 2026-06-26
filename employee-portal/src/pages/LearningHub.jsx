import React from 'react';
import { motion } from 'framer-motion';
import PlayCircleOutlinedIcon from '@mui/icons-material/PlayCircleOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LockIcon from '@mui/icons-material/Lock';

export default function LearningHub() {
  const courses = [
    { title: "Advanced React Patterns", duration: "4 hours", status: "completed", image: "bg-blue-600/30" },
    { title: "Enterprise Cloud Architecture", duration: "6 hours", status: "in-progress", progress: 65, image: "bg-purple-600/30" },
    { title: "AI Integration in Microservices", duration: "8 hours", status: "locked", image: "bg-slate-700/50" },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Learning Hub</h1>
        <p className="text-slate-400">Expand your skills with Surya Technologies enterprise training.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course, i) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={i} 
            className="glass-panel rounded-2xl overflow-hidden border border-slate-700/50"
          >
            <div className={`h-40 ${course.image} flex items-center justify-center relative`}>
              {course.status === 'completed' && <CheckCircleIcon className="text-green-400 absolute top-4 right-4" fontSize="large" />}
              {course.status === 'in-progress' && <PlayCircleOutlinedIcon className="text-white opacity-70 hover:opacity-100 cursor-pointer transition-opacity" style={{ fontSize: 64 }} />}
              {course.status === 'locked' && <LockIcon className="text-slate-400" fontSize="large" />}
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
              <p className="text-sm text-slate-400 mb-6">{course.duration} • Interactive Course</p>
              
              {course.status === 'completed' && (
                <button className="w-full py-2 bg-slate-800 text-white rounded-lg font-medium border border-slate-700">Review Material</button>
              )}
              {course.status === 'in-progress' && (
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 mb-4">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                  </div>
                  <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">Continue</button>
                </div>
              )}
              {course.status === 'locked' && (
                <button disabled className="w-full py-2 bg-slate-800/50 text-slate-500 rounded-lg font-medium border border-slate-700/50 cursor-not-allowed">Prerequisite Required</button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
