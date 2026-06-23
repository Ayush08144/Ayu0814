import { User, Calendar, MessageSquare, Clock } from 'lucide-react';

export default function Consultation() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row gap-12">
        
        <div className="flex-1">
          <div className="mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
              Expert Advice
            </div>
            <h1 className="font-display text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Book a Consultation
            </h1>
            <p className="text-lg text-slate-500 font-normal leading-relaxed">
              Connect with our certified pharmacists to discuss your medications, manage side-effects, or seek general health advice. We are here to guide you to optimal health.
            </p>
          </div>

          <div className="space-y-6 mb-10">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 tracking-tight">Flexible Timings</h4>
                <p className="text-slate-500 text-sm mt-1">Available slots from 9:00 AM to 8:00 PM throughout the week.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 tracking-tight">Certified Pharmacists</h4>
                <p className="text-slate-500 text-sm mt-1">Fully licensed professionals from KSDCA to assist your health queries.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light rounded-bl-full -z-0 opacity-30"></div>
          
          <form className="relative z-10 flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight border-b border-slate-100 pb-4 mb-2">Request an Appointment</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">First Name</label>
                <input type="text" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm" placeholder="John" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Last Name</label>
                <input type="text" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm" placeholder="Doe" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
              <input type="email" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm" placeholder="john@example.com" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="date" className="w-full border border-slate-200 bg-slate-50 pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm text-slate-600" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Query Topic</label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                <textarea rows={3} className="w-full border border-slate-200 bg-slate-50 pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all shadow-sm resize-none" placeholder="Briefly describe what you want to discuss..."></textarea>
              </div>
            </div>

            <button type="submit" className="w-full mt-2 px-6 py-3.5 bg-primary text-white text-base font-bold rounded-xl shadow-lg shadow-emerald-100 hover:bg-primary-dark transition-colors">
              Confirm Booking
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
