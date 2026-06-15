import { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { setCurrentSong } from '../features/player/playerSlice';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/songs/search`, {
        params: { q: query },
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      setResults(response.data);
      toast.success('Results loaded');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/8 glass p-10 shadow-neon backdrop-blur-xl">
        <div className="grid gap-8 xl:grid-cols-[1.8fr_1fr]">
          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-brand-neon">Search</p>
              <h1 className="mt-2 text-5xl font-poppins font-semibold neon-text">Find the perfect track with premium precision</h1>
              <p className="mt-3 max-w-2xl text-slate-400">Instantly discover songs, artists, albums, playlists and top picks across the WebSong catalog.</p>
            </div>

            <div className="rounded-[28px] border border-white/8 bg-[#09101c]/70 p-6 glass shadow-neon">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Trending in the studio</p>
                  <h2 className="text-2xl font-semibold text-white">Search suggestions</h2>
                </div>
                <span className="rounded-full bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">Fast</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Synthwave', 'Chill Beat', 'Indie Pop', 'Deep House', 'Lo-Fi'].map((tag) => (
                  <button key={tag} onClick={() => setQuery(tag)} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 hover:border-brand-neon hover:text-white">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/8 bg-[#09101c]/70 p-6 glass shadow-neon">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Quick search</p>
              <form className="mt-6" onSubmit={handleSearch}>
                <div className="relative">
                  <input
                    className="w-full rounded-[28px] border border-white/10 bg-[#07101a] px-6 py-4 text-white outline-none focus:ring-2 focus:ring-brand-neon"
                    placeholder="Search by song, artist, album"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <button className="absolute right-2 top-2 rounded-[20px] bg-gradient-to-r from-brand-neon to-brand-purple px-4 py-2 text-sm font-semibold text-slate-950" type="submit">
                    Search
                  </button>
                </div>
              </form>
            </div>

            <div className="rounded-[28px] border border-white/8 bg-[#09101c]/70 p-6 glass shadow-neon">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-3xl bg-gradient-to-br from-brand-neon to-brand-purple flex-shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Profile</p>
                  <h3 className="text-xl font-semibold">Avery Stone</h3>
                  <p className="text-sm text-slate-400">Premium listener • 120 tracks liked</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-4 text-center text-sm text-slate-300">
                  <p className="text-2xl font-semibold text-white">47</p>
                  <p className="text-slate-400">New tracks</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4 text-center text-sm text-slate-300">
                  <p className="text-2xl font-semibold text-white">18</p>
                  <p className="text-slate-400">Top artists</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-28 animate-pulse rounded-[28px] bg-white/4" />
            ))
          ) : results.length ? (
            results.map((song) => (
              <motion.article
                key={song.youtubeId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                className="grid gap-4 rounded-[28px] border border-white/8 bg-[#07101a]/70 p-4 sm:grid-cols-[0.9fr_0.4fr] glass"
              >
                <div className="flex items-center gap-4">
                  <img src={song.cover} alt={song.title} className="h-20 w-20 rounded-3xl object-cover" />
                  <div>
                    <h3 className="text-lg font-semibold">{song.title}</h3>
                    <p className="text-sm text-slate-400">{song.artist}</p>
                  </div>
                </div>
                <button
                  className="rounded-3xl bg-gradient-to-r from-brand-neon to-brand-purple px-5 py-3 text-sm font-semibold text-slate-950"
                  onClick={() => dispatch(setCurrentSong(song))}
                >
                  Play
                </button>
              </motion.article>
            ))
          ) : (
            <div className="rounded-[28px] border border-white/8 bg-[#07101a]/70 p-8 text-slate-400 glass">
              Search for your favorite tracks and start playing instantly.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SearchPage;
