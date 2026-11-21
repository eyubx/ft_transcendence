import type { LucideIcon } from "lucide-react";

import {
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";

export const DIALOG_CONTENT_CLASS =
  "mt-15 lg:mt-0 flex max-h-[80dvh] lg:max-h-[90dvh] w-[calc(100%-24px)] max-w-[440px] flex-col gap-0 overflow-hidden rounded-md border border-neutral-200 bg-white p-0 transition-all data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95";
export const DIALOG_BODY_CLASS =
  "flex-1 space-y-4 overflow-y-auto px-5 py-4";

export const DIALOG_FOOTER_CLASS =
  "flex justify-end gap-2 border-t border-neutral-100 px-5 py-3";

export const DIALOG_ACTION_CLASS = "h-9 rounded-md px-4 text-xs";

export const DIALOG_PRIMARY_ACTION_CLASS =
  "h-9 rounded-md bg-[#F54E1E] px-4 text-xs text-white hover:bg-[#E34419]";

export const DIALOG_DANGER_ACTION_CLASS =
  "h-9 rounded-md bg-red-600 px-4 text-xs text-white hover:bg-red-700";

const TONE_CLASS = {
  brand: "border-orange-100 bg-orange-50 text-[#F54E1E]",
  danger: "border-red-100 bg-red-50 text-red-600",
} as const;

type StockDialogHeaderProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  tone?: keyof typeof TONE_CLASS;
};

export function StockDialogHeader({
  icon: Icon,
  title,
  description,
  tone = "brand",
}: StockDialogHeaderProps) {
  return (
    <DialogHeader className="border-b border-neutral-100 px-5 py-4 text-left">
      <div className="flex items-center gap-3">
        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-md border ${TONE_CLASS[tone]}`}
        >
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <DialogTitle className="text-base font-semibold tracking-tight text-neutral-900">
            {title}
          </DialogTitle>
          <p className="mt-0.5 text-xs text-neutral-500">{description}</p>
        </div>
      </div>
    </DialogHeader>
  );
}
