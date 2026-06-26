import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

export default function OfferAcceptance() {
  const navigate = useNavigate();
  const [isAccepted, setIsAccepted] = useState(false);
  const [isRejected, setIsRejected] = useState(false);

  if (isAccepted) {
    return (
      <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel p-12 rounded-3xl border border-green-500/30 max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon fontSize="large" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Offer Accepted!</h1>
          <p className="text-slate-400 mb-8">Welcome to Surya Technologies, John. Our onboarding team will contact you shortly with next steps.</p>
          
          <div className="text-left space-y-4 mb-8">
            <h3 className="font-bold text-white mb-2">Required Documents</h3>
            <div className="p-4 border border-dashed border-slate-600 rounded-xl bg-slate-800/50 flex justify-between items-center cursor-pointer hover:bg-slate-800 transition-colors">
              <span className="text-sm text-slate-300">Govt ID Proof</span>
              <CloudUploadIcon className="text-slate-500" />
            </div>
            <div className="p-4 border border-dashed border-slate-600 rounded-xl bg-slate-800/50 flex justify-between items-center cursor-pointer hover:bg-slate-800 transition-colors">
              <span className="text-sm text-slate-300">Previous Relieving Letter</span>
              <CloudUploadIcon className="text-slate-500" />
            </div>
          </div>

          <button onClick={() => navigate('/')} className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 px-6 rounded-lg transition-colors border border-slate-600">
            Return to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1120] p-8 text-slate-300 font-sans">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/')} className="text-blue-400 hover:text-blue-300 text-sm font-bold mb-6 flex items-center">
          &larr; Back to Dashboard
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8 md:p-12 rounded-3xl border border-slate-700/50">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Employment Offer</h1>
              <p className="text-slate-400">Surya Technologies - Software Development Engineer 2</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
               <span className="text-white font-bold text-xl tracking-wider">ST</span>
            </div>
          </div>

          <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-700 mb-8 flex items-center justify-between">
             <div className="flex items-center space-x-4">
               <PictureAsPdfIcon className="text-red-400 text-4xl" />
               <div>
                 <p className="font-bold text-white">Offer_Letter_JohnSmith.pdf</p>
                 <p className="text-sm text-slate-400">Please read carefully before accepting.</p>
               </div>
             </div>
             <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-lg transition-colors shadow-lg shadow-blue-500/20">
               Download PDF
             </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
               <p className="text-xs text-slate-400 mb-1">Role</p>
               <p className="font-bold text-white text-sm">SDE-2</p>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
               <p className="text-xs text-slate-400 mb-1">Department</p>
               <p className="font-bold text-white text-sm">Engineering</p>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
               <p className="text-xs text-slate-400 mb-1">Compensation</p>
               <p className="font-bold text-white text-sm">₹45,00,000 / yr</p>
             </div>
             <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center">
               <p className="text-xs text-slate-400 mb-1">Joining Date</p>
               <p className="font-bold text-white text-sm">Aug 1, 2026</p>
             </div>
          </div>

          <div className="border-t border-slate-700 pt-8 flex justify-end space-x-4">
             <button onClick={() => setIsRejected(true)} className="bg-red-500/10 hover:bg-red-500 border border-red-500/30 text-red-400 hover:text-white font-bold py-3 px-8 rounded-xl transition-colors flex items-center">
               <CancelIcon className="mr-2" /> Decline Offer
             </button>
             <button onClick={() => setIsAccepted(true)} className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-lg shadow-green-500/20 flex items-center">
               <CheckCircleIcon className="mr-2" /> Accept Offer
             </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
