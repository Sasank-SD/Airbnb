const Listing = require("./models/listing.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema }= require("./schema.js");
const {reviewSchema }= require("./schema.js");//for joi
const Review = require("./models/review.js");
module.exports.validateListing=(req,res,next)=>{
  let {error} = listingSchema.validate(req.body);
  
  if(error){
    throw new ExpressError(400,error);
  }else{
    next();
  }
}
module.exports.validateReview=(req,res,next)=>{
  let {error} = reviewSchema.validate(req.body);
  
  if(error){
    throw new ExpressError(400,error);
  }else{
    next();
  }
}
module.exports.isLoggedin = (req,res,next)=>{
    // console.log(req.user);
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You Must be logged in to create/delete listing");
      return  res.redirect("/login");
      }
      next();
}

module.exports.saveRedirectUrl = (req,res,next)=>{
   if(req.session.redirectUrl){
    res.locals.redirectUrl = req.session.redirectUrl;
   }
   next();
}

module.exports.isOwner = async(req,res,next)=>{
  let {id} = req.params;
  let listing = await Listing.findById(id);
  if(!listing.owner._id.equals(res.locals.curUser._id)){
    req.flash("error","You dont have permission to edit");
   return res.redirect(`/listing/${id}`);
  }
  next();
}
module.exports.isAuthor = async(req,res,next)=>{
  let {id,reviewId} = req.params;
  let review = await Review.findById(reviewId);
  if(!review.author.equals(res.locals.curUser._id)){
    req.flash("error","You dont have permission to delete");
   return res.redirect(`/listing/${id}`);
  }
  next();
}
