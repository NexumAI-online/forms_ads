import { GlowBackground } from "@/components/brand/GlowBackground";
import { BrandFooter } from "@/components/brand/BrandFooter";
import { LeftPanel } from "@/components/landing/LeftPanel";
import { RightPanel } from "@/components/landing/RightPanel";

/*
 * Nexum AI — Landing de cualificación.
 * INTENCIONAL: sin video, sin testimonios, sin VSL. El form ES la landing.
 * Desktop: split 40/60 (izquierda sticky). Mobile: stack vertical.
 */
export default function Page() {
  return (
    <main className="relative min-h-screen">
      <GlowBackground />

      {/* Desktop: split 2 columnas */}
      <div className="hidden min-h-screen lg:flex">
        <aside className="sticky top-0 flex h-screen w-2/5 flex-col justify-center p-12">
          <LeftPanel />
          <BrandFooter className="mt-12" />
        </aside>
        <section className="flex w-3/5 items-center justify-center p-12">
          <RightPanel />
        </section>
      </div>

      {/* Mobile / tablet: stack vertical */}
      <div className="flex min-h-screen flex-col px-5 py-8 lg:hidden">
        <header className="mb-10">
          <LeftPanel compact />
        </header>
        <section className="flex-1">
          <RightPanel />
        </section>
        <BrandFooter className="mt-12" />
      </div>
    </main>
  );
}
