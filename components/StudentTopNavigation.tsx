"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LangToggle } from "@/components/LangToggle";
import { cn } from "@/lib/cn";
import { useLang } from "@/lib/i18n";

const NAV = [
  { href: "/", en: "Home", ko: "홈" },
  { href: "/student", en: "Learning Path", ko: "학습 경로" },
];

export function StudentTopNavigation() {
  const pathname = usePathname();
  const { lang } = useLang();
  const L = (en: string, ko: string) => (lang === "ko" ? ko : en);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/95 backdrop-blur">
      <nav
        aria-label={L("Student navigation", "학생 내비게이션")}
        className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6"
      >
        <Link
          href="/"
          aria-label={L("Dot Lens student home", "닷 렌즈 학생 홈")}
          className="flex min-w-0 items-center gap-2.5"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-white shadow-glow" aria-hidden>
            <span className="grid grid-cols-2 grid-rows-3 gap-[2.5px]">
              {[1, 1, 0, 1, 1, 0].map((on, i) => (
                <span
                  key={i}
                  className={cn("h-[3.5px] w-[3.5px] rounded-full", on ? "bg-pin-soft" : "bg-accent-soft")}
                />
              ))}
            </span>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[15px] font-semibold text-ink">
              {L("Dot Lens", "닷 렌즈")}
            </span>
            <span className="block truncate text-[11px] font-medium text-muted">
              {L("Student learning", "학생 학습")}
            </span>
          </span>
        </Link>

        <div className="flex-1" />

        <ul className="flex items-center gap-1">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap rounded-lg px-2.5 py-2 text-[12.5px] font-semibold transition-colors sm:px-3 sm:text-[13px]",
                    active ? "bg-accent-tint text-accent" : "text-muted hover:bg-surface-sunk hover:text-ink"
                  )}
                >
                  {L(item.en, item.ko)}
                </Link>
              </li>
            );
          })}
        </ul>

        <LangToggle className="shrink-0" />
      </nav>
      <div className="spectrum-bar h-px w-full opacity-60" aria-hidden />
    </header>
  );
}
