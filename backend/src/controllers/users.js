import HttpError from "../models/error.models.js";
import User from "../models/user.models.js";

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
    });

    if (!newUser) {
      return next(
        new HttpError("Something went wrong while creating the user", 500),
      );
    }

    console.log("User created successfully", newUser);

    return res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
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

    const user = await User.find({ email: emailLowerCase });

    if (!user) {
      return next(new HttpError("No user found", 422));
    }

    const checkPassword = user.comparePassword(password);

    if (!checkPassword) {
      return next(new HttpError("Invalid Credentials", 422));
    }

    const accessToken = await user.generateAccessToken();

    return res
      .status(201)
      .json("User logged in successfully", accessToken, user);
  } catch (error) {
    return next(new HttpError("Error while Signning Up the User", 500));
  }
}

function getUser(req, res) {
  res.json({ message: "User route is working" });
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
