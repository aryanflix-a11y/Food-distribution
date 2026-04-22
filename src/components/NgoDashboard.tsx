import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, updateDoc, doc, where, orderBy } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Clock, CheckCircle, Store, Zap, Heart } from 'lucide-react';
import { cn } from '../lib/utils';

export default function NgoDashboard() {
  const [availableDonations, setAvailableDonations] = useState<any[]>([]);
  const [myClaims, setMyClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for all available donations
    const qAll = query(
      collection(db, 'donations'), 
      where('status', '==', 'available'),
      orderBy('createdAt', 'desc')
    );
    const unsubAll = onSnapshot(qAll, (snapshot) => {
      setAvailableDonations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    // Listen for my claimed donations
    if (auth.currentUser) {
      const qMine = query(
        collection(db, 'donations'),
        where('receiverId', '==', auth.currentUser.uid),
        orderBy('updatedAt', 'desc')
      );
      const unsubMine = onSnapshot(qMine, (snapshot) => {
        setMyClaims(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });
      return () => { unsubAll(); unsubMine(); };
    }
    
    return unsubAll;
  }, []);

  const claimDonation = async (id: string) => {
    if (!auth.currentUser) return;
    await updateDoc(doc(db, 'donations', id), {
      status: 'claimed',
      receiverId: auth.currentUser.uid,
      receiverName: auth.currentUser.displayName || 'NGO Partner',
      updatedAt: new Date().toISOString()
    });
  };

  return (
    <div className="space-y-12">
      <section>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Zap className="text-amber-500 fill-amber-200" /> Real-time Opportunities
          </h2>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search items or locations..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-2xl text-sm shadow-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {availableDonations.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full py-24 text-center bg-white rounded-[40px] border border-slate-100 shadow-sm"
              >
                <div className="w-16 h-16 bg-slate-50 flex items-center justify-center rounded-2xl mx-auto mb-6">
                  <Search className="text-slate-300" size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">No surplus available right now</h3>
                <p className="text-slate-400 mt-2">New donations will appear here instantly as they are posted.</p>
              </motion.div>
            ) : (
              availableDonations.map((d) => (
                <motion.div 
                  key={d.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col justify-between gap-8 group hover:shadow-xl hover:shadow-slate-200 transition-all"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Store size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">DONOR</p>
                          <p className="font-bold text-sm tracking-tight">{d.donorName}</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                        Available
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{d.items}</h3>
                      <p className="text-slate-400 text-sm font-medium line-clamp-2 leading-relaxed">
                        Quantity: {d.quantity || 'Not specified'}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-slate-400">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <Clock size={16} className="text-slate-300" />
                        Expires {d.expiryTime}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <MapPin size={16} className="text-slate-300" />
                        {d.location || 'Local area'}
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => claimDonation(d.id)}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-lg shadow-slate-200 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={18} /> Claim for NGO
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </section>

      {myClaims.length > 0 && (
        <section className="pt-12 border-t border-slate-200">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-8">
            <Heart className="text-rose-500 fill-rose-100" /> Your Claimed Donations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {myClaims.map(d => (
              <div key={d.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 opacity-80 hover:opacity-100 transition-opacity">
                <p className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">{d.status}</p>
                <h4 className="font-bold mb-3">{d.items}</h4>
                <div className="text-xs space-y-1 text-slate-500">
                  <p className="flex items-center gap-2"><Store size={14} /> {d.donorName}</p>
                  <p className="flex items-center gap-2"><MapPin size={14} /> {d.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
