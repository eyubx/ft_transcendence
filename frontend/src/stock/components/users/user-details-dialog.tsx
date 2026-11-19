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
import { roleLabels } from "@/stock/constants/user-roles";
import type { ManagedUser } from "@/stock/types/user";

export function UserDetailsDialog({
  user,
  onClose,
  onEdit,
}: {
  user: ManagedUser;
  onClose: () => void;
  onEdit: () => void;
}) {
  const details = [
    ["First name", user.firstname],
    ["Last name", user.lastname],
    ["Username", user.username],
    ["Email", user.email],
    ["Role", roleLabels[user.role]],
    ["Status", user.onboarded ? "Active" : "Pending onboarding"],
    ["Created", new Date(user.createdAt).toLocaleDateString()],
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
          <Button className={DIALOG_ACTION_CLASS} onClick={onEdit}>
            Edit user
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
