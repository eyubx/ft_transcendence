import { cn } from "cn";

type Props = {
  className?: string;
};

export function SidebarBrand({ className }: Props) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="text-[2.5rem] font-bold leading-5 tracking-tight text-stock-fg">
        Orde
        <span className="font-extralight">x</span>
      </span>

      <span className="text-sm tracking-tight font-light text-stock-accent">
        Stock Manager
      </span>
    </div>
  );
}
