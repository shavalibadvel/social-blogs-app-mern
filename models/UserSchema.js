const { required } = require("joi");
const mongoose=require("mongoose");
const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        maxLength:[100,"Name should be atmost 100 characters "],
        minLength:[2,"Name should be atleast 2 characters "],
        required:[true,"Name is required"],
        trim:true,
        lowercase:true,
        match: [
                /^[A-Za-z0-9 ]+$/,
                'Name may only contain letters, numbers, and spaces'
        ]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        trim:true,
        lowercase:true,
        unique:true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
    },
    password:{
        type:String,
        required:[true,"password needed"],
        minLength:8,
    }
},{
    timestamps:true
})
const UserModel=mongoose.model("users",UserSchema);
module.exports=UserModel;