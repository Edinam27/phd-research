"use client";

import Link from "next/link";
import { LayoutDashboard, NotebookPen, Settings } from "lucide-react";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface MobileBottomNavProps {
  /** Sidebar items, matched to tabs by href prefix; unmatched ones collapse into "More". */
  items: NavItem[];
  pathname: string;
  onOpenNotebooks: () => void;
}

/**
 * Fixed bottom navigation for phones and tablets (< lg, where the sidebar is
 * hidden). Dashboard/Usage/Settings map straight from the sidebar items; the
 * Notebooks tab opens the existing drawer so the full notebook list stays
 * reachable without a new route.
 */
export function MobileBottomNav({ items, pathname, onOpenNotebooks }: MobileBottomNavProps) {
  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard" || pathname.startsWith("/dashboard/");
    if (href === "/notebooks") return pathname.startsWith("/notebooks");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const tabFor = (href: string) => items.find((item) => item.href === href);

  const dashboardItem = tabFor("/dashboard") ?? { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard };
  const usageItem = tabFor("/usage");
  const settingsItem = tabFor("/settings") ?? { href: "/settings", label: "Settings", icon: Settings };

  return (
    <nav
      aria-label="Primary"
      className="no-print fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 lg:hidden"
    >
      <div
        className={cn(
          "mx-auto max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink/80 backdrop-blur-xl",
          "shadow-[0_10px_30px_rgba(15,18,24,0.35)]",
        )}
      >
        <div className={cn("grid", usageItem ? "grid-cols-4" : "grid-cols-3")}>
        {/* Dashboard */}
        <TabLink
          href="/dashboard"
          label={dashboardItem.label}
          icon={dashboardItem.icon}
          active={isActive("/dashboard")}
        />

        {/* Notebooks — opens the drawer with the full list */}
        <button
          type="button"
          onClick={onOpenNotebooks}
          className={cn(
            "flex flex-col items-center gap-0.5 px-1 py-2.5 text-[10.5px] font-medium transition-colors",
            isActive("/notebooks") ? "text-white" : "text-ink-muted active:bg-ink-2",
          )}
          aria-current={isActive("/notebooks") ? "page" : undefined}
        >
          <NotebookPen className={cn("size-[1.15rem]", isActive("/notebooks") && "text-accent-soft")} />
          Notebooks
          <span className="sr-only">— opens the notebook list</span>
        </button>

        {/* Usage */}
        {usageItem ? (
          <TabLink href={usageItem.href} label="Usage" icon={usageItem.icon} active={isActive(usageItem.href)} />
        ) : null}

        {/* Settings */}
        <TabLink href={settingsItem.href} label={settingsItem.label} icon={settingsItem.icon} active={isActive(settingsItem.href)} />
        </div>
      </div>
    </nav>
  );
}

function TabLink({
  href,
  label,
  icon: Icon,
  active,
  className,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center gap-0.5 px-1 py-2.5 text-[10.5px] font-medium transition-colors",
        active ? "text-white" : "text-ink-muted active:bg-ink-2",
        className,
      )}
      aria-current={active ? "page" : undefined}
    >
      <Icon className={cn("size-[1.15rem]", active && "text-accent-soft")} />
      {label}
    </Link>
  );
}
