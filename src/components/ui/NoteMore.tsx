"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * On phones a note shows its title and problem; the solution and the check open
 * on a tap, so the section stays short. From 1024 px up everything shows and the
 * button is gone.
 */
export function NoteMore({ label, children }: { label: { open: string; close: string }; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="note-more" data-open={open ? "" : undefined}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="note-more-toggle inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-text underline decoration-accent decoration-2 underline-offset-[6px] lg:hidden"
      >
        {open ? label.close : label.open}
        <ChevronDown className="size-4 transition-transform duration-200 ease-[var(--ease-out-expo)]" aria-hidden="true" />
      </button>
      <div id={id} className="note-more-body space-y-4">
        {children}
      </div>
    </div>
  );
}
