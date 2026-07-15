function Badge({ text, icon }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
      {icon}
      {text}
    </span>
  );
}

export default Badge;
