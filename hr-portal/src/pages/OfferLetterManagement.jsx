import React from 'react';
import { motion } from 'framer-motion';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SendIcon from '@mui/icons-material/Send';
import DescriptionIcon from '@mui/icons-material/Description';

export default function OfferLetterManagement() {
  const offers = [
    { candidate: 'David Kim', role: 'Product Manager', status: 'Pending Acceptance', date: 'Jul 15, 2026' },
    { candidate: 'Ravi Teja', role: 'Data Analyst', status: 'Accepted', date: 'Jul 12, 2026' },
    { candidate: 'Jessica Wong', role: 'UX Designer', status: 'Rejected', date: 'Jul 10, 2026' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Offer Letter Management</h1>
          <p className="text-slate-400">Generate, send, and track candidate offer letters and appointments.</p>
        </div>
        <button className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-lg shadow-purple-500/20 transition-colors">
          <DescriptionIcon className="mr-2" fontSize="small" /> Generate New Offer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl border border-blue-500/30 text-center">
           <p className="text-slate-400 text-sm mb-1">Offers Sent (MTD)</p>
           <p className="text-3xl font-bold text-blue-400">24</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-green-500/30 text-center">
           <p className="text-slate-400 text-sm mb-1">Accepted</p>
           <p className="text-3xl font-bold text-green-400">18</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-orange-500/30 text-center">
           <p className="text-slate-400 text-sm mb-1">Pending / Rejected</p>
           <p className="text-3xl font-bold text-orange-400">6</p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Candidate</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Date Sent</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((offer, i) => (
              <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{offer.candidate}</td>
                <td className="px-6 py-4">{offer.role}</td>
                <td className="px-6 py-4">{offer.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${offer.status === 'Accepted' ? 'bg-green-500/20 text-green-400' : offer.status === 'Rejected' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {offer.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-end space-x-2">
                  <button className="bg-slate-700 hover:bg-slate-600 text-white p-2 rounded transition-colors" title="View PDF">
                    <PictureAsPdfIcon fontSize="small" />
                  </button>
                  {offer.status === 'Pending Acceptance' && (
                    <button className="bg-blue-600/20 hover:bg-blue-500 border border-blue-500/30 text-blue-400 hover:text-white p-2 rounded transition-colors" title="Send Reminder">
                      <SendIcon fontSize="small" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
