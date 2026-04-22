import { useState, useEffect } from 'react';
import { collection, addDoc, query, where, onSnapshot, updateDoc, doc, deleteDoc, orderBy } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Package, Clock, MapPin, Trash2, CheckCircle2, History } from 'lucide-react';
import { cn } from '../lib/utils';

export default function RestaurantDashboard() {
  const [items, setItems] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('');
  const [location, setLocation] = useState('');
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, 'donations'), 
      where('donorId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDonations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'donations'), {
        donorId: auth.currentUser.uid,
        donorName: auth.currentUser.displayName || 'Restaurant',
        items,
        quantity,
        expiryTime: expiry,
        location,
        status: 'available',
        createdAt: new Date().toISOString()
      });
      setItems('');
      setQuantity('');
      setExpiry('');
      setLocation('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markCompleted = async (id: string) => {
    await updateDoc(doc(db, 'donations', id), {
      status: 'completed',
      updatedAt: new Date().toISOString()
    });
  };

  const deleteDonation = async (id: string) => {
    await deleteDoc(doc(db, 'donations', id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-8 rounded-[32px] shadow-xl shadow-slate-100 border border-slate-100 sticky top-24">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Plus className="text-emerald-500" /> List Surplus
          </h2>
          <form onSubmit={handlePost} className="space-y-5">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1 mb-1 block">Food Items</label>
              <input 
                type="text" 
                required 
                value={items}
                onChange={e => setItems(e.target.value)}
                placeholder="e.g. 10 Biryani Packs, 5 Pizzas"
                className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1 mb-1 block">Quantity</label>
                <input 
                  type="text" 
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  placeholder="5kg / 10 packs"
                  className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1 mb-1 block">Best Before</label>
                <input 
                  type="text" 
                  value={expiry}
                  onChange={e => setExpiry(e.target.value)}
                  placeholder="2 hours / 10 PM"
                  className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1 mb-1 block">Pickup Address</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                <input 
                  type="text" 
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="Store floor, Building"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all disabled:opacity-50"
            >
              Post Listing
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-8 space-y-8">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <History className="text-emerald-500" /> Your Listings
          </h2>
          <div className="text-xs font-bold text-slate-400 uppercase border border-slate-200 px-3 py-1 rounded-full">
            Total {donations.length}
          </div>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            {donations.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="bg-white border-2 border-dashed border-slate-100 p-12 rounded-[32px] text-center"
              >
                <Package className="mx-auto text-slate-200 mb-4" size={48} />
                <p className="text-slate-400 font-medium">No active listings. Items you post will appear here.</p>
              </motion.div>
            ) : (
              donations.map((d) => (
                <motion.div 
                  key={d.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                      d.status === 'available' ? "bg-blue-50 text-blue-500" : 
                      d.status === 'claimed' ? "bg-amber-50 text-amber-500" : "bg-emerald-50 text-emerald-500"
                    )}>
                      <Package size={24} />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-bold text-lg">{d.items}</h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400 text-xs font-medium">
                        <span className="flex items-center gap-1"><Clock size={14} /> Exp: {d.expiryTime}</span>
                        <span className="flex items-center gap-1 font-bold text-emerald-600 capitalize">• {d.status}</span>
                      </div>
                      {d.receiverName && (
                        <p className="text-xs font-bold bg-amber-50 text-amber-700 inline-block px-3 py-1 rounded-full mt-2">
                          Claimed by: {d.receiverName}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {d.status === 'claimed' && (
                      <button 
                        onClick={() => markCompleted(d.id)}
                        className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 flex items-center gap-2"
                      >
                        <CheckCircle2 size={16} /> Handed Over
                      </button>
                    )}
                    {d.status === 'available' && (
                      <button 
                        onClick={() => deleteDonation(d.id)}
                        className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
