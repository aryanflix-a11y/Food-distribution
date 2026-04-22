import { motion } from 'motion/react';
import { Heart, ShieldCheck, Target, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-16 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6"
      >
        <h1 className="text-5xl font-black text-slate-900 tracking-tight">About <span className="text-emerald-500">NgoFood</span></h1>
        <p className="text-xl text-slate-500 leading-relaxed">
          We are a technology-driven bridge connecting surplus food from the hospitality sector 
          directly to verified NGOs who can distribute it to those in need.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 bg-white rounded-[40px] border border-slate-100 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
            <Target size={24} />
          </div>
          <h3 className="text-2xl font-bold">Our Mission</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            To eliminate food waste in urban areas by providing restaurants with an instant 
            channel to list leftovers, ensuring zero edible food ends up in landfills.
          </p>
        </div>

        <div className="p-8 bg-white rounded-[40px] border border-slate-100 shadow-sm space-y-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-2xl font-bold">Verified Partners</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Every NGO on our platform undergoes a rigorous verification process to ensure 
            food reaches genuine families and maintains safety standards.
          </p>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-12 rounded-[64px] text-center space-y-8">
        <h2 className="text-3xl font-bold">The Impact So Far</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="text-4xl font-black text-emerald-400 font-mono tracking-tighter">50K+</div>
            <div className="text-[10px] font-black uppercase text-slate-400 mt-2">Meals Saved</div>
          </div>
          <div>
            <div className="text-4xl font-black text-emerald-400 font-mono tracking-tighter">120+</div>
            <div className="text-[10px] font-black uppercase text-slate-400 mt-2">Restaurant Partners</div>
          </div>
          <div>
            <div className="text-4xl font-black text-emerald-400 font-mono tracking-tighter">45+</div>
            <div className="text-[10px] font-black uppercase text-slate-400 mt-2">Verified NGOs</div>
          </div>
          <div>
            <div className="text-4xl font-black text-emerald-400 font-mono tracking-tighter">15k</div>
            <div className="text-[10px] font-black uppercase text-slate-400 mt-2">CO2 Offset (kg)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
