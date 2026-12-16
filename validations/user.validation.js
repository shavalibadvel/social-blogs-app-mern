const joi=require("joi");

const userValidator=joi.object({
    name:joi.string().min(2).max(100).required().pattern(/^[a-zA-Z1-9 ]+$/),
    email:joi.string().email().required(),
    password:joi.string().min(8).required(),
});
module.exports=userValidator;
