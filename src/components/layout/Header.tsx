"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuizBotLogo } from "@/components/brand/Logo";
import { clsx } from "clsx";

const LINKS = [
  { href: "/arena", label: "Arena", icon: "🎯" },
  { href: "/discover", label: "Kashf", icon: "🔍" },
  { href: "/creator", label: "Yaratish", icon: "🧩" },
  { href: "/tournaments", label: "Musobaqa", icon: "🏆" },
  { href: "/history", label: "Profil", icon: "👤" },
];

export function Header() {
  const path = usePathname();
  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-lg bg-white/80 dark:bg-arena-midnight/80 border-b border-violet-200 dark:border-violet-900 safe-top">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between">
          <Link href="/arena"><QuizBotLogo size={30}/></Link>
          <nav className="hidden md:flex items-center gap-0.5">
            {LINKS.map(l => (
              <Link key={l.href} href={l.href}
                className={clsx("px-3 py-2 rounded-xl text-sm font-bold transition",
                  path?.startsWith(l.href) ? "bg-arena-purple text-white" : "hover:bg-violet-100 dark:hover:bg-violet-900/30")}>
                {l.icon} {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/settings" className="p-2 rounded-xl hover:bg-violet-100 dark:hover:bg-violet-900/30 text-xl" aria-label="Sozlamalar">⚙</Link>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-lg bg-white/90 dark:bg-arena-midnight/90 border-t border-violet-200 dark:border-violet-900 flex justify-around py-1.5 safe-bottom">
        {LINKS.map(l => (
          <Link key={l.href} href={l.href}
            className={clsx("flex flex-col items-center justify-center min-w-[56px] py-1 px-2 rounded-lg",
              path?.startsWith(l.href) ? "text-arena-purple font-bold" : "text-violet-600 dark:text-violet-300")}>
            <span className="text-lg leading-none">{l.icon}</span>
            <span className="text-[10px] sm:text-xs mt-0.5">{l.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
