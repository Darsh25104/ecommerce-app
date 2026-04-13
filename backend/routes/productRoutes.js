const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
require("dotenv").config();

// ✅ Setup Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Setup Multer to upload directly to Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "ecommerce-products", // folder name in your Cloudinary account
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

const upload = multer({ storage });

// ✅ POST /api/products/upload — Upload a product image
router.post("/upload", upload.single("image"), (req, res) => {
  try {
    const imageUrl = req.file.path; // Cloudinary gives back the image URL here
    res.json({ imageUrl });
  } catch (err) {
    res.status(500).json({ message: "Image upload failed", error: err.message });
  }
});

module.exports = router;