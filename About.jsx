import { motion } from 'framer-motion';
import { 
  Rocket, Target, Eye, Users, Award, ShieldCheck, 
  ArrowRight, Globe, Zap, Cpu, Search, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-white min-h-screen pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 lg:py-48 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs mb-8 block"
          >
            The RocketNova Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.8] text-slate-950 mb-16"
          >
            Engineering <br /> <span className="outline-text italic">Tomorrow.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-3xl text-slate-500 max-w-4xl mx-auto leading-relaxed font-medium"
          >
            We are a multidisciplinary R&D agency dedicated to bridging the gap between scientific exploration and real-world business execution.
          </motion.p>
        </div>
        
        {/* Background Decorative */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none -z-10">
            <div className="w-full h-full border-[2px] border-slate-900 rounded-full scale-[1.5]" />
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32 md:py-48 bg-slate-50 mx-4 sm:mx-8 md:mx-12 rounded-[4rem] md:rounded-[8rem]">
        <div className="max-w-7xl mx-auto px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32">
                <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-10 shadow-xl shadow-blue-600/20">
                        <Target className="w-8 h-8" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Our Mission.</h2>
                    <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium">To empower organizations with intelligent systems that deliver measurable impact. We simplify complexity through research-driven engineering and purposeful innovation.</p>
                </motion.div>
                
                <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="w-16 h-16 bg-slate-950 text-white rounded-2xl flex items-center justify-center mb-10 shadow-xl shadow-slate-950/20">
                        <Eye className="w-8 h-8" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Our Vision.</h2>
                    <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-medium">To be the global benchmark for applied research and AI automation, creating a future where technology is an invisible but powerful force for progress.</p>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-48 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
                <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs mb-8 block">Our Philosophy</span>
                <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12 text-slate-950">Evidence <br /> Over <span className="outline-text">Hype.</span></h2>
                <p className="text-xl text-slate-500 leading-relaxed font-medium mb-12">We don't build features; we solve problems. Every line of code and every design decision is backed by rigorous research and testing.</p>
                
                <div className="space-y-8">
                    {[
                        { icon: Search, t: 'Discovery First', d: 'We analyze before we build.' },
                        { icon: Cpu, t: 'Technical Excellence', d: 'Performance and security are non-negotiable.' },
                        { icon: Sparkles, t: 'Human Centric', d: 'Technology that feels natural and intuitive.' }
                    ].map((p, i) => (
                        <div key={i} className="flex gap-6 items-center group">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <p.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900">{p.t}</h4>
                                <p className="text-sm text-slate-400 font-medium">{p.d}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="relative aspect-square bg-slate-950 rounded-[5rem] overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-40 grayscale"
                    alt="Innovation"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                <div className="absolute bottom-12 left-12 right-12">
                    <div className="text-4xl md:text-5xl font-black text-white italic tracking-tighter leading-none mb-4">Innovation is a <br /> disciplined <br /> practice.</div>
                    <div className="w-12 h-1 bg-blue-600" />
                </div>
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-60 text-center bg-white">
        <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-20 italic">Join the <br /> <span className="outline-text">Revolution.</span></h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="inline-block bg-slate-950 text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-blue-600 transition-all shadow-2xl">
                WORK WITH US
            </Link>
            <Link to="/portfolio" className="inline-block bg-white text-slate-950 border-2 border-slate-950 px-16 py-8 rounded-full text-2xl font-black hover:bg-slate-50 transition-all">
                VIEW WORK
            </Link>
        </div>
      </section>
    </div>
  );
}
