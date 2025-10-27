import express from "express";
import { createPost, deletePost, getPostById, getPosts, updatePost } from "../controllers/postController.js";
const router = express.Router()

router.get("/", getPosts)
router.post("/", createPost)
router.get("/:id", getPostById)
router.delete("/:id", deletePost)
router.put("/:id", updatePost)



export default router;