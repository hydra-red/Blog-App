import HttpError from "../models/error.models.js";
import Post from "../models/post.models.js";
import User from "../models/user.models.js";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

async function getPosts(req, res, next) {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    if (!posts) {
      return next(new HttpError("Error occured while fetching the Posts", 500));
    }

    return res
      .status(200)
      .json({ message: "Posts fetched successfully", posts });
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while fetching the posts ${error.message}`,
        500,
      ),
    );
  }
}

async function getPost(req, res, next) {
  try {
    const id = req.params.id;

    const post = await Post.findById(id);

    if (!post) {
      return next(new HttpError("Error occured while fetching the post", 404));
    }

    return res.status(200).json({ message: "Post fetched successfully", post });

  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while getting the Post ${error.message}`,
        500,
      ),
    );
  }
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
      randomUUID() +
      "." +
      thumbnail.name.split(".")?.[thumbnail.name.split(".").length - 1];

    thumbnail.mv(
      path.join(import.meta.dirname, "..", "..", "uploads", fileName),
      (err) => {
        if (err) {
          return next(new HttpError(`Error while Uploading thumbnail`, 500));
        }
      },
    );

    const newPost = await Post.create({
      title,
      category,
      description,
      thumbnail: fileName,
      creator: req.user?.id,
    });

    if (!newPost) {
      return next(new HttpError("Error while creating post", 500));
    }

    const user = await User.findById(req.user.id);
    user.posts = user.posts + 1;

    await user.save();

    return res
      .status(201)
      .json({ message: "Post created successfully", newPost });
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while creating the post: ${error.message}`,
        500,
      ),
    );
  }
}

async function getCategoryPost(req, res, next) {
  try {
    const {category} = req.params;
    
    const posts = await Post.find({category}).sort({createdAt:-1});

    if(!posts){
      return next(new HttpError("No post found",404))
    }

    res.status(200).json({message:"Post fetched Successfully",posts})

  } catch (error) {
    return next(new HttpError(`Something went wrong while fetching the post ${error.message}`,500))
  }
}

async function getUserPosts(req, res, next) {
  try {
    const id = req.params.id;

    const posts = await Post.find({creator:id}).sort({createdAt:-1})

    if(!posts){
      return next(new HttpError("No post found",404))
    }

    res.status(200).json({message:"Posts fetched Successfully",posts})
  } catch (error) {
    return next(new HttpError(`Something went wrong while fetching Posts ${error.message}`,500))
  }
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
