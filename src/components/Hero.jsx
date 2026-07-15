import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Users, Briefcase, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from './Button';
import Badge from './Badge';

function Hero({ onSearchFocus }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-6 md:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        
        {/* Left Column - Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.45 }}
          className="text-center sm:text-left"
        >
          <div className="flex justify-center sm:justify-start">
            <Badge icon={<Sparkles size={14} />} text="Curated opportunities for ambitious talent" />
          </div>
          
          <h1 className="mt-4 sm:mt-6 max-w-2xl text-3xl font-semibold tracking-tight text-white 
                         sm:text-4xl md:text-5xl lg:text-6xl
                         leading-tight sm:leading-tight">
            Discover your next <br className="hidden sm:block" />
            <span className="text-cyan-300 relative inline-block 
                           hover:scale-105 transition-transform duration-300
                           hover:text-cyan-200">
              career milestone
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-300 
                             group-hover:w-full transition-all duration-500"></span>
            </span>
            .
          </h1>
          
          <p className="mt-4 sm:mt-5 max-w-xl text-base sm:text-lg leading-relaxed sm:leading-8 
                        text-slate-400 mx-auto sm:mx-0
                        hover:text-slate-300 transition-colors duration-300">
            Explore premium roles from leading global companies with a refined, glassy experience designed for modern job seekers.
          </p>

          {/* Buttons - Mobile Stack, Desktop Row */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 
                         items-center sm:items-start">
            <Link to="/jobs" className="w-full sm:w-auto group">
              <Button 
                onClick={onSearchFocus}
                className="w-full sm:w-auto transform transition-all duration-300 
                         hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]
                         active:scale-95"
              >
                <span className="flex items-center justify-center gap-2">
                  Explore Jobs
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>
            </Link>
            <Link to="/about" className="w-full sm:w-auto">
              <Button 
                variant="secondary"
                className="w-full sm:w-auto transform transition-all duration-300 
                         hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]
                         active:scale-95"
              >
                View Companies
              </Button>
            </Link>
          </div>

          {/* Stats Cards - Mobile Stack, Desktop Row */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 
                         items-center sm:items-start">
            <div className="w-full sm:w-auto rounded-2xl border border-white/10 
                          bg-white/5 backdrop-blur-xl px-4 py-3
                          transform transition-all duration-300 
                          hover:scale-105 hover:border-cyan-400/30 
                          hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]
                          group cursor-default">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-cyan-300">
                <TrendingUp size={16} className="group-hover:rotate-12 transition-transform duration-300" />
                <span className="text-sm font-medium">2.4k+ active opportunities</span>
              </div>
            </div>
            <div className="w-full sm:w-auto rounded-2xl border border-white/10 
                          bg-white/5 backdrop-blur-xl px-4 py-3
                          transform transition-all duration-300 
                          hover:scale-105 hover:border-cyan-400/30 
                          hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]
                          group cursor-default">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-cyan-300">
                <Users size={16} className="group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm font-medium">18k+ successful matches</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Featured Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.45, delay: 0.1 }} 
          className="mt-6 lg:mt-0 rounded-[32px] border border-white/10 
                    bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-900 
                    p-4 sm:p-6 shadow-[0_30px_80px_rgba(6,182,212,0.15)] 
                    backdrop-blur-xl
                    transform transition-all duration-500 
                    hover:scale-[1.02] hover:shadow-[0_40px_100px_rgba(6,182,212,0.25)]
                    hover:border-cyan-400/30"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-0 
                         sm:justify-between">
            <div className="text-center sm:text-left">
              <p className="text-sm text-cyan-300 flex items-center gap-2 justify-center sm:justify-start">
                <Sparkles size={14} className="animate-pulse" />
                Featured company spotlight
              </p>
              <h2 className="mt-1 sm:mt-2 text-xl sm:text-2xl font-semibold text-white 
                           hover:text-cyan-100 transition-colors duration-300">
                Northstar Labs
              </h2>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 
                          text-cyan-300 transform transition-all duration-300 
                          hover:scale-110 hover:rotate-12 hover:bg-cyan-500/20
                          cursor-pointer">
              <Sparkles size={18} />
            </div>
          </div>

          {/* Job Card */}
          <div className="mt-4 sm:mt-8 rounded-3xl border border-white/10 
                        bg-slate-950/70 p-4 sm:p-5
                        transform transition-all duration-300 
                        hover:border-cyan-400/30 hover:bg-slate-950/90
                        hover:shadow-[inset_0_0_30px_rgba(6,182,212,0.05)]
                        group">
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start 
                          gap-3 sm:gap-0 sm:justify-between">
              <div className="text-center sm:text-left">
                <p className="font-medium text-white text-base sm:text-lg 
                           group-hover:text-cyan-300 transition-colors duration-300">
                  Senior Product Engineer
                </p>
                <p className="mt-1 text-sm text-slate-400 flex items-center gap-2 
                           justify-center sm:justify-start">
                  <Briefcase size={14} />
                  Remote • Full Time • $180k+
                </p>
              </div>
              <span className="rounded-full border border-cyan-400/20 
                             bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300
                             transform transition-all duration-300 
                             hover:scale-110 hover:bg-cyan-500/20 
                             hover:border-cyan-400/40 cursor-pointer
                             animate-pulse hover:animate-none">
                ● Hiring
              </span>
            </div>

            {/* Bottom Section */}
            <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center 
                          gap-3 sm:gap-0 sm:justify-between text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <Star size={14} className="text-yellow-400" />
                4.9/5 average rating
                <span className="hidden sm:inline text-slate-600">•</span>
              </span>
              <a 
                className="flex items-center gap-2 font-medium text-cyan-300 
                         transition-all duration-300 hover:text-cyan-200 
                         hover:gap-3 group/link"
                href="#latest"
              >
                See role 
                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
          </div>

          {/* Decorative Progress Bar */}
          <div className="mt-4 sm:mt-5 h-1 w-full bg-slate-700/50 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "65%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-cyan-400 to-cyan-600 
                       rounded-full relative
                       after:absolute after:inset-0 after:bg-gradient-to-r 
                       after:from-transparent after:via-white/20 after:to-transparent
                       after:animate-shimmer"
            />
          </div>
          <p className="mt-2 text-xs text-slate-500 text-center sm:text-left">
            ⚡ 65% of positions filled this month
          </p>
        </motion.div>
      </div>

      {/* Add custom animation styles */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  );
}

export default Hero;