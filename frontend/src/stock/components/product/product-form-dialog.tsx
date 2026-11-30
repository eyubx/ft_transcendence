import { toast } from "@/app/components/ui/toast";
import { useEffect, useState } from "react";
import { Controller, useForm, type Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Loader2, Package } from "lucide-react";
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
import { getApiErrorMessage } from "@/stock/utils/api-error";
import {
  productApi,
  productCategoriesQuery,
  productsKey,
  type Product,
} from "./product-api";
import { ProductRecipe } from "./product-recipe";
import { ProductSupplements } from "./product-supplements";
import { productSchema, type ProductFormValues } from "./product-schema";

export function ProductFormDialog({
  productId,
  onClose,
  onSaved,
}: {
  productId?: number;
  onClose: () => void;
  onSaved: () => void;
}) {
  const detail = useQuery({
    queryKey: [...productsKey, "detail", productId],
    queryFn: () => productApi.get(productId!),
    enabled: productId !== undefined,
    staleTime: 0,
  });
  if (productId === undefined || detail.isSuccess) {
    return (
      <ProductForm
        key={productId ?? "new"}
        product={detail.data}
        onClose={onClose}
        onSaved={onSaved}
      />
    );
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className={DIALOG_CONTENT_CLASS}>
        <StockDialogHeader
          icon={Package}
          title="Edit product"
          description="Update product details and recipe."
        />
        <div className={DIALOG_BODY_CLASS}>
          {detail.isPending ? (
            <p role="status">Loading product...</p>
          ) : (
            <div role="alert">
              <p className="text-sm text-red-600">
                {getApiErrorMessage(detail.error, "Unable to load product.")}
              </p>
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => void detail.refetch()}
              >
                Retry
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProductForm({
  product,
  onClose,
  onSaved,
}: {
  product?: Product;
  onClose: () => void;
  onSaved: () => void;
}) {
  const queryClient = useQueryClient();
  const categories = useQuery(productCategoriesQuery);
  const [image, setImage] = useState<File>();
  const [preview, setPreview] = useState<string>();
  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview);
    },
    [preview],
  );
  const {
    register,
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: product?.title ?? "",
      description: product?.description ?? "",
      price: product?.price ?? 0,
      categoryId: product?.category.id ?? 0,
      ingredients: product?.ingredients ?? [],
      supplements: product?.supplements ?? [],
    },
  });
  const mutation = useMutation({
    mutationFn: (values: ProductFormValues) =>
      productApi.save(
        {
          ...values,
          ingredients: values.ingredients.map(
            ({ ingredientId, requiredAmount }) => ({
              ingredientId,
              requiredAmount,
            }),
          ),
          supplements: values.supplements.map(({ supplementId, price }) => ({
            supplementId,
            price,
          })),
        },
        image,
        product?.id,
      ),
    onSuccess: () => {
      toast.add({ title: product ? "Product updated" : "Product created", type: "success" });
      void queryClient.invalidateQueries({ queryKey: productsKey });
      onSaved();
    },
    onError: (error) => {
      if (
        isAxiosError<Record<string, string>>(error) &&
        error.response?.status === 400
      ) {
        const fields = error.response.data;
        if (
          fields &&
          typeof fields === "object" &&
          !Array.isArray(fields) &&
          Object.keys(fields).length &&
          Object.values(fields).every((value) => typeof value === "string") &&
          !("error" in fields)
        ) {
          for (const [name, message] of Object.entries(fields)) {
            if (name === "image") setError("root.image", { message });
            else if (
              /^(title|description|price|categoryId|ingredients|supplements)(\[|\.|$)/.test(
                name,
              )
            ) {
              setError(
                name.replace(/\[(\d+)\]/g, ".$1") as Path<ProductFormValues>,
                { message },
              );
            } else setError("root.server", { message });
          }
          return;
        }
      }
      setError("root.server", {
        message: getApiErrorMessage(
          error,
          "Unable to save product. Try again.",
        ),
      });
    },
  });
  const disabled = mutation.isPending;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !disabled) onClose();
      }}
    >
      <DialogContent
        className={`${DIALOG_CONTENT_CLASS} sm:max-w-[560px]`}
        showCloseButton={!disabled}
      >
        <StockDialogHeader
          icon={Package}
          title={product ? "Edit product" : "Add product"}
          description="Set product details, recipe, and available supplements."
        />
        <form
          noValidate
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={handleSubmit((values) => {
            if (!disabled) {
              clearErrors();
              mutation.mutate(values);
            }
          })}
        >
          <div className={DIALOG_BODY_CLASS}>
            <fieldset disabled={disabled} className="space-y-4">
              <div>
                <label className={LABEL_CLASS} htmlFor="product-title">
                  Title
                </label>
                <Input
                  id="product-title"
                  className={INPUT_CLASS}
                  maxLength={255}
                  aria-invalid={!!errors.title}
                  {...register("title")}
                />
                <FieldError message={errors.title?.message} />
              </div>
              <div>
                <label className={LABEL_CLASS} htmlFor="product-description">
                  Description
                </label>
                <textarea
                  id="product-description"
                  className={`${INPUT_CLASS} h-20 py-2`}
                  maxLength={255}
                  aria-invalid={!!errors.description}
                  {...register("description")}
                />
                <FieldError message={errors.description?.message} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={LABEL_CLASS} htmlFor="product-price">
                    Price (MAD)
                  </label>
                  <Input
                    id="product-price"
                    className={INPUT_CLASS}
                    type="number"
                    min="0"
                    max="9999999999.99"
                    step="0.01"
                    aria-invalid={!!errors.price}
                    {...register("price", { valueAsNumber: true })}
                  />
                  <FieldError message={errors.price?.message} />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="product-category">
                    Category
                  </label>
                  <Controller
                    control={control}
                    name="categoryId"
                    render={({ field }) => (
                      <Select
                        value={field.value ? String(field.value) : null}
                        onValueChange={(value) =>
                          field.onChange(value ? Number(value) : 0)
                        }
                        disabled={
                          disabled || categories.isPending || categories.isError
                        }
                      >
                        <SelectTrigger
                          id="product-category"
                          className={SELECT_CLASS}
                          aria-invalid={!!errors.categoryId}
                          ref={field.ref}
                          onBlur={field.onBlur}
                        >
                          <SelectValue placeholder="Choose a category">
                            {categories.data?.find(
                              (category) => category.id === field.value,
                            )?.title ??
                              product?.category.title ??
                              "Choose a category"}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {categories.data?.map((category) => (
                            <SelectItem
                              key={category.id}
                              value={String(category.id)}
                            >
                              {category.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={errors.categoryId?.message} />
                </div>
              </div>
              {categories.isError && (
                <div role="alert" className="text-xs text-red-600">
                  Could not load categories.{" "}
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => void categories.refetch()}
                  >
                    Retry
                  </Button>
                </div>
              )}
              {categories.isSuccess && categories.data.length === 0 && (
                <p className="text-xs text-neutral-500">
                  No product categories are available. Use the Categories button
                  on the Products page to add one.
                </p>
              )}
              <div>
                <label className={LABEL_CLASS} htmlFor="product-image">
                  Image (optional)
                </label>
                {(preview || product?.image) && (
                  <img
                    src={preview ?? product?.image ?? undefined}
                    alt="Product preview"
                    className="mb-2 size-20 rounded-md border border-neutral-200 object-cover"
                  />
                )}
                <Input
                  id="product-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className={INPUT_CLASS}
                  aria-invalid={!!errors.root?.image}
                  onChange={(event) => {
                    clearErrors("root.image");
                    const selected = event.target.files?.[0];
                    setImage(undefined);
                    setPreview(undefined);
                    if (!selected) return;
                    if (
                      !["image/jpeg", "image/png", "image/webp"].includes(
                        selected.type,
                      ) ||
                      !/\.(jpe?g|png|webp)$/i.test(selected.name)
                    ) {
                      setError("root.image", {
                        message: "Choose a JPEG, PNG, or WebP image.",
                      });
                      event.target.value = "";
                      return;
                    }
                    if (
                      selected.size === 0 ||
                      selected.size > 5 * 1024 * 1024 - 64 * 1024
                    ) {
                      setError("root.image", {
                        message: "Choose a nonempty image smaller than 5 MB.",
                      });
                      event.target.value = "";
                      return;
                    }
                    setImage(selected);
                    setPreview(URL.createObjectURL(selected));
                  }}
                />
                <p className="mt-1 text-xs text-neutral-500">
                  JPEG, PNG, or WebP, smaller than 5 MB.
                  {product?.image && " Leave empty to keep the current image."}
                </p>
                <FieldError message={errors.root?.image?.message} />
              </div>
              <ProductRecipe
                control={control}
                register={register}
                errors={errors}
                disabled={disabled}
              />
              <ProductSupplements
                control={control}
                errors={errors}
                disabled={disabled}
              />
            </fieldset>
            <FieldError message={errors.root?.server?.message} />
          </div>
          <div className={DIALOG_FOOTER_CLASS}>
            <Button
              type="button"
              variant="outline"
              className={DIALOG_ACTION_CLASS}
              disabled={disabled}
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className={DIALOG_PRIMARY_ACTION_CLASS}
              disabled={
                disabled ||
                categories.isPending ||
                categories.isError ||
                !categories.data?.length ||
                !!errors.root?.image
              }
            >
              {disabled && <Loader2 className="size-3.5 animate-spin" />}
              {disabled
                ? "Saving..."
                : product
                  ? "Save changes"
                  : "Add product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
