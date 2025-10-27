import express from "express";
import { registerUser, getUsers, loginUser, getCurrentUser, deleteUser } from "../controllers/userController.js";
import { authMiddleware } from "../middleWares/authMiddleware.js";
import { adminMiddleware } from "../middleWares/adminMiddleWare.js";

const router = express.Router();

// Register a new user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Get all users
router.get("/",authMiddleware,adminMiddleware, getUsers);

// Me middleware
router.get("/me",authMiddleware, getCurrentUser);

router.delete('/:id', authMiddleware, adminMiddleware, deleteUser)

export default router;
