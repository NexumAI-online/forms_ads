"use client";

import { Fragment } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEP_LABELS = ["Tus datos", "Tu negocio", "Cualificación"];

export function ProgressBar({ currentStep }: { currentStep: number }) {
  return (
    <div>
      <div
        className="mx-auto mb-4 flex max-w-md items-center justify-between"
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={3}
        aria-label={`Paso ${currentStep} de 3`}
      >
        {[1, 2, 3].map((s, i) => (
          <Fragment key={s}>
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all duration-300",
                s < currentStep &&
                  "bg-gradient-to-br from-purple-glitter to-highlighter-pink text-white",
                s === currentStep &&
                  "scale-110 bg-gradient-to-br from-purple-glitter to-highlighter-pink text-white shadow-lg shadow-purple-glitter/40",
                s > currentStep &&
                  "border border-border-subtle bg-bg-secondary text-text-muted",
              )}
            >
              {s < currentStep ? <Check size={18} /> : s}
            </div>
            {i < 2 && (
              <div
                className={cn(
                  "mx-2 h-0.5 flex-1 transition-all duration-500",
                  s < currentStep
                    ? "bg-gradient-to-r from-purple-glitter to-highlighter-pink"
                    : "bg-border-subtle",
                )}
              />
            )}
          </Fragment>
        ))}
      </div>
      <p className="mb-8 text-center text-sm text-text-muted">
        Paso {currentStep} de 3 · {STEP_LABELS[currentStep - 1]}
      </p>
    </div>
  );
}
