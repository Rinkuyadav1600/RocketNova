import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Paperclip,
  Loader2,
  CheckCircle2,
  ArrowRight,
  Building2
} from 'lucide-react';
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const SERVICE_OPTIONS = [
  '',
  'Applied AI & Automation',
  'Analytics & Insights',
  'Custom Web Systems',
  'Industry SaaS',
  'R&D & Innovation',
  'Government & Enterprise',
  'General inquiry'
];

const inputClass =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20';

const labelClass = 'mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500';

export default function Contact() {
  const fileRef = useRef(null);
  const [status, setStatus] = useState({ type: null, text: '' });
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: '',
    message: ''
  });

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: null, text: '' });
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('phone', form.phone);
      fd.append('subject', form.subject);
      fd.append('service', form.service);
      fd.append('message', form.message);
      const file = fileRef.current?.files?.[0];
      if (file) fd.append('attachment', file);

      const res = await fetch(`${API_BASE}/api/v1/contact`, {
        method: 'POST',
        body: fd
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus({ type: 'error', text: data.message || 'Something went wrong.' });
        return;
      }

      setStatus({ type: 'ok', text: 'Thank you. We will get back to you shortly.' });
      setForm({ name: '', email: '', phone: '', subject: '', service: '', message: '' });
      setFileName('');
      if (fileRef.current) fileRef.current.value = '';
    } catch {
      setStatus({ type: 'error', text: 'Network error. Is the API server running?' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 pt-28 text-slate-900 md:pb-32 md:pt-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center md:mb-20"
        >
          <span className="mb-4 inline-block text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
            Get in touch
          </span>
          <h1 className="text-4xl font-black tracking-tighter text-slate-950 sm:text-6xl md:text-7xl">
            Start a conversation.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium text-slate-500">
            Share your goals, timeline, and any supporting documents. Our team responds to business inquiries within one
            working day.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50 md:p-10 lg:p-12">
              <h2 className="mb-8 text-2xl font-black tracking-tight text-slate-950 md:text-3xl">Project inquiry</h2>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="name">
                      Full name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) => setField('name', e.target.value)}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="email">
                      Work email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                      className={inputClass}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="phone">
                      Phone <span className="font-normal normal-case text-slate-400">(optional)</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setField('phone', e.target.value)}
                      className={inputClass}
                      placeholder="+91 …"
                    />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="service">
                      Area of interest
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => setField('service', e.target.value)}
                      className={`${inputClass} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`
                      }}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt || 'general'} value={opt}>
                          {opt || 'Select…'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="subject">
                    Subject
                  </label>
                  <input
                    id="subject"
                    required
                    value={form.subject}
                    onChange={(e) => setField('subject', e.target.value)}
                    className={inputClass}
                    placeholder="e.g. SolarVista rollout for our EPC team"
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setField('message', e.target.value)}
                    className={`${inputClass} resize-y min-h-[140px]`}
                    placeholder="Brief context, scope, and how we can help."
                  />
                </div>

                <div>
                  <span className={labelClass}>Attachment</span>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                      className="sr-only"
                      id="attachment"
                      onChange={() => setFileName(fileRef.current?.files?.[0]?.name || '')}
                    />
                    <label
                      htmlFor="attachment"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-400 hover:bg-blue-50/50"
                    >
                      <Paperclip className="h-4 w-4 shrink-0 text-blue-600" />
                      {fileName || 'PDF, Word, or image — max 5 MB'}
                    </label>
                    {fileName ? (
                      <button
                        type="button"
                        className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600"
                        onClick={() => {
                          if (fileRef.current) fileRef.current.value = '';
                          setFileName('');
                        }}
                      >
                        Remove file
                      </button>
                    ) : null}
                  </div>
                </div>

                {status.type ? (
                  <div
                    className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${
                      status.type === 'ok'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                    role="status"
                  >
                    {status.type === 'ok' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : null}
                    {status.text}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-slate-950 py-4 text-base font-black text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-600 disabled:pointer-events-none disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send inquiry
                      <Send className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <div className="rounded-[2rem] border border-slate-100 bg-slate-950 p-8 text-white md:p-10">
              <div className="mb-6 flex items-center gap-3">
                <Building2 className="h-8 w-8 text-blue-400" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">RocketNova</span>
              </div>
              <p className="text-lg font-medium leading-relaxed text-slate-300">
                Enterprise builds, product partnerships, and RFP responses — route everything here and we will align the
                right leads.
              </p>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-blue-400 hover:text-blue-300"
              >
                View capabilities <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-md md:p-10">
              <h3 className="mb-6 text-lg font-black text-slate-950">Direct channels</h3>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">Email</p>
                    <a href="mailto:contact@rocketnova.in" className="font-bold text-slate-900 hover:text-blue-600">
                      contact@rocketnova.in
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">Phone</p>
                    <p className="font-bold text-slate-900">+91-XXXXXXXXXX</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">Office</p>
                    <p className="font-bold text-slate-900">Mumbai, India</p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
