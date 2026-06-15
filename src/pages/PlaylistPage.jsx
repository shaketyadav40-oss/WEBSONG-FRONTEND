import { motion } from 'framer-motion';

const PlaylistPage = () => {
  const playlists = [
    { id: '1', name: 'Chill Nights', desc: 'Soft grooves for after hours', songs: 24 },
    { id: '2', name: 'Focus Flow', desc: 'Instrumental beats for concentration', songs: 18 },
    { id: '3', name: 'Party Pulse', desc: 'High-energy tracks to keep you moving', songs: 30 },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-[#111827]/80 p-8 shadow-glow backdrop-blur-xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Playlists</p>
            <h1 className="text-4xl font-semibold">Manage your playlists</h1>
          </div>
          <button className="rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950">
            New playlist
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {playlists.map((playlist) => (
            <motion.article
              key={playlist.id}
              whileHover={{ y: -4 }}
              className="rounded-[32px] border border-white/10 bg-[#0b1523]/95 p-6 shadow-[0_16px_40px_rgba(45,154,255,0.12)]"
            >
              <div className="mb-6 h-40 rounded-[28px] bg-gradient-to-br from-cyan-400 to-slate-800" />
              <h2 className="text-2xl font-semibold">{playlist.name}</h2>
              <p className="mt-3 text-slate-400">{playlist.desc}</p>
              <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
                <span>{playlist.songs} songs</span>
                <div className="flex gap-2">
                  <button className="rounded-2xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-200">Edit</button>
                  <button className="rounded-2xl bg-red-500/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-rose-300">Delete</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PlaylistPage;
