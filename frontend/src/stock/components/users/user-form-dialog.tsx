import { toast } from "@/app/components/ui/toast";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Loader2, UserRound } from "lucide-react";
import type { ApiError } from "@/accounts/types";
import { useAuthStore } from "@/accounts/authStore";
import { apiValidationErrors } from "@/app/errors/apiValidationErrors";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { DIALOG_ACTION_CLASS, DIALOG_BODY_CLASS, DIALOG_CONTENT_CLASS, DIALOG_FOOTER_CLASS, DIALOG_PRIMARY_ACTION_CLASS, StockDialogHeader } from "@/stock/components/common/dialog-parts";
import { FieldError, INPUT_CLASS, LABEL_CLASS, SELECT_CLASS } from "@/stock/components/common/form-field";
import { roleLabels } from "@/stock/constants/user-roles";
import { managedRolesQuery, managedUsersKey } from "@/stock/queries/user-queries";
import { managedUserSchema } from "@/stock/schemas/user.schema";
import { userService } from "@/stock/service/user.service";
import type { ManagedUser, ManagedUserPayload } from "@/stock/types/user";
import { getApiErrorMessage } from "@/stock/utils/api-error";

export function UserFormDialog({ user, onClose }: { user?: ManagedUser; onClose: () => void }) {
  const queryClient = useQueryClient();
  const ownId = useAuthStore(state => state.user?.id);
  const roles = useQuery(managedRolesQuery);
  const { register, control, handleSubmit, setError, clearErrors, formState: { errors } } = useForm<ManagedUserPayload>({
    resolver: zodResolver(managedUserSchema),
    defaultValues: {
      firstname: user?.firstname ?? "",
      lastname: user?.lastname ?? "",
      username: user?.username ?? "",
      email: user?.email ?? "",
      role: user?.role ?? "WAITER",
    },
  });
  const mutation = useMutation<void | ManagedUser, AxiosError<ApiError>, ManagedUserPayload>({
    mutationFn: payload => user ? userService.update(user.id, payload) : userService.create(payload),
    onSuccess: async (updated) => {
      toast.add({ title: user ? "User updated" : "User invitation sent", type: "success" });
      if (updated) {
        queryClient.setQueriesData<ManagedUser[]>({ queryKey: managedUsersKey }, users => users?.map(item => item.id === updated.id ? updated : item));
        const { role } = updated;
        if (role) {
          useAuthStore.setState(state => ({
            user: state.user?.id === updated.id ? { ...state.user, firstName: updated.firstname, lastName: updated.lastname, email: updated.email, username: updated.username, role } : state.user,
            accounts: state.accounts.map(account => account.id === updated.id ? { ...account, firstName: updated.firstname, lastName: updated.lastname, username: updated.username, role } : account),
          }));
        }
        void queryClient.invalidateQueries({ queryKey: ["profile"] });
      }
      await queryClient.invalidateQueries({ queryKey: managedUsersKey });
      onClose();
    },
    onError: error => {
      if (!apiValidationErrors(error, setError)) setError("root", { message: getApiErrorMessage(error, "Unable to save user. Try again.") });
    },
  });
  return (
    <Dialog open onOpenChange={open => { if (!open && !mutation.isPending) onClose(); }}>
      <DialogContent className={DIALOG_CONTENT_CLASS} showCloseButton={!mutation.isPending}>
        <StockDialogHeader icon={UserRound} title={user ? "Edit user" : "Add user"} description={user ? "Update account details and workspace role." : "Send an invitation to join your workspace."} />
        <form noValidate className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit(values => { if (!mutation.isPending) { clearErrors(); mutation.mutate(values); } })}>
          <div className={DIALOG_BODY_CLASS}>
            <fieldset disabled={mutation.isPending} className="space-y-4">
              {([['firstname', 'First name'], ['lastname', 'Last name'], ['username', 'Username'], ['email', 'Email']] as const).map(([name, label]) => (
                <div key={name}>
                  <label className={LABEL_CLASS} htmlFor={`managed-user-${name}`}>{label}</label>
                  <Input id={`managed-user-${name}`} className={INPUT_CLASS} type={name === "email" ? "email" : "text"} maxLength={255} aria-invalid={!!errors[name]} {...register(name)} />
                  <FieldError message={errors[name]?.message} />
                </div>
              ))}
              <div>
                <label htmlFor="managed-user-role" className={LABEL_CLASS}>Role</label>
                <Controller control={control} name="role" render={({ field }) => (
                  <Select value={field.value} onValueChange={value => { if (value) field.onChange(value); }} disabled={mutation.isPending || roles.isPending || roles.isError || user?.id === ownId}>
                    <SelectTrigger id="managed-user-role" className={SELECT_CLASS} aria-invalid={!!errors.role} onBlur={field.onBlur} ref={field.ref}><SelectValue>{roleLabels[field.value]}</SelectValue></SelectTrigger>
                    <SelectContent>{roles.data?.map(role => <SelectItem key={role} value={role}>{roleLabels[role]}</SelectItem>)}</SelectContent>
                  </Select>
                )} />
                <FieldError message={errors.role?.message} />
                {user?.id === ownId && <p className="mt-1 text-xs text-neutral-500">Your own manager role cannot be changed.</p>}
              </div>
            </fieldset>
            {roles.isError && <div role="alert" className="text-xs text-red-600">Unable to load roles. <Button type="button" variant="link" onClick={() => void roles.refetch()}>Retry</Button></div>}
            <FieldError message={errors.root?.message} />
          </div>
          <div className={DIALOG_FOOTER_CLASS}>
            <Button type="button" variant="outline" className={DIALOG_ACTION_CLASS} disabled={mutation.isPending} onClick={onClose}>Cancel</Button>
            <Button type="submit" className={DIALOG_PRIMARY_ACTION_CLASS} disabled={mutation.isPending || roles.isPending || roles.isError}>
              {mutation.isPending && <Loader2 className="size-3.5 animate-spin" />}{mutation.isPending ? "Saving..." : user ? "Save changes" : "Send invitation"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
