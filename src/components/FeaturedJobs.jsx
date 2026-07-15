import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Clock, Briefcase } from 'lucide-react';
import JobCard from './JobCard';

function FeaturedJobs({ jobs }) {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      {/* Header Section */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400 
                           flex items-center gap-2">
              <Sparkles size={14} className="animate-pulse" />
              Featured roles
            </span>
            <span className="hidden sm:inline h-4 w-px bg-slate-700"></span>
            <span className="text-xs text-slate-500 hidden sm:inline">
              <Clock size={12} className="inline mr-1" />
              Updated daily
            </span>
          </div>
          
          <h2 className="group mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold text-white 
                       hover:text-cyan-100 transition-colors duration-300
                       relative inline-block">
            Handpicked opportunities
            {/* Decorative underline */}
            <span className="absolute -bottom-1 left-0 w-full h-0.5 
                           bg-gradient-to-r from-cyan-400/0 via-cyan-400/50 to-cyan-400/0
                           scale-x-0 group-hover:scale-x-100 transition-transform duration-700">
            </span>
          </h2>
          
          {/* Mobile stat - visible only on small screens */}
          <div className="mt-2 flex items-center justify-center sm:hidden gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Briefcase size={12} />
              {jobs.length} roles
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center gap-1">
              <TrendingUp size={12} className="text-green-400" />
              Active
            </span>
          </div>
        </div>
        
        <p className="max-w-md text-sm leading-relaxed sm:leading-7 text-slate-400 
                     text-center sm:text-left mx-auto sm:mx-0
                     hover:text-slate-300 transition-colors duration-300
                     px-4 sm:px-0">
          Premium roles curated for professionals who want high-impact teams and modern work environments.
        </p>
      </div>

      {/* Jobs Grid - Responsive */}
      <motion.div 
        className="grid gap-4 sm:gap-5 
                   grid-cols-1 
                   sm:grid-cols-2 
                   lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {jobs.map((job, index) => (
          <motion.div 
            key={job.id} 
            variants={itemVariants}
            className="group relative transform transition-all duration-300 
                     hover:scale-[1.02] hover:z-10"
            whileHover={{
              y: -4,
              transition: { duration: 0.2 }
            }}
          >
            {/* Glow effect on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 
                          rounded-2xl opacity-0 group-hover:opacity-100 
                          transition-opacity duration-500 blur-xl group-hover:blur-2xl">
            </div>
            
            {/* Job Card with enhanced props */}
            <JobCard 
              job={job} 
              className="relative bg-slate-900/50 backdrop-blur-sm
                       border border-white/10 hover:border-cyan-400/30
                       transition-all duration-300"
            />
            
            {/* Index badge - just for visual flair */}
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full 
                          bg-slate-800 border border-white/10 
                          flex items-center justify-center text-[10px] font-mono 
                          text-slate-500 group-hover:text-cyan-400 
                          transition-colors duration-300
                          opacity-0 group-hover:opacity-100 
                          transform scale-0 group-hover:scale-100
                          transition-all duration-300">
              {index + 1}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* View All Jobs CTA */}
      <motion.div 
        className="mt-10 sm:mt-12 lg:mt-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <a 
          href="/jobs" 
          className="group inline-flex items-center gap-2 rounded-full 
                   border border-white/10 bg-white/5 px-6 py-3 
                   text-sm font-medium text-slate-200 
                   transition-all duration-300 
                   hover:bg-white/10 hover:border-cyan-400/30 
                   hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]
                   hover:scale-105 active:scale-95"
        >
          <span>View all opportunities</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 
                                        group-hover:scale-110 
                                        transition-all duration-300" />
          
          {/* Animated badge */}
          <span className="ml-1 rounded-full bg-cyan-500/20 px-2 py-0.5 
                         text-[10px] text-cyan-300 
                         group-hover:bg-cyan-500/30 transition-colors duration-300
                         animate-pulse">
            {jobs.length}+
          </span>
        </a>
        
        {/* Trust indicators */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"></span>
            24 new today
          </span>
          <span className="text-slate-700">•</span>
          <span>⭐ 4.8 avg rating</span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1">
            <TrendingUp size={12} className="text-cyan-400" />
            1.2k applied this week
          </span>
        </div>
      </motion.div>
    </section>
  );
}

export default FeaturedJobs;