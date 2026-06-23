import { Leaf, Phone, Search, ShoppingCart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="h-20 w-full border-b border-slate-100 bg-white sticky top-0 z-50">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg overflow-hidden bg-white border border-slate-100 shadow-sm">
            <img src="/src/assets/images/green_leaf_pharmacy_icon_1782147720447.jpg" alt="Green Leaf Pharmacy Logo" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
          </div>
          <span className="text-xl font-bold tracking-tight text-emerald-900 uppercase">
            Green Leaf <span className="hidden sm:inline-block">Pharmacy</span>
          </span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-500">
          <Link to="/" className={`${isActive('/') ? 'text-primary font-bold' : 'hover:text-primary transition-colors'}`}>Home</Link>
          <Link to="/medicines" className={`${isActive('/medicines') ? 'text-primary font-bold' : 'hover:text-primary transition-colors'}`}>Medicines</Link>
          <Link to="/lab-tests" className={`${isActive('/lab-tests') ? 'text-primary font-bold' : 'hover:text-primary transition-colors'}`}>Lab Tests</Link>
          <Link to="/reminders" className={`${isActive('/reminders') ? 'text-primary font-bold' : 'hover:text-primary transition-colors'}`}>Reminders</Link>
          <Link to="/pricing" className={`${isActive('/pricing') ? 'text-primary font-bold' : 'hover:text-primary transition-colors'}`}>Pricing</Link>
        </nav>

        <div className="flex items-center gap-5">
          <Link to="/symptom-checker" className="hidden xl:flex items-center gap-2 text-sm font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            AI Symptom Checker
          </Link>
          <div className="hidden sm:flex items-center gap-4 text-slate-500">
            <button className="hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/profile" className="hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/cart" className="hover:text-primary transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">2</span>
            </Link>
          </div>
          <div className="w-px h-6 bg-slate-200 hidden sm:block"></div>
          <Link to="/consultation" className="px-5 py-2.5 md:px-6 md:py-2.5 bg-primary text-white text-sm font-bold rounded-full shadow-lg shadow-emerald-100 hover:bg-primary-dark transition-colors inline-flex items-center justify-center whitespace-nowrap">
            Consult a Doc
          </Link>
        </div>
      </div>
    </header>
  );
}
