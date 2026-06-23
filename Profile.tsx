import { User, Package, Heart, CreditCard, LogOut, MapPin } from 'lucide-react';

export default function Profile() {
  return (
    <div className="bg-slate-50 min-h-[calc(100vh-5rem)] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-80 flex-shrink-0">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm text-center mb-6">
            <div className="w-24 h-24 rounded-full bg-primary-ultralight flex items-center justify-center mx-auto mb-4 text-primary border-4 border-white shadow-sm">
              <User className="w-10 h-10" />
            </div>
            <h2 className="font-bold text-xl text-slate-900 tracking-tight border-b border-slate-100 pb-4 mb-4">Priya Sharma</h2>
            <p className="text-slate-500 text-sm font-medium">priya.sharma@example.com</p>
            <p className="text-slate-500 text-sm font-medium">+91 98765 43210</p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left">
              <Package className="w-5 h-5 text-slate-400" />
              <span className="font-bold text-slate-700">My Orders</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left bg-emerald-50 text-primary border-l-4 border-l-primary">
              <User className="w-5 h-5" />
              <span className="font-bold">Account Settings</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left">
              <Heart className="w-5 h-5 text-slate-400" />
              <span className="font-bold text-slate-700">Saved Items</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left">
              <MapPin className="w-5 h-5 text-slate-400" />
              <span className="font-bold text-slate-700">Manage Addresses</span>
            </button>
            <button className="w-full flex items-center gap-3 px-6 py-4 hover:bg-red-50 transition-colors text-left text-red-600">
              <LogOut className="w-5 h-5" />
              <span className="font-bold">Logout</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-6 tracking-tight border-b border-slate-100 pb-4">
            Account Settings
          </h2>
          
          <div className="max-w-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">First Name</label>
                  <input type="text" defaultValue="Priya" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Last Name</label>
                  <input type="text" defaultValue="Sharma" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <input type="email" defaultValue="priya.sharma@example.com" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium text-slate-500" readOnly />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mobile Number</label>
                <input type="tel" defaultValue="+91 98765 43210" className="w-full border border-slate-200 bg-slate-50 px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium" />
              </div>

              <div className="pt-6">
                <button type="button" className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-emerald-100 hover:bg-primary-dark transition-colors">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
