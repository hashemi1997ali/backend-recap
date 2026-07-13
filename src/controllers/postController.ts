import { Post } from "#models";
import type { RequestHandler } from "express";
import { v2 as cloudinary } from "cloudinary";

// GET /post
export const getAllPosts: RequestHandler = async (req, res) => {
  const posts = await Post.find()
    .lean()
    .populate("author", "firstName lastName");

  if (posts.length === 0) {
    return res.json({ message: "No posts were found" });
  }

  res.json(posts);
};

// GET /post/:id
export const getPostById: RequestHandler = async (req, res) => {
  const { id } = req.params;

  const post = await Post.findById(id)
    .lean()
    .populate("author", "firstName lastName");

  if (!post) throw new Error("Post not found", { cause: { status: 404 } });

  res.json(post);
};

// POST /post
export const createPost: RequestHandler = async (req, res) => {
  const { title, content } = req.body;
  const image = req.file;

  const newPost = await Post.create({
    title,
    content,
    author: req.user?.id,
    image_url: image?.path,
    image_public_id: image?.filename,
  });

  await newPost.populate("author", "firstName lastName");

  res.status(201).json({ message: "Post created", newPost });
};

// PUT /post/:id
export const updatePost: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;
  const image = req.file;

  const updatedPost = await Post.findById(id);

  if (!updatedPost)
    throw new Error("Post not found", { cause: { status: 404 } });

  if (image) {
    if (updatedPost.image_public_id) {
      await cloudinary.uploader.destroy(updatedPost.image_public_id);
    }
    updatedPost.image_url = image.path;
    updatedPost.image_public_id = image.filename;
  }

  updatedPost.title = title;
  updatedPost.content = content;
  await updatedPost.save();
  await updatedPost.populate("author", "firstName lastName");

  res.json({ message: "Post updated", updatedPost });
};

// DELETE /post/:id
export const deletePost: RequestHandler = async (req, res) => {
  const { id } = req.params;

  const deletedPost = await Post.findByIdAndDelete(id);

  if (!deletedPost)
    throw new Error("Post not found", { cause: { status: 404 } });

  if (deletedPost.image_public_id) {
    await cloudinary.uploader.destroy(deletedPost.image_public_id);
  }
  res.json({ message: `Post with id: ${id} was deleted` });
};
