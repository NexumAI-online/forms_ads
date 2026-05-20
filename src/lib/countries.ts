// Country dial codes for the WhatsApp field. LATAM-first, default +598 (Uruguay).
export interface Country {
  code: string; // dial code, e.g. "+598"
  iso: string; // ISO label, e.g. "UY"
  name: string;
  flag: string;
}

export const COUNTRIES: Country[] = [
  { code: "+598", iso: "UY", name: "Uruguay", flag: "🇺🇾" },
  { code: "+54", iso: "AR", name: "Argentina", flag: "🇦🇷" },
  { code: "+56", iso: "CL", name: "Chile", flag: "🇨🇱" },
  { code: "+57", iso: "CO", name: "Colombia", flag: "🇨🇴" },
  { code: "+52", iso: "MX", name: "México", flag: "🇲🇽" },
  { code: "+51", iso: "PE", name: "Perú", flag: "🇵🇪" },
  { code: "+34", iso: "ES", name: "España", flag: "🇪🇸" },
  { code: "+1", iso: "US", name: "Estados Unidos", flag: "🇺🇸" },
];

export const DEFAULT_COUNTRY = "+598";
