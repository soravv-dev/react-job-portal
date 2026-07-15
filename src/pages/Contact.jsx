import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

function Contact() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="grid gap-8 rounded-[32px] border border-white/10 bg-slate-900/70 p-8 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Get in touch</p>
            <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Let’s talk about your next opportunity.</h1>
            <p className="mt-5 text-lg leading-8 text-slate-400">
              Whether you are hiring growth-minded talent or exploring your next role, our team is here to help.
            </p>
          </div>

          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 outline-none placeholder:text-slate-500" placeholder="Your name" />
              <input className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 outline-none placeholder:text-slate-500" placeholder="Your email" />
            </div>
            <input className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 outline-none placeholder:text-slate-500" placeholder="Subject" />
            <textarea rows="5" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 outline-none placeholder:text-slate-500" placeholder="Your message" />
            <Button>Send Message</Button>
          </form>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

export default Contact;
