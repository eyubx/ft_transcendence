import { toast } from "@/app/components/ui/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Trash2 } from "lucide-react";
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
import { getApiErrorMessage } from "@/stock/utils/api-error";
import { productApi, productsKey, type Product } from "./product-api";

export function DeleteProductDialog({
  product,
  onClose,
  onDeleted,
}: {
  product: Product;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: () => productApi.delete(product.id),
    onSuccess: () => {
      toast.add({ title: "Product deleted", type: "success" });
      void queryClient.invalidateQueries({ queryKey: productsKey });
      onDeleted();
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
          title="Delete product"
          description="Remove this product from management and the menu."
        />
        <div className={DIALOG_BODY_CLASS}>
          <p className="text-sm leading-6 text-neutral-600 [overflow-wrap:anywhere]">
            Delete <strong className="text-neutral-900">{product.title}</strong>
            ? Historical orders will be kept.
          </p>
          {mutation.isError && (
            <p role="alert" className="text-xs text-red-600">
              {getApiErrorMessage(
                mutation.error,
                "Unable to delete product. Try again.",
              )}
            </p>
          )}
        </div>
        <div className={DIALOG_FOOTER_CLASS}>
          <Button
            type="button"
            variant="outline"
            className={DIALOG_ACTION_CLASS}
            disabled={mutation.isPending}
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className={DIALOG_DANGER_ACTION_CLASS}
            disabled={mutation.isPending}
            onClick={() => {
              mutation.mutate();
            }}
          >
            {mutation.isPending && (
              <Loader2 className="size-3.5 animate-spin" />
            )}
            {mutation.isPending ? "Deleting..." : "Delete product"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
