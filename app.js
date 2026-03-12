 const socket = require("socket.io");
 const express = require("express");
 const app  = express();


  app.get("/",(req,res)=>{
   res.sendFile(__dirname+'/public/index.html')
 })

const server = app.listen(3000,()=>{
   console.log("Server is Running")
 });
 const io = socket(server);
 io.on('connection',(socket)=>{
    socket.on("chat",(data)=>{
      io.sockets.emit("chat",data)
      
    });
    socket.on("typing",(name)=>{
      socket.broadcast.emit('typing',name)
      
    })
 });

