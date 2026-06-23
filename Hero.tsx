import { motion } from 'motion/react';
import { ShieldCheck, Star, MapPin, ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-16 md:pt-24 lg:pt-28 pb-16 min-h-[calc(100vh-5rem)] flex items-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-6">
              <Star className="h-4 w-4 fill-primary-dark text-primary-dark" />
              <span>4.7 Rating in Bengaluru</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Your Trusted <br/><span className="text-primary">Health Partner</span> <br className="hidden lg:block"/>for Life.
            </h1>
            
            <p className="text-lg text-slate-500 mb-8 leading-relaxed font-normal">
              Green Leaf Pharmacy brings you high-quality medicines, genuine healthcare products, and expert advice. Caring for Karnataka's well-being one day at a time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-emerald-100 hover:bg-primary-dark transition-colors">
                Find Our Store
                <ArrowRight className="h-5 w-5" />
              </a>
              <div className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white border border-slate-200 text-slate-700 font-semibold">
                <MapPin className="h-5 w-5 text-primary" />
                Bengaluru, Karnataka
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-slate-500" /></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center"><svg className="h-5 w-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
              </div>
              <div className="text-sm font-medium">
                <p className="text-slate-900 leading-tight">100% Genuine</p>
                <p className="text-slate-400 leading-tight">Fast Dispensing</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg h-[450px] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-8 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light rounded-bl-full -z-0 opacity-50"></div>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-xs font-bold text-primary-dark tracking-widest uppercase mb-2">Instant Delivery Zone</div>
              <h3 className="text-2xl font-bold mb-4">Bengaluru City Center</h3>
              
              <div className="flex-1 border-t border-slate-100 pt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm italic">Standard delivery</span>
                  <span className="text-slate-900 font-bold">45-60 Mins</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm italic">Express delivery</span>
                  <span className="text-slate-900 font-bold">15-30 Mins</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 text-sm italic">Service area</span>
                  <span className="text-slate-900 font-bold">25km Radius</span>
                </div>
              </div>
              
              <div className="mt-auto p-4 bg-primary-ultralight rounded-xl border border-primary-light flex items-center justify-between">
                <div>
                  <p className="text-xs text-primary-dark leading-snug font-medium uppercase tracking-wide">Emergency Helpline</p>
                  <p className="text-2xl font-bold text-emerald-900 tracking-tight leading-none mt-1">+91 9765432109</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                  <Phone className="h-5 w-5" />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
