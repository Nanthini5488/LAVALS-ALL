const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const socketEvents = require("./socket/events");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

socketEvents(io);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});