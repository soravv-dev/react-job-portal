import { Link } from 'react-router-dom';
import { Heart, Github, Twitter, Linkedin, Mail, Sparkles, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Show scroll-to-top button after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { to: '/jobs', label: 'Jobs' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer id="contact" className="relative border-t border-white/10 bg-slate-950/80 backdrop-blur-2xl">
      
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>
      
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="flex flex-col gap-6 sm:gap-8">
          
          {/* Top Section - Brand + Social */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-0">
            {/* Brand */}
            <div className="flex items-center gap-2 group cursor-default">
              <div className="relative">
                <div className="rounded-lg bg-gradient-to-r from-cyan-500/20 to-cyan-600/10 p-1.5 
                              border border-cyan-400/20
                              transition-all duration-300 group-hover:scale-110 group-hover:rotate-6
                              group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                  <Sparkles size={14} className="text-cyan-300" />
                </div>
                <span className="absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              </div>
              <span className="text-sm font-semibold text-white 
                             group-hover:text-cyan-100 transition-colors duration-300">
                TalentHub
              </span>
              <span className="hidden sm:inline text-xs text-slate-600">•</span>
              <span className="hidden sm:inline text-xs text-slate-500 
                             group-hover:text-slate-400 transition-colors duration-300">
                Premium Careers
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="relative p-2 rounded-lg border border-white/10 bg-white/5 
                           text-slate-400 transition-all duration-300 
                           hover:bg-cyan-500/10 hover:border-cyan-400/30 
                           hover:text-cyan-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)]
                           active:scale-95 group/link"
                  style={{
                    transitionDelay: `${index * 50}ms`
                  }}
                >
                  <social.icon size={16} className="transition-transform duration-300 
                                                  group-hover/link:rotate-12" />
                  
                  {/* Tooltip */}
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 
                                 opacity-0 group-hover/link:opacity-100 
                                 transition-all duration-300 
                                 bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded 
                                 whitespace-nowrap pointer-events-none
                                 border border-white/10">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

          {/* Bottom Section - Links + Copyright */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-0">
            {/* Navigation Links */}
            <nav className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              {footerLinks.map((link, index) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="relative px-3 py-1 text-sm text-slate-400 
                           transition-all duration-300 
                           hover:text-white hover:scale-105
                           group/link"
                  style={{
                    transitionDelay: `${index * 50}ms`
                  }}
                >
                  {link.label}
                  
                  {/* Underline animation */}
                  <span className="absolute -bottom-0.5 left-1/2 w-0 h-0.5 
                                 bg-gradient-to-r from-cyan-400 to-cyan-500
                                 group-hover/link:w-4/5 group-hover/link:-translate-x-1/2
                                 transition-all duration-300">
                  </span>
                </Link>
              ))}
            </nav>

            {/* Copyright + Made with love */}
            <div className="flex flex-col items-center sm:items-end gap-1">
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                © {currentYear} TalentHub.
                <span className="flex items-center gap-1">
                  Crafted with
                  <Heart size={12} className="text-red-400 fill-red-400 
                                            animate-pulse hover:scale-125 transition-transform duration-300" />
                  for modern careers.
                </span>
              </p>
              
              {/* Tech stack badge */}
              <div className="flex items-center gap-2 text-[10px] text-slate-600">
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                  React
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                  Tailwind
                </span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                  Framer
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-50 p-3 rounded-full 
                   bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 
                   border border-cyan-400/30 text-cyan-300
                   shadow-[0_0_30px_rgba(6,182,212,0.15)]
                   transition-all duration-500 
                   hover:scale-110 hover:shadow-[0_0_50px_rgba(6,182,212,0.25)]
                   hover:border-cyan-400/50 hover:bg-cyan-500/30
                   active:scale-95
                   ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
        
        {/* Ripple effect */}
        <span className="absolute inset-0 rounded-full bg-cyan-400/0 
                       hover:bg-cyan-400/10 transition-colors duration-300">
        </span>
      </button>

      {/* Floating decorative elements */}
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl"></div>
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl"></div>
    </footer>
  );
}

export default Footer;