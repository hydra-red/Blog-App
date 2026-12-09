import HttpError from "../models/error.models.js";
import jwt from "jsonwebtoken";
import User from "../models/user.models.js";

async function authJWT(req, res, next) {
  try {
    const token =
      req.cookies.accessToken ||
      req.headers?.("Authorization")?.replace("Bearer ", ""); // req.headers?.("Authorization")?.replace("Bearer ", "") // check if the token is present in the cookies or in the headers
  
    if (!token) {
      return next(new HttpError("Unauthorized Request", 422));
    }
  
    const decodedToken = await jwt.verify(token, process.env.JWT_TOKEN_SECRET); // verify the token using the secret key and return the decoded token
  
    const user = await User.findById(decodedToken.id);
  
    if (!user) {
      return next(new HttpError("Invalid access Token", 422));
    }
  
    req.user = user;
  
    next();
  } catch (error) {
    return next(new HttpError("Something while verifing the access Token",500))
  }
}

export default authJWT;