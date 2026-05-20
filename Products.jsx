import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function Products() {
  return (
    <div className="min-h-screen bg-slate-50 pb-32 pt-28 text-slate-900 md:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center md:mb-24"
        >
          <span className="mb-4 inline-block text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
            Featured products
          </span>
          <h1 className="text-4xl font-black tracking-tighter text-slate-950 sm:text-6xl md:text-7xl">
            Intelligent platforms. <span className="text-blue-600">Real impact.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-slate-500">
            Industry-specific systems for healthcare, logistics, solar EPC, education, analytics, and internal operations —
            built like{' '}
            <a
              href="https://www.mythoquantum.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-slate-800 underline decoration-blue-400 decoration-2 underline-offset-4 hover:text-blue-600"
            >
              MythoQuantum Explorers
            </a>
            -class delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.45 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl bg-slate-900 shadow-lg md:rounded-3xl"
            >
              <Link to={`/products/${p.slug}`} className="block h-full">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-75 transition-opacity duration-500 group-hover:opacity-95`}
                />
                <div className="relative z-10 flex h-64 flex-col justify-between p-6 md:h-72 md:p-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                    <p.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-white/85">{p.category}</span>
                    <h2 className="mt-2 text-xl font-black leading-tight text-white md:text-2xl">{p.name}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-white/85">{p.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1 border-b border-white/50 pb-1 text-xs font-bold uppercase tracking-wider text-white/95">
                      Explore product <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center justify-center gap-6 rounded-[2rem] border border-slate-200 bg-white p-10 text-center md:flex-row md:text-left"
        >
          <p className="max-w-xl text-lg font-medium text-slate-600">
            Not sure which product fits? Tell us about your workflows and we will map the right stack.
          </p>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-slate-950 px-8 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-600"
          >
            Discuss your challenge <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
