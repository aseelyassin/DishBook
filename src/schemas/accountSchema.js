import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email('Enter a valid email address.')),
    password: z.string().min(8, 'Use at least 8 characters for your password.')
        .refine(value => value.trim().length > 0, 'Enter a password.')
});

export const registerSchema = loginSchema.extend({
    name: z.string().trim().min(2, 'Enter at least two characters for your name.').max(100)
});
