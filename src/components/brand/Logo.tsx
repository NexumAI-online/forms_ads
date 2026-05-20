import Image from "next/image";

// Official Nexum.AI wordmark (Light variant = white + purple gradient,
// reads correctly on the dark background). Asset lives in /public/brand.
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-nexum-light.svg"
      alt="Nexum AI"
      width={166}
      height={40}
      priority
      unoptimized // vector logo — skip the image optimizer, serve the raw SVG
      className={className}
      style={{ height: 40, width: "auto" }}
    />
  );
}
