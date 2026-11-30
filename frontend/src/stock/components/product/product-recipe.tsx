import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";
import { Plus, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  FieldError,
  INPUT_CLASS,
  LABEL_CLASS,
} from "@/stock/components/common/form-field";
import { useDebouncedValue } from "@/stock/hooks/use-debounced-value";
import { getIngredients } from "@/stock/service/inventory.service";
import type { ProductFormValues } from "./product-schema";

type ProductRecipeProps = {
  control: Control<ProductFormValues>;
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  disabled: boolean;
};

export function ProductRecipe({
  control,
  register,
  errors,
  disabled,
}: ProductRecipeProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "ingredients",
  });
  const [choosing, setChoosing] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const debouncedSearch = useDebouncedValue(search, 400).trim();
  const ingredients = useQuery({
    queryKey: ["stock", "product-ingredients", debouncedSearch, page],
    queryFn: () => getIngredients({ page, size: 10, search: debouncedSearch }),
    enabled: choosing,
  });

  return (
    <section
      aria-label="Product recipe"
      className="space-y-3 border-t border-neutral-100 pt-4"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium text-neutral-900">Recipe</h3>
          <p className="mt-1 text-xs text-neutral-500">
            Optional ingredients required for one product.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => setChoosing((value) => !value)}
        >
          <Plus className="size-3.5" />
          {choosing ? "Close picker" : "Add ingredient"}
        </Button>
      </div>
      {fields.map((field, index) => (
        <div
          key={field.id}
          className="rounded-md border border-neutral-200 p-3"
        >
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium" title={field.name}>
                {field.name}
              </p>
              <label
                className={`${LABEL_CLASS} mt-1`}
                htmlFor={`recipe-amount-${field.id}`}
              >
                Quantity ({field.unit})
              </label>
            </div>
            <Input
              id={`recipe-amount-${field.id}`}
              type="number"
              min="0"
              step="0.01"
              max="99999999.99"
              className={`${INPUT_CLASS} w-28`}
              aria-invalid={!!errors.ingredients?.[index]?.requiredAmount}
              {...register(`ingredients.${index}.requiredAmount`, {
                valueAsNumber: true,
              })}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Remove ${field.name}`}
              disabled={disabled}
              onClick={() => remove(index)}
            >
              <X className="size-4" />
            </Button>
          </div>
          <FieldError
            message={
              errors.ingredients?.[index]?.requiredAmount?.message ??
              errors.ingredients?.[index]?.ingredientId?.message
            }
          />
        </div>
      ))}
      <FieldError
        message={
          errors.ingredients?.root?.message ?? errors.ingredients?.message
        }
      />
      {choosing && (
        <div className="space-y-2 rounded-md border border-neutral-200 bg-neutral-50 p-3">
          <label className={LABEL_CLASS} htmlFor="product-ingredient-search">
            Find inventory ingredients
          </label>
          <Input
            id="product-ingredient-search"
            className={INPUT_CLASS}
            placeholder="Search ingredients..."
            value={search}
            maxLength={100}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
          />
          {ingredients.isPending ? (
            <p role="status" className="py-2 text-xs text-neutral-500">
              Loading ingredients...
            </p>
          ) : ingredients.isError ? (
            <div role="alert" className="text-xs text-red-600">
              Could not load ingredients.{" "}
              <Button
                type="button"
                variant="link"
                onClick={() => void ingredients.refetch()}
              >
                Retry
              </Button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-neutral-100 rounded-md bg-white">
                {ingredients.data.content.map((ingredient) => {
                  const selected = fields.some(
                    (field) => field.ingredientId === ingredient.id,
                  );
                  return (
                    <li key={ingredient.id}>
                      <button
                        type="button"
                        disabled={
                          disabled || selected || ingredients.isFetching
                        }
                        className="flex w-full items-center justify-between gap-2 px-2 py-2 text-left text-xs hover:bg-orange-50 disabled:opacity-50"
                        onClick={() =>
                          append({
                            ingredientId: ingredient.id,
                            name: ingredient.name,
                            unit: ingredient.unit ?? "",
                            requiredAmount: 1,
                          })
                        }
                      >
                        <span
                          className="min-w-0 truncate"
                          title={ingredient.name}
                        >
                          {ingredient.name}{" "}
                          <span className="text-neutral-500">
                            ({ingredient.unit})
                          </span>
                        </span>
                        <span className="shrink-0">
                          {selected ? "Added" : "Add"}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {!ingredients.data.content.length && (
                <p className="py-2 text-xs text-neutral-500">
                  No ingredients found.
                </p>
              )}
              <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={disabled || page === 0 || ingredients.isFetching}
                  onClick={() => setPage((value) => value - 1)}
                >
                  Previous
                </Button>
                <span>
                  Page {page + 1} of{" "}
                  {Math.max(1, ingredients.data.page.totalPages)}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={
                    disabled ||
                    ingredients.isFetching ||
                    page + 1 >= ingredients.data.page.totalPages
                  }
                  onClick={() => setPage((value) => value + 1)}
                >
                  Next
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
