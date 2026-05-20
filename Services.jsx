import { motion } from 'framer-motion';
import { 
  Bot, Database, Code, LayoutDashboard, ShieldCheck, Globe, 
  ArrowRight, CheckCircle2, Zap, Smartphone, Cpu, BarChart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SERVICES = [
  { 
    icon: Bot, 
    title: 'Applied AI & Automation', 
    desc: 'Custom LLM integration, predictive analytics, and intelligent agent orchestration.', 
    color: 'text-blue-600', 
    bg: 'bg-blue-50',
    details: ['Natural Language Processing', 'Autonomous Agents', 'Predictive Modeling', 'Process Automation']
  },
  { 
    icon: Database, 
    title: 'Analytics & Insights', 
    desc: 'Transform complex data into clear, actionable intelligence with advanced BI tools.', 
    color: 'text-purple-600', 
    bg: 'bg-purple-50',
    details: ['Data Warehousing', 'Visual Analytics', 'Real-time Monitoring', 'Market Intelligence']
  },
  { 
    icon: Code, 
    title: 'Custom Web Systems', 
    desc: 'Enterprise-grade platforms built for scale, performance, and security.', 
    color: 'text-cyan-600', 
    bg: 'bg-cyan-50',
    details: ['Cloud Architecture', 'API Development', 'Microservices', 'SaaS Platforms']
  },
  { 
    icon: LayoutDashboard, 
    title: 'Industry SaaS', 
    desc: 'Specialized operational platforms for solar, construction, and healthcare.', 
    color: 'text-emerald-600', 
    bg: 'bg-emerald-50',
    details: ['SolarVista ERP', 'BuildAxis Management', 'Healthcare Systems', 'Logistics Portals']
  },
  { 
    icon: ShieldCheck, 
    title: 'R&D & Innovation', 
    desc: 'Bridging scientific exploration with business execution.', 
    color: 'text-amber-600', 
    bg: 'bg-amber-50',
    details: ['Patent Strategy', 'Rapid Prototyping', 'Academic Research', 'Product Labs']
  },
  { 
    icon: Globe, 
    title: 'Global Infrastructure', 
    desc: 'Trusted digital infrastructure for public sector and large-scale organizations.', 
    color: 'text-rose-600', 
    bg: 'bg-rose-50',
    details: ['Gov-Tech Solutions', 'Cyber Security', 'Network Optimization', 'Compliance Tech']
  },
];

export default function Services() {
  return (
    <div className="bg-white min-h-screen pt-20 pb-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs mb-6 block"
          >
            Our Expertise
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-slate-950 mb-12"
          >
            Capabilities <br /> that <span className="outline-text">Empower.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium"
          >
            We don't just provide services; we architect intelligent systems that solve the most complex business challenges.
          </motion.p>
        </div>
        
        {/* Background Decorative */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] pointer-events-none -z-10">
            <div className="w-full h-full border-[1px] border-slate-900 rounded-full scale-[1.5]" />
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          {SERVICES.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group relative flex flex-col md:flex-row gap-10 p-10 md:p-16 rounded-[3rem] bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all hover:bg-white hover:shadow-2xl"
            >
              <div className={`w-20 h-20 md:w-24 md:h-24 ${s.bg} rounded-3xl flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform`}>
                <s.icon className={`w-10 h-10 md:w-12 md:h-12 ${s.color}`} />
              </div>
              <div>
                <h3 className="text-3xl font-black mb-6 tracking-tight text-slate-950">{s.title}</h3>
                <p className="text-slate-500 mb-10 leading-relaxed font-medium">{s.desc}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {s.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-bold text-slate-700">{detail}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-slate-950 group-hover:text-blue-600 transition-colors">
                  Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Feature Section: 3D Visualization Placeholder */}
      <section className="py-48 mt-24 bg-slate-950 rounded-[4rem] md:rounded-[10rem] mx-4 sm:mx-8 md:mx-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-xs mb-8 block">Our Process</span>
            <h2 className="text-5xl md:text-7xl font-black mb-12 tracking-tighter leading-none">The Science of <br /> Engineering.</h2>
            <div className="space-y-12">
              {[
                { icon: Zap, t: 'Rapid Discovery', d: 'We analyze your legacy systems and identify critical bottlenecks within days.' },
                { icon: Cpu, t: 'Intelligence Layer', d: 'Adding a layer of custom AI that learns from your specific business data.' },
                { icon: ShieldCheck, t: 'Secure Scale', d: 'Deploying on high-availability cloud infrastructure with SOC2 compliance.' }
              ].map((step, i) => (
                <div key={i} className="flex gap-8 group">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black mb-2">{step.t}</h4>
                    <p className="text-slate-400 font-medium leading-relaxed">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative aspect-square bg-white/5 rounded-[5rem] border border-white/10 flex items-center justify-center p-12">
            {/* Reusing the idea of the stack or a complex visual */}
            <div className="w-full h-full rounded-[4rem] bg-gradient-to-br from-blue-600 to-indigo-700 opacity-20 blur-3xl absolute animate-pulse" />
            <div className="relative z-10 text-center">
                <BarChart className="w-48 h-48 text-blue-500 mb-8 mx-auto opacity-80" />
                <h3 className="text-4xl font-black tracking-tighter italic">99.9% Uptime <br /> Guaranteed.</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-48 text-center">
        <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-16 text-slate-950 italic">Ready to <span className="outline-text">Evolve?</span></h2>
        <Link to="/contact" className="inline-block bg-slate-950 text-white px-16 py-8 rounded-full text-2xl font-black hover:bg-blue-600 transition-all shadow-2xl shadow-blue-500/20">
          HIRE THE AGENCY
        </Link>
      </section>
    </div>
  );
}
