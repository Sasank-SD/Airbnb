const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;

const geocodingClient = mbxGeocoding({ accessToken: mapToken});

module.exports.index = async (req,res)=>{
    // console.log(req.cookies);
    const allListing = await Listing.find({});
    res.render("index.ejs",{allListing});
  };

  module.exports.renderNewForm = (req,res)=>{
   
    res.render("new.ejs");
  };
  module.exports.createListing = async(req,res,next)=>{
    // let {title,description,image,location,country,price}=req.body;
  // let listing = req.body.Listing;
  let response = await geocodingClient.forwardGeocode({
      // query: 'New Delhi, India',
      query: req.body.Listing.location,
       limit: 1
     })
       .send();
  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.Listing);
  newListing.owner = req.user._id;
  newListing.image = {url,filename};
  newListing.geometry = response.body.features[0].geometry;
  await newListing.save();
  req.flash("success","New listing added successfully");
  res.redirect("/listing");
  };
  module.exports.showListing = async(req,res)=>{
    let {id} = req.params;
    // console.log(id);
    const list =await Listing.findById(id).populate({
      path:"review",
      populate:{
        path:"author"
      },
    }).populate("owner");
    if(!list){
        req.flash("error","Listing does not exist");
            res.redirect("/listing");
    }
    res.render("show.ejs",{list});
  };
  module.exports.editListing = async(req,res)=>{
    let {id} = req.params;
    // console.log(id);
    const list =await Listing.findById(id);
    let originalImageUrl = list.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_350");
    res.render("edit.ejs",{list,originalImageUrl});
  };
  module.exports.updateListing = async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.Listing});
    if(typeof req.file !== "undefined"){
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image = {url,filename};
      await listing.save();
    }
    req.flash("success","Listing edited successfully");
    res.redirect(`/listing/${id}`);
  };
  module.exports.deleteListing = async(req,res)=>{
    let {id} = req.params;
    console.log(id);
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing successfully deleted");
    res.redirect("/listing");
  };