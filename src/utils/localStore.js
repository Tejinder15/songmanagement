const STORAGE_KEYS = {
  users: "mm_users",
  songs: "mm_songs",
  session: "mm_session",
};

const ls = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};

export { ls, STORAGE_KEYS };
