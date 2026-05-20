"use client";

import { Check } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";

interface Option {
  readonly value: string;
  readonly label: string;
}

interface CustomCheckboxGroupProps {
  name: string;
  options: readonly Option[];
}

/**
 * Custom checkbox group (NOT the native control). Multi-select.
 * Native <input type="checkbox"> is kept sr-only for keyboard + a11y.
 */
export function CustomCheckboxGroup({
  name,
  options,
}: CustomCheckboxGroupProps) {
  const { register, watch } = useFormContext();
  const selected: string[] = watch(name) ?? [];

  return (
    <div className="space-y-3">
      {options.map((opt) => {
        const isSelected = selected.includes(opt.value);
        return (
          <label
            key={opt.value}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-lg border bg-bg-secondary p-4 transition-all",
              "min-h-[44px] focus-within:ring-2 focus-within:ring-purple-glitter/40",
              isSelected
                ? "border-purple-glitter bg-purple-glitter/10 shadow-lg shadow-purple-glitter/10"
                : "border-border-subtle hover:border-border-strong hover:bg-bg-tertiary",
            )}
          >
            <input
              type="checkbox"
              value={opt.value}
              {...register(name)}
              className="sr-only"
            />
            <span
              className={cn(
                "flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-all",
                isSelected
                  ? "border-transparent bg-gradient-to-br from-purple-glitter to-highlighter-pink"
                  : "border-border-strong",
              )}
            >
              {isSelected && (
                <Check size={14} strokeWidth={3} className="text-white" />
              )}
            </span>
            <span
              className={cn(
                "text-base",
                isSelected
                  ? "font-medium text-text-primary"
                  : "text-text-secondary",
              )}
            >
              {opt.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
