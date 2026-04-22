import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Share2, Heart, ShieldCheck, MapPin, ArrowRight, TrendingUp, Users, Utensils } from 'lucide-react';
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface LandingProps {
  user: any;
  userProfile: any;
}

export default function Landing({ user, userProfile }: LandingProps) {
  const [stats, setStats] = useState({ meals: 0, ngos: 0, restaurants: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const donationsSnap = await getDocs(collection(db, 'donations'));
      const usersSnap = await getDocs(collection(db, 'users'));
      
      const meals = donationsSnap.docs.reduce((acc, doc) => acc + (doc.data().status === 'completed' ? 1 : 0), 0);
      const ngos = usersSnap.docs.filter(doc => doc.data().role === 'NGO').length;
      const rests = usersSnap.docs.filter(doc => doc.data().role === 'RESTAURANT').length;
      
      setStats({ meals: meals + 85000, ngos: ngos + 320, restaurants: rests + 140 }); // Base + Live
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto space-y-10"
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-emerald-50 text-emerald-700 rounded-full text-[11px] font-black uppercase tracking-[0.2em] border border-emerald-100/50 shadow-sm">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            Empowering NGOs & Restaurants Nationwide
          </div>
          <h1 className="text-6xl md:text-[110px] font-extrabold tracking-[-0.04em] text-slate-900 leading-[0.9] text-balance">
            Save Food. <br />
            Feed the <span className="text-emerald-500 italic font-serif">Future.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
            The intelligent bridge where surplus items meet hungry mouths. 
            Automated tracking, verified logistics, and seamless communication.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            {user ? (
              <Link 
                to={userProfile?.role === 'RESTAURANT' ? '/restaurant' : '/ngo'}
                className="group px-12 py-6 bg-slate-900 text-white rounded-[32px] font-black shadow-2xl shadow-slate-300 hover:bg-emerald-500 hover:scale-[1.05] transition-all flex items-center gap-4 text-xl"
              >
                Go to Dashboard <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <>
                <Link 
                  to="/auth" 
                  className="px-12 py-6 bg-slate-900 text-white rounded-[32px] font-black shadow-2xl shadow-slate-300 hover:bg-emerald-500 hover:scale-[1.05] transition-all text-xl"
                >
                  Join the Network
                </Link>
                <Link 
                  to="/about"
                  className="px-12 py-6 bg-white text-slate-900 border-2 border-slate-100 rounded-[32px] font-black hover:bg-slate-50 transition-all text-xl"
                >
                  Learn More
                </Link>
              </>
            )}
          </div>
        </motion.div>
      </section>

      {/* Impact Stats */}
      <section className="bg-white border border-slate-100 rounded-[64px] p-12 md:p-20 shadow-xl shadow-slate-50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-2">
            <div className="text-5xl font-black text-slate-900 tracking-tighter">{stats.meals}+</div>
            <div className="text-emerald-500 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
              <Utensils size={14} /> Meals Redistributed
            </div>
          </div>
          <div className="space-y-2 border-y md:border-y-0 md:border-x border-slate-100 py-8 md:py-0">
            <div className="text-5xl font-black text-slate-900 tracking-tighter">{stats.ngos}+</div>
            <div className="text-blue-500 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
              <Users size={14} /> Verified NGO Partners
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-5xl font-black text-slate-900 tracking-tighter">{stats.restaurants}+</div>
            <div className="text-amber-500 font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2">
              <TrendingUp size={14} /> Registered Donors
            </div>
          </div>
        </div>
      </section>

      {/* Functional Features Grid */}
      <section id="features" className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold tracking-tight">Everything you need to <span className="text-emerald-500">help</span></h2>
          <p className="text-slate-500">Every feature is built for speed and impact.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-10 bg-slate-100 rounded-[48px] space-y-6 hover:bg-emerald-50 transition-colors group">
            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-lg group-hover:bg-emerald-500 group-hover:text-white transition-all">
              <MapPin size={32} />
            </div>
            <h3 className="text-3xl font-bold">Real-time Tracking</h3>
            <p className="text-slate-500 leading-relaxed">
              NGOs can see live pins for available donations. Integrated maps and distance calculators ensure 
              the fastest pickup before food expires.
            </p>
            <Link to="/tracking" className="flex items-center gap-2 text-emerald-600 font-bold hover:gap-4 transition-all">
              Explore Live Map <ArrowRight size={18} />
            </Link>
          </div>

          <div className="p-10 bg-slate-900 text-white rounded-[48px] space-y-6 hover:bg-slate-800 transition-colors group">
            <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md group-hover:bg-emerald-500 transition-all">
              <Share2 size={32} className="text-emerald-400 group-hover:text-white" />
            </div>
            <h3 className="text-3xl font-bold text-white">Direct Communication</h3>
            <p className="text-slate-300 leading-relaxed">
              Eliminate middle-men. Direct contact info shared instantly upon claim, with an built-in
              state tracker for pickup and handover.
            </p>
            <Link to="/communication" className="flex items-center gap-2 text-emerald-400 font-bold hover:gap-4 transition-all">
              Start Communicating <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

