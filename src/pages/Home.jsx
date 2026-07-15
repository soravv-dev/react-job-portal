import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SearchBar from '../components/SearchBar';
import FeaturedJobs from '../components/FeaturedJobs';
import LatestJobs from '../components/LatestJobs';
import Footer from '../components/Footer';
import { getFeaturedJobs, getLatestJobs } from '../services/jobService';
import { useMemo, useState } from 'react';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';

function Home() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const featuredJobs = getFeaturedJobs();
  const latestJobs = getLatestJobs();

  const filteredFeaturedJobs = useMemo(() => {
    if (!query.trim()) return featuredJobs;
    const keyword = query.toLowerCase();
    return featuredJobs.filter((job) => {
      const haystack = `${job.title} ${job.company} ${job.location} ${job.skills.join(' ')}`.toLowerCase();
      return haystack.includes(keyword);
    });
  }, [query, featuredJobs]);

  const filteredLatestJobs = useMemo(() => {
    if (!query.trim()) return latestJobs;
    const keyword = query.toLowerCase();
    return latestJobs.filter((job) => {
      const haystack = `${job.title} ${job.company} ${job.location} ${job.skills.join(' ')}`.toLowerCase();
      return haystack.includes(keyword);
    });
  }, [query, latestJobs]);

  const handleSearch = () => {
    setIsSearching(true);
    window.setTimeout(() => setIsSearching(false), 220);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.14),_transparent_35%),linear-gradient(135deg,_#020617_0%,_#0f172a_100%)] text-slate-100">
      <Navbar />
      <main>
        <Hero onSearchFocus={() => setQuery('')} />
        <div className="-mt-4 pb-10">
          <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />
        </div>

        {isSearching ? (
          <Loading />
        ) : (
          <>
            {filteredFeaturedJobs.length > 0 ? (
              <FeaturedJobs jobs={filteredFeaturedJobs} />
            ) : (
              <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
                <EmptyState title="No featured roles match your search" message="Try a broader keyword such as React, Google, or Remote." />
              </div>
            )}

            {filteredLatestJobs.length > 0 ? (
              <LatestJobs jobs={filteredLatestJobs} />
            ) : (
              <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                <EmptyState title="No latest roles match your search" message="Try a broader keyword such as React, Google, or Remote." />
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Home;
