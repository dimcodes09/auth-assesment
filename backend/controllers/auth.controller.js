import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { sendEmail } from "../utils/sendEmail.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      isVerified: false
    });

    const verifyToken = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    user.verifyToken = verifyToken;
    await user.save();

    const verifyLink = `http://localhost:3000/api/auth/verify/${verifyToken}`;

    await sendEmail(
      email,
      "Verify your email",
      `
        <h3>Verify your account</h3>
        <p>Click the link below to verify your email:</p>
        <a href="${verifyLink}">${verifyLink}</a>
      `
    );

    return res.json({
      message: "Registered. Check email to verify.",
      user
    });

  } catch (err) {
    return res.status(500).json({ message: "Registration failed" });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const token = req.params.token;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user)
      return res.status(404).json({ message: "User not found" });

    user.isVerified = true;
    user.verifyToken = null;
    await user.save();

    return res.json({ message: "Email verified successfully" });

  } catch {
    return res.status(400).json({ message: "Invalid or expired token" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(404).json({ message: "User not found" });

    if (!user.isVerified)
      return res.status(403).json({ message: "Verify email first" });

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d"
    });

    return res.json({
      message: "Login success",
      token
    });

  } catch {
    res.status(500).json({ message: "Login error" });
  }
};

export const logout = async (req, res) => {
  try {
    return res.json({
      message: "Logout successful"
    });
  } catch {
    return res.status(500).json({
      message: "Logout failed"
    });
  }
};