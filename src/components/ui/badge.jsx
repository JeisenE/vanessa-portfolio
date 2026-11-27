import { cn } from "@/lib/utils";

export function Badge({ className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-maroon/20 bg-white px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ink shadow-sm",
        className
      )}
      {...props}
    />
  );
}
