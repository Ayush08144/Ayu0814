import { ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  return (
    <div className="bg-slate-50 min-h-[calc(100vh-5rem)] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <h1 className="font-display text-4xl font-bold text-slate-900 mb-8 tracking-tight">
          Your Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 overflow-hidden">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-slate-900">Items in Cart (2)</h3>
            </div>

            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center p-2 border border-slate-200">
                  <span className="text-4xl text-slate-300">💊</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">Paracetamol 500mg Strip</h4>
                  <p className="text-sm text-slate-500 mt-1 flex gap-4">
                    <span>Qty: 2</span>
                    <span>Strip of 15 tablets</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-slate-900">₹60</p>
                  <button className="text-red-500 hover:text-red-700 transition-colors p-2 mt-1">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex gap-4 items-center pt-6 border-t border-slate-50">
                <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center p-2 border border-slate-200">
                  <span className="text-4xl text-slate-300">🧴</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">Cetaphil Gentle Skin Cleanser</h4>
                  <p className="text-sm text-slate-500 mt-1 flex gap-4">
                    <span>Qty: 1</span>
                    <span>125ml Bottle</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-slate-900">₹320</p>
                  <button className="text-red-500 hover:text-red-700 transition-colors p-2 mt-1">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bill Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sticky top-28">
              <h3 className="font-bold text-slate-900 pb-4 border-b border-slate-100 mb-4">Cart Summary</h3>
              
              <div className="space-y-3 mb-6 text-sm text-slate-600 font-medium">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span className="text-slate-900">₹380</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-primary tracking-tight">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span className="text-slate-900">₹19</span>
                </div>
              </div>

              <div className="flex justify-between items-end pb-6 border-b border-slate-100 mb-6">
                <span className="font-bold text-slate-900 font-display text-lg">Total Amount</span>
                <span className="font-extrabold text-2xl text-slate-900 tracking-tight">₹399</span>
              </div>

              <button className="w-full bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 hover:bg-primary-dark transition-all">
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="mt-4 text-center">
                <Link to="/medicines" className="text-sm font-bold text-primary hover:text-primary-dark transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
