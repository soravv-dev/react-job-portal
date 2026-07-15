import { motion } from 'framer-motion';
import JobCard from './JobCard';

function FeaturedJobs({ jobs }) {
  return (
    <section id="featured" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Featured roles</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Handpicked opportunities</h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-slate-400">Premium roles curated for professionals who want high-impact teams and modern work environments.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {jobs.map((job, index) => (
          <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.06 }}>
            <JobCard job={job} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedJobs;
