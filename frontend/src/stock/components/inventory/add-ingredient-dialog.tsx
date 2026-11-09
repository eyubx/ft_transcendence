
import { useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  CalendarDays,
  Loader2,
  Plus,
} from "lucide-react";

import { Button } from "@/app/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/app/components/ui/form";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

import {
  createIngredient,
  getCategories,
  getSuppliers,
} from "@/stock/service/inventoryService";

import {
  ingredientSchema,
  INGREDIENT_UNITS,
  type IngredientFormValues,
  type ValidIngredientFormValues,
} from "@/stock/schemas/ingredient.schema";

import type { CreateIngredientPayload } from "@/stock/types/inventory";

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

const UNIT_LABELS: Record<
  (typeof INGREDIENT_UNITS)[number],
  string
> = {
  kg: "Kilogram (kg)",
  g: "Gram (g)",
  L: "Litre (L)",
  ml: "Millilitre (ml)",
  pcs: "Piece (pcs)",
};

const CONTROL_CLASS =
  "h-10 w-full rounded-lg border-neutral-200 bg-white px-3 text-sm text-neutral-900 shadow-none transition-colors placeholder:text-neutral-400 hover:border-neutral-300 focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:opacity-60";

const LABEL_CLASS =
  "text-[13px] font-medium leading-5 text-neutral-700";

function NumberInput({
  value,
  onChange,
  placeholder = "0",
}: {
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
}) {
  return (
    <Input
      type="number"
      min={0}
      step="any"
      value={Number.isNaN(value) ? "" : value}
      placeholder={placeholder}
      className={CONTROL_CLASS}
      onChange={(event) => {
        const rawValue = event.target.value;

        onChange(
          rawValue === "" ? Number.NaN : Number(rawValue)
        );
      }}
    />
  );
}

