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
  const hasActions = actions.length > 0 || children;

  return (
    <header
      className="
        flex
        w-full
        flex-col
        gap-4
        sm:gap-5
        lg:flex-row
        lg:items-start
        lg:justify-between
        lg:gap-6
      "
    >
      {/* Content */}
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <p
            className="
              text-[10px]
              font-medium
              uppercase
              leading-4
              tracking-[0.09em]
              text-[#6E6E73]
            "
          >
            {eyebrow}
          </p>
        )}

        <h1
          className="
            mt-1
            text-[24px]
            font-semibold
            leading-[30px]
            tracking-[-0.035em]
            text-[#1D1D1F]

            sm:text-[26px]
            sm:leading-[32px]

            lg:mt-1.5
            lg:text-[28px]
            lg:leading-[34px]
          "
        >
          {title}
        </h1>

        {description && (
          <p
            className="
              mt-1.5
              max-w-2xl
              text-[12px]
              leading-[18px]
              text-[#6E6E73]

              sm:text-[13px]
              sm:leading-5
            "
          >
            {description}
          </p>
        )}
      </div>

      {/* Actions */}
      {hasActions && (
        <div
          className="
            flex
            w-full
            shrink-0
            flex-wrap
            items-center
            gap-2

            sm:w-auto

            lg:justify-end
          "
        >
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
                  transition-all
                  duration-150
                  active:scale-[0.98]

                  ${
                    action.variant === "outline"
                      ? "border-[#E5E5E7] bg-white text-[#1D1D1F] hover:bg-[#F5F5F7]"
                      : action.variant === "ghost"
                        ? "bg-transparent text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
                        : "bg-[#F54E1E] text-white hover:bg-[#E74619]"
                  }

                  max-sm:flex-1
                  max-sm:justify-center
                  sm:flex-none
                `
              }
            >
              {action.icon && (
                <span className="shrink-0">
                  {action.icon}
                </span>
              )}

              <span className="truncate">
                {action.label}
              </span>
            </Button>
          ))}

          {children}
        </div>
      )}
    </header>
  );
}