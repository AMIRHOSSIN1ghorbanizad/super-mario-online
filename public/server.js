const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

const rooms = {};

io.on("connection", socket => {
  socket.on("joinRoom", ({room, name}) => {
    room = String(room).toUpperCase().slice(0,8);

    if (!rooms[room]) rooms[room] = {};

    if (Object.keys(rooms[room]).length >= 12) {
      socket.emit("errorMessage", "اتاق پر است!");
      return;
    }

    rooms[room][socket.id] = {
      id: socket.id,
      name: String(name || "بازیکن").slice(0,14),
      x: 60,
      y: 310
    };

    socket.join(room);
    socket.data.room = room;

    io.to(room).emit("players", Object.values(rooms[room]));
  });

  socket.on("move", position => {
    const room = socket.data.room;
    if (!room || !rooms[room] || !rooms[room][socket.id]) return;

    const player = rooms[room][socket.id];
    player.x = Math.max(0, Math.min(670, Number(position.x) || 0));
    player.y = Math.max(0, Math.min(310, Number(position.y) || 0));

    socket.to(room).emit("playerMove", player);
  });

  socket.on("disconnect", () => {
    const room = socket.data.room;
    if (room && rooms[room]) {
      delete rooms[room][socket.id];
      io.to(room).emit("players", Object.values(rooms[room]));
      if (Object.keys(rooms[room]).length === 0) delete rooms[room];
    }
  });
});

server.listen(process.env.PORT || 3000, "0.0.0.0");
