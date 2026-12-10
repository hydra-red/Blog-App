import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true}, // unique: true is used to make sure that the email is unique and not duplicated in the database it also creates an index on the email field to make the search faster
    password: { type: String, required: true },
    avatar: { type: String },
    posts: { type: Number, default: 0 },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  // pre save hook to hash the password before saving the user to the 
  if (!this.isModified("password")) return; //isModified is a mongoose method that checks if the password field is modified or not, if not then it will not hash the password again

  const saltRounds = 10; // number of rounds to hash the password, the higher the number the more secure but also the slower
  this.password = await bcrypt.hash(this.password, saltRounds); // hash the password using bcrypt and save it to the password field
});

userSchema.methods.comparePassword= async function(password){
  // method to compare the password entered by the user with the hashed password in the database
  return await bcrypt.compare(password, this.password); // compare the password entered by the user with the hashed password in the database and return true or false

};

userSchema.methods.generateAccessToken = function () {
  return jwt.sign( // sign the payload with the secret key and return the access token
    { id: this._id, name: this.name },
    process.env.JWT_TOKEN_SECRET,
    { expiresIn: process.env.JWT_TOKEN_EXPIRY },
  );
};

const User = model("User", userSchema);

export default User;
