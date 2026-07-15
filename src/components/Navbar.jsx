import { BriefcaseBusiness, Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const linkClass = ({ isActive }) =>
    `transition ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'}`;

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-2 text-cyan-300">
            <BriefcaseBusiness size={20} />
          </div>
          <div>
            <p className="text-base font-semibold text-white">TalentHub</p>
            <p className="text-sm text-slate-400">Premium Careers</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <NavLink to="/jobs" className={linkClass}>Jobs</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <Link to="/jobs" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/20 md:px-4">
          <Menu size={16} />
          Browse
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
