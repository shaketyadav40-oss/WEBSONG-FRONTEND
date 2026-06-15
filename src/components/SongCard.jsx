import { motion } from 'framer-motion';
import { useState } from 'react';

const SongCard = ({ song, onPlay }) => {
  const [liked, setLiked] = useState(false);

  return (
    <motion.article whileHover={{ y: -6 }} className="group relative rounded-[28px] border border-white/8 bg-[#07101a]/60 p-4 transition hover:shadow-neon glass">
      <div className="relative overflow-hidden rounded-3xl">
        <img src={song.cover} alt={song.title} className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={() => onPlay(song)}
            className="rounded-full bg-gradient-to-r from-brand-neon to-brand-purple p-3 text-slate-900 shadow-lg"
            aria-label="Play"
          >
            ▶
          </button>
        </div>
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {song.verified && (
            <span className="flex items-center gap-1 rounded-md bg-white/6 px-2 py-1 text-xs font-medium text-white">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4" stroke="#a3f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Verified
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{song.title}</h3>
          <p className="text-sm text-slate-400">{song.artist}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLiked((l) => !l)}
            className={`rounded-full p-2 transition-transform ${liked ? 'scale-110 text-pink-400' : 'text-slate-300 hover:scale-105'}`}
            aria-label="Like"
          >
            {liked ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </motion.article>
  );
};

export default SongCard;
