import { motion } from 'framer-motion';
import { 
  Building2, CheckCircle2, ArrowRight, HardHat, Hammer, Ruler, 
  Layers, Map, Briefcase, FileText, TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: Layers, title: 'BIM Integration', desc: 'Seamlessly connect your 3D models with real-time field progress data.' },
  { icon: HardHat, title: 'Resource Management', desc: 'Optimize labor and equipment allocation across multiple sites.' },
  { icon: Map, title: 'Geospatial Tracking', desc: 'Visual site progress tracking with high-resolution drone mapping.' },
  { icon: TrendingUp, title: 'Cost Control', desc: 'Budget tracking and variance analysis for every project phase.' },
];

export default function BuildAxis() {
  return (
    <div className="bg-white min-h-screen pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 md:py-48 bg-slate-900 text-white mx-4 sm:mx-8 md:mx-12 rounded-[4rem] md:rounded-[8rem] mt-8 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale" />
        <div className="max-w-7xl mx-auto px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-emerald-400 font-black uppercase tracking-[0.4em] text-xs mb-8 block"
            >
              Construction & Real Estate
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-7xl md:text-9xl font-black mb-12 tracking-tighter leading-none"
            >
              Build<span className="text-emerald-400 italic">Axis.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-slate-400 mb-16 max-w-xl leading-relaxed"
            >
              The digital core for modern construction enterprises. Orchestrate your entire portfolio with precision.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-6"
            >
              <Link to="/contact" className="bg-emerald-500 text-slate-950 px-12 py-5 rounded-full font-black text-sm tracking-widest hover:bg-white transition-all">
                REQUEST DEMO
              </Link>
              <div className="flex items-center gap-4 text-slate-500">
                <div className="w-12 h-[1px] bg-slate-700" />
                <span className="text-[10px] font-black uppercase tracking-widest">Enterprise v2.0</span>
              </div>
            </motion.div>
          </div>

          <div className="relative aspect-square bg-white/5 rounded-[4rem] border border-white/10 flex items-center justify-center">
            <Building2 className="w-48 h-48 text-emerald-400 opacity-20 blur-2xl absolute" />
            <Building2 className="w-48 h-48 text-emerald-400" />
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-48 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-32">
          <span className="text-emerald-600 font-black uppercase tracking-[0.4em] text-xs mb-6 block">The Platform</span>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-950">Precise <span className="outline-text">Execution.</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {FEATURES.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-16 rounded-[4rem] bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-2xl transition-all"
            >
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-emerald-600 mb-12 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <f.icon className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-950">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium mb-10">{f.desc}</p>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-300">
                Site Ops Integration <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-60 text-center bg-white">
        <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-20 italic">Master your <br /> <span className="outline-text">Portfolio.</span></h2>
        <Link to="/contact" className="inline-block bg-emerald-600 text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-slate-950 transition-all shadow-2xl shadow-emerald-500/40">
          GET A QUOTE
        </Link>
      </section>
    </div>
  );
}
