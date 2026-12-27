"use client";

import type { ReactNode } from "react";
import { site, whatsappLink } from "@/content/site";
import { count } from "@/lib/stats/visit";

/** Opens a WhatsApp chat with us, and counts the tap. Renders nothing if no number is set. */
export function WhatsAppLink({
  children,
  ...props
}: {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  const href = whatsappLink();
  if (!href) return null;

  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`WhatsApp ${site.whatsappNumber}`}
      onClick={() => count("whatsapp", window.location.pathname)}
    >
      {children}
    </a>
  );
}
