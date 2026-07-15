import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from './Badge';

function JobCard({ job }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group rounded-[28px] border border-white/10 bg-slate-900/70 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-400/30"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-lg font-semibold text-cyan-300">
          {job.companyLogo}
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
          {job.postedDate}
        </div>
      </div>

      <div className="mt-5">
        <h3 className="text-lg font-semibold text-white">{job.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{job.company}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge text={job.jobType} />
        <Badge text={job.workMode} />
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-400">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-cyan-300" />
          {job.location}
        </div>
        <div className="flex items-center gap-2">
          <Briefcase size={14} className="text-cyan-300" />
          {job.salary}
        </div>
      </div>

      <p className="mt-5 line-clamp-3 text-sm leading-7 text-slate-400">{job.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            {skill}
          </span>
        ))}
      </div>

      <Link to={`/jobs/${job.id}`} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition group-hover:text-cyan-200">
        View details <ArrowUpRight size={16} />
      </Link>
    </motion.article>
  );
}

export default JobCard;
