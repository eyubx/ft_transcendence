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
  Folder,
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
  categorySchema,
  type CategoryFormValues,
} from "@/stock/schemas/category.schema";

import { getApiErrorMessage } from "@/stock/utils/api-error";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/stock/service/category.service";

import type { Category } from "@/stock/types/category";

const categoriesKey = ["stock", "ingredient-categories"] as const;

type CategoriesDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: (id: number) => void;
};

export function CategoriesDialog({
  open,
  onOpenChange,
  onDeleted,
}: CategoriesDialogProps) {
  const queryClient = useQueryClient();

  const categories = useQuery({
    queryKey: categoriesKey,
    queryFn: getCategories,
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
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      title: "",
    },
  });

  const title = useWatch({
    control,
    name: "title",
  });

  const refreshCategories = () =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: categoriesKey,
      }),
      queryClient.invalidateQueries({
        queryKey: ["stock", "ingredients"],
      }),
    ]);

  const saveMutation = useMutation({
    mutationFn: ({
      id,
      title,
    }: {
      id?: number;
      title: string;
    }) =>
      id === undefined
        ? createCategory(title)
        : updateCategory(id, title),

    onSuccess: (category, variables) => {
      toast.add({ title: variables.id === undefined ? "Ingredient category created" : "Ingredient category updated", type: "success" });
      queryClient.setQueryData<Category[]>(
        categoriesKey,
        (current) =>
          [
            ...(current ?? []).filter(
              (item) => item.id !== category.id,
            ),
            category,
          ].sort((a, b) =>
            a.title.localeCompare(b.title),
          ),
      );

      reset({ title: "" });
      setEditingId(undefined);
      setError("");

      void refreshCategories();
    },

    onError: (error) => {
      if (
        isAxiosError<{ title?: string }>(error) &&
        error.response?.status === 400 &&
        typeof error.response.data?.title === "string"
      ) {
        setFieldError("title", {
          message: error.response.data.title,
        });
      } else {
        setError(
          getApiErrorMessage(
            error,
            "Unable to save ingredient category. Try again.",
          ),
        );
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCategory,

    onSuccess: (_, id) => {
      toast.add({ title: "Ingredient category deleted", type: "success" });
      queryClient.setQueryData<Category[]>(
        categoriesKey,
        (current) =>
          current?.filter((item) => item.id !== id),
      );

      onDeleted?.(id);
      setDeletingId(undefined);
      setError("");

      void refreshCategories();
    },

    onError: (error) => {
      setError(
        getApiErrorMessage(
          error,
          "Unable to delete ingredient category. Try again.",
        ),
      );
    },
  });

  const busy =
    saveMutation.isPending || deleteMutation.isPending;

  const filtered = (categories.data ?? []).filter(
    (category) =>
      category.title
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  const startEditing = (category: Category) => {
    setEditingId(category.id);
    setDeletingId(undefined);
    setError("");
    clearErrors();
    reset({ title: category.title });
  };

  const cancelEditing = () => {
    setEditingId(undefined);
    setError("");
    clearErrors();
    reset({ title: "" });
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
          icon={Folder}
          title="Manage categories"
          description="Organize your ingredient categories."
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
                title: values.title.trim(),
              });
            })}
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor="ingredient-category-title"
                className={LABEL_CLASS}
              >
                Category name
              </label>

              <Controller
                control={control}
                name="title"
                render={({ field }) => (
                  <Input
                    {...field}
                    value={field.value ?? ""}
                    id="ingredient-category-title"
                    className={INPUT_CLASS}
                    placeholder="Enter category name"
                    maxLength={100}
                    disabled={busy}
                    aria-invalid={!!errors.title}
                  />
                )}
              />

              <FieldError message={errors.title?.message} />
            </div>

            <div className="flex shrink-0 items-center gap-1 pt-5.5">
              <Button
                type="submit"
                className={`${DIALOG_PRIMARY_ACTION_CLASS} px-3`}
                disabled={busy || !title?.trim()}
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
              placeholder="Search categories..."
              aria-label="Search ingredient categories"
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-neutral-700">
              All categories
            </span>

            <span className="text-neutral-400">
              {categories.data?.length ?? 0} total
            </span>
          </div>

          <div
            aria-busy={categories.isFetching}
            className="divide-y divide-neutral-100 overflow-hidden rounded-md border border-neutral-200"
          >
            {categories.isPending ? (
              <p
                role="status"
                className="p-8 text-center text-xs text-neutral-500"
              >
                Loading categories...
              </p>
            ) : categories.isError ? (
              <div
                role="alert"
                className="space-y-3 p-6 text-center"
              >
                <p className="text-xs text-red-600">
                  Unable to load ingredient categories.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void categories.refetch()}
                >
                  Try again
                </Button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center">
                <Folder
                  aria-hidden
                  className="mx-auto mb-2 size-6 text-neutral-300"
                />

                <p className="text-sm font-medium text-neutral-700">
                  No categories found
                </p>

                <p className="mt-1 text-xs text-neutral-400">
                  Add a category or try another search.
                </p>
              </div>
            ) : (
              filtered.map((category) => (
                <div
                  key={category.id}
                  className="flex min-h-12 items-center justify-between gap-3 px-3 py-2"
                >
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-800">
                    {category.title}
                  </span>

                  {deletingId === category.id ? (
                    <div className="flex shrink-0 items-center gap-1">
                      <span className="mr-1 text-xs text-red-600">
                        Delete?
                      </span>

                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="h-7 rounded-md px-2 text-xs"
                        disabled={busy}
                        onClick={() => {
                          if (!busy) {
                            setError("");
                            deleteMutation.mutate(category.id);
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
                        aria-label={`Edit ${category.title}`}
                        onClick={() => startEditing(category)}
                      >
                        <Pencil className="size-3.5" />
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 text-neutral-400 hover:bg-red-50 hover:text-red-600"
                        disabled={busy}
                        aria-label={`Delete ${category.title}`}
                        onClick={() => {
                          setDeletingId(category.id);
                          setEditingId(undefined);
                          setError("");
                          clearErrors();
                          reset({ title: "" });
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
            Categories assigned to existing ingredients may not be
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
