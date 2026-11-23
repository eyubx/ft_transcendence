import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { Button } from "@/app/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import { Input } from "@/app/components/ui/input";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import AuthPageLayout from "./AuthPageLayout";
import { signup } from "./api";
import { signupSchema } from "./schemas";
import type { ApiError, SignupPayload, SignupResponse } from "./types";

const fields = [
    { name: "firstname", label: "First name", autoComplete: "given-name" },
    { name: "lastname", label: "Last name", autoComplete: "family-name" },
    { name: "username", label: "Username", autoComplete: "username" },
    { name: "email", label: "Email", autoComplete: "email" }
] as const;

export default function Signup() {
    const { register, handleSubmit, setError, formState: { errors } } = useForm<SignupPayload>({
        resolver: zodResolver(signupSchema)
    });

    const { mutate, isPending, isSuccess, data } = useMutation<SignupResponse, AxiosError<ApiError>, SignupPayload>({
        mutationFn: signup,
        onError: (error) => {
            if (!apiValidationErrors(error, setError)) {
                setError("root", {
                    message: error.response?.data?.error || "Unable to submit your request. Try again."
                });
            }
        }
    });

    return (
        <AuthPageLayout>
            <div className="px-6">
                <h1 className="mb-2 text-2xl font-semibold">Request a staff account</h1>
                {isSuccess ? (
                    <p role="status" className="mb-6 text-gray-700">
                        {data.pendingApproval
                            ? "Your request is awaiting approval. Once it’s approved, check your email for a link to set up your account."
                            : "Check your email to set up your account."}
                    </p>
                ) : (
                    <p className="text-gray-700">
                        Enter your details to get started.
                    </p>
                )}
            </div>
            {!isSuccess && (
                <form noValidate onSubmit={handleSubmit((data) => mutate(data))}>
                    <FieldGroup className="gap-4 p-6">
                        {fields.map(({ name, label, autoComplete }) => {
                            const error = errors[name];
                            return (
                                <Field key={name} data-invalid={!!error}>
                                    <FieldLabel htmlFor={'signup-' + name}>{label}</FieldLabel>
                                    <Input
                                        {...register(name)}
                                        id={'signup-' + name}
                                        type={name === "email" ? "email" : "text"}
                                        autoComplete={autoComplete}
                                        maxLength={255}
                                        disabled={isPending}
                                        aria-invalid={!!error}
                                        aria-describedby={error ? 'signup-' + name + '-error' : undefined}
                                        className="bg-white py-6 px-4"
                                    />
                                    {error && <FieldError id={'signup-' + name + '-error'} errors={[error]} />}
                                </Field>
                            );
                        })}
                        {errors.root && <FieldError errors={[errors.root]} />}
                        <Button className="p-6 text-lg rounded-md uppercase" type="submit" disabled={isPending}>
                            {isPending ? "Submitting..." : "Submit request"}
                        </Button>
                    </FieldGroup>
                </form>
            )}
            <p className="px-6 pb-6 text-sm text-gray-700">
                <Link to="/accounts/login" className="font-medium underline">Back to login</Link>
            </p>
        </AuthPageLayout>
    );
}
