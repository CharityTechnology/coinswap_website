"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { StoreButtons } from "@/components/shared/store-buttons";

export function DownloadMenu() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative hidden md:block">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="download-panel"
        onClick={() => setOpen((value) => !value)}
        className="bg-primary rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Get the app
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="download-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="border-primary/10 absolute top-full right-0 z-50 mt-3 w-max rounded-2xl border bg-white p-3 shadow-xl"
          >
            <StoreButtons className="flex-col" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
