import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft } from "lucide-react";

type PageHeaderProps = {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  action?: ReactNode;
  icon?: LucideIcon;
  centered?: boolean;
};

export default function PageHeader({
  title,
  description,
  backHref,
  backLabel = "Back",
  action,
  icon: Icon,
  centered = false,
}: PageHeaderProps) {
  return (
    <div className="mb-5">
      {backHref && (
        <Link
          href={backHref}
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          {backLabel}
        </Link>
      )}
      <div
        className={`flex flex-wrap items-center gap-4 ${
          centered ? "justify-center text-center" : "justify-between"
        }`}
      >
        <div className={`flex items-center gap-4 ${centered ? "flex-col sm:flex-row" : ""}`}>
          {Icon && (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25">
              <Icon className="size-6" />
            </span>
          )}
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
        </div>
        {action}
      </div>
    </div>
  );
}
