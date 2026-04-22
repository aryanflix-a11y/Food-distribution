import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, onSnapshot, updateDoc, doc, deleteDoc, orderBy } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Package, Clock, MapPin, Trash2, CheckCircle2, History, ShieldCheck, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import Chat from './Chat';

export default function RestaurantDashboard() {
  const [items, setItems] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('');
  const [location, setLocation] = useState('');
  const [foodTemp, setFoodTemp] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [foodType, setFoodType] = useState('Cooked Meal');
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeChat, setActiveChat] = useState<{ id: string, name: string } | null>(null);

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
        donorName: auth.currentUser.displayName || 'The Grand Plaza',
        items,
        quantity,
        expiryTime: expiry,
        location,
        foodTemp,
        deliveryTime,
        foodType,
        contact: auth.currentUser.email,
        status: 'available',
        createdAt: new Date().toISOString()
      });
      setItems('');
      setQuantity('');
      setExpiry('');
      setLocation('');
      setFoodTemp('');
      setDeliveryTime('');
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
        <div className="bg-slate-900 text-white p-10 rounded-[48px] shadow-2xl space-y-8 sticky top-24 overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-1000" />
          
          <div className="space-y-4 relative z-10">
            <h2 className="text-4xl font-black tracking-tight leading-[1.1]">
              Share Your <span className="text-emerald-400">Inventory</span>
            </h2>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">
              Open the detailed manifest form to share food specs, 
              temperature, and pickup timing with local NGOs.
            </p>
          </div>

          <Link 
            to="/restaurant/new-listing"
            className="w-full py-6 bg-emerald-500 text-white rounded-[24px] font-black text-xl hover:bg-emerald-600 hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center gap-4 shadow-xl shadow-emerald-900/50 relative z-10"
          >
            <Plus size={28} /> List New Items
          </Link>

          <div className="pt-6 border-t border-white/10 space-y-4 relative z-10">
             <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <ShieldCheck size={14} className="text-emerald-400" /> Professional Grade
             </div>
          </div>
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
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400 text-[10px] font-medium uppercase tracking-tight">
                        <span className="flex items-center gap-1 font-bold text-emerald-600 capitalize">• {d.status}</span>
                        <span>Exp: {d.expiryTime}</span>
                        <span>Temp: {d.foodTemp}</span>
                        <span>Type: {d.foodType}</span>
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
                      <>
                        <button 
                          onClick={() => setActiveChat({ id: d.id, name: d.items })}
                          className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors"
                          title="Chat with NGO"
                        >
                          <MessageSquare size={20} />
                        </button>
                        <button 
                          onClick={() => markCompleted(d.id)}
                          className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 flex items-center gap-2"
                        >
                          <CheckCircle2 size={16} /> Handed Over
                        </button>
                      </>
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
