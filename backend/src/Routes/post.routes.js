import route from "express";
import {
  getPosts,
  getPost,
  createPost,
  getCategoryPost,
  getUserPosts,
  editPost,
  deletePost,
} from "../controllers/posts.controllers.js";
import authJWT from "../middlewares/auth.middleware.js";

const router = route.Router();

router.route("/").get(getPosts).post(authJWT,createPost);
router.route("/:id").get(getPost).patch(authJWT,editPost).delete(authJWT,deletePost);
router.route("/categories/:category").get(getCategoryPost);
router.route("/users/:id").get(getUserPosts)

export default router;
