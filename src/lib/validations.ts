import { z } from "zod";

export const step1Schema = z.object({
  fullName: z.string().min(2, "Necesitamos tu nombre para contactarte"),
  email: z.string().min(1, "Este campo es obligatorio").email("Email inválido"),
  whatsappCountry: z.string().min(1),
  whatsappNumber: z
    .string()
    .min(7, "Mínimo 7 dígitos")
    .regex(/^[\d\s-]+$/, "Solo números"),
});

export const step2Schema = z.object({
  company: z.string().min(2, "Mínimo 2 caracteres"),
  website: z.string().optional(),
  industry: z.enum(
    [
      "marketing",
      "ecommerce",
      "saas",
      "education",
      "professional",
      "health",
      "real-estate",
      "finance",
      "other",
    ],
    { message: "Seleccioná una industria" },
  ),
});

export const step3Schema = z.object({
  revenue: z.enum(
    ["less-5k", "5k-15k", "15k-50k", "50k-100k", "more-100k", "no-answer"],
    { message: "Seleccioná una opción" },
  ),
  areas: z.array(z.string()).min(1, "Seleccioná al menos un área"),
  timeline: z.enum(["immediately", "2-4-weeks", "1-3-months", "exploring"], {
    message: "Seleccioná una opción",
  }),
  context: z.string().max(500, "Máximo 500 caracteres").optional(),
});

export const fullFormSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema);

export type QualifiedLeadData = z.infer<typeof fullFormSchema>;

// Field groupings used to validate per step before allowing navigation.
export const STEP_FIELDS = {
  1: ["fullName", "email", "whatsappCountry", "whatsappNumber"],
  2: ["company", "website", "industry"],
  3: ["revenue", "areas", "timeline", "context"],
} as const;

// --- Option sets (single source of truth shared by steps + labels) ---

export const INDUSTRY_OPTIONS = [
  { value: "marketing", label: "Marketing / Agencias" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "saas", label: "SaaS / Software" },
  { value: "education", label: "Educación / Infoproductos" },
  {
    value: "professional",
    label: "Servicios profesionales (consultoría, legal, etc.)",
  },
  { value: "health", label: "Salud / Bienestar" },
  { value: "real-estate", label: "Inmobiliaria" },
  { value: "finance", label: "Finanzas / Inversiones" },
  { value: "other", label: "Otro" },
] as const;

export const REVENUE_OPTIONS = [
  { value: "less-5k", label: "Menos de USD 5.000" },
  { value: "5k-15k", label: "USD 5.000 - 15.000" },
  { value: "15k-50k", label: "USD 15.000 - 50.000" },
  { value: "50k-100k", label: "USD 50.000 - 100.000" },
  { value: "more-100k", label: "Más de USD 100.000" },
  { value: "no-answer", label: "Prefiero no responder" },
] as const;

export const AREA_OPTIONS = [
  { value: "support", label: "Atención al cliente / soporte" },
  { value: "sales", label: "Ventas / appointment setting" },
  { value: "content", label: "Generación de contenido" },
  { value: "processes", label: "Automatización de procesos internos" },
  { value: "data", label: "Análisis de datos" },
  { value: "training", label: "Capacitación / educación interna" },
  { value: "other", label: "Otro" },
] as const;

export const TIMELINE_OPTIONS = [
  { value: "immediately", label: "Inmediatamente" },
  { value: "2-4-weeks", label: "En las próximas 2-4 semanas" },
  { value: "1-3-months", label: "En los próximos 1-3 meses" },
  { value: "exploring", label: "Solo estoy explorando" },
] as const;
