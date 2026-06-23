import { Search, SlidersHorizontal, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

const products = [
  { id: 1, name: 'Paracetamol 500mg Strip', category: 'Prescription Drugs', price: '₹30', originalPrice: '₹35', image: '💊', discount: '14% OFF' },
  { id: 2, name: 'Vitamin-C 1000mg Chewable', category: 'Over-The-Counter', price: '₹120', originalPrice: '₹150', image: '🍊', discount: '20% OFF' },
  { id: 3, name: 'Volini Pain Relief Spray 60g', category: 'First Aid & Safety', price: '₹195', originalPrice: '₹210', image: '🩹', discount: '7% OFF' },
  { id: 4, name: 'Cetaphil Gentle Skin Cleanser', category: 'Over-The-Counter', price: '₹320', originalPrice: '₹350', image: '🧴', discount: '8% OFF' },
  { id: 5, name: 'Vicks VapoRub 50ml', category: 'Over-The-Counter', price: '₹140', originalPrice: '₹155', image: '🌿', discount: '10% OFF' },
  { id: 6, name: 'Dettol Antiseptic Liquid 250ml', category: 'First Aid & Safety', price: '₹115', originalPrice: '₹125', image: '🛡️', discount: '8% OFF' },
];

export default function Medicines() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        
        {/* Header & Upload Prescription */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 justify-between items-start lg:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
              Pharmacy Store
            </div>
            <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight">
              Order Medicines
            </h1>
          </div>
          
          <div className="bg-white border text-left lg:text-right border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm w-full lg:w-auto">
            <div>
              <h3 className="font-bold text-slate-900">Have a Prescription?</h3>
              <p className="text-sm text-slate-500">Upload to order easily.</p>
            </div>
            <button className="px-6 py-2.5 bg-slate-900 w-full md:w-auto text-white text-sm font-bold rounded-xl shadow-sm hover:bg-slate-800 transition-colors whitespace-nowrap">
              Upload Prescription
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <input 
            type="text" 
            placeholder="Search for medicines, health products, brands..." 
            className="w-full bg-white border border-slate-200 pl-12 pr-4 py-4 rounded-xl shadow-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-medium text-slate-900"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-primary-dark transition-colors">
            Search
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sticky top-28">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                <SlidersHorizontal className="w-5 h-5 text-slate-700" />
                <h3 className="font-bold text-slate-900">Filters</h3>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 mb-3 uppercase tracking-wider">Categories</h4>
                  <div className="space-y-3">
                    {['Prescription Drugs', 'Over-The-Counter', 'First Aid & Safety', 'Chronic Care', 'Diabetes'].map((cat, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary" defaultChecked={i === 1} />
                        <span className="text-sm text-slate-600 group-hover:text-slate-900 font-medium">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h4 className="font-bold text-sm text-slate-900 mb-3 uppercase tracking-wider">Price Range</h4>
                  <div className="space-y-3">
                    {['Under ₹100', '₹100 - ₹500', '₹500 - ₹1000', 'Over ₹1000'].map((range, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-4 h-4 text-primary rounded border-slate-300 focus:ring-primary" />
                        <span className="text-sm text-slate-600 group-hover:text-slate-900 font-medium">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-slate-500 font-medium">Showing {products.length} products</p>
              <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:border-primary">
                <option>Sort by: Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Discount</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, idx) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col hover:border-primary/50 transition-colors shadow-sm group"
                >
                  <div className="relative mb-4">
                    <div className="w-full h-40 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 text-6xl group-hover:bg-primary-ultralight transition-colors">
                      {product.image}
                    </div>
                    <span className="absolute top-2 left-2 bg-red-100 text-red-700 text-[10px] font-bold px-2 py-1 rounded border border-red-200 tracking-wide uppercase">
                      {product.discount}
                    </span>
                  </div>
                  
                  <div className="mb-1 text-xs font-bold text-slate-400 uppercase tracking-widest">{product.category}</div>
                  <h3 className="font-bold text-slate-900 text-base leading-tight mb-4 flex-1">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-xl font-extrabold text-slate-900 tracking-tight">{product.price}</span>
                      <span className="text-xs text-slate-400 font-medium line-through">{product.originalPrice}</span>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors group">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
