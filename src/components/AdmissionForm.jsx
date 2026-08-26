// src/components/AdmissionForm.jsx
import React, { useState } from 'react';
import { 
  FileText, 
  User, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  CheckCircle2, 
  AlertCircle, 
  RotateCcw, 
  Send, 
  Sparkles,
  HelpCircle
} from 'lucide-react';
import { gradeOptions, academicHighlights } from '../data/schoolData';
import SuccessModal from './SuccessModal';

const initialFormState = {
  studentName: '',
  dob: '',
  gender: '',
  grade: '',
  guardianName: '',
  phone: '',
  email: '',
  address: '',
  interests: 'STEM & Robotics'
};

export default function AdmissionForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Validate single field or whole form
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'studentName':
        if (!value.trim()) {
          error = 'Student full name is required.';
        } else if (value.trim().length < 3) {
          error = 'Name must be at least 3 characters.';
        } else if (!/^[a-zA-Z\s.'-]+$/.test(value)) {
          error = 'Name can only contain alphabets and spaces.';
        }
        break;

      case 'dob':
        if (!value) {
          error = 'Date of birth is required.';
        } else {
          const birthDate = new Date(value);
          const today = new Date();
          let age = today.getFullYear() - birthDate.getFullYear();
          const m = today.getMonth() - birthDate.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
          }
          if (age < 3 || age > 20) {
            error = 'Student age must be between 3 and 20 years.';
          }
        }
        break;

      case 'gender':
        if (!value) {
          error = 'Please select a gender.';
        }
        break;

      case 'grade':
        if (!value) {
          error = 'Please select target grade/class.';
        }
        break;

      case 'guardianName':
        if (!value.trim()) {
          error = 'Guardian name is required.';
        } else if (value.trim().length < 3) {
          error = 'Guardian name must be at least 3 characters.';
        }
        break;

      case 'phone':
        // Strict 10-digit numeric regex validation
        if (!value.trim()) {
          error = '10-digit phone number is required.';
        } else if (!/^[6-9]\d{9}$/.test(value.trim())) {
          error = 'Enter a valid 10-digit mobile number (starts with 6-9).';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email address is required.';
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value.trim())) {
          error = 'Please enter a valid email address.';
        }
        break;

      case 'address':
        if (!value.trim()) {
          error = 'Residential address is required.';
        } else if (value.trim().length < 10) {
          error = 'Please enter complete address with locality/city.';
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // For phone, only allow numbers and max 10 chars
    if (name === 'phone') {
      const sanitized = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({ ...prev, [name]: sanitized }));
      if (touched[name]) {
        const error = validateField(name, sanitized);
        setErrors(prev => ({ ...prev, [name]: error }));
      }
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setErrors({});
    setTouched({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields
    const formErrors = {};
    Object.keys(formData).forEach(field => {
      if (field !== 'interests') {
        const error = validateField(field, formData[field]);
        if (error) formErrors[field] = error;
      }
    });

    // Mark all as touched
    const allTouched = Object.keys(formData).reduce((acc, curr) => ({ ...acc, [curr]: true }), {});
    setTouched(allTouched);
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      // Focus first erroneous element
      const firstErrorKey = Object.keys(formErrors)[0];
      const errorEl = document.querySelector(`[name="${firstErrorKey}"]`);
      if (errorEl) {
        errorEl.focus();
      }
      return;
    }

    // Submit Simulation
    setIsSubmitting(true);
    setTimeout(() => {
      const randomId = `AIA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const submissionResult = {
        ...formData,
        applicationId: randomId,
        submittedAt: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
      };

      setSubmittedData(submissionResult);
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 600);
  };

  return (
    <section id="admissions" className="py-20 bg-slate-950 text-white relative">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-amber-500 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            Admissions Open (2026 - 2027)
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Online Student Admission Portal
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Begin your child's journey of discovery and excellence. Complete the official registration form below for immediate processing by our admissions committee.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Guidelines & Academic Assurance Cards */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Admission Steps</h3>
                  <p className="text-xs text-slate-400">Streamlined 3-step enrollment</p>
                </div>
              </div>

              <ol className="space-y-3 text-xs text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-amber-400 text-slate-950 font-bold flex items-center justify-center shrink-0 text-[11px]">1</span>
                  <span><strong>Submit Online Application:</strong> Complete accurate student and guardian details below.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-300 font-bold flex items-center justify-center shrink-0 text-[11px]">2</span>
                  <span><strong>Counselor Assessment:</strong> Attend interactive orientation and campus discovery walk.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-300 font-bold flex items-center justify-center shrink-0 text-[11px]">3</span>
                  <span><strong>Seat Confirmation:</strong> Document verification and welcome kit dispatch.</span>
                </li>
              </ol>
            </div>

            {/* Academic Highlights */}
            <div className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Campus Assurances
              </h4>
              <div className="grid gap-3">
                {academicHighlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-white">{item.title}</h5>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Helpline Notice */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-800/40 text-xs text-blue-200">
              <p className="font-semibold text-white">Need Application Assistance?</p>
              <p className="mt-1 text-slate-300">
                Call our admissions desk at <span className="font-bold text-amber-300">+91 (22) 4567-8900</span> (Mon-Sat, 8am-4:30pm).
              </p>
            </div>

          </div>

          {/* Right Column: Controlled React Form */}
          <div className="lg:col-span-8 bg-slate-900/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl">
            
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              
              {/* Form Section 1: Student Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <GraduationCap className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">1. Student Details</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  
                  {/* Student Full Name */}
                  <div className="sm:col-span-2">
                    <label htmlFor="studentName" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Student Full Name <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="studentName"
                        type="text"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Aryan Sharma"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                          touched.studentName && errors.studentName
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                            : touched.studentName && !errors.studentName
                            ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                            : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                        }`}
                        aria-invalid={!!errors.studentName}
                        aria-describedby={errors.studentName ? 'studentName-error' : undefined}
                      />
                    </div>
                    {touched.studentName && errors.studentName && (
                      <p id="studentName-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5 animate-in fade-in">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label htmlFor="dob" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Date of Birth <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="dob"
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-white focus:outline-none transition-all ${
                          touched.dob && errors.dob
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                            : touched.dob && !errors.dob
                            ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                            : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                        }`}
                        aria-invalid={!!errors.dob}
                        aria-describedby={errors.dob ? 'dob-error' : undefined}
                      />
                    </div>
                    {touched.dob && errors.dob && (
                      <p id="dob-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.dob}</span>
                      </p>
                    )}
                  </div>

                  {/* Gender */}
                  <div>
                    <label htmlFor="gender" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Gender <span className="text-amber-400">*</span>
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-sm text-white focus:outline-none transition-all ${
                        touched.gender && errors.gender
                          ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                          : touched.gender && !errors.gender
                          ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                          : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                      }`}
                      aria-invalid={!!errors.gender}
                      aria-describedby={errors.gender ? 'gender-error' : undefined}
                    >
                      <option value="">-- Select Gender --</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other / Prefer not to say</option>
                    </select>
                    {touched.gender && errors.gender && (
                      <p id="gender-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.gender}</span>
                      </p>
                    )}
                  </div>

                  {/* Target Class / Grade */}
                  <div className="sm:col-span-2">
                    <label htmlFor="grade" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Target Grade / Class of Admission <span className="text-amber-400">*</span>
                    </label>
                    <select
                      id="grade"
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950 border text-sm text-white focus:outline-none transition-all ${
                        touched.grade && errors.grade
                          ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                          : touched.grade && !errors.grade
                          ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                          : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                      }`}
                      aria-invalid={!!errors.grade}
                      aria-describedby={errors.grade ? 'grade-error' : undefined}
                    >
                      <option value="">-- Select Target Grade / Wing --</option>
                      {gradeOptions.map((opt, i) => (
                        <option key={i} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {touched.grade && errors.grade && (
                      <p id="grade-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.grade}</span>
                      </p>
                    )}
                  </div>

                  {/* Special Interest / Elective (Optional) */}
                  <div className="sm:col-span-2">
                    <label htmlFor="interests" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Student's Primary Co-Curricular Interest (Optional)
                    </label>
                    <select
                      id="interests"
                      name="interests"
                      value={formData.interests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                    >
                      <option value="STEM & Robotics">STEM, AI & Robotics Lab</option>
                      <option value="Debate & Model UN">Debate, Model UN & Public Speaking</option>
                      <option value="Athletics & Football">Athletics, Swimming & Team Sports</option>
                      <option value="Fine Arts & Pottery">Fine Arts, Sculpture & Music</option>
                      <option value="Astronomical Studies">Astronomy Dome & Space Sciences</option>
                    </select>
                  </div>

                </div>
              </div>

              {/* Form Section 2: Guardian Information */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <User className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold text-white">2. Guardian Details & Communication</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  
                  {/* Guardian Full Name */}
                  <div className="sm:col-span-2">
                    <label htmlFor="guardianName" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Parent / Guardian Full Name <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="guardianName"
                        type="text"
                        name="guardianName"
                        value={formData.guardianName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g. Rajesh Sharma"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                          touched.guardianName && errors.guardianName
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                            : touched.guardianName && !errors.guardianName
                            ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                            : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                        }`}
                        aria-invalid={!!errors.guardianName}
                        aria-describedby={errors.guardianName ? 'guardianName-error' : undefined}
                      />
                    </div>
                    {touched.guardianName && errors.guardianName && (
                      <p id="guardianName-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.guardianName}</span>
                      </p>
                    )}
                  </div>

                  {/* 10-digit Phone Number */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      10-Digit Mobile Number <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-slate-400 font-semibold pr-2 border-r border-slate-700">
                        <span>+91</span>
                      </div>
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="9876543210"
                        maxLength="10"
                        className={`w-full pl-16 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                          touched.phone && errors.phone
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                            : touched.phone && !errors.phone
                            ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                            : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                        }`}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                      />
                    </div>
                    {touched.phone && errors.phone && (
                      <p id="phone-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="guardian@example.com"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                          touched.email && errors.email
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                            : touched.email && !errors.email
                            ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                            : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                        }`}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                    </div>
                    {touched.email && errors.email && (
                      <p id="email-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Residential Address */}
                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Residential Address <span className="text-amber-400">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <textarea
                        id="address"
                        name="address"
                        rows="3"
                        value={formData.address}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="House / Apartment number, Street name, Locality, City, Postal Code"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border text-sm text-white placeholder-slate-500 focus:outline-none transition-all ${
                          touched.address && errors.address
                            ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/50'
                            : touched.address && !errors.address
                            ? 'border-emerald-500/80 focus:ring-2 focus:ring-emerald-500/50'
                            : 'border-slate-700 focus:ring-2 focus:ring-amber-400'
                        }`}
                        aria-invalid={!!errors.address}
                        aria-describedby={errors.address ? 'address-error' : undefined}
                      />
                    </div>
                    {touched.address && errors.address && (
                      <p id="address-error" className="flex items-center gap-1 text-xs text-rose-400 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.address}</span>
                      </p>
                    )}
                  </div>

                </div>
              </div>

              {/* Form Action Controls */}
              <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs sm:text-sm font-semibold transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Form</span>
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Processing Application...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Admission Application</span>
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>

        </div>

      </div>

      {/* Formatted Success Modal Popup */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        data={submittedData}
        onResetForm={handleReset}
      />
    </section>
  );
}
