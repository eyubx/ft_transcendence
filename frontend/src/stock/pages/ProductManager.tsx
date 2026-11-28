import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Puzzle, Tags } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { PageHeader } from "@/stock/components/common/page-header";
import { ALL_FILTER_VALUE, StockToolbar } from "@/stock/components/common/stock-toolbar";
import { DeleteProductDialog } from "@/stock/components/product/delete-product-dialog";
import { ProductFormDialog } from "@/stock/components/product/product-form-dialog";
import { ProductCategoriesDialog } from "@/stock/components/product/product-categories-dialog";
import { ProductSupplementsDialog } from "@/stock/components/product/product-supplements-dialog";
import { ProductsTable } from "@/stock/components/product/product-table";
import { productApi, productCategoriesQuery, productsKey, type Product } from "@/stock/components/product/product-api";
import { useDebouncedValue } from "@/stock/hooks/use-debounced-value";
import { getApiErrorMessage } from "@/stock/utils/api-error";

type ProductDialog = { mode: "create" | "categories" | "supplements" } | { mode: "edit" | "delete"; product: Product } | null;

export default function ProductManager() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL_FILTER_VALUE);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [dialog, setDialog] = useState<ProductDialog>(null);
  const debouncedSearch = useDebouncedValue(search, 400).trim();
  const categories = useQuery(productCategoriesQuery);
  const params = { page, size: pageSize, search: debouncedSearch, ...(category !== ALL_FILTER_VALUE && { categoryId: Number(category) }) };
  const query = useQuery({ queryKey: [...productsKey, "list", params], queryFn: () => productApi.list(params) });
  const totalElements = query.data?.page.totalElements ?? 0;

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Management" title="Products" description="Manage products, prices, and recipes." actions={[
        { label: "Supplements", icon: <Puzzle className="size-4" />, variant: "outline", onClick: () => setDialog({ mode: "supplements" }) },
        { label: "Categories", icon: <Tags className="size-4" />, variant: "outline", onClick: () => setDialog({ mode: "categories" }) },
        { label: "Add product", icon: <Plus className="size-4" />, onClick: () => setDialog({ mode: "create" }) },
      ]} />
      <StockToolbar search={search} onSearchChange={value => { setSearch(value.slice(0, 100)); setPage(0); }} searchPlaceholder="Search products by title..." searchLabel="Search products" clearSearchLabel="Clear product search" filterValue={category} filterLabel="Filter products by category" filterAllLabel="All categories" filterOptions={(categories.data ?? []).map(item => ({ value: String(item.id), label: item.title }))} onFilterChange={value => { setCategory(value); setPage(0); }} hasFilters={!!search || category !== ALL_FILTER_VALUE} onReset={() => { setSearch(""); setCategory(ALL_FILTER_VALUE); setPage(0); }} resultsLabel="Product results" itemNoun="product" totalElements={totalElements} isFetching={query.isFetching} />
      {categories.isError && <div role="alert" className="text-sm text-red-600">Could not load category filters. <Button variant="link" onClick={() => void categories.refetch()}>Retry</Button></div>}
      {query.isError && <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"><p>{getApiErrorMessage(query.error, query.data ? "Unable to refresh products. Showing the last loaded results." : "Could not load products.")}</p><Button variant="outline" className="mt-3" onClick={() => void query.refetch()}>Try again</Button></div>}
      {(!query.isError || query.data) && <ProductsTable products={query.data?.content ?? []} totalElements={totalElements} page={page} pageSize={pageSize} isLoading={query.isPending} isFetching={query.isFetching} hasFilters={!!debouncedSearch || category !== ALL_FILTER_VALUE} onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); setPage(0); }} onEdit={product => setDialog({ mode: "edit", product })} onDelete={product => setDialog({ mode: "delete", product })} />}
      {(dialog?.mode === "create" || dialog?.mode === "edit") && <ProductFormDialog productId={dialog.mode === "edit" ? dialog.product.id : undefined} onClose={() => setDialog(null)} onSaved={() => { setPage(0); setDialog(null); }} />}
      {dialog?.mode === "delete" && <DeleteProductDialog product={dialog.product} onClose={() => setDialog(null)} onDeleted={() => { if (query.data?.content.length === 1 && page > 0) setPage(page - 1); setDialog(null); }} />}
      {dialog?.mode === "supplements" && <ProductSupplementsDialog onClose={() => setDialog(null)} />}
      {dialog?.mode === "categories" && <ProductCategoriesDialog onClose={() => setDialog(null)} onDeleted={id => { if (category === String(id)) { setCategory(ALL_FILTER_VALUE); setPage(0); } }} />}
    </div>
  );
}
