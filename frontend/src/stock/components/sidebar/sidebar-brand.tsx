import { cn } from "cn";

type Props = {
  className?: string;
};

export function SidebarBrand({ className }: Props) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <span className="text-[2.5rem] font-bold leading-none tracking-tight text-stock-fg">
        Orde
        <span className="font-extralight">x</span>
      </span>

      <span className="text-sm leading-tight tracking-tight text-stock-accent">
        Stock Manager
      </span>
    </div>
  );
}
