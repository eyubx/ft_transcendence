import { toast } from "@/app/components/ui/toast";
import { useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, PackagePlus, Plus } from "lucide-react";

import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent } from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

import { createIngredient } from "@/stock/service/inventory.service";
import {
  categoriesQuery,
  suppliersQuery,
} from "@/stock/queries/inventory-queries";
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

import { UNIT_LABELS } from "@/stock/constants/unit";
import { getApiErrorMessage, getApiFieldErrors } from "@/stock/utils/api-error";
import { invalidateStockQueries } from "@/stock/utils/invalidate-stock-queries";

import {
  ingredientSchema,
  INGREDIENT_UNITS,
  type IngredientFormValues,
  type ValidIngredientFormValues,
} from "@/stock/schemas/ingredient.schema";

import type {
  CreateIngredientPayload,
  IngredientUnit,
} from "@/stock/types/inventory";

type AddIngredientDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DEFAULT_VALUES: IngredientFormValues = {
  name: "",
  categoryId: "",
  supplierId: "",
  quantity: 0,
  minimumStock: 0,
  price: 0,
  unit: "",
  expirationDate: "",
};

export function AddIngredientDialog({
  open,
  onOpenChange,
}: AddIngredientDialogProps) {
  const queryClient = useQueryClient();
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    control,
    setValue,
    setError,
    reset,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm<
    IngredientFormValues,
    unknown,
    ValidIngredientFormValues
  >({
    resolver: zodResolver(ingredientSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const categoryId = useWatch({ control, name: "categoryId" });
  const supplierId = useWatch({ control, name: "supplierId" });
  const unit = useWatch({ control, name: "unit" });

  const {
    data: categories = [],
    isLoading: loadingCategories,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    ...categoriesQuery(),
    enabled: open,
    retry: false,
  });

  const {
    data: suppliers = [],
    isLoading: loadingSuppliers,
    isError: suppliersError,
    refetch: refetchSuppliers,
  } = useQuery({
    ...suppliersQuery(),
    enabled: open,
    retry: false,
  });

  const loadingOptions = loadingCategories || loadingSuppliers;
  const optionsError = categoriesError || suppliersError;

  const selectedCategory = categories.find(
    (category) => String(category.id) === categoryId,
  );

  const selectedSupplier = suppliers.find(
    (supplier) => String(supplier.id) === supplierId,
  );

  const createMutation = useMutation({
    mutationFn: createIngredient,

    onSuccess: async () => {
      toast.add({ title: "Ingredient created", type: "success" });
      await invalidateStockQueries(queryClient);

      reset(DEFAULT_VALUES);
      setSubmitError("");
      onOpenChange(false);
    },

    onError: (error) => {
      // Show the backend's per-field messages (e.g. "Name is required")
      // next to the inputs instead of only a generic banner.
      const fieldErrors = getApiFieldErrors(error);

      for (const [field, message] of Object.entries(fieldErrors)) {
        setError(field as keyof IngredientFormValues, {
          type: "server",
          message,
        });
      }

      setSubmitError(
        getApiErrorMessage(
          error,
          "Unable to save ingredient. Please try again.",
        ),
      );
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (createMutation.isPending) return;

    if (!nextOpen) {
      reset(DEFAULT_VALUES);
      setSubmitError("");
    }

    onOpenChange(nextOpen);
  };

  const updateSelect = (
    field: "categoryId" | "supplierId",
    value: string,
  ) => {
    setValue(field, value, {
      shouldValidate: isSubmitted,
      shouldDirty: true,
    });
  };

  const updateUnit = (value: string) => {
    setValue("unit", value, {
      shouldValidate: isSubmitted,
      shouldDirty: true,
    });
  };

  const onSubmit = (values: ValidIngredientFormValues) => {
    if (createMutation.isPending) return;

    setSubmitError("");

    const payload: CreateIngredientPayload = {
      name: values.name.trim(),
      categoryId: Number(values.categoryId),
      supplierId: Number(values.supplierId),
      quantity: values.quantity,
      minimumStock: values.minimumStock,
      price: values.price,
      unit: values.unit,
      expirationDate: values.expirationDate,
    };

    createMutation.mutate(payload);
  };

  const retryOptions = () => {
    if (categoriesError) {
      void refetchCategories();
    }

    if (suppliersError) {
      void refetchSuppliers();
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={!createMutation.isPending}
        className={DIALOG_CONTENT_CLASS}
      >
        <StockDialogHeader
          icon={PackagePlus}
          title="Add ingredient"
          description="Add a new ingredient to your inventory."
        />

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className={DIALOG_BODY_CLASS}>
            <div>
              <label htmlFor="ingredient-name" className={LABEL_CLASS}>
                Ingredient name
              </label>

              <Input
                id="ingredient-name"
                placeholder="e.g. Fresh tomatoes"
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
                    if (value) updateSelect("categoryId", value);
                  }}
                  disabled={loadingOptions || optionsError}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select category">
                      {selectedCategory?.title}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-md">
                    {categories.map((category) => (
                      <SelectItem
                        key={category.id}
                        value={String(category.id)}
                      >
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
                    if (value) updateSelect("supplierId", value);
                  }}
                  disabled={loadingOptions || optionsError}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select supplier">
                      {selectedSupplier?.name}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-md">
                    {suppliers.map((supplier) => (
                      <SelectItem
                        key={supplier.id}
                        value={String(supplier.id)}
                      >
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
                <label htmlFor="ingredient-quantity" className={LABEL_CLASS}>
                  Initial quantity
                </label>

                <Input
                  id="ingredient-quantity"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  className={INPUT_CLASS}
                  {...register("quantity", { valueAsNumber: true })}
                />

                <FieldError message={errors.quantity?.message} />
              </div>

              <div>
                <label htmlFor="ingredient-minimum" className={LABEL_CLASS}>
                  Minimum stock
                </label>

                <Input
                  id="ingredient-minimum"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  className={INPUT_CLASS}
                  {...register("minimumStock", { valueAsNumber: true })}
                />

                <FieldError message={errors.minimumStock?.message} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ingredient-price" className={LABEL_CLASS}>
                  Unit price (MAD)
                </label>

                <Input
                  id="ingredient-price"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0.00"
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
                    if (value) updateUnit(value);
                  }}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select unit">
                      {unit ? UNIT_LABELS[unit as IngredientUnit] : undefined}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent className="rounded-md">
                    {INGREDIENT_UNITS.map((item) => (
                      <SelectItem key={item} value={item}>
                        {UNIT_LABELS[item]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <FieldError message={errors.unit?.message} />
              </div>
            </div>

            <div>
              <label htmlFor="ingredient-expiration" className={LABEL_CLASS}>
                Expiration date
              </label>

              <Input
                id="ingredient-expiration"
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

            {submitError && (
              <p role="alert" className="text-xs text-red-600">
                {submitError}
              </p>
            )}
          </div>

          <div className={DIALOG_FOOTER_CLASS}>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={createMutation.isPending}
              className={DIALOG_ACTION_CLASS}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={
                createMutation.isPending ||
                loadingOptions ||
                optionsError
              }
              className={DIALOG_PRIMARY_ACTION_CLASS}
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 size-3.5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Plus className="mr-1.5 size-3.5" />
                  Add ingredient
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
