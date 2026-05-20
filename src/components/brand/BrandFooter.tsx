export function BrandFooter({ className }: { className?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className={className}>
      <p className="text-xs text-text-muted">
        © {year} Nexum AI · Hecho en Uruguay
      </p>
    </footer>
  );
}
