import JobCard from './JobCard';

function LatestJobs({ jobs }) {
  return (
    <section id="latest" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Freshly posted</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Latest listings</h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-slate-400">The newest roles added to the platform, ready for candidates who want to apply quickly.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}

export default LatestJobs;
