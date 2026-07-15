import { BriefcaseBusiness, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative font-medium transition-all duration-300 
     ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'}
     group`;

  const mobileLinkClass = ({ isActive }) =>
    `block w-full px-4 py-3 text-base font-medium transition-all duration-300 
     rounded-xl hover:bg-white/5
     ${isActive ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-400/20' : 'text-slate-300 hover:text-white'}`;

  const navLinks = [
    { to: '/jobs', label: 'Jobs' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <Link 
          to="/" 
          className="group flex items-center gap-2 sm:gap-3 transform transition-all duration-300 hover:scale-105"
        >
          <div className="relative rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-2 text-cyan-300 
                        transition-all duration-300 group-hover:border-cyan-400/40 
                        group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]
                        group-hover:rotate-6">
            <BriefcaseBusiness size={18} className="sm:size-20" />
            
            {/* Animated dot */}
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-cyan-400 
                           animate-ping"></span>
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-cyan-400"></span>
          </div>
          
          <div className="hidden xs:block">
            <p className="text-sm sm:text-base font-semibold text-white 
                         group-hover:text-cyan-100 transition-colors duration-300">
              TalentHub
            </p>
            <p className="text-[10px] sm:text-xs text-slate-400 
                        group-hover:text-slate-300 transition-colors duration-300
                        flex items-center gap-1">
              <Sparkles size={10} className="text-cyan-400" />
              Premium Careers
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 text-sm md:flex lg:gap-2">
          {navLinks.map((link) => (
            <NavLink 
              key={link.to}
              to={link.to} 
              className={linkClass}
            >
              {({ isActive }) => (
                <span className="relative px-3 py-2 rounded-lg transition-all duration-300
                               hover:bg-white/5">
                  {link.label}
                  
                  {/* Active indicator underline */}
                  <span className={`absolute -bottom-0.5 left-1/2 h-0.5 bg-cyan-400 
                                  transition-all duration-300 
                                  ${isActive ? 'w-4/5 -translate-x-1/2' : 'w-0 translate-x-0'}
                                  group-hover:w-3/5 group-hover:-translate-x-1/2
                                  shadow-[0_0_10px_rgba(6,182,212,0.5)]`}>
                  </span>
                  
                  {/* Hover glow effect */}
                  <span className="absolute inset-0 rounded-lg opacity-0 
                                 group-hover:opacity-100 transition-opacity duration-300
                                 bg-gradient-to-r from-cyan-500/5 to-transparent">
                  </span>
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Side - Browse Button + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Browse Button */}
          <Link 
            to="/jobs" 
            className="hidden sm:flex items-center gap-2 rounded-full 
                     border border-white/10 bg-white/5 px-3 py-2 text-sm 
                     text-slate-200 transition-all duration-300 
                     hover:bg-white/15 hover:border-cyan-400/30 
                     hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]
                     hover:scale-105 active:scale-95
                     group"
          >
            <Menu size={16} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>Browse</span>
            <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform duration-300" />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative h-10 w-10 rounded-xl border border-white/10 
                     bg-white/5 text-slate-200 transition-all duration-300 
                     hover:bg-white/15 hover:border-cyan-400/30 
                     hover:scale-105 active:scale-95
                     md:hidden
                     group"
            aria-label="Toggle menu"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {isMenuOpen ? (
                <X size={20} className="animate-spin-once text-cyan-300" />
              ) : (
                <Menu size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              )}
            </div>
            
            {/* Ripple effect on click */}
            <span className="absolute inset-0 rounded-xl bg-cyan-400/0 
                           group-active:bg-cyan-400/20 transition-colors duration-300">
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`overflow-hidden transition-all duration-500 ease-in-out 
                   md:hidden
                   ${isMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="border-t border-white/5 bg-slate-950/95 backdrop-blur-2xl px-4 py-3">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={mobileLinkClass}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  animationDelay: `${index * 50}ms`
                }}
              >
                {({ isActive }) => (
                  <div className={`flex items-center justify-between 
                                  transition-all duration-300
                                  ${isActive ? 'translate-x-2' : 'hover:translate-x-2'}`}>
                    <span>{link.label}</span>
                    {isActive && (
                      <Sparkles size={14} className="text-cyan-400 animate-pulse" />
                    )}
                  </div>
                )}
              </NavLink>
            ))}
            
            {/* Mobile Browse Button */}
            <Link
              to="/jobs"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl 
                       bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 
                       border border-cyan-400/30 px-4 py-3 text-sm 
                       font-medium text-cyan-300 transition-all duration-300 
                       hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]
                       active:scale-95"
              onClick={() => setIsMenuOpen(false)}
            >
              <BriefcaseBusiness size={16} />
              Browse All Jobs
              <ChevronDown size={14} className="rotate-[-90deg]" />
            </Link>
            
            {/* Mobile Stats */}
            <div className="mt-3 flex items-center justify-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse"></span>
                2.4k jobs
              </span>
              <span className="text-slate-700">•</span>
              <span>🚀 18k+ matches</span>
            </div>
          </nav>
        </div>
      </div>

      {/* Add custom animation styles */}
      <style jsx>{`
        @keyframes spin-once {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(90deg); }
        }
        .animate-spin-once {
          animation: spin-once 0.3s ease-in-out forwards;
        }
        @media (min-width: 480px) {
          .xs\\:block {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}

export default Navbar;