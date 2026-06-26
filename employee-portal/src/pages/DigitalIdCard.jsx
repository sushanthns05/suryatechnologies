import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import VerifiedIcon from '@mui/icons-material/Verified';

export default function DigitalIdCard() {
  const { currentUser } = useAuth();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] pb-20">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Digital ID Badge</h1>
        <p className="text-slate-400">Present this badge at security checkpoints or access gates.</p>
      </div>

      <motion.div 
        whileHover={{ rotateY: 15, rotateX: 5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ perspective: 1000 }}
        className="relative group cursor-pointer"
      >
        {/* Glow effect behind card */}
        <div className="absolute inset-0 bg-blue-500/20 rounded-3xl blur-2xl group-hover:bg-blue-500/40 transition-colors"></div>
        
        {/* The Card */}
        <div className="relative w-80 h-[500px] glass-panel rounded-3xl border border-slate-600 shadow-2xl overflow-hidden bg-gradient-to-b from-slate-800 to-[#0b1120]">
          
          {/* Header Strip */}
          <div className="h-24 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center relative">
            <div className="absolute top-2 w-16 h-2 bg-black/20 rounded-full"></div> {/* Lanyard hole simulation */}
            <h2 className="text-2xl font-bold text-white tracking-widest uppercase">Surya Tech</h2>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col items-center mt-[-40px]">
            <div className="w-32 h-32 rounded-full border-4 border-[#0b1120] bg-slate-700 flex items-center justify-center overflow-hidden shadow-lg relative">
              <div className="text-5xl font-bold text-slate-400 uppercase">
                {currentUser?.displayName?.charAt(0) || 'S'}
              </div>
              <VerifiedIcon className="absolute bottom-1 right-1 text-blue-500 bg-[#0b1120] rounded-full" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mt-4">{currentUser?.displayName || 'Employee'}</h3>
            <p className="text-blue-400 font-medium tracking-wider text-sm mt-1 uppercase">Software Engineer</p>
          </div>

          {/* Details */}
          <div className="px-8 mt-6 space-y-3">
            <div className="flex justify-between border-b border-slate-700/50 pb-2">
              <span className="text-xs text-slate-500 uppercase tracking-wider">Employee ID</span>
              <span className="text-sm font-mono text-slate-300">{currentUser?.employeeId || 'ST-10042'}</span>
            </div>
            <div className="flex justify-between border-b border-slate-700/50 pb-2">
              <span className="text-xs text-slate-500 uppercase tracking-wider">Department</span>
              <span className="text-sm text-slate-300">Engineering</span>
            </div>
            <div className="flex justify-between border-b border-slate-700/50 pb-2">
              <span className="text-xs text-slate-500 uppercase tracking-wider">Clearance</span>
              <span className="text-sm font-bold text-green-400">Level 4</span>
            </div>
          </div>

          {/* QR Code */}
          <div className="absolute bottom-6 w-full flex justify-center">
            <div className="bg-white p-2 rounded-lg">
              <QrCode2Icon style={{ fontSize: 80, color: 'black' }} />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-12 flex space-x-4">
        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium">Download PDF</button>
        <button className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-medium border border-slate-700">Add to Apple Wallet</button>
      </div>
    </motion.div>
  );
}
