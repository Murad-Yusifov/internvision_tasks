import express from "express";
import { createComment, deleteComment, getCommentsByPost } from "../controllers/commentController.js";

const router = express.Router()

router.get("/:postId", getCommentsByPost)
router.post("/", createComment)
router.delete("/:id", deleteComment)


export default router;