import {type userRole} from "@/accounts/schemas";

export const createUserSchema = z.object({
    email: z.email().nonempty("Email is required"),
    username: z.string().nonempty("Username is required"),
    role: userRole.nonoptional("Role is required")
});

export const CreateUser = z.infer<typeof createUserSchema>;
