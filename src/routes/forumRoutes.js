import { Router } from "express";
import {
    addComment,
    addLike,
    addPost,
    deletePost,
    findPostByAuthor,
    findPostById, findPostByPeriod, findPostsByTags, updatePost
} from "../controller/forumController.js";

const router = Router();

router.post("/forum/post/:user", addPost);
router.get("/forum/post/:postId", findPostById);
router.patch("/forum/post/:postId/like", addLike);
router.get("/forum/posts/author/:user", findPostByAuthor);
router.patch("/forum/post/:postId/comment/:commenter", addComment);
router.delete("/forum/post/:postId", deletePost);
router.get("forum/posts/tags", findPostsByTags);
router.get("/forum/posts/period", findPostByPeriod);
router.patch("/forum/post/:postId", updatePost);

export default router;



