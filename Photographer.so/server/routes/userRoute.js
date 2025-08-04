import express from "express";
import {
  loginUser,
  registerUser,
  getProfile,
  updateProfile,
} from "../controllers/userController.js";
// import {
//   approvePhotographer,
//   rejectPhotographer,
//   listApprovedPhotographers,
// } from "../controllers/photographerController.js";
import upload from "../middleware/multer.js";
import authUser from "../middleware/authUser.js"
const userRouter = express.Router();

// User Routes
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/get-profile", authUser, getProfile);
userRouter.post(
  "/update-profile",
  upload.single("image"),
  authUser,
  updateProfile
);

// Photographer Routes
// userRouter.get("/photographers", listApprovedPhotographers);
// userRouter.post("/approve-photographer", authUser, approvePhotographer);
// userRouter.post("/reject-photographer", authUser, rejectPhotographer);

export default userRouter;
