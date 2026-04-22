import React, { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, MapPin, ArrowLeft, ShieldCheck, Thermometer, Clock, Package } from 'lucide-react';

export default function RestaurantNewListing() {
  const navigate = useNavigate();
  const [items, setItems] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('');
  const [location, setLocation] = useState('');
  const [foodTemp, setFoodTemp] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [foodType, setFoodType] = useState('Cooked Meal');
  const [foodCondition, setFoodCondition] = useState('Freshly Cooked');
  const [loading, setLoading] = useState(false);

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
        foodCondition,
        contact: auth.currentUser.email,
        status: 'available',
        createdAt: new Date().toISOString()
      });
      navigate('/restaurant');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <button 
        onClick={() => navigate('/restaurant')}
        className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors mb-12 font-bold uppercase tracking-widest text-[10px]"
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="bg-white p-12 md:p-20 rounded-[64px] shadow-2xl shadow-slate-200 border border-slate-100">
        <div className="space-y-4 mb-16">
          <h1 className="text-5xl font-black tracking-tight text-slate-900">List Food <span className="text-emerald-500">Inventory</span></h1>
          <p className="text-lg text-slate-500 font-medium">This detailed manifest will be shared instantly with nearby NGOs.</p>
        </div>

        <form onSubmit={handlePost} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Field: Product Name */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <Package size={14} className="text-emerald-500" /> Dish / Product Name
              </label>
              <input 
                type="text" required value={items}
                onChange={e => setItems(e.target.value)}
                placeholder="e.g. Traditional Thali / Fresh Breads"
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/5 transition-all text-sm font-bold"
              />
            </div>

            {/* Field: Food Category */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Type of Inventory</label>
              <select 
                value={foodType}
                onChange={e => setFoodType(e.target.value)}
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold appearance-none cursor-pointer"
              >
                <option>Cooked Meal</option>
                <option>Raw Ingredients</option>
                <option>Bakery / Sweets</option>
                <option>Dairy / Perishables</option>
              </select>
            </div>

            {/* Field: Food Condition */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Food Condition</label>
              <select 
                value={foodCondition}
                onChange={e => setFoodCondition(e.target.value)}
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold appearance-none cursor-pointer"
              >
                <option>Freshly Cooked</option>
                <option>Prepared (2-4 hrs ago)</option>
                <option>Near Expiry (Safe)</option>
                <option>Packaged (Untouched)</option>
              </select>
            </div>

            {/* Field: Quantity */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Total Quantity</label>
              <input 
                type="text" required value={quantity}
                onChange={e => setQuantity(e.target.value)}
                placeholder="e.g. 50 Plates / 20 KG"
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold"
              />
            </div>

            {/* Field: Expiry */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <ShieldCheck size={14} className="text-emerald-500" /> Consumption Limit
              </label>
              <input 
                type="text" required value={expiry}
                onChange={e => setExpiry(e.target.value)}
                placeholder="Next 4 Hours"
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold"
              />
            </div>

            {/* Field: Temp */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <Thermometer size={14} className="text-emerald-500" /> Temperature Monitor
              </label>
              <input 
                type="text" value={foodTemp}
                onChange={e => setFoodTemp(e.target.value)}
                placeholder="e.g. Hot (65°C) / Cold (5°C)"
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold"
              />
            </div>

            {/* Field: Delivery Timing */}
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <Clock size={14} className="text-emerald-500" /> Delivery Readiness
              </label>
              <input 
                type="text" value={deliveryTime}
                onChange={e => setDeliveryTime(e.target.value)}
                placeholder="Ready in 10-20 Mins"
                className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
              <MapPin size={14} className="text-emerald-500" /> Specific Pickup Point
            </label>
            <input 
              type="text" required value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="e.g. Side Entrance, Lower Ground Floor"
              className="w-full px-8 py-5 bg-slate-50 rounded-[24px] border-2 border-transparent focus:border-emerald-500 focus:bg-white transition-all text-sm font-bold"
            />
          </div>

          <div className="pt-8">
            <button 
              type="submit" disabled={loading}
              className="w-full py-6 bg-slate-900 text-white rounded-[32px] font-black text-xl shadow-2xl rotate-[-0.5deg] hover:rotate-0 hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-4"
            >
              <Plus size={28} /> Publish Manifest to NGO Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
