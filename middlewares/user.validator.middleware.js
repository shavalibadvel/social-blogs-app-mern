const userValidator=require("../validations/user.validation");
function userInputValidation(req,res,next){
    const {error} =userValidator.validate(req.body)
    if(error){
        return res.status(400).json({message:error.details[0].message})
    }
    next();
}



module.exports=userInputValidation;