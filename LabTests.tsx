import { Search, FlaskConical, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const popularTests = [
  { name: 'Comprehensive Full Body Checkup', price: '₹1499', originalPrice: '₹3000', tests: 64, tags: ['Popular', 'Fasting Required'] },
  { name: 'Complete Blood Count (CBC)', price: '₹299', originalPrice: '₹400', tests: 24, tags: ['Basic'] },
  { name: 'Diabetes Screening', price: '₹499', originalPrice: '₹800', tests: 5, tags: ['Fasting Required'] },
  { name: 'Thyroid Profile (T3, T4, TSH)', price: '₹399', originalPrice: '₹650', tests: 3, tags: ['Basic'] },
  { name: 'Vitamin D & B12 Combo', price: '₹899', originalPrice: '₹1500', tests: 2, tags: ['Popular'] },
  { name: 'Heart Health Profile', price: '₹999', originalPrice: '₹2000', tests: 12, tags: ['Advanced'] }
];

export default function LabTests() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
            Diagnostics & Labs
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Book Lab Tests from Home
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl font-normal leading-relaxed">
            Certified labs, accurate reports, and home sample collection. We bring diagnostic services right to your doorstep.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mb-12">
          <input 
            type="text" 
            placeholder="Search for tests (e.g. CBC, Thyroid, Diabetes...)" 
            className="w-full bg-white border border-slate-200 pl-14 pr-6 py-4 rounded-2xl shadow-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-full text-slate-900 font-medium"
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white px-6 py-2 rounded-xl font-bold text-sm shadow-sm hover:bg-primary-dark transition-colors">
            Search
          </button>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-primary-dark" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Book a test</h4>
              <p className="text-sm text-slate-500">Select tests and choose a convenient time slot.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
              <FlaskConical className="w-6 h-6 text-primary-dark" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Home Collection</h4>
              <p className="text-sm text-slate-500">Our certified phlebotomist will collect samples safely.</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-primary-dark" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-1">Get Reports</h4>
              <p className="text-sm text-slate-500">Receive accurate electronic reports quickly within 24-48 hours.</p>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-6">Popular Health Checks</h3>

        {/* Test Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularTests.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col hover:border-primary/50 transition-colors shadow-sm hover:shadow"
            >
              <div className="flex gap-2 mb-4 flex-wrap">
                {test.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-xs font-bold uppercase tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
              
              <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2 flex-1">{test.name}</h3>
              
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-sm text-slate-500 font-medium">Includes {test.tests} tests</span>
              </div>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                  <span className="text-2xl font-extrabold text-slate-900 tracking-tight">{test.price}</span>
                  <span className="text-xs text-slate-400 line-through font-medium">{test.originalPrice}</span>
                </div>
                <button className="px-5 py-2 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors text-sm">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
