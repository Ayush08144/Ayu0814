import { Pill, HeartPulse, Activity, ShieldPlus, Clock, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Prescription Refills',
    description: 'Fast and accurate dispensing of your prescribed medications by certified pharmacists.',
    icon: Pill,
  },
  {
    title: 'Over-The-Counter',
    description: 'A wide range of everyday healthcare and wellness products for the whole family.',
    icon: ShieldPlus,
  },
  {
    title: 'Health Consultations',
    description: 'Expert advice on medication management, side effects, and general wellness.',
    icon: HeartPulse,
  },
  {
    title: 'Medical Supplies',
    description: 'First aid kits, monitors, and essential medical equipment for home care.',
    icon: Activity,
  },
  {
    title: '24/7 Availability',
    description: 'Access to critical medicines around the clock, when you need them the most.',
    icon: Clock,
  },
  {
    title: 'Home Delivery',
    description: 'Get your medicines delivered right to your doorstep safely across Bengaluru.',
    icon: Truck,
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Comprehensive Healthcare Services
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            More than just a pharmacy. We are dedicated to providing complete care and support for your health journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-slate-100">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border-b sm:border-b-0 sm:border-r border-slate-100 flex flex-col justify-center bg-white hover:bg-slate-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mb-4 text-primary">
                <service.icon className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-900 mb-1 uppercase text-xs tracking-wider">{service.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
