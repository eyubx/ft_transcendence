import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <header
      className="
    flex
    shrink-0
    flex-col
    gap-4
    py-2

    sm:gap-5

    lg:flex-row
    lg:items-center
    lg:justify-between
    lg:gap-6
  "
    >
      <div className="min-w-0 flex-1 text-left">
        {eyebrow && (
          <p className="mb-1 text-xs font-medium text-neutral-500 sm:text-sm">
            {eyebrow}
          </p>
        )}

        <h1
          className="
            text-2xl
            font-semibold
            tracking-tight
            text-[#191919]
            sm:text-[26px]
            sm:leading-tight
          "
        >
          {title}
        </h1>

        {description && (
          <p
            className="
              mt-1.5
              max-w-2xl
              text-sm
              leading-5
              text-neutral-500
              sm:mt-2
              sm:leading-6
            "
          >
            {description}
          </p>
        )}
      </div>
      {children}
    </header>
  );
}
