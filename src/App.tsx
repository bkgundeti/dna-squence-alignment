import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import SequenceInput from './components/dashboard/SequenceInput';
import Controls from './components/dashboard/Controls';
import DPMatrix from './components/matrix/DPMatrix';
import AlignmentResult from './components/alignment/AlignmentResult';
import ClinicalReport from './components/alignment/ClinicalReport';
import Statistics from './components/dashboard/Statistics';
import EducationalPanel from './components/dashboard/EducationalPanel';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Github, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const { result, runAlignment } = useStore();

  // Initial alignment
  useEffect(() => {
    runAlignment();
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 font-sans">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-slate-950/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                SEQALIGN
              </h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">DNA Simulator</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Documentation</a>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Research</a>
            <div className="h-4 w-[1px] bg-white/10" />
            <button className="flex items-center gap-2 text-sm font-medium bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 transition-all">
              <Info size={16} className="text-blue-400" />
              <span>v1.0.4-beta</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8 space-y-8 pb-20">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column: Config and Matrix */}
          <div className="xl:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SequenceInput />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <Controls />
              <div className="h-[600px]">
                <DPMatrix />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Educational and Results */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <EducationalPanel />
            </motion.div>
            
            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  <AlignmentResult />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-8"
        >
          <Statistics />
          <ClinicalReport />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-10 mt-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 BioInformatics Lab. All rights reserved. Professional Grade Simulator.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <Github size={18} /> Source
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <ExternalLink size={18} /> BioJS
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
