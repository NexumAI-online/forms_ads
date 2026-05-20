"use client";

import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";

interface NavigationButtonsProps {
  currentStep: number;
  isLastStep: boolean;
  submitting: boolean;
  onBack: () => void;
  onNext: () => void;
}

export function NavigationButtons({
  currentStep,
  isLastStep,
  submitting,
  onBack,
  onNext,
}: NavigationButtonsProps) {
  return (
    <div className="mt-10 flex gap-3">
      {currentStep > 1 && (
        <button
          type="button"
          onClick={onBack}
          disabled={submitting}
          className="rounded-full border border-border-strong px-6 py-3 text-text-secondary transition-all hover:border-purple-glitter/50 hover:text-text-primary disabled:opacity-50"
        >
          <ArrowLeft size={18} className="mr-1 inline" />
          Atrás
        </button>
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={submitting}
        aria-busy={submitting}
        className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-purple-glitter to-highlighter-pink px-6 py-3 font-bold text-white shadow-lg shadow-purple-glitter/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
      >
        {submitting ? (
          <>
            <Loader2 size={18} className="mr-2 inline animate-spin" />
            Enviando...
          </>
        ) : isLastStep ? (
          <>
            ENVIAR
            <Check size={18} className="ml-1 inline" />
          </>
        ) : (
          <>
            Siguiente
            <ArrowRight size={18} className="ml-1 inline" />
          </>
        )}
      </button>
    </div>
  );
}
