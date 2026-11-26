
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import PasswordInput from "@/app/components/ui/PasswordInput";
import { type JSX } from 'react'
import { useMutation } from "@tanstack/react-query"
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from "axios";
import type { ApiError, AuthResponse, LoginPayload } from "./types";
import { Link, useNavigate } from "react-router";
import AuthPageLayout from "./AuthPageLayout";
import { useForm } from "react-hook-form";
import { loginSchema } from "./schemas";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors.ts";
import { useAuthStore } from "./authStore";
import { defaultRoute } from "@/app/guards/requireRole";

const Login = (): JSX.Element => {
    const navigate = useNavigate();

    const { register, handleSubmit, setError, formState: { errors } } = useForm<LoginPayload>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            rememberMe: false
        }
    });

    const { mutate, isPending } = useMutation<AuthResponse, AxiosError<ApiError>, LoginPayload>({
        mutationKey: ["login"],
        mutationFn: useAuthStore.getState().login,
        onSuccess: (data: AuthResponse) => {
            navigate(defaultRoute(data.role), {replace: true});
        },
        onError: (error) => {
            const handled = apiValidationErrors(error, setError);
            if (!handled) {
                console.error("error", error?.response?.data?.error)
                setError("root", {
                    message: error?.response?.data?.error || error?.message || "Unknown error"
                })
            }
        }
    });

    return (
        <AuthPageLayout>
            <p className="mb-8 px-6 text-gray-700">
                Enter your email and password to access your account
            </p>
            {errors.root && <div className="mb-4 text-red-600">{errors.root.message}</div>}
            <form onSubmit={handleSubmit((data) => mutate(data))}>
                <FieldGroup className="flex flex-col gap-6 p-6">
                    <Field data-invalid={!!errors.username}>
                        <FieldLabel htmlFor="fieldgroup-username">Username</FieldLabel>
                        <Input {...register('username')} aria-invalid={!!errors.username} id="fieldgroup-username" placeholder="Enter your username or email" className="bg-white py-6 px-4" />
                        {errors.username && <FieldError errors={[errors.username]} />}
                    </Field>
                    <Field data-invalid={!!errors.password}>
                        <FieldLabel htmlFor="fieldgroup-name">Password</FieldLabel>
                        <PasswordInput {...register('password')} aria-invalid={!!errors.password} id="fieldgroup-name" placeholder="Enter your password" className="bg-white py-6 px-4" />
                        {errors.password && <FieldError errors={[errors.password]} />}
                    </Field>
                    <Field orientation="horizontal">
                        <Checkbox id="login-remember" {...register("rememberMe")} name="remember" />
                        <FieldLabel htmlFor="login-remember" className="font-normal">
                            Remember me for the next 30 days?
                        </FieldLabel>
                    </Field>
                    <Field>
                        <Button className="p-6 text-lg rounded-md uppercase" type="submit" disabled={isPending}>
                            {isPending ? "Signing in..." : "Sign In"}
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
            <p className="px-6 pb-6 text-sm text-gray-700">
                New staff member?{" "}
                <Link to="/accounts/signup" className="font-medium underline">Request an account</Link>
            </p>
        </AuthPageLayout>
    )
}

export default Login;