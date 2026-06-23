import { Bell, Plus, Clock, CheckCircle2, Circle, Pill, Calendar as CalendarIcon, Info } from 'lucide-react';
import { motion } from 'motion/react';

const schedule = [
  {
    timeOfDay: 'Morning',
    time: '08:00 AM',
    meds: [
      { name: 'Thyroxine', dosage: '50mcg', type: 'Tablet', taken: true, note: 'Take on an empty stomach' },
      { name: 'Vitamin D3', dosage: '1000 IU', type: 'Capsule', taken: true, note: 'After breakfast' }
    ]
  },
  {
    timeOfDay: 'Afternoon',
    time: '01:30 PM',
    meds: [
      { name: 'Metformin', dosage: '500mg', type: 'Tablet', taken: false, note: 'With lunch' }
    ]
  },
  {
    timeOfDay: 'Evening',
    time: '08:30 PM',
    meds: [
      { name: 'Atorvastatin', dosage: '10mg', type: 'Tablet', taken: false, note: 'After dinner' },
      { name: 'Aspirin', dosage: '75mg', type: 'Tablet', taken: false, note: 'With water' }
    ]
  }
];

export default function Reminders() {
  return (
    <div className="bg-slate-50 min-h-[calc(100vh-5rem)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-light text-primary-dark rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
              Medication Tracker
            </div>
            <h1 className="font-display text-4xl font-bold text-slate-900 tracking-tight">
              Daily Reminders
            </h1>
          </div>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-bold shadow-sm hover:bg-slate-800 transition-colors">
            <Plus className="w-5 h-5" />
            Add Medication
          </button>
        </div>

        {/* Weekly Calendar Strip */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-10 flex justify-between items-center overflow-x-auto gap-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
            const isToday = day === 'Wed';
            return (
              <div key={day} className={`flex flex-col items-center justify-center w-16 h-20 rounded-2xl flex-shrink-0 cursor-pointer transition-colors ${isToday ? 'bg-primary text-white shadow-lg shadow-emerald-100' : 'bg-slate-50 border border-slate-100 text-slate-500 hover:border-primary-light'}`}>
                <span className={`text-xs font-bold uppercase tracking-wider mb-1 ${isToday ? 'text-emerald-100' : 'text-slate-400'}`}>{day}</span>
                <span className={`text-xl font-bold ${isToday ? 'text-white' : 'text-slate-900'}`}>{14 + i}</span>
              </div>
            );
          })}
        </div>

        {/* Progress Card */}
        <div className="bg-primary-ultralight border border-primary-light rounded-3xl p-6 shadow-sm mb-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-white shadow-sm flex items-center justify-center bg-primary text-white font-bold text-xl">
              2/5
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg tracking-tight">Today's Progress</h3>
              <p className="text-slate-500 text-sm">You have 3 more medications to take today.</p>
            </div>
          </div>
          <Bell className="w-8 h-8 text-primary-dark opacity-50 hidden sm:block" />
        </div>

        {/* Schedule List */}
        <div className="space-y-10">
          {schedule.map((slot, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-slate-400" />
                <h3 className="font-bold text-slate-900 text-xl tracking-tight">{slot.timeOfDay}</h3>
                <span className="text-sm font-medium text-slate-500 bg-slate-200 px-3 py-1 rounded-full">{slot.time}</span>
              </div>
              
              <div className="space-y-4 pl-4 md:pl-8 border-l-2 border-slate-200">
                {slot.meds.map((med, i) => (
                  <div key={i} className={`relative bg-white rounded-2xl border p-5 flex items-center gap-5 transition-shadow shadow-sm hover:shadow-md ${med.taken ? 'border-primary-light bg-primary-ultralight' : 'border-slate-200'}`}>
                    <button className="flex-shrink-0 focus:outline-none">
                      {med.taken ? (
                        <CheckCircle2 className="w-8 h-8 text-primary" />
                      ) : (
                        <Circle className="w-8 h-8 text-slate-300 hover:text-primary transition-colors" />
                      )}
                    </button>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-bold text-lg tracking-tight ${med.taken ? 'text-slate-700 line-through decoration-slate-300' : 'text-slate-900'}`}>{med.name}</h4>
                        <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase tracking-wider">{med.dosage}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><Pill className="w-4 h-4" /> {med.type}</span>
                        <span className="flex items-center gap-1"><Info className="w-4 h-4" /> {med.note}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
