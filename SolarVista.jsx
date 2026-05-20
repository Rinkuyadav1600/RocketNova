import { motion } from 'framer-motion';
import { 
  Sun, CheckCircle2, ArrowRight, ShieldCheck, Zap, Globe, 
  BarChart, Cpu, LayoutDashboard, Database, Smartphone
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: BarChart, title: 'Real-time Monitoring', desc: 'Live data from every panel across all your installations.' },
  { icon: Cpu, title: 'Predictive Maintenance', desc: 'AI-driven alerts before components fail, reducing downtime by 40%.' },
  { icon: LayoutDashboard, title: 'Project Management', desc: 'End-to-end EPC workflow from survey to commissioning.' },
  { icon: Database, title: 'Compliance & Reports', desc: 'Automated generation of safety and compliance documentation.' },
];

export default function SolarVista() {
  return (
    <div className="bg-white min-h-screen pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 md:py-48 bg-slate-950 text-white mx-4 sm:mx-8 md:mx-12 rounded-[4rem] md:rounded-[8rem] mt-8">
        <div className="max-w-7xl mx-auto px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-amber-500 font-black uppercase tracking-[0.4em] text-xs mb-8 block"
            >
              Industry Leading SaaS
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-7xl md:text-9xl font-black mb-12 tracking-tighter leading-none"
            >
              Solar<span className="text-amber-500 italic">Vista.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl text-slate-400 mb-16 max-w-xl leading-relaxed"
            >
              Bringing clarity and control to large-scale solar EPC operations with our intelligent ERP platform.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex gap-6"
            >
              <Link to="/contact" className="bg-amber-500 text-slate-950 px-12 py-5 rounded-full font-black text-sm tracking-widest hover:bg-white transition-all">
                BOOK A DEMO
              </Link>
              <div className="flex items-center gap-4 text-slate-500">
                <div className="w-12 h-[1px] bg-slate-800" />
                <span className="text-[10px] font-black uppercase tracking-widest">Version 4.2.0</span>
              </div>
            </motion.div>
          </div>

          <div className="relative aspect-square">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-white/5 border-dashed"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sun className="w-48 h-48 text-amber-500 opacity-20 blur-xl absolute" />
              <Sun className="w-48 h-48 text-amber-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-48 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-32">
          <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs mb-6 block">Capabilities</span>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-950">Built for <span className="outline-text">Scale.</span></h2>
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
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-blue-600 mb-12 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <f.icon className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-950">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium mb-10">{f.desc}</p>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-300">
                Advanced Module <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats & Trust */}
      <section className="py-48 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-24 items-center">
                <div className="lg:col-span-1">
                    <h3 className="text-4xl font-black tracking-tighter mb-8">Trusted by Global <br /> EPC Majors.</h3>
                    <p className="text-slate-500 font-medium leading-relaxed">SolarVista is currently managing over 12GW of solar assets worldwide.</p>
                </div>
                <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-12">
                    {[
                        { v: '12GW+', l: 'Capacity Managed' },
                        { v: '500+', l: 'Live Projects' },
                        { v: '30%', l: 'ROI Increase' }
                    ].map((s, i) => (
                        <div key={i}>
                            <div className="text-5xl md:text-7xl font-black text-slate-950 mb-4">{s.v}</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{s.l}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Mini App Preview Placeholder */}
      <section className="py-48 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
            <div className="relative aspect-video bg-slate-900 rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl border-8 border-slate-100">
                <img 
                    src="https://images.unsplash.com/photo-1551288049-bbdac8a28a1e?q=80&w=2000&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-50 grayscale"
                    alt="SolarVista Dashboard"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-2xl">
                        <ArrowRight className="w-10 h-10" />
                    </div>
                </div>
            </div>
            <p className="mt-16 text-slate-400 font-black uppercase tracking-[0.4em] text-xs">Live Dashboard Preview</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-60 text-center bg-white">
        <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-20 italic">Modernize your <br /> <span className="outline-text">Solar Workflow.</span></h2>
        <Link to="/contact" className="inline-block bg-blue-600 text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-slate-950 transition-all shadow-2xl shadow-blue-500/40">
          REQUEST ACCESS
        </Link>
      </section>
    </div>
  );
}
