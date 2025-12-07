// import express from "express";
// import mongoose from "mongoose";
// import bodyParser from "body-parser";
// import dotenv from "dotenv";
// import cors from "cors";
// import route from "./routes/userRoute.js";

// const app = express();
// dotenv.config();
// // Middleware
// app.use(bodyParser.json());
// app.use(cors());
// // Serve uploaded images statically
// app.use("/uploads", express.static("uploads"));
// // MongoDB Connection
// const PORT = process.env.PORT || 7000;
// const MONGOURL = process.env.MONGO_URL;
// mongoose.connect(MONGOURL)
//   .then(() => {
//     console.log("MongoDB connection successful");
//     app.listen(PORT, () => {
//       console.log(`Server running on port: ${PORT}`);
//     });
//   })
//   .catch((error) => console.log("MongoDB connection error:", error));

// // Routes
// app.use("/api", route);

import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import route from "./routes/userRoute.js";
import router from "./routes/productroute.js";
import multer from "multer";
import path from "path";
import Product from "./model/productModel.js"; // Ensure you have a Product model
import westenroute from "./routes/westenroute.js";
import menroute from "./routes/menroute.js";
import footroute from "./routes/footroute.js";
import bagroute from "./routes/bagroute.js";
import kidroute from "./routes/kidroute.js";

const app = express();
dotenv.config();

// Middleware
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Serve uploaded images statically
app.use("/uploads", express.static("uploads"));

// Configure Multer for Image Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/"); // Save files in 'uploads' folder
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
    }
});
const upload = multer({ storage });

// ✅ API to Edit Product (Admin Can Change Name, Price, and Image)
app.put("/api/products/:id", upload.single("image"), async (req, res) => {
    try {
        const { name, price } = req.body;
        let imageUrl = req.body.image_url; // Keep existing image URL if no new file

        if (req.file) {
            imageUrl = `/uploads/${req.file.filename}`; // Update if a new image is uploaded
        }

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { name, price, image_url: imageUrl },
            { new: true }
        );

        res.json({ message: "Product updated successfully", product: updatedProduct });
    } catch (error) {
        res.status(500).json({ error: "Error updating product" });
    }
});

// MongoDB Connection
const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;
mongoose.connect(MONGOURL)
    .then(() => {
        console.log("MongoDB connection successful");
        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
        });
    })
    .catch((error) => console.log("MongoDB connection error:", error));

// Routes
app.use("/api", route);
app.use("/api",router);
app.use("/api",westenroute);
app.use("/api",menroute);
app.use("/api",footroute);
app.use("/api",bagroute);
app.use("/api",kidroute);
