import express from "express";
import * as postController from "../controllers/postController.js";
import {
  validateCreatePost,
  validateUpdatePost,
} from "../middleware/validationMiddleware.js";

const router = express.Router();

router.get("/", postController.getAllPosts);
router.get("/:id", postController.getPostById);
router.post("/", validateCreatePost, postController.createPost);
router.put("/:id", validateUpdatePost, postController.updatePost);
router.delete("/:id", postController.deletePost);

export default router;
