import { Box, Typography, Paper, Button, Zoom, Fade } from "@mui/material";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { Link } from "react-router-dom";

const WelcomePage = () => {
  return (
    <Box
      sx={{
        height: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f8fafc",
        p: 3,
      }}
    >
      <Fade in={true} timeout={1000}>
        <Paper
          elevation={0}
          sx={{
            textAlign: "center",
            p: { xs: 4, md: 8 },
            borderRadius: 10,
            bgcolor: "transparent",
            maxWidth: "700px",
          }}
        >
          <Zoom in={true} style={{ transitionDelay: "300ms" }}>
            <Box
              sx={{
                display: "inline-flex",
                p: 3,
                borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                bgcolor: "#3f51b5",
                color: "white",
                mb: 4,
                boxShadow: "0 20px 40px rgba(63, 81, 181, 0.3)",
              }}
            >
              <DashboardCustomizeIcon sx={{ fontSize: 80 }} />
            </Box>
          </Zoom>

          <Typography
            variant="h2"
            fontWeight="900"
            sx={{
              color: "#1e293b",
              mb: 2,
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              letterSpacing: "-1px",
            }}
          >
            Welcome to <br />
            <span style={{ color: "#3f51b5" }}>Admin Dashboard</span>
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "#64748b",
              mb: 5,
              fontWeight: 400,
              lineHeight: 1.6,
            }}
          >
            We're happy to see you again. You'll find all the tools you need to
            manage your website right here in one place, easily..
          </Typography>

          {/* زر التفاعل الأساسي */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AutoAwesomeIcon />}
              sx={{
                borderRadius: "15px",
                px: 5,
                py: 1.5,
                textTransform: "none",
                fontSize: "1.1rem",
                boxShadow: "0 10px 20px rgba(63, 81, 181, 0.2)",
                bgcolor: "#3f51b5",
              }}
            >
              <Link
                to="/signup"
                style={{ textDecoration: "none", color: "white" }}
              >
                Sign Up
              </Link>
            </Button>

            <Button
              variant="contained"
              size="large"
              startIcon={<AutoAwesomeIcon />}
              sx={{
                borderRadius: "15px",
                px: 5,
                py: 1.5,
                textTransform: "none",
                fontSize: "1.1rem",
                boxShadow: "0 10px 20px rgba(63, 81, 181, 0.2)",
                bgcolor: "#3f51b5",
              }}
            >
              <Link
                to="/signin"
                style={{ textDecoration: "none", color: "white" }}
              >
                Sign In
              </Link>
            </Button>
          </Box>
        </Paper>
      </Fade>
    </Box>
  );
};

export default WelcomePage;
