// @ts-nocheck
import {
  Box,
  Button,
  CircularProgress,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [roll, setroll] = useState("");
  const [password, setpassword] = useState("");
  const [progress, setprogress] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const register = async () => {
    setprogress(true);
    let avatarBase64 = null;
    if (avatar) {
      avatarBase64 = await toBase64(avatar); // convert photo to Base64
    }
    setTimeout(() => {
      fetch("http://localhost:3100/mydata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          roll,
          password,
          active: false,
          avatar: avatarBase64, //add photo
        }),
      }).then(() => {
        setprogress(false);
        navigate("/signin");
      });
    }, 1100); 
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography component="h1" variant="h5">
          Sign Up
        </Typography>
        <Box component="form" sx={{ mt: 3 }}>
          <TextField
            onChange={(eo) => {
              setfullName(eo.target.value);
            }}
            fullWidth
            label="Full Name"
            margin="normal"
            required
          />
          <TextField
            onChange={(eo) => {
              setemail(eo.target.value);
            }}
            fullWidth
            label="Email Address"
            margin="normal"
            required
          />
          <TextField
            onChange={(eo) => {
              setroll(eo.target.value);
            }}
            fullWidth
            label="Roll"
            margin="normal"
            required
          />
          <TextField
            onChange={(eo) => {
              setpassword(eo.target.value);
            }}
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            required
          />
          <TextField
            type="file"
            accept="image/*"
            onChange={(e) => setAvatar(e.target.files[0])}
            margin="normal"
            fullWidth
          />
          <Button
            onClick={() => {
              register();
            }}
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            {progress ? (
              <CircularProgress sx={{ color: "white", fontSize: 28 }} />
            ) : (
              "Sign Up"
            )}
          </Button>
          <Typography variant="body1" sx={{ color: "lightblue" }}>
            Have You Account?{" "}
            <Link
              style={{ textDecoration: "none", color: "#0366b7da" }}
              to="/signin"
            >
              Signin
            </Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default Signup;
