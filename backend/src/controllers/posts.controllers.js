import HttpError from "../models/error.models.js";
import Post from "../models/post.models.js"
import User from "../models/user.models.js"
import path from "path"
import fs from "fs"
import { randomUUID } from "crypto";


async function getPosts(req, res, next) {
  res.json({ message: "Posts route is working" });
}

async function getPost(req, res, next) {
  res.json({ message: "Get single Post" });
}

async function createPost(req, res, next) {
  try {
    const { title, category, description } = req.body;
    const { thumbnail } = req.files;

    if (!title || !category || !description || !thumbnail) {
      return next(new HttpError("Empty feild!", 422));
    }

    if (thumbnail.size > 2000000) {
      return next(new HttpError("Thumbnail size is Greater the 2mb", 422));
    }

    const fileName =
      thumbnail.name.split(".")?.[0] +
      randomUUID() + "."+
      thumbnail.name.split(".")?.[thumbnail.name.split(".").length - 1];

      thumbnail.mv()

  } catch (error) {
    return next(
      new HttpError("Something went wrong while creating the post", 500),
    );
  }
}

async function getCategoryPost(req, res, next) {
  res.json({ message: "Get Category Post" });
}

async function getUserPosts(req, res, next) {
  res.json({ message: "Get Category Post" });
}

async function editPost(req, res, next) {
  res.json({ message: "Edit Post Route" });
}

async function deletePost(req, res, next) {
  res.json({ message: "Delete Post Route" });
}

export {
  getPosts,
  getPost,
  createPost,
  getCategoryPost,
  getUserPosts,
  editPost,
  deletePost,
};
