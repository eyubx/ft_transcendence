export const INPUT_CLASS =
  "h-9 w-full rounded-md border border-neutral-200 bg-white px-3 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

export const SELECT_CLASS =
  "!h-9 !min-h-9 w-full rounded-md border border-neutral-200 bg-white px-3 py-0 text-sm shadow-none focus-visible:border-[#F54E1E] focus-visible:ring-2 focus-visible:ring-[#F54E1E]/10";

export const LABEL_CLASS = "mb-1.5 block text-xs font-medium text-neutral-600";

export const ERROR_CLASS = "mt-1 text-xs text-red-600";

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p role="alert" className={ERROR_CLASS}>
      {message}
    </p>
  );
}
