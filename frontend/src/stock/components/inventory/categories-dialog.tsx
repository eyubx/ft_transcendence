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
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { Input } from "@/app/components/ui/input";

import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/stock/service/categoryService";
import { categoriesQuery } from "@/stock/queries/inventoryQueries";
import type { Category } from "@/stock/types/category";

import {
  categorySchema,
  type CategoryFormValues,
} from "@/stock/schemas/category.schema";

type CategoriesDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type SaveCategoryVariables = {
  id: number | null;
  title: string;
};

const INPUT_CLASS =
  "h-9 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

const LABEL_CLASS = "mb-1.5 block text-xs font-medium text-neutral-600";

export function CategoriesDialog({
  open,
  onOpenChange,
}: CategoriesDialogProps) {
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
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      title: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const title = watch("title");

  const {
    data: categories = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    ...categoriesQuery(),
    enabled: open,
    retry: false,
  });

  const refreshCategories = async () => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["inventory", "categories"],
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
    mutationFn: ({ id, title }: SaveCategoryVariables) =>
      id !== null
        ? updateCategory(id, title)
        : createCategory(title),

    onSuccess: async () => {
      await refreshCategories();
      reset({ title: "" });
      setEditingId(null);
      setError("");
    },

    onError: (err) => {
      setError(
        err instanceof Error ? err.message : "Unable to save category.",
      );
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCategory,

    onSuccess: async () => {
      await refreshCategories();
      setDeletingId(null);
      setError("");
    },

    onError: (err) => {
      setError(
        err instanceof Error ? err.message : "Unable to delete category.",
      );
    },
  });

  const isBusy = saveMutation.isPending || deleteMutation.isPending;

  const filteredCategories = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    if (!searchTerm) return categories;

    return categories.filter((category) =>
      category.title.toLowerCase().includes(searchTerm),
    );
  }, [categories, search]);

  const resetForm = () => {
    reset({ title: "" });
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

  const startEditing = (category: Category) => {
    setEditingId(category.id);
    setDeletingId(null);
    setError("");

    reset({
      title: category.title,
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setError("");
    reset({ title: "" });
  };

  const onSubmit = (values: CategoryFormValues) => {
    setError("");

    saveMutation.mutate({
      id: editingId,
      title: values.title.trim(),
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
              <Folder className="size-5" strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <DialogTitle className="text-base font-semibold tracking-tight text-neutral-900">
                Manage categories
              </DialogTitle>
              <p className="mt-0.5 text-xs text-neutral-500">
                Organize your inventory categories.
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
              <label htmlFor="category-title" className={LABEL_CLASS}>
                Category name
              </label>

              <Input
                id="category-title"
                {...register("title")}
                placeholder="Enter category name"
                maxLength={100}
                disabled={isBusy}
                aria-invalid={Boolean(errors.title)}
                className={INPUT_CLASS}
              />

              {errors.title && (
                <p role="alert" className="mt-1 text-xs text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 pt-[22px]">
              <Button
                type="submit"
                disabled={isBusy || !title?.trim()}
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
              placeholder="Search categories..."
              aria-label="Search categories"
              className={`${INPUT_CLASS} pl-9`}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-700">
              All categories
            </span>
            <span className="text-xs text-neutral-400">
              {categories.length} total
            </span>
          </div>

          <div className="divide-y divide-neutral-100 overflow-hidden rounded-lg border border-neutral-200">
            {isLoading ? (
              <div className="flex items-center justify-center gap-2 p-8 text-xs text-neutral-500">
                <Loader2 className="size-4 animate-spin" />
                Loading categories...
              </div>
            ) : isError ? (
              <div className="space-y-3 p-6 text-center">
                <p className="text-xs text-red-600">
                  Unable to load categories.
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
            ) : filteredCategories.length === 0 ? (
              <div className="p-8 text-center">
                <Folder className="mx-auto mb-2 size-6 text-neutral-300" />
                <p className="text-sm font-medium text-neutral-700">
                  No categories found
                </p>
                <p className="mt-1 text-xs text-neutral-400">
                  Add a category or try another search.
                </p>
              </div>
            ) : (
              filteredCategories.map((category) => (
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
                        size="sm"
                        variant="destructive"
                        className="h-7 rounded-md px-2 text-xs"
                        disabled={isBusy}
                        onClick={() => handleDelete(category.id)}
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
                        onClick={() => startEditing(category)}
                        aria-label={`Edit ${category.title}`}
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
                          setDeletingId(category.id);
                          setEditingId(null);
                          reset({ title: "" });
                          setError("");
                        }}
                        aria-label={`Delete ${category.title}`}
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
