import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiError, ChangePasswordPayload } from "../types";
import { changePasswordSchema } from "../schemas";
import { changePassword } from "../api";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import { Button } from "@/app/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import PasswordInput from "@/app/components/ui/PasswordInput";

const ChangePasswordForm = () => {
    const { register, handleSubmit, setError, reset, formState: { errors } } = useForm<ChangePasswordPayload>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: { oldPassword: "", password: "", confirmPassword: "" }
    });

    const { mutate, isPending, isSuccess, reset: resetMutation } = useMutation<void, AxiosError<ApiError>, ChangePasswordPayload>({
        mutationKey: ["changePassword"],
        mutationFn: changePassword,
        onSuccess: () => reset(),
        onError: (error) => {
            const message = error.response?.data?.error || error.response?.data?.message;
            if (message || !apiValidationErrors(error, setError)) {
                setError("root", { message: message || "Unable to change your password. Try again." });
            }
        }
    });

    return (
        <form onSubmit={handleSubmit(data => mutate(data))} onChange={() => resetMutation()} noValidate aria-labelledby="change-password-title" className="md:col-span-2 [&_button[aria-label]]:right-0 [&_button[aria-label]]:size-12 [&_button[aria-label]]:p-0 [&_button[aria-label]_svg]:size-5">
            <fieldset disabled={isPending} className="w-full sm:max-w-xl">
                <FieldGroup className="gap-8">
                    <Field data-invalid={!!errors.oldPassword}>
                        <FieldLabel htmlFor="current-password">Current password</FieldLabel>
                        <PasswordInput className="h-12 py-3 pl-4 pr-14 text-base md:text-base" {...register('oldPassword')} id="current-password" autoComplete="current-password" aria-invalid={!!errors.oldPassword} />
                        {errors.oldPassword && <FieldError errors={[errors.oldPassword]} />}
                    </Field>
                    <Field data-invalid={!!errors.password}>
                        <FieldLabel htmlFor="new-password">New password</FieldLabel>
                        <PasswordInput className="h-12 py-3 pl-4 pr-14 text-base md:text-base" {...register('password')} id="new-password" autoComplete="new-password" aria-invalid={!!errors.password} />
                        {errors.password && <FieldError errors={[errors.password]} />}
                    </Field>
                    <Field data-invalid={!!errors.confirmPassword}>
                        <FieldLabel htmlFor="confirm-password">Confirm new password</FieldLabel>
                        <PasswordInput className="h-12 py-3 pl-4 pr-14 text-base md:text-base" {...register('confirmPassword')} id="confirm-password" autoComplete="new-password" aria-invalid={!!errors.confirmPassword} />
                        {errors.confirmPassword && <FieldError errors={[errors.confirmPassword]} />}
                    </Field>
                    {errors.root && <p role="alert" className="text-destructive">{errors.root.message}</p>}
                    {isSuccess && <p role="status" className="text-muted-foreground">Password updated successfully.</p>}
                    <Field>
                        <Button type="submit" disabled={isPending} className="h-12 w-fit gap-2 px-6 py-3 text-base">{isPending ? 'Saving...' : 'Save'}</Button>
                    </Field>
                </FieldGroup>
            </fieldset>
        </form>
    )
}

export default ChangePasswordForm;
