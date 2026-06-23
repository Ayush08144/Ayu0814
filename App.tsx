import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Medicines from './pages/Medicines';
import Wellness from './pages/Wellness';
import Consultation from './pages/Consultation';
import About from './pages/About';
import Pricing from './pages/Pricing';
import LabTests from './pages/LabTests';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Reminders from './pages/Reminders';
import SymptomChecker from './pages/SymptomChecker';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/medicines" element={<Medicines />} />
            <Route path="/wellness" element={<Wellness />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/about" element={<About />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/lab-tests" element={<LabTests />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

