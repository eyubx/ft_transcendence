import { useMutation } from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type { ReportDateRange } from "../interface/dailySalesSummary";

export async function exportOrdersCsv(dateRange: ReportDateRange): Promise<Blob> {
  const response = await api.get<Blob>("cashier/export/csv", {
    params: dateRange,
    responseType: "blob",
  });

  return response.data;
}
export function useExportOrdersCsv() {
  return useMutation({
    mutationFn: exportOrdersCsv,

    onSuccess: (blob) => {
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "orders.csv";

      document.body.appendChild(link);
      link.click();

      link.remove();
      URL.revokeObjectURL(url);
    },
  });
}