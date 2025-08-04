import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import photographerModel from "../models/photographerModel.js";
import bcrypt from "bcrypt";
import validator from "validator";
import { v2 as cloudinary } from "cloudinary";
import userModel from "../models/userModel.js";

// API for admin login
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {

      const options = {email:email,password:password}

      const token = jwt.sign(options, process.env.JWT_SECRET);

      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get all appointments list
const appointmentsAdmin = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({});
    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for appointment cancellation
const appointmentCancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      cancelled: true,
    });

    res.json({ success: true, message: "Appointment Cancelled" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for adding Photographer
const addPhotographer = async (req, res) => {
  console.log(req.body, "data from admin");
  

  try {
    const {
      name,
      email,
      password,
      specialization,
      experience,
      about,
      fees,
      address,
    } = req.body;
    const imageFile = req.file;

    // checking for all data to add photographer
    if (
      !name ||
      !email ||
      !password ||
      !specialization ||
      !experience ||
      !about ||
      !fees ||
      !address
    ) {
      return res.json({ success: false, message: "Missing Details" });
    }

    // validating email format
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    // validating strong password
    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }

    // hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // upload image to cloudinary
    const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
      resource_type: "image",
    });
    const imageUrl = imageUpload.secure_url;

    const photographerData = {
      name,
      email,
      image: imageUrl,
      password: hashedPassword,
      specialization,
      experience,
      about,
      fees,
      address: JSON.parse(address),
      date: Date.now(),
      status: "pending",
    };

    const newPhotographer = new photographerModel(photographerData);
    await newPhotographer.save();
    res.json({
      success: true,
      message: "Photographer Added, Pending Approval",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get all approved photographers list for admin panel
const allPhotographers = async (req, res) => {
  try {
    const photographers = await photographerModel
      .find({ status: "approved" })
      .select("-password");
    res.json({ success: true, photographers });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get dashboard data for admin panel
const adminDashboard = async (req, res) => {
  try {
    const photographers = await photographerModel.find({});
    const users = await userModel.find({});
    const appointments = await appointmentModel.find({});

    const dashData = {
      photographers: photographers.length,
      appointments: appointments.length,
      users: users.length,
      latestAppointments: appointments.reverse(),
    };

    res.json({ success: true, dashData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to approve or reject photographer registration
const updatePhotographerStatus = async (req, res) => {
  try {
    const { photographerId, status } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.json({ success: false, message: "Invalid status" });
    }

    await photographerModel.findByIdAndUpdate(photographerId, { status });
    res.json({ success: true, message: `Photographer ${status}` });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  loginAdmin,
  appointmentsAdmin,
  appointmentCancel,
  addPhotographer,
  allPhotographers,
  adminDashboard,
  updatePhotographerStatus,
};
