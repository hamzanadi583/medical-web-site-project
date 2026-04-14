import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, Mail, Lock, User, Phone, 
  ArrowRight, CheckCircle2, Stethoscope, Hash, MapPin, CreditCard 
} from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('patient');

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 py-12">
      <div className="max-w-2xl w-full bg-white rounded-[32px] shadow-xl border border-slate-100 overflow-hidden transition-all duration-500">
        <div className="p-8 md:p-12">
          
          <div className="text-center space-y-4 mb-10">
            <div className="inline-flex bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-100">
              <Activity size={32} />
            </div>
            <h1 className="text-3xl font-black text-slate-900 capitalize">{role} Registration</h1>
            <p className="text-slate-500 font-medium tracking-tight">Enter your official credentials</p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-3 gap-3 bg-slate-100 p-1.5 rounded-2xl mb-10">
            {['patient', 'doctor', 'nurse'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`py-3 rounded-xl text-sm font-bold capitalize transition-all flex flex-col items-center gap-1 ${
                  role === r ? 'bg-white text-indigo-600 shadow-md' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {role === r && <CheckCircle2 size={14} />}
                {r}
              </button>
            ))}
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* --- COMMON FIELDS --- */}
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-black text-slate-700 ml-1">Full Name</label>
              <InputGroup icon={<User size={20}/>} placeholder="Dr. Mohamed Ali" />
            </div>

            {/* CIN FIELD - Added for everyone */}
            <div className="md:col-span-2 space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-black text-slate-700">CIN (ID Card Number)</label>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Official ID required</span>
              </div>
              <InputGroup icon={<CreditCard size={20}/>} placeholder="e.g. AB123456" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700 ml-1">Email</label>
              <InputGroup icon={<Mail size={20}/>} type="email" placeholder="name@clinic.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700 ml-1">Phone Number</label>
              <InputGroup icon={<Phone size={20}/>} type="tel" placeholder="+212 ..." />
            </div>

            {/* --- CONDITIONAL FIELDS BASED ON ROLE --- */}
            
            {role === 'doctor' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-black text-indigo-600 ml-1">Specialization</label>
                  <InputGroup icon={<Stethoscope size={20}/>} placeholder="e.g. Cardiology" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-indigo-600 ml-1">Medical License ID</label>
                  <InputGroup icon={<Hash size={20}/>} placeholder="12345-ABC" />
                </div>
              </>
            )}

            {role === 'nurse' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-black text-teal-600 ml-1">Department</label>
                  <InputGroup icon={<MapPin size={20}/>} placeholder="e.g. Emergency Room" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-teal-600 ml-1">Shift Type</label>
                  <select className="w-full h-[58px] bg-slate-50 border border-slate-200 rounded-2xl px-4 font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all">
                    <option>Day Shift</option>
                    <option>Night Shift</option>
                    <option>On-Call</option>
                  </select>
                </div>
              </>
            )}

            {role === 'patient' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 ml-1">Date of Birth</label>
                  <input type="date" className="w-full h-[58px] bg-slate-50 border border-slate-200 rounded-2xl px-4 font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all" />
                </div>
                <div className="space-y-2 text-sm text-slate-500 flex items-center pt-8 italic leading-tight">
                   CIN is required for insurance verification.
                </div>
              </>
            )}

            {/* --- PASSWORD FIELDS --- */}
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700 ml-1">Password</label>
              <InputGroup icon={<Lock size={20}/>} type="password" placeholder="••••••••" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black text-slate-700 ml-1">Confirm</label>
              <InputGroup icon={<Lock size={20}/>} type="password" placeholder="••••••••" />
            </div>

            <button className="md:col-span-2 w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 shadow-xl transition-all flex items-center justify-center gap-2 group mt-4">
              Finish {role} Setup <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="mt-10 text-center text-slate-500 font-medium">
            Already have an account? <Link to="/login" className="text-indigo-600 font-black hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

// Reusable Input Component
const InputGroup = ({ icon, ...props }) => (
  <div className="relative">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>
    <input 
      {...props}
      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-medium placeholder:text-slate-300 shadow-sm"
    />
  </div>
);

export default Register;