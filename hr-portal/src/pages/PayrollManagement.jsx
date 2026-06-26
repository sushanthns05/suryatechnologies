import React from 'react';
import { motion } from 'framer-motion';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

export default function PayrollManagement() {
  const payrolls = [
    { empId: 'ST-1001', name: 'Arjun Patel', basic: '$10,000', hra: '$4,000', bonus: '$2,000', deductions: '$1,500', net: '$14,500' },
    { empId: 'ST-3044', name: 'Priya Desai', basic: '$15,000', hra: '$6,000', bonus: '$5,000', deductions: '$2,800', net: '$23,200' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Payroll & Compensation</h1>
          <p className="text-slate-400">Generate salary slips and manage allowances, bonuses, and tax deductions.</p>
        </div>
        <button className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-4 rounded-lg flex items-center shadow-lg shadow-purple-500/20 transition-colors">
          <AccountBalanceIcon className="mr-2" fontSize="small" /> Process Payroll
        </button>
      </div>

      <div className="glass-panel rounded-2xl border border-slate-700/50 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-400">
          <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
            <tr>
              <th className="px-6 py-4">Employee</th>
              <th className="px-6 py-4">Basic Salary</th>
              <th className="px-6 py-4">HRA</th>
              <th className="px-6 py-4">Bonus</th>
              <th className="px-6 py-4">Deductions</th>
              <th className="px-6 py-4 font-bold text-white">Net Salary</th>
              <th className="px-6 py-4 text-right">Payslip</th>
            </tr>
          </thead>
          <tbody>
            {payrolls.map((pr) => (
              <tr key={pr.empId} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-white">{pr.name}</div>
                  <div className="text-xs text-slate-500 font-mono">{pr.empId}</div>
                </td>
                <td className="px-6 py-4">{pr.basic}</td>
                <td className="px-6 py-4">{pr.hra}</td>
                <td className="px-6 py-4 text-green-400">{pr.bonus}</td>
                <td className="px-6 py-4 text-red-400">{pr.deductions}</td>
                <td className="px-6 py-4 font-bold text-white text-lg">{pr.net}</td>
                <td className="px-6 py-4 flex justify-end">
                  <button className="text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 px-3 py-1.5 rounded-lg flex items-center">
                    <ReceiptIcon fontSize="small" className="mr-1" /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
