import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import upload from "express-fileupload"; // express-fileupload is a middleware for handling file uploads
import path from "path"; // path module is used to get the absolute path of the current directory
import userRoutes from "./Routes/user.routes.js";
import postRoutes from "./Routes/post.routes.js";
import { notFound, errorHandler } from "./middlewares/errors.middlewares.js";

const app = express();

const __dirname = path.resolve(); // path.resolve() returns the absolute path of the current directory
app.use(express.json({ extended: true })); // Extended: true allows for rich objects and arrays to be encoded into the URL-encoded format, allowing for a JSON-like experience with URL-encoded.
app.use(express.urlencoded({ extended: true })); // Extended: true allows for rich objects and arrays to be encoded into the URL-encoded format, allowing for a JSON-like experience with URL-encoded.
app.use(cors({ credentials: true, origin:process.env.CORS_ORIGIN})); // credentials: true allows cookies to be sent with requests
app.use(cookieParser());
app.use(upload()); // express-fileupload is a middleware for handling file uploads
app.use("/uploads", express.static(__dirname + "./uploads")); // express.static() is a built-in middleware function in Express. It serves static files and is based on serve-static. Here we are serving the uploads folder as a static folder so that we can access the uploaded files from the frontend
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/posts", postRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
