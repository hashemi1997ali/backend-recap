import { z } from "zod/v4";

export const registerSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters long."),
    lastName: z
      .string()
      .trim()
      .min(2, "Last name must be at least 2 characters long."),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email("A valid email is required.")),
    password: z.string().min(6, "Password must be at least 6 characters long."),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(z.email("A valid email is required.")),
    password: z.string().min(1, "Password is required."),
  })
  .strict();
