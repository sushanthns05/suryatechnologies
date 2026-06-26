import React from 'react';
import { motion } from 'framer-motion';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function DocumentCenter() {
  const documents = [
    { name: 'Employee Handbook 2026.pdf', size: '4.2 MB', category: 'Policy', date: 'Jan 01, 2026' },
    { name: 'Arjun_Patel_Contract.pdf', size: '1.1 MB', category: 'Contracts', date: 'Mar 15, 2019' },
    { name: 'Q2_Compliance_Report.pdf', size: '2.8 MB', category: 'Reports', date: 'Jul 01, 2026' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Document Center</h1>
          <p className="text-slate-400">Secure vault for all employee contracts, resumes, and HR policies.</p>
        </div>
        <button className="bg-slate-800 border border-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg flex items-center transition-colors">
          <CloudUploadIcon className="mr-2" fontSize="small" /> Upload Document
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
         <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-colors cursor-pointer text-center">
            <h3 className="font-bold text-white mb-1">Contracts</h3>
            <p className="text-sm text-slate-400">452 Files</p>
         </div>
         <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-colors cursor-pointer text-center">
            <h3 className="font-bold text-white mb-1">Policies</h3>
            <p className="text-sm text-slate-400">14 Files</p>
         </div>
         <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-green-500/50 transition-colors cursor-pointer text-center">
            <h3 className="font-bold text-white mb-1">Resumes</h3>
            <p className="text-sm text-slate-400">1,204 Files</p>
         </div>
         <div className="glass-panel p-6 rounded-2xl border border-slate-700/50 hover:border-orange-500/50 transition-colors cursor-pointer text-center">
            <h3 className="font-bold text-white mb-1">Certificates</h3>
            <p className="text-sm text-slate-400">89 Files</p>
         </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl border border-slate-700/50">
        <h2 className="text-xl font-bold text-white mb-6">Recent Documents</h2>
        <div className="space-y-4">
          {documents.map((doc, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50 hover:bg-slate-800/80 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <PictureAsPdfIcon className="text-red-400" fontSize="large" />
                <div>
                  <h3 className="font-bold text-white">{doc.name}</h3>
                  <p className="text-xs text-slate-400">{doc.size} • Uploaded {doc.date}</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded text-xs font-bold bg-slate-700 text-slate-300">
                {doc.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
