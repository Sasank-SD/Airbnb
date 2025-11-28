const User = require("../models/user.js");
module.exports.renderSignupform =  (req, res) => {
    res.render("users/signup.ejs");
};
module.exports.renderLoginform = (req, res) => {
    res.render("users/login.ejs");
};
module.exports.signup = async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const res1 = await User.register(newUser, password);
        console.log(username, email, password);
        console.log(res1);
        req.logIn(res1,(err) => {
            if (err) {
               return next(err); 
            }
            req.flash("success", "welcome to wanderlust");
            res.redirect("/listing");
        })
    } catch (e) {
        req.flash("error", "User already registered");
        res.redirect("/signup");
    }
};
module.exports.login =  async (req, res) => {
    req.flash("success", "welcome back to wanderlust");
    let redirectUrl = res.locals.redirectUrl || "/listing";
    res.redirect(redirectUrl);
};
module.exports.logout =  (req, res, next) => {
    req.logOut((err) => {
        if (err) {
           return next(err);
        }
        req.flash("success", "You are logged out");
        res.redirect("/listing");
    })
};