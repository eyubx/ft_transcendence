import { z } from "zod";

const loginSchema = z.object({
    username: z.string().nonempty(),
    password: z.string().nonempty(),
    rememberMe: z.boolean().optional().default(false)
})

export { loginSchema }
