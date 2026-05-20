import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Code, Smartphone, Bot, Zap, PenTool, CheckCircle2, 
  Star, Quote, Rocket, Globe, ShieldCheck, Sparkles, Plus, Minus,
  Mail, ExternalLink, Play, Search, ChevronRight,
  ArrowUpRight, BarChart, Users, Award, MapPin, Clock, Phone, Send,
  Database, Cloud, LineChart, Building2, LayoutDashboard,
  BookOpen, Calendar
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';

// ==================== DATA (ACCURATE TO MYTHOQUANTUM.COM) ====================
const SERVICES = [
  { icon: Bot, title: 'Applied AI & Automation', desc: 'Custom LLM integration, predictive analytics, and intelligent agent orchestration for business efficiency.', color: 'text-blue-600', bg: 'bg-blue-50', features: ['LLM Agents', 'Predictive Models', 'RPA'] },
  { icon: Database, title: 'Analytics & Insights', desc: 'Transform complex data into clear, actionable intelligence with zero-code and advanced BI tools.', color: 'text-purple-600', bg: 'bg-purple-50', features: ['VyuhShastra', 'BI Dashboards', 'Data Lakes'] },
  { icon: Code, title: 'Custom Web Systems', desc: 'Enterprise-grade platforms built for scale, performance, and security.', color: 'text-cyan-600', bg: 'bg-cyan-50', features: ['React/Next.js', 'Cloud Backend', 'API-First'] },
  { icon: LayoutDashboard, title: 'Industry SaaS', desc: 'Specialized operational platforms for solar, construction, logistics, and healthcare.', color: 'text-emerald-600', bg: 'bg-emerald-50', features: ['SolarVista', 'BuildAxis', 'HIMS'] },
  { icon: ShieldCheck, title: 'R&D & Innovation', desc: 'Bridging scientific exploration with business execution to create future-ready solutions.', color: 'text-amber-600', bg: 'bg-amber-50', features: ['Research', 'Prototyping', 'IP Creation'] },
  { icon: Globe, title: 'Government & Enterprise', desc: 'Trusted digital infrastructure for public sector and large-scale organizations.', color: 'text-rose-600', bg: 'bg-rose-50', features: ['KSIE', 'Compliance', 'High Security'] },
];

const SERVICE_PILLS = [
  'Research & Development',
  'AI Solutions',
  'Process Automation',
  'Data Analytics & Modelling'
];

const BLOG_INSIGHTS = [
  {
    title: 'Agentic ROI 2026: Why Architecture Beats Tools',
    excerpt:
      'Is your enterprise stuck in pilot purgatory? Why agentic ROI in 2026 requires a shift from AI tools to native AI architecture.',
    tag: 'Strategy',
    to: '/blog'
  },
  {
    title: "India's Solar Surge Is Outpacing the Way EPC Companies Operate",
    excerpt:
      'Record capacity additions demand operational clarity — unified financial control and field visibility across the EPC lifecycle.',
    tag: 'Solar',
    to: '/blog'
  },
  {
    title: 'From Smart Tools to Intelligent Teams',
    excerpt:
      'How AI, automation, and analytics close operational fractures in fast-growing infrastructure and energy enterprises.',
    tag: 'Operations',
    to: '/blog'
  }
];

const HIGHLIGHTS = [
  {
    title: 'Global Solar Expo Varanasi 2026',
    desc: 'Showcasing SolarVista among leading voices in the solar industry, engaging with businesses across EPC, manufacturing, and distribution — presented as a unified path to operational clarity, financial control, and scalable growth.',
    tag: 'Event'
  },
  {
    title: 'UAE-India CEPA Council (UICC)',
    desc: 'RocketNova presented its R&D-driven product direction to Mr. Ahmed Aljneibi, Director of the UAE-India CEPA Council — aligning innovation with cross-border enterprise opportunity.',
    tag: 'Partnership'
  },
  {
    title: 'Kerala State Industrial Enterprises Ltd.',
    desc: 'A landmark public-sector partnership: digital infrastructure and enterprise platforms built to the highest standards of security, transparency, and delivery — inspired by the same rigour as leading national R&D-led teams.',
    tag: 'Government',
    featured: true
  }
];

