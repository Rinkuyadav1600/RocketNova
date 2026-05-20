import { motion } from 'framer-motion';
import { 
  Eye, CheckCircle2, ArrowRight, BarChart, Cpu, Database, 
  Search, ShieldCheck, Zap, Globe, LineChart, PieChart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: Database, title: 'Data Orchestration', desc: 'Seamlessly connect and unify data from hundreds of sources without writing a single line of code.' },
  { icon: Search, title: 'Instant Insights', desc: 'Natural language querying for complex datasets. Ask questions, get visual answers instantly.' },
  { icon: LineChart, title: 'Predictive Modeling', desc: 'Built-in ML models for forecasting trends and identifying future growth opportunities.' },
  { icon: ShieldCheck, title: 'Enterprise Security', desc: 'Military-grade encryption and role-based access control for all your business intelligence.' },
];

export default function VyuhShastra() {
  return (
    <div className="bg-white min-h-screen pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 md:py-48 bg-slate-950 text-white mx-4 sm:mx-8 md:mx-12 rounded-[4rem] md:rounded-[8rem] mt-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-violet-400 font-black uppercase tracking-[0.4em] text-xs mb-8 block"
            >
              Zero-Code Analytics
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-7xl md:text-9xl font-black mb-12 tracking-tighter leading-none"
            >
              Vyuh<span className="text-violet-500 italic">Shastra.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-slate-400 mb-16 max-w-xl leading-relaxed"
            >
              Zero-code analytics for smarter, faster insights. Empowering every team member to be a data scientist.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-6"
            >
              <Link to="/contact" className="bg-violet-600 text-white px-12 py-5 rounded-full font-black text-sm tracking-widest hover:bg-white hover:text-violet-600 transition-all">
                GET STARTED
              </Link>
              <div className="flex items-center gap-4 text-slate-500">
                <div className="w-12 h-[1px] bg-slate-800" />
                <span className="text-[10px] font-black uppercase tracking-widest">Enterprise Analytics v1.2</span>
              </div>
            </motion.div>
          </div>

          <div className="relative aspect-square">
            <PieChart className="w-48 h-48 text-violet-500 opacity-20 blur-3xl absolute" />
            <Eye className="w-48 h-48 text-violet-500" />
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-48 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-32">
          <span className="text-violet-600 font-black uppercase tracking-[0.4em] text-xs mb-6 block">Capabilities</span>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-950">Intelligent <span className="outline-text">Insights.</span></h2>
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
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-violet-600 mb-12 shadow-sm group-hover:bg-violet-600 group-hover:text-white transition-colors">
                <f.icon className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-950">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium mb-10">{f.desc}</p>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-300">
                Data Strategy Optimization <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-60 text-center bg-white">
        <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-20 italic">Modernize your <br /> <span className="outline-text">Data Strategy.</span></h2>
        <Link to="/contact" className="inline-block bg-violet-600 text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-slate-950 transition-all shadow-2xl shadow-violet-500/40">
          HIRE THE AGENCY
        </Link>
      </section>
    </div>
  );
}
