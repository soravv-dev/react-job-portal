import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import { getAllJobs } from '../services/jobService';

const jobs = getAllJobs();
const PAGE_SIZE = 6;

function Jobs() {
  const [search, setSearch] = useState('');
  const [jobType, setJobType] = useState('All');
  const [workMode, setWorkMode] = useState('All');
  const [experience, setExperience] = useState('All');
  const [page, setPage] = useState(1);

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase();
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query);
      const matchesType = jobType === 'All' || job.jobType === jobType;
      const matchesMode = workMode === 'All' || job.workMode === workMode;
      const matchesExperience = experience === 'All' || job.experience === experience;
      return matchesSearch && matchesType && matchesMode && matchesExperience;
    });
  }, [search, jobType, workMode, experience]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const visibleJobs = filteredJobs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetFilters = () => {
    setSearch('');
    setJobType('All');
    setWorkMode('All');
    setExperience('All');
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Explore roles</p>
            <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Browse all available jobs</h1>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
            <ArrowLeft size={16} /> Back home
          </Link>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-4 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl">
          <div className="mb-4 flex items-center gap-2 text-slate-300">
            <Filter size={16} className="text-cyan-300" />
            <span className="text-sm font-medium">Filter and search</span>
          </div>

          <div className="grid gap-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-300">
              <Search size={16} className="text-cyan-300" />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search by title, company, or location"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
              />
            </label>

            <select value={jobType} onChange={(event) => { setJobType(event.target.value); setPage(1); }} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 outline-none">
              <option value="All">All Job Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Contract">Contract</option>
            </select>

            <select value={workMode} onChange={(event) => { setWorkMode(event.target.value); setPage(1); }} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 outline-none">
              <option value="All">All Work Modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>

            <select value={experience} onChange={(event) => { setExperience(event.target.value); setPage(1); }} className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300 outline-none">
              <option value="All">All Experience</option>
              <option value="2+ years">2+ years</option>
              <option value="3+ years">3+ years</option>
              <option value="4+ years">4+ years</option>
              <option value="5+ years">5+ years</option>
              <option value="6+ years">6+ years</option>
              <option value="7+ years">7+ years</option>
              <option value="8+ years">8+ years</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-400">Showing {visibleJobs.length} of {filteredJobs.length} jobs</p>
            <button onClick={resetFilters} className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">Reset filters</button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {visibleJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-white/10 bg-slate-900/70 px-4 py-4 backdrop-blur-xl">
          <button
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowLeft size={16} /> Previous
          </button>

          <div className="flex items-center gap-2 text-sm text-slate-400">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                className={`h-9 w-9 rounded-full ${pageNumber === page ? 'bg-cyan-500 text-slate-950' : 'border border-white/10 bg-white/5 text-slate-300'}`}
              >
                {pageNumber}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            disabled={page === totalPages}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next <ArrowRight size={16} />
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Jobs;
