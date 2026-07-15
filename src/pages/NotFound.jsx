import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] px-4 text-slate-100">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-2xl rounded-[32px] border border-white/10 bg-slate-900/70 p-10 text-center shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl">
        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.4 }} className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-500/10 text-4xl font-semibold text-cyan-300">
          404
        </motion.div>
        <h1 className="mt-6 text-3xl font-semibold text-white sm:text-4xl">Page not found</h1>
        <p className="mt-4 text-lg leading-8 text-slate-400">The page you are looking for seems to have wandered off.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
          <ArrowLeft size={16} /> Go Home
        </Link>
      </motion.div>
    </div>
  );
}

export default NotFound;
