const UserModel=require("../models/UserSchema");
const bcrypt=require('bcrypt');
const jwt=require("jsonwebtoken")
require("dotenv").config();
class UserService{
    static async register(userData){
        const {name,email,password}=userData;
        const existing=await UserModel.findOne({email});
        if(existing){
            const error=new Error("Email already Existed");
            error.status=409;
            throw error;
        }
        const salt=10;
        const hashedPassword=await bcrypt.hash(password,salt);
        const user=new UserModel({name,email,password:hashedPassword});
        const response=await user.save()
        const safe=response.toObject();
        delete safe.password;
        return safe;
        
        
    }
    static async login(userData) {
        const { email, password } = userData;

        if (!email || !password) {
            const err = new Error("Email and password are required");
            err.status = 400;
            throw err;
        }

        const user = await UserModel.findOne({ email });
        if (!user) {
            const err = new Error("Invalid email or password");
            err.status = 401;
            throw err;
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            const err = new Error("Invalid email or password"); // same message — no enumeration
            err.status = 401;
            throw err;
        }

        const safe = user.toObject();
        delete safe.password;

        const token = jwt.sign(
            { sub: String(safe._id), email: safe.email },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return { data: safe, token };
    }
}
module.exports=UserService;