const WHY_CHOOSE = [
  { icon: Users, title: 'Transparent Partnerships', desc: 'Co-creating solutions through transparent, multidisciplinary partnerships.' },
  { icon: LineChart, title: 'Actionable Intelligence', desc: 'Transforming complex data into clear, actionable intelligence.' },
  { icon: Award, title: 'Purposeful Innovation', desc: 'Grounded in evidence and delivering purposeful innovation.' },
  { icon: Rocket, title: 'Measurable Outcomes', desc: 'Driving sustainable growth through meaningful outcomes.' },
];

const TEAM = [
  { name: 'Aryan Sharma', role: 'Founder & CEO', image: 'AS', bio: 'Leading R&D and strategic vision.' },
  { name: 'Sarah Miller', role: 'Head of AI', image: 'SM', bio: 'Pioneering LLM integrations.' },
  { name: 'Leo Zhang', role: 'Design Director', image: 'LZ', bio: 'Crafting intuitive product experiences.' },
];

const TESTIMONIALS = [
  { name: 'Mr. Ahmed Aljneibi', role: 'Director, UAE-India CEPA Council', text: 'RocketNova demonstrated exceptional R&D capability and product vision.' },
  { name: 'KSIE Official', role: 'Kerala State Industrial Enterprises Ltd.', text: 'A trusted partner for government digital transformation initiatives.' },
];

const STATS = [
  { label: 'Research Papers', value: 25, suffix: '+', icon: BookOpen },
  { label: 'Enterprise Clients', value: 50, suffix: '+', icon: Building2 },
  { label: 'Govt. Partnerships', value: 5, suffix: '+', icon: Award },
  { label: 'Data Processed', value: 100, suffix: 'TB+', icon: Database }
];

