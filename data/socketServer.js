// socketServer.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { 
    origin: "*", 
    methods: ["GET", "POST"] 
  },
});

io.on("connection", (socket) => {

  // when someone login
  socket.on("login", (userId) => {
    console.log("Event Received: User login 🔑 | UserID:", userId);
    io.emit("user-login", userId); 
  });

  // when someone logout
  socket.on("logout", (userId) => {
    console.log("Event Received: User logout 🚪 | UserID:", userId);
    io.emit("user-logout", userId);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected ❌");
  });
  
  socket.on("delete-user", () => {
  console.log("A user was deleted, notifying everyone...");
  io.emit("user-login"); 
});
});

server.listen(4000, () => {
  console.log("🚀 Socket server is running on http://localhost:4000");
});