import { motion } from 'motion/react';
import { Award, Users, HeartPulse, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
            Our Story
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Committed to your health since 2012.
          </h1>
          <p className="text-lg text-slate-500 font-normal leading-relaxed">
            Green Leaf Pharmacy started with a simple belief: healthcare should be accessible, genuine, and compassionate. Today, we are proud to be one of Bengaluru's most trusted community pharmacies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 h-[400px]"
          >
            <img 
              src="/src/assets/images/pharmacy_interior_1782147856971.jpg" 
              alt="Pharmacy Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 h-[400px]"
          >
            <img 
              src="/src/assets/images/pharmacist_helping_1782147873565.jpg" 
              alt="Pharmacist helping customer" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-slate-200 rounded-3xl overflow-hidden shadow-sm bg-white mb-20">
          {[
            { label: 'Happy Families', value: '12,000+', icon: Users },
            { label: 'Years of Trust', value: '10+', icon: ShieldCheck },
            { label: 'Genuine Products', value: '100%', icon: HeartPulse },
            { label: 'Awards Won', value: '15', icon: Award }
          ].map((stat, idx) => (
            <div key={idx} className="p-8 border-b md:border-b-0 lg:border-r border-slate-100 last:border-0 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary-ultralight flex items-center justify-center mb-4 text-primary">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1 tracking-tight">{stat.value}</p>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
