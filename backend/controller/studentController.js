import mongoose from "mongoose";
import { timingSafeEqual } from "node:crypto";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Student from "../model/Student.js";
import {
  deleteFromCloudinary,
  isCloudinaryConfigured,
  uploadToCloudinary,
} from "../utils/uploadToCloudinary.js";
import logger from "../config/logger.js";

function toSafeStudent(doc) {
  const obj = typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
  delete obj.password;
  delete obj.__v;
  return obj;
}

function getCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
  };
}

export const registerStudent = async (req, res, next) => {
  try {
    const { name, email, department, age, password, adminBootstrapKey } = req.body;

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const expectedBootstrapKey = process.env.ADMIN_BOOTSTRAP_KEY || "";
    const providedBootstrapKey = typeof adminBootstrapKey === "string" ? adminBootstrapKey : "";
    const isValidBootstrapKey = expectedBootstrapKey.length > 0 &&
      Buffer.byteLength(expectedBootstrapKey) === Buffer.byteLength(providedBootstrapKey) &&
      timingSafeEqual(Buffer.from(expectedBootstrapKey), Buffer.from(providedBootstrapKey));
    const isFirstAccount = (await Student.countDocuments()) === 0;
    const student = await Student.create({
      name,
      email,
      department,
      age,
      password: hashedPassword,
      role: isFirstAccount && isValidBootstrapKey ? "admin" : "student",
    });

    logger.info("Student registered successfully", { StudentId: student._id });
    return res.status(201).json({
      message: "Student registered successfully",
      student: toSafeStudent(student),
    });
  } catch (error) {
    logger.error("Error registering student", { error: error.message });
    next(error);
  }
};

export const loginStudent = async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Authentication is not configured" });
    }

    const student = await Student.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!student) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: student._id.toString(), role: student.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("token", token, getCookieOptions());
    logger.info("Student logged in successfully", { StudentId: student._id });

    return res.status(200).json({
      message: "Login successful",
      student: toSafeStudent(student),
    });
  } catch (error) {
    logger.error("Error logging in", { error: error.message });
    next(error);
  }
};

export const logoutStudent = (req, res) => {
  const { httpOnly, secure, sameSite } = getCookieOptions();
  res.clearCookie("token", { httpOnly, secure, sameSite });
  return res.status(200).json({ message: "Logout successful" });
};

export const getProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.user.id).select("-password");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    logger.info("Fetched student profile", { StudentId: req.user.id });
    return res.status(200).json({ success: true, student: toSafeStudent(student) });
  } catch (error) {
    logger.error("Error fetching profile", { error: error.message });
    next(error);
  }
};

export const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().select("-password").sort({ createdAt: -1 });
    logger.info("Fetched all students");
    return res.status(200).json(students.map(toSafeStudent));
  } catch (error) {
    logger.error("Error fetching students", { error: error.message });
    next(error);
  }
};

export const createStudent = async (req, res, next) => {
  try {
    const {
      name,
      email,
      department,
      age,
      password,
      role = "student",
      imageUrl = "",
    } = req.body;

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    let storedImageUrl = imageUrl.trim();
    let imagePublicId = "";

    if (req.file) {
      if (!isCloudinaryConfigured()) {
        return res.status(503).json({
          message: "Image upload service is not configured",
        });
      }
      const image = await uploadToCloudinary(req.file.buffer);
      storedImageUrl = image.secure_url;
      imagePublicId = image.public_id;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const student = await Student.create({
      name,
      email,
      department,
      age,
      password: hashedPassword,
      role: role === "admin" ? "admin" : "student",
      imageUrl: storedImageUrl,
      imagePublicId,
    });

    logger.info("Student created successfully", { StudentId: student._id });
    return res.status(201).json({
      message: "Student created successfully",
      student: toSafeStudent(student),
    });
  } catch (error) {
    logger.error("Error creating student", { error: error.message });
    next(error);
  }
};

export const getStudentById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    if (req.user.role !== "admin" && req.user.id !== req.params.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const student = await Student.findById(req.params.id).select("-password");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    logger.info("Fetched student by ID", { StudentId: req.params.id });
    return res.status(200).json(toSafeStudent(student));
  } catch (error) {
    logger.error("Error fetching student", { error: error.message });
    next(error);
  }
};

export const updateStudentById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const { name, email, department, age, password, role, imageUrl } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (email !== undefined) updates.email = email;
    if (department !== undefined) updates.department = department;
    if (age !== undefined) updates.age = age;
    if (role !== undefined) updates.role = role;
    if (imageUrl !== undefined) updates.imageUrl = imageUrl.trim();
    if (typeof password === "string" && password.trim()) {
      updates.password = await bcrypt.hash(password, 10);
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields provided for update" });
    }

    const student = await Student.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    logger.info("Updated student by ID", { StudentId: req.params.id });
    return res.status(200).json(toSafeStudent(student));
  } catch (error) {
    logger.error("Error updating student", { error: error.message });
    next(error);
  }
};

export const deleteStudentById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (student.imagePublicId && isCloudinaryConfigured()) {
      try {
        await deleteFromCloudinary(student.imagePublicId);
      } catch (cleanupError) {
        logger.error("Failed to delete Cloudinary image", {
          StudentId: req.params.id,
          error: cleanupError.message,
        });
      }
    }

    logger.info("Deleted student by ID", { StudentId: req.params.id });
    return res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    logger.error("Error deleting student", { error: error.message });
    next(error);
  }
};
