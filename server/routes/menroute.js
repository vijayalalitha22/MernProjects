// import express from "express";
// import multer from "multer";
// import path from "path";
// import { createProduct, getAllProducts, updateProduct, deleteProduct } from "../controller/productController.js";

// const route = express.Router();

// // Multer Storage for Product Images
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/products/"); // Save product images in "uploads/products"
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({ storage });

// route.post("/products", upload.single("image"), createProduct);
// route.get("/products", getAllProducts);
// route.put("/update/product/:id", upload.single("image"), updateProduct);
// route.delete("/delete/product/:id", deleteProduct);

// export default route;
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { createmenProduct, deletemenProduct, getmenProductById, getmenProducts, updatemenProduct } from "../controller/mencontroller.js";


const menroute = express.Router();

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
menroute.post("/men_details", upload.single("image"), createmenProduct);
menroute.get("/menproducts", getmenProducts);
menroute.get("/menproduct/:id",getmenProductById);
menroute.put("/update/menproduct/:id", upload.single("image"), updatemenProduct);
menroute.delete("/delete/menproduct/:id", deletemenProduct);

export default menroute;
