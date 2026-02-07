import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // ===== PLAN SYSTEM =====
    plan: {
      type: String,
      enum: ["free", "basic", "pro", "jobhunter"],
      default: "free",
    },

    freeAppliesLeft: {
      type: Number,
      default: 3,
    },

    paidAppliesLeft: {
      type: Number,
      default: 0,
    },

    planExpiry: {
      type: Date,
      default: null,
    },
    forgetPasswordOTP:{
      type:String
    },
    otpExpire:{
      type:Date
    },

    // ===== EXTENSION =====
    extensionConnected: {
      type: Boolean,
      default: false,
    },

    // ===== ACCOUNT STATUS =====
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const User =  mongoose.model("User", userSchema);
