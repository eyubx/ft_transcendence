import { z } from "zod";

const userRole = z.enum(["WAITER", "CASHIER", "CHEF", "MANAGER"]);

const loginSchema = z.object({
    username: z.string().nonempty("Username is required"),
    password: z.string().nonempty("Password is required"),
    rememberMe: z.boolean()
});

const onboardingSchema = z.object({
    token: z.string().nonempty(),
    first_name: z.string(),
    last_name: z.string(),
    password: z.string().min(8, { message: 'Password must be at least 8 characters long' })
        .regex(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
        .regex(/[a-z]/, { message: 'Password must contain at least one lowercase letter' })
        .regex(/[0-9]/, { message: 'Password must contain at least one number' })
        .regex(/[^A-Za-z0-9]/, { message: 'Password must contain at least one special character' }),
    confirmPassword: z.string(),
    pin: z.string().regex(/d{4}/, { message: 'Pin code must be 4 digits' }).optional()
}).refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"]
});

export { loginSchema, onboardingSchema, userRole }
