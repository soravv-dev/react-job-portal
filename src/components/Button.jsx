function Button({ children, variant = 'primary', onClick }) {
  const baseClasses = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition duration-200';
  const variants = {
    primary: 'bg-cyan-500 text-slate-950 hover:bg-cyan-400',
    secondary: 'border border-white/10 bg-white/10 text-slate-200 hover:bg-white/20'
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
}

export default Button;
