// src/components/HeroSection.jsx
import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  ShieldCheck, 
  BookOpen, 
  Award, 
  Users, 
  Globe, 
  GraduationCap, 
  Heart, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

const iconMap = {
  Users: Users,
  Award: Award,
  MapPin: Globe,
  GraduationCap: GraduationCap,
  Globe: Globe,
  Activity: Award,
  BookOpen: BookOpen,
  ShieldCheck: ShieldCheck,
  Sparkles: Sparkles,
  Heart: Heart
};

export default function HeroSection() {
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative bg-slate-950 text-white overflow-hidden pt-6 pb-20 lg:pt-12 lg:pb-28">
      {/* Background Decorative Gradients & Grid Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600 rounded-full blur-[128px]" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-amber-500 rounded-full blur-[128px]" />
        <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-indigo-700 rounded-full blur-[128px]" />
      </div>

      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action Callouts */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-800 shadow-md">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                {schoolInfo.affiliation}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                Inspiring Intellect. <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
                  Shaping Tomorrow's
                </span> <br />
                Global Leaders.
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Welcome to <span className="font-semibold text-white">{schoolInfo.name}</span>. 
                We combine rigorous academic mastery, next-generation AI/STEM labs, Olympic athletic training, 
                and compassionate values to nurture visionary thinkers.
              </p>
            </div>

            {/* Key Value Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm text-slate-300">
              <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% University Acceptance</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>1:15 Faculty-Student Ratio</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Holistic Sports & Fine Arts</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#admissions"
                onClick={(e) => handleScrollTo(e, 'admissions')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all group"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-5 h-5 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#gallery"
                onClick={(e) => handleScrollTo(e, 'gallery')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-semibold text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-all shadow-lg hover:shadow-slate-900/50"
              >
                <span>Explore Campus Life</span>
                <Globe className="w-4 h-4 text-amber-400" />
              </a>
            </div>

            {/* Accreditation / Affiliation strip */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-xs text-slate-400">
              <span className="font-medium tracking-wider uppercase text-slate-500">Accreditations & Honors:</span>
              <div className="flex items-center gap-6 font-semibold text-slate-300">
                <span className="hover:text-amber-400 transition-colors">CBSE Affiliated</span>
                <span>•</span>
                <span className="hover:text-amber-400 transition-colors">IB World Candidate</span>
                <span>•</span>
                <span className="hover:text-amber-400 transition-colors">Green Campus Certified</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glow Border Box */}
              <div className="relative rounded-3xl p-2 bg-gradient-to-b from-slate-700 via-slate-800 to-amber-500/30 shadow-2xl shadow-black/60">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[4/4.5] bg-slate-900">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                    alt="Students collaborating happily in Aura Horizon Academy modern campus"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  {/* Subtle Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Badge on Image */}
                  <div className="absolute top-4 right-4 bg-slate-950/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700 shadow-xl flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-400" />
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Ranked #1</div>
                      <div className="text-xs font-bold text-white">Excellence in STEM 2025</div>
                    </div>
                  </div>

                  {/* Bottom Caption on Image */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-700/80">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-amber-400">Academic Year 2026 - 2027</p>
                        <h4 className="text-sm font-bold text-white">Applications Now Being Reviewed</h4>
                      </div>
                      <a
                        href="#admissions"
                        onClick={(e) => handleScrollTo(e, 'admissions')}
                        className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shrink-0"
                      >
                        Enroll Today
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Card (Left Bottom) */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-slate-900/95 backdrop-blur-lg border border-slate-700 p-4 rounded-2xl shadow-xl shadow-black/40 flex items-center gap-3.5 animate-bounce-slow">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
                  <GraduationCap className="w-6 h-6 text-slate-950" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white leading-none">99.8%</div>
                  <div className="text-xs text-slate-300 font-medium">Distinction Rate</div>
                </div>
              </div>

              {/* Floating Stat Card (Top Left) */}
              <div className="hidden sm:flex absolute -top-4 -left-6 bg-slate-900/95 backdrop-blur-lg border border-slate-700 p-3.5 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white leading-none">2,500+</div>
                  <div className="text-[11px] text-slate-400 font-medium">Proud Students</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Dynamic Key Statistics Grid Bar */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {schoolInfo.stats.map((stat, idx) => {
              const IconComponent = iconMap[stat.icon] || Award;
              return (
                <div 
                  key={idx}
                  className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 p-4 rounded-2xl text-center transition-all hover:scale-[1.03] group shadow-md"
                >
                  <div className="w-10 h-10 mx-auto mb-2.5 rounded-xl bg-slate-800 flex items-center justify-center group-hover:bg-amber-400/20 transition-colors">
                    <IconComponent className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium mt-1">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Anchor Divider: Core Values */}
        <div id="about" className="mt-20 pt-16 border-t border-slate-800/80">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Our Foundational Pillars
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
              Four Core Values Guiding Every Scholar
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Rooted in educational tradition and propelled by futuristic innovation, our principles ensure comprehensive intellectual, moral, and emotional growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolInfo.coreValues.map((val, idx) => {
              const IconComponent = iconMap[val.icon] || BookOpen;
              return (
                <div
                  key={idx}
                  className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/40 p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-4 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
                    <IconComponent className="w-6 h-6 text-amber-400 group-hover:text-slate-950 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {val.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
