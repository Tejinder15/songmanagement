import { Navigate, Route, Routes } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import SongForm from "./pages/SongForm";
import SongsPage from "./pages/SongsPage";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route
          path="/songs"
          element={
            <PrivateRoute>
              <SongsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/songs/new"
          element={
            <PrivateRoute>
              <SongForm mode="new" />
            </PrivateRoute>
          }
        />
        <Route
          path="/songs/:id/edit"
          element={
            <PrivateRoute>
              <SongForm mode="edit" />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
