import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  onDark = false,
}: {
  items: BreadcrumbItem[];
  onDark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${onDark ? "text-emerald-300/60" : "text-slate-400"}`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span className={onDark ? "text-emerald-200 font-semibold" : "text-slate-900 font-semibold"}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={onDark ? "body-link-on-dark" : "body-link"}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
