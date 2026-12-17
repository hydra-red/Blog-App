import route from "express";
import {
  registerUser,
  loginUser,
  getUser,
  changeAvatar,
  editUser,
  getAuthors,
  logout,
} from "../controllers/users.controllers.js";
import authJWT from "../middlewares/auth.middleware.js";

const router = route.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", authJWT, logout);
router.get("/:id", authJWT, getUser);
router.get("/", authJWT, getAuthors);
router.post("/change-avatar", authJWT, changeAvatar);
router.patch("/edit-user", authJWT, editUser);

export default router;
