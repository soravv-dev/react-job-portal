import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, MapPin, Sparkles, Wallet, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getJobById } from '../services/jobService';
import Button from '../components/Button';

function JobDetails() {
  const { id } = useParams();
  const job = useMemo(() => getJobById(id), [id]);

  if (!job) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
        <Navbar />
        <main className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
          <h1 className="text-3xl font-semibold text-white">Job not found</h1>
          <p className="mt-3 text-slate-400">The role you are looking for is no longer available.</p>
          <Link to="/jobs" className="mt-6 inline-flex items-center gap-2 text-cyan-300">Back to jobs</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Link to="/jobs" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
          <ArrowLeft size={16} /> Back to jobs
        </Link>

        <div className="mt-8 rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-lg font-semibold text-cyan-300">
                {job.companyLogo}
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">{job.company}</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">{job.title}</h1>
                <p className="mt-3 max-w-2xl text-slate-400">{job.description}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-cyan-300">
              <p className="text-sm">Apply now and join the team</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-cyan-300"><Wallet size={16} /> Salary</div>
              <p className="mt-2 text-sm text-slate-300">{job.salary}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-cyan-300"><Users size={16} /> Experience</div>
              <p className="mt-2 text-sm text-slate-300">{job.experience}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-cyan-300"><MapPin size={16} /> Location</div>
              <p className="mt-2 text-sm text-slate-300">{job.location}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-cyan-300"><Briefcase size={16} /> Work mode</div>
              <p className="mt-2 text-sm text-slate-300">{job.workMode}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {job.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">{skill}</span>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-xl font-semibold text-white">Responsibilities</h2>
              <ul className="mt-4 space-y-3 text-slate-400">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3"><Sparkles size={16} className="mt-1 text-cyan-300" /> {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5">
              <h3 className="text-lg font-semibold text-white">Quick details</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-400">
                <p><span className="text-slate-200">Job type:</span> {job.jobType}</p>
                <p><span className="text-slate-200">Experience:</span> {job.experience}</p>
                <p><span className="text-slate-200">Posted:</span> {job.postedDate}</p>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <Button>Apply Now</Button>
                <Link to="/jobs" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10">View More Jobs</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default JobDetails;
