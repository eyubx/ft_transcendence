import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiError, ChangePinPayload } from "../types";
import { changePinSchema } from "../schemas";
import { changePin } from "../api";
import { useAuthStore } from "../authStore";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";
import PasswordInput from "@/app/components/ui/PasswordInput";

const ChangePinForm = () => {
    const requiresPin = useAuthStore(state => state.user?.requiresPin ?? false);
    const { register, control, handleSubmit, setError, reset, clearErrors, formState: { errors } } = useForm<ChangePinPayload>({
        resolver: zodResolver(changePinSchema),
        defaultValues: { enablePin: requiresPin, pin: "", confirmPin: "" }
    });
    const enablePin = useWatch({ control, name: "enablePin" });

    const { mutate, isPending, isSuccess, reset: resetMutation } = useMutation<void, AxiosError<ApiError>, ChangePinPayload>({
        mutationKey: ["changePin"],
        mutationFn: changePin,
        onSuccess: (_, data) => {
            useAuthStore.setState(state => ({
                user: state.user ? { ...state.user, requiresPin: data.enablePin, isPinLocked: false } : null,
                accounts: state.accounts.map(account => account.id === state.user?.id ? { ...account, requiresPin: data.enablePin } : account)
            }));
            reset({ enablePin: data.enablePin, pin: "", confirmPin: "" });
        },
        onError: (error) => {
            const message = error.response?.data?.error || error.response?.data?.message;
            if (message || !apiValidationErrors(error, setError)) {
                setError("root", { message: message || "Unable to change your PIN. Try again." });
            }
        }
    });

    return (
        <form onSubmit={handleSubmit(data => mutate(data))} onChange={() => resetMutation()} noValidate aria-labelledby="change-pin-title" className="md:col-span-2">
            <fieldset disabled={isPending} className="w-full sm:max-w-xl">
                <FieldGroup className="gap-8">
                    <Field orientation="horizontal">
                        <Controller control={control} name="enablePin" render={({ field }) => (
                            <Checkbox id="enable-pin" name={field.name} checked={field.value} onBlur={field.onBlur} onCheckedChange={(checked) => {
                                field.onChange(checked);
                                clearErrors();
                                resetMutation();
                            }} />
                        )} />
                        <FieldLabel htmlFor="enable-pin">Enable PIN</FieldLabel>
                    </Field>
                    {enablePin ? (
                        <>
                            <Field data-invalid={!!errors.pin}>
                                <FieldLabel htmlFor="new-pin">New PIN</FieldLabel>
                                <PasswordInput {...register('pin')} id="new-pin" inputMode="numeric" maxLength={4} autoComplete="off" aria-invalid={!!errors.pin} />
                                {errors.pin && <FieldError errors={[errors.pin]} />}
                            </Field>
                            <Field data-invalid={!!errors.confirmPin}>
                                <FieldLabel htmlFor="confirm-pin">Confirm new PIN</FieldLabel>
                                <PasswordInput {...register('confirmPin')} id="confirm-pin" inputMode="numeric" maxLength={4} autoComplete="off" aria-invalid={!!errors.confirmPin} />
                                {errors.confirmPin && <FieldError errors={[errors.confirmPin]} />}
                            </Field>
                        </>
                    ) : <p className="text-muted-foreground">Saving will disable your account PIN.</p>}
                    {errors.root && <p role="alert" className="text-destructive">{errors.root.message}</p>}
                    {isSuccess && <p role="status" className="text-muted-foreground">PIN settings updated successfully.</p>}
                    <Field>
                        <Button type="submit" disabled={isPending} className="w-fit">{isPending ? 'Saving...' : 'Save'}</Button>
                    </Field>
                </FieldGroup>
            </fieldset>
        </form>
    )
}

export default ChangePinForm;
