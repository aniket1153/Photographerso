import mongoose from "mongoose";

const photographerSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, unique: true },
    password: { type: String },
    image: { type: String },
    backgroundImage: { type: String },
    specialization: { type: String }, // should have an enum
    experience: { type: Number },
    about: { type: String },
    available: { type: Boolean, default: true },
    fees: { type: Number },
    slots_booked: [
      { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
    ],
    address: {
      street: { type: String },
      city: { type: String },
      state: { type: String },
      zipCode: { type: Number },
      country: { type: String },
    },
    date: { type: Date, default: Date.now },
    socialMedia: {
      instagram: { type: String },
      facebook: { type: String },
      twitter: { type: String },
    },
    location: {
      type: String,
    },
    work: [
      {
        imageUrl: { type: String },
        description: { type: String },
        category: { type: String },
      },
    ],
    ratings: {
      average: { type: Number, default: 0 },
      totalReviews: { type: Number, default: 0 },
    },
    reviews: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        rating: { type: Number, min: 1, max: 5 },
        comment: { type: String },
        date: { type: Date, default: Date.now },
      },
    ],
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    role: { type: String, default: "photographer" },
  },
  { timestamps: true }
);

const Photographer = mongoose.model("Photographer", photographerSchema);
export default Photographer;
