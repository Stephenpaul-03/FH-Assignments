import { useState } from "react";

export function useAccordion(defaultOpen: "active" | "inactive" | "expired" | null = null) {
  const [open, setOpen] = useState(defaultOpen);

  const toggleAccordion = (which: "active" | "inactive" | "expired") => {
    setOpen(prev => (prev === which ? null : which));
  };

  return {
    openActive: open === "active",
    openInactive: open === "inactive",
    openExpired: open === "expired",
    toggleAccordion,
  };
}
