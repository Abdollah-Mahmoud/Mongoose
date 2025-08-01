import UserModel from "../../DB/models/User.model.js";
import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";
import crypto from "crypto";

const key = crypto
  .createHash("sha256")
  .update("my_secret_key")
  .digest("base64")
  .substring(0, 32);

const encryptPhone = (phone) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);

  let encrypted = cipher.update(phone, "utf8", "hex");
  encrypted += cipher.final("hex");

  return `${iv.toString("hex")}:${encrypted}`;
};

// Signup
export const signup = async (req, res) => {
  try {
    const { email, password, phone, name, age } = req.body;

    const existing = await UserModel.findOne({ email });
    if (existing) return res.json({ message: "Email already exists." });

    const hashedPassword = await bcrypt.hash(password, 8);
    const encryptedPhone = encryptPhone(phone);

    const user = new UserModel({
      email,
      password: hashedPassword,
      phone: encryptedPhone,
      name,
      age,
    });

    await user.save();
    return res.json({ message: "User added successfully." });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Signup error", error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) return res.json({ message: "Invalid email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ message: "Invalid email or password" });

    const token = jwt.sign({ userId: user._id }, "secretKey", {
      expiresIn: "1h",
    });
    return res.json({ message: "Login successful", token });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Login error", error: error.message });
  }
};

// Update
export const updateUser = async (req, res) => {
  try {
    const userId = req.userId;
    const { email, name, age } = req.body;

    const user = await UserModel.findById(userId);
    if (!user) return res.json({ message: "User not found" });

    if (email && email !== user.email) {
      const exists = await UserModel.findOne({ email });
      if (exists) return res.json({ message: "Email already exists" });
      user.email = email;
    }

    if (name) user.name = name;
    if (age) user.age = age;

    await user.save();
    return res.json({ message: "User updated" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Update error", error: error.message });
  }
};

// Delete
export const deleteUser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await UserModel.findByIdAndDelete(userId);
    if (!user) return res.json({ message: "User not found" });
    return res.json({ message: "User deleted" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Delete error", error: error.message });
  }
};

// Get User
export const getUserData = async (req, res) => {
  try {
    const user = await UserModel.findById(req.userId).select("-password");
    if (!user) return res.json({ message: "User not found" });
    return res.json(user);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Get user error", error: error.message });
  }
};
