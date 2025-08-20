import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Link,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SongRow({ song, onDelete, playingId, onPlayToggle }) {
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const isPlaying = playingId === song.id;

  return (
    <TableRow hover>
      <TableCell>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 1,
              background: "#222",
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
            }}
          >
            {song.title.slice(0, 1).toUpperCase()}
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 600 }}>{song.title}</Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              {song.album || "Single"}
            </Typography>
          </Box>
        </Stack>
      </TableCell>
      <TableCell>{song.singer}</TableCell>
      <TableCell>{song.year}</TableCell>
      <TableCell>
        <Link
          href={song.url}
          target="_blank"
          rel="noreferrer"
          underline="hover"
        >
          Open
        </Link>
      </TableCell>
      <TableCell align="right">
        <Stack direction="row" spacing={1} justifyContent="flex-end">
          <Tooltip title={isPlaying ? "Pause" : "Play"}>
            <IconButton onClick={() => onPlayToggle(song.id)}>
              {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton onClick={() => navigate(`/songs/${song.id}/edit`)}>
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton color="error" onClick={() => setConfirm(true)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Stack>
        {isPlaying && (
          <audio
            src={song.url}
            autoPlay
            controls
            style={{ width: 280, marginTop: 8 }}
          />
        )}
        <Dialog open={confirm} onClose={() => setConfirm(false)}>
          <DialogTitle>Delete song?</DialogTitle>
          <DialogContent>
            Are you sure you want to delete “{song.title}”?
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirm(false)}>Cancel</Button>
            <Button
              color="error"
              variant="contained"
              onClick={() => {
                setConfirm(false);
                onDelete(song.id);
              }}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </TableCell>
    </TableRow>
  );
}

export default SongRow;
