import { z } from "zod";

const requiredString = z.string().trim().min(1, "Required");

export const registerSchema = z.object({
  email: requiredString.email("Invalid email adress"),
  username: requiredString.regex(
    /^[a-zA-Z0-9_-]+$/,
    "Only letters, characters and some special characters are allowed",
  ),
  password: requiredString.min(8, "Must be at least 8 characters"),
});

export type RegisterValues = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  username: requiredString,
  password: requiredString,
});

export type LoginValues = z.infer<typeof loginSchema>;

export const createPostSchema = z.object({
  content: requiredString,
});
