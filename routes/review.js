const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrap.js");
const {validateReview, isLoggedin, isAuthor}=require("../middleware.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const reviewController = require("../controllers/review.js");
// reviews
router.post("/",isLoggedin,validateReview,wrapAsync(reviewController.createReview));
    // Delete review route
    router.delete("/:reviewId",isLoggedin,isAuthor,wrapAsync(reviewController.deleteReview));
    
    module.exports = router;

    