import { z } from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

export const studentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Minimum 2 characters required")
    .max(60, "Maximum 60 characters allowed")
    .transform(clean),
  email: z.string().trim().toLowerCase().email("Invalid email address").transform(clean),
  department: z
    .string()
    .trim()
    .min(2, "Department is required")
    .max(60, "Maximum 60 characters allowed")
    .transform(clean),
  age: z.coerce
    .number()
    .int("Age must be a whole number")
    .min(18, "Minimum age is 18")
    .max(50, "Maximum age is 50"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .optional()
    .or(z.literal("")),
  role: z.enum(["student", "admin"]).default("student"),
});

export default studentSchema;
