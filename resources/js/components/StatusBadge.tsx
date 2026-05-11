import { cn } from "@/lib/utils";

type Variant = "success" | "warning" | "destructive" | "primary" | "muted" | "accent";

const styles: Record<Variant, string> = {
  success: "bg-success-soft text-success border-success/20",
  warning: "bg-warning-soft text-warning border-warning/20",
  destructive: "bg-destructive-soft text-destructive border-destructive/20",
  primary: "bg-primary-soft text-primary border-primary/20",
  accent: "bg-accent-soft text-accent border-accent/20",
  muted: "bg-muted text-muted-foreground border-border",
};

export function StatusBadge({ children, variant = "muted", className }: { children: React.ReactNode; variant?: Variant; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
      styles[variant],
      className
    )}>
      <span className={cn("h-1.5 w-1.5 rounded-full", {
        "bg-success": variant === "success",
        "bg-warning": variant === "warning",
        "bg-destructive": variant === "destructive",
        "bg-primary": variant === "primary",
        "bg-accent": variant === "accent",
        "bg-muted-foreground": variant === "muted",
      })} />
      {children}
    </span>
  );
}
