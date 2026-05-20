"use client";

import { useEffect, useRef } from "react";
import * as Select from "@radix-ui/react-select";
import { ChevronDown, Check } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";
import { COUNTRIES } from "@/lib/countries";
import { cn } from "@/lib/utils";
import { FieldError, FieldLabel, inputClasses } from "./fields";

export function Step1Contact() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  // Auto-focus the first field when the step mounts.
  const nameRef = useRef<HTMLInputElement | null>(null);
  const { ref: nameRegRef, ...nameReg } = register("fullName");
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold md:text-3xl">
        Empecemos con lo básico
      </h2>
      <p className="mb-8 text-text-muted">¿Cómo te podemos contactar?</p>

      <div className="space-y-6">
        {/* Nombre completo */}
        <div>
          <FieldLabel htmlFor="fullName">Nombre y apellido</FieldLabel>
          <input
            id="fullName"
            type="text"
            placeholder="Juan Pablo Rosso"
            className={inputClasses}
            {...nameReg}
            ref={(el) => {
              nameRegRef(el);
              nameRef.current = el;
            }}
          />
          <FieldError message={errors.fullName?.message as string} />
        </div>

        {/* Email */}
        <div>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <input
            id="email"
            type="email"
            placeholder="juan@miempresa.com"
            className={inputClasses}
            {...register("email")}
          />
          <FieldError message={errors.email?.message as string} />
        </div>

        {/* WhatsApp con selector de país */}
        <div>
          <FieldLabel htmlFor="whatsappNumber">WhatsApp</FieldLabel>
          <div className="flex gap-2">
            <Controller
              name="whatsappCountry"
              control={control}
              render={({ field }) => (
                <Select.Root value={field.value} onValueChange={field.onChange}>
                  <Select.Trigger
                    aria-label="Código de país"
                    className={cn(
                      inputClasses,
                      "flex w-28 flex-shrink-0 items-center justify-between gap-1",
                    )}
                  >
                    <Select.Value />
                    <Select.Icon>
                      <ChevronDown size={16} className="text-text-muted" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content
                      position="popper"
                      sideOffset={6}
                      className="z-50 overflow-hidden rounded-lg border border-border-subtle bg-bg-secondary shadow-2xl animate-fade-in"
                    >
                      <Select.Viewport className="p-1.5">
                        {COUNTRIES.map((c) => (
                          <Select.Item
                            key={c.code}
                            value={c.code}
                            className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2.5 text-sm text-text-secondary outline-none data-[highlighted]:bg-bg-tertiary data-[highlighted]:text-text-primary data-[state=checked]:text-purple-glitter"
                          >
                            <Select.ItemText>
                              {c.flag} {c.code}
                            </Select.ItemText>
                            <span className="ml-auto text-xs text-text-muted">
                              {c.iso}
                            </span>
                            <Select.ItemIndicator>
                              <Check size={14} className="text-purple-glitter" />
                            </Select.ItemIndicator>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              )}
            />
            <input
              id="whatsappNumber"
              type="tel"
              inputMode="numeric"
              placeholder="99 123 456"
              className={inputClasses}
              {...register("whatsappNumber")}
            />
          </div>
          <FieldError message={errors.whatsappNumber?.message as string} />
        </div>
      </div>
    </div>
  );
}
