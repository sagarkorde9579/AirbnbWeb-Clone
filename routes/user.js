const express = require("express");
// 👇 allow this router to use parent route params (like :id)
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

router.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));

router.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }), userController.login
);

router.get("/logout", userController.logout);

module.exports = router;


// here use router.route read this in express.js 

// passport.authenticate("local",{failureRedirect:"/login",failureFlash:true,})
// Use for authentication. like if already user login
// if i enter wrong pass then show me ('Password or username is incorrect')--> this also defined by passport