import { toast } from "@/app/components/ui/toast";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import {
  Check,
  Loader2,
  Pencil,
  Plus,
  Puzzle,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/app/components/ui/combobox";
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
  supplementSchema,
  type SupplementFormValues,
} from "@/stock/schemas/supplement.schema";
import { getApiErrorMessage } from "@/stock/utils/api-error";
import { formatPrice } from "@/stock/utils/formatters";
import {
  productSupplementApi,
  productSupplementOptionsQuery,
  productsKey,
  type SupplementOption,
  type SupplementPayload,
} from "./product-api";

type ProductSupplementsDialogProps = {
  onClose: () => void;
};

const EMPTY_FORM: SupplementFormValues = { title: "", type: "", price: 0 };

export function ProductSupplementsDialog({
  onClose,
}: ProductSupplementsDialogProps) {
  const queryClient = useQueryClient();
  const supplements = useQuery(productSupplementOptionsQuery);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number>();
  const [deletingId, setDeletingId] = useState<number>();
  const [error, setError] = useState("");
  const [typeQuery, setTypeQuery] = useState("");
  const {
    control,
    handleSubmit,
    reset,
    setError: setFieldError,
    clearErrors,
    formState: { errors },
  } = useForm<SupplementFormValues>({
    resolver: zodResolver(supplementSchema),
    defaultValues: EMPTY_FORM,
  });
  const title = useWatch({ control, name: "title" });
  const resetForm = (values = EMPTY_FORM) => {
    reset(values);
    setTypeQuery(values.type);
  };

  const refreshSupplements = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: productSupplementOptionsQuery.queryKey,
      }),
      queryClient.invalidateQueries({ queryKey: productsKey }),
    ]);

  const saveMutation = useMutation({
    mutationFn: ({ id, ...payload }: SupplementPayload & { id?: number }) =>
      id === undefined
        ? productSupplementApi.create(payload)
        : productSupplementApi.update(id, payload),
    onSuccess: (supplement, variables) => {
      toast.add({ title: variables.id === undefined ? "Supplement created" : "Supplement updated", type: "success" });
      queryClient.setQueryData<SupplementOption[]>(
        productSupplementOptionsQuery.queryKey,
        (current) =>
          [
            ...(current ?? []).filter((item) => item.id !== supplement.id),
            supplement,
          ].sort((first, second) => first.title.localeCompare(second.title)),
      );
      resetForm();
      setEditingId(undefined);
      setError("");
      void refreshSupplements();
    },
    onError: (error) => {
      const fields = isAxiosError<Record<string, unknown>>(error) &&
        error.response?.status === 400 ? error.response.data : undefined;
      const fieldErrors = (["title", "type", "price"] as const).filter(
        (field) => typeof fields?.[field] === "string",
      );
      if (fieldErrors.length)
        fieldErrors.forEach((field) =>
          setFieldError(field, { message: fields?.[field] as string }),
        );
      else
        setError(
          getApiErrorMessage(error, "Unable to save supplement. Try again."),
        );
    },
  });
  const deleteMutation = useMutation({
    mutationFn: productSupplementApi.delete,
    onSuccess: (_, id) => {
      toast.add({ title: "Supplement deleted", type: "success" });
      queryClient.setQueryData<SupplementOption[]>(
        productSupplementOptionsQuery.queryKey,
        (current) => current?.filter((item) => item.id !== id),
      );
      setDeletingId(undefined);
      setError("");
      void refreshSupplements();
    },
    onError: (error) =>
      setError(
        getApiErrorMessage(error, "Unable to delete supplement. Try again."),
      ),
  });
  const busy = saveMutation.isPending || deleteMutation.isPending;
  const searchTerm = search.trim().toLowerCase();
  const filtered = (supplements.data ?? []).filter((supplement) =>
    `${supplement.title} ${supplement.type ?? ""}`
      .toLowerCase()
      .includes(searchTerm),
  );
  const types = [
    ...new Set(
      (supplements.data ?? []).flatMap((supplement) =>
        supplement.type ? [supplement.type] : [],
      ),
    ),
  ].sort();
  const newType = typeQuery.trim().toUpperCase();
  const typeOptions =
    newType && !types.includes(newType) ? [...types, newType] : types;

  const startEditing = (supplement: SupplementOption) => {
    setEditingId(supplement.id);
    setDeletingId(undefined);
    setError("");
    resetForm({
      title: supplement.title,
      type: supplement.type ?? "",
      price: supplement.price ?? 0,
    });
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !busy) onClose();
      }}
    >
      <DialogContent className={DIALOG_CONTENT_CLASS} showCloseButton={!busy}>
        <StockDialogHeader
          icon={Puzzle}
          title="Manage supplements"
          description="Create the extras you can attach to products."
        />
        <div className={DIALOG_BODY_CLASS}>
          <form
            noValidate
            className="space-y-3"
            onSubmit={handleSubmit((values) => {
              if (busy) return;
              setError("");
              clearErrors();
              saveMutation.mutate({
                id: editingId,
                title: values.title.trim(),
                type: values.type.trim(),
                price: values.price,
              });
            })}
          >
            <div>
              <label htmlFor="product-supplement-title" className={LABEL_CLASS}>
                Supplement name
              </label>
              <Controller
                control={control}
                name="title"
                render={({ field }) => (
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    id="product-supplement-title"
                    className={INPUT_CLASS}
                    placeholder="Enter supplement name"
                    maxLength={100}
                    disabled={busy}
                    aria-invalid={!!errors.title}
                  />
                )}
              />
              <FieldError message={errors.title?.message} />
            </div>
            <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1">
                <label htmlFor="product-supplement-type" className={LABEL_CLASS}>
                  Type
                </label>
                <Controller
                  control={control}
                  name="type"
                  render={({ field }) => (
                    <Combobox
                      items={typeOptions}
                      value={field.value || null}
                      onValueChange={(value) => field.onChange(value ?? "")}
                      inputValue={typeQuery}
                      onInputValueChange={setTypeQuery}
                      disabled={busy}
                      autoHighlight
                    >
                      <ComboboxInput
                        id="product-supplement-type"
                        className="h-9 rounded-md border-neutral-200 bg-white"
                        placeholder="Select or type"
                        maxLength={50}
                        disabled={busy}
                        aria-invalid={!!errors.type}
                        onBlur={field.onBlur}
                      />
                      <ComboboxContent>
                        <ComboboxEmpty>No types yet</ComboboxEmpty>
                        <ComboboxList>
                          {(item: string) => (
                            <ComboboxItem key={item} value={item}>
                              {types.includes(item) ? item : `Create "${item}"`}
                            </ComboboxItem>
                          )}
                        </ComboboxList>
                      </ComboboxContent>
                    </Combobox>
                  )}
                />
                <FieldError message={errors.type?.message} />
              </div>
              <div className="w-28 shrink-0">
                <label
                  htmlFor="product-supplement-price"
                  className={LABEL_CLASS}
                >
                  Price (MAD)
                </label>
                <Controller
                  control={control}
                  name="price"
                  render={({ field }) => (
                    <Input
                      {...field}
                      value={Number.isNaN(field.value) ? "" : field.value}
                      onChange={(event) =>
                        field.onChange(
                          event.target.value === ""
                            ? NaN
                            : event.target.valueAsNumber,
                        )
                      }
                      id="product-supplement-price"
                      className={INPUT_CLASS}
                      type="number"
                      min="0"
                      max="9999999999.99"
                      step="0.01"
                      disabled={busy}
                      aria-invalid={!!errors.price}
                    />
                  )}
                />
                <FieldError message={errors.price?.message} />
              </div>
              <div className="flex shrink-0 items-center gap-1 pt-5.5">
                <Button
                  type="submit"
                  className={`${DIALOG_PRIMARY_ACTION_CLASS} px-3`}
                  disabled={busy || !title.trim()}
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
                    onClick={() => {
                      setEditingId(undefined);
                      setError("");
                      resetForm();
                    }}
                  >
                    <X className="size-4" />
                  </Button>
                )}
              </div>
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
              placeholder="Search supplements..."
              aria-label="Search supplements"
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-neutral-700">
              All supplements
            </span>
            <span className="text-neutral-400">
              {supplements.data?.length ?? 0} total
            </span>
          </div>
          <div
            aria-busy={supplements.isFetching}
            className="divide-y divide-neutral-100 overflow-hidden rounded-md border border-neutral-200"
          >
            {supplements.isPending ? (
              <p
                role="status"
                className="p-8 text-center text-xs text-neutral-500"
              >
                Loading supplements...
              </p>
            ) : supplements.isError ? (
              <div role="alert" className="space-y-3 p-6 text-center">
                <p className="text-xs text-red-600">
                  Unable to load supplements.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void supplements.refetch()}
                >
                  Try again
                </Button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center">
                <Puzzle
                  aria-hidden
                  className="mx-auto mb-2 size-6 text-neutral-300"
                />
                <p className="text-sm font-medium text-neutral-700">
                  No supplements found
                </p>
                <p className="mt-1 text-xs text-neutral-400">
                  Add a supplement or try another search.
                </p>
              </div>
            ) : (
              filtered.map((supplement) => (
                <div
                  key={supplement.id}
                  className="flex min-h-12 items-center justify-between gap-3 px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-neutral-800">
                      {supplement.title}
                    </p>
                    <p className="truncate text-xs text-neutral-500">
                      {supplement.type ?? "No type"} ·{" "}
                      {formatPrice(supplement.price)}
                    </p>
                  </div>
                  {deletingId === supplement.id ? (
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
                            deleteMutation.mutate(supplement.id);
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
                        aria-label={`Edit ${supplement.title}`}
                        onClick={() => startEditing(supplement)}
                      >
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 text-neutral-400 hover:bg-red-50 hover:text-red-600"
                        disabled={busy}
                        aria-label={`Delete ${supplement.title}`}
                        onClick={() => {
                          setDeletingId(supplement.id);
                          setEditingId(undefined);
                          setError("");
                          resetForm();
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
            Supplements linked to products cannot be deleted.
          </p>
        </div>
        <div className={DIALOG_FOOTER_CLASS}>
          <Button
            type="button"
            variant="outline"
            className={DIALOG_ACTION_CLASS}
            disabled={busy}
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
