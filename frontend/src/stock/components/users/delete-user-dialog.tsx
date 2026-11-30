import { toast } from "@/app/components/ui/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Trash2 } from "lucide-react";
import { useAuthStore } from "@/accounts/authStore";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import {
  DIALOG_ACTION_CLASS,
  DIALOG_BODY_CLASS,
  DIALOG_CONTENT_CLASS,
  DIALOG_DANGER_ACTION_CLASS,
  DIALOG_FOOTER_CLASS,
  StockDialogHeader,
} from "@/stock/components/common/dialog-parts";
import { managedUsersKey } from "@/stock/queries/user-queries";
import { userService } from "@/stock/service/user.service";
import type { ManagedUser } from "@/stock/types/user";
import { getApiErrorMessage } from "@/stock/utils/api-error";

export function DeleteUserDialog({
  user,
  onClose,
}: {
  user: ManagedUser;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const ownId = useAuthStore((state) => state.user?.id);
  const mutation = useMutation({
    mutationFn: () => userService.delete(user.id),
    onSuccess: async () => {
      toast.add({ title: "User deleted", type: "success" });
      useAuthStore.getState().removeAccount(user.id);
      await queryClient.invalidateQueries({ queryKey: managedUsersKey });
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      void queryClient.invalidateQueries({ queryKey: ["friends"] });
      onClose();
    },
  });
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !mutation.isPending) onClose();
      }}
    >
      <DialogContent
        className={DIALOG_CONTENT_CLASS}
        showCloseButton={!mutation.isPending}
      >
        <StockDialogHeader
          icon={Trash2}
          tone="danger"
          title="Delete user"
          description="Permanently remove this user's account access."
        />
        <div className={DIALOG_BODY_CLASS}>
          <p className="text-sm leading-6 text-neutral-600">
            Delete{" "}
            <strong className="text-neutral-900">
              {user.firstname} {user.lastname}
            </strong>{" "}
            (@{user.username})? This cannot be undone. Historical orders and
            staff records will be kept.
          </p>
          {mutation.isError && (
            <p role="alert" className="text-xs text-red-600">
              {getApiErrorMessage(
                mutation.error,
                "Unable to delete user. Try again.",
              )}
            </p>
          )}
        </div>
        <div className={DIALOG_FOOTER_CLASS}>
          <Button
            variant="outline"
            className={DIALOG_ACTION_CLASS}
            disabled={mutation.isPending}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            className={DIALOG_DANGER_ACTION_CLASS}
            disabled={mutation.isPending || ownId === user.id}
            onClick={() => {
              mutation.mutate();
            }}
          >
            {mutation.isPending && (
              <Loader2 className="size-3.5 animate-spin" />
            )}
            {mutation.isPending ? "Deleting..." : "Delete user"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
