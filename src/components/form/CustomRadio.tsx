"use client";

import { useFormContext } from "react-hook-form";
import { cn } from "@/lib/utils";

interface Option {
  readonly value: string;
  readonly label: string;
}

interface CustomRadioGroupProps {
  name: string;
  options: readonly Option[];
}

/**
 * Custom radio group (NOT the native control).
 * Keeps a visually-hidden native <input type="radio"> per option for
 * keyboard navigation + a11y, while the visible UI is fully styled.
 */
export function CustomRadioGroup({ name, options }: CustomRadioGroupProps) {
  const { register, watch } = useFormContext();
  const selected = watch(name);

  return (
    <div role="radiogroup" className="space-y-3">
      {options.map((opt) => {
        const isSelected = selected === opt.value;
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
              type="radio"
              value={opt.value}
              {...register(name)}
              className="sr-only"
            />
            <span
              className={cn(
                "flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all",
                isSelected
                  ? "border-purple-glitter bg-gradient-to-br from-purple-glitter to-highlighter-pink"
                  : "border-border-strong",
              )}
            >
              {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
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
