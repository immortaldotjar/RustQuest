// Solar icons by 480 Design (CC BY 4.0).
import icons from "@/data/icons.json";

export default function Icon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden focusable="false" className={`inline-block shrink-0 align-[-0.18em] ${className}`}
      dangerouslySetInnerHTML={{ __html: (icons as Record<string, string>)[name] ?? "" }} />
  );
}
