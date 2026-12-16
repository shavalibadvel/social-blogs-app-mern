const express = require('express');
const router = express.Router();
const AuthController=require("../controllers/auth.controller");
const userInputValidation=require("../middlewares/user.validator.middleware");
router.post("/login",AuthController.login);

router.post("/register", userInputValidation,AuthController.register);





module.exports = router;