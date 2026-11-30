import { toast } from "@/app/components/ui/toast";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserRound } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import {
  DIALOG_ACTION_CLASS,
  DIALOG_BODY_CLASS,
  DIALOG_CONTENT_CLASS,
  DIALOG_FOOTER_CLASS,
  DIALOG_PRIMARY_ACTION_CLASS,
  StockDialogHeader,
} from "@/stock/components/common/dialog-parts";
import { LABEL_CLASS, SELECT_CLASS } from "@/stock/components/common/form-field";
import { roleLabels } from "@/stock/constants/user-roles";
import { managedRolesQuery, managedUsersKey } from "@/stock/queries/user-queries";
import { userService } from "@/stock/service/user.service";
import type { ManagedRole, ManagedUser } from "@/stock/types/user";
import { getApiErrorMessage } from "@/stock/utils/api-error";

export function ApproveUserDialog({
  user,
  onClose,
  onApproved,
}: {
  user: ManagedUser;
  onClose: () => void;
  onApproved: (user: ManagedUser) => void;
}) {
  const [role, setRole] = useState<ManagedRole | null>(null);
  const queryClient = useQueryClient();
  const roles = useQuery(managedRolesQuery);
  const approval = useMutation({
    mutationFn: (selectedRole: ManagedRole) => userService.approve(user.id, selectedRole),
    onSuccess: (updated) => {
      toast.add({ title: "Staff request approved", type: "success" });
      queryClient.setQueryData<ManagedUser[]>(managedUsersKey, (users) =>
        users?.map((item) => item.id === updated.id ? updated : item),
      );
      void queryClient.invalidateQueries({ queryKey: managedUsersKey });
      onApproved(updated);
    },
    onError: () => {
      void queryClient.invalidateQueries({ queryKey: managedUsersKey });
    },
  });

  return (
    <Dialog open onOpenChange={(open) => { if (!open && !approval.isPending) onClose(); }}>
      <DialogContent className={DIALOG_CONTENT_CLASS} showCloseButton={!approval.isPending}>
        <StockDialogHeader
          icon={UserRound}
          title="Approve staff request"
          description={"Assign a role to " + user.username + ". Their setup link will go to " + user.email + "."}
        />
        <form className="flex min-h-0 flex-1 flex-col" onSubmit={(event) => {
          event.preventDefault();
          if (role && !approval.isPending) approval.mutate(role);
        }}>
          <div className={DIALOG_BODY_CLASS}>
            <label className={LABEL_CLASS} htmlFor="approve-user-role">Role</label>
            <Select
              value={role}
              onValueChange={setRole}
              disabled={approval.isPending || roles.isPending || roles.isError}
            >
              <SelectTrigger id="approve-user-role" className={SELECT_CLASS}>
                <SelectValue placeholder="Choose a role">
                  {role ? roleLabels[role] : "Choose a role"}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {roles.data?.map((value) => <SelectItem key={value} value={value}>{roleLabels[value]}</SelectItem>)}
              </SelectContent>
            </Select>
            {roles.isError && (
              <p role="alert" className="text-sm text-red-600">
                Unable to load roles.{" "}
                <Button type="button" variant="link" onClick={() => void roles.refetch()}>Retry</Button>
              </p>
            )}
            {approval.isError && (
              <p role="alert" className="text-sm text-red-600">
                {getApiErrorMessage(approval.error, "Unable to approve the request. Try again.")}
              </p>
            )}
          </div>
          <div className={DIALOG_FOOTER_CLASS}>
            <Button type="button" variant="outline" className={DIALOG_ACTION_CLASS} disabled={approval.isPending} onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className={DIALOG_PRIMARY_ACTION_CLASS} disabled={!role || approval.isPending || roles.isError}>
              {approval.isPending ? "Approving..." : "Approve and send setup link"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
