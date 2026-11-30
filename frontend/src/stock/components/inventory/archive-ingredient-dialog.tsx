import { toast } from "@/app/components/ui/toast";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";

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

import { archiveIngredient } from "@/stock/service/inventory.service";
import { getApiErrorMessage } from "@/stock/utils/api-error";
import { invalidateStockQueries } from "@/stock/utils/invalidate-stock-queries";

import type { Ingredient } from "@/stock/types/inventory";

type ArchiveIngredientDialogProps = {
  open: boolean;
  ingredient: Ingredient;
  onOpenChange: (open: boolean) => void;
  onArchived?: () => void;
};

export function ArchiveIngredientDialog({
  open,
  ingredient,
  onOpenChange,
  onArchived,
}: ArchiveIngredientDialogProps) {
  const queryClient = useQueryClient();
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: () => archiveIngredient(ingredient.id),

    onSuccess: async () => {
      toast.add({ title: "Ingredient archived", type: "success" });
      await invalidateStockQueries(queryClient);
      setError("");
      onArchived?.();
      onOpenChange(false);
    },

    onError: (mutationError) => {
      setError(
        getApiErrorMessage(
          mutationError,
          "Unable to archive ingredient. Please try again.",
        ),
      );
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (mutation.isPending) return;

    if (!nextOpen) {
      setError("");
      mutation.reset();
    }

    onOpenChange(nextOpen);
  };

  const handleArchive = () => {
    if (mutation.isPending) return;

    setError("");
    mutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={!mutation.isPending}
        className={DIALOG_CONTENT_CLASS}
      >
        <StockDialogHeader
          icon={Trash2}
          tone="danger"
          title="Archive ingredient"
          description="Remove this ingredient from active inventory."
        />

        <div className={DIALOG_BODY_CLASS}>
          <p className="text-sm leading-6 text-neutral-600 [overflow-wrap:anywhere]">
            You are about to archive{" "}
            <span className="font-semibold text-neutral-900">
              {ingredient.name}
            </span>
            .
          </p>

          <div className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5">
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-amber-600"
            />
            <p className="text-xs leading-5 text-amber-800">
              The ingredient is removed from the active inventory and from its
              statistics. Its stock movement history is kept.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}
        </div>

        <div className={DIALOG_FOOTER_CLASS}>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={mutation.isPending}
            className={DIALOG_ACTION_CLASS}
          >
            Cancel
          </Button>

          <Button
            type="button"
            onClick={handleArchive}
            disabled={mutation.isPending}
            className={DIALOG_DANGER_ACTION_CLASS}
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 size-3.5 animate-spin" />
                Archiving...
              </>
            ) : (
              <>
                <Trash2 className="mr-1.5 size-3.5" />
                Archive ingredient
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
