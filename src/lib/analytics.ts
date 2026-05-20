// Analytics stub. Swap the console calls for a real pixel/GA integration later.
export const trackEvent = (event: string, data?: Record<string, unknown>) => {
  if (typeof window === "undefined") return;
  console.log("[Nexum Analytics]", event, data);
  // TODO: integrar pixel real
  // window.fbq?.("track", event, data);
  // window.gtag?.("event", event, data);
};
