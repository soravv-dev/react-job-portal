import { Search } from 'lucide-react';
import Button from './Button';

function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <label className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-300">
            <Search size={18} className="text-cyan-300" />
            <input
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder="Search jobs, companies, or skills"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
            />
          </label>
          <Button onClick={onSearch}>Search</Button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
