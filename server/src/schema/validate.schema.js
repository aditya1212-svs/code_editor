/*
import {z} from "zod";

const loginSchema = z.object({

  email: z.string()
  .trim()
  .email("Invalid email address"),

  password: z.string().min(1, "Password is required"),
});

const registerSchema = z.object({
  name: z.string()
  .trim()
  .min(3,"Name must be at least 3 characters"),

  email: z.string()
  .trim()
  .email("Invalid email address"),

  password: z.string().min(8,"Password must be at least 8 characters"),
})
export { loginSchema, registerSchema};*/

import { z } from "zod";

const loginSchema = z.object({
  email: z.string().trim().email({ message: "Invalid email address" }),

  password: z.string().min(1, { message: "Password is required" }),
});

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { message: "Name must be at least 3 characters" }),

  email: z.string().trim().email({ message: "Invalid email address" }),

  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" }),
});

export { loginSchema, registerSchema };
