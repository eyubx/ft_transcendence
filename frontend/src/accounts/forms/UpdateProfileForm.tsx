import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiError, ProfileResponse, UpdateProfilePayload } from "../types";
import { updateProfileSchema } from "../schemas";
import { updateProfile } from "../api";
import { useAuthStore } from "../authStore";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/app/components/ui/field";

const UpdateProfileForm = () => {
    const queryClient = useQueryClient();
    const user = useAuthStore(state => state.user);

    const { register, handleSubmit, setError, reset, formState: { errors, isDirty } } = useForm<UpdateProfilePayload>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: { firstName: user?.firstName ?? "", lastName: user?.lastName ?? "" }
    });

    const { mutate, isPending, isSuccess, reset: resetMutation } = useMutation<ProfileResponse, AxiosError<ApiError>, UpdateProfilePayload>({
        mutationKey: ["updateProfile"],
        mutationFn: updateProfile,
        onSuccess: (data) => {
            reset({ firstName: data.firstName, lastName: data.lastName });
            queryClient.setQueriesData<ProfileResponse>(
                { queryKey: ["profile"] },
                (profile) => profile?.id === data.id ? data : profile
            );
            // Keep the names shown in the navbar and account switcher in sync.
            useAuthStore.setState((state) => ({
                user: state.user?.id === data.id
                    ? { ...state.user, firstName: data.firstName, lastName: data.lastName }
                    : state.user,
                accounts: state.accounts.map((account) => account.id === data.id
                    ? { ...account, firstName: data.firstName, lastName: data.lastName }
                    : account),
            }));
        },
        onError: (error) => {
            const message = error.response?.data?.error || error.response?.data?.message;
            if (message || !apiValidationErrors(error, setError)) {
                setError("root", { message: message || "Unable to update your profile. Try again." });
            }
        }
    });

    return (
        <form onSubmit={handleSubmit(data => mutate(data))} onChange={() => resetMutation()} noValidate aria-labelledby="profile-information-title">
            <fieldset disabled={isPending} className="w-full sm:max-w-xl">
                <FieldGroup className="gap-8">
                    <div className="grid gap-8 sm:grid-cols-2">
                        <Field data-invalid={!!errors.firstName}>
                            <FieldLabel htmlFor="profile-first-name">First name</FieldLabel>
                            <Input className="h-12 px-4 text-base md:text-base" {...register("firstName")} id="profile-first-name" autoComplete="given-name" aria-invalid={!!errors.firstName} />
                            {errors.firstName && <FieldError errors={[errors.firstName]} />}
                        </Field>
                        <Field data-invalid={!!errors.lastName}>
                            <FieldLabel htmlFor="profile-last-name">Last name</FieldLabel>
                            <Input className="h-12 px-4 text-base md:text-base" {...register("lastName")} id="profile-last-name" autoComplete="family-name" aria-invalid={!!errors.lastName} />
                            {errors.lastName && <FieldError errors={[errors.lastName]} />}
                        </Field>
                    </div>
                    {errors.root && <p role="alert" className="text-destructive">{errors.root.message}</p>}
                    {isSuccess && <p role="status" className="text-muted-foreground">Profile updated successfully.</p>}
                    <Field>
                        <Button type="submit" disabled={isPending || !isDirty} className="h-12 w-fit gap-2 px-6 py-3 text-base">{isPending ? "Saving..." : "Save"}</Button>
                    </Field>
                </FieldGroup>
            </fieldset>
        </form>
    );
};

export default UpdateProfileForm;
