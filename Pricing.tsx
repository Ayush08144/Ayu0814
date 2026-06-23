import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const plans = [
  {
    name: 'Basic Checkup',
    price: '₹299',
    period: 'per visit',
    description: 'A quick health screening including BP, sugar levels, and basic consultation.',
    features: [
      'Blood Pressure check',
      'Blood Sugar test',
      'BMI Calculation',
      '10-min pharmacist consultation'
    ],
    popular: false,
    buttonText: 'Book Now'
  },
  {
    name: 'Green Leaf Membership',
    price: '₹999',
    period: 'per year',
    description: 'Exclusive benefits, free deliveries, and discounts for our regular customers.',
    features: [
      'Free express home delivery',
      '10% off on generic medicines',
      '5% off on baby & wellness products',
      'Free monthly basic checkup',
      'Priority support line'
    ],
    popular: true,
    buttonText: 'Join Membership'
  },
  {
    name: 'Family Care Plan',
    price: '₹2499',
    period: 'per year',
    description: 'Comprehensive coverage and consultations for the entire household (up to 4 people).',
    features: [
      'All Membership benefits',
      'Covers up to 4 family members',
      'Quarterly comprehensive health report',
      'Diet & nutrition consultation',
      'Zero convenience fees'
    ],
    popular: false,
    buttonText: 'Get Family Plan'
  }
];

export default function Pricing() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
            Plans & Memberships
          </div>
          <h1 className="font-display text-4xl font-bold text-slate-900 mb-6 tracking-tight">
            Transparent Pricing. Valuable Care.
          </h1>
          <p className="text-lg text-slate-500 font-normal leading-relaxed">
            Choose a plan that best fits your healthcare needs. Save more on regular medicines with our exclusive annual memberships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 flex flex-col ${
                plan.popular 
                  ? 'border-2 border-primary shadow-2xl shadow-emerald-100 scale-100 md:scale-105 z-10' 
                  : 'border border-slate-200 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">{plan.name}</h3>
              <p className="text-sm text-slate-500 mb-6 flex-grow">{plan.description}</p>
              
              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900 tracking-tight">{plan.price}</span>
                <span className="text-sm font-medium text-slate-500">/{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-3.5 rounded-xl font-bold transition-colors mt-auto ${
                  plan.popular 
                    ? 'bg-primary text-white shadow-lg shadow-emerald-100 hover:bg-primary-dark' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                {plan.buttonText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
