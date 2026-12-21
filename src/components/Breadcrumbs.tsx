import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  onDark = false,
  centered = false,
}: {
  items: BreadcrumbItem[];
  onDark?: boolean;
  centered?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-medium sm:text-sm ${
          centered ? "justify-center" : ""
        }`}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${onDark ? "text-sky-300/60" : "text-slate-400"}`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span className={onDark ? "font-semibold text-sky-200" : "font-semibold text-[#0b192c]"}>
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
