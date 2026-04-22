import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Root from "./root";
import Home from "./home/Home";
import Signup from "./signup/signup";
import Signin from "./signin/signin";
import EditProfileDesign from "./pages/editProfile";
import NotFoundPage from "./pages/notfoundpage";

import { useContext, useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { ThemeContext, ThemeProviderWrapper } from "./pages/ThemeContext";
import WelcomePage from "./pages/welcomPage";

function App() {
  return (
    <ThemeProviderWrapper>
      <InnerApp />
    </ThemeProviderWrapper>
  );
}

function InnerApp() {
  const { isDarkMode } = useContext(ThemeContext);
  const [close, setclose] = useState(false);
  const [searchQuery, setsearchQuery] = useState("");
  // @ts-ignore
  const [user, setUser] = useState(JSON.id ? JSON.parse(localStorage.getItem("user")) : null);
  
  const darkTheme = createTheme({
    palette: {
      mode: isDarkMode ? "dark" : "light",
      primary: { main: "#0366b7da" },
      secondary: { main: "#f48fb1" },
      background: { default: isDarkMode ? "#121212" : "#f5f5f5", paper: isDarkMode ? "#1d1d1d" : "#fff" },
      text: { primary: isDarkMode ? "#ffffff" : "#000000" },
    },
  });

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Root user={user} setclose={setclose} setsearchQuery={setsearchQuery}  />}>
        <Route index element={<WelcomePage />} />
        <Route path="/home" element={<Home close={close} setclose={setclose} searchQuery={searchQuery} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin setUser={setUser} />} />
        <Route path="/edit" element={<EditProfileDesign />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    )
  );

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;