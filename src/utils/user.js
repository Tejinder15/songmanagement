import { ls, STORAGE_KEYS } from "./localStore";

function getAllUsers() {
  return ls.get(STORAGE_KEYS.users, []);
}
function saveUser(user) {
  const users = getAllUsers();
  users.push(user);
  ls.set(STORAGE_KEYS.users, users);
}
function findUserByEmail(email) {
  return getAllUsers().find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
}

export { findUserByEmail, getAllUsers, saveUser };
