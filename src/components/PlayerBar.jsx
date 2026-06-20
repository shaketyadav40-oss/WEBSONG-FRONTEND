import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import YouTube from 'react-youtube';
import { motion } from 'framer-motion';
import {
  setPlaying,
  setVolume,
  setProgress,
  playNext,
  playPrevious,
} from '../features/player/playerSlice';

const PlayerBar = () => {
  const dispatch = useDispatch();
  const { currentSong, playing, progress, volume } = useSelector(
    (state) => state.player
  );
  const playerRef = useRef(null);
  const progressIntervalRef = useRef(null);

  const clearProgressTimer = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  };

  const startProgressTimer = () => {
    clearProgressTimer();
    progressIntervalRef.current = setInterval(() => {
      if (!playerRef.current || !currentSong) return;
      const duration = playerRef.current.getDuration();
      const currentTime = playerRef.current.getCurrentTime();
      if (duration > 0) {
        dispatch(setProgress(Math.min(100, (currentTime / duration) * 100)));
      }
    }, 1000);
  };

  const opts = {
  height: '1',
  width: '1',
  playerVars: {
    autoplay: 1,
    controls: 0,
    disablekb: 1,
    modestbranding: 1,
    playsinline: 1,
    origin: window.location.origin,
  },
};

  const handlePlayerReady = (event) => {
    playerRef.current = event.target;
    if (playerRef.current) {
      playerRef.current.unMute();
     playerRef.current.setVolume(100);
      playerRef.current.playVideo();
        playerRef.current.playVideo();
      
    }
  };

  const handlePlayerStateChange = (event) => {
    const state = event.data;
    if (state === 1) {
      startProgressTimer();
    } else if (state === 2 || state === 0) {
      clearProgressTimer();
      if (state === 0) {
        dispatch(setPlaying(false));
        dispatch(setProgress(100));
      }
    }
  };

  useEffect(() => {
    if (playerRef.current) {
      if (currentSong?.youtubeId) {
        playerRef.current.loadVideoById(currentSong.youtubeId);
      } else {
        playerRef.current.stopVideo();
      }
    }
  }, [currentSong?.youtubeId]);

  useEffect(() => {
    if (playerRef.current) {
      if (playing) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    }
  }, [playing]);

  useEffect(() => {
    if (playerRef.current) {
      playerRef.current.setVolume(volume);
    }
  }, [volume]);

  useEffect(() => clearProgressTimer, []);

  return (
    <motion.div
      layout
      className="relative mx-auto w-full max-w-5xl rounded-[32px] border border-white/10 bg-[#07101a]/95 p-6 shadow-neon glass backdrop-blur-xl"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {currentSong?.youtubeId && (
        <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
          <YouTube
            videoId={currentSong.youtubeId}
            opts={opts}
            onReady={handlePlayerReady}
            onStateChange={handlePlayerStateChange}
            onError={(e) => console.log("YT ERROR:", e.data)}
          />
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-[260px_1.4fr] items-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-[28px] bg-brand-purple/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0b1523]/90 shadow-[0_30px_80px_rgba(155,92,255,0.12)]">
            {currentSong?.cover ? (
              <img
                src={currentSong.cover}
                alt={currentSong.title}
                className={`h-full w-full object-cover ${playing ? 'rotate-slow' : ''}`}
              />
            ) : (
              <div className="flex h-56 items-center justify-center text-slate-400">No artwork</div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-neon">Now playing</p>
            <h2 className="text-3xl font-semibold text-white">{currentSong?.title || 'Select a track to play'}</h2>
            <p className="text-sm text-slate-400">{currentSong?.artist || 'Open search and choose a song'}</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#0b1523]/80 p-5 shadow-[0_24px_80px_rgba(45,154,255,0.12)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3 rounded-3xl bg-white/5 px-4 py-3 text-sm text-slate-200">
                <span className="h-3 w-3 rounded-full bg-brand-neon" />
                Playing mode
              </div>
              <button className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-brand-neon hover:text-white">
                ♥ Favorite
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center gap-4 lg:flex-row lg:justify-center">
              <button onClick={() => dispatch(playPrevious())} className="rounded-full border border-white/10 bg-white/5 p-4 text-xl text-slate-200 transition hover:border-brand-neon hover:bg-white/10">◀</button>
              <button onClick={() => dispatch(setPlaying(!playing))} className="rounded-full bg-gradient-to-r from-brand-neon to-brand-purple px-7 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-neon/30">
                {playing ? 'Pause' : 'Play'}
              </button>
              <button onClick={() => dispatch(playNext())} className="rounded-full border border-white/10 bg-white/5 p-4 text-xl text-slate-200 transition hover:border-brand-neon hover:bg-white/10">▶</button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-500">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="rounded-full bg-white/10 p-2">
                <div className="h-2 rounded-full bg-gradient-to-r from-brand-neon to-brand-purple" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <span>Vol</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
                  className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-brand-neon"
                />
                <span>{volume}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PlayerBar;
