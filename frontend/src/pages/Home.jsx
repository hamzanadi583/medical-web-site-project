import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, Calendar, Clock, ShieldCheck, 
  ArrowRight, Users, Bell, Search, Zap, MapPin 
} from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* 1. Professional Navigation (New Clean Style) */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 md:px-12 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2.5 text-indigo-600 font-black text-2xl tracking-tight">
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg shadow-lg shadow-indigo-100">
            <Activity size={24} strokeWidth={3} />
          </div>
          <span>MediNode</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-slate-600 font-semibold text-sm">
          <Link to="/about" className="hover:text-indigo-600 transition">How it Works</Link>
          <Link to="/queue-status" className="hover:text-indigo-600 transition text-indigo-600 flex items-center gap-1.5 font-bold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            Live Queue
          </Link>
          <Link to="/login" className="text-slate-900 border border-slate-200 px-5 py-2 rounded-full hover:bg-slate-50 transition">Login</Link>
          <Link to="/register" className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 transition">
            Join Platform
          </Link>
        </div>
      </nav>

      {/* 2. Hero Section (Unified & Cleaned Up) */}
      <header className="relative overflow-hidden px-6 pt-24 pb-32 max-w-7xl mx-auto">
        {/* Soft Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-5%] left-[25%] w-[35%] h-[35%] bg-indigo-50 rounded-full blur-[100px] opacity-70"></div>
          <div className="absolute bottom-[-5%] right-[25%] w-[25%] h-[25%] bg-teal-50 rounded-full blur-[100px] opacity-70"></div>
        </div>

        <div className="text-center space-y-10">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest animate-fade-in mx-auto">
            <Zap size={14} fill="currentColor" /> Smart Healthcare for Morocco
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
            The waiting room is now <br />
            <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">anywhere you are.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
            Find doctors and hospitals in Meknes or Fes. Reduce crowded hallways with 
            real-time remote monitoring and smart priority triage.
          </p>

          {/* --- SEARCH BAR (The Centerpiece) --- */}
          <div className="max-w-4xl mx-auto mt-12 bg-white p-2.5 rounded-[32px] shadow-[0_20px_60px_rgba(79,70,229,0.15)] border border-slate-100 flex flex-col md:flex-row gap-2">
            <div className="flex-1 relative group md:border-r border-slate-50">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition" size={20} />
              <input 
                type="text" 
                placeholder="Doctor, Specialty, or Hospital..." 
                className="w-full pl-14 py-5 rounded-2xl bg-transparent outline-none font-bold text-slate-800"
              />
            </div>
            
            <div className="flex-1 relative group">
              <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition" size={20} />
              <input 
                type="text" 
                placeholder="City (e.g. Meknes)" 
                className="w-full pl-14 py-5 rounded-2xl bg-transparent outline-none font-bold text-slate-800"
              />
            </div>

            <button className="bg-indigo-600 text-white px-10 py-5 rounded-[22px] font-black text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 shrink-0">
              Search <ArrowRight size={22} strokeWidth={3} />
            </button>
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-6">
            <Link to="/guest-booking" className="group flex items-center gap-2 text-slate-900 font-black hover:text-indigo-600 transition">
              <Calendar size={20} className="text-indigo-500 group-hover:scale-110 transition-transform" />
              <span>Quick Appointment</span>
            </Link>
            <Link to="/login" className="group flex items-center gap-2 text-slate-900 font-black hover:text-indigo-600 transition">
              <Users size={20} className="text-indigo-500 group-hover:scale-110 transition-transform" />
              <span>Patient Portal</span>
            </Link>
          </div>

          {/* 3. Real-time Ticker (Kept below shortcuts) */}
          <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto opacity-70">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-slate-800">12</span>
              <span className="text-xs uppercase font-black text-slate-400">Doctors Active</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-100">
              <span className="text-2xl font-bold text-slate-800">14 min</span>
              <span className="text-xs uppercase font-black text-slate-400">Avg Wait Time</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-100">
              <span className="text-2xl font-bold text-slate-800">2.4k</span>
              <span className="text-xs uppercase font-black text-slate-400">Monthly Visits</span>
            </div>
            <div className="flex flex-col items-center border-l border-slate-100">
              <span className="text-2xl font-bold text-slate-800">99%</span>
              <span className="text-xs uppercase font-black text-slate-400">Satisfaction</span>
            </div>
          </div>
        </div>
      </header>

      {/* 4. Role Cards (The multi-colored version you liked) */}
      <section className="bg-slate-50/50 py-24 border-y border-slate-100 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Choose your portal</h2>
            <p className="text-slate-500 font-medium">Access specialized tools tailored to your medical role.</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <RoleCard 
              title="Doctors" 
              desc="Full EMR access. Review histories, issue digital prescriptions, and manage clinic schedules."
              link="/login?role=doctor"
              icon={<ShieldCheck className="text-indigo-600" size={32} />}
              accent="indigo"
            />
            <RoleCard 
              title="Nurses" 
              desc="Real-time triage dashboard. Log vitals, handle check-ins, and keep the patient queue moving."
              link="/login?role=nurse"
              icon={<Activity className="text-teal-600" size={32} />}
              accent="teal"
            />
            <RoleCard 
              title="Patients" 
              desc="Secure health portal. Track your position in the live queue and access your medical history."
              link="/login?role=patient"
              icon={<Users className="text-orange-600" size={32} />}
              accent="orange"
            />
          </div>
        </div>
      </section>

      {/* 5. Feature Showcase (Final details) */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl font-black text-slate-900 leading-tight">Built for the <br/>Modern Clinic.</h2>
          <div className="space-y-4">
            <FeatureItem icon={<Bell className="text-indigo-500" />} text="SMS Notifications when you're 2nd in line." />
            <FeatureItem icon={<Search className="text-indigo-500" />} text="Instant searchable medical history for doctors." />
            <FeatureItem icon={<Zap className="text-indigo-500" />} text="Priority logic for emergency and elderly patients." />
          </div>
        </div>
        <div className="bg-slate-900 aspect-video rounded-[32px] shadow-2xl overflow-hidden relative group border border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent"></div>
          <div className="flex items-center justify-center h-full text-slate-500 font-mono text-sm">
            [ Dashboard Preview Placeholder ]
          </div>
        </div>
      </section>
    </div>
  );
};

// Component helpers for a clean main function
const RoleCard = ({ title, desc, link, icon, accent }) => (
  <div className="group bg-white p-10 rounded-[32px] border border-slate-200 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-50 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-${accent}-50 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-150`}></div>
    <div className="mb-8 relative">{icon}</div>
    <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
    <p className="text-slate-500 font-medium leading-relaxed mb-8">{desc}</p>
    <Link to={link} className="inline-flex items-center gap-2 font-bold text-indigo-600 group-hover:gap-4 transition-all">
      Login to Portal <ArrowRight size={20} />
    </Link>
  </div>
);

const FeatureItem = ({ icon, text }) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition">
    <div className="p-2 bg-white shadow-sm border border-slate-100 rounded-lg">{icon}</div>
    <p className="font-bold text-slate-700">{text}</p>
  </div>
);

export default Home;