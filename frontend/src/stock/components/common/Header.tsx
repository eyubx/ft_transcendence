import type { ReactNode } from "react";
import { Button } from "@/app/components/ui/button";

type HeaderAction = {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  variant?: "default" | "outline" | "ghost";
  disabled?: boolean;
  className?: string;
};

type HeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: HeaderAction[];
  children?: ReactNode;
};

export function Header({
  eyebrow = "Workspace",
  title,
  description,
  actions = [],
  children,
}: HeaderProps) {
  return (
    <header className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        {eyebrow && (
          <p
            className="
              text-[10px] font-medium uppercase
              tracking-[0.09em]
              text-[#6E6E73]
            "
          >
            {eyebrow}
          </p>
        )}

        <h1
          className="
            mt-1.5
            text-[28px] font-semibold
            leading-[34px]
            tracking-[-0.035em]
            text-[#1D1D1F]
          "
        >
          {title}
        </h1>

        {description && (
          <p
            className="
              mt-1.5
              text-[13px]
              leading-5
              text-[#6E6E73]
            "
          >
            {description}
          </p>
        )}
      </div>

      {(actions.length > 0 || children) && (
        <div className="flex shrink-0 items-center gap-2">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant={action.variant ?? "default"}
              onClick={action.onClick}
              disabled={action.disabled}
              className={
                action.className ??
                `
                  h-9
                  rounded-[8px]
                  px-3.5
                  text-[12px]
                  font-medium
                  shadow-none
                  ${
                    action.variant === "outline"
                      ? "border-[#E5E5E7] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      : "bg-[#F54E1E] text-white hover:bg-[#E74619]"
                  }
                `
              }
            >
              {action.icon}
              {action.label}
            </Button>
          ))}

          {children}
        </div>
      )}
    </header>
  );
}
