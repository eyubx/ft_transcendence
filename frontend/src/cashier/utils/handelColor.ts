export const handelColor = (status: boolean , needAttention: boolean): string => {
  if (needAttention) {
    return "bg-[var(--color-needsAttention)] text-white border border-orange-200";
  }
  if (!status) {
    return "bg-white text-[#334155] border border-black ";
  }
      return "bg-[var(--color-occupied)] text-white border border-orange-600";

};
