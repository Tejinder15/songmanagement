import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Slider,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import Shell from "../components/Layout";
import SongRow from "../components/SongRow";
import { useAlphabet } from "../customhooks/useAlphabet";
import { selectSongsForUser, selectUser } from "../features/authSlice";
import { deleteSong } from "../features/songsSlice";

function SongsPage() {
  const user = useSelector(selectUser);
  const allUserSongs = useSelector(selectSongsForUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [q, setQ] = useState("");
  const [singer, setSinger] = useState("");
  const [alpha, setAlpha] = useState("");
  const [yearRange, setYearRange] = useState([1950, new Date().getFullYear()]);
  const [snack, setSnack] = useState("");
  const [playingId, setPlayingId] = useState(null);

  const alphaOptions = useAlphabet();

  const singers = useMemo(() => {
    const set = new Set(allUserSongs.map((s) => s.singer).filter(Boolean));
    return ["", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [allUserSongs]);

  const filtered = useMemo(() => {
    return allUserSongs
      .filter((s) =>
        q
          ? (s.title + " " + s.singer).toLowerCase().includes(q.toLowerCase())
          : true
      )
      .filter((s) => (singer ? s.singer === singer : true))
      .filter((s) =>
        alpha
          ? alpha === "#"
            ? !/^[A-Za-z]/.test(s.title)
            : s.title.toUpperCase().startsWith(alpha)
          : true
      )
      .filter((s) => s.year >= yearRange[0] && s.year <= yearRange[1])
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [allUserSongs, q, singer, alpha, yearRange]);

  useEffect(() => {
    // Reset playing if list changes
    setPlayingId((id) => (filtered.find((s) => s.id === id) ? id : null));
  }, [filtered]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <Shell>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          placeholder="Search songs, singers..."
          fullWidth
          value={q}
          onChange={(e) => setQ(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <FormControl sx={{ minWidth: 180 }}>
          <InputLabel id="singer-lbl">Singer</InputLabel>
          <Select
            labelId="singer-lbl"
            label="Singer"
            value={singer}
            onChange={(e) => setSinger(e.target.value)}
          >
            {singers.map((s, idx) => (
              <MenuItem key={idx} value={s}>
                {s || "All"}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 140 }}>
          <InputLabel id="alpha-lbl">Alphabet</InputLabel>
          <Select
            labelId="alpha-lbl"
            label="Alphabet"
            value={alpha}
            onChange={(e) => setAlpha(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {alphaOptions.map((a) => (
              <MenuItem key={a} value={a}>
                {a}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="overline">Year Range</Typography>
        <Slider
          value={yearRange}
          min={1900}
          max={new Date().getFullYear()}
          step={1}
          onChange={(_, v) => setYearRange(v)}
          valueLabelDisplay="auto"
        />
      </Paper>

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1 }}
      >
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Your Songs ({filtered.length})
        </Typography>
        <Button
          startIcon={<AddIcon />}
          variant="contained"
          onClick={() => navigate("/songs/new")}
        >
          Add New Song
        </Button>
      </Stack>

      {filtered.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography sx={{ opacity: 0.8 }}>
            No songs match your filters. Add a new one!
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Singer</TableCell>
                <TableCell>Year</TableCell>
                <TableCell>URL</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((song) => (
                <SongRow
                  key={song.id}
                  song={song}
                  playingId={playingId}
                  onPlayToggle={(id) =>
                    setPlayingId((p) => (p === id ? null : id))
                  }
                  onDelete={(id) => {
                    dispatch(deleteSong(id));
                    setSnack("Song deleted");
                  }}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Snackbar
        open={!!snack}
        autoHideDuration={3000}
        onClose={() => setSnack("")}
      >
        {snack && <Alert severity="success">{snack}</Alert>}
      </Snackbar>
    </Shell>
  );
}

export default SongsPage;
