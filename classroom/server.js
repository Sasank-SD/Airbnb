const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
const sessionOption = {
    secret: "mysupersecretstring", 
    resave: false, 
    saveUninitialized: true 
}
app.use(session(sessionOption));
app.use(flash());
app.use((req,res,next)=>{
    res.locals.messages=req.flash("success");
    next();
})
app.get("/register",(req,res)=>{
    let {name="anonymous"} = req.query;
    req.session.name = name;
    console.log(req.session.name);
    req.flash("success", "user registered");
    res.redirect("/hello");
})
app.get("/hello",(req,res)=>{
//   res.send(`Hello ${req.session.name}`);
// console.log(req.flash("success"));
// res.locals.messages=req.flash("success")//another  methos to pass flash messages
res.render("page.ejs",{name:req.session.name});
})
// app.get("/test",(req,res)=>{
//     res.send("test successful");
// });
// app.get("/reqcount", (req, res) => {
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count =1;
//     }
//     res.send(`you sent a req ${req.session.count} times`)
// });

app.listen(8080, () => {
    console.log("server is listening");
});
