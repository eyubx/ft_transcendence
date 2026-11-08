import {
  StockPagination,
  type StockPaginationProps,
} from "@/stock/components/common/stock-pagination";

export function MovementPagination(props: StockPaginationProps) {
  return <StockPagination {...props} />;
}
