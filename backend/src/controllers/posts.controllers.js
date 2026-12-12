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
    const { category } = req.params;

    const posts = await Post.find({ category }).sort({ createdAt: -1 });

    if (!posts) {
      return next(new HttpError("No post found", 404));
    }

    res.status(200).json({ message: "Post fetched Successfully", posts });
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while fetching the post ${error.message}`,
        500,
      ),
    );
  }
}

async function getUserPosts(req, res, next) {
  try {
    const id = req.params.id;

    const posts = await Post.find({ creator: id }).sort({ createdAt: -1 });

    if (!posts) {
      return next(new HttpError("No post found", 404));
    }

    res.status(200).json({ message: "Posts fetched Successfully", posts });
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while fetching Posts ${error.message}`,
        500,
      ),
    );
  }
}

async function editPost(req, res, next) {
  // get data from req body : title, category and decription
  //check data if its ok or not
  // get post by id
  //delete the image from the uploads folder
  //get image from req files : thumbnail
  //check the size of the file
  //change the name of the file
  //upload it to the uploads folder
  // update data by id
  //send the response
  try {
    let updatedPost = null;
    const { title, category, description } = req.body;
    const thumbnail = req.files?.thumbnail;

    if (!title || !category || description.length < 12) {
      return next(new HttpError("Empty Data feilds", 422));
    }

    const postId = req.params?.id;

    const post = await Post.findById(postId);

    if (!post) {
      return next(
        new HttpError(
          "Something went wrong while fetching Data from database",
          500,
        ),
      );
    }

    if (req.user.id == post.creator) {
      if (!thumbnail) {
        updatedPost = await Post.findByIdAndUpdate(
          postId,
          {
            title,
            description,
            category,
          },
          { returnDocument: "after" },
        );
      } else {
        if (thumbnail.size > 2000000) {
          return next(new HttpError("Image size is greater then 2mb", 422));
        }

        fs.unlink(
          path.join(import.meta.dirname, "..", "..", "uploads", post.thumbnail),
          (err) => {
            if (err) {
              return next(
                new HttpError(
                  `Something went wrong while deleting thumbnail from server ${err.message}`,
                  500,
                ),
              );
            }
          },
        );

        const fileName =
          thumbnail.name.split()?.[0] +
          randomUUID() +
          "." +
          thumbnail.name.split()?.[thumbnail.name.split()?.length - 1];

        thumbnail.mv(
          path.join(import.meta.dirname, "..", "..", "uploads", fileName),
          (err) => {
            if (err) {
              return next(
                new HttpError(
                  `Something went wrong while uplaoding thumbnail to server ${err.message}`,
                  500,
                ),
              );
            }
          },
        );

        updatedPost = await Post.findByIdAndUpdate(
          postId,
          {
            title,
            description,
            category,
            thumbnail: fileName,
          },
          { returnDocument: "after" },
        );
      }

      if (!updatedPost) {
        return next(
          new HttpError("Error occured while updating post to database", 500),
        );
      }

      res
        .status(200)
        .json({ message: "Post updated successfully", updatedPost });
    } else {
      return next(new HttpError("UnAuthorized request", 400));
    }
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while updating the Post ${error.message}`,
        500,
      ),
    );
  }
}

async function deletePost(req, res, next) {
  // get the post by Id
  // delete the thumbnail from the sever
  // delete the post
  // Subtract the post count from the id

  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    if (!post) {
      return next(new HttpError("Error getting Post from Database", 500));
    }

    if (req.user.id == post.creator) {
      fs.unlink(
        path.join(import.meta.dirname, "..", "..", "uploads", post.thumbnail),
        async (err) => {
          if (err) {
            return next(
              new HttpError(
                "Error while deleting thumbnail from the server",
                500,
              ),
            );
          }
        },
      );

      await Post.findByIdAndDelete(id);

      const user = await User.findById(req.user?.id);
      user.posts = user.posts - 1;

      await user.save();

      res
        .status(200)
        .json({ message: "Post Deleted Successfully", deletePost });
    } else {
      return next(new HttpError("UnAuthorized Request", 500));
    }
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while deleting the Post ${error.message}`,
        500,
      ),
    );
  }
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
