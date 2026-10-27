
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import PasswordInput from "@/app/components/ui/PasswordInput";
import { useState, type JSX, type SubmitEvent } from 'react'
import { useMutation } from "@tanstack/react-query"
import { login } from "./api";
import type { AuthResponse, LoginPayload } from "./types";
import { useNavigate } from "react-router";

const Login = (): JSX.Element => {
    const navigate = useNavigate();
    const [loginState, setLoginState] = useState<LoginPayload>({
        username: "", password: "", rememberMe: false
    })

    const { mutate, isPending, error, isError } = useMutation({
        mutationKey: ["login"],
        mutationFn: login,
        onSuccess: (data: AuthResponse) => {
            if (data.role == "MANAGER")
                navigate("/accounts")
        }
    });

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        mutate(loginState);
    }

    // mutate()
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
                    <form onSubmit={handleSubmit}>
                        <FieldGroup className="flex flex-col gap-6 p-6">
                            <Field>
                                <FieldLabel htmlFor="fieldgroup-username">Username</FieldLabel>
                                <Input name="username" id="fieldgroup-username" placeholder="Enter your username or email" className="bg-white py-6 px-4" value={loginState.username} onChange={(e) => setLoginState(prev => ({ ...prev, username: e.target.value }))} />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="fieldgroup-name">Password</FieldLabel>
                                <PasswordInput name="password" id="fieldgroup-name" placeholder="Enter your password" className="bg-white py-6 px-4" value={loginState.password} onChange={(e) => setLoginState(prev => ({ ...prev, password: e.target.value }))} />
                            </Field>
                            <Field orientation="horizontal">
                                <Checkbox id="login-remember" name="remember" checked={loginState.rememberMe} onCheckedChange={() => setLoginState(prev => ({ ...prev, rememberMe: !prev.rememberMe }))} />
                                <FieldLabel htmlFor="login-remember" className="font-normal">
                                    Remember me
                                </FieldLabel>
                            </Field>
                            <Field>
                                <Button className="p-6 text-lg rounded-md uppercase" type="submit">Login</Button>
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