import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      trim: true,
      required: [true, "First name is required."],
      minLength: [2, "First name must be at least 2 characters long."],
    },

    lastName: {
      type: String,
      trim: true,
      required: [true, "Last name is required."],
      minLength: [2, "Last name must be at least 2 characters long."],
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: [true, "Email is required."],
      unique: true,
    },

    password: {
      type: String,
      required: [true, "Password is required."],
      minLength: [6, "Password must be at least 6 characters long."],
      select: false,
    },

    roles: {
      type: [String],
      enum: ["user", "admin"],
      default: ["user"],
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

export default model("User", userSchema);
