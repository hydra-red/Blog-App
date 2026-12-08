import HttpError from "../models/error.models.js";
import User from "../models/user.models.js";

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
    return next(new HttpError("User Registeration failed", 500));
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
    return next(new HttpError("Error while Signning Up the User", 500));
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
      new HttpError("Something went wrong while getting the User", 500),
    );
  }
}

function changeAvatar(req, res) {
  res.json({ message: "change avatar user route" });
}

function editUser(req, res) {
  res.json({ message: "edit user route" });
}

function getAuthors(req, res) {
  res.json({ message: "Authors route" });
}

export { registerUser, loginUser, getUser, changeAvatar, editUser, getAuthors };
