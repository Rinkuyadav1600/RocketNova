import { motion } from 'framer-motion';
import { ArrowRight, Search, Calendar, User, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const POSTS = [
  {
    title: 'Agentic ROI 2026: Why Architecture Beats Tools',
    excerpt:
      'Is your enterprise stuck in pilot purgatory? Why agentic ROI in 2026 requires a shift from AI tools to native AI architecture — and how to structure teams around it.',
    date: 'Jan 8, 2026',
    author: 'RocketNova Strategy',
    readTime: '12 min read',
    tag: 'Strategy',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop'
  },
  {
    title: "India's Solar Surge Is Outpacing the Way EPC Companies Operate",
    excerpt:
      'Record capacity additions demand operational clarity: unified financial control, field visibility, and one spine across survey to commissioning.',
    date: 'Dec 18, 2025',
    author: 'RocketNova Energy',
    readTime: '10 min read',
    tag: 'Solar',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop'
  },
  {
    title: 'From Smart Tools to Intelligent Teams',
    excerpt:
      'How AI, automation, and analytics close operational fractures in fast-growing infrastructure and energy enterprises — Part 2: org design.',
    date: 'Nov 22, 2025',
    author: 'RocketNova Labs',
    readTime: '9 min read',
    tag: 'Operations',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2000&auto=format&fit=crop'
  }
];

export default function Blog() {
  return (
    <div className="pt-20 pb-32">
      {/* Blog Hero */}
      <section className="bg-slate-50 py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-black uppercase tracking-widest text-blue-600 shadow-sm"
            >
                <Clock className="w-3.5 h-3.5" />
                <span>Weekly Insights</span>
            </motion.div>
            <h1 className="mb-8 text-6xl font-black tracking-tighter text-slate-950 md:text-8xl">
              RocketNova <br /> Insights.
            </h1>
            <p className="mx-auto mb-12 max-w-2xl text-xl font-medium text-slate-500">
              Research-grounded perspectives on AI architecture, solar EPC operations, and intelligent enterprise systems — in
              the spirit of leading R&amp;D-led technology teams.
            </p>
            
            <div className="group relative mx-auto max-w-2xl">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600" />
                <input 
                    type="text" 
                    placeholder="Search articles..." 
                    className="w-full rounded-[32px] border border-slate-200 bg-white py-5 pl-16 pr-8 text-lg shadow-xl shadow-slate-200/50 transition-all focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                />
            </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-white p-4 rounded-[48px] border border-slate-100 shadow-2xl">
            <div className="aspect-[4/3] rounded-[40px] overflow-hidden">
                <img src={POSTS[0].image} alt="Featured" className="w-full h-full object-cover" />
            </div>
            <div className="pr-8">
                <span className="mb-6 block text-xs font-black uppercase tracking-widest text-blue-600">{POSTS[0].tag}</span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-tight text-slate-950">{POSTS[0].title}</h2>
                <p className="text-slate-500 text-lg mb-10 leading-relaxed">{POSTS[0].excerpt}</p>
                <div className="flex items-center gap-6 mb-10">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-400"><Calendar className="w-4 h-4" /> {POSTS[0].date}</div>
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-400"><User className="w-4 h-4" /> {POSTS[0].author}</div>
                </div>
                <Link to="/blog" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-10 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-600 group">
                    Read full story <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
            </div>
        </div>
      </section>

      {/* Post Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
            <h3 className="text-4xl font-black tracking-tighter text-slate-950">Recent Articles</h3>
            <div className="flex gap-4">
                {['All', 'AI', 'Tech', 'Design'].map(t => (
                    <button key={t} type="button" className="rounded-full border border-slate-200 px-6 py-2 text-sm font-bold transition-all hover:bg-blue-600 hover:text-white">{t}</button>
                ))}
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {POSTS.map((p, i) => (
                <motion.div key={i} whileHover={{ y: -10 }} className="group">
                    <div className="aspect-[16/10] rounded-3xl overflow-hidden mb-8 border border-slate-100 shadow-lg">
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">{p.tag}</span>
                        <span className="text-[10px] font-bold text-slate-400">{p.readTime}</span>
                    </div>
                    <h4 className="mb-4 text-2xl font-black leading-tight text-slate-950 transition-colors group-hover:text-blue-600">{p.title}</h4>
                    <p className="text-slate-500 text-sm mb-8 line-clamp-2">{p.excerpt}</p>
                    <Link to="/blog" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900 transition-all group-hover:gap-3 group-hover:text-blue-600">
                        Read more <ChevronRight className="h-4 w-4 text-blue-500" />
                    </Link>
                </motion.div>
            ))}
        </div>
      </section>

      {/* Newsletter Bottom */}
      <section className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-none">Don't miss a beat.</h2>
                <p className="text-slate-400 text-xl mb-12 max-w-xl mx-auto">Get our latest insights delivered directly to your inbox every Monday.</p>
                <div className="max-w-md mx-auto flex gap-4">
                    <input type="email" placeholder="email@company.com" className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white focus:border-blue-500 focus:outline-none" />
                    <button type="button" className="rounded-2xl bg-blue-600 px-8 py-4 text-sm font-black text-white transition-colors hover:bg-white hover:text-slate-950">Subscribe</button>
                </div>
            </div>
            {/* Background Accent */}
            <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
        </div>
      </section>
    </div>
  );
}
