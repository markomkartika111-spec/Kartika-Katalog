"use client";

import { Toaster as Sonner } from "sonner";

/** Global toast host. Mounted once in the root layout. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast: "!bg-ink !text-base !border-none !rounded-xl !shadow-soft-lg !font-body",
          actionButton: "!bg-accent",
        },
      }}
    />
  );
}
