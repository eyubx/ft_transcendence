import { Link, useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react"
import { useMutation } from "@tanstack/react-query";
import { validateOnboarding } from "./api";
import { Button } from "@/app/components/ui/button";
import { useAuthStore } from "./authStore";
import type { ApiError, AuthResponse, OnboardingPayload } from "./types";
import { onboardingSchema } from "./schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { defaultRoute } from "@/app/guards/requireRole";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import type { AxiosError } from "axios";
import PasswordInput from "@/app/components/ui/PasswordInput";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";


const OnboardingForm = ({ token }: { token: string }) => {
    const [verified, setVerified] = useState(false);
    const navigate = useNavigate();
    const { register, handleSubmit, setError, setValue, formState: { errors } } = useForm<OnboardingPayload>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            token: "",
            password: "",
            confirmPassword: ""
        }
    });

    const { mutate, isPending } = useMutation<AuthResponse, AxiosError<ApiError>, OnboardingPayload>({
        mutationKey: ["completeOnboarding"],
        mutationFn: useAuthStore.getState().confirmOnboarding,
        onSuccess: (data: AuthResponse) => {
            navigate(defaultRoute(data.role), { replace: true });
        },
        onError: (error) => {
            console.log("errors of axios", error);

            const handled = apiValidationErrors(error, setError);
            if (!handled) {
                console.error("error", error?.response?.data?.error)
                setError("root", {
                    message: error?.response?.data?.error || error?.message || "Unknown error"
                })
            }
        }
    });
    useEffect(() => {
        const verifyToken = async () => {
            try {
                const res = await validateOnboarding(token);
                console.log("token received", res.token);

                setValue("token", res.token);
                setVerified(true)
            } catch {
                setVerified(false)
            }
        }
        verifyToken();
    }, [token, setValue]);

    if (verified === false) {
        return (
            <div className="text-center space-y-4">
                <p>This link is invalid or has expired. Ask your manager for a new one.</p>
                <Link to="/accounts/login" className="underline">Back to login</Link>
            </div>
        )
    }
    console.error("errors of that", errors);


    return (

        <div className="select-none min-h-screen flex flex-col items-center justify-center px-6">
            token is {token}
            {errors.root && <div className="mb-4 text-red-600">{errors.root.message}</div>}
            <Card className="w-full max-w-2xl card-spacing">
                <form onSubmit={handleSubmit((data) => {
                    mutate(data)
                })}>
                    <CardHeader>
                        <CardTitle className="p-4">Account onboarding</CardTitle>
                        <CardDescription className="px-4">
                            Enter your password to complete account setup
                        </CardDescription>
                    </CardHeader>
                    <CardContent>

                        <FieldGroup className="flex flex-col gap-6 p-6">
                            <Field data-invalid={!!errors.password}>
                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                <PasswordInput  {...register('password')} id="password" type="password" aria-invalid={!!errors.password} placeholder="Enter your password" className="bg-white py-6 px-4" />
                                {errors.password && <FieldError errors={[errors.password]} />}
                            </Field>

                            
                            <Field data-invalid={!!errors.password}>
                                <FieldLabel htmlFor="confirmPassword">Confirm parrsowd</FieldLabel>
                                <PasswordInput {...register('confirmPassword')} id="confirmPassword" type="password" aria-invalid={!!errors.confirmPassword} placeholder="Confirm your password" className="bg-white py-6 px-4" />
                                {errors.confirmPassword && <FieldError errors={[errors.confirmPassword]} />}
                            </Field>
                        </FieldGroup>
                    </CardContent>
                    <CardFooter className="p-6">
                        <Button type="submit" className="w-full text-xl px-4" size='lg' disabled={isPending}>
                            {isPending ? 'Onboarding...' : 'Submit'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>

    );
}


const Onboarding = () => {
    const [query] = useSearchParams();
    const navigate = useNavigate();

    const [token] = useState(() => query.get("token") ?? "");
    useEffect(() => {
        console.log("hiding the token uhuhu");

        navigate('/accounts/onboarding', { replace: true });
    }, [navigate])

    if (token.length === 0) {
        return (
            <div className="text-center space-y-4">
                <p>This link is invalid or has expired. Ask your manager for a new one.</p>
                <Link to="/accounts/login" className="underline">Back to login</Link>
            </div>
        )
    }
    return <OnboardingForm token={token} />
}

export default Onboarding;