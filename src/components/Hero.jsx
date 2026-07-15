import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from './Button';
import Badge from './Badge';

function Hero({ onSearchFocus }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <Badge icon={<Sparkles size={14} />} text="Curated opportunities for ambitious talent" />
        <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Discover your next <span className="text-cyan-300">career milestone</span>.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-400">
          Explore premium roles from leading global companies with a refined, glassy experience designed for modern job seekers.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/jobs">
            <Button onClick={onSearchFocus}>Explore Jobs</Button>
          </Link>
          <Link to="/about">
            <Button variant="secondary">View Companies</Button>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <TrendingUp size={16} />
              <span className="text-sm font-medium">2.4k+ active opportunities</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <Users size={16} />
              <span className="text-sm font-medium">18k+ successful matches</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, delay: 0.1 }} className="rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-900 p-6 shadow-[0_30px_80px_rgba(6,182,212,0.15)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-cyan-300">Featured company spotlight</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Northstar Labs</h2>
          </div>
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-cyan-300">
            <Sparkles size={18} />
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/70 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-white">Senior Product Engineer</p>
              <p className="mt-1 text-sm text-slate-400">Remote • Full Time • $180k+</p>
            </div>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">Hiring</span>
          </div>
          <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
            <span>4.9/5 average rating</span>
            <a className="flex items-center gap-2 font-medium text-cyan-300 transition hover:text-cyan-200" href="#latest">
              See role <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
