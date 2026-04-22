import { Home, Logout, Settings } from "@mui/icons-material";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { socket } from "../sockets/sockets";

const Drawerr = ({ drawerWidth }) => {
  const navigate = useNavigate();
  const myList = [
    { text: "Home", icon: <Home />, path: "/home" },
    { text: "Settings", icon: <Settings />, path: "/edit" },
  ];

  const handleLogout = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      await fetch(`http://localhost:3100/mydata/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: false }),
      });

      socket.emit("logout", user.id);
      localStorage.removeItem("user");
      navigate("/signin");
      window.location.reload();
    }
    navigate("/signin");
  };

  return (
    <Drawer
      sx={{
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant="permanent"
      anchor="left"
      open={true}
    >
      <List>
        <ListItem>
          <Typography variant="h6">ADMIN DASHBOARD</Typography>
        </ListItem>
        {myList.map((item) => {
          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          );
        })}

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon
              onClick={() => {
                handleLogout();
              }}
            >
              <Logout />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Drawerr;
