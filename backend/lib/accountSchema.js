import * as z from "zod";
import bcrypt from "bcryptjs";

export const loginSchema = z.strictObject({
    email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
    password: z.string().min(8, "Use at least 8 characters for the password.")
        .refine(password => password.trim().length > 0, "Enter a password.")
        .refine(password => !bcrypt.truncates(password), "Password is too long. Use up to 72 bytes.")
});

export const registerSchema = loginSchema.extend({
    name: z.string().trim().min(2, "Enter your name.").max(100)
});
