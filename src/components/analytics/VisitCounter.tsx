"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { currentVisit, isTeam } from "@/lib/stats/visit";

/** Counts page views without cookies. What is stored: see SiteStat in prisma/schema.prisma. */
export function VisitCounter() {
  const pathname = usePathname();

  useEffect(() => {
    // The server keeps the list of public pages and ignores anything else, such as a 404.
    if (pathname.startsWith("/stats/") || navigator.webdriver || isTeam()) return;

    const { source, isNew } = currentVisit(pathname);
    fetch("/api/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page: pathname, source, isNew }),
      keepalive: true,
    }).catch(() => {
      // A missed count must never bother the visitor.
    });
  }, [pathname]);

  return null;
}
