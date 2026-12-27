"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { cn } from "@/lib/utils";

/**
 * Floating chat button. It steps aside while the enquiry form or footer is on screen: both have
 * their own WhatsApp link, and on a phone the button would sit on top of "Send enquiry".
 */
export function WhatsAppButton() {
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCovered(visible.size > 0);
    });
    document.querySelectorAll("#contact, footer").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <WhatsAppLink
      aria-label="Chat with us on WhatsApp"
      className={cn(
        "fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#0f7a5f] text-white shadow-lg shadow-brand-ink-950/25 transition duration-200 hover:bg-[#0c6650] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-violet-600 motion-reduce:transition-none sm:right-6 sm:bottom-6",
        covered && "pointer-events-none invisible translate-y-2 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-7" />
    </WhatsAppLink>
  );
}
