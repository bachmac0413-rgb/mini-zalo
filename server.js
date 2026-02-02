const express = require("express");
const http = require("http");
const {Server} = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let users = [];

io.on("connection", socket=>{

    socket.on("join", name=>{
        socket.name = name;
        users.push(name);

        io.emit("users", users);
    });

    socket.on("chat", msg=>{
        io.emit("chat", {
            name: socket.name,
            msg: msg
        });
    });

    socket.on("disconnect", ()=>{
        users = users.filter(u=>u !== socket.name);
        io.emit("users", users);
    });

});

server.listen(3000, ()=>{
    console.log("Server running...");
});
