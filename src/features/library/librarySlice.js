import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  songs: [],
  trending: [],
  recommended: [],
  status: 'idle',
  error: null,
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    setSongs: (state, action) => {
      state.songs = action.payload;
    },
    setTrending: (state, action) => {
      state.trending = action.payload;
    },
    setRecommended: (state, action) => {
      state.recommended = action.payload;
    },
  },
});

export const { setSongs, setTrending, setRecommended } = librarySlice.actions;
export default librarySlice.reducer;
