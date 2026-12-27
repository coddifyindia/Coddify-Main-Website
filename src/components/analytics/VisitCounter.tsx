"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { count } from "@/lib/stats/visit";

/** Counts page views without cookies. What is stored: see SiteStat in prisma/schema.prisma. */
export function VisitCounter() {
  const pathname = usePathname();

  useEffect(() => count("view", pathname), [pathname]);

  return null;
}
