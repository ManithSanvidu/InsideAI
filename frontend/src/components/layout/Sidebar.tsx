"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUIStore } from "@/src/store/ui";
import { Menu, Home, Layout } from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/embeddings", label: "Embeddings", icon: Layout },
] as const;

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const pathname = usePathname();

  return (
    <>
      {/* Mobile drawer overlay (only visible when open) */}
      <div
        className={[
          "fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300",
          sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="fixed left-0 top-0 bottom-0 z-50 w-64 border-r border-border bg-surface shadow-lg transform transition-transform duration-300 ease-in-out"
        style={{
          transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
        }}
        aria-label="Navigation"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="rounded bg-accent p-2">
              <span className="text-[10px] font-bold text-white tracking-wider uppercase">IA</span>
            </div>
            <span className="text-sm font-semibold text-text">InsideAI</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded p-2 hover:bg-border focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Close navigation"
          >
            <Menu className="w-5 h-5 text-text" />
          </button>
        </div>
        <nav className="px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={[
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  isActive
                    ? "bg-accent text-white"
                    : "text-text-secondary hover:bg-border hover:text-text",
                ].join(" ")}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
