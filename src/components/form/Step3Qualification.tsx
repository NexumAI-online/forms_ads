"use client";

import { useFormContext } from "react-hook-form";
import {
  AREA_OPTIONS,
  REVENUE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/validations";
import { FieldError, FieldLabel, inputClasses } from "./fields";
import { CustomRadioGroup } from "./CustomRadio";
import { CustomCheckboxGroup } from "./CustomCheckbox";

export function Step3Qualification() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const context: string = watch("context") ?? "";

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold md:text-3xl">
        Última parte 🎯
      </h2>
      <p className="mb-8 text-text-muted">
        Esto nos ayuda a preparar tu diagnóstico de forma personalizada.
      </p>

      <div className="space-y-8">
        {/* Facturación mensual */}
        <div>
          <FieldLabel htmlFor="revenue">
            ¿Cuál es tu facturación mensual actual aproximada?
          </FieldLabel>
          <CustomRadioGroup name="revenue" options={REVENUE_OPTIONS} />
          <FieldError message={errors.revenue?.message as string} />
        </div>

        {/* Áreas de IA */}
        <div>
          <FieldLabel htmlFor="areas">
            ¿En qué área quieres implementar IA? (puedes elegir varias)
          </FieldLabel>
          <CustomCheckboxGroup name="areas" options={AREA_OPTIONS} />
          <FieldError message={errors.areas?.message as string} />
        </div>

        {/* Timeline */}
        <div>
          <FieldLabel htmlFor="timeline">
            ¿Cuándo te gustaría empezar?
          </FieldLabel>
          <CustomRadioGroup name="timeline" options={TIMELINE_OPTIONS} />
          <FieldError message={errors.timeline?.message as string} />
        </div>

        {/* Contexto adicional (opcional) */}
        <div>
          <FieldLabel htmlFor="context">
            Cuéntanos brevemente tu situación o desafío principal (opcional)
          </FieldLabel>
          <textarea
            id="context"
            rows={4}
            maxLength={500}
            placeholder="Ej: Tengo un equipo de 5 ventas, queremos automatizar la primera respuesta de WhatsApp..."
            className={`${inputClasses} resize-none`}
            {...register("context")}
          />
          <div className="mt-1 flex items-center justify-between">
            <FieldError message={errors.context?.message as string} />
            <span className="ml-auto text-xs text-text-muted">
              {context.length}/500
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
