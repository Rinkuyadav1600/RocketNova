import { motion } from 'framer-motion';

export default function Portfolio() {
  const projects = [
    { title: 'E-Commerce Platform', category: 'Web Dev', desc: 'A high-performance modern e-commerce platform.' },
    { title: 'HealthTracker App', category: 'App Dev', desc: 'Cross-platform app for tracking fitness metrics.' },
    { title: 'SupportBot AI', category: 'AI Chatbot', desc: 'Intelligent support bot reducing ticket times by 60%.' },
    { title: 'FinTech Dashboard', category: 'UI/UX Design', desc: 'Beautiful data visualization for finance.' }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-4xl md:text-6xl font-extrabold text-center mb-20 text-slate-900">
          Our Portfolio
        </motion.h1>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden group">
              <div className="h-64 bg-slate-100 flex items-center justify-center border-b border-slate-100 group-hover:bg-slate-200 transition-colors">
                <span className="text-slate-400 font-medium">Project Image Placeholder</span>
              </div>
              <div className="p-8">
                <div className="text-sm text-accent-gold font-bold mb-3 tracking-wider uppercase">{p.category}</div>
                <h2 className="text-2xl font-bold mb-3 text-slate-900">{p.title}</h2>
                <p className="text-slate-600 mb-8 leading-relaxed">{p.desc}</p>
                <div className="flex space-x-4">
                  <button className="neon-btn-primary flex-1 shadow-md shadow-yellow-500/20">Live Demo</button>
                  <button className="neon-btn-secondary flex-1 shadow-md shadow-slate-900/20">Case Study</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
