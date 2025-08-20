import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import {
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { logout, selectUser } from "../features/authSlice";

function Shell({ children }) {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ background: "#000", borderBottom: "1px solid #222" }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, letterSpacing: 0.5 }}
            component={RouterLink}
            to={user ? "/songs" : "/"}
            color="inherit"
            underline="none"
          >
            ♪ MuseBox
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          {user ? (
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip label={user.name} variant="outlined" />
              <Button
                startIcon={<LogoutIcon />}
                variant="outlined"
                color="inherit"
                onClick={() => {
                  dispatch(logout());
                  navigate("/login");
                }}
              >
                Logout
              </Button>
            </Stack>
          ) : (
            <Stack direction="row" spacing={1}>
              <Button
                component={RouterLink}
                to="/login"
                startIcon={<LoginIcon />}
                color="inherit"
              >
                Login
              </Button>
              <Button
                component={RouterLink}
                to="/signup"
                variant="contained"
                startIcon={<PersonAddAlt1Icon />}
              >
                Sign Up
              </Button>
            </Stack>
          )}
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 4, flex: 1 }}>
        {children}
      </Container>
    </Box>
  );
}

export default Shell;
