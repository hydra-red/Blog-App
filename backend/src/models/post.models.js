import { Schema, model } from "mongoose";

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      enum: [ // enum is used to specify the allowed values for the category field they are used in way that the category field can only take one of the specified values. If a value outside of this list is provided, it will trigger a validation error.
        "Agriculture",
        "Business",
        "Education",
        "Entertainment",
        "Art",
        "Iverstment",
        "Uncategorized",
        "Weather",
      ],message:"Value not supported"
    },
    description:{ type:String, required:true},
    thumbnail:{type:String, required:true},
    creator:{type:Schema.Types.ObjectId, ref:"User"},   
  },
  { timestamps: true },
);

const Post = model("Post", postSchema);

export default Post;