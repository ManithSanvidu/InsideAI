"use client";

import { useUIStore } from "@/src/store/ui";
import { Menu } from "lucide-react";

export function Navbar() {
  const { toggleSidebar } = useUIStore();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="flex items-center justify-between h-14 px-4">
        <button
          onClick={toggleSidebar}
          className="rounded-md p-2 md:hidden hover:bg-border focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5 text-text" />
        </button>
        <div className="flex items-center gap-2">
          <div className="rounded bg-accent p-1.5">
            <span className="text-[10px] font-bold text-white tracking-wider uppercase">IA</span>
          </div>
          <span className="text-sm font-semibold text-text hidden md:block">InsideAI</span>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          <a
            href="/"
            className="rounded-md px-3 py-2 text-xs font-medium text-text-secondary hover:bg-border hover:text-text"
          >
            Home
          </a>
          <a
            href="/embeddings"
            className="rounded-md px-3 py-2 text-xs font-medium text-text-secondary hover:bg-border hover:text-text"
          >
            Embeddings
          </a>
        </nav>
      </div>
    </header>
  );
}
