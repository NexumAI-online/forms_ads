"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  fullFormSchema,
  STEP_FIELDS,
  type QualifiedLeadData,
} from "@/lib/validations";
import { DEFAULT_COUNTRY } from "@/lib/countries";
import { trackEvent } from "@/lib/analytics";

import { ProgressBar } from "@/components/form/ProgressBar";
import { NavigationButtons } from "@/components/form/NavigationButtons";
import { Step1Contact } from "@/components/form/Step1Contact";
import { Step2Business } from "@/components/form/Step2Business";
import { Step3Qualification } from "@/components/form/Step3Qualification";
import { SuccessScreen } from "@/components/form/SuccessScreen";

const STORAGE_PROGRESS = "nexum_form_progress";
const STORAGE_LEAD = "nexum_qualified_lead";

// Fires once across both mounted instances (desktop + mobile share the page).
let pageViewTracked = false;

const stepTransition = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
  transition: { duration: 0.3, ease: "easeInOut" as const },
};

export function RightPanel() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const methods = useForm<QualifiedLeadData>({
    resolver: zodResolver(fullFormSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      whatsappCountry: DEFAULT_COUNTRY,
      whatsappNumber: "",
      company: "",
      website: "",
      industry: undefined,
      revenue: undefined,
      areas: [],
      timeline: undefined,
      context: "",
    },
  });

  // page_view + restore saved progress on mount.
  useEffect(() => {
    if (!pageViewTracked) {
      trackEvent("page_view");
      pageViewTracked = true;
    }
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.values) methods.reset(data.values);
        if (data.step) setCurrentStep(data.step);
      }
    } catch {
      /* ignore corrupt storage */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist progress explicitly on navigation (deterministic — avoids a
  // mount-time effect race between the two mounted instances).
  const persist = (step: number) => {
    try {
      localStorage.setItem(
        STORAGE_PROGRESS,
        JSON.stringify({ values: methods.getValues(), step }),
      );
    } catch {
      /* ignore */
    }
  };

  const isLastStep = currentStep === 3;

  const handleNext = async () => {
    const fields = STEP_FIELDS[currentStep as 1 | 2 | 3];
    const valid = await methods.trigger(fields as never);
    if (!valid) return;

    if (isLastStep) {
      await methods.handleSubmit(handleFinalSubmit)();
      return;
    }

    if (currentStep === 1) trackEvent("form_started");
    if (currentStep === 2) trackEvent("form_step_2_completed");
    const next = currentStep + 1;
    persist(next);
    setCurrentStep(next);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      const prev = currentStep - 1;
      persist(prev);
      setCurrentStep(prev);
    }
  };

  const handleFinalSubmit = async (data: QualifiedLeadData) => {
    setSubmitting(true);

    // 1. Log a consola
    console.log("[Nexum Qualified Lead]", data);

    // 2. Guardar el lead final
    const payload = {
      ...data,
      timestamp: new Date().toISOString(),
      source: "qualification-form",
    };
    try {
      localStorage.setItem(STORAGE_LEAD, JSON.stringify(payload));
      // 3. Limpiar progreso
      localStorage.removeItem(STORAGE_PROGRESS);
    } catch {
      /* ignore */
    }

    // 4. Trigger analytics
    trackEvent("qualified_lead_submitted", payload);

    // 5. TODO: integración real con backend / webhook
    // await fetch("/api/lead", { method: "POST", body: JSON.stringify(payload) });

    // 6. Delay para UX (sentir que algo pasó)
    await new Promise((r) => setTimeout(r, 1200));

    setSubmitting(false);
    setDone(true);
  };

  if (done) {
    return <SuccessScreen />;
  }

  return (
    <FormProvider {...methods}>
      <div className="w-full max-w-lg">
        <ProgressBar currentStep={currentStep} />

        <form onSubmit={(e) => e.preventDefault()}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={stepTransition.initial}
              animate={stepTransition.animate}
              exit={stepTransition.exit}
              transition={stepTransition.transition}
            >
              {currentStep === 1 && <Step1Contact />}
              {currentStep === 2 && <Step2Business />}
              {currentStep === 3 && <Step3Qualification />}
            </motion.div>
          </AnimatePresence>

          <NavigationButtons
            currentStep={currentStep}
            isLastStep={isLastStep}
            submitting={submitting}
            onBack={handleBack}
            onNext={handleNext}
          />
        </form>
      </div>
    </FormProvider>
  );
}
