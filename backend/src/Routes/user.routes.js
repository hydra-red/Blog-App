import route from "express";
import {
  registerUser,
  loginUser,
  getUser,
  changeAvatar,
  editUser,
  getAuthors,
} from "../controllers/users.controllers.js";
import authJWT from "../middlewares/auth.middleware.js";

const router = route.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/:id",getUser);
router.get("/", getAuthors);
router.patch("/change-avatar", changeAvatar);
router.patch("/edit-user", editUser);

export default router;
