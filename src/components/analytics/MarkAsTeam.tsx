"use client";

import { useEffect } from "react";
import { markAsTeam } from "@/lib/stats/visit";

export function MarkAsTeam() {
  useEffect(markAsTeam, []);
  return null;
}
