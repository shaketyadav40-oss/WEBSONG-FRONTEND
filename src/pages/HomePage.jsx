import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';

const songs = [
  { id: '1', title: 'Afterglow', artist: 'WebSong Beats', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80', duration: '3:18' },
  { id: '2', title: 'Neon Drive', artist: 'Pulse Studio', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80', duration: '2:54' },
  { id: '3', title: 'Lunar Lounge', artist: 'Night Shift', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80', duration: '4:05' },
];

const HomePage = () => {
  const user = useSelector((state) => state.auth.user);
  const recentlyPlayed = [
    { id: '4', title: 'Aurora Nights', artist: 'Velvet Pulse', cover: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=80', time: '2:58' },
    { id: '5', title: 'Moonlit Drive', artist: 'Neon Studio', cover: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=600&q=80', time: '3:23' },
    { id: '6', title: 'Pink Velvet', artist: 'Cloud Theory', cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80', time: '4:01' },
  ];

  const favorites = [
    { id: 'f1', title: 'Violet Haze', artist: 'Skyline', cover: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=600&q=80' },
    { id: 'f2', title: 'Electric Pulse', artist: 'Nova Sound', cover: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#07101a]/80 p-8 glass shadow-neon backdrop-blur-xl">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-purple/20 blur-3xl" />
        <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-brand-neon/20 blur-3xl" />
        <div className="grid min-h-[620px] gap-10 xl:grid-cols-[1.4fr_1fr] items-center">
          <div className="space-y-8">
            <div className="space-y-4 max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-neon">Welcome back{user ? `, ${user.name}` : ''}</p>
              <h1 className="text-5xl font-poppins font-semibold leading-tight text-white">Premium desktop streaming for music lovers.</h1>
              <p className="text-lg text-slate-400">A luxury Spotify-inspired dashboard with floating player controls, glowing album art, and a polished listening experience.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-[#08101c]/70 p-6 glass">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Trending now</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Neon wave</h3>
                <p className="mt-2 text-sm text-slate-400">Fresh tracks selected by our editorial team for your next listening session.</p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-[#08101c]/70 p-6 glass">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Daily mix</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Studio selection</h3>
                <p className="mt-2 text-sm text-slate-400">Curated playlists that move with your mood.</p>
              </div>
            </div>
          </div>

          <div className="relative flex h-full items-center justify-center">
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-brand-neon/0 via-brand-neon/10 to-brand-purple/10 blur-3xl" />
            <div className="relative z-10 w-full max-w-xl rounded-[32px] border border-white/10 bg-[#08101c]/80 p-6 glass shadow-[0_40px_120px_rgba(45,154,255,0.18)]">
              <div className="space-y-6 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-brand-neon">Perfect playback</p>
                <h2 className="text-4xl font-semibold text-white">A global player that stays with you across every page.</h2>
                <p className="text-sm text-slate-400">Search, browse, and control music without losing playback when you navigate.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.7fr_0.9fr]">
        <motion.div className="rounded-[32px] border border-white/10 p-8 glass shadow-neon" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Trending songs</p>
              <h2 className="text-3xl font-semibold text-white">Top charts</h2>
            </div>
            <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-brand-neon">View all</button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {songs.map((song) => (
              <article key={song.id} className="overflow-hidden rounded-[28px] border border-white/10 bg-[#07101a]/80 p-4 transition hover:-translate-y-1 hover:shadow-neon glass">
                <img src={song.cover} alt={song.title} className="h-44 w-full rounded-3xl object-cover" />
                <div className="mt-4 space-y-2">
                  <h3 className="text-lg font-semibold text-white">{song.title}</h3>
                  <p className="text-sm text-slate-400">{song.artist}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                  <span>{song.duration}</span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">Play</span>
                </div>
              </article>
            ))}
          </div>
        </motion.div>

        <aside className="space-y-6">
          <div className="rounded-[32px] border border-white/10 bg-[#07101a]/80 p-6 glass shadow-neon">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Recently played</p>
                <h2 className="text-2xl font-semibold text-white">Your queue</h2>
              </div>
              <span className="rounded-full bg-brand-neon/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-brand-neon">Live</span>
            </div>
            <div className="space-y-4">
              {recentlyPlayed.map((song) => (
                <div key={song.id} className="flex items-center gap-3 rounded-3xl border border-white/10 bg-[#08101c]/70 p-3">
                  <img src={song.cover} alt={song.title} className="h-14 w-14 rounded-3xl object-cover" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">{song.title}</p>
                    <p className="text-sm text-slate-400">{song.artist}</p>
                  </div>
                  <span className="text-sm text-slate-400">{song.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-[#07101a]/80 p-6 glass shadow-neon">
            <div className="mb-4">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Favorites</p>
              <h2 className="text-2xl font-semibold text-white">Saved tracks</h2>
            </div>
            <div className="space-y-4">
              {favorites.map((song) => (
                <div key={song.id} className="flex items-center gap-3 rounded-3xl border border-white/10 bg-[#08101c]/70 p-3">
                  <img src={song.cover} alt={song.title} className="h-14 w-14 rounded-3xl object-cover" />
                  <div>
                    <p className="font-semibold text-white">{song.title}</p>
                    <p className="text-sm text-slate-400">{song.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default HomePage;
