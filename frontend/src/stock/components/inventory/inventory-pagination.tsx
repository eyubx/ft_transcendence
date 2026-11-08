import {
  StockPagination,
  type StockPaginationProps,
} from "@/stock/components/common/stock-pagination";

export function InventoryPagination(props: StockPaginationProps) {
  return <StockPagination {...props} />;
}
