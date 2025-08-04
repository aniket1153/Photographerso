import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import photographerModel from "../models/photographerModel.js";
import appointmentModel from "../models/appointmentModel.js";
import validator from 'validator'




const photographerSignUP = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password ) {
      return res.json({ success: false, message: "Missing Details" });
    }

    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Please enter a valid email",
      });
    }

    if (password.length < 8) {
      return res.json({
        success: false,
        message: "Please enter a strong password",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userData = { name, email, password: hashedPassword };

    const newUser = new photographerModel(userData);
    const user = await newUser.save();
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.json({ success: true, token });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API for photographer login
const loginPhotographer = async (req, res) => {

  const { email, password } = req.body;

  try {
    

    console.log(email,password,"!@!")

    const user = await photographerModel.findOne({ email });

    console.log(user,"!@!")

    if (!user) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get photographer appointments
const appointmentsPhotographer = async (req, res) => {
  try {
    const { photographerId } = req.body;
    const appointments = await appointmentModel.find({ photographerId });

    res.json({ success: true, appointments });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to cancel appointment
const appointmentCancel = async (req, res) => {
  try {
    const { photographerId, appointmentId } = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);

    if (
      appointmentData &&
      appointmentData.photographerId.toString() === photographerId
    ) {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        cancelled: true,
      });
      return res.json({ success: true, message: "Appointment Cancelled" });
    }

    res.json({ success: false, message: "Invalid Appointment" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to mark appointment as completed
const appointmentComplete = async (req, res) => {
  try {
    const { photographerId, appointmentId } = req.body;
    const appointmentData = await appointmentModel.findById(appointmentId);

    if (
      appointmentData &&
      appointmentData.photographerId.toString() === photographerId
    ) {
      await appointmentModel.findByIdAndUpdate(appointmentId, {
        isCompleted: true,
      });
      return res.json({ success: true, message: "Appointment Completed" });
    }

    res.json({ success: false, message: "Invalid Appointment" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get all photographers list
const photographerList = async (req, res) => {
  try {
    const photographers = await photographerModel
      .find({ approvalStatus: "approved" })
      .select(["-password", "-email"]);
    res.json({
      success: true,
      photographers,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to change photographer availability
const changeAvailability = async (req, res) => {
  try {
    const { photographerId } = req.body;
    const photographer = await photographerModel.findById(photographerId);
    await photographerModel.findByIdAndUpdate(photographerId, {
      available: !photographer.available,
    });
    res.json({ success: true, message: "Availability Changed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get photographer profile
const photographerProfile = async (req, res) => {
  try {
    const { photographerId } = req.body;
    const profileData = await photographerModel
      .findById(photographerId)
      .select("-password");
    res.json({ success: true, profileData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to update photographer profile
const updatePhotographerProfile = async (req, res) => {
  try {
    const { photographerId, fees, address, available } = req.body;
    await photographerModel.findByIdAndUpdate(photographerId, {
      fees,
      address,
      available,
    });
    res.json({ success: true, message: "Profile Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// API to get dashboard data for photographer panel
const photographerDashboard = async (req, res) => {
  try {
    const { photographerId } = req.body;
    const appointments = await appointmentModel.find({ photographerId });

    let earnings = 0;
    let clients = new Set();

    appointments.forEach((item) => {
      if (item.isCompleted || item.payment) {
        earnings += item.amount;
      }
      clients.add(item.userId.toString());
    });

    const dashData = {
      earnings,
      appointments: appointments.length,
      clients: clients.size,
      latestAppointments: appointments.reverse(),
    };

    res.json({ success: true, dashData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

const approvePhotographer = (req, res) => {
  // Your logic to approve a photographer
  res.json({ success: true, message: "Photographer approved" });
};

export {
  loginPhotographer,
  appointmentsPhotographer,
  appointmentCancel,
  appointmentComplete,
  photographerList,
  changeAvailability,
  photographerProfile,
  updatePhotographerProfile,
  photographerDashboard,
  approvePhotographer,
  photographerSignUP
};
