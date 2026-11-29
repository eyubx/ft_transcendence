import { UserRound } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import {
  DIALOG_ACTION_CLASS,
  DIALOG_BODY_CLASS,
  DIALOG_CONTENT_CLASS,
  DIALOG_FOOTER_CLASS,
  StockDialogHeader,
} from "@/stock/components/common/dialog-parts";
import { roleLabels, userStatus } from "@/stock/constants/user-roles";
import type { ManagedUser } from "@/stock/types/user";

export function UserDetailsDialog({
  user,
  onClose,
  onEdit,
  onApprove,
}: {
  user: ManagedUser;
  onClose: () => void;
  onEdit: () => void;
  onApprove: () => void;
}) {
  const details = [
    ["First name", user.firstname],
    ["Last name", user.lastname],
    ["Username", user.username],
    ["Email", user.email],
    ["Role", user.role ? roleLabels[user.role] : "Unassigned"],
    ["Status", userStatus(user)],
    ["Created", new Date(user.createdAt.endsWith("Z") ? user.createdAt : user.createdAt + "Z").toLocaleDateString()],
  ];
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className={DIALOG_CONTENT_CLASS}>
        <StockDialogHeader
          icon={UserRound}
          title="User details"
          description="Account information and workspace access."
        />
        <dl className={DIALOG_BODY_CLASS}>
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-neutral-500">{label}</dt>
              <dd className="mt-1 wrap-break-word text-sm font-medium text-neutral-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className={DIALOG_FOOTER_CLASS}>
          <Button
            variant="outline"
            className={DIALOG_ACTION_CLASS}
            onClick={onClose}
          >
            Close
          </Button>
          <Button className={DIALOG_ACTION_CLASS} onClick={user.pendingApproval ? onApprove : onEdit}>
            {user.pendingApproval ? "Approve" : "Edit user"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
