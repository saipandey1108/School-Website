// src/components/Leadership.jsx
import React, { useState } from 'react';
import { 
  Quote, 
  Mail, 
  Award, 
  BookOpen, 
  ExternalLink, 
  X, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { leadershipData } from '../data/schoolData';

export default function Leadership() {
  const [selectedLeader, setSelectedLeader] = useState(null);

  return (
    <section id="leadership" className="py-20 bg-slate-900 text-white relative">
      {/* Background Accent */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-blue-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-500 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Visionary Governance
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Institutional Leadership & Mentorship
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Our governing body brings decades of distinguished educational stewardship, global pedagogical research, and ethical guidance to Aura Horizon Academy.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leadershipData.map((leader) => (
            <div
              key={leader.id}
              className="bg-slate-950/80 rounded-3xl border border-slate-800/90 overflow-hidden flex flex-col hover:border-amber-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/5 group"
            >
              {/* Profile Image & Role Header */}
              <div className="relative aspect-[4/3.8] overflow-hidden bg-slate-900">
                <img
                  src={leader.image}
                  alt={`${leader.name} - ${leader.role}`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                
                {/* Designation Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="inline-block px-3 py-1 bg-amber-400/90 text-slate-950 font-bold text-xs rounded-lg shadow">
                    {leader.role.split('&')[0]}
                  </span>
                </div>
              </div>

              {/* Profile Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {leader.name}
                  </h3>
                  <p className="text-amber-400/90 text-xs font-semibold mt-0.5">
                    {leader.role}
                  </p>

                  {/* Qualifications & Experience */}
                  <div className="mt-3 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{leader.qualifications}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <BookOpen className="w-4 h-4 text-blue-400 shrink-0" />
                      <span>{leader.experience}</span>
                    </div>
                  </div>

                  {/* Quote Snippet */}
                  <div className="mt-4 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800/80 relative">
                    <Quote className="w-4 h-4 text-amber-400/50 absolute top-2 right-2" />
                    <p className="text-xs text-slate-300 italic line-clamp-3 leading-relaxed">
                      "{leader.quote}"
                    </p>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${leader.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-amber-300 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Contact Office</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedLeader(leader)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold transition-all hover:scale-[1.03]"
                  >
                    <span>Read Message</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Principal & Leadership Detailed Message Modal */}
        {selectedLeader && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={selectedLeader.image}
                  alt={selectedLeader.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-amber-400 shrink-0 shadow-lg"
                />
                <div>
                  <span className="px-2.5 py-1 rounded bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
                    {selectedLeader.role}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {selectedLeader.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    {selectedLeader.qualifications}
                  </p>
                  <p className="text-xs text-slate-400">
                    {selectedLeader.experience}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wide mb-2">
                    <Quote className="w-4 h-4" />
                    Key Leadership Philosophy
                  </div>
                  <p className="text-sm text-slate-200 italic leading-relaxed">
                    "{selectedLeader.quote}"
                  </p>
                </div>

                <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                  <h4 className="text-base font-bold text-white">Full Message & Vision</h4>
                  <p>{selectedLeader.bio}</p>
                  <p>
                    "At Aura Horizon, we prepare students not only for university admissions, but for lives of purpose, intellectual vitality, and moral conviction. We invite every parent and scholar to join our thriving academic family."
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Mail className="w-4 h-4 text-amber-400" />
                    <span>Direct: {selectedLeader.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(null)}
                    className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all"
                  >
                    Close Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
