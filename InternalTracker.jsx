import { motion } from 'framer-motion';
import {
  Workflow,
  ArrowRight,
  FileText,
  Bell,
  Users,
  Link2,
  LayoutDashboard
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: 'Unified operations view',
    desc: 'Live dashboards across departments with role-aware visibility and audit-ready history.'
  },
  {
    icon: FileText,
    title: 'Document intelligence',
    desc: 'Versioned files, approvals, and AI-assisted routing so nothing stalls in email threads.'
  },
  {
    icon: Bell,
    title: 'Proactive alerts',
    desc: 'SLA breaches, bottlenecks, and dependencies surface before they hit customer delivery.'
  },
  {
    icon: Users,
    title: 'Human-in-the-loop',
    desc: 'Tasks escalate with context so teams resolve exceptions without losing automation gains.'
  },
  {
    icon: Link2,
    title: 'Integrations-first',
    desc: 'API-first connectors to ERP, HRMS, and ticketing — aligned with enterprise security models.'
  }
];

export default function InternalTracker() {
  return (
    <div className="min-h-screen overflow-hidden bg-white pt-20">
      <section className="relative mx-4 mt-8 rounded-[4rem] bg-slate-950 py-32 text-white md:mx-12 md:rounded-[8rem] md:py-48">
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-24 px-8 lg:grid-cols-2 lg:px-12">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8 block text-xs font-black uppercase tracking-[0.35em] text-blue-400"
            >
              Operations intelligence
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="mb-12 text-6xl font-black leading-none tracking-tighter md:text-8xl lg:text-9xl"
            >
              Internal
              <br />
              <span className="text-blue-400">Tracker.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-16 max-w-xl text-xl leading-relaxed text-slate-400"
            >
              AI-powered tracking that connects workflows, documents, and departmental updates in real time — the same
              class of internal clarity showcased on leading R&amp;D-led technology sites.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="rounded-full bg-blue-600 px-10 py-4 text-sm font-black tracking-widest text-white transition hover:bg-white hover:text-slate-950"
              >
                Book a walkthrough
              </Link>
              <Link
                to="/products"
                className="rounded-full border border-white/20 px-10 py-4 text-sm font-black tracking-widest text-white/90 transition hover:bg-white/10"
              >
                All products
              </Link>
            </motion.div>
          </div>
          <div className="relative flex aspect-square items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-white/10"
            />
            <Workflow className="relative h-40 w-40 text-blue-400 md:h-52 md:w-52" strokeWidth={1} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mb-20 md:mb-28">
          <span className="mb-6 block text-xs font-black uppercase tracking-[0.35em] text-blue-600">Why teams adopt it</span>
          <h2 className="max-w-4xl text-5xl font-black tracking-tighter text-slate-950 md:text-7xl lg:text-8xl">
            From scattered updates to <span className="text-blue-600">one operational spine.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06 }}
              className="flex gap-5 rounded-3xl border border-slate-100 bg-slate-50/80 p-8 md:p-10"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                <f.icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="mb-3 text-xl font-black text-slate-950">{f.title}</h3>
                <p className="leading-relaxed text-slate-600">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Ready to pilot?</h2>
          <p className="mb-10 text-lg text-slate-600">
            Share your departments, tools, and compliance needs — we will propose a phased rollout.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-10 py-4 text-sm font-black uppercase tracking-widest text-white transition hover:bg-blue-600"
          >
            Get in touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
