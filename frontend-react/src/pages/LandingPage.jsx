import React from 'react';
import { 
  GraduationCap, 
  ArrowRight, 
  ShieldCheck, 
  Award, 
  FileCheck, 
  Compass, 
  Layers, 
  Sparkles
} from 'lucide-react';

export default function LandingPage({ onSelectRole, onEnterStudent, onEnterFaculty }) {
  const handleRoleSelect = (role) => {
    if (onSelectRole) {
      onSelectRole(role);
    }
    if (role === 'faculty') {
      onEnterFaculty?.();
    } else {
      onEnterStudent?.();
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/60 via-slate-50 to-white text-slate-900 overflow-hidden selection:bg-blue-100 selection:text-blue-900 transition-colors">
      {/* Background Engineering Blueprint Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* 1. TOP NAVBAR */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between border-b border-slate-200/80">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-700/25">
            <GraduationCap className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/70">
              Academic Portal
            </span>
            <h1 className="text-base font-black text-slate-900 tracking-tight leading-tight mt-1">
              AI-Guided Project Progress Tracking
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={() => handleRoleSelect('faculty')}
            className="text-xs font-bold text-slate-700 hover:text-slate-900 px-3.5 sm:px-4 py-2 rounded-xl bg-white/80 backdrop-blur-md border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
          >
            Faculty Portal
          </button>
          <button
            onClick={() => handleRoleSelect('student')}
            className="text-xs font-black text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 dark:hover:bg-blue-900/80 px-3.5 sm:px-4 py-2 rounded-xl border border-blue-200 dark:border-blue-800 transition-colors cursor-pointer"
          >
            Student Sign In
          </button>
        </div>
      </header>

      {/* 2. HERO WORKFLOW SECTION */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 py-12 sm:py-16 max-w-5xl mx-auto">
        {/* Department / Category Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200/90 dark:border-slate-800 shadow-2xs mb-6 sm:mb-8">
          <Compass className="w-4 h-4 text-blue-700 dark:text-blue-400" />
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wide">
            University Academic Project Management &amp; Evaluation Portal
          </span>
        </div>

        {/* Main Platform Title */}
        <h2 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15] max-w-4xl">
          AI-Guided Project <br className="hidden sm:inline" />
          <span className="text-blue-700 dark:text-blue-400">Progress Tracking</span> Platform
        </h2>

        {/* Elegant Sub-heading Badge */}
        <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-50/90 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900/60 text-xs sm:text-sm font-bold text-blue-900 dark:text-blue-300 shadow-2xs">
          <Sparkles className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
          <span>With Multi-Agent Architecture Planning &amp; Mentorship Assistance</span>
        </div>

        {/* Sub-Banner Title / Subtitle */}
        <div className="mt-3 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
          <span>Planning &amp; Mentorship Assistance</span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-blue-400" />
          <span className="text-blue-700 dark:text-blue-400">Viva Defense Ready</span>
        </div>

        {/* Description */}
        <p className="mt-6 text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          From Project Idea to Final Viva Defense. Transform raw problem formulations into modular architectures, 
          track bi-weekly sprint logs, and automatically verify university-compliant thesis manuscripts.
        </p>

        {/* Call to Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => handleRoleSelect('student')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-blue-700 hover:bg-blue-600 text-white font-black text-sm tracking-wide shadow-lg shadow-blue-700/25 hover:shadow-blue-700/35 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Enter Student Platform</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <button
            onClick={() => handleRoleSelect('faculty')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-black text-sm tracking-wide transition-all cursor-pointer shadow-2xs hover:-translate-y-0.5"
          >
            <ShieldCheck className="w-4 h-4 text-blue-700 dark:text-blue-400 stroke-[2.5]" />
            <span>Faculty Evaluation Login</span>
          </button>
        </div>

        {/* Feature Highlights / Pillar Badges */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl">
          <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-2xs">
            <Layers className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="text-xs font-bold">Role-Guarded Portals</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-2xs">
            <Award className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="text-xs font-bold">Standard Viva Rubric (/50)</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-2xs">
            <FileCheck className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="text-xs font-bold">Automated Manuscript Verification</span>
          </div>
        </div>
      </main>

      {/* 3. FOOTER */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 gap-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-blue-700 dark:text-blue-400" />
          <span className="text-slate-800 dark:text-slate-200 font-bold">Academic Capstone Portal</span>
          <span>•</span>
          <span>From Project Idea to Final Viva Defense</span>
        </div>
        <div className="text-slate-500 dark:text-slate-400">
          Standardized Departmental Review &amp; Mentorship System
        </div>
      </footer>
    </div>
  );
}
