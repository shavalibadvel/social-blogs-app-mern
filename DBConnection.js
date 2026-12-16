const mongoose=require("mongoose");
require("dotenv").config();
function DB_Connection(){
    const db_url=process.env.DB_URL;
    const db_name=process.env.DB_NAME;
    mongoose.connect(db_url+db_name).then(()=>{
        console.log("MongoDB connected successfully");
    }).catch((error)=>{
        console.log("MongoDB connection failed",error);
    });
}
module.exports=DB_Connection;