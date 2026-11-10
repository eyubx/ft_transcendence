
import { useMemo, useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Truck,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";

import {
  createSupplier,
  deleteSupplier,
  updateSupplier,
} from "@/stock/service/supplierService";
import { suppliersQuery } from "@/stock/queries/inventoryQueries";
import type { Supplier } from "@/stock/types/supplier";

import {
  supplierSchema,
  type SupplierFormValues,
} from "@/stock/schemas/supplier.schema";

type SuppliersDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type SaveSupplierVariables = {
  id: number | null;
  name: string;
};

const INPUT_CLASS =
  "h-9 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

const LABEL_CLASS = "mb-1.5 block text-xs font-medium text-neutral-600";

export function SuppliersDialog({
  open,
  onOpenChange,
}: SuppliersDialogProps) {
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues: {
      name: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const name = watch("name");

  const {
    data: suppliers = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    ...suppliersQuery(),
    enabled: open,
    retry: false,
  });

  const refreshSuppliers = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["inventory", "suppliers"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["inventory", "ingredients"],
      }),
      queryClient.invalidateQueries({
        queryKey: ["inventory", "stats"],
      }),
    ]);
  };

  const saveMutation = useMutation({
    mutationFn: ({ id, name }: SaveSupplierVariables) =>
      id !== null
        ? updateSupplier(id, name)
        : createSupplier(name),

    onSuccess: async () => {
      await refreshSuppliers();
      reset({ name: "" });
      setEditingId(null);
      setError("");
    },

    onError: (err) => {
      setError(
        err instanceof Error ? err.message : "Unable to save supplier.",
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteSupplier,

    onSuccess: async () => {
      await refreshSuppliers();
      setDeletingId(null);
      setError("");
    },

    onError: (err) => {
      setError(
        err instanceof Error ? err.message : "Unable to delete supplier.",
      );
    },
  });

  const isBusy = saveMutation.isPending || deleteMutation.isPending;

  const filteredSuppliers = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return suppliers;

    return suppliers.filter((supplier) =>
      supplier.name.toLowerCase().includes(searchTerm),
    );
  }, [suppliers, search]);

  const resetForm = () => {
    reset({ name: "" });
    setSearch("");
    setEditingId(null);
    setDeletingId(null);
    setError("");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isBusy) return;

    if (!nextOpen) {
      resetForm();
    }

    onOpenChange(nextOpen);
  };

  const startEditing = (supplier: Supplier) => {
    setEditingId(supplier.id);
    setDeletingId(null);
    setError("");

    reset({
      name: supplier.name,
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setError("");
    reset({ name: "" });
  };

  const onSubmit = (values: SupplierFormValues) => {
    setError("");

    saveMutation.mutate({
      id: editingId,
      name: values.name.trim(),
    });
  };

  const handleDelete = (id: number) => {
    setError("");
    deleteMutation.mutate(id);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[90dvh] w-[calc(100%-24px)] max-w-[440px] flex-col gap-0 overflow-hidden rounded-xl border border-neutral-200 bg-white p-0">
        <DialogHeader className="border-b border-neutral-100 px-5 py-4 text-left">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 text-[#F54E1E]">
              <Truck className="size-5" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <DialogTitle className="text-base font-semibold tracking-tight text-neutral-900">
                Manage suppliers
              </DialogTitle>
              <p className="mt-0.5 text-xs text-neutral-500">
                Manage your inventory suppliers.
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex items-start gap-2"
          >
            <div className="min-w-0 flex-1">
              <label htmlFor="supplier-name" className={LABEL_CLASS}>
                Supplier name
              </label>

              <Input
                id="supplier-name"
                {...register("name")}
                placeholder="Enter supplier name"
                maxLength={100}
                disabled={isBusy}
                aria-invalid={Boolean(errors.name)}
                className={INPUT_CLASS}
              />

              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 pt-[22px]">
              <Button
                type="submit"
                disabled={isBusy || !name?.trim()}
                className="h-9 rounded-md bg-[#F54E1E] px-3 text-xs text-white hover:bg-[#E34419]"
              >
                {saveMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : editingId !== null ? (
                  <Check className="size-4" />
                ) : (
                  <Plus className="size-4" />
                )}

                {editingId !== null ? "Save" : "Add"}
              </Button>

              {editingId !== null && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-9 rounded-md"
                  disabled={isBusy}
                  onClick={cancelEditing}
                  aria-label="Cancel editing"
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
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search suppliers..."
              aria-label="Search suppliers"
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-700">
              All suppliers
            </span>
            <span className="text-xs text-neutral-400">
              {suppliers.length} total
            </span>
          </div>

          <div className="divide-y divide-neutral-100 overflow-hidden rounded-lg border border-neutral-200">
            {isLoading ? (
              <div className="flex items-center justify-center gap-2 p-8 text-xs text-neutral-500">
                <Loader2 className="size-4 animate-spin" />
                Loading suppliers...
              </div>
            ) : isError ? (
              <div className="space-y-3 p-6 text-center">
                <p className="text-xs text-red-600">
                  Unable to load suppliers.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void refetch()}
                  className="h-9 rounded-md px-4 text-xs"
                >
                  Try again
                </Button>
              </div>
            ) : filteredSuppliers.length === 0 ? (
              <div className="p-8 text-center">
                <Truck className="mx-auto mb-2 size-6 text-neutral-300" />
                <p className="text-sm font-medium text-neutral-700">
                  No suppliers found
                </p>
                <p className="mt-1 text-xs text-neutral-400">
                  Add a supplier or try another search.
                </p>
              </div>
            ) : (
              filteredSuppliers.map((supplier) => (
                <div
                  key={supplier.id}
                  className="flex min-h-12 items-center justify-between gap-3 px-3 py-2"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-800">
                    {supplier.name}
                  </span>

                  {deletingId === supplier.id ? (
                    <div className="flex shrink-0 items-center gap-1">
                      <span className="mr-1 text-xs text-red-600">
                        Delete?
                      </span>

                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        className="h-7 rounded-md px-2 text-xs"
                        disabled={isBusy}
                        onClick={() => handleDelete(supplier.id)}
                      >
                        {deleteMutation.isPending ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          "Confirm"
                        )}
                      </Button>

                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="size-7"
                        disabled={isBusy}
                        onClick={() => setDeletingId(null)}
                        aria-label="Cancel deletion"
                      >
                        <X className="size-3.5" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="size-8 text-neutral-500 hover:text-neutral-900"
                        disabled={isBusy}
                        onClick={() => startEditing(supplier)}
                        aria-label={`Edit ${supplier.name}`}
                      >
                        <Pencil className="size-3.5" />
                      </Button>

                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="size-8 text-neutral-400 hover:bg-red-50 hover:text-red-600"
                        disabled={isBusy}
                        onClick={() => {
                          setDeletingId(supplier.id);
                          setEditingId(null);
                          reset({ name: "" });
                          setError("");
                        }}
                        aria-label={`Delete ${supplier.name}`}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-neutral-100 px-5 py-3">
          <Button
            type="button"
            variant="outline"
            className="h-9 rounded-md px-4 text-xs"
            onClick={() => handleOpenChange(false)}
            disabled={isBusy}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
