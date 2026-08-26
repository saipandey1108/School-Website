// src/components/SuccessModal.jsx
import React from 'react';
import { 
  CheckCircle2, 
  X, 
  Printer, 
  Calendar, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  FileText, 
  Sparkles,
  Download
} from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export default function SuccessModal({ isOpen, onClose, data, onResetForm }) {
  if (!isOpen || !data) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleApplyAnother = () => {
    onResetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[92vh] overflow-y-auto print:bg-white print:text-black print:p-0 print:border-none print:shadow-none">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors print:hidden"
          aria-label="Close confirmation modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="text-center pb-6 border-b border-slate-800 print:border-black/20">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/10 print:bg-emerald-50 print:border-emerald-600 print:text-emerald-700">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 text-xs font-bold uppercase tracking-wider print:text-slate-800 print:bg-slate-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Official Application Received
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 print:text-black">
            Admission Registration Confirmed!
          </h2>
          
          <p className="text-sm text-slate-300 mt-1 max-w-md mx-auto print:text-slate-600">
            Thank you for choosing <span className="font-semibold text-amber-300 print:text-blue-900">{schoolInfo.name}</span>. 
            An official confirmation has been logged in our admissions registry.
          </p>

          {/* Application Reference ID Box */}
          <div className="mt-4 inline-block bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 print:bg-slate-50 print:border-slate-300">
            <span className="text-xs text-slate-400 font-medium">Application Tracking ID: </span>
            <span className="text-sm font-mono font-bold text-amber-400 print:text-blue-950">{data.applicationId}</span>
          </div>
        </div>

        {/* Formatted Submission Details Table / Summary Card */}
        <div className="py-6 space-y-6">
          
          {/* Section: Student Profile */}
          <div className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800/90 print:bg-white print:border-gray-300">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-3 print:text-blue-900">
              <GraduationCap className="w-4 h-4" />
              Student Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-slate-400 block print:text-gray-500">Student Full Name</span>
                <span className="font-semibold text-white print:text-black">{data.studentName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block print:text-gray-500">Target Grade / Class</span>
                <span className="font-semibold text-amber-300 print:text-blue-900">{data.grade}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block print:text-gray-500">Date of Birth</span>
                <span className="font-medium text-slate-200 print:text-black">{data.dob}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block print:text-gray-500">Gender</span>
                <span className="font-medium text-slate-200 capitalize print:text-black">{data.gender}</span>
              </div>
              {data.interests && (
                <div className="sm:col-span-2">
                  <span className="text-xs text-slate-400 block print:text-gray-500">Academic / Co-Curricular Interest</span>
                  <span className="font-medium text-slate-200 print:text-black">{data.interests}</span>
                </div>
              )}
            </div>
          </div>

          {/* Section: Guardian Contact */}
          <div className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800/90 print:bg-white print:border-gray-300">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2 mb-3 print:text-blue-900">
              <User className="w-4 h-4" />
              Guardian & Contact Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-slate-400 block print:text-gray-500">Parent / Guardian Name</span>
                <span className="font-semibold text-white print:text-black">{data.guardianName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block print:text-gray-500">Contact Number</span>
                <span className="font-semibold text-slate-200 print:text-black">+91 {data.phone}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs text-slate-400 block print:text-gray-500">Email Address</span>
                <span className="font-medium text-slate-200 print:text-black">{data.email}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-xs text-slate-400 block print:text-gray-500">Residential Address</span>
                <span className="font-medium text-slate-200 print:text-black">{data.address}</span>
              </div>
            </div>
          </div>

          {/* Next Steps Notification */}
          <div className="p-4 rounded-xl bg-blue-950/40 border border-blue-800/50 text-xs text-blue-200 leading-relaxed print:bg-blue-50 print:border-blue-200 print:text-blue-950">
            <p className="font-bold text-blue-300 print:text-blue-900 mb-1">What Happens Next?</p>
            Our admissions counseling department will review your application and reach out via phone/email within <strong>24-48 business hours</strong> to schedule the campus tour and interaction session.
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition-all border border-slate-700"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>Print Application Slip</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleApplyAnother}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
            >
              Submit Another
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all"
            >
              Done & Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
