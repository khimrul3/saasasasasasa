const express=require("express");
const app=express();
const server=require("http").createServer(app);
const io=require("socket.io")(server);

let males=[],females=[],pairs={};

app.use(express.static("public"));

io.on("connection",(socket)=>{

socket.on("join",(u)=>{
socket.gender=u.gender;
socket.nickname=u.name;

if(u.gender==="male"){
females.length?match(socket,females.shift()):males.push(socket);
}else{
males.length?match(socket,males.shift()):females.push(socket);
}
});

socket.on("msg",(m)=>{
if(/http|www/.test(m))return;
let bad=["fuck","shit","bitch"];
if(bad.some(w=>m.toLowerCase().includes(w)))return;

let p=pairs[socket.id];
if(p) io.to(p).emit("msg",{text:m,name:socket.nickname});
});

socket.on("typing",()=>{
let p=pairs[socket.id];
if(p) io.to(p).emit("typing",socket.nickname);
});

socket.on("stopTyping",()=>{
let p=pairs[socket.id];
if(p) io.to(p).emit("stopTyping");
});

});

function match(a,b){
pairs[a.id]=b.id;
pairs[b.id]=a.id;

io.to(a.id).emit("partnerName",b.nickname);
io.to(b.id).emit("partnerName",a.nickname);
}

server.listen(3000);
