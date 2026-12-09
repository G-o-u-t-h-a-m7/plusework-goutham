import express from "express";
import { getAllStudents, createStudent, getStudentById, updateStudentById,registerStudent,loginStudent,logoutStudent,getProfile,deleteStudentById } from "../controller/studentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import askGemini from "../controller/aiController.js"
import aiRateLimiter from "../middleware/aiRateLimiter.js"

const router = express.Router();

router.post("/login",loginStudent)
router.post("/logout",logoutStudent)
router.post("/register",registerStudent)
router.post("/",authMiddleware,roleMiddleware("admin"),upload.single("file"),validateSchema,createStudent)
router.get("/",authMiddleware,roleMiddleware("admin","student"),getAllStudents)
router.get("/profile",authMiddleware,roleMiddleware("admin","student"),getProfile)  
router.post("/ai",aiRateLimiter,askGemini)
router.get("/:id",roleMiddleware("admin","student"),getStudentById)
router.put("/:id",roleMiddleware("admin"),updateStudentById)
router.delete("/:id",roleMiddleware("admin"),deleteStudentById)

// router.post("/login",loginStudent)
// router.post("/register",registerStudent)
// router.post("/",createStudent)
// router.get("/",getAllStudents)
// router.get("/profile",getProfile)  
// router.post("/ai",askGemini)
// router.get("/:id",getStudentById)
// router.put("/:id",updateStudentById)
// router.delete("/:id",deleteStudentById)



export default router;