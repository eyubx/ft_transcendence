import { Link, useNavigate, useSearchParams } from "react-router";
import { useEffect, useState } from "react"
import { useMutation } from "@tanstack/react-query";
import { validateOnboarding } from "./api";
import { Button } from "@/app/components/ui/button";
import { useAuthStore } from "./authStore";
import type { ApiError, AuthResponse, OnboardingPayload } from "./types";
import { onboardingSchema } from "./schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/app/components/ui/card";
import { defaultRoute } from "@/app/guards/requireRole";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import type { AxiosError } from "axios";
import PasswordInput from "@/app/components/ui/PasswordInput";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/app/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";


const OnboardingForm = ({ token }: { token: string }) => {
    const [verified, setVerified] = useState(false);
    const navigate = useNavigate();
    const { confirmOnboarding } = useAuthStore.getState();
    const { control, register, handleSubmit, setError, setValue, formState: { errors } } = useForm<OnboardingPayload>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            token: "",
            password: "",
            confirmPassword: "",
            pin: "",
            confirmPin: ""
        }
    });

    const { mutate, isPending } = useMutation<AuthResponse, AxiosError<ApiError>, OnboardingPayload>({
        mutationKey: ["completeOnboarding"],
        mutationFn: confirmOnboarding,
        onSuccess: (data: AuthResponse) => {
            navigate(defaultRoute(data.role), { replace: true });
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
    useEffect(() => {
        const verifyToken = async () => {
            try {
                const res = await validateOnboarding(token);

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
            {errors.root && <div className="mb-4 text-red-600">{errors.root.message}</div>}
            <Card className="w-full max-w-2xl card-spacing">
                <form onSubmit={handleSubmit((data) => {
                    mutate(data)
                })}>
                    <CardHeader>
                        <CardTitle className="p-4">Account onboarding</CardTitle>
                        <CardDescription className="px-4">
                            Set your password and 4-digit PIN to complete account setup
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
                            {([
                                { name: "pin", label: "PIN" },
                                { name: "confirmPin", label: "Confirm PIN" }
                            ] as const).map(({ name, label }) => (
                                <Field key={name} data-invalid={!!errors[name]}>
                                    <FieldLabel htmlFor={name}>{label}</FieldLabel>
                                    <Controller control={control} name={name} render={({ field }) => (
                                        <InputOTP
                                            {...field}
                                            id={name}
                                            maxLength={4}
                                            pattern={REGEXP_ONLY_DIGITS}
                                            inputMode="numeric"
                                            autoComplete="off"
                                            disabled={isPending}
                                            aria-invalid={!!errors[name]}
                                            aria-describedby={errors[name] ? name + "-error" : undefined}
                                        >
                                            <InputOTPGroup>
                                                {[0, 1, 2, 3].map(index => (
                                                    <InputOTPSlot key={index} index={index} className="size-12 text-lg" aria-invalid={!!errors[name]} />
                                                ))}
                                            </InputOTPGroup>
                                        </InputOTP>
                                    )} />
                                    {errors[name] && <FieldError id={name + "-error"} errors={[errors[name]]} />}
                                </Field>
                            ))}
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