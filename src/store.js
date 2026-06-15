import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import playerReducer from './features/player/playerSlice';
import libraryReducer from './features/library/librarySlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    player: playerReducer,
    library: libraryReducer,
  },
});

export default store;
