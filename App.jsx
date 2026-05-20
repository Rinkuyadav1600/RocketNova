import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Blog from './pages/Blog';

// Product Pages
import SolarVista from './pages/products/SolarVista';
import BuildAxis from './pages/products/BuildAxis';
import HealthCare from './pages/products/HealthCare';
import PragyanAI from './pages/products/PragyanAI';
import CargoMonitoring from './pages/products/CargoMonitoring';
import VyuhShastra from './pages/products/VyuhShastra';
import InternalTracker from './pages/products/InternalTracker';
import Products from './pages/Products';

import Chatbot from './components/Chatbot';
import BackgroundEffects from './components/BackgroundEffects';
import AnimatedCursor from './components/AnimatedCursor';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/products" element={<Products />} />

          {/* Product Routes */}
          <Route path="/products/solarvista" element={<SolarVista />} />
          <Route path="/products/buildaxis" element={<BuildAxis />} />
          <Route path="/products/healthcare" element={<HealthCare />} />
          <Route path="/products/pragyanai" element={<PragyanAI />} />
          <Route path="/products/cargomonitoring" element={<CargoMonitoring />} />
          <Route path="/products/vyuhshastra" element={<VyuhShastra />} />
          <Route path="/products/internaltracker" element={<InternalTracker />} />

          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white text-slate-900 selection:bg-amber-500/30">
        <BackgroundEffects />
        <AnimatedCursor />
        <Navbar />
        <main className="flex-grow pt-20">
          <AnimatedRoutes />
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
