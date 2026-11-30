import { Link } from "react-router";
import { cn } from "cn";

type LegalFooterProps = {
  className?: string;
};

const linkClass = "whitespace-nowrap hover:text-neutral-900 hover:underline";

// In-flow footer: place it as the last child of a `min-h-dvh flex flex-col`
// layout whose page content uses `flex-1`, so it sits at the bottom of the screen.
export default function LegalFooter({ className }: LegalFooterProps) {
  return (
    <footer className={cn("shrink-0 px-4 py-3 text-center text-xs text-neutral-500", className)}>
      <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <Link to="/privacy-and-policy" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Privacy Policy
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/terms-of-service" target="_blank" rel="noopener noreferrer" className={linkClass}>
          Terms of Service
        </Link>
      </nav>
    </footer>
  );
}
