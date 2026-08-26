// src/components/TeacherStaff.jsx
import React, { useState, useMemo } from 'react';
import { 
  GraduationCap, 
  Search, 
  Award, 
  Clock, 
  BookOpen, 
  Sparkles, 
  Tag, 
  Filter 
} from 'lucide-react';
import { teachersData } from '../data/schoolData';

export default function TeacherStaff() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const departments = ['All', 'STEM', 'Humanities', 'Arts & Culture', 'Sports'];

  const filteredTeachers = useMemo(() => {
    return teachersData.filter((teacher) => {
      const matchesDept = selectedDept === 'All' || teacher.department === selectedDept;
      const matchesSearch = 
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesDept && matchesSearch;
    });
  }, [selectedDept, searchQuery]);

  return (
    <section id="faculty" className="py-20 bg-slate-950 text-white relative">
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute top-10 right-10 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4 text-blue-400" />
            Distinguished Faculty
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Meet Our Expert Educators & Mentors
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Our 135+ international teachers hold advanced master's and doctorate degrees, fostering curiosity, critical thinking, and student mentorship.
          </p>
        </div>

        {/* Filter Controls & Live Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
          
          {/* Department Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {departments.map((dept) => {
              const isActive = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search faculty or subject..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Teachers Grid */}
        {filteredTeachers.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800">
            <GraduationCap className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-lg font-semibold text-slate-300">No faculty members found</p>
            <p className="text-sm text-slate-500 mt-1">Try clearing your search query or selecting a different department.</p>
            <button
              type="button"
              onClick={() => { setSelectedDept('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold transition-all"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-slate-900/90 rounded-2xl border border-slate-800/90 overflow-hidden flex flex-col hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/5 group"
              >
                {/* Photo & Dept Badge */}
                <div className="relative aspect-square overflow-hidden bg-slate-950">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  
                  {/* Department pill */}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[11px] font-bold text-amber-300 border border-slate-700">
                    {teacher.department}
                  </span>

                  {/* Experience counter badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-sm text-slate-300 text-[11px] font-medium border border-slate-800">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>{teacher.experience} Experience</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                      {teacher.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-400/90 mt-0.5">
                      {teacher.subject}
                    </p>

                    <div className="mt-2.5 flex items-start gap-1.5 text-xs text-slate-400">
                      <Award className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{teacher.qualification}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {teacher.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800/80 text-[10px] font-medium text-slate-300"
                      >
                        <Tag className="w-2.5 h-2.5 text-amber-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
