// import express from "express";
// import multer from "multer";
// import path from "path";
// import { create, getAllUsers, getUserById, update, deleteUser } from "../controller/userController.js";

// const route = express.Router();
// // Multer Storage Configuration
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); // Save images in "uploads" folder
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
//   },
// });
// const upload = multer({ storage });
// // API Routes
// route.post("/user", upload.single("image"), create); // Add image upload support
// route.get("/users", getAllUsers);
// route.get("/user/:id", getUserById);
// route.put("/update/user/:id", upload.single("image"), update); // Allow image updates
// route.delete("/delete/user/:id", deleteUser);

// export default route;

import express from "express";
import { create, getAllUsers, getUserById, update, deleteUser } from "../controller/userController.js";

const route = express.Router();

// API Routes
route.post("/user", create);
route.get("/users", getAllUsers);
route.get("/user/:id", getUserById);
route.put("/update/user/:id", update);
route.delete("/delete/user/:id", deleteUser);

export default route;

