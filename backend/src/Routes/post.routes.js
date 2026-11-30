import route from "express";
import {getPosts} from "../controllers/posts.js"

const router = route.Router();

router.get("/",getPosts)

export default router;