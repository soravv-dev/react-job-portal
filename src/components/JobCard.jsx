import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, MapPin, Sparkles, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge';

function JobCard({ job }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-[28px] border border-white/10 
                 bg-gradient-to-br from-slate-900/80 to-slate-900/50 
                 p-4 sm:p-5 shadow-[0_20px_60px_rgba(2,6,23,0.35)] 
                 backdrop-blur-xl 
                 transition-all duration-300 
                 hover:-translate-y-2 hover:border-cyan-400/40 
                 hover:shadow-[0_30px_80px_rgba(6,182,212,0.15)]
                 hover:bg-gradient-to-br hover:from-slate-900/90 hover:to-slate-900/60
                 cursor-pointer"
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      {/* Glow border effect */}
      <div className="absolute -inset-0.5 rounded-[28px] bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0 
                    opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500">
      </div>
      
      {/* Inner glow */}
      <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-cyan-500/5 to-transparent 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      </div>

      {/* Header - Company Logo & Posted Date */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl 
                      bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 
                      text-lg sm:text-xl font-semibold text-cyan-300
                      border border-cyan-400/10
                      transform transition-all duration-300 
                      group-hover:scale-110 group-hover:rotate-6 
                      group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
          {job.companyLogo}
        </div>
        
        <div className="flex flex-col items-end gap-1.5">
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] sm:text-xs text-slate-400
                        flex items-center gap-1.5
                        transition-all duration-300 group-hover:border-cyan-400/20 group-hover:bg-cyan-500/10">
            <Clock size={12} className="text-cyan-400" />
            {job.postedDate}
          </div>
          
          {/* Featured badge - Optional */}
          {job.featured && (
            <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 
                           px-2 py-0.5 text-[8px] sm:text-[10px] font-medium text-cyan-300
                           border border-cyan-400/20">
              <Sparkles size={10} />
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Job Title & Company */}
      <div className="relative mt-4 sm:mt-5">
        <h3 className="text-base sm:text-lg font-semibold text-white 
                     group-hover:text-cyan-100 transition-colors duration-300
                     line-clamp-1">
          {job.title}
        </h3>
        <p className="mt-1 text-sm text-slate-400 
                    group-hover:text-slate-300 transition-colors duration-300
                    flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-400/50"></span>
          {job.company}
        </p>
      </div>

      {/* Badges - Job Type & Work Mode */}
      <div className="relative mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
        <Badge 
          text={job.jobType} 
          className="transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)]"
        />
        <Badge 
          text={job.workMode} 
          className="transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)]"
        />
        {job.urgent && (
          <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[8px] sm:text-[10px] 
                         font-medium text-red-300 border border-red-400/20
                         animate-pulse">
            Urgent
          </span>
        )}
      </div>

      {/* Location & Salary */}
      <div className="relative mt-4 sm:mt-5 space-y-1.5 sm:space-y-2 text-sm text-slate-400">
        <div className="flex items-center gap-2 
                      group-hover:text-slate-300 transition-colors duration-300">
          <MapPin size={14} className="text-cyan-300 flex-shrink-0 
                                    group-hover:scale-110 transition-transform duration-300" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center gap-2 
                      group-hover:text-slate-300 transition-colors duration-300">
          <Briefcase size={14} className="text-cyan-300 flex-shrink-0 
                                       group-hover:scale-110 transition-transform duration-300" />
          <span className="font-medium text-cyan-300/80">{job.salary}</span>
        </div>
      </div>

      {/* Description */}
      <p className="relative mt-4 sm:mt-5 line-clamp-2 sm:line-clamp-3 text-sm leading-6 sm:leading-7 
                  text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
        {job.description}
      </p>

      {/* Skills */}
      <div className="relative mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
        {job.skills.slice(0, 3).map((skill, index) => (
          <span 
            key={skill} 
            className="rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 
                     text-[10px] sm:text-xs text-slate-300
                     transition-all duration-300 
                     hover:bg-cyan-500/10 hover:border-cyan-400/30 
                     hover:text-cyan-300 hover:scale-105
                     cursor-default"
            style={{
              transitionDelay: `${index * 50}ms`
            }}
          >
            #{skill}
          </span>
        ))}
        {job.skills.length > 3 && (
          <span className="rounded-full border border-white/10 bg-white/5 px-2.5 sm:px-3 py-1 
                         text-[10px] sm:text-xs text-slate-500
                         transition-all duration-300 hover:bg-white/10">
            +{job.skills.length - 3} more
          </span>
        )}
      </div>

      {/* Footer - View Details Link */}
      <div className="relative mt-5 sm:mt-6 flex items-center justify-between">
        <Link 
          to={`/jobs/${job.id}`} 
          className="inline-flex items-center gap-2 text-sm font-medium 
                   text-cyan-300 transition-all duration-300 
                   group-hover:text-cyan-200 group-hover:gap-3
                   group-hover:translate-x-1"
        >
          <span>View details</span>
          <ArrowUpRight size={16} className="transition-all duration-300 
                                           group-hover:rotate-45 group-hover:scale-110" />
        </Link>
        
        {/* Rating indicator */}
        {job.rating && (
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span>{job.rating}</span>
          </div>
        )}
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-[28px] opacity-0 
                    group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-transparent 
                      rounded-full blur-xl">
        </div>
      </div>
    </motion.article>
  );
}

export default JobCard;