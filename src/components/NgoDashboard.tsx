import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, updateDoc, doc, where, orderBy } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Clock, CheckCircle, Store, Zap, Heart, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import Chat from './Chat';

export default function NgoDashboard() {
  const [availableDonations, setAvailableDonations] = useState<any[]>([]);
  const [myClaims, setMyClaims] = useState<any[]>([]);
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeChat, setActiveChat] = useState<{ id: string, name: string } | null>(null);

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

    // Listen for restaurants
    const qRests = query(
      collection(db, 'users'),
      where('role', '==', 'RESTAURANT'),
      orderBy('createdAt', 'desc')
    );
    const unsubRests = onSnapshot(qRests, (snapshot) => {
      setRestaurants(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    let unsubMine: (() => void) | undefined;

    // Listen for my claimed donations
    const setupMineListener = () => {
      if (auth.currentUser) {
        const qMine = query(
          collection(db, 'donations'),
          where('receiverId', '==', auth.currentUser.uid),
          orderBy('updatedAt', 'desc')
        );
        unsubMine = onSnapshot(qMine, (snapshot) => {
          setMyClaims(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
      }
    };

    setupMineListener();
    
    return () => { 
      unsubAll(); 
      unsubRests(); 
      if (unsubMine) unsubMine();
    };
  }, [auth.currentUser]);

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
      {myClaims.length > 0 && (
        <section className="bg-emerald-50/30 p-8 rounded-[48px] border border-emerald-100/50">
          <h2 className="text-2xl font-black flex items-center gap-3 mb-8 text-slate-900">
            <Heart className="text-rose-500 fill-rose-100" /> Active Orders
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myClaims.map(d => (
              <div key={d.id} className="bg-white p-6 rounded-[32px] border border-white shadow-xl shadow-emerald-900/5 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-black uppercase text-emerald-500 tracking-widest bg-emerald-50 px-3 py-1 rounded-full">{d.status}</p>
                  <p className="text-[10px] font-bold text-slate-400 font-mono">{new Date(d.updatedAt).toLocaleDateString()}</p>
                </div>
                <h4 className="font-extrabold text-lg text-slate-900 mb-4 truncate">{d.items}</h4>
                <div className="text-xs space-y-3 text-slate-500">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black text-[10px]">
                      {d.donorName?.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 leading-none">Donor</p>
                      <p className="font-bold text-slate-800">{d.donorName}</p>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-50 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-400">Qty</p>
                      <p className="font-bold text-slate-800">{d.quantity}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400">Condition</p>
                      <p className="font-bold text-emerald-600">{d.foodCondition || 'Fresh'}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveChat({ id: d.id, name: d.items })}
                    className="w-full mt-4 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black flex items-center justify-center gap-3 hover:bg-emerald-500 transition-all shadow-lg"
                  >
                    <MessageSquare size={16} /> Chat Coordinator
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Top Banner: Partner Restaurants */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <Store className="text-emerald-500" /> Active Donor Partners
          </h2>
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full">
            12+ Premium Hotels Active
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {restaurants.length === 0 ? (
            [
              { displayName: 'The Grand Plaza', type: '5-Star Hotel', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=200&fit=crop' },
              { displayName: 'Spice Route', type: 'Fine Dining', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=200&fit=crop' },
              { displayName: 'Urban Cafe', type: 'Quick Service', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop' },
            ].map((r, i) => (
              <div key={i} className="flex-shrink-0 w-48 bg-white p-4 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center text-center gap-3 opacity-50 grayscale">
                <img src={r.image} className="w-20 h-20 rounded-2xl object-cover" alt="" />
                <p className="font-black text-xs text-slate-800">{r.displayName}</p>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{r.type}</p>
              </div>
            ))
          ) : (
            restaurants.map((r, i) => (
              <motion.div 
                key={r.id || i} 
                whileHover={{ y: -5 }}
                className="flex-shrink-0 w-48 bg-white p-4 rounded-[32px] shadow-sm border border-slate-100 flex flex-col items-center text-center gap-3 cursor-pointer group"
              >
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-slate-50 group-hover:ring-emerald-50 transition-all flex items-center justify-center bg-slate-900 text-white font-black text-xl">
                  {r.displayName?.substring(0, 1).toUpperCase()}
                </div>
                <div>
                  <p className="font-black text-xs text-slate-800 tracking-tight leading-tight">{r.displayName}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{r.role || 'Partner'}</p>
                </div>
                <div className="mt-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                  Active Member
                </div>
              </motion.div>
            ))
          )}
        </div>
      </section>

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
                        <div className="relative">
                          <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-xs shadow-lg group-hover:bg-emerald-500 transition-colors">
                            {d.donorName?.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center">
                            <CheckCircle size={10} className="text-white" />
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Verified Partner</p>
                          <p className="font-extrabold text-base tracking-tight text-slate-900 leading-tight">{d.donorName}</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-amber-100">
                        Top Rated
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-3xl font-black text-slate-900 tracking-tight group-hover:text-emerald-500 transition-colors leading-tight">{d.items}</h3>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col gap-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Quantity</p>
                          <p className="text-xs font-bold text-slate-700">{d.quantity}</p>
                        </div>
                        <div className="bg-emerald-50/50 p-4 rounded-3xl border border-emerald-100/50 flex flex-col gap-1">
                          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest leading-none">Category</p>
                          <p className="text-xs font-bold text-emerald-700">{d.foodType}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col gap-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Condition</p>
                          <p className="text-xs font-bold text-slate-700">{d.foodCondition || 'Good'}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col gap-1">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Delivery Timing</p>
                          <p className="text-xs font-bold text-slate-700">{d.deliveryTime || 'ASAP'}</p>
                        </div>
                      </div>
                    </div>

                    {d.contact && (
                      <div className="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Info</p>
                        <p className="text-xs font-bold text-slate-700">{d.contact}</p>
                      </div>
                    )}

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
                    className="w-full py-5 bg-slate-900 text-white rounded-[24px] font-black text-xl shadow-2xl shadow-slate-200 hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 group/btn"
                  >
                    <Zap size={24} className="group-hover/btn:animate-pulse" /> Order Food Now
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {activeChat && (
          <Chat 
            donationId={activeChat.id} 
            donationName={activeChat.name} 
            onClose={() => setActiveChat(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
