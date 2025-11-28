
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
cloudinary.config({
    cloud_name :process.env.CLOUD_NAME,
    api_key:process.env.CLOUD_API_KEY ,
    api_secret:process.env.CLOUD_API_SECRET
//these keys name is mandatory cant be changed in cloudinary.config..but we can change our keys in process.env(environmental variable);
})
//defining our storage--->
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: 'wanderlust_DEV',
      allowedformats: ["png","jpg","jpeg"]
    },
  });
  module.exports = {
    cloudinary,
    storage
  }