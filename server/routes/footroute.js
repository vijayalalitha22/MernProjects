import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createfootProduct, deletefootProduct, getfootProductById, getfootProducts, updatefootProduct } from "../controller/footcontroller.js";


const footroute = express.Router();

// Ensure uploads directory exists
const uploadDir = "uploads/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage for Product Images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Routes
footroute.post("/foot_details", upload.single("image"), createfootProduct);
footroute.get("/footproducts", getfootProducts);
footroute.get("/footproduct/:id",getfootProductById);
footroute.put("/update/footproduct/:id", upload.single("image"), updatefootProduct);
footroute.delete("/delete/footproduct/:id", deletefootProduct);

export default footroute;
