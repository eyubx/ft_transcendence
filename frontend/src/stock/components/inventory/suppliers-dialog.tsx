import { toast } from "@/app/components/ui/toast";
import { useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  Controller,
  useForm,
  useWatch,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import {
  Check,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  Truck,
  X,
} from "lucide-react";

import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogContent,
} from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";

import {
  DIALOG_ACTION_CLASS,
  DIALOG_BODY_CLASS,
  DIALOG_CONTENT_CLASS,
  DIALOG_FOOTER_CLASS,
  DIALOG_PRIMARY_ACTION_CLASS,
  StockDialogHeader,
} from "@/stock/components/common/dialog-parts";

import {
  FieldError,
  INPUT_CLASS,
  LABEL_CLASS,
} from "@/stock/components/common/form-field";

import {
  supplierSchema,
  type SupplierFormValues,
} from "@/stock/schemas/supplier.schema";

import { getApiErrorMessage } from "@/stock/utils/api-error";

import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from "@/stock/service/supplier.service";

import type { Supplier } from "@/stock/types/supplier";

const suppliersKey = ["stock", "suppliers"] as const;

type SuppliersDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SuppliersDialog({
  open,
  onOpenChange,
}: SuppliersDialogProps) {
  const queryClient = useQueryClient();

  const suppliers = useQuery({
    queryKey: suppliersKey,
    queryFn: getSuppliers,
  });

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number>();
  const [deletingId, setDeletingId] = useState<number>();
  const [error, setError] = useState("");

  const {
    control,
    handleSubmit,
    reset,
    setError: setFieldError,
    clearErrors,
    formState: { errors },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues: {
      name: "",
    },
  });

  const name = useWatch({
    control,
    name: "name",
  });

  const refreshSuppliers = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: suppliersKey,
      }),
      queryClient.invalidateQueries({
        queryKey: ["stock", "ingredients"],
      }),
    ]);

  const saveMutation = useMutation({
    mutationFn: ({
      id,
      name,
    }: {
      id?: number;
      name: string;
    }) =>
      id === undefined
        ? createSupplier(name)
        : updateSupplier(id, name),

    onSuccess: (supplier, variables) => {
      toast.add({ title: variables.id === undefined ? "Supplier created" : "Supplier updated", type: "success" });
      queryClient.setQueryData<Supplier[]>(
        suppliersKey,
        (current) =>
          [
            ...(current ?? []).filter(
              (item) => item.id !== supplier.id,
            ),
            supplier,
          ].sort((a, b) =>
            a.name.localeCompare(b.name),
          ),
      );

      reset({ name: "" });
      setEditingId(undefined);
      setError("");

      void refreshSuppliers();
    },

    onError: (error) => {
      if (
        isAxiosError<{ name?: string }>(error) &&
        error.response?.status === 400 &&
        typeof error.response.data?.name === "string"
      ) {
        setFieldError("name", {
          message: error.response.data.name,
        });
      } else {
        setError(
          getApiErrorMessage(
            error,
            "Unable to save supplier. Try again.",
          ),
        );
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteSupplier,

    onSuccess: (_, id) => {
      toast.add({ title: "Supplier deleted", type: "success" });
      queryClient.setQueryData<Supplier[]>(
        suppliersKey,
        (current) =>
          current?.filter((item) => item.id !== id),
      );

      setDeletingId(undefined);
      setError("");

      void refreshSuppliers();
    },

    onError: (error) => {
      setError(
        getApiErrorMessage(
          error,
          "Unable to delete supplier. Try again.",
        ),
      );
    },
  });

  const busy =
    saveMutation.isPending || deleteMutation.isPending;

  const filtered = (suppliers.data ?? []).filter(
    (supplier) =>
      supplier.name
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  const startEditing = (supplier: Supplier) => {
    setEditingId(supplier.id);
    setDeletingId(undefined);
    setError("");
    clearErrors();
    reset({ name: supplier.name });
  };

  const cancelEditing = () => {
    setEditingId(undefined);
    setError("");
    clearErrors();
    reset({ name: "" });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!busy) onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        className={DIALOG_CONTENT_CLASS}
        showCloseButton={!busy}
      >
        <StockDialogHeader
          icon={Truck}
          title="Manage suppliers"
          description="Manage your ingredient suppliers."
        />

        <div className={DIALOG_BODY_CLASS}>
          <form
            noValidate
            className="flex items-start gap-2"
            onSubmit={handleSubmit((values) => {
              if (busy) return;

              setError("");
              clearErrors();

              saveMutation.mutate({
                id: editingId,
                name: values.name.trim(),
              });
            })}
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor="supplier-name"
                className={LABEL_CLASS}
              >
                Supplier name
              </label>

              <Controller
                control={control}
                name="name"
                render={({ field }) => (
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    id="supplier-name"
                    className={INPUT_CLASS}
                    placeholder="Enter supplier name"
                    maxLength={100}
                    disabled={busy}
                    aria-invalid={!!errors.name}
                  />
                )}
              />

              <FieldError message={errors.name?.message} />
            </div>

            <div className="flex shrink-0 items-center gap-1 pt-5.5">
              <Button
                type="submit"
                className={`${DIALOG_PRIMARY_ACTION_CLASS} px-3`}
                disabled={busy || !name?.trim()}
              >
                {saveMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : editingId === undefined ? (
                  <Plus className="size-4" />
                ) : (
                  <Check className="size-4" />
                )}

                {editingId === undefined ? "Add" : "Save"}
              </Button>

              {editingId !== undefined && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-9 rounded-md"
                  disabled={busy}
                  aria-label="Cancel editing"
                  onClick={cancelEditing}
                >
                  <X className="size-4" />
                </Button>
              )}
            </div>
          </form>

          {error && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}

          <div className="relative">
            <Search
              aria-hidden
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
            />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search suppliers..."
              aria-label="Search suppliers"
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-neutral-700">
              All suppliers
            </span>

            <span className="text-neutral-400">
              {suppliers.data?.length ?? 0} total
            </span>
          </div>

          <div
            aria-busy={suppliers.isFetching}
            className="divide-y divide-neutral-100 overflow-hidden rounded-md border border-neutral-200"
          >
            {suppliers.isPending ? (
              <p
                role="status"
                className="p-8 text-center text-xs text-neutral-500"
              >
                Loading suppliers...
              </p>
            ) : suppliers.isError ? (
              <div
                role="alert"
                className="space-y-3 p-6 text-center"
              >
                <p className="text-xs text-red-600">
                  Unable to load suppliers.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void suppliers.refetch()}
                >
                  Try again
                </Button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center">
                <Truck
                  aria-hidden
                  className="mx-auto mb-2 size-6 text-neutral-300"
                />

                <p className="text-sm font-medium text-neutral-700">
                  No suppliers found
                </p>

                <p className="mt-1 text-xs text-neutral-400">
                  Add a supplier or try another search.
                </p>
              </div>
            ) : (
              filtered.map((supplier) => (
                <div
                  key={supplier.id}
                  className="flex min-h-12 items-center justify-between gap-3 px-3 py-2"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-800">
                    {supplier.name}
                  </span>

                  {deletingId === supplier.id ? (
                    <div className="flex shrink-0 items-center gap-1">
                      <span className="mr-1 text-xs text-red-600">Delete?</span>

                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="h-7 rounded-md px-2 text-xs"
                        disabled={busy}
                        onClick={() => {
                          if (!busy) {
                            setError("");
                            deleteMutation.mutate(supplier.id);
                          }
                        }}
                      >
                        {deleteMutation.isPending ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          "Confirm"
                        )}
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        disabled={busy}
                        aria-label="Cancel deletion"
                        onClick={() => {
                          setDeletingId(undefined);
                          setError("");
                        }}
                      >
                        <X className="size-3.5" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 text-neutral-500"
                        disabled={busy}
                        aria-label={`Edit ${supplier.name}`}
                        onClick={() => startEditing(supplier)}
                      >
                        <Pencil className="size-3.5" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 text-neutral-400 hover:bg-red-50 hover:text-red-600"
                        disabled={busy}
                        aria-label={`Delete ${supplier.name}`}
                        onClick={() => {
                          setDeletingId(supplier.id);
                          setEditingId(undefined);
                          setError("");
                          clearErrors();
                          reset({ name: "" });
                        }}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          <p className="text-xs text-neutral-500">
            Suppliers assigned to existing ingredients may not be
            deleted.
          </p>
        </div>

        <div className={DIALOG_FOOTER_CLASS}>
          <Button
            type="button"
            variant="outline"
            className={DIALOG_ACTION_CLASS}
            disabled={busy}
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
