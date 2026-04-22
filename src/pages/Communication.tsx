import { motion } from 'motion/react';
import { MessageSquare, Phone, Mail, ShieldCheck, Zap, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useState, useEffect } from 'react';

export default function Communication() {
  const navigate = useNavigate();
  const [user] = useAuthState(auth);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    if (user) {
      getDoc(doc(db, 'users', user.uid)).then(snap => {
        if (snap.exists()) setUserProfile(snap.data());
      });
    }
  }, [user]);

  const handleDashboardRedirect = () => {
    if (!user) {
      navigate('/auth');
    } else if (userProfile?.role === 'NGO') {
      navigate('/ngo');
    } else if (userProfile?.role === 'RESTAURANT') {
      navigate('/restaurant');
    } else {
      navigate('/complete-profile');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-16 py-12">
      <div className="text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-[32px] flex items-center justify-center mx-auto shadow-inner">
          <Share2 size={40} />
        </div>
        <h1 className="text-5xl font-black tracking-tight text-slate-900">Direct <span className="text-emerald-500">Bridge</span></h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Eliminate delays with automated direct communication channels between 
          donors and NGO teams.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm space-y-8 flex flex-col justify-between">
          <div className="space-y-4">
             <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3">
               <Zap size={24} />
             </div>
             <h3 className="text-3xl font-bold">How it Works</h3>
             <ul className="space-y-4">
               {[
                 "Restaurant posts food with contact details",
                 "NGO claims the listing on their dashboard",
                 "Direct contact info is unlocked instantly",
                 "Built-in chat for coordination"
               ].map((step, i) => (
                 <li key={i} className="flex items-start gap-3 text-slate-500 font-semibold group">
                   <div className="w-6 h-6 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center text-[10px] group-hover:bg-emerald-500 group-hover:text-white transition-colors">{i+1}</div>
                   {step}
                 </li>
               ))}
             </ul>
          </div>
          <button 
            onClick={handleDashboardRedirect}
            className="w-full py-5 bg-slate-900 text-white rounded-3xl font-bold text-lg hover:shadow-2xl hover:shadow-slate-200 transition-all active:scale-95"
          >
            Go to My Dashboard
          </button>
        </div>

        <div className="space-y-8">
           <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[40px] space-y-4">
             <h3 className="text-xl font-bold flex items-center gap-2">
               <ShieldCheck className="text-emerald-600" size={24} /> Verified Privacy
             </h3>
             <p className="text-sm text-emerald-900/60 font-medium leading-relaxed">
               Contact numbers are only visible to the specific NGO who claims your donation. 
               Your data is protected by enterprise-grade security protocols.
             </p>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-white border border-slate-100 rounded-3xl text-center space-y-3 hover:border-emerald-500 transition-all group">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mx-auto group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Phone size={20} className="text-slate-400 group-hover:text-white" />
                </div>
                <p className="text-xs font-black uppercase text-slate-400 tracking-widest group-hover:text-emerald-600">Call Donors</p>
              </button>
              <button className="p-6 bg-white border border-slate-100 rounded-3xl text-center space-y-3 hover:border-emerald-500 transition-all group">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center mx-auto group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Mail size={20} className="text-slate-400 group-hover:text-white" />
                </div>
                <p className="text-xs font-black uppercase text-slate-400 tracking-widest group-hover:text-emerald-600">Email Alerts</p>
              </button>
           </div>

           <div className="p-8 bg-slate-100 rounded-[40px] flex items-center justify-center gap-4 text-emerald-600 border border-emerald-100 bg-white">
             <MessageSquare size={32} className="animate-pulse" />
             <div>
                <p className="text-sm font-black uppercase tracking-widest">In-app Chat Active</p>
                <p className="text-[10px] font-bold text-slate-500">Coordination is now real-time</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
