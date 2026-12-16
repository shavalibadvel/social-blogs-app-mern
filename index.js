const Connect_mongodb=require("./DBConnection");
const express=require("express");
require("dotenv").config();
const server=express();
const port=process.env.PORT;
const base=process.env.BASE_URL;
const AuthRouter=require("./routes/auth.routes");

Connect_mongodb();
// register and login of user
server.use(express.json());
server.use(base+"/auth",AuthRouter);





server.listen(port,()=>{
    console.log("Server started successfully on Port number: ",port);
});