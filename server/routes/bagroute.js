import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createbagProduct, deletebagProduct, getbagProductById, getbagProducts, updatebagProduct } from "../controller/bagcontroller.js";


const bagroute = express.Router();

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
bagroute.post("/bag_details", upload.single("image"), createbagProduct);
bagroute.get("/bagproducts", getbagProducts);
bagroute.get("/bagproduct/:id",getbagProductById);
bagroute.put("/update/bagproduct/:id", upload.single("image"), updatebagProduct);
bagroute.delete("/delete/bagproduct/:id", deletebagProduct);

export default bagroute;
