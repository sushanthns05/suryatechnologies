import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/themes/prism-tomorrow.css';

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SendIcon from '@mui/icons-material/Send';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WarningIcon from '@mui/icons-material/Warning';

export default function CodingAssessment() {
  const navigate = useNavigate();
  const [code, setCode] = useState(`#include <iostream>
#include <vector>

using namespace std;

// Problem: Given an array of integers, return the maximum subarray sum (Kadane's Algorithm).
int maxSubArray(vector<int>& nums) {
    // Write your code here
    
    return 0;
}

int main() {
    // You can write local tests here
    return 0;
}
`);
  const [timeLeft, setTimeLeft] = useState(10800); // 3 hours in seconds
  const [isCompiling, setIsCompiling] = useState(false);
  const [output, setOutput] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleRunCode = () => {
    setIsCompiling(true);
    setOutput(null);
    setTimeout(() => {
      // Simulate evaluation
      const hasLogic = code.includes('for') || code.includes('while') || code.includes('max');
      if (hasLogic) {
        setOutput({
          success: true,
          message: 'Compilation Successful.\n\nSample Test Cases:\nTest 1 (nums=[-2,1,-3,4,-1,2,1,-5,4]): Passed\nTest 2 (nums=[1]): Passed\nTest 3 (nums=[5,4,-1,7,8]): Passed\n\nHidden Test Cases:\n[5/5] Passed.\n\nMemory: 14.2 MB\nRuntime: 12ms'
        });
      } else {
        setOutput({
          success: false,
          message: 'Compilation Successful.\n\nSample Test Cases:\nTest 1 (nums=[-2,1,-3,4,-1,2,1,-5,4]): Failed (Output: 0, Expected: 6)\nTest 2 (nums=[1]): Failed (Output: 0, Expected: 1)\n\nMemory: 14.1 MB\nRuntime: 8ms'
        });
      }
      setIsCompiling(false);
    }, 2000);
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    setTimeout(() => {
      navigate('/');
    }, 4000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4 text-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-panel p-12 rounded-3xl border border-green-500/30">
          <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Assessment Submitted</h1>
          <p className="text-slate-400">Your code has been uploaded to STAS for evaluation.<br/>Redirecting to dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#0b1120] flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-slate-700/50 bg-[#0f172a] flex items-center justify-between px-6 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
             <span className="text-white font-bold text-xs tracking-wider">ST</span>
          </div>
          <span className="text-white font-bold tracking-tight border-l border-slate-700 pl-4">Online Assessment</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-yellow-400 font-mono font-bold bg-yellow-400/10 px-4 py-1.5 rounded-lg border border-yellow-400/20">
            <AccessTimeIcon fontSize="small" />
            <span>{formatTime(timeLeft)}</span>
          </div>
          
          <div className="flex space-x-3">
             <button onClick={handleRunCode} disabled={isCompiling} className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-1.5 px-4 rounded-lg flex items-center transition-colors">
               {isCompiling ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span> : <PlayArrowIcon fontSize="small" className="mr-1" />}
               Run Code
             </button>
             <button onClick={handleSubmit} className="bg-green-600 hover:bg-green-500 text-white font-bold py-1.5 px-4 rounded-lg flex items-center transition-colors shadow-lg shadow-green-500/20">
               <SendIcon fontSize="small" className="mr-1" />
               Submit Test
             </button>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Problem Description */}
        <div className="w-1/3 border-r border-slate-700/50 bg-[#0f172a]/50 p-6 overflow-y-auto custom-scrollbar">
           <h2 className="text-xl font-bold text-white mb-4">Problem 1: Maximum Subarray</h2>
           <div className="flex space-x-2 mb-6 text-xs font-bold">
             <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded">Medium</span>
             <span className="px-2 py-1 bg-slate-700 text-slate-300 rounded">Dynamic Programming</span>
           </div>
           
           <div className="text-slate-300 space-y-4 text-sm leading-relaxed">
             <p>Given an integer array <code>nums</code>, find the subarray with the largest sum, and return its sum.</p>
             <p>A subarray is a contiguous non-empty sequence of elements within an array.</p>
             
             <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
               <p className="font-bold text-white mb-1">Example 1:</p>
               <p className="font-mono text-xs">Input: nums = [-2,1,-3,4,-1,2,1,-5,4]</p>
               <p className="font-mono text-xs">Output: 6</p>
               <p className="text-xs text-slate-400 mt-1">Explanation: The subarray [4,-1,2,1] has the largest sum 6.</p>
             </div>

             <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
               <p className="font-bold text-white mb-1">Constraints:</p>
               <ul className="list-disc pl-4 font-mono text-xs text-slate-400 space-y-1">
                 <li>1 &lt;= nums.length &lt;= 10^5</li>
                 <li>-10^4 &lt;= nums[i] &lt;= 10^4</li>
                 <li>O(n) time complexity required.</li>
               </ul>
             </div>
           </div>
        </div>

        {/* Editor & Console */}
        <div className="w-2/3 flex flex-col">
          {/* Editor */}
          <div className="flex-1 overflow-y-auto bg-[#1e1e1e] relative">
            <div className="absolute top-0 left-0 w-full p-2 bg-slate-900 border-b border-slate-800 flex justify-between items-center text-xs text-slate-400">
              <span>main.cpp</span>
              <span>C++ (GCC 11)</span>
            </div>
            <div className="pt-10 h-full">
              <Editor
                value={code}
                onValueChange={code => setCode(code)}
                highlight={code => Prism.highlight(code, Prism.languages.cpp, 'cpp')}
                padding={15}
                style={{
                  fontFamily: '"Fira Code", "JetBrains Mono", monospace',
                  fontSize: 14,
                  minHeight: '100%',
                  color: '#d4d4d4'
                }}
                className="custom-scrollbar"
              />
            </div>
          </div>

          {/* Console Output */}
          <div className="h-64 border-t border-slate-700/50 bg-[#0f172a] flex flex-col">
            <div className="p-2 bg-slate-900 border-b border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
              Evaluation Console
            </div>
            <div className="p-4 flex-1 overflow-y-auto font-mono text-sm custom-scrollbar">
              {!output && !isCompiling && (
                <div className="text-slate-500 italic flex items-center">
                  <WarningIcon fontSize="small" className="mr-2" />
                  Run code to see evaluation results against hidden test cases.
                </div>
              )}
              {isCompiling && (
                <div className="text-blue-400 animate-pulse">
                  Compiling and evaluating test cases...
                </div>
              )}
              {output && (
                <div className={`whitespace-pre-line ${output.success ? 'text-green-400' : 'text-red-400'}`}>
                  {output.message}
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
