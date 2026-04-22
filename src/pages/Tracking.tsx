import { motion } from 'motion/react';
import { Map, MapPin, Navigation, Clock, Search, Heart } from 'lucide-react';

export default function Tracking() {
  return (
    <div className="max-w-6xl mx-auto space-y-12 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
            <Navigation className="text-emerald-500 fill-emerald-100" /> Real-time Tracking
          </h1>
          <p className="text-slate-500 font-medium">Monitor active donations and pickup status in your area.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center gap-2 text-sm font-bold">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Live Now
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Mock Map Representation */}
          <div className="relative aspect-video bg-slate-200 rounded-[48px] overflow-hidden border-8 border-white shadow-2xl group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover opacity-60 grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute top-1/4 left-1/3">
              <div className="relative">
                <MapPin className="text-emerald-600 fill-white" size={48} />
                <div className="absolute -top-12 -left-1/2 bg-white px-3 py-1 rounded-full text-[10px] font-black border border-slate-100 shadow-xl whitespace-nowrap">The Grand Plaza</div>
              </div>
            </div>
            <div className="absolute bottom-1/3 right-1/4">
              <div className="relative">
                <MapPin className="text-blue-600 fill-white" size={48} />
                <div className="absolute -top-12 -left-1/2 bg-white px-3 py-1 rounded-full text-[10px] font-black border border-slate-100 shadow-xl whitespace-nowrap">Unity NGO Base</div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold">Active Deliveries</h3>
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-3xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm">
                      <Clock size={18} className="text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Paneer Butter Masala (10kg)</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enroute to Community Center</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-emerald-600 tracking-tighter">12 mins away</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-xl space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Search className="text-emerald-400" size={20} /> Smart Routes
            </h3>
            <div className="space-y-4">
              <p className="text-slate-400 text-sm leading-relaxed font-semibold">
                Our algorithm calculates the most efficient pickup sequence based on expiry times.
              </p>
              <div className="space-y-2">
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-emerald-500" />
                </div>
                <p className="text-[10px] font-black uppercase text-emerald-400">System Efficiency: 94%</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-4">
             <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center">
               <Heart size={24} />
             </div>
             <h3 className="text-xl font-bold">Help Nearby</h3>
             <p className="text-slate-500 text-xs leading-relaxed font-semibold">
               Found a surplus location not on the map? 
               Report it instantly to alert local NGOs.
             </p>
             <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all">
               Report Extra Food
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
