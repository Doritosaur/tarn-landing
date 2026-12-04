import Link from "next/link";

import { cn } from "@/lib/utils";

/** Black button that fills with azure from below on hover while the arrow slides. */
export function DemoButton({
  children = "Book a demo",
  href = "/demo",
  className,
}: {
  children?: string;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group bg-ink relative isolate inline-flex items-center gap-2.5 overflow-hidden py-2.5 pr-4 pl-[18px] text-[14.5px] leading-none whitespace-nowrap text-white transition-shadow hover:shadow-[0_8px_20px_-8px_rgb(28_107_240/.7)] active:translate-y-px",
        className,
      )}
    >
      <span
        aria-hidden
        className="bg-azure absolute inset-0 -z-10 translate-y-[101%] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      />
      {children}
      <svg
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
        className="size-[13px] transition-transform duration-300 group-hover:translate-x-[3px] motion-reduce:transition-none"
      >
        <path d="M2 7h9M7.5 3l3.5 4-3.5 4" />
      </svg>
    </Link>
  );
}
