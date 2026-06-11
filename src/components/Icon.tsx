import * as Lucide from "lucide-react";
import type { LucideProps } from "lucide-react";

/**
 * Dynamic icon resolver. Looks up a lucide-react icon by name string
 * (icon names live in portfolioData.ts).
 */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = (Lucide as unknown as Record<string, React.ComponentType<LucideProps>>)[name];
  if (!Component) return <Lucide.Circle {...props} />;
  return <Component {...props} />;
}
