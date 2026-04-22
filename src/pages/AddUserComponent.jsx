// @ts-nocheck
import {
  Box,
  Button,
  CircularProgress,
  Container,
  IconButton,
  TextField,
} from "@mui/material";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";

const AddUserComponent = ({ setclose, onUserAdded }) => {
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

  const addUser = async () => {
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
          avatar: avatarBase64, // add photo here
        }),
      }).then(() => {
        setprogress(false);
        if (onUserAdded) {
          onUserAdded();
        }
      });
    }, 1100); //
  };

  return (
    <Container
      sx={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 5,
        backgroundColor: "white",
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
      }}
      component="main"
      maxWidth="xs"
    >
      <IconButton
        onClick={() => {
          setclose(false);
        }}
        sx={{ position: "absolute", right: 8, top: 8 }}
      >
        <CloseIcon sx={{ fontSize: 30 }} />
      </IconButton>
      <Box
        sx={{
          mt: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box component="form" sx={{ mt: 0.5 }}>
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
              addUser();
              setclose(false);
            }}
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            {progress ? (
              <CircularProgress sx={{ color: "white", fontSize: 28 }} />
            ) : (
              "Add User"
            )}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default AddUserComponent;
