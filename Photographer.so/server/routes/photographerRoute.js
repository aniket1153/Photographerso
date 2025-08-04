import express from "express";
import {
  loginPhotographer,
  appointmentsPhotographer,
  appointmentCancel,
  photographerList,
  changeAvailability,
  appointmentComplete,
  photographerDashboard,
  photographerProfile,
  updatePhotographerProfile,
  photographerSignUP,
  
} from "../controllers/photographerController.js";
import authPhotographer from "../middleware/authPhotographer.js";
const photographerRouter = express.Router();

photographerRouter.get("/list", photographerList);

photographerRouter.post('/sign-up',photographerSignUP)

photographerRouter.post("/login", loginPhotographer);
photographerRouter.post(
  "/cancel-appointment",
  authPhotographer,
  appointmentCancel
);
photographerRouter.get(
  "/appointments",
  authPhotographer,
  appointmentsPhotographer
);
photographerRouter.post(
  "/change-availability",
  authPhotographer,
  changeAvailability
);
photographerRouter.post(
  "/complete-appointment",
  authPhotographer,
  appointmentComplete
);
photographerRouter.get("/dashboard", authPhotographer, photographerDashboard);
photographerRouter.get("/profile", authPhotographer, photographerProfile);
photographerRouter.post(
  "/update-profile",
  authPhotographer,
  updatePhotographerProfile
);

export default photographerRouter;
