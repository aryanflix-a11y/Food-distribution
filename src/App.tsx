import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import Landing from './components/Landing';
import Auth from './components/Auth';
import RestaurantDashboard from './components/RestaurantDashboard';
import NgoDashboard from './components/NgoDashboard';
import About from './pages/About';
import Tracking from './pages/Tracking';
import Communication from './pages/Communication';
import RestaurantNewListing from './pages/RestaurantNewListing';
import { auth, db } from './lib/firebase';
import Layout from './components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { collection, getDocs, addDoc, doc, getDoc } from 'firebase/firestore';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Seeding demo data if DB is empty
  useEffect(() => {
    const seedData = async () => {
      const snap = await getDocs(collection(db, 'donations'));
      if (snap.empty) {
        const demoDonations = [
          {
            donorId: 'demo-1',
            donorName: 'The Grand Plaza',
            items: 'Assorted Continental Dinner',
            quantity: '40 Servings',
            expiryTime: 'In 3 Hours',
            location: 'Grand Plaza North Gate',
            foodTemp: 'Hot (68°C)',
            deliveryTime: 'Within 15 mins',
            foodType: 'Cooked Meal',
            foodCondition: 'Freshly Cooked',
            status: 'available',
            createdAt: new Date().toISOString()
          },
          {
            donorId: 'demo-2',
            donorName: 'Baker\'s Delight',
            items: 'Whole Wheat Breads & Pastries',
            quantity: '25 Units',
            expiryTime: 'Tomorrow Morning',
            location: 'Central Mall Basement',
            foodTemp: 'Ambient (25°C)',
            deliveryTime: 'Ready to dispatch',
            foodType: 'Bakery / Sweets',
            foodCondition: 'Packaged (Untouched)',
            status: 'available',
            createdAt: new Date().toISOString()
          },
          {
            donorId: 'demo-3',
            donorName: 'Spice Route',
            items: 'Vegetable Biryani & Curries',
            quantity: '15 KG',
            expiryTime: 'Tonight 11 PM',
            location: 'Kitchen Exit, MG Road',
            foodTemp: 'Hot (72°C)',
            deliveryTime: 'In 20 Mins',
            foodType: 'Cooked Meal',
            foodCondition: 'Prepared (2 hrs ago)',
            status: 'available',
            createdAt: new Date().toISOString()
          }
        ];
        for (const d of demoDonations) {
          await addDoc(collection(db, 'donations'), d);
        }
      }
    };
    seedData();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserProfile(docSnap.data());
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-12 h-12 bg-emerald-500 rounded-full"
        />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Layout user={user} userProfile={userProfile}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Landing user={user} userProfile={userProfile} />} />
            <Route path="/about" element={<About />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/communication" element={<Communication />} />
            <Route path="/auth" element={!user ? <Auth /> : (userProfile ? <Navigate to="/" /> : <Navigate to="/complete-profile" />)} />
            <Route 
              path="/restaurant" 
              element={userProfile?.role === 'RESTAURANT' ? <RestaurantDashboard /> : <Navigate to="/" />} 
            />
            <Route 
              path="/restaurant/new-listing" 
              element={userProfile?.role === 'RESTAURANT' ? <RestaurantNewListing /> : <Navigate to="/" />} 
            />
            <Route 
              path="/ngo" 
              element={userProfile?.role === 'NGO' ? <NgoDashboard /> : <Navigate to="/" />} 
            />
            <Route 
              path="/complete-profile" 
              element={user && !userProfile ? <div className="p-10 text-center">
                <h2 className="text-2xl font-bold mb-4">Complete Your Profile</h2>
                <p className="mb-6">Please sign out and sign up again to choose your role (NGO or Restaurant).</p>
                <button onClick={() => auth.signOut()} className="px-6 py-2 bg-red-500 text-white rounded-xl">Sign Out</button>
              </div> : <Navigate to="/" />} 
            />
          </Routes>
        </AnimatePresence>
      </Layout>
    </BrowserRouter>
  );
}
