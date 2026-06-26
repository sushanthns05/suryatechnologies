import React from 'react';
import { motion } from 'framer-motion';
import AnnouncementIcon from '@mui/icons-material/Announcement';
import EventIcon from '@mui/icons-material/Event';

export default function CompanyNews() {
  const newsItems = [
    {
      id: 1,
      title: "Surya OS Beta Launch Success!",
      category: "Product Announcement",
      date: "Today, 10:00 AM",
      content: "We are thrilled to announce that the Beta launch of Surya OS has exceeded all expectations. Over 10,000 internal devices have successfully migrated with zero critical failures.",
      image: "bg-gradient-to-r from-blue-600 to-indigo-600"
    },
    {
      id: 2,
      title: "Annual Global Townhall",
      category: "Corporate Event",
      date: "Yesterday",
      content: "Join our CEO, Sushanth N S, for the annual global townhall. We will be discussing the Q3 roadmap, our expansion into the European market, and new employee wellness benefits.",
      image: "bg-gradient-to-r from-purple-600 to-pink-600"
    },
    {
      id: 3,
      title: "New Remote Work Policy Update",
      category: "HR Notice",
      date: "3 days ago",
      content: "Please review the updated remote work policies available in the Learning Hub. These changes provide more flexibility for our global engineering teams.",
      image: "bg-gradient-to-r from-orange-500 to-red-500"
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Company News</h1>
        <p className="text-slate-400">Stay updated with the latest announcements across Surya Technologies.</p>
      </div>

      <div className="space-y-6">
        {newsItems.map((item, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={item.id} 
            className="glass-panel rounded-2xl overflow-hidden border border-slate-700/50 hover:border-slate-500/50 transition-colors"
          >
            <div className={`h-32 ${item.image} p-6 flex items-end relative overflow-hidden`}>
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <span className="bg-black/30 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/10">
                {item.category}
              </span>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-white">{item.title}</h2>
                <span className="flex items-center text-slate-400 text-sm">
                  <EventIcon fontSize="small" className="mr-1" />
                  {item.date}
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed">{item.content}</p>
              <div className="mt-6 pt-6 border-t border-slate-700/50 flex space-x-4">
                <button className="text-blue-400 font-medium hover:text-blue-300 transition-colors">Read Full Article</button>
                <button className="text-slate-400 font-medium hover:text-slate-300 transition-colors">Share</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
