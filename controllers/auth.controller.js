const UserService = require("../services/user.service");
const { message } = require("../validations/user.validation");

async function register(req,res){

    try {
        const user = await UserService.register(req.body);
        return res.status(201).json({ 
            message: "User registered successfully", 
            data: user
         });
    } catch (error) {
        if(error.name==="ValidationError"){
            res.status(400).json({message:"Validation failed", errors:error.errors});
        }
        if(error.code===11000){
            res.status(409).json({message:"email already registered"})
        }
        return res.status(error.status || 500).json({
            message:error.status?error.message:"User registration failed"
        });
    }

}
async function login(req,res){
    const userData=req.body;
    try{
        const user=await UserService.login(userData);
        res.cookie('token', user.token, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000 // 1 hour — matches expiresIn: '1h'
            });
        return res.status(200).json({message:"login successfully",userDetails:user.data});
        
    }catch (error) {
        if (error.status === 401 || error.status === 400) {
            return res.status(error.status).json({ message: error.message });
        }
        console.error("Login error:", error);
        return res.status(500).json({ message: "Login failed" });
    }
}
module.exports={login,register};