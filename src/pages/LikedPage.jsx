import { motion } from 'framer-motion';

const LikedPage = () => {
  const likedSongs = [
    { id: '1', title: 'Midnight Echoes', artist: 'Echo Labs', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80' },
    { id: '2', title: 'City Lights', artist: 'Nova Sounds', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80' },
    { id: '3', title: 'Velvet Moon', artist: 'Luna Pulse', cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80' },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-[#111827]/80 p-8 shadow-glow backdrop-blur-xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Liked songs</p>
          <h1 className="text-4xl font-semibold">Your favorites</h1>
          <p className="max-w-2xl text-slate-400">A curated collection of tracks you’ve loved and saved for later.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {likedSongs.map((song) => (
            <motion.article
              key={song.id}
              whileHover={{ y: -4 }}
              className="overflow-hidden rounded-[32px] border border-white/10 bg-[#0b1523]/95 p-4 shadow-[0_20px_50px_rgba(45,154,255,0.12)]"
            >
              <img src={song.cover} alt={song.title} className="h-60 w-full rounded-3xl object-cover" />
              <div className="mt-4 space-y-2">
                <h2 className="text-xl font-semibold">{song.title}</h2>
                <p className="text-sm text-slate-400">{song.artist}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LikedPage;
