import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentSong: null,
  playing: false,
  progress: 0,
  volume: 68,
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setCurrentSong: (state, action) => {
      state.currentSong = action.payload;
      state.playing = true;
      state.progress = 0;
    },
    setPlaying: (state, action) => {
      state.playing = action.payload;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
    setProgress: (state, action) => {
      state.progress = action.payload;
    },
    playNext: (state) => {
      state.progress = 0;
    },
    playPrevious: (state) => {
      state.progress = 0;
    },
  },
});

export const {
  setCurrentSong,
  setPlaying,
  setVolume,
  setProgress,
  playNext,
  playPrevious,
} = playerSlice.actions;

export default playerSlice.reducer;
