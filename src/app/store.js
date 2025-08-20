import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "../features/authSlice";
import { songsSlice } from "../features/songsSlice";

const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    songs: songsSlice.reducer,
  },
});

export default store;
