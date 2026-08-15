import { cn } from "@/lib/utils";

type Props = {
  title: string;
  description?: string;
  badge?: string;
  dotClass?: string;
  children?: React.ReactNode;
};

export function PageHeader({ title, description, badge, dotClass, children }: Props) {
  return (
    <div className="mb-8 border-b border-zinc-200 pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          {badge && (
            <div
              className={cn(
                "mb-2 inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600"
              )}
            >
              {dotClass && <span className={cn("h-1.5 w-1.5 rounded-full", dotClass)} />}
              {badge}
            </div>
          )}
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">{title}</h1>
          {description && (
            <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-zinc-600">
              {description}
            </p>
          )}
        </div>
        {children && <div className="flex shrink-0 gap-2">{children}</div>}
      </div>
    </div>
  );
}
