import { Info } from "lucide-react";
import type { ReactNode } from "react";

export function DemoNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`demo-note ${className}`}>
      <Info aria-hidden="true" className="size-4 shrink-0 text-leaf" />
      <span>{children}</span>
    </p>
  );
}
