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
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/app/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";

const ChangePinForm = () => {
    const requiresPin = useAuthStore(state => state.user?.requiresPin ?? false);
    const { control, handleSubmit, setError, reset, clearErrors, formState: { errors } } = useForm<ChangePinPayload>({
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
                            <Checkbox className="size-5" id="enable-pin" name={field.name} checked={field.value} onBlur={field.onBlur} onCheckedChange={(checked) => {
                                field.onChange(checked);
                                clearErrors();
                                resetMutation();
                            }} />
                        )} />
                        <FieldLabel htmlFor="enable-pin">Enable PIN</FieldLabel>
                    </Field>
                    {enablePin ? (
                        <>
                            {([
                                { name: "pin", id: "new-pin", label: "New PIN" },
                                { name: "confirmPin", id: "confirm-pin", label: "Confirm new PIN" }
                            ] as const).map(({ name, id, label }) => (
                                <Field key={name} data-invalid={!!errors[name]}>
                                    <FieldLabel htmlFor={id}>{label}</FieldLabel>
                                    <Controller control={control} name={name} render={({ field }) => (
                                        <InputOTP
                                            {...field}
                                            id={id}
                                            maxLength={4}
                                            pattern={REGEXP_ONLY_DIGITS}
                                            inputMode="numeric"
                                            autoComplete="off"
                                            disabled={isPending}
                                            aria-invalid={!!errors[name]}
                                            aria-describedby={errors[name] ? `${id}-error` : undefined}
                                            onChange={(value) => {
                                                field.onChange(value);
                                                resetMutation();
                                            }}
                                        >
                                            <InputOTPGroup>
                                                {[0, 1, 2, 3].map(index => (
                                                    <InputOTPSlot key={index} index={index} className="size-12 text-lg" aria-invalid={!!errors[name]} />
                                                ))}
                                            </InputOTPGroup>
                                        </InputOTP>
                                    )} />
                                    {errors[name] && <FieldError id={`${id}-error`} errors={[errors[name]]} />}
                                </Field>
                            ))}
                        </>
                    ) : <p className="text-muted-foreground">Saving will disable your account PIN.</p>}
                    {errors.root && <p role="alert" className="text-destructive">{errors.root.message}</p>}
                    {isSuccess && <p role="status" className="text-muted-foreground">PIN settings updated successfully.</p>}
                    <Field>
                        <Button type="submit" disabled={isPending} className="h-12 w-fit gap-2 px-6 py-3 text-base">{isPending ? 'Saving...' : 'Save'}</Button>
                    </Field>
                </FieldGroup>
            </fieldset>
        </form>
    )
}

export default ChangePinForm;
