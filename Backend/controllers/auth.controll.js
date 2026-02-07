import express from "express";
import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//TOKEN
const genrerateToken = (id) => {
  let token = jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  return token;
};

export default genrerateToken;

export const signUp = async (req, res) => {
  try {
    //
    const { firstName, lastName, email, password } = req.body; // extract data from user
    if (!firstName || !lastName || !email || !password) {
      // check all fields are fields
      return res.status(400).json({ message: "All fields are required " });
    }
    //now check user  exist ?

    const existUser = await User.findOne({ email });
    if (existUser) {
      return res.status(200).json({ message: "User already exists" });
    }

    //Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // user create

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashPassword,
    });

    res.status(201).json({
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      plan: user.plan,
      freeAppliesLeft: user.freeAppliesLeft,
      paidAppliesLeft: user.paidAppliesLeft,
      token: genrerateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email & Password required" });
    }
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "invaild credenatials" });
    }
    //mastch
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Credinatial" });
    }

    //token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        email: user.email,
        plan: user.plan,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
