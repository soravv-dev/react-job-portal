import { motion } from 'framer-motion';
import { Compass, Rocket, ShieldCheck, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  { icon: <Compass size={18} />, title: 'Mission', description: 'To help professionals discover modern roles that truly align with their ambitions.' },
  { icon: <Rocket size={18} />, title: 'Vision', description: 'Build the most elegant and trustworthy hiring experience for growth-minded teams.' },
  { icon: <ShieldCheck size={18} />, title: 'Trust', description: 'Every listing is carefully curated to offer quality opportunities and transparent details.' }
];

function About() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">About TalentHub</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">A premium platform for modern career growth.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            TalentHub brings together ambitious professionals and forward-thinking companies in one polished experience focused on clarity, confidence, and quality.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="inline-flex rounded-2xl bg-cyan-500/10 p-2 text-cyan-300">{feature.icon}</div>
                <h2 className="mt-4 text-xl font-semibold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[28px] border border-cyan-400/20 bg-cyan-500/10 p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl bg-slate-950/70 p-2 text-cyan-300"><Sparkles size={18} /></div>
              <div>
                <h2 className="text-xl font-semibold text-white">Why choose us</h2>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  We combine thoughtful design, curated opportunities, and a seamless browsing experience so candidates can focus on what matters most: finding the right role.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

export default About;
