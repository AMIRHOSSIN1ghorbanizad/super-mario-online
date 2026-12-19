
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

const rooms = {};
const colors = [
 "#ef4444","#7c3aed","#0891b2",
 "#16a34a","#ea580c","#db2777",
 "#4f46e5","#854d0e","#0f766e",
 "#9333ea","#be123c","#0369a1"
];

io.on("connection", socket => {

 socket.on("joinRoom", data => {
  const room = String(data.room || "")
   .toUpperCase().replace(/[^A-Z0-9]/g,"")
   .slice(0,8);

  if(!room) return;

  if(!rooms[room]) rooms[room] = {};

  if(Object.keys(rooms[room]).length >= 12){
   socket.emit("errorMessage","اتاق پر است!");
   return;
  }

  const player = {
   id:socket.id,
   name:String(data.name || "بازیکن").slice(0,14),
   x:60,
   y:310,
   color:colors[Object.keys(rooms[room]).length]
  };

  rooms[room][socket.id] = player;
  socket.join(room);
  socket.data.room = room;

  socket.emit("joined",player);
  io.to(room).emit("players",Object.values(rooms[room]));
 });

 socket.on("move",position=>{
  const room=socket.data.room;
  if(!room || !rooms[room]) return;

  const player=rooms[room][socket.id];
  if(!player) return;

  const px=Number(position.x);
  const py=Number(position.y);

  if(!Number.isFinite(px)||!Number.isFinite(py)) return;

  player.x=Math.max(0,Math.min(670,px));
  player.y=Math.max(0,Math.min(310,py));

  socket.to(room).emit("playerMove",player);
 });

 socket.on("disconnect",()=>{
  const room=socket.data.room;
  if(!room || !rooms[room]) return;

  delete rooms[room][socket.id];

  io.to(room).emit("players",Object.values(rooms[room]));

  if(Object.keys(rooms[room]).length===0){
   delete rooms[room];
  }
 });
});

server.listen(process.env.PORT || 3000,"0.0.0.0",()=>{
 console.log("Game server started");
});
