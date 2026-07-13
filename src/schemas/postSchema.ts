import { z } from "zod/v4";

export const postSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters long."),
    content: z
      .string()
      .trim()
      .min(5, "Content must be at least 5 characters long."),
    image_url: z.url().optional(),
    image_public_id: z.string().optional(),
  })
  .strict();
