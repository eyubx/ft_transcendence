
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import PasswordInput from "@/app/components/ui/PasswordInput";
import { type JSX } from 'react'
import { useMutation } from "@tanstack/react-query"
import { login } from "./api";
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from "axios";
import type { ApiError, AuthResponse, LoginPayload } from "./types";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { loginSchema } from "./schemas";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors.ts";
import { useAuthStore } from "./authStore";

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
            if (data.role === "MANAGER") navigate("/permissions/manager")
            else if(data.role === "CHEF") navigate("/permissions/chef")
            else if(data.role === "CASHIER") navigate("/permissions/cashier")
            else navigate("/permissions/waiter")
            console.log("ola")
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
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
            <div className="flex items-center justify-center p-6 md:p-12 ring-1">
                <div className="w-full max-w-md">
                    <div className="mb-8 space-y-2  p-6">
                        <img className="w-64 h-auto mb-8" alt="Logo" src="/images/Logo.png" />
                        <p className="mb-8 text-gray-700">
                            Enter your email and password to access your account
                        </p>
                    </div>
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
                                    Remember me
                                </FieldLabel>
                            </Field>
                            <Field>
                                <Button className="p-6 text-lg rounded-md uppercase" type="submit" disabled={isPending}>
                                    {isPending ? "Signing in..." : "Login"}
                                </Button>
                            </Field>
                        </FieldGroup>
                    </form>
                </div>
            </div>
            <div className="relative hidden min-w-0 lg:block">
                <img className="absolute inset-0 h-full w-full object-cover" alt="This should be a half" src="/images/login/image.png" />
            </div>
        </div>
    )
}

export default Login;