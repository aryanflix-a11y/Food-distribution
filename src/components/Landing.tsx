import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Share2, Heart, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';

interface LandingProps {
  user: any;
  userProfile: any;
}

export default function Landing({ user, userProfile }: LandingProps) {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden pt-12 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-emerald-100">
            <Heart size={14} className="fill-emerald-500" /> Connecting Surplus to Service
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
            Turn your <span className="text-emerald-500 italic">surplus</span> into <span className="text-emerald-500">someone's</span> meal.
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Join the network bridging the gap between food waste and hunger. 
            Restaurants and donors meet local NGOs in real-time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {user ? (
              <Link 
                to={userProfile?.role === 'RESTAURANT' ? '/restaurant' : '/ngo'}
                className="group px-8 py-4 bg-emerald-500 text-white rounded-2xl font-semibold shadow-xl shadow-emerald-200 hover:bg-emerald-600 transition-all flex items-center gap-2"
              >
                Go to Dashboard <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <>
                <Link 
                  to="/auth" 
                  className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-semibold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all"
                >
                  Join the Network
                </Link>
                <div className="flex items-center gap-2 text-sm text-slate-400 font-medium px-4">
                  <ShieldCheck size={16} className="text-emerald-500" /> Verified NGO Partners
                </div>
              </>
            )}
          </div>
        </motion.div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <MapPin className="text-sky-500" />,
            title: "Real-time Tracking",
            desc: "Find surplus food nearby and track pickups in real-time with smart geolocation."
          },
          {
            icon: <Share2 className="text-amber-500" />,
            title: "Direct Bridge",
            desc: "NGOs can instantly claim available food directly from restaurant dashboards."
          },
          {
            icon: <Heart className="text-rose-500" />,
            title: "Impact First",
            desc: "Every donation reduces local waste and directly supports families in need."
          }
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-2xl mb-6 group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-500 leading-relaxed text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
