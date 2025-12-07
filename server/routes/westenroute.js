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
import { createwestenProduct, deletewestenProduct, getwestenProductById, getwestenProducts, updatewestenProduct } from "../controller/westencontroller.js";


const westenroute = express.Router();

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
westenroute.post("/westen_details", upload.single("image"), createwestenProduct);
westenroute.get("/westenproducts", getwestenProducts);
westenroute.get("/westenproduct/:id",getwestenProductById);
westenroute.put("/update/westenproduct/:id", upload.single("image"), updatewestenProduct);
westenroute.delete("/delete/westenproduct/:id", deletewestenProduct);

export default westenroute;
