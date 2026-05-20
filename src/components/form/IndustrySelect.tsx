"use client";

import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { INDUSTRY_OPTIONS } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { inputClasses } from "./fields";

export function IndustrySelect() {
  const { control } = useFormContext();

  return (
    <Controller
      name="industry"
      control={control}
      render={({ field }) => (
        <Select.Root value={field.value} onValueChange={field.onChange}>
          <Select.Trigger
            id="industry"
            className={cn(
              inputClasses,
              "flex items-center justify-between text-left data-[placeholder]:text-text-muted/60",
            )}
            aria-label="Industria"
          >
            <Select.Value placeholder="Selecciona tu industria" />
            <Select.Icon>
              <ChevronDown size={18} className="text-text-muted" />
            </Select.Icon>
          </Select.Trigger>

          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={6}
              className="z-50 max-h-[var(--radix-select-content-available-height)] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary shadow-2xl animate-fade-in"
            >
              <Select.Viewport className="p-1.5">
                {INDUSTRY_OPTIONS.map((opt) => (
                  <Select.Item
                    key={opt.value}
                    value={opt.value}
                    className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-sm text-text-secondary outline-none data-[highlighted]:bg-bg-tertiary data-[state=checked]:text-purple-glitter data-[highlighted]:text-text-primary"
                  >
                    <Select.ItemText>{opt.label}</Select.ItemText>
                    <Select.ItemIndicator>
                      <Check size={16} className="text-purple-glitter" />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      )}
    />
  );
}