export function AddIngredientDialog({
  open,
  onOpenChange,
}: AddIngredientDialogProps) {
  const queryClient = useQueryClient();

  const [submitError, setSubmitError] = useState("");

  const form = useForm<
    IngredientFormValues,
    unknown,
    ValidIngredientFormValues
  >({
    resolver: zodResolver(ingredientSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  // Categories
  const {
    data: categories = [],
    isLoading: loadingCategories,
    isError: categoriesError,
  } = useQuery({
    queryKey: ["inventory", "categories"],
    queryFn: getCategories,
    enabled: open,
  });

  // Suppliers
  const {
    data: suppliers = [],
    isLoading: loadingSuppliers,
    isError: suppliersError,
  } = useQuery({
    queryKey: ["inventory", "suppliers"],
    queryFn: getSuppliers,
    enabled: open,
  });

  const loadingOptions =
    loadingCategories || loadingSuppliers;

  const optionsError =
    categoriesError || suppliersError;

  // Create ingredient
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

      form.reset(DEFAULT_VALUES);
      setSubmitError("");
      onOpenChange(false);
    },

    onError: () => {
      setSubmitError(
        "Unable to save the ingredient. Please try again."
      );
    },
  });

  // Dialog close
  const handleOpenChange = (nextOpen: boolean) => {
    if (createMutation.isPending) return;

    if (!nextOpen) {
      form.reset(DEFAULT_VALUES);
      setSubmitError("");
    }

    onOpenChange(nextOpen);
  };

  // Submit validated values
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

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="
          flex w-[calc(100%-32px)] max-w-[560px]
          max-h-[calc(100dvh-32px)]
          flex-col gap-0 overflow-hidden
          rounded-xl border border-neutral-200
          bg-white p-0
          shadow-[0_20px_60px_-20px_rgba(0,0,0,0.18)]
        "
      >
        {/* Header */}
        <DialogHeader className="shrink-0 border-b border-neutral-100 px-6 py-5 text-left">
          <DialogTitle className="text-[17px] font-semibold tracking-tight text-neutral-900">
            Add ingredient
          </DialogTitle>

          <DialogDescription className="mt-1 text-[13px] leading-5 text-neutral-500">
            Add a new item to your inventory and define its stock levels.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            {/* Scrollable body */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">

              {/* Ingredient name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className={LABEL_CLASS}>
                      Ingredient name
                    </FormLabel>

                    <FormControl>
                      <Input
                        {...field}
                        maxLength={120}
                        placeholder="e.g. Fresh tomatoes"
                        className={CONTROL_CLASS}
                        aria-invalid={fieldState.invalid}
                      />
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category and supplier */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <FormField
                  control={form.control}
                  name="categoryId"
                  render={({ field, fieldState }) => {
                    const selectedCategory = categories.find(
                      (category) =>
                        String(category.id) === field.value
                    );

                    return (
                      <FormItem className="min-w-0 space-y-2">
                        <FormLabel className={LABEL_CLASS}>
                          Category
                        </FormLabel>

                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={loadingOptions || optionsError}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={CONTROL_CLASS}
                              aria-invalid={fieldState.invalid}
                            >
                              <SelectValue placeholder="Select category">
                                {selectedCategory?.title}
                              </SelectValue>
                            </SelectTrigger>
                          </FormControl>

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

                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                <FormField
                  control={form.control}
                  name="supplierId"
                  render={({ field, fieldState }) => {
                    const selectedSupplier = suppliers.find(
                      (supplier) =>
                        String(supplier.id) === field.value
                    );

                    return (
                      <FormItem className="min-w-0 space-y-2">
                        <FormLabel className={LABEL_CLASS}>
                          Supplier
                        </FormLabel>

                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={loadingOptions || optionsError}
                        >
                          <FormControl>
                            <SelectTrigger
                              className={CONTROL_CLASS}
                              aria-invalid={fieldState.invalid}
                            >
                              <SelectValue placeholder="Select supplier">
                                {selectedSupplier?.name}
                              </SelectValue>
                            </SelectTrigger>
                          </FormControl>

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

                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

              </div>

              {/* Stock information */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={LABEL_CLASS}>
                        Initial quantity
                      </FormLabel>

                      <FormControl>
                        <NumberInput
                          value={field.value}
                          onChange={field.onChange}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="minimumStock"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={LABEL_CLASS}>
                        Minimum stock
                      </FormLabel>

                      <FormControl>
                        <NumberInput
                          value={field.value}
                          onChange={field.onChange}
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className={LABEL_CLASS}>
                        Unit price
                        <span className="ml-1 font-normal text-neutral-400">
                          (MAD)
                        </span>
                      </FormLabel>

                      <FormControl>
                        <NumberInput
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="0.00"
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Unit */}
                <FormField
                  control={form.control}
                  name="unit"
                  render={({ field, fieldState }) => (
                    <FormItem className="min-w-0 space-y-2">
                      <FormLabel className={LABEL_CLASS}>
                        Unit
                      </FormLabel>

                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <FormControl>
                          <SelectTrigger
                            className={CONTROL_CLASS}
                            aria-invalid={fieldState.invalid}
                          >
                            <SelectValue placeholder="Select unit">
                              {field.value
                                ? UNIT_LABELS[
                                    field.value as keyof typeof UNIT_LABELS
                                  ]
                                : undefined}
                            </SelectValue>
                          </SelectTrigger>
                        </FormControl>

                        <SelectContent>
                          {INGREDIENT_UNITS.map((unit) => (
                            <SelectItem key={unit} value={unit}>
                              {UNIT_LABELS[unit]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <FormMessage />
                    </FormItem>
                  )}
                />

              </div>

              {/* Expiration date */}
              <FormField
                control={form.control}
                name="expirationDate"
                render={({ field, fieldState }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className={LABEL_CLASS}>
                      Expiration date
                    </FormLabel>

                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          type="date"
                          className={`${CONTROL_CLASS} pr-10`}
                          aria-invalid={fieldState.invalid}
                        />

                        <CalendarDays
                          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-neutral-400"
                          aria-hidden="true"
                        />
                      </div>
                    </FormControl>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Errors */}
              {optionsError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-700"
                >
                  Categories or suppliers could not be loaded. Please try again.
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-700"
                >
                  {submitError}
                </div>
              )}

            </div>

            {/* Footer */}
            <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-neutral-100 bg-white px-6 py-4">

              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={createMutation.isPending}
                className="
                  h-10 w-full rounded-lg
                  border-neutral-200 bg-white
                  px-4 text-sm font-medium text-neutral-700
                  shadow-none transition-colors
                  hover:border-neutral-300 hover:bg-neutral-50
                "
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
                className="
                  h-10 w-full rounded-lg
                  bg-[#F54E1E] px-4
                  text-sm font-medium text-white
                  shadow-none transition-colors
                  hover:bg-[#E34419]
                  focus-visible:ring-2
                  focus-visible:ring-[#F54E1E]/30
                  focus-visible:ring-offset-2
                "
              >
                {createMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Plus className="mr-1.5 size-4" />
                    Add ingredient
                  </>
                )}
              </Button>

            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
