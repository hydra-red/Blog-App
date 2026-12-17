import HttpError from "../models/error.models.js";
import User from "../models/user.models.js";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

const option = {
  // options for the cookie to be set in the response
  httpOnly: true,
  secure: true,
};

async function registerUser(req, res, next) {
  // get data from the request body
  // check if the data is complete
  // check if the user already exists
  // create a new user
  // encrypt the password
  // save the user to the database
  // send a response

  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return next(new HttpError("Please fill all the fields", 422)); //400 bad request 422 is unprocessable entity
    }

    const emailLowerCase = email.toLowerCase();
    const user = await User.findOne({ email: emailLowerCase });

    if (user) {
      return next(new HttpError("User already Exists", 422));
    }

    if (password < 6 || password !== confirmPassword) {
      return next(
        new HttpError(
          "Password must be at least 6 characters and match the confirm password",
          422,
        ),
      );
    }

    const newUser = await User.create({
      name,
      email: emailLowerCase,
      password,
    }); // select method is used to exclude the password field from the response

    if (!newUser) {
      return next(
        new HttpError("Something went wrong while creating the user", 500),
      );
    }

    console.log("User created successfully", newUser);

    return res
      .status(201) // 201 is the status code for created
      .json({ message: "User created successfully", newUser });
  } catch (error) {
    return next(
      new HttpError(`User Registeration failed ${error.message}`, 500),
    );
  }
}

async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(
        new HttpError("Fields are empty. Please Enter valid credentials", 422),
      );
    }

    const emailLowerCase = email.toLowerCase();

    const user = await User.findOne({ email: emailLowerCase });

    if (!user) {
      return next(new HttpError("No user found", 422));
    }

    const checkPassword = await user.comparePassword(password);

    if (!checkPassword) {
      return next(new HttpError("Invalid Credentials", 422));
    }

    const accessToken = await user.generateAccessToken();

    const loggedInUser = await User.findById(user._id).select("-password");

    return res
      .status(200)
      .cookie("accessToken", accessToken, option) // set the access token in the cookie with httpOnly and secure options
      .json({
        message: "User logged in successfully",
        accessToken,
        loggedInUser,
      });
  } catch (error) {
    return next(
      new HttpError(`Error while Signning Up the User ${error.message}`, 500),
    );
  }
}

async function getUser(req, res, next) {
  try {
    const { id } = req.params;

    if (!id) {
      return next(new HttpError("No User Id Provided", 422));
    }

    const user = await User.findById(id).select("-password"); // select method is used to exclude the password field from the response

    if (!user) {
      return next(new HttpError("Invalid User Id Provided", 422));
    }

    return res.status(200).json({ message: "USer found SuccessFully", user }); // 200 is the status code for ok
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while getting the User ${error.message}`,
        500,
      ),
    );
  }
}

async function changeAvatar(req, res, next) {
  try {
    if (!req.files?.avatar) {
      return next(new HttpError("Please upload an image file", 422));
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return next(new HttpError("Authentication Error", 422));
    }

    if (user.avatar) {
      fs.unlink(
        // delete the previous avatar file from the uploads folder
        path.join(import.meta.dirname, "..", "..", "uploads", user.avatar), // path.join() is used to join the path of the uploads folder and the avatar file name
        (err) => {
          if (err) {
            return next(new HttpError(err));
          }
        },
      );
    }

    const { avatar } = req.files;

    if (avatar.size > 500000) {
      return next(new HttpError("Avatar size in greater then 500kb", 422));
    }

    const filename =
      avatar.name.split(".")?.[0] +
      randomUUID() +
      "." +
      avatar.name.split(".")?.[avatar.name.split(".")?.length - 1];

    avatar.mv(
      // move the uploaded avatar file to the uploads folder with a unique name using randomUUID() to avoid overwriting existing files
      path.join(import.meta.dirname, "..", "..", "uploads", filename),
      (err) => {
        if (err) {
          return next(new HttpError(err));
        }
      },
    );

    const updatedUserAvatar = await User.findByIdAndUpdate(
      user,
      { avatar: filename },
      { returnDocument: "after" },
    ).select("-password");

    if (!updatedUserAvatar) {
      return next(new HttpError("Error while update Avatar in database", 500));
    }

    res
      .status(200)
      .json({ message: "Avatar Updated Successfully", updatedUserAvatar });
  } catch (error) {
    return next(
      new HttpError(`Error While Updating the Avatar ${error.message}`, 500),
    );
  }
}

async function editUser(req, res, next) {
  try {
    const { name, email, password, newPassword } = req.body;

    if (!name || !email || !password || !newPassword) {
      return next(new HttpError("Empty feilds", 422));
    }

    const emailToLowerCase = email.toLowerCase();
    const user = await User.findById(req.user.id);

    if (!user) {
      return next(new HttpError("User Not found", 400));
    }

    const checkEmail = await User.findOne({
      email: emailToLowerCase,
      _id: { $ne: user._id },
    });

    if (checkEmail) {
      return next(new HttpError("User already exit", 422));
    }

    const passwordCheck = await user.comparePassword(password);

    if (!passwordCheck) {
      return next(new HttpError("Incorrect password Entered", 422));
    }

    user.name = name;
    user.email = emailToLowerCase;
    user.password = newPassword;

    await user.save();

    const newUserDetials = await User.findById(user._id).select("-password");

    res
      .status(200)
      .json({ message: "User details updated successfully", newUserDetials });
  } catch (error) {
    return next(
      new HttpError(
        `Something went wrong while updating User details ${error.message}`,
        500,
      ),
    );
  }
}

async function getAuthors(req, res, next) {
  try {
    const authors = await User.find().select("-password");

    if (!authors) {
      return next(new HttpError("Authors not found", 500));
    }

    return res
      .status(200)
      .json({ message: "Authors fetched Successfully", authors });
  } catch (error) {
    return next(
      new HttpError(`Error while getting Authors : ${error.message}`, 500),
    );
  }
}

async function logout(req, res, next) {
  try {
    if (!req.cookies) {
      return next(new HttpError("No cookies Found", 422));
    }
    return res
      .status(200)
      .clearCookie("accessToken", option)
      .json({ message: "Cookies cleared Successfully" });
  } catch (error) {
    return next(
      new HttpError(`Something went wrong while Logout ${error.message}`, 500),
    );
  }
}

export {
  registerUser,
  loginUser,
  getUser,
  changeAvatar,
  editUser,
  getAuthors,
  logout,
};
