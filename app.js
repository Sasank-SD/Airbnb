if(process.env.NODE_ENV != "production"){
  require('dotenv').config()
}


const express = require("express");
const app=express();
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const wrapAsync = require("./utils/ExpressError.js");
const listingRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const cookieParser  = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const locaLstrategy = require("passport-local");
const User = require("./models/user.js");
const {listingSchema} = require("./schema.js");

app.use(cookieParser());
app.engine('ejs', ejsMate);
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
  console.log("connected to DB");
}).catch((err)=>{
  console.log(err);
})
async function main(){
  await mongoose.connect(MONGO_URL);
}
const path = require("path");
const Listing = require('./models/listing.js');
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));
app.listen(8080,()=>{
  console.log("server is listening to port 8080");
});

const sessionOption = {
  secret: "mysupersecretcode", 
  resave: false, 
  saveUninitialized: true ,
  cookie:{
    expires:Date.now() + 7*24*60*60*1000,
    maxAge: 7*24*60*60*1000,
    httpOnly:true,
  }
}
app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new locaLstrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
   res.locals.success = req.flash("success");
   res.locals.error = req.flash("error");
   res.locals.curUser = req.user;
   next();
})

app.get("/demouser",async(req,res)=>{
  let fakeuser = new User({
    email:"vinod@mail.com",
    username:"delta"
  });
 let registeredUser = await User.register(fakeuser,"helloworld");
 console.log(registeredUser);
 res.send(registeredUser);
});

app.get("/getcookies",(req,res)=>{
  res.cookie("greet","hello");
  res.cookie("hii","hello");
  res.send("sent you some cookies");
})
// app.get("/testlisting",async(req,res)=>{
// let sampletesting = new Listing({
//   title:"My New Villa",
//   description:"By The Beach",
//   price:1200,
// location:"Goa",
// country:"India"
// });
// await sampletesting.save();
// console.log("sample was saved");
// res.send("successful");
// })

// // Index Route
// app.get("/listings",wrapAsync(async(req,res,next)=>{
//   const allListing  = await Listing.find({});
//   res.render("index.ejs",{allListing});
// }));

// // New Route
// app.get("/listings/new",wrapAsync(async(req,res,next)=>{
//   res.render("new.ejs");
// }));

// // Show Route
// app.get("/listings/:id",wrapAsync(async(req,res,next)=>{
//   let {id}=req.params;
//   // const listing  = await Listing.findById(id);
//   const listing  = await Listing.findById(id).populate("reviews");
//   res.render("show.ejs",{listing});
// }));

// // create Route
// // app.post("/listings",wrapAsync(async(req,res,next)=>{
// //   let result = listingSchema.validate(req.body);
// //   if(result.error){
// //     throw new ExpressError(400,result.error);
// //   }
// //   const newListing = new Listing(req.body.listing);
// //    await newListing.save();
// //   res.redirect("/listings");
// // }));
// // 24 step ->
// const validateListing = (req,res,next)=>{
//   let {error} = listingSchema.validate(req.body);
//   if(error){
//     let errMsg = error.details.map((e)=> e.message).join(",");
//     throw new ExpressError(400,error);
//   }
//   else{
//     next();
//   }
// }
// const validateReview= (req,res,next)=>{
//   let {error} = reviewSchema.validate(req.body);
//   if(error){
//     let errMsg = error.details.map((e)=> e.message).join(",");
//     throw new ExpressError(400,error);
//   }
//   else{
//     next();
//   }
// }
// app.post("/listings",validateListing,wrapAsync(async(req,res,next)=>{
//   const newListing = new Listing(req.body.listing);
//    await newListing.save();
//   res.redirect("/listings");
// }));

// // Edit Route
// app.post("/listings/:id/edit",wrapAsync(async(req,res,next)=>{
//   let {id}=req.params;
//   const listing  = await Listing.findById(id);
//   res.render("edit.ejs",{listing});
// }));

// // Update Route
// app.put("/listings/:id",validateListing,wrapAsync(async(req,res,next)=>{
//   let {id}=req.params;
//   const listing  = await Listing.findByIdAndUpdate(id,{...req.body.listing});
//   res.redirect(`/listings/${id}`);
// }));

// // Delete Route
// app.delete("/listings/:id",wrapAsync(async(req,res,next)=>{
//   let {id}=req.params;
//   await Listing.findByIdAndDelete(id);
//   res.redirect("/listings");
// }));

// // Review Route
// app.post("/listings/:id/reviews",validateReview,wrapAsync(async(req,res,next)=>{
//   let {id} = req.params;
//   let list = await Listing.findById(id);
//   let newreview = new Review(req.body.review);
//   await newreview.save();
//   await list.reviews.push(newreview);
//   await list.save();
//   res.redirect(`/listings/${id}`);
// }));

// //Review delete route
// app.delete("/listings/:id/reviews/:reviewId",async(req,res,next)=>{
//   let {id,reviewId}=req.params;
//   await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
//   await Review.findByIdAndDelete(reviewId);
//   res.redirect(`/listings/${id}`);
// }) 

app.use("/listing",listingRouter);
app.use("/listing/:id/reviews",reviewsRouter);
app.use("/",userRouter)

app.all("*",(req,res,next)=>{
  next(new ExpressError(404,"Page not found"));
});

app.use((err,req,res,next)=>{
  let {status=500,message="something went wront"} = err;
  // res.status(status).send(message);
  res.status(status).render("error.ejs",{err});
});


