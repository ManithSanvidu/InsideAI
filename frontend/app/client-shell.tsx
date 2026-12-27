"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { Navbar } from "@/src/components/layout/Navbar";
import { Sidebar } from "@/src/components/layout/Sidebar";
import { pageVariants, pageTransition } from "@/src/lib/animations";

export function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  return (
    <>
      <Navbar />
      <div className="flex-1 relative overflow-hidden">
        <Sidebar />
        <main className="relative min-h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={pageVariants.initial}
              animate={pageVariants.enter}
              exit={pageVariants.exit}
              transition={pageTransition}
              className="min-h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </>
  );
}
