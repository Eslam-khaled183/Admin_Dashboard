🚀 Real-Time Admin Dashboard
    A professional, fully responsive Full-Stack Admin Dashboard built with React.js and Material UI. This project features real-time data synchronization using Socket.io, user authentication, and a complete CRUD system.

✨ Key Features
   Real-Time Sync: Uses Socket.io to notify all connected users instantly when a user logs in, logs out, or is deleted.

Authentication: Complete login/signup flow with Protected Routes to secure the dashboard.

CRUD Operations: Full ability to Create, Read, Update, and Delete users via JSON-Server.

Live Notifications: Interactive MUI Snackbars and Alerts for success/error actions.

Modern UI: Built with Material UI, featuring a Dark/Light mode toggle and glassmorphism design elements.

User Status: Real-time "Active" status tracking for users.

🛠️ Tech Stack

- Frontend: React.js, Material UI (MUI), React Router Dom.

- Real-time: Socket.io (Client & Server).

- Mock Backend: JSON-Server.

- State Management: React Context API & Hooks.

# Installation & Setup

1. Clone the repository
  git clone https://github.com/Eslam-khaled183/Admin_Dashboard.git
  cd your-repo-name

2. Install Dependencies
  npm install
  npm install express socket.io


3. Run the Servers (3 Terminals required)

 - Terminal 1: JSON Server (Database)
    json-server --watch data/db.json --port 3100

 - Terminal 2: Socket.io Server
    node socketServer.js

 - Terminal 3: React Frontend
    npm start


# 📸 Screenshots
![Dashboard Screen](./images/HomeLight.jpg)
![Dashboard Screen](./images/HomeDark.jpg)
