"use client";

import { useFormContext } from "react-hook-form";
import { FieldError, FieldLabel, inputClasses } from "./fields";
import { IndustrySelect } from "./IndustrySelect";

export function Step2Business() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold md:text-3xl">
        Cuéntanos sobre tu negocio
      </h2>
      <p className="mb-8 text-text-muted">
        Necesitamos entender un poco el contexto.
      </p>

      <div className="space-y-6">
        {/* Empresa / marca personal */}
        <div>
          <FieldLabel htmlFor="company">Empresa o marca personal</FieldLabel>
          <input
            id="company"
            type="text"
            placeholder="Nexum AI / Juan Pablo Rosso"
            className={inputClasses}
            {...register("company")}
          />
          <FieldError message={errors.company?.message as string} />
        </div>

        {/* Sitio web o Instagram (opcional) */}
        <div>
          <FieldLabel htmlFor="website">
            Sitio web o Instagram (opcional)
          </FieldLabel>
          <input
            id="website"
            type="text"
            placeholder="nexumai.online o @juanpablo.rosso"
            className={inputClasses}
            {...register("website")}
          />
          <FieldError message={errors.website?.message as string} />
        </div>

        {/* Industria */}
        <div>
          <FieldLabel htmlFor="industry">¿En qué industria estás?</FieldLabel>
          <IndustrySelect />
          <FieldError message={errors.industry?.message as string} />
        </div>
      </div>
    </div>
  );
}
