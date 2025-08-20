import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { nanoid } from "@reduxjs/toolkit";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Shell from "../components/Layout";
import { signupSuccess } from "../features/authSlice";
import { findUserByEmail, saveUser } from "../utils/user";
import { emailRegex } from "../utils/utils";

function SignupPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) return setError("Name is required");
    if (!emailRegex.test(email)) return setError("Enter a valid email");
    if (findUserByEmail(email)) return setError("Email is already registered");
    if (password.length < 6)
      return setError("Password should be at least 6 characters");
    if (password !== confirm) return setError("Passwords do not match");

    const newUser = {
      id: nanoid(),
      name: name.trim(),
      email: email.trim(),
      password,
    };
    saveUser(newUser);
    dispatch(
      signupSuccess({
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
      })
    );
    navigate("/songs");
  };

  return (
    <Shell>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={7}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            Create your account
          </Typography>
          <Card>
            <CardContent>
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2}>
                  <TextField
                    label="Name"
                    fullWidth
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <TextField
                    label="Email"
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <TextField
                    label="Confirm Password"
                    type="password"
                    fullWidth
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
                  {error && <Alert severity="error">{error}</Alert>}
                  <Button type="submit" variant="contained" size="large">
                    Sign Up
                  </Button>
                  <Typography variant="body2">
                    Already have an account?{" "}
                    <Link component={RouterLink} to="/login">
                      Log in
                    </Link>
                  </Typography>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={5}>
          <Paper
            sx={{
              p: 4,
              textAlign: "center",
              background:
                "radial-gradient(1000px 400px at 0% 0%, #1db95422, transparent)",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Why MuseBox?
            </Typography>
            <Typography sx={{ opacity: 0.85 }}>
              A clean, Spotify-inspired personal music manager built for this
              assignment using React, Redux Toolkit & Material UI.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Shell>
  );
}

export default SignupPage;
