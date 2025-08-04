import express from "express";
import {
  loginAdmin,
  appointmentsAdmin,
  appointmentCancel,
  addPhotographer,
  allPhotographers,
  adminDashboard,
  updatePhotographerStatus,
} from "../controllers/adminController.js";
import { changeAvailability } from "../controllers/photographerController.js";
import authAdmin from "../middleware/authAdmin.js";
import upload from "../middleware/multer.js";
const adminRouter = express.Router();

adminRouter.post("/login", loginAdmin);
adminRouter.post(
  "/add-photographer",
  // authAdmin,
  upload.single("image"),
  addPhotographer
);
adminRouter.get("/appointments",authAdmin, appointmentsAdmin);
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);
adminRouter.get("/all-photographers", authAdmin, allPhotographers);
adminRouter.post("/change-availability", authAdmin, changeAvailability);
adminRouter.get("/dashboard", authAdmin, adminDashboard);
adminRouter.post(
  "/update-photographer-status",
  authAdmin,
  updatePhotographerStatus
);

export default adminRouter;
