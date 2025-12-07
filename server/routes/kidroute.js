import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createbagProduct, deletebagProduct, getbagProductById, getbagProducts, updatebagProduct } from "../controller/bagcontroller.js";
import { createkidProduct, deletekidProduct, getkidProductById, getkidProducts, updatekidProduct } from "../controller/kidcontroller.js";


const kidroute = express.Router();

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
kidroute.post("/kid_details", upload.single("image"), createkidProduct);
kidroute.get("/kidproducts", getkidProducts);
kidroute.get("/kidproduct/:id",getkidProductById);
kidroute.put("/update/kidproduct/:id", upload.single("image"), updatekidProduct);
kidroute.delete("/delete/kidproduct/:id", deletekidProduct);

export default kidroute;
