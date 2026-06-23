import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="h-auto md:h-12 bg-slate-900 text-slate-500 text-[10px] flex flex-col md:flex-row items-center justify-between uppercase tracking-widest px-4 sm:px-6 lg:px-12 w-full mt-auto py-4 md:py-0 gap-4 md:gap-0">
      <div>Green Leaf Pharmacy — Bengaluru, Karnataka</div>
      <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
        <a href="/about" className="hover:text-slate-300 transition-colors">About Us</a>
        <a href="/wellness" className="hover:text-slate-300 transition-colors">Wellness</a>
        <span className="hidden sm:inline">Email: support@greenleaf.in</span>
        <span>Licensed by KSDCA</span>
      </div>
    </footer>
  );
}
