import { z } from "zod";

export const RegisterSchema = z.object({
  username: z.string().nonempty("Name must be provided"),
  email: z.email("Invalid Email Address").nonempty("Email is required"),
  password: z
    .string()
    .min(5, "Password must be atleast 6 characters long")
    .nonempty("Password cannot be empty"),
});

export const LoginSchema = z.object({
  email: z.email("Invalid Email Address").nonempty("Email is required"),
  password: z
    .string()
    .min(5, "Password must be atleast 6 characters long")
    .nonempty("Password cannot be empty"),
});

export type RegisterInput = z.infer<typeof RegisterSchema>
export type LoginInput = z.infer<typeof LoginSchema>