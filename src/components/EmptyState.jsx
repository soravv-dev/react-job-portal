function EmptyState({ title, message }) {
  return (
    <div className="rounded-[28px] border border-dashed border-white/10 bg-slate-900/60 p-10 text-center">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{message}</p>
    </div>
  );
}

export default EmptyState;
