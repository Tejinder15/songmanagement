import { createSlice } from "@reduxjs/toolkit";
import { ls, STORAGE_KEYS } from "../utils/localStore";

const songsSlice = createSlice({
  name: "songs",
  initialState: /** @type {{ byId: Record<string, any> }} */ ({
    byId: ls.get(STORAGE_KEYS.songs, {}),
  }),
  reducers: {
    addSong(state, action) {
      const song = action.payload;
      state.byId[song.id] = song;
      ls.set(STORAGE_KEYS.songs, state.byId);
    },
    updateSong(state, action) {
      const song = action.payload;
      if (state.byId[song.id]) {
        state.byId[song.id] = song;
        ls.set(STORAGE_KEYS.songs, state.byId);
      }
    },
    deleteSong(state, action) {
      const id = action.payload;
      delete state.byId[id];
      ls.set(STORAGE_KEYS.songs, state.byId);
    },
    deleteAllForUser(state, action) {
      const userId = action.payload;
      for (const id of Object.keys(state.byId)) {
        if (state.byId[id].userId === userId) delete state.byId[id];
      }
      ls.set(STORAGE_KEYS.songs, state.byId);
    },
  },
});

const { addSong, updateSong, deleteSong } = songsSlice.actions;

export { addSong, deleteSong, songsSlice, STORAGE_KEYS, updateSong };
