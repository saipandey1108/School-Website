// src/App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Leadership from './components/Leadership';
import TeacherStaff from './components/TeacherStaff';
import CampusGallery from './components/CampusGallery';
import AdmissionForm from './components/AdmissionForm';
import Footer from './components/Footer';
import { FileText, PhoneCall, Sparkles } from 'lucide-react';
import { schoolInfo } from './data/schoolData';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        const scroll = (totalScroll / windowHeight) * 100;
        setScrollProgress(scroll);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleQuickScrollTo = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-400 selection:text-slate-950 font-sans antialiased relative">
      
      {/* Scroll Progress Bar at top */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header & Navigation */}
      <Navbar />

      {/* Main Single Page Content */}
      <main>
        {/* 1. Hero & About Section */}
        <HeroSection />

        {/* 2. Institutional Leadership & Governance */}
        <Leadership />

        {/* 3. Expert Faculty & Mentors */}
        <TeacherStaff />

        {/* 4. Categorized Campus Gallery & Infrastructure */}
        <CampusGallery />

        {/* 5. Online Controlled Admission Portal */}
        <AdmissionForm />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Action CTA for Mobile & Desktop */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 print:hidden">
        <button
          type="button"
          onClick={() => handleQuickScrollTo('admissions')}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-2xl shadow-amber-500/40 hover:scale-105 active:scale-95 transition-all duration-300 border border-amber-300"
          aria-label="Jump to Admission Portal"
        >
          <Sparkles className="w-4 h-4 text-slate-950 animate-pulse" />
          <span className="hidden sm:inline">Apply for 2026-27</span>
          <FileText className="w-4 h-4 text-slate-950" />
        </button>
      </div>

    </div>
  );
}