// ==================== REUSABLE COMPONENTS ====================
const IsometricStack = ({ mouseX = 0, mouseY = 0 }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center perspective-[2000px]">
      <motion.div 
        initial={{ rotateX: 50, rotateZ: -45, y: 100, opacity: 0 }}
        animate={{ 
          y: 0, 
          opacity: 1,
          rotateX: 50 + (mouseY * 10),
          rotateZ: -45 + (mouseX * 10)
        }}
        transition={{ duration: 1.5, ease: "easeOut", opacity: { duration: 1 } }}
        className="relative w-[300px] h-[400px] transition-transform duration-700"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Layer 1 (Bottom - Glow) */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 bg-blue-500/30 blur-[80px] rounded-full translate-z-[-100px]"
        />

        {/* Layer 2 (White Layer) */}
        <motion.div 
          animate={{ translateZ: [40, 60, 40] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-white/90 backdrop-blur-md rounded-[40px] shadow-2xl border border-white/50 p-8 flex flex-col justify-end"
        >
          <div className="w-12 h-12 bg-slate-100 rounded-xl mb-4" />
          <div className="w-full h-2 bg-slate-100 rounded-full mb-2" />
          <div className="w-2/3 h-2 bg-slate-100 rounded-full" />
        </motion.div>

        {/* Layer 3 (Blue Layer) */}
        <motion.div 
          animate={{ translateZ: [80, 110, 80] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className={`absolute inset-0 bg-blue-600 rounded-[40px] shadow-2xl border border-blue-400/30 p-8 flex flex-col justify-between`}
        >
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 bg-white/20 rounded-lg" />
            <div className="w-10 h-10 bg-white/20 rounded-full" />
          </div>
          <div className="space-y-3">
            <div className="w-full h-3 bg-white/20 rounded-full" />
            <div className="w-1/2 h-3 bg-white/20 rounded-full" />
          </div>
        </motion.div>

        {/* Layer 4 (Top - Glass) */}
        <motion.div 
          animate={{ translateZ: [130, 170, 130] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute inset-0 bg-white/10 backdrop-blur-[2px] rounded-[40px] border border-white/40 shadow-inner overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
          <motion.div 
            animate={{ x: [-100, 400] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-20 h-full bg-white/20 skew-x-[-20deg]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

const Counter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      const duration = 2000;
      const stepTime = duration / 50;
      const increment = end / 50;
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const SectionTitle = ({ subtitle, title, centered = false }) => (
  <div className={`mb-16 md:mb-24 ${centered ? 'text-center' : ''}`}>
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="text-blue-600 font-black uppercase tracking-[0.3em] text-[11px] md:text-xs mb-4 md:mb-6 block"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] text-slate-950"
    >
      {title}
    </motion.h2>
  </div>
);

// ==================== MAIN HOME COMPONENT ====================
export default function Home() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth) - 0.5;
    const y = (clientY / innerHeight) - 0.5;
    setMousePos({ x, y });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      const time = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).format(new Date());
      setLocalTime(time);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="text-slate-900 font-body selection:bg-blue-600 selection:text-white overflow-x-hidden"
    >

      {/* ===== HERO SECTION ===== */}
      <section ref={heroRef} className="relative pt-32 pb-24 md:pt-40 lg:pt-56 lg:pb-48 overflow-hidden bg-white">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-3/5 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-100 text-slate-900 text-[10px] font-black uppercase tracking-widest mb-8 shadow-sm"
              >
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                <span>R&D Driven. Enterprise Ready.</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="text-6xl sm:text-8xl md:text-9xl lg:text-[7rem] xl:text-[8rem] font-black mb-6 md:mb-10 tracking-tighter leading-[0.9] text-slate-950"
              >
                Transforming <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 animate-gradient">Research into Real-World Intelligence.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-lg sm:text-xl md:text-2xl text-slate-500 mb-6 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                We bridge scientific exploration and business execution to build intelligent systems that deliver measurable impact.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8 }}
                className="mb-8 text-base font-medium leading-relaxed text-slate-600 max-w-2xl mx-auto lg:mx-0 md:text-lg"
              >
                We design intelligent solutions rooted in research and driven by real-world impact — at the intersection of applied research, AI, analytics, and automation — turning complex challenges into scalable, data-powered systems tailored to each organization.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.6 }}
                className="mb-10 flex flex-wrap justify-center gap-2 lg:justify-start md:mb-12"
              >
                {SERVICE_PILLS.map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-wider text-slate-700 shadow-sm md:text-[11px]"
                  >
                    {label}
                  </span>
                ))}
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
              >
                <Link to="/contact" className="w-full sm:w-auto px-10 md:px-14 py-4 md:py-5 text-base md:text-lg group shadow-xl shadow-blue-600/25 font-black bg-slate-950 text-white hover:bg-blue-600 transition-all rounded-full flex items-center justify-center gap-3">
                  Get in touch <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/services"
                  className="w-full sm:w-auto px-10 md:px-14 py-4 md:py-5 text-base md:text-lg font-black rounded-full border-2 border-slate-200 text-slate-900 transition hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-2"
                >
                  Discuss your challenge <ArrowRight className="w-5 h-5 opacity-60" />
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="mt-8 flex flex-col items-center gap-2 lg:items-start"
              >
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-blue-500 text-blue-500" />
                  ))}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 md:text-[10px]">
                  Trusted by industry and government partners
                </span>
              </motion.div>
            </div>

            <div className="lg:w-2/5 relative mt-24 lg:mt-0 min-h-[500px]">
                <IsometricStack mouseX={mousePos.x} mouseY={mousePos.y} />
                
                {/* Floating Badge */}
                <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-6 -right-6 md:-top-10 md:-right-8 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl border border-slate-100 z-20 text-center"
                >
                    <div className="text-2xl md:text-4xl font-black text-slate-950 mb-0.5 md:mb-1">R&D</div>
                    <div className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">Driven Innovation</div>
                </motion.div>
            </div>
          </div>
        </motion.div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
            <div className="w-full h-full border-l border-slate-900" />
        </div>
      </section>

      {/* ===== MARQUEE TICKER ===== */}
      <section className="py-12 md:py-16 lg:py-20 bg-slate-950 overflow-hidden whitespace-nowrap border-y border-white/10">
        <div className="flex animate-marquee-slow">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="flex items-center mx-10 md:mx-16">
                    <span className="text-4xl md:text-6xl font-black text-white/10 uppercase italic tracking-tighter hover:text-blue-500/20 transition-colors cursor-default">ROCKETNOVA</span>
                    <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-blue-500/20 mx-6 md:mx-10" />
                </div>
            ))}
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="py-24 md:py-36 lg:py-48 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle subtitle="Capabilities" title="Where ideas evolve into intelligent solutions." />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {SERVICES.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-8 md:p-10 lg:p-12 rounded-[2rem] md:rounded-[3rem] bg-white border border-slate-100 hover:border-blue-300 hover:shadow-[0_30px_60px_-20px_rgba(59,130,246,0.2)] transition-all group cursor-default"
              >
                <div className={`w-16 h-16 md:w-20 md:h-20 ${s.bg} rounded-2xl md:rounded-[28px] flex items-center justify-center mb-8 md:mb-12 group-hover:rotate-6 transition-transform`}>
                  <s.icon className={`w-8 h-8 md:w-10 md:h-10 ${s.color}`} />
                </div>
                <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 tracking-tight">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-6 md:mb-10 font-medium text-sm md:text-base">{s.desc}</p>
                <div className="flex flex-wrap gap-2">
                    {s.features.map(f => (
                        <span key={f} className="text-[9px] md:text-[10px] font-black uppercase tracking-wider text-slate-400 bg-slate-50 px-2.5 py-1.5 rounded-full">{f}</span>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS SECTION ===== */}
      <section id="featured-products" className="py-24 md:py-36 lg:py-48 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-6">
                <SectionTitle subtitle="Featured Products" title="Intelligent Platforms. Real Impact." />
                <Link to="/products" className="mb-3 text-slate-950 font-black text-xs md:text-sm uppercase tracking-widest flex items-center gap-2 group border-b-2 border-slate-950 pb-1.5 hover:text-blue-600 hover:border-blue-600 transition-colors">
                    View all products <ArrowUpRight className="w-4 h-5 group-hover:rotate-45 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {PRODUCTS.map((p, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.5 }}
                        whileHover={{ y: -8 }}
                        className="group relative bg-slate-900 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg"
                    >
                        <Link to={`/products/${p.slug}`} className="block h-full">
                            <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-70 group-hover:opacity-90 transition-opacity duration-500`} />
                            <div className="relative z-10 p-6 md:p-8 h-64 md:h-72 flex flex-col justify-between">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                    <p.icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-wider text-white/80">{p.category}</span>
                                    <h4 className="text-xl md:text-2xl font-black text-white mt-2 leading-tight">{p.name}</h4>
                                    <p className="text-white/80 text-sm mt-2 line-clamp-2">{p.desc}</p>
                                    <div className="mt-4 inline-flex items-center gap-1 text-white/90 text-xs font-bold uppercase tracking-wider border-b border-white/50 pb-1">
                                        Learn More <ChevronRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ===== LATEST INSIGHTS (MYTHOQUANTUM-STYLE) ===== */}
      <section className="border-y border-slate-100 bg-slate-50 py-24 md:py-36 lg:py-48">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
            <SectionTitle subtitle="Resources" title="Latest insights." />
            <Link
              to="/blog"
              className="mb-1 flex items-center gap-2 border-b-2 border-slate-950 pb-1.5 text-xs font-black uppercase tracking-widest text-slate-950 transition hover:border-blue-600 hover:text-blue-600 md:text-sm"
            >
              View all posts <ArrowUpRight className="h-4 w-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {BLOG_INSIGHTS.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl md:rounded-[2.5rem] md:p-10"
              >
                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-blue-700">
                    {post.tag}
                  </span>
                  <Calendar className="h-4 w-4 text-slate-300" aria-hidden />
                </div>
                <h3 className="mb-4 text-xl font-black leading-snug tracking-tight text-slate-950 md:text-2xl">{post.title}</h3>
                <p className="mb-8 flex-grow text-sm font-medium leading-relaxed text-slate-500 md:text-base">{post.excerpt}</p>
                <Link
                  to={post.to}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900 transition group-hover:gap-3 group-hover:text-blue-600"
                >
                  Read more <ChevronRight className="h-4 w-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US + TRUSTED BY ===== */}
      <section className="bg-white py-24 md:py-36 lg:py-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                <div>
                    <SectionTitle subtitle="Why Choose Us" title="Co-creating solutions through transparent partnerships." />
                    <p className="text-lg md:text-xl text-slate-500 mb-12 leading-relaxed">We design intelligent solutions rooted in research and driven by real-world impact. Our work lies at the intersection of applied research, AI, analytics, and automation.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {WHY_CHOOSE.map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-black text-slate-900 mb-1">{item.title}</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 border border-slate-100 shadow-xl">
                    <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-10 text-center">Trusted by</h3>
                    <div className="flex flex-wrap justify-center gap-x-10 gap-y-6">
                        {['Solar Industry Leaders', 'Govt. of Kerala', 'UAE-India CEPA Council', 'Healthcare Networks', 'Construction Majors'].map((org, i) => (
                            <div key={i} className="text-slate-400 font-black text-xs uppercase tracking-widest">{org}</div>
                        ))}
                    </div>
                    <div className="mt-12 pt-10 border-t border-slate-100">
                        <div className="grid grid-cols-2 gap-6 text-center">
                            {STATS.slice(0, 2).map((s, i) => (
                                <div key={i}>
                                    <div className="text-2xl md:text-3xl font-black text-slate-950"><Counter value={s.value} suffix={s.suffix} /></div>
                                    <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mt-1">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* ===== HIGHLIGHTS / MILESTONES ===== */}
      <section className="py-24 md:py-36 lg:py-48 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle subtitle="Milestones" title="Recognized for Innovation." centered />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {HIGHLIGHTS.map((h, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -8 }}
                        className={`p-8 rounded-2xl md:rounded-3xl border transition-all ${h.featured ? 'bg-slate-950 border-slate-800 text-white shadow-2xl' : 'bg-white border-slate-100 hover:border-blue-200 shadow-sm'}`}
                    >
                        <div className={`inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider mb-6 ${h.featured ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700'}`}>
                            {h.tag}
                        </div>
                        <h4 className={`text-xl md:text-2xl font-black mb-4 tracking-tight ${h.featured ? 'text-white' : 'text-slate-950'}`}>{h.title}</h4>
                        <p className={`text-sm leading-relaxed mb-6 ${h.featured ? 'text-slate-400' : 'text-slate-500'}`}>{h.desc}</p>
                        <Link to="#" className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest ${h.featured ? 'text-blue-400' : 'text-slate-700'}`}>
                            Read Story <ArrowRight className="w-3 h-3" />
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ===== STATS COUNTER SECTION ===== */}
      <section className="py-20 md:py-32 bg-slate-950 text-white mx-4 sm:mx-8 md:mx-12 rounded-3xl md:rounded-[5rem] mb-24 md:mb-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-20 text-center">
                {STATS.map((s, i) => (
                    <div key={i} className="group">
                        <div className="w-14 h-14 md:w-16 md:h-16 bg-white/5 rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                            <s.icon className="w-7 h-7 md:w-8 md:h-8" />
                        </div>
                        <div className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-2">
                            <Counter value={s.value} suffix={s.suffix} />
                        </div>
                        <div className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{s.label}</div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* ===== TEAM SECTION ===== */}
      <section className="py-24 md:py-36 lg:py-48 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <SectionTitle subtitle="Our Minds" title="The Minds Behind the Innovation." centered />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
                {TEAM.map((t, i) => (
                    <motion.div key={i} whileHover={{ y: -10 }} className="group">
                        <div className="w-40 h-40 md:w-56 md:h-56 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full mx-auto mb-6 md:mb-8 flex items-center justify-center text-4xl md:text-5xl font-black text-slate-300 border-4 border-white shadow-xl group-hover:border-blue-100 transition-all">
                            {t.image}
                        </div>
                        <h4 className="text-2xl md:text-3xl font-black mb-1 text-slate-950">{t.name}</h4>
                        <p className="text-blue-600 font-bold mb-3 uppercase tracking-widest text-xs">{t.role}</p>
                        <p className="text-slate-500 text-sm max-w-xs mx-auto">{t.bio}</p>
                        <div className="flex justify-center gap-5 mt-6">
                            <Users className="w-5 h-5 text-slate-300 hover:text-blue-500 cursor-pointer transition-colors" />
                            <Send className="w-5 h-5 text-slate-300 hover:text-blue-500 cursor-pointer transition-colors" />
                            <Globe className="w-5 h-5 text-slate-300 hover:text-blue-500 cursor-pointer transition-colors" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-24 md:py-36 lg:py-48 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle subtitle="Impact" title="Client Voices." centered />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {TESTIMONIALS.map((t, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-8 md:p-12 bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-lg relative overflow-hidden group">
                        <Quote className="absolute -bottom-4 -right-4 w-24 h-24 text-slate-50 opacity-50 group-hover:text-blue-50 transition-colors" />
                        <p className="text-lg md:text-xl font-medium text-slate-700 mb-8 leading-relaxed italic">"{t.text}"</p>
                        <div className="flex items-center gap-5">
                            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-400 text-lg">{t.name.charAt(0)}</div>
                            <div>
                                <h4 className="text-lg font-black text-slate-950">{t.name}</h4>
                                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">{t.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* ===== GLOBAL LOCATION & LIVE TIME ===== */}
      <section className="py-24 md:py-36 lg:py-48 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-950 rounded-2xl md:rounded-[3rem] lg:rounded-[5rem] p-8 md:p-16 lg:p-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2/3 h-full opacity-5 pointer-events-none">
                    <Globe className="w-full h-full text-white" />
                </div>
                
                <div className="lg:w-1/2 relative z-10 text-center lg:text-left">
                    <span className="text-blue-500 font-black uppercase tracking-widest text-xs mb-6 block">Innovation Hub</span>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">Building the future from the Silicon Valley of India.</h2>
                    
                    <div className="space-y-8 mb-10">
                        <div className="flex items-center justify-center lg:justify-start gap-6">
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-blue-500"><MapPin className="w-6 h-6" /></div>
                            <div className="text-left">
                                <h4 className="text-white font-black text-xl">Bangalore HQ</h4>
                                <p className="text-slate-400 text-sm">Innovation Campus, Electronic City</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start gap-6">
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-blue-500"><Clock className="w-6 h-6" /></div>
                            <div className="text-left">
                                <h4 className="text-white font-black text-xl">{localTime || 'Loading...'}</h4>
                                <p className="text-slate-400 text-xs uppercase tracking-widest">Agency Live Time (IST)</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 w-full aspect-square bg-white/5 rounded-2xl md:rounded-3xl border border-white/10 p-6 md:p-8 relative">
                    <div className="w-full h-full rounded-xl md:rounded-2xl bg-[url('https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=2300&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-5 h-5 bg-blue-500 rounded-full animate-ping" />
                        <div className="absolute w-3 h-3 bg-blue-500 rounded-full" />
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-24 md:py-36 lg:py-48 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-16 md:mb-24 text-center text-slate-950">Any <br /> Questions?</h2>
            <div className="space-y-4">
                {[
                    { q: 'How does your R&D process work?', a: 'We begin with deep research and discovery, then prototype solutions in our innovation lab before full-scale development.' },
                    { q: 'Can you integrate with existing systems?', a: 'Absolutely. Our platforms are API-first and designed for seamless integration with your current ERP, CRM, or legacy systems.' },
                    { q: 'Do you work with government organizations?', a: 'Yes, we have active partnerships with state and international government bodies, adhering to the highest standards of security and compliance.' }
                ].map((item, i) => (
                    <div key={i} className="bg-slate-50 rounded-2xl md:rounded-3xl overflow-hidden border border-slate-100 transition-all">
                        <button 
                            onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                            className="w-full p-6 md:p-8 lg:p-10 flex justify-between items-center text-left"
                        >
                            <span className="text-xl md:text-2xl font-black tracking-tight">{item.q}</span>
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0 ml-4 ${activeFaq === i ? 'bg-blue-600 text-white' : 'bg-white text-slate-400'}`}>
                                {activeFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            </div>
                        </button>
                        <AnimatePresence>
                            {activeFaq === i && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <p className="px-6 md:px-8 lg:px-10 pb-6 md:pb-8 lg:pb-10 text-slate-500 text-base md:text-lg leading-relaxed font-medium">{item.a}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* ===== CO-CREATE CTA (ALIGNED WITH MYTHOQUANTUM.COM) ===== */}
      <section className="bg-white py-28 text-center md:py-40 lg:py-52">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-6 inline-block text-[11px] font-black uppercase tracking-[0.35em] text-blue-600"
          >
            Partner with us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-8 text-4xl font-black leading-[1.05] tracking-tighter text-slate-950 sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Co-create the future of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">intelligent systems.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="mx-auto mb-12 max-w-2xl text-lg font-medium text-slate-500 md:text-xl"
          >
            Partner with our team to design AI-driven solutions rooted in applied research — tailored to your
            organization&rsquo;s roadmap and delivery reality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.5 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <Link
              to="/contact"
              className="w-full rounded-full bg-slate-950 px-12 py-4 text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-600 sm:w-auto md:py-5 md:text-base"
            >
              Get in touch
            </Link>
            <Link
              to="/services"
              className="w-full rounded-full border-2 border-slate-200 px-12 py-4 text-sm font-black uppercase tracking-widest text-slate-900 transition hover:border-blue-500 hover:text-blue-600 sm:w-auto md:py-5 md:text-base"
            >
              Discuss your challenge
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== MINI CONTACT BAR (FLOATING) ===== */}
      <div className="fixed bottom-6 left-6 z-[100] hidden lg:flex items-center gap-4 bg-white p-3 rounded-2xl shadow-2xl border border-slate-100">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white"><Phone className="w-5 h-5" /></div>
        <div className="pr-3">
          <div className="text-[9px] font-black uppercase tracking-widest text-slate-400">Inquire Now</div>
          <div className="text-sm font-black text-slate-950">+91 98765 43210</div>
        </div>
      </div>
    </div>
  );
}