// @ts-nocheck
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Avatar,
  CircularProgress,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { Edit } from "@mui/icons-material";
import { useState, useRef, useContext } from "react";
import NotFoundPage from "./notfoundpage";
import { ThemeContext } from "../pages/ThemeContext";

const EditProfileDesign = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [avatar, setAvatar] = useState(user ? user.avatar : "");
  const [progress, setProgress] = useState(false);
  const fileInputRef = useRef(null);

  const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);

  // Update profile data
  const updateData = async (event) => {
    event.preventDefault();
    setProgress(true);
    const data = new FormData(event.currentTarget);
    const email = data.get("email");
    const fullName = data.get("fullName");
    const password = data.get("password");

    const newUser = await fetch(`http://localhost:3100/mydata/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, fullName, password, avatar }),
    });
    localStorage.setItem("user", JSON.stringify(await newUser.json()));
    setTimeout(() => setProgress(false), 500);
  };

  if (!user) return <NotFoundPage />;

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
          Edit Profile
        </Typography>

        {/* Dark Mode Switch */}
        <FormControlLabel
          control={
            <Switch
              checked={isDarkMode}
              onChange={() => setIsDarkMode((prev) => !prev)}
            />
          }
          label={isDarkMode ? "Dark Mode" : "Light Mode"}
        />

        {/* Avatar */}
        <Box sx={{ position: "relative", mt: 2 }}>
          <Avatar sx={{ width: 80, height: 80 }} src={avatar} />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => setAvatar(reader.result);
                reader.readAsDataURL(file);
              }
            }}
          />
          <Box
            onClick={() => fileInputRef.current.click()}
            sx={{
              position: "absolute",
              bottom: 0,
              right: 0,
              backgroundColor: "#1976d2",
              borderRadius: "50%",
              width: 30,
              height: 30,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Edit sx={{ color: "white", fontSize: 18 }} />
          </Box>
        </Box>

        <Box
          component="form"
          onSubmit={updateData}
          sx={{ mt: 3, width: "100%" }}
        >
          <TextField
            fullWidth
            margin="normal"
            name="fullName"
            defaultValue={user.fullName}
          />
          <TextField
            fullWidth
            margin="normal"
            name="email"
            defaultValue={user.email}
          />
          <TextField
            fullWidth
            margin="normal"
            name="password"
            type="password"
            defaultValue={user.password}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            {progress ? (
              <CircularProgress sx={{ color: "white", fontSize: 28 }} />
            ) : (
              "Update Profile"
            )}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default EditProfileDesign;
