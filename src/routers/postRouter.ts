import {
  createPost,
  deletePost,
  getAllPosts,
  getPostById,
  updatePost,
} from "#controllers";
import { authenticate, authorize, upload, validateByZod } from "#middlewares";
import { postSchema } from "#schemas";
import { Router } from "express";

const postRouter = Router();

postRouter
  .route("/")
  .get(getAllPosts)
  .post(
    authenticate,
    upload.single("image"),
    validateByZod(postSchema),
    createPost,
  );

postRouter
  .route("/:id")
  .get(getPostById)
  .put(
    authenticate,
    authorize,
    upload.single("image"),
    validateByZod(postSchema),
    updatePost,
  )
  .delete(authenticate, authorize, deletePost);

export default postRouter;
