import { stats } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Stats({ className, valueClassName }: { className?: string; valueClassName?: string }) {
  return (
    <dl className={cn("flex gap-10 sm:gap-14", className)}>
      {stats.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="max-w-[9rem] leading-snug whitespace-pre-line">{label}</dt>
          <dd className={cn("font-display leading-none font-bold", valueClassName)}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
