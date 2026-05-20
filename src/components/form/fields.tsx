"use client";

import { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export const inputClasses =
  "w-full bg-bg-secondary border border-border-subtle rounded-lg px-4 py-3.5 text-text-primary placeholder:text-text-muted/60 focus:outline-none focus:border-purple-glitter focus:ring-2 focus:ring-purple-glitter/30 transition-all duration-200";

export const labelClasses =
  "block text-sm font-medium text-text-secondary mb-1.5";

export function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClasses}>
      {children}
    </label>
  );
}

export function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          role="alert"
          aria-live="polite"
          initial={{ opacity: 0, y: -2 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-xs text-error"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export const TextField = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function TextField({ className, ...props }, ref) {
  return (
    <input ref={ref} className={cn(inputClasses, className)} {...props} />
  );
});
