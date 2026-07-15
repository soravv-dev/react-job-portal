import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© 2026 TalentHub. Crafted for modern careers.</p>
        <div className="flex gap-4">
          <Link to="/jobs" className="transition hover:text-white">Jobs</Link>
          <Link to="/about" className="transition hover:text-white">About</Link>
          <Link to="/contact" className="transition hover:text-white">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
