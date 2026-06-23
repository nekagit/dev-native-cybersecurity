import { cn } from "@/lib/utils";

const severityColors: Record<string, string> = {
  critical: "bg-red-100 text-red-800",
  high: "bg-orange-100 text-orange-800",
  medium: "bg-yellow-100 text-yellow-800",
  low: "bg-blue-100 text-blue-800",
  info: "bg-zinc-100 text-zinc-700",
};

export function SeverityBadge({ severity }: { severity: string }) {
  return (
    <span className={cn("rounded px-2 py-0.5 text-xs font-medium uppercase", severityColors[severity] ?? severityColors.info)}>
      {severity}
    </span>
  );
}
