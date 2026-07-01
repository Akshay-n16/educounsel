"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, Database, GraduationCap, Handshake, Heart, Home, LibraryBig, Search, Scale } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/search", label: "Search", icon: Search },
  { href: "/counselor", label: "Counselor", icon: Bot },
  { href: "/services", label: "Services", icon: Handshake },
  { href: "/compare", label: "Compare", icon: Scale },
  { href: "/shortlist", label: "Shortlist", icon: Heart },
  { href: "/resources", label: "Resources", icon: LibraryBig },
  { href: "/research", label: "Research", icon: Database },
];

const mobileNav = nav.filter((item) => ["/", "/search", "/counselor", "/compare", "/shortlist"].includes(item.href));

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold text-ec-navy" aria-label="EduCounsel home">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap />
            </span>
            EduCounsel
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
            {nav.slice(1).map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                    active && "bg-muted text-foreground"
                  )}
                >
                  <Icon />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Button className="hidden bg-ec-accent hover:bg-ec-accent/90 md:inline-flex" onClick={() => window.dispatchEvent(new Event("educounsel:counselor-start"))}>
            <Bot data-icon="inline-start" />
            Start counseling
          </Button>
        </div>
      </header>
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t bg-background md:hidden" aria-label="Mobile navigation">
        <div className="grid grid-cols-5">
          {mobileNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={cn("flex min-h-14 flex-col items-center justify-center gap-1 text-xs text-muted-foreground", active && "text-ec-accent")}>
                <Icon />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
