import { z } from "zod";

const userRole = z.enum(["WAITER", "CASHIER", "CHEF", "MANAGER"]);

const loginSchema = z.object({
    username: z.string().nonempty("Username is required"),
    password: z.string().nonempty("Password is required"),
    rememberMe: z.boolean()
});

const onboardingSchema = z.object({
    token: z.string().nonempty(),
    password: z.string().min(8, { message: 'Password must be at least 8 characters long' })
        .regex(/[A-Z]/, { message: 'Password must contain at least one uppercase letter' })
        .regex(/[a-z]/, { message: 'Password must contain at least one lowercase letter' })
        .regex(/[0-9]/, { message: 'Password must contain at least one number' })
        .regex(/[^A-Za-z0-9]/, { message: 'Password must contain at least one special character' }),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"]
});

const changePasswordSchema = z.object({
    oldPassword: z.string().nonempty("Current password is required"),
    password: z.string().min(8, "Password must be at least 8 characters long")
        .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!_])(?=\S+$).*$/, {
            message: "Use uppercase, lowercase, a number, and a special character (@#$%^&+=!_), with no spaces"
        }),
    confirmPassword: z.string().nonempty("Confirm your new password")
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"]
});

const changePinSchema = z.discriminatedUnion("enablePin", [
    z.object({
        enablePin: z.literal(true),
        pin: z.string().regex(/^[0-9]{4}$/, "PIN must contain exactly 4 digits"),
        confirmPin: z.string().regex(/^[0-9]{4}$/, "Confirm your 4-digit PIN")
    }),
    z.object({
        enablePin: z.literal(false),
        pin: z.string(),
        confirmPin: z.string()
    })
]).refine(data => !data.enablePin || data.pin === data.confirmPin, {
    message: "PINs do not match",
    path: ["confirmPin"]
});

export { loginSchema, onboardingSchema, userRole, changePasswordSchema, changePinSchema }
