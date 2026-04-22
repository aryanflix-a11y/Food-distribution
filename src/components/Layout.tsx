import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Utensils, Heart, LogOut, User as UserIcon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  userProfile: any;
}

export default function Layout({ children, user, userProfile }: LayoutProps) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 border-x border-slate-200 max-w-[1440px] mx-auto">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-emerald-500 p-2 rounded-lg text-white group-hover:scale-110 transition-transform">
            <Utensils size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">NgoFood</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm font-medium hover:text-emerald-600 transition-colors">Home</Link>
          <Link to="/about" className="text-sm font-medium hover:text-emerald-600 transition-colors">About</Link>
          {user ? (
            <>
              {userProfile?.role === 'RESTAURANT' && (
                <Link to="/restaurant" className="text-sm font-medium hover:text-emerald-600 transition-colors">Restaurant Panel</Link>
              )}
              {userProfile?.role === 'NGO' && (
                <Link to="/ngo" className="text-sm font-medium hover:text-emerald-600 transition-colors">NGO Dashboard</Link>
              )}
              <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold text-slate-700">{userProfile?.displayName || user.email}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">{userProfile?.role}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </>
          ) : (
            <Link 
              to="/auth" 
              className="px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Get Started
            </Link>
          )}
        </div>
      </nav>
      <main id="main-content" className="p-6 md:p-10">
        {children}
      </main>
      <footer className="border-t border-slate-200 p-8 text-center text-slate-400 text-sm">
        <p>© 2026 NgoFood Network. Bridging the gap between waste and hunger.</p>
      </footer>
    </div>
  );
}
