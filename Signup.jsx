import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Signup() {
  return (
    <div className="bg-slate-50 min-h-[90vh] py-32 flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-10 max-w-md w-full mx-4">
        <h1 className="text-3xl font-extrabold mb-8 text-center text-slate-900">Create Account</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
            <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
            <input type="password" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-all" />
          </div>
          <button className="neon-btn-primary w-full mt-8 shadow-md shadow-yellow-500/20 text-lg">Sign Up</button>
        </form>
        <p className="text-center mt-8 text-slate-600">
          Already have an account? <Link to="/login" className="text-accent-gold font-bold hover:underline">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
}
