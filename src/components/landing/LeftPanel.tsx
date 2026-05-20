import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

// `fill` logos cover the full circle (no white padding) — for logos that
// already have a solid background (e.g. Narvaja's red).
const CLIENTS = [
  { src: "/brand/clients/narvaja.png", name: "Narvaja", fill: true },
  { src: "/brand/clients/happy-flops.png", name: "Happy Flops", fill: false },
  { src: "/brand/clients/ventur.png", name: "Ventur Education & Travel", fill: false },
  { src: "/brand/clients/roisa.png", name: "Grupo Roisa", fill: false },
];

const BENEFITS = [
  "Análisis personalizado de tus procesos actuales",
  "Identificación de oportunidades de automatización con IA",
  "Roadmap claro y accionable (sin compromiso)",
  "Casos de éxito de empresas similares a la tuya",
];

/**
 * Left column on desktop (sticky), compact header on mobile.
 * `compact` trims the copy to logo + heading + 2 bullets for the mobile header.
 *
 * NOTE: This landing intentionally has NO video, NO testimonials, NO VSL —
 * the form IS the landing. The person arrives "warm" (Meta Ads / VSL / bio link)
 * and only needs a frictionless path to leave qualified data.
 */
export function LeftPanel({ compact = false }: { compact?: boolean }) {
  const benefits = compact ? BENEFITS.slice(0, 2) : BENEFITS;

  return (
    <div>
      <Logo className={compact ? "mb-6" : "mb-12"} />

      <h1
        className={
          compact
            ? "text-3xl font-bold leading-[1.1] tracking-tight"
            : "text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl"
        }
      >
        Agenda tu <br />
        <span className="brand-gradient-text text-glow-brand">
          Diagnóstico Estratégico
        </span>{" "}
        <br />
        con Nexum AI
      </h1>

      <p
        className={
          compact
            ? "mt-4 leading-relaxed text-text-muted"
            : "mt-6 text-lg leading-relaxed text-text-muted"
        }
      >
        Descubre cómo implementar IA en tu negocio en una llamada gratuita de{" "}
        <strong className="text-text-primary">45 minutos</strong> con nuestro
        equipo.
      </p>

      <ul className={compact ? "mt-6 space-y-3" : "mt-10 space-y-4"}>
        {benefits.map((b, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-text-secondary"
          >
            <CheckCircle2
              size={20}
              strokeWidth={2}
              className="mt-0.5 flex-shrink-0 text-purple-glitter"
            />
            <span className="text-base">{b}</span>
          </li>
        ))}
      </ul>

      {!compact && (
        <div className="mt-12 flex items-center gap-4 border-t border-border-subtle pt-8">
          <div className="flex -space-x-3">
            {CLIENTS.map((c, i) => (
              <div
                key={c.name}
                title={c.name}
                style={{ zIndex: CLIENTS.length - i }}
                className={cn(
                  "flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-2 border-bg-primary shadow-md",
                  c.fill ? "bg-white" : "bg-white p-1.5",
                )}
              >
                <Image
                  src={c.src}
                  alt={c.name}
                  width={48}
                  height={48}
                  className={cn(
                    "h-full w-full",
                    c.fill ? "object-cover" : "object-contain",
                  )}
                />
              </div>
            ))}
          </div>
          <p className="text-sm leading-snug text-text-secondary">
            <span className="brand-gradient-text font-bold">+50 empresas</span>{" "}
            en LATAM ya implementaron IA con Nexum
          </p>
        </div>
      )}
    </div>
  );
}
