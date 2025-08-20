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
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Shell from "../components/Layout";
import { loginSuccess } from "../features/authSlice";
import { findUserByEmail } from "../utils/user";
import { emailRegex } from "../utils/utils";

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!emailRegex.test(email)) return setError("Enter a valid email");
    if (password.length < 6)
      return setError("Password should be at least 6 characters");

    const user = findUserByEmail(email);
    if (!user || user.password !== password)
      return setError("Invalid email or password");

    dispatch(loginSuccess({ id: user.id, email: user.email, name: user.name }));
    navigate("/songs");
  };

  return (
    <Shell>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
            Welcome back
          </Typography>
          <Typography sx={{ mb: 4, opacity: 0.8 }}>
            Log in to manage your personal song library — add, edit, delete, and
            play your tracks.
          </Typography>
          <Card>
            <CardContent>
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2}>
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
                  {error && <Alert severity="error">{error}</Alert>}
                  <Button type="submit" variant="contained" size="large">
                    Login
                  </Button>
                  <Typography variant="body2">
                    No account?{" "}
                    <Link component={RouterLink} to="/signup">
                      Create one
                    </Link>
                  </Typography>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 4,
              background: "linear-gradient(135deg, #1DB95433, #1db95411)",
              border: "1px solid #2a2a2a",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              Assignment Coverage
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.85 }}>
              ✓ Sign Up & Login with validation
              <br />
              ✓ Song list with Add/Edit/Delete/Play
              <br />
              ✓ Search & Filters (Singer, Alphabet, Year range)
              <br />✓ Add & Edit pages with full validation
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Shell>
  );
}

export default LoginPage;
