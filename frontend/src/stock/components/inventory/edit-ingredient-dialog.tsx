import { toast } from "@/app/components/ui/toast";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil } from "lucide-react";

import { Dialog, DialogContent } from "@/app/components/ui/dialog";

import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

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
  SELECT_CLASS,
} from "@/stock/components/common/form-field";

import {
  categoriesQuery,
  suppliersQuery,
} from "@/stock/queries/inventory-queries";

import { updateIngredient } from "@/stock/service/inventory.service";
import { UNIT_LABELS } from "@/stock/constants/unit";
import { getApiErrorMessage, getApiFieldErrors } from "@/stock/utils/api-error";
import { invalidateStockQueries } from "@/stock/utils/invalidate-stock-queries";

import { INGREDIENT_UNITS } from "@/stock/schemas/ingredient.schema";
import {
  ingredientUpdateSchema,
  type IngredientUpdateFormValues,
  type ValidIngredientUpdateFormValues,
} from "@/stock/schemas/ingredient-update.schema";

import type {
  Ingredient,
  IngredientUnit,
  UpdateIngredientPayload,
} from "@/stock/types/inventory";

type EditIngredientDialogProps = {
  open: boolean;
  ingredient: Ingredient;
  onOpenChange: (open: boolean) => void;
};

export function EditIngredientDialog({
  open,
  ingredient,
  onOpenChange,
}: EditIngredientDialogProps) {
  const queryClient = useQueryClient();

  const {
    data: categories = [],
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    ...categoriesQuery(),
    enabled: open,
    retry: false,
  });

  const {
    data: suppliers = [],
    isLoading: suppliersLoading,
    isError: suppliersError,
    refetch: refetchSuppliers,
  } = useQuery({
    ...suppliersQuery(),
    enabled: open,
    retry: false,
  });

  const form = useForm<
    IngredientUpdateFormValues,
    unknown,
    ValidIngredientUpdateFormValues
  >({
    resolver: zodResolver(ingredientUpdateSchema),
    defaultValues: {
      name: ingredient.name,
      categoryId: "",
      supplierId: "",
      quantity: ingredient.quantity ?? 0,
      minimumStock: ingredient.minimumStock ?? 0,
      price: ingredient.price ?? 0,
      unit: ingredient.unit ?? "kg",
      expirationDate: ingredient.expirationDate?.slice(0, 10) ?? "",
    },
  });

  const {
    control,
    register,
    handleSubmit,
    reset,
    getValues,
    setValue,
    setError,
    formState: { errors },
  } = form;

  const categoryId = useWatch({ control, name: "categoryId" });
  const supplierId = useWatch({ control, name: "supplierId" });
  const unit = useWatch({ control, name: "unit" });

  useEffect(() => {
    if (!open) return;

    reset({
      name: ingredient.name,
      categoryId: "",
      supplierId: "",
      quantity: ingredient.quantity ?? 0,
      minimumStock: ingredient.minimumStock ?? 0,
      price: ingredient.price ?? 0,
      unit: ingredient.unit ?? "kg",
      expirationDate: ingredient.expirationDate?.slice(0, 10) ?? "",
    });
  }, [open, ingredient, reset]);

  useEffect(() => {
    if (!open) return;

    const resolvedCategoryId = categories.find(
      (category) => category.title === ingredient.category,
    )?.id;

    const resolvedSupplierId = suppliers.find(
      (supplier) => supplier.name === ingredient.supplier,
    )?.id;

    if (resolvedCategoryId !== undefined && getValues("categoryId") === "") {
      setValue("categoryId", String(resolvedCategoryId));
    }

    if (resolvedSupplierId !== undefined && getValues("supplierId") === "") {
      setValue("supplierId", String(resolvedSupplierId));
    }
  }, [
    open,
    ingredient.category,
    ingredient.supplier,
    categories,
    suppliers,
    getValues,
    setValue,
  ]);

  const mutation = useMutation({
    mutationFn: (payload: UpdateIngredientPayload) =>
      updateIngredient(ingredient.id, payload),
    onSuccess: async () => {
      toast.add({ title: "Ingredient updated", type: "success" });
      await invalidateStockQueries(queryClient);
      onOpenChange(false);
    },
    onError: (error) => {
      // Backend validation (or a 409 conflict) arrives per field: attach it to
      // the matching input instead of only showing the generic message.
      for (const [field, message] of Object.entries(getApiFieldErrors(error))) {
        setError(field as keyof IngredientUpdateFormValues, {
          type: "server",
          message,
        });
      }
    },
  });

  const optionsLoading = categoriesLoading || suppliersLoading;
  const optionsError = categoriesError || suppliersError;

  const selectedCategory = categories.find(
    (category) => String(category.id) === categoryId,
  );
  const selectedSupplier = suppliers.find(
    (supplier) => String(supplier.id) === supplierId,
  );

  const handleOpenChange = (nextOpen: boolean) => {
    if (mutation.isPending) return;

    if (!nextOpen) {
      mutation.reset();
    }

    onOpenChange(nextOpen);
  };

  const retryOptions = () => {
    if (categoriesError) {
      void refetchCategories();
    }

    if (suppliersError) {
      void refetchSuppliers();
    }
  };

  const onSubmit = (values: ValidIngredientUpdateFormValues) => {
    if (mutation.isPending) return;

    mutation.mutate({
      name: values.name.trim(),
      categoryId: Number(values.categoryId),
      supplierId: Number(values.supplierId),
      quantity: values.quantity,
      minimumStock: values.minimumStock,
      price: values.price,
      unit: values.unit,
      expirationDate: values.expirationDate,
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={!mutation.isPending}
        className={DIALOG_CONTENT_CLASS}
      >
        <StockDialogHeader
          icon={Pencil}
          title="Edit ingredient"
          description="Update details and stock levels."
        />

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className={DIALOG_BODY_CLASS}>
            <div>
              <label htmlFor="edit-ingredient-name" className={LABEL_CLASS}>
                Ingredient name
              </label>

              <Input
                id="edit-ingredient-name"
                placeholder="Enter ingredient name"
                maxLength={120}
                className={INPUT_CLASS}
                {...register("name")}
              />

              <FieldError message={errors.name?.message} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0">
                <label className={LABEL_CLASS}>Category</label>

                <Select
                  value={categoryId}
                  onValueChange={(value) => {
                    if (!value) return;

                    setValue("categoryId", value, { shouldValidate: true });
                  }}
                  disabled={optionsLoading}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select category">
                      {selectedCategory?.title}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-md">
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={String(category.id)}>
                        {category.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <FieldError message={errors.categoryId?.message} />
              </div>

              <div className="min-w-0">
                <label className={LABEL_CLASS}>Supplier</label>

                <Select
                  value={supplierId}
                  onValueChange={(value) => {
                    if (!value) return;

                    setValue("supplierId", value, { shouldValidate: true });
                  }}
                  disabled={optionsLoading}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select supplier">
                      {selectedSupplier?.name}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-md">
                    {suppliers.map((supplier) => (
                      <SelectItem key={supplier.id} value={String(supplier.id)}>
                        {supplier.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <FieldError message={errors.supplierId?.message} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="edit-ingredient-quantity"
                  className={LABEL_CLASS}
                >
                  Current quantity
                </label>

                <Input
                  id="edit-ingredient-quantity"
                  type="number"
                  min="0"
                  step="any"
                  className={INPUT_CLASS}
                  {...register("quantity", { valueAsNumber: true })}
                />

                <FieldError message={errors.quantity?.message} />
              </div>

              <div>
                <label
                  htmlFor="edit-ingredient-minimum"
                  className={LABEL_CLASS}
                >
                  Minimum stock
                </label>

                <Input
                  id="edit-ingredient-minimum"
                  type="number"
                  min="0"
                  step="any"
                  className={INPUT_CLASS}
                  {...register("minimumStock", { valueAsNumber: true })}
                />

                <FieldError message={errors.minimumStock?.message} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="edit-ingredient-price" className={LABEL_CLASS}>
                  Unit price (MAD)
                </label>

                <Input
                  id="edit-ingredient-price"
                  type="number"
                  min="0"
                  step="any"
                  className={INPUT_CLASS}
                  {...register("price", { valueAsNumber: true })}
                />

                <FieldError message={errors.price?.message} />
              </div>

              <div className="min-w-0">
                <label className={LABEL_CLASS}>Unit</label>

                <Select
                  value={unit}
                  onValueChange={(value) => {
                    if (!value) return;

                    setValue("unit", value, { shouldValidate: true });
                  }}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select unit">
                      {unit ? UNIT_LABELS[unit as IngredientUnit] : undefined}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-md">
                    {INGREDIENT_UNITS.map((ingredientUnit) => (
                      <SelectItem key={ingredientUnit} value={ingredientUnit}>
                        {UNIT_LABELS[ingredientUnit]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <FieldError message={errors.unit?.message} />
              </div>
            </div>

            <div>
              <label
                htmlFor="edit-ingredient-expiration"
                className={LABEL_CLASS}
              >
                Expiration date
              </label>

              <Input
                id="edit-ingredient-expiration"
                type="date"
                className={INPUT_CLASS}
                {...register("expirationDate")}
              />

              <FieldError message={errors.expirationDate?.message} />
            </div>

            {optionsError && (
              <div className="flex items-center justify-between gap-3">
                <p role="alert" className="text-xs text-red-600">
                  Unable to load categories or suppliers.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={retryOptions}
                  className="h-8 shrink-0 rounded-md px-3 text-xs"
                >
                  Retry
                </Button>
              </div>
            )}

            {mutation.isError && (
              <p role="alert" className="text-xs text-red-600">
                {getApiErrorMessage(
                  mutation.error,
                  "Failed to update ingredient. Please try again.",
                )}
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
              type="submit"
              disabled={mutation.isPending || optionsLoading}
              className={DIALOG_PRIMARY_ACTION_CLASS}
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="mr-2 size-3.5 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
