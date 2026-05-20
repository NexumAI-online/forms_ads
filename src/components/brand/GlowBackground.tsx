import { BGPattern } from "@/components/ui/bg-pattern";

// Professional Nexum background: drifting violet/pink glows that pass BEHIND a
// subtle violet grid. The glows sit at -z-20 so the grid (z-[-10]) stays on top.
export function GlowBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-bg-primary">
      {/* Moving glows — behind the grid */}
      <div className="absolute -z-20 h-[620px] w-[620px] rounded-full bg-purple-glitter/25 blur-[140px] animate-glow-drift" />
      <div className="absolute right-0 bottom-0 -z-20 h-[520px] w-[520px] rounded-full bg-highlighter-pink/15 blur-[150px] animate-glow-drift-alt" />

      {/* Nexum-colored grid (subtle, fades toward the edges) — on top of glows */}
      <BGPattern
        variant="grid"
        mask="fade-edges"
        size={44}
        fill="rgba(137, 67, 227, 0.10)"
      />
    </div>
  );
}
