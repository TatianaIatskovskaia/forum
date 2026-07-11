import { Router } from "express";
import {
    addComment,
    addLike,
    addPost,
    deletePost,
    findPostByAuthor,
    findPostById, findPostsByPeriod, findPostsByTags, updatePost
} from "../controller/forumController.js";

const router = Router();

router.post("/post/:user", addPost);
router.get("/post/:id", findPostById);
router.patch("/post/:id/like", addLike);
router.get("/posts/author/:user", findPostByAuthor);
router.patch("/post/:id/comment/:commenter", addComment);
router.delete("/post/:id", deletePost);
router.get("/posts/tags", findPostsByTags);
router.get("/posts/period", findPostsByPeriod);
router.patch("/post/:id", updatePost);

export default router;



