"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { NAV, type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useNav } from "@/store/nav";

import { DemoButton } from "./demo-button";
import { Dither } from "./dither";
import { Logo } from "./logo";

const tab =
  "inline-flex items-center gap-1.5 px-[11px] py-2 text-sm text-graphite-2 transition-colors hover:text-ink";
const current = "text-ink underline decoration-azure decoration-2 underline-offset-[9px]";

function Mega({ item }: { item: NavItem }) {
  const closeAll = useNav((s) => s.closeAll);
  const { cols = [], promo } = item;
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.16 }}
      style={{ gridTemplateColumns: `repeat(${cols.length}, 1fr) 270px` }}
      className="border-line bg-paper absolute inset-x-0 top-full z-30 grid border-b shadow-[0_36px_50px_-34px_rgb(20_20_20/.35)]"
    >
      {cols.map((col) => (
        <div key={col.title} className="border-line border-r px-3.5 pt-5 pb-[22px]">
          <h5 className="text-graphite px-3 pb-2 text-[13px] font-normal">{col.title}</h5>
          {col.links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={closeAll}
              className="hover:bg-azure-tint block px-3 py-2.5 transition-colors"
            >
              <b className="block text-[14.5px] font-medium tracking-tight">{l.label}</b>
              <span className="text-graphite mt-px block text-[13px] leading-snug">{l.desc}</span>
            </Link>
          ))}
        </div>
      ))}
      {promo && (
        <Link
          href={promo.href}
          onClick={closeAll}
          className="bg-paper-2 relative flex min-h-[220px] flex-col justify-end"
        >
          <Dither
            field={promo.field}
            ink={promo.ink}
            cell={3}
            contrast={1.6}
            className="absolute inset-0"
          />
          <div className="bg-paper/95 relative m-3.5 px-3.5 py-3 text-[13.5px] ring-1 ring-black/10">
            <b className="block text-[14.5px] font-medium">{promo.title}</b>
            <span className="text-graphite">{promo.text}</span>
          </div>
        </Link>
      )}
    </motion.div>
  );
}

function Tab({ item, active }: { item: NavItem; active: boolean }) {
  const { open, setOpen } = useNav();
  if (!item.cols) {
    return (
      <Link
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(tab, active && current)}
      >
        {item.label}
      </Link>
    );
  }
  const isOpen = open === item.label;
  return (
    <>
      <button
        aria-expanded={isOpen}
        onMouseEnter={() => matchMedia("(hover:hover)").matches && setOpen(item.label)}
        onClick={() => setOpen(isOpen ? null : item.label)}
        className={cn(tab, (isOpen || active) && "text-ink", active && current)}
      >
        {item.label}
        <svg
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden
          className={cn("size-[9px] transition-transform", isOpen && "rotate-180")}
        >
          <path d="M1.5 3.5 5 7l3.5-3.5" />
        </svg>
      </button>
      <AnimatePresence>{isOpen && <Mega item={item} />}</AnimatePresence>
    </>
  );
}

function MobileMenu() {
  const closeAll = useNav((s) => s.closeAll);
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="pad border-line max-h-[calc(100vh-64px)] overflow-y-auto border-t md:hidden"
    >
      {NAV.map((item) => (
        <div key={item.label} className="border-line border-b py-3">
          <Link href={item.href} onClick={closeAll} className="block py-1.5 text-base font-medium">
            {item.label}
          </Link>
          {item.cols
            ?.flatMap((c) => c.links)
            .map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={closeAll}
                className="text-graphite-2 block py-1.5 text-sm"
              >
                {l.label}
              </Link>
            ))}
        </div>
      ))}
    </motion.div>
  );
}

export function Nav() {
  const { mobile, toggleMobile, closeAll } = useNav();
  const path = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);
  useEffect(() => closeAll(), [path, closeAll]);

  return (
    <header
      onMouseLeave={() => useNav.getState().setOpen(null)}
      className="border-line bg-paper sticky top-0 z-40 border-b"
    >
      <nav aria-label="Main" className="pad relative flex h-16 items-center justify-between">
        <div className="flex items-center gap-0.5">
          <Link href="/" aria-label="Home" className="mr-[22px]">
            <Logo />
          </Link>
          <div className="hidden items-center md:flex">
            {NAV.map((item) => (
              <Tab key={item.label} item={item} active={path === item.href} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-[18px]">
          <Link href="/demo" className="hidden text-[15px] sm:block">
            Log in
          </Link>
          <DemoButton />
          <button
            aria-label="Menu"
            aria-expanded={mobile}
            onClick={toggleMobile}
            className="border-line grid size-[38px] place-items-center border md:hidden"
          >
            {mobile ? "✕" : "☰"}
          </button>
        </div>
      </nav>
      <AnimatePresence>{mobile && <MobileMenu />}</AnimatePresence>
    </header>
  );
}
