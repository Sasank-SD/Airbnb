const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrap.js");
const Listing = require("../models/listing.js");
const {isLoggedin,isOwner,validateListing} =  require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


//index
// router.get("/",wrapAsync(listingController.index));


  // craete route
// router.post("/",validateListing,wrapAsync(listingController.createListing));

  // router.get("/:id",wrapAsync(listingController.showListing));
  // Edit Route
  // router.get("/:id/edit",isLoggedin,wrapAsync(listingController.editListing));
  // update route
  // router.put("/:id",isLoggedin,isOwner,wrapAsync(listingController.updateListing));
  // Delete route
  // router.delete("/:id",isLoggedin,wrapAsync(listingController.deleteListing));
  
  //70th step                 70th step                  70th step 
  router.route("/")
  .get(wrapAsync(listingController.index))
  .post(isLoggedin,upload.single('Listing[image]'),wrapAsync(listingController.createListing));
  
  router.get("/new",isLoggedin,listingController.renderNewForm);
  
  router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedin,isOwner,upload.single('Listing[image]'),wrapAsync(listingController.updateListing))
  .delete(isLoggedin,wrapAsync(listingController.deleteListing));
  
  router.get("/:id/edit",isLoggedin,wrapAsync(listingController.editListing));

  module.exports = router;