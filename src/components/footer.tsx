import Link from "next/link";

import { FOOTER, SITE } from "@/lib/site";

import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="pad grid grid-cols-2 gap-8 py-11 md:grid-cols-[1.6fr_repeat(3,1fr)]">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="text-graphite mt-3 max-w-[260px] text-sm">{SITE.tagline}</p>
        </div>
        {FOOTER.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-sm font-medium">{col.title}</h4>
            <ul className="text-graphite grid gap-2 text-sm">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="hover:text-azure">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="pad border-line text-graphite flex flex-wrap justify-between gap-3 border-t py-5 text-[13.5px]">
        <span>© 2026 {SITE.name}, Inc.</span>
        <a href={`mailto:${SITE.email}`} className="hover:text-azure">
          {SITE.email}
        </a>
      </div>
    </footer>
  );
}
