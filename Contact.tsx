import { MapPin, Phone, Mail, Star, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[40%] bg-primary/5"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          
          <div className="p-10 lg:p-14 border-b lg:border-b-0 lg:border-r border-slate-100 flex-1 relative">
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary-light rounded-br-full -z-0 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-800 rounded-full text-xs font-bold mb-6">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                4.7 Customer Rating
              </div>
              
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                Visit Green Leaf Pharmacy
              </h2>
              <p className="text-lg text-slate-500 mb-10 max-w-md font-normal leading-relaxed">
                We are conveniently located in the heart of Bengaluru. Drop by for expert consultations or immediately pick up your prescriptions.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Our Location</h4>
                    <p className="text-slate-500 text-sm italic">Bengaluru, Karnataka, India</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Phone Support</h4>
                    <p className="text-slate-900 font-bold">+91 9765432109</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-slate-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-1">Email Us</h4>
                    <a href="mailto:support@greenleaf.in" className="text-primary hover:text-primary-dark transition-colors font-bold block">
                      support@greenleaf.in
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-primary-ultralight p-10 lg:p-14 border-l border-slate-100 flex-1 flex flex-col justify-center">
            <h3 className="font-display text-2xl font-bold mb-8 text-slate-900 flex items-center gap-3">
              <Clock className="h-6 w-6 text-primary" />
              Opening Hours
            </h3>
            
            <div className="space-y-0 border-t border-slate-200">
              <div className="flex justify-between items-center py-4 border-b border-slate-200">
                <span className="text-slate-500 text-sm italic">Monday - Friday</span>
                <span className="font-bold text-slate-900">08:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-slate-200">
                <span className="text-slate-500 text-sm italic">Saturday</span>
                <span className="font-bold text-slate-900">09:00 AM - 09:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-slate-200">
                <span className="text-slate-500 text-sm italic">Sunday</span>
                <span className="font-bold text-slate-900">10:00 AM - 08:00 PM</span>
              </div>
              <div className="flex justify-between items-center py-6 mt-4 bg-primary-light rounded-xl px-4 border border-primary/20">
                <span className="text-primary-dark font-medium uppercase tracking-wide text-xs">Emergency Services</span>
                <span className="font-bold text-primary-dark text-lg">24/7 Available</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
