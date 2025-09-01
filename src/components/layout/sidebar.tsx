
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AreaChart, Settings, Wand2, LayoutTemplate, Tag, Contact } from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/icons";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Generator", icon: Wand2 },
    { href: "/analysis", label: "Analysis", icon: AreaChart },
    { href: "/templates", label: "Templates", icon: LayoutTemplate },
    { href: "/pricing", label: "Pricing", icon: Tag },
    { href: "/contacts", label: "Contacts", icon: Contact },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <aside className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg">LandingAI</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  pathname === href && "bg-muted text-primary"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}

export function MobileSidebar() {
    const pathname = usePathname();
    const navItems = [
        { href: "/", label: "Generator", icon: Wand2 },
        { href: "/analysis", label: "Analysis", icon: AreaChart },
        { href: "/templates", label: "Templates", icon: LayoutTemplate },
        { href: "/pricing", label: "Pricing", icon: Tag },
        { href: "/contacts", label: "Contacts", icon: Contact },
        { href: "/settings", label: "Settings", icon: Settings },
    ];
    return (
    <nav className="grid gap-2 text-lg font-medium">
        <Link
            href="#"
            className="flex items-center gap-2 text-lg font-semibold mb-4"
        >
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl">LandingAI</span>
        </Link>
        {navItems.map(({ href, label, icon: Icon }) => (
            <Link
                key={href}
                href={href}
                className={cn(
                    "mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-muted-foreground hover:text-foreground",
                    pathname === href && "bg-muted text-foreground"
                )}
            >
                <Icon className="h-5 w-5" />
                {label}
            </Link>
        ))}
    </nav>
    )
}
