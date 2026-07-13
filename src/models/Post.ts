import { model, Schema } from "mongoose";

const postSchema = new Schema(
  {
    title: {
      type: String,
      trim: true,
      required: [true, "Title is required."],
      minLength: [3, "Title must be at least 3 characters long."],
    },

    content: {
      type: String,
      trim: true,
      required: [true, "Content is required."],
      minLength: [5, "Content must be at least 5 characters long."],
    },

    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Author is required."],
    },
    image_url: {
      type: String,
    },
    image_public_id: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

export default model("Post", postSchema);
