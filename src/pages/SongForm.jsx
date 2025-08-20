import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { nanoid } from "@reduxjs/toolkit";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import Shell from "../components/Layout";
import { selectUser } from "../features/authSlice";
import { addSong, updateSong } from "../features/songsSlice";
import { clamp, urlRegex } from "../utils/utils";

function SongForm({ mode }) {
  const { id } = useParams();
  const isEdit = mode === "edit";
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const songs = useSelector((s) => s.songs.byId);
  const existing = isEdit ? songs[id] : null;

  const [title, setTitle] = useState(existing?.title || "");
  const [singer, setSinger] = useState(existing?.singer || "");
  const [album, setAlbum] = useState(existing?.album || "");
  const [year, setYear] = useState(existing?.year || new Date().getFullYear());
  const [url, setUrl] = useState(existing?.url || "");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit && (!existing || existing.userId !== user?.id)) {
      navigate("/songs");
    }
  }, [isEdit, existing, user, navigate]);

  if (!user) return <Navigate to="/login" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Title is required");
    if (!singer.trim()) return setError("Singer is required");
    const y = Number(year);
    if (!Number.isInteger(y) || y < 1900 || y > new Date().getFullYear() + 1)
      return setError("Enter a valid year");
    if (!urlRegex.test(url))
      return setError("Enter a valid URL starting with http or https");

    const song = {
      id: isEdit ? existing.id : nanoid(),
      userId: user.id,
      title: title.trim(),
      singer: singer.trim(),
      album: album.trim(),
      year: clamp(y, 1900, new Date().getFullYear() + 1),
      url: url.trim(),
      createdAt: isEdit ? existing.createdAt : Date.now(),
      updatedAt: Date.now(),
    };

    if (isEdit) dispatch(updateSong(song));
    else dispatch(addSong(song));

    navigate("/songs");
  };

  return (
    <Shell>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                {isEdit ? "Edit Song" : "Add New Song"}
              </Typography>
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Title"
                      fullWidth
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Singer"
                      fullWidth
                      value={singer}
                      onChange={(e) => setSinger(e.target.value)}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      label="Album"
                      fullWidth
                      value={album}
                      onChange={(e) => setAlbum(e.target.value)}
                      placeholder="Optional"
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <TextField
                      label="Year"
                      type="number"
                      fullWidth
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      inputProps={{
                        min: 1900,
                        max: new Date().getFullYear() + 1,
                      }}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={12}>
                    <TextField
                      label="Song URL (MP3/stream)"
                      fullWidth
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                      helperText="Paste a direct audio link or streaming URL"
                    />
                  </Grid>
                </Grid>
                {error && (
                  <Alert sx={{ mt: 2 }} severity="error">
                    {error}
                  </Alert>
                )}
                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button type="submit" variant="contained">
                    {isEdit ? "Save Changes" : "Add Song"}
                  </Button>
                  <Button variant="text" onClick={() => navigate(-1)}>
                    Cancel
                  </Button>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
              Tips
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              • Use a valid audio URL (mp3, m4a, etc.).
              <br />
              • Title and Singer are required.
              <br />• Year must be between 1900 and next year.
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Preview
            </Typography>
            {urlRegex.test(url) ? (
              <audio src={url} controls style={{ width: "100%" }} />
            ) : (
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Provide a valid URL to preview playback here.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Shell>
  );
}

export default SongForm;
