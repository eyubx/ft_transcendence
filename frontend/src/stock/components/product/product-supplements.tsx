import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Controller,
  useFieldArray,
  type Control,
  type FieldErrors,
} from "react-hook-form";
import { Plus, X } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  FieldError,
  INPUT_CLASS,
  LABEL_CLASS,
} from "@/stock/components/common/form-field";
import { formatPrice } from "@/stock/utils/formatters";
import { productSupplementOptionsQuery } from "./product-api";
import type { ProductFormValues } from "./product-schema";

type ProductSupplementsProps = {
  control: Control<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
  disabled: boolean;
};

export function ProductSupplements({
  control,
  errors,
  disabled,
}: ProductSupplementsProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "supplements",
  });
  const [choosing, setChoosing] = useState(false);
  const [search, setSearch] = useState("");
  const options = useQuery({
    ...productSupplementOptionsQuery,
    enabled: choosing,
  });
  const searchTerm = search.trim().toLowerCase();
  const filtered = (options.data ?? []).filter((option) =>
    `${option.title} ${option.type ?? ""}`.toLowerCase().includes(searchTerm),
  );

  return (
    <section
      aria-label="Product supplements"
      className="space-y-3 border-t border-neutral-100 pt-4"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-medium text-neutral-900">
            Available supplements
          </h3>
          <p className="mt-1 text-xs text-neutral-500">
            Choose extras for this product and set their prices. Use 0 for free.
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
          {choosing ? "Close picker" : "Add supplement"}
        </Button>
      </div>
      {fields.map((supplement, index) => (
        <div
          key={supplement.id}
          className="rounded-md border border-neutral-200 p-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p
                className="truncate text-sm font-medium"
                title={supplement.title}
              >
                {supplement.title}
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                {supplement.type && `${supplement.type} · `}Default:{" "}
                {formatPrice(supplement.basePrice)} MAD
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              aria-label={`Remove ${supplement.title}`}
              onClick={() => remove(index)}
            >
              <X className="size-4" />
            </Button>
          </div>
          <label
            className={`${LABEL_CLASS} mt-3`}
            htmlFor={`supplement-price-${supplement.id}`}
          >
            Price for this product (MAD)
          </label>
          <Controller
            control={control}
            name={`supplements.${index}.price`}
            render={({ field }) => (
              <Input
                {...field}
                value={Number.isNaN(field.value) ? "" : field.value}
                onChange={(event) =>
                  field.onChange(
                    event.target.value === ""
                      ? Number.NaN
                      : Number(event.target.value),
                  )
                }
                id={`supplement-price-${supplement.id}`}
                type="number"
                min="0"
                step="0.01"
                max="9999999999.99"
                className={INPUT_CLASS}
                disabled={disabled}
                aria-invalid={!!errors.supplements?.[index]?.price}
              />
            )}
          />
          <FieldError
            message={
              errors.supplements?.[index]?.price?.message ??
              errors.supplements?.[index]?.supplementId?.message
            }
          />
        </div>
      ))}
      <FieldError
        message={
          errors.supplements?.root?.message ?? errors.supplements?.message
        }
      />
      {choosing && (
        <div className="space-y-2 rounded-md border border-neutral-200 bg-neutral-50 p-3">
          <label className={LABEL_CLASS} htmlFor="product-supplement-search">
            Find supplements
          </label>
          <Input
            id="product-supplement-search"
            className={INPUT_CLASS}
            placeholder="Search by name or type..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={disabled}
          />
          {options.isPending ? (
            <p role="status" className="py-2 text-xs text-neutral-500">
              Loading supplements...
            </p>
          ) : options.isError ? (
            <div role="alert" className="text-xs text-red-600">
              Could not load supplements.{" "}
              <Button
                type="button"
                variant="link"
                onClick={() => void options.refetch()}
              >
                Retry
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <p className="py-2 text-xs text-neutral-500">
              No supplements found.
            </p>
          ) : (
            <ul className="max-h-56 divide-y divide-neutral-100 overflow-y-auto rounded-md bg-white">
              {filtered.map((option) => {
                const selected = fields.some(
                  (supplement) => supplement.supplementId === option.id,
                );
                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      disabled={disabled || selected}
                      className="flex w-full items-center justify-between gap-2 px-2 py-2 text-left text-xs hover:bg-orange-50 disabled:opacity-50"
                      onClick={() =>
                        append({
                          supplementId: option.id,
                          title: option.title,
                          type: option.type,
                          basePrice: option.price ?? 0,
                          price: option.price ?? 0,
                        })
                      }
                    >
                      <span
                        className="min-w-0 truncate"
                        title={`${option.title}${option.type ? ` (${option.type})` : ""}`}
                      >
                        {option.title}
                        {option.type && (
                          <span className="ml-1 text-neutral-500">
                            ({option.type})
                          </span>
                        )}
                      </span>
                      <span className="shrink-0">
                        {selected
                          ? "Added"
                          : `${formatPrice(option.price ?? 0)} MAD · Add`}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
