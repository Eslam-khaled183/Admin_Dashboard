// @ts-nocheck
import {
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { socket } from "../sockets/sockets";
import { Link } from "react-router-dom";

const Signin = ({ setUser }) => {
  const navigate = useNavigate();
  const [progress, setprogress] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setprogress(true);
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const password = data.get("password");
    //get data from json server
    try {
      const response = await fetch(`http://localhost:3100/mydata`);
      const users = await response.json();
      const user = users.find(
        (item) => item.email === email && item.password === password,
      );

      if (user) {
        localStorage.setItem("user", JSON.stringify(user));

        //update active status
        await fetch(`http://localhost:3100/mydata/${user.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active: true }),
        });

        setUser(user);
        
        // to listen in all browser user login
        socket.emit("login", user.id);
        setprogress(false);
        navigate("/home");
      } else {
        setOpenSnackbar(true);
        setprogress(false);
      }
    } catch (error) {
      console.log(error);
      setprogress(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper
        elevation={3}
        sx={{
          marginTop: 8,
          padding: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderRadius: 2,
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}></Avatar>

        <Typography component="h1" variant="h5">
          Sign In
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.2 }}
          >
            {progress ? (
              <CircularProgress sx={{ color: "white", fontSize: 28 }} />
            ) : (
              "Sign In"
            )}
          </Button>

          <Grid container>
            <Grid item xs>
              <Link variant="body2"></Link>
            </Grid>
            <Grid item>
              <Link
                style={{ textDecoration: "none", color: "#0366b7da" }}
                to="/signup"
              >
                {"Don't have an account? Sign Up"}
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Paper>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000} 
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }} 
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          ❌ Email or Password is incorrect
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Signin;
