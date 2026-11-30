import express from "express"
import cors from "cors"
import userRoutes from "./Routes/user.routes.js"
import postRoutes from "./Routes/post.routes.js"
import {notFound,errorHandler} from "./middlewares/errors.middlewares.js"

const app = express();

app.use(express.json({extended:true}))// Extended: true allows for rich objects and arrays to be encoded into the URL-encoded format, allowing for a JSON-like experience with URL-encoded.
app.use(express.urlencoded({extended:true}))// Extended: true allows for rich objects and arrays to be encoded into the URL-encoded format, allowing for a JSON-like experience with URL-encoded.
app.use(cors({credentials:true, origin:process.env.CORS_ORIGIN})) // credentials: true allows cookies to be sent with requests

app.use("/api/v1/users", userRoutes);
app.use("/api/v1/posts", postRoutes);

app.use(notFound)
app.use(errorHandler)

export default app;