import { motion } from 'framer-motion';

const LibraryPage = () => {
  const libraryItems = [
    { title: 'Discover Weekly', info: 'Curated every Monday', color: 'from-cyan-400 to-slate-800' },
    { title: 'Chill Vibes', info: 'Relaxed beats and melodies', color: 'from-purple-500 to-pink-500' },
    { title: 'Workout Mix', info: 'High-energy training tracks', color: 'from-amber-400 to-orange-500' },
    { title: 'Focus Flow', info: 'Instrumental focus playlists', color: 'from-sky-500 to-indigo-700' },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-[#111827]/80 p-8 shadow-glow backdrop-blur-xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Library</p>
            <h1 className="text-4xl font-semibold">Your personal music collection</h1>
          </div>
          <button className="rounded-3xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950">
            Create playlist
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {libraryItems.map((item) => (
            <motion.article
              key={item.title}
              whileHover={{ y: -4 }}
              className="rounded-[32px] border border-white/10 bg-[#0b1523]/95 p-6 shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
            >
              <div className={`mb-6 h-44 rounded-[28px] bg-gradient-to-br ${item.color}`} />
              <h2 className="text-2xl font-semibold">{item.title}</h2>
              <p className="mt-3 text-slate-400">{item.info}</p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LibraryPage;
