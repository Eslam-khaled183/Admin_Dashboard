// NotFoundPage.jsx
import { Box, Button, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container
      maxWidth="sm"
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <Box sx={{ mb: 2 }}>
        <ErrorOutlineIcon color="error" sx={{ fontSize: 80 }} />
      </Box>
      <Typography variant="h3" component="h1" gutterBottom>
        404
      </Typography>
      
      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate("/")}
      >
        Go To HomePage
      </Button>
    </Container>
  );
};

export default NotFoundPage;