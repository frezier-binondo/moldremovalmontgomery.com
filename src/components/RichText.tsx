import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { InlineLink } from "@/data/home";

interface RichTextProps {
  text: string;
  links?: InlineLink[];
  onDark?: boolean;
  className?: string;
}

/**
 * Renders body prose with {{link:N}} tokens converted into styled, underlined,
 * vibrant popup-colored internal or external anchor links.
 */
export function RichText({ text, links = [], onDark = false, className = "" }: RichTextProps) {
  const parts = text.split(/(\{\{link:\d+\}\})/g);
  const linkClass = onDark ? "body-link-on-dark" : "body-link";

  return (
    <p className={className}>
      {parts.map((part, idx) => {
        const match = part.match(/^\{\{link:(\d+)\}\}$/);
        if (!match) {
          return <span key={idx}>{part}</span>;
        }
        const linkIndex = Number(match[1]);
        const link = links[linkIndex];
        if (!link) return null;

        if (link.external) {
          return (
            <a
              key={idx}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} inline-flex items-baseline gap-1`}
            >
              <span>{link.anchor}</span>
              <ExternalLink className="inline h-3.5 w-3.5 shrink-0 translate-y-[2px]" aria-hidden="true" />
            </a>
          );
        }

        return (
          <Link key={idx} href={link.href} className={linkClass}>
            {link.anchor}
          </Link>
        );
      })}
    </p>
  );
}
