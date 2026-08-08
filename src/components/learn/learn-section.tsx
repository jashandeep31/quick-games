import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type LearnSectionProps = {
  id: string;
  title: string;
  description: string;
  badge: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

export function LearnSection({
  id,
  title,
  description,
  badge,
  defaultOpen = false,
  children,
}: LearnSectionProps) {
  return (
    <details
      id={id}
      open={defaultOpen}
      className="group scroll-mt-6 rounded-[1.4rem] border border-border bg-card/70 shadow-[0_18px_50px_-32px_rgba(23,61,46,0.45)] backdrop-blur-sm open:pb-6"
    >
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[1.4rem] px-5 py-5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-6 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
            {title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <span className="hidden shrink-0 rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:inline-block">
          {badge}
        </span>
        <ChevronDown
          className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="px-5 pt-2 sm:px-6">{children}</div>
    </details>
  );
}
