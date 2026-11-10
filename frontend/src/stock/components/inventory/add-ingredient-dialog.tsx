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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

import { createIngredient } from "@/stock/service/inventoryService";
import {
  categoriesQuery,
  suppliersQuery,
} from "@/stock/queries/inventoryQueries";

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

const UNIT_LABELS: Record<IngredientUnit, string> = {
  kg: "Kilogram (kg)",
  g: "Gram (g)",
  L: "Litre (L)",
  ml: "Millilitre (ml)",
  pcs: "Piece (pcs)",
};

const INPUT_CLASS =
  "h-9 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

const SELECT_CLASS =
  "!h-9 !min-h-9 w-full rounded-md border border-neutral-200 bg-white px-3 py-0 text-sm shadow-none focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

const LABEL_CLASS = "mb-1.5 block text-xs font-medium text-neutral-600";
const ERROR_CLASS = "mt-1 text-xs text-red-600";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return <p className={ERROR_CLASS}>{message}</p>;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Unable to save ingredient. Please try again.";
}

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
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["inventory", "ingredients"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["inventory", "stats"],
        }),
      ]);

      reset(DEFAULT_VALUES);
      setSubmitError("");
      onOpenChange(false);
    },

    onError: (error) => {
      setSubmitError(getErrorMessage(error));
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
    setValue("unit", value as IngredientUnit, {
      shouldValidate: isSubmitted,
      shouldDirty: true,
    });
  };

  const onSubmit = (values: ValidIngredientFormValues) => {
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
      <DialogContent className="flex max-h-[90dvh] w-[calc(100%-24px)] max-w-[440px] flex-col gap-0 overflow-hidden rounded-xl border border-neutral-200 bg-white p-0">
        <DialogHeader className="border-b border-neutral-100 px-5 py-4 text-left">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-orange-100 bg-orange-50 text-[#F54E1E]">
              <PackagePlus className="size-5" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <DialogTitle className="text-base font-semibold tracking-tight text-neutral-900">
                Add ingredient
              </DialogTitle>
              <p className="mt-0.5 text-xs text-neutral-500">
                Add a new ingredient to your inventory.
              </p>
            </div>
          </div>
        </DialogHeader>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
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
                  onValueChange={(value) =>
                    updateSelect("categoryId", value)
                  }
                  disabled={loadingOptions || optionsError}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select category">
                      {selectedCategory?.title}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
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
                  onValueChange={(value) =>
                    updateSelect("supplierId", value)
                  }
                  disabled={loadingOptions || optionsError}
                >
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select supplier">
                      {selectedSupplier?.name}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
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

                <Select value={unit} onValueChange={updateUnit}>
                  <SelectTrigger className={SELECT_CLASS}>
                    <SelectValue placeholder="Select unit">
                      {unit ? UNIT_LABELS[unit as IngredientUnit] : undefined}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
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

          <div className="flex justify-end gap-2 border-t border-neutral-100 px-5 py-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={createMutation.isPending}
              className="h-9 rounded-md px-4 text-xs"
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
              className="h-9 rounded-md bg-[#F54E1E] px-4 text-xs text-white hover:bg-[#E34419]"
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