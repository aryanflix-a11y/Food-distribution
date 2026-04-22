import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './lib/firebase';
import Auth from './components/Auth';
import RestaurantDashboard from './components/RestaurantDashboard';
import NgoDashboard from './components/NgoDashboard';
import Landing from './components/Landing';
import Layout from './components/Layout';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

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
            <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
            <Route 
              path="/restaurant" 
              element={userProfile?.role === 'RESTAURANT' ? <RestaurantDashboard /> : <Navigate to="/" />} 
            />
            <Route 
              path="/ngo" 
              element={userProfile?.role === 'NGO' ? <NgoDashboard /> : <Navigate to="/" />} 
            />
          </Routes>
        </AnimatePresence>
      </Layout>
    </BrowserRouter>
  );
}
