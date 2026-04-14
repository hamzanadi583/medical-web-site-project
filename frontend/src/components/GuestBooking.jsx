import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, User, Phone, Stethoscope, 
  Calendar as CalIcon, Clock, CheckCircle, ArrowRight 
} from 'lucide-react';

const GuestBooking = () => {
  const [step, setStep] = useState(1); // 1: Info, 2: Selection, 3: Success

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 font-bold mb-8 hover:text-indigo-600 transition">
          <ArrowLeft size={20} /> Back to Home
        </Link>

        <div className="bg-white rounded-[32px] shadow-xl shadow-slate-200 border border-slate-100 overflow-hidden">
          {/* Progress Header */}
          <div className="bg-slate-900 p-8 text-white">
            <h1 className="text-2xl font-black">Quick Appointment</h1>
            <p className="text-slate-400 font-medium">No account required. Book in 60 seconds.</p>
          </div>

          <div className="p-8 md:p-12">
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-slate-800">1. Basic Information</h2>
                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input type="text" placeholder="Full Name" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500 font-medium" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                    <input type="tel" placeholder="Phone Number (for SMS alerts)" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500 font-medium" />
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-indigo-700 transition">
                  Next Step <ArrowRight size={20} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-bold text-slate-800">2. Select Clinic Details</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-600">Specialty</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 font-medium outline-none focus:border-indigo-500 transition-all">
                      <option>General Medicine</option>
                      <option>Cardiology</option>
                      <option>Pediatrics</option>
                      <option>Dermatology</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-600">Preferred Doctor</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 font-medium outline-none focus:border-indigo-500 transition-all">
                      <option>Any Available Doctor</option>
                      <option>Dr. Ahmed Alami</option>
                      <option>Dr. Sarah Mansouri</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-600">Appointment Date</label>
                  <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-4 font-medium outline-none focus:border-indigo-500" />
                </div>
                <button onClick={() => setStep(3)} className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-indigo-700 transition">
                  Confirm Booking <CheckCircle size={20} />
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="text-center space-y-6 animate-bounce-in">
                <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle size={40} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-slate-900">Booking Confirmed!</h2>
                  <p className="text-slate-500 font-medium text-lg">Your ticket number is:</p>
                  <div className="text-5xl font-black text-indigo-600 tracking-tighter bg-indigo-50 py-4 rounded-3xl border-2 border-dashed border-indigo-200">
                    MN-2409
                  </div>
                </div>
                <p className="text-slate-400 text-sm italic">
                  Take a screenshot. We will SMS you when you are 3rd in line.
                </p>
                <Link to="/" className="inline-block text-indigo-600 font-bold hover:underline">
                  Return to Homepage
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestBooking;