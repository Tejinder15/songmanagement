import { createSelector, createSlice } from "@reduxjs/toolkit";
import { ls, STORAGE_KEYS } from "../utils/localStore";
const authSlice = createSlice({
  name: "auth",
  initialState:
    /** @type {{ user: null | {id:string,email:string,name:string} }} */ ({
      user: ls.get(STORAGE_KEYS.session, null),
    }),
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload; // {id,email,name}
      ls.set(STORAGE_KEYS.session, state.user);
    },
    logout(state) {
      state.user = null;
      ls.remove(STORAGE_KEYS.session);
    },
    signupSuccess(state, action) {
      state.user = action.payload; // {id,email,name}
      ls.set(STORAGE_KEYS.session, state.user);
    },
  },
});

const { loginSuccess, logout, signupSuccess } = authSlice.actions;

const selectUser = (s) => s.auth.user;
const selectSongs = (s) => Object.values(s.songs.byId);
const selectSongsForUser = createSelector(
  [selectSongs, selectUser],
  (songs, user) => {
    if (!user) return [];
    return songs.filter((song) => song.userId === user.id);
  }
);

export {
  authSlice,
  loginSuccess,
  logout,
  selectSongs,
  selectSongsForUser,
  selectUser,
  signupSuccess,
};
